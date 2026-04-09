import json
import os
from datetime import datetime
from functools import wraps

from django.conf import settings
from django.core import signing
from django.core.files.base import ContentFile
from django.http import FileResponse, HttpRequest, HttpResponse, JsonResponse
from django.db.models import Q
from django.views.decorators.csrf import csrf_exempt

from .models import Admin, MoCATest, PicTest, QuestionTest, User


TOKEN_SIGNER = signing.TimestampSigner(salt="collectweb-api-token")


def api_ok(data=None, message="ok", status=200):
    return JsonResponse(
        {
            "success": True,
            "message": message,
            "data": data or {},
        },
        status=status,
    )


def api_error(message, status=400, code="BAD_REQUEST"):
    return JsonResponse(
        {
            "success": False,
            "message": message,
            "errorCode": code,
        },
        status=status,
    )


def parse_json_body(request: HttpRequest):
    try:
        if not request.body:
            return {}
        return json.loads(request.body.decode("utf-8"))
    except json.JSONDecodeError:
        return None


def issue_token(identity: str, role: str = "user"):
    return TOKEN_SIGNER.sign(f"{role}:{identity}")


def read_token(raw_token: str, max_age=86400 * 7):
    try:
        token_text = TOKEN_SIGNER.unsign(raw_token, max_age=max_age)
        if ":" not in token_text:
            return ("user", token_text)
        role, identity = token_text.split(":", 1)
        return (role, identity)
    except signing.BadSignature:
        return None
    except signing.SignatureExpired:
        return None


def bearer_identity(request: HttpRequest):
    auth_header = request.headers.get("Authorization", "")
    if not auth_header.startswith("Bearer "):
        return None
    token = auth_header.replace("Bearer ", "", 1).strip()
    token_data = read_token(token)
    if not token_data:
        return None
    role, identity = token_data

    if role == "admin":
        admin = Admin.objects.filter(id=identity).first()
        if not admin:
            return None
        return {
            "role": "admin",
            "id": identity,
            "user": None,
            "admin": admin,
        }

    user = User.objects.filter(id=identity).first()
    if not user:
        return None
    return {
        "role": "user",
        "id": identity,
        "user": user,
        "admin": None,
    }


def require_auth(view_func):
    @wraps(view_func)
    def _wrapped(request: HttpRequest, *args, **kwargs):
        identity = bearer_identity(request)
        if not identity:
            return api_error("Unauthorized", status=401, code="UNAUTHORIZED")
        request.api_identity = identity
        request.api_user = identity["user"]
        request.api_admin = identity["admin"]
        return view_func(request, *args, **kwargs)

    return _wrapped


def user_to_dict(user: User):
    return {
        "id": user.id,
        "role": "user",
        "name": user.name,
        "gender": user.gender,
        "age": user.age,
        "phonenumber": user.phonenumber,
        "education": user.education,
        "workout": user.workout,
        "readnwrite": user.readnwrite,
        "sleeping": user.sleeping,
        "smoking": user.smoking,
        "quitsmoke": user.quitsmoke,
        "smokedeep": user.smokedeep,
        "salary": user.salary,
        "diet": user.diet,
        "environment": user.environment,
        "ADhistory": user.ADhistory,
        "disease": user.disease,
        "TBI": user.TBI,
    }


def admin_to_dict(admin: Admin):
    return {
        "id": admin.id,
        "name": admin.id,
        "role": "admin",
    }


