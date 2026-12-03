@echo off
rem Run once: lets the nhl-picks Cloudflare worker start the GitHub update every hour.
rem It stores this PC's GitHub login (phamleon2000) as a secret on the worker, then sends the changes to GitHub.
cd /d "%~dp0online"
echo Saving the GitHub login as a Cloudflare worker secret...
gh auth token | npx.cmd --yes wrangler@4 secret put GH_TOKEN
if errorlevel 1 (echo. & echo Saving the secret failed. See the message above. & pause & exit /b 1)
cd /d "%~dp0"
call "%~dp0Push NHL Changes.bat"
