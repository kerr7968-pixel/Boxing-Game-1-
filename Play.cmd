@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  for /d %%D in ("%ProgramFiles%\WindowsApps\OpenAI.CodexPrimaryRuntime*") do if exist "%%D\dependencies\node\bin\node.exe" set "PATH=%%D\dependencies\node\bin;%PATH%"
)
start "" /b node serve.cjs
timeout /t 2 >nul
start "" http://127.0.0.1:8766/
pause
