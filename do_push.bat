@echo off
cd /d C:\Users\Administrator\Projects\ExpatFinanceApp
git add -A
git commit -m "fix: Railway startup — add logging, increase healthcheck timeout, fix Dockerfile CMD"
git push
