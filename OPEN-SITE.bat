@echo off
setlocal
title Laconio Website Launcher
cd /d "%~dp0"

set "NODE_EXE=%LOCALAPPDATA%\Programs\nodejs\node.exe"
if not exist "%NODE_EXE%" (
  for /f "delims=" %%i in ('where node 2^>nul') do set "NODE_EXE=%%i"
)

if exist "%NODE_EXE%" (
  start "Laconio Local Server" "%NODE_EXE%" "%~dp0scripts\serve-dist.mjs" 8781
  timeout /t 1 /nobreak >nul
  start "" "http://127.0.0.1:8781/"
) else (
  start "" "%~dp0dist\index.html"
)
exit /b 0