@csrf_exempt
def login_api(request: HttpRequest):
    if request.method != "POST":
        return api_error("Method not allowed", status=405, code="METHOD_NOT_ALLOWED")

    payload = parse_json_body(request)
    if payload is None:
        return api_error("Invalid JSON payload", status=400, code="INVALID_JSON")

    user_id = (payload.get("id") or "").strip()
    password = payload.get("password") or ""
    if not user_id or not password:
        return api_error("id and password are required", status=400, code="VALIDATION_ERROR")

    role = (payload.get("role") or "user").strip().lower()
    if role == "admin":
        admin = Admin.objects.filter(id=user_id, password=password).first()
        if not admin:
            return api_error("Invalid credentials", status=401, code="INVALID_CREDENTIALS")
        token = issue_token(admin.id, "admin")
        return api_ok(
            {
                "token": token,
                "user": admin_to_dict(admin),
            },
            message="Login success",
        )

    user = User.objects.filter(id=user_id, password=password).first()
    if not user:
        return api_error("Invalid credentials", status=401, code="INVALID_CREDENTIALS")

    token = issue_token(user.id, "user")
    return api_ok(
        {
            "token": token,
            "user": user_to_dict(user),
        },
        message="Login success",
    )


@csrf_exempt
def register_api(request: HttpRequest):
    if request.method != "POST":
        return api_error("Method not allowed", status=405, code="METHOD_NOT_ALLOWED")

    payload = parse_json_body(request)
    if payload is None:
        return api_error("Invalid JSON payload", status=400, code="INVALID_JSON")

    user_id = (payload.get("id") or "").strip()
    password = payload.get("password") or ""
    confirm_password = payload.get("confirmPassword") or ""

    if not user_id or not password:
        return api_error("id and password are required", status=400, code="VALIDATION_ERROR")
    if password != confirm_password:
        return api_error("Passwords do not match", status=400, code="PASSWORD_MISMATCH")
    if User.objects.filter(id=user_id).exists():
        return api_error("User already exists", status=409, code="USER_EXISTS")

    user = User.objects.create(id=user_id, password=password, name=user_id)
    return api_ok({"user": user_to_dict(user)}, message="Register success", status=201)


@csrf_exempt
@require_auth
def me_api(request: HttpRequest):
    if request.method != "GET":
        return api_error("Method not allowed", status=405, code="METHOD_NOT_ALLOWED")
    if request.api_user:
        return api_ok({"user": user_to_dict(request.api_user)})
    if request.api_admin:
        return api_ok({"user": admin_to_dict(request.api_admin)})
    return api_error("Unauthorized", status=401, code="UNAUTHORIZED")


@csrf_exempt
@require_auth
def users_api(request: HttpRequest):
    if request.api_identity["role"] != "admin":
        return api_error("Forbidden", status=403, code="FORBIDDEN")

    if request.method == "GET":
        query = (request.GET.get("q") or "").strip()
        gender = (request.GET.get("gender") or "").strip()
        education = (request.GET.get("education") or "").strip()
        smoking = (request.GET.get("smoking") or "").strip()

        users = User.objects.all()
        if query:
            users = users.filter(Q(name__icontains=query) | Q(id__icontains=query))
        if gender:
            users = users.filter(gender=gender)
        if education:
            users = users.filter(education=education)
        if smoking:
            users = users.filter(smoking=smoking)

        data = [user_to_dict(u) for u in users.order_by("id")]
        return api_ok({"items": data, "total": len(data)})

    if request.method == "POST":
        payload = parse_json_body(request)
        if payload is None:
            return api_error("Invalid JSON payload", status=400, code="INVALID_JSON")

        user_id = (payload.get("id") or "").strip()
        if not user_id:
            return api_error("id is required", status=400, code="VALIDATION_ERROR")
        if User.objects.filter(id=user_id).exists():
            return api_error("User already exists", status=409, code="USER_EXISTS")

        user = User.objects.create(
            id=user_id,
            password=payload.get("password") or "11111111",
            name=payload.get("name") or user_id,
            gender=payload.get("gender"),
            age=payload.get("age"),
            phonenumber=payload.get("phonenumber"),
            education=payload.get("education"),
            workout=payload.get("workout"),
            readnwrite=payload.get("readnwrite"),
            sleeping=payload.get("sleeping"),
            smoking=payload.get("smoking"),
            quitsmoke=payload.get("quitsmoke"),
            smokedeep=payload.get("smokedeep"),
            salary=payload.get("salary"),
            diet=payload.get("diet"),
            environment=payload.get("environment"),
            ADhistory=payload.get("ADhistory"),
            disease=payload.get("disease"),
            TBI=payload.get("TBI"),
        )
        return api_ok({"user": user_to_dict(user)}, status=201, message="User created")

    return api_error("Method not allowed", status=405, code="METHOD_NOT_ALLOWED")


