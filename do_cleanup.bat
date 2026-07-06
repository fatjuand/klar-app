@echo off
cd /d c:\Users\Administrator\Projects\ExpatFinanceApp
del do_commit.bat
del do_push_clean.bat
del do_push_debug.bat
del do_push.bat
del push.bat
del build_log.txt
git add -A
git status
git commit -m "chore: remove temporary bat files and build log"
git push origin main
del do_cleanup.bat
echo DONE
