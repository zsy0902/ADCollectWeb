param(
  [switch]$SkipInstall
)

$ErrorActionPreference = "Stop"

Write-Host "[1/5] Build frontend"
Push-Location frontend
if (-not $SkipInstall) {
  npm install
}
npm run build
Pop-Location

Write-Host "[2/5] Collect Django static files"
$env:STATIC_ROOT = Join-Path (Get-Location) "staticfiles_build"
python manage.py collectstatic --noinput

Write-Host "[3/5] Build Django executable"
pyinstaller manage.spec --clean

Write-Host "[4/5] Build launcher executable"
pyinstaller start_app.spec --clean

Write-Host "[5/5] Done. Output folders: dist/manage and dist/start_app"