@csrf_exempt
@require_auth
def user_detail_api(request: HttpRequest, user_id: str):
    is_admin = request.api_identity["role"] == "admin"
    is_self = request.api_identity["id"] == user_id

    if not is_admin and not is_self:
        return api_error("Forbidden", status=403, code="FORBIDDEN")

    user = User.objects.filter(id=user_id).first()
    if not user:
        return api_error("User not found", status=404, code="USER_NOT_FOUND")

    if request.method == "GET":
        return api_ok({"user": user_to_dict(user)})

    if request.method == "PUT":
        payload = parse_json_body(request)
        if payload is None:
            return api_error("Invalid JSON payload", status=400, code="INVALID_JSON")

        fields = [
            "name",
            "gender",
            "age",
            "phonenumber",
            "education",
            "workout",
            "readnwrite",
            "sleeping",
            "smoking",
            "quitsmoke",
            "smokedeep",
            "salary",
            "diet",
            "environment",
            "ADhistory",
            "disease",
            "TBI",
        ]
        for field in fields:
            if field in payload:
                setattr(user, field, payload.get(field))
        if "password" in payload and payload["password"]:
            user.password = payload["password"]
        user.save()
        return api_ok({"user": user_to_dict(user)}, message="User updated")

    if request.method == "DELETE":
        if not is_admin:
            return api_error("Forbidden", status=403, code="FORBIDDEN")
        PicTest.objects.filter(testId=user_id).delete()
        QuestionTest.objects.filter(testId=user_id).delete()
        MoCATest.objects.filter(testId=user_id).delete()
        user.delete()
        return api_ok(message="User deleted")

    return api_error("Method not allowed", status=405, code="METHOD_NOT_ALLOWED")


@csrf_exempt
@require_auth
def audio_upload_api(request: HttpRequest):
    if request.method != "POST":
        return api_error("Method not allowed", status=405, code="METHOD_NOT_ALLOWED")

    test_type = (request.POST.get("testType") or "").strip().lower()
    test_date = (request.POST.get("testDate") or "").strip()
    start_time = (request.POST.get("startTime") or "").strip()
    total_score = (request.POST.get("totalScore") or "").strip()
    requested_user_id = (request.POST.get("userId") or "").strip()
    if request.api_identity["role"] == "admin":
        user_id = requested_user_id or request.api_identity["id"]
    else:
        user_id = request.api_identity["id"]
    audio_file = request.FILES.get("audio")

    if not test_type:
        return api_error("testType is required", status=400, code="VALIDATION_ERROR")
    if not test_date:
        return api_error("testDate is required", status=400, code="VALIDATION_ERROR")
    if not audio_file:
        return api_error("audio file is required", status=400, code="VALIDATION_ERROR")
    if not User.objects.filter(id=user_id).exists():
        return api_error("User not found", status=404, code="USER_NOT_FOUND")

    audio_data = audio_file.read()
    stamp = datetime.now().strftime("%Y-%m-%d_%H-%M-%S")

    if test_type == "pic":
        if PicTest.objects.filter(testId=user_id, testDate=test_date, startTime=start_time).exists():
            return api_error("duplicate upload", status=409, code="DUPLICATE_UPLOAD")
        saved_file = ContentFile(audio_data, name=f"PicAudio_{user_id}_{stamp}.wav")
        obj = PicTest.objects.create(testId=user_id, testDate=test_date, startTime=start_time, audio=saved_file)
        return api_ok({"recordId": obj.record_id}, message="Audio uploaded")

    if test_type == "mmse":
        if QuestionTest.objects.filter(testId=user_id, testDate=test_date, startTime=start_time).exists():
            return api_error("duplicate upload", status=409, code="DUPLICATE_UPLOAD")
        saved_file = ContentFile(audio_data, name=f"MMSEAudio_{user_id}_{stamp}.wav")
        obj = QuestionTest.objects.create(
            testId=user_id,
            testDate=test_date,
            startTime=start_time,
            totalScore=total_score,
            audio=saved_file,
        )
        return api_ok({"recordId": obj.record_id}, message="Audio uploaded")

    if test_type == "moca":
        if MoCATest.objects.filter(testId=user_id, testDate=test_date, startTime=start_time).exists():
            return api_error("duplicate upload", status=409, code="DUPLICATE_UPLOAD")
        saved_file = ContentFile(audio_data, name=f"MoCAAudio_{user_id}_{stamp}.wav")
        obj = MoCATest.objects.create(
            testId=user_id,
            testDate=test_date,
            startTime=start_time,
            totalScore=total_score,
            audio=saved_file,
        )
        return api_ok({"recordId": obj.record_id}, message="Audio uploaded")

    return api_error("Unsupported testType", status=400, code="UNSUPPORTED_TEST_TYPE")


