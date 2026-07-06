@echo off
cd /d C:\Users\Administrator\Projects\ExpatFinanceApp
git add -A
git commit -m "fix: read OPENAI_API_KEY from os.environ directly, better error messages"
git push
