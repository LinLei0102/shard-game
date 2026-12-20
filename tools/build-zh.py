# -*- coding: utf-8 -*-
"""从 backup/original/shard-game 生成 zh-site/shard-game（保留已有 zh-overlay.js）。"""
import os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "backup", "original", "shard-game")
DST = os.path.join(ROOT, "zh-site", "shard-game")

PAGE_PATCHES = {
    "index.html": {
        "rel": "./",
        "title": "怪奇碎晶",
    },
    "simulator/index.html": {
        "rel": "../",
        "title": "怪奇碎晶 · 模拟器",
    },
    "shape-sandbox/index.html": {
        "rel": "../",
        "title": "怪奇碎晶 · 形态沙盒",
    },
    "moon-sandbox/index.html": {
        "rel": "../",
        "title": "怪奇碎晶 · 月球沙盒",
    },
    "storybook/index.html": {
        "rel": "../",
        "title": "怪奇碎晶 · 组件库",
    },
}

IMPORT_REPLACEMENTS = {
    '"three": "https://unpkg.com/three@0.160.0/build/three.module.js"':
        '"three": "/shard-game/vendor/three.module.js"',
    '"cannon-es": "https://cdn.jsdelivr.net/npm/cannon-es@0.20.0/dist/cannon-es.js"':
        '"cannon-es": "/shard-game/vendor/cannon-es.js"',
}


def copy_tree():
    for dirpath, dirnames, filenames in os.walk(SRC):
        rel = os.path.relpath(dirpath, SRC)
        out_dir = DST if rel == "." else os.path.join(DST, rel)
        os.makedirs(out_dir, exist_ok=True)
        for fn in filenames:
            s = os.path.join(dirpath, fn)
            d = os.path.join(out_dir, fn)
            shutil.copy2(s, d)


def patch_html(rel, cfg):
    path = os.path.join(DST, rel)
    with open(path, encoding="utf-8") as f:
        s = f.read()
    orig = s

    s = s.replace('<html lang="en">', '<html lang="zh-CN">')
    s = re.sub(r"<title>.*?</title>", f"<title>{cfg['title']}</title>", s, count=1)
    if 'rel="icon"' not in s:
        s = s.replace('<meta charset="UTF-8">', '<meta charset="UTF-8">\n  <link rel="icon" href="data:,">', 1)

    for a, b in IMPORT_REPLACEMENTS.items():
        s = s.replace(a, b)

    # 注入覆盖层脚本（放在 head 末尾，defer 执行）
    tag = f'  <script src="{cfg["rel"]}zh-overlay.js" defer></script>\n'
    if "zh-overlay.js" not in s:
        s = s.replace("</head>", tag + "</head>", 1)

    if s != orig:
        with open(path, "w", encoding="utf-8", newline="\n") as f:
            f.write(s)
    print("patched", rel)


def patch_css():
    css_path = os.path.join(DST, "assets", "ConfirmButton-C5U4Wx_d.css")
    with open(css_path, encoding="utf-8") as f:
        s = f.read()
    local_imports = '@import url("../vendor/fonts/science-gothic.css");@import url("../vendor/fonts/space-mono.css");'
    s2, n = re.subn(r'@import"[^"]*fonts\.googleapis\.com[^"]*";', local_imports, s, count=1)
    if n == 0 and "vendor/fonts/science-gothic.css" not in s:
        print("WARN: google fonts @import not found in ConfirmButton css")
    with open(css_path, "w", encoding="utf-8", newline="\n") as f:
        f.write(s2)
    print("patched css (imports replaced:", n, ")")


def main():
    copy_tree()
    for rel, cfg in PAGE_PATCHES.items():
        patch_html(rel, cfg)
    patch_css()


if __name__ == "__main__":
    main()