def spa_index(request: HttpRequest, unused_path: str | None = None):
    dist_index = os.path.join(settings.BASE_DIR, "frontend", "dist", "index.html")
    if not os.path.exists(dist_index):
        return HttpResponse("Frontend dist not found. Run `npm run build` in frontend first.", status=503)
    return FileResponse(open(dist_index, "rb"), content_type="text/html")


def _resolve_history_user_id(request: HttpRequest):
    user_id = (request.GET.get("userId") or "").strip()
    if request.api_identity["role"] == "admin":
        return user_id or None
    return request.api_identity["id"]


def _serialize_history_item(row, include_score=True):
    return {
        "recordId": row.record_id,
        "testDate": row.testDate,
        "startTime": row.startTime,
        "totalScore": getattr(row, "totalScore", None) if include_score else None,
    }


@csrf_exempt
@require_auth
def mmse_history_api(request: HttpRequest):
    if request.method != "GET":
        return api_error("Method not allowed", status=405, code="METHOD_NOT_ALLOWED")

    user_id = _resolve_history_user_id(request)
    if not user_id:
        return api_ok({"items": [], "total": 0})
    items = []
    for row in QuestionTest.objects.filter(testId=user_id).order_by("-testDate", "-record_id"):
        items.append(_serialize_history_item(row, include_score=True))
    return api_ok({"items": items, "total": len(items)})


@csrf_exempt
@require_auth
def moca_history_api(request: HttpRequest):
    if request.method != "GET":
        return api_error("Method not allowed", status=405, code="METHOD_NOT_ALLOWED")

    user_id = _resolve_history_user_id(request)
    if not user_id:
        return api_ok({"items": [], "total": 0})
    items = []
    for row in MoCATest.objects.filter(testId=user_id).order_by("-testDate", "-record_id"):
        items.append(_serialize_history_item(row, include_score=True))
    return api_ok({"items": items, "total": len(items)})


@csrf_exempt
@require_auth
def pic_history_api(request: HttpRequest):
    if request.method != "GET":
        return api_error("Method not allowed", status=405, code="METHOD_NOT_ALLOWED")

    user_id = _resolve_history_user_id(request)
    if not user_id:
        return api_ok({"items": [], "total": 0})
    items = []
    for row in PicTest.objects.filter(testId=user_id).order_by("-testDate", "-record_id"):
        items.append(_serialize_history_item(row, include_score=False))
    return api_ok({"items": items, "total": len(items)})
