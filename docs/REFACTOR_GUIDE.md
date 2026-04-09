# CollectWeb 2.0 重构指南

## 1. 工程目录（前后端一体）

```text
collectWeb2.0/
├─ collectWeb/                      # Django 应用
│  ├─ api.py                        # REST API（登录/注册/用户/音频上传）
│  ├─ models.py
│  ├─ settings.py                   # CORS、静态资源、数据库配置
│  ├─ urls.py                       # API + SPA 路由入口
│  └─ migrations/
├─ frontend/                        # React18 + TS + Vite
│  ├─ src/
│  │  ├─ api/
│  │  │  ├─ request.ts              # Axios 实例与拦截器
│  │  │  ├─ auth.ts
│  │  │  ├─ users.ts
│  │  │  └─ audio.ts
│  │  ├─ components/
│  │  │  ├─ admin/AdminPanel.tsx
│  │  │  ├─ auth/{Login,Register}.tsx
│  │  │  ├─ collector/AudioCollector.tsx
│  │  │  ├─ forms/UserForm.tsx
│  │  │  ├─ common/{PageLoader,RequireAuth}.tsx
│  │  │  └─ layout/AppLayout.tsx
│  │  ├─ context/AppStateContext.tsx
│  │  ├─ hooks/{useAppState,useAuth,useAudioRecorder}.ts
│  │  ├─ pages/
│  │  ├─ router/index.tsx
│  │  ├─ styles/global.css
│  │  ├─ types/index.ts
│  │  ├─ App.tsx
│  │  └─ main.tsx
│  ├─ package.json
│  ├─ tsconfig.json
│  └─ vite.config.ts
├─ scripts/
│  └─ build_release.ps1             # 一键构建+打包
├─ manage.py
├─ manage.spec                      # Django PyInstaller 配置
└─ start_app.spec                   # 启动器 PyInstaller 配置
```

## 2. 前后端接口（REST）

- `POST /api/auth/login`：登录
- `POST /api/auth/register`：注册
- `GET /api/auth/me`：获取当前用户
- `GET /api/users`：用户列表（支持筛选）
- `POST /api/users`：创建用户
- `GET /api/users/<user_id>`：用户详情
- `PUT /api/users/<user_id>`：更新用户
- `DELETE /api/users/<user_id>`：删除用户
- `POST /api/audio/upload`：上传录音
- `GET /api/tests/mmse/history`：MMSE 历史记录
- `GET /api/tests/moca/history`：MoCA 历史记录

## 3. 新路由（React SPA）

- `/app/login`
- `/app/register`
- `/app/collector`
- `/app/mmse`
- `/app/moca`
- `/app/mmse/submit`
- `/app/moca/submit`
- `/app/user-form`
- `/app/admin`

说明：Django `urls.py` 已切换为仅保留 `SPA + API`，旧模板路由（`/user_func/*`、`/admin_func/*`）不再作为运行入口。

## 4. CORS 配置

在 `collectWeb/settings.py` 中：

- 启用 `corsheaders` 应用与中间件
- `CORS_URLS_REGEX = r'^/api/.*$'` 仅放行 API
- `CORS_ALLOW_ALL_ORIGINS` 可通过环境变量控制
- `CORS_ALLOWED_ORIGINS` 支持本地 Vite 开发域名

## 5. 构建与打包

1. 前端构建

```powershell
cd frontend
npm install
npm run build
```

2. Django 收集静态资源

```powershell
$env:STATIC_ROOT = "d:\Web_python\collectWeb2.0\staticfiles_build"
python manage.py collectstatic --noinput
```

3. PyInstaller 打包

```powershell
pyinstaller manage.spec --clean
pyinstaller start_app.spec --clean
```

4. 一键脚本

```powershell
powershell -ExecutionPolicy Bypass -File scripts/build_release.ps1
```

## 6. 运行方式

### 开发模式

- Django：`python manage.py runserver 127.0.0.1:8000`
- Vite：`cd frontend && npm run dev`
- 访问：`http://127.0.0.1:8000/app/login`

### 打包后

- 运行：`dist/start_app/start_app.exe`
