#!/usr/bin/env bash
# 把汉化版站点发布到 GitHub Pages 的 gh-pages 分支。
# 发布结构（对应 https://<user>.github.io/shard-game/）：
#   /              ← zh-site/shard-game/ 的内容（首页、模拟器、沙盒、组件库、assets、vendor）
#   /save/         ← zh-site/save/（残局存档导入页）
# 站点内使用绝对路径 /shard-game/...，因此仓库名取 shard-game 即可与线上路径完全对齐，无需改写任何 JS。
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
REPO="${1:-https://github.com/LinLei0102/shard-game.git}"
DEPLOY="$ROOT/.deploy-gh-pages"

rm -rf "$DEPLOY"
mkdir -p "$DEPLOY/save"
cp -R "$ROOT/zh-site/shard-game/." "$DEPLOY/"
cp -R "$ROOT/zh-site/save/." "$DEPLOY/save/"
touch "$DEPLOY/.nojekyll"   # 关闭 Jekyll 处理，原样发布静态文件

git -C "$DEPLOY" init -q -b gh-pages
git -C "$DEPLOY" add -A
git -C "$DEPLOY" -c user.name="LinLei0102" -c user.email="876990765@qq.com" \
  commit -q -m "deploy: 汉化版站点（zh-CN）"
git -C "$DEPLOY" push -f "$REPO" gh-pages

echo "published: https://linlei0102.github.io/shard-game/"
