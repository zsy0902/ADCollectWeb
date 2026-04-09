"""collectWeb URL Configuration"""

from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import path
from django.views.generic.base import RedirectView

from . import api

urlpatterns = [
    path("admin/", admin.site.urls),
    path("favicon.ico", RedirectView.as_view(url="/static/favicon.ico", permanent=False)),

    # SPA entry
    path("app/", api.spa_index, name="spa_app"),
    path("app/<path:unused_path>/", api.spa_index, name="spa_app_routes"),
    path("", RedirectView.as_view(url="/app/login", permanent=False)),

    # REST API
    path("api/auth/login", api.login_api),
    path("api/auth/register", api.register_api),
    path("api/auth/me", api.me_api),
    path("api/users", api.users_api),
    path("api/users/<str:user_id>", api.user_detail_api),
    path("api/audio/upload", api.audio_upload_api),
    path("api/tests/pic/history", api.pic_history_api),
    path("api/tests/mmse/history", api.mmse_history_api),
    path("api/tests/moca/history", api.moca_history_api),
]

urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
