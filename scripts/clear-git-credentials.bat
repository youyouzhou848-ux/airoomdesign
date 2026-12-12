@echo off
echo ========================================
echo 清除 Git 凭证缓存
echo ========================================
echo.

echo 正在清除 Git Credential Manager 缓存...
git credential-manager erase https://github.com

echo.
echo 已清除 GitHub 凭证缓存
echo.
echo 下次推送时，Git 会提示你重新登录
echo 请确保使用与 youyouzhou848-ux 一致的 GitHub 账户
echo.
pause
