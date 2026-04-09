# ADCollectWeb / CollectWeb

一个前后端一体的采集/管理 Web 应用：后端使用 **Django** 提供 REST API 与静态资源服务，前端使用 **React + TypeScript + Vite** 构建单页应用（SPA），并由 Django 在 `/app/*` 路径下托管构建产物。

## 功能概览

- 登录/注册
- 用户管理（管理员）
- 录音上传
- 历史记录
- 前端 SPA

## 技术栈

- 后端：Django（项目文件注释为 2.2.x）、`django-cors-headers`
- 数据库：默认 SQLite（`db.sqlite3`），`collectWeb/settings.py` 中保留了 MySQL 配置注释
- 前端：React 18 + TypeScript + Vite（见 `frontend/package.json`）
- 部署/运行：
  - 本地开发：Django `runserver` + Vite dev server（5173）
  - 生产/平台：`Procfile` 使用 `gunicorn collectWeb.wsgi:application`；`vercel.json` 提供 Vercel 路由配置
  - 打包：PyInstaller（`manage.spec`、`start_app.spec`）+ Inno Setup（`setup_script.iss`）


## 本地开发启动

### 1) 后端（Django）

建议使用虚拟环境（venv/conda 均可），安装依赖（示例）：

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1

pip install "Django==2.2.*" django-cors-headers pymysql
```

初始化数据库（首次运行建议执行）：

```powershell
python manage.py migrate
```

启动后端：

```powershell
python manage.py runserver 127.0.0.1:8000
```

访问：

- SPA：`http://127.0.0.1:8000/app/login`
- Django Admin：`http://127.0.0.1:8000/admin/`

### 2) 前端（Vite）

- Vite 默认端口为 `5173`（见 `frontend/vite.config.ts`）。
- 开发时 `/api`、`/media`、`/static` 会代理到 `http://127.0.0.1:8000`。

rontend/dist/index.html` 作为 SPA 入口提供在 `/app/*`。

## 管理员账号（重要）

本项目的“管理员”登录走自定义 `Admin` 模型与 API（不是 Django 自带用户体系）。
