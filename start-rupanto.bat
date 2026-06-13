@echo off
cd /d "%~dp0"
title Rupanto Server
echo Starting Rupanto at http://localhost:3000
echo Keep this window open while using the app.
echo.
if exist "C:\Program Files\nodejs\node.exe" set "PATH=C:\Program Files\nodejs;%PATH%"
where node
where npm.cmd
npm.cmd start
echo.
echo Server stopped. Read any error above.
pause
