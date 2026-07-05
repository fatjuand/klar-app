@echo off
cd /d C:\Users\Administrator\Projects\ExpatFinanceApp
git add -A
git commit -m "fix: simplify Railway — single requirements.txt + Procfile"
git push
del do_push.bat
