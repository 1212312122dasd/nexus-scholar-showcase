#!/bin/bash
# 用法: GH_TOKEN=github_pat_xxx bash push.sh
set -e
cd "$(dirname "$0")"
: "${GH_TOKEN:?请先设置 GH_TOKEN 环境变量}"

REPO="fictional-octo-tribble"
OWNER="1212312122dasd"

# 走 HTTPS + token，不写入 .git/config
git push "https://${GH_TOKEN}@github.com/${OWNER}/${REPO}.git" HEAD:main --force

echo "PUSHED: https://github.com/${OWNER}/${REPO}"
