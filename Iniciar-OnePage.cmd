@echo off
cd /d "%~dp0"
if not exist node_modules\.bin\vite.cmd (
  call npm.cmd ci --ignore-scripts
  if errorlevel 1 goto fail
)
if not exist dist\main.js goto build
if exist apps\web\dist\index.html goto launch
:build
call npm.cmd run build
if errorlevel 1 goto fail
:launch
node scripts/demo.mjs --open
if not errorlevel 1 exit /b 0
:fail
echo Nao foi possivel iniciar. Confira o Node.js 24 e as portas 3100 e 55438.
pause
exit /b 1
