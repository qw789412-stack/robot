@echo off
chcp 65001 >nul
setlocal EnableExtensions DisableDelayedExpansion
cd /d "%~dp0" || goto :error
set "GITHUB_USER=qw789412-stack"
set "REPO=robot"
set "REPO_URL=https://github.com/%GITHUB_USER%/%REPO%.git"
set "GCM_GITHUB_AUTHMODES=device"

echo.
echo G-01 robot - one-click website update
echo Target: %REPO_URL%
echo.
where git >nul 2>&1
if errorlevel 1 goto :git_missing
if not exist "index.html" goto :missing
if not exist "style.css" goto :missing
if not exist "main.js" goto :missing
if not exist "assets\g01.webp" goto :missing
if not exist "build.mjs" goto :missing
if not exist "package.json" goto :missing
if not exist ".github\workflows\pages.yml" goto :missing

echo [1/4] Check local repository...
if exist ".git" goto :check_branch
git init -b main
if errorlevel 1 goto :error
:check_branch
set "BRANCH="
for /f "delims=" %%B in ('git symbolic-ref --short HEAD') do set "BRANCH=%%B"
if not "%BRANCH%"=="main" goto :wrong_branch

set "ORIGIN="
for /f "delims=" %%R in ('git remote get-url origin 2^>nul') do set "ORIGIN=%%R"
if not defined ORIGIN goto :new_origin
if /i "%ORIGIN%"=="%REPO_URL%" goto :stage
if /i "%ORIGIN%"=="https://github.com/%GITHUB_USER%/%REPO%" goto :stage
goto :wrong_origin

:new_origin
git remote add origin "%REPO_URL%"
if errorlevel 1 goto :error

:stage
echo.
echo [2/4] Stage website source and deployment workflow...
git add -- index.html style.css main.js assets build.mjs package.json README.md .github/workflows/pages.yml .gitignore "%~nx0"
if errorlevel 1 goto :error

echo.
echo [3/4] Commit changes...
git diff --cached --quiet
if errorlevel 2 goto :error
if not errorlevel 1 goto :push
git commit -m "Update G-01 website"
if errorlevel 1 goto :commit_error

:push
echo.
echo [4/4] Push to GitHub...
echo If GitHub requests authentication, use your own device code.
git push -u origin main
if errorlevel 1 goto :push_error
echo.
echo SUCCESS: Git push completed.
echo Wait for the GitHub Actions deployment to finish.
echo Settings: https://github.com/%GITHUB_USER%/%REPO%/settings/pages
echo Actions: https://github.com/%GITHUB_USER%/%REPO%/actions
echo Website: https://%GITHUB_USER%.github.io/%REPO%/
pause
exit /b 0

:git_missing
echo ERROR: Git not found. Install Git for Windows or check PATH.
goto :fail
:missing
echo ERROR: Required website files missing. Extract the entire ZIP first.
goto :fail
:wrong_branch
echo ERROR: Current branch is not main. No changes pushed.
goto :fail
:wrong_origin
echo ERROR: Origin is not the robot repository. No changes pushed.
echo Current origin: "%ORIGIN%"
echo Expected origin: "%REPO_URL%"
goto :fail
:commit_error
echo ERROR: Commit failed. Check Git author identity and the message above.
goto :fail
:push_error
echo ERROR: Push failed. Review Git's message above.
echo Check repository robot exists under your GitHub account.
echo Check your device authorization and network.
echo If non-fast-forward occurs, stop and reconcile the remote. No force push.
goto :fail
:error
echo ERROR: A Git or folder command failed. Review its original message.
:fail
pause
exit /b 1
