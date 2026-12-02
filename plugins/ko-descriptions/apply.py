#!/usr/bin/env python3
"""ECC 플러그인의 슬래시 명령어·스킬 설명(description)을 한글로 바꿉니다.

사용법: python3 apply.py [ECC 폴더 ...]
  폴더를 안 주면 ~/.claude/plugins 아래의 ecc 설치본을 모두 찾아 적용합니다.
  번역은 ko/*.json (이름 -> 한글 설명)에서 읽고, 파일 이름순으로 뒤의 것이 앞의 것을 덮어씁니다.
  description: 줄 외의 내용은 건드리지 않으며, 여러 번 실행해도 결과가 같습니다.
"""
import glob
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))


def load_translations():
    ko = {"commands": {}, "skills": {}}
    for path in sorted(glob.glob(os.path.join(HERE, "ko", "*.json"))):
        kind = "commands" if os.path.basename(path).startswith("commands") else "skills"
        with open(path, encoding="utf-8") as f:
            ko[kind].update(json.load(f))
    return ko


def find_ecc_dirs():
    base = os.path.expanduser("~/.claude/plugins")
    found = []
    for pattern in ("cache/*/ecc/*", "marketplaces/ecc"):
        for d in glob.glob(os.path.join(base, pattern)):
            if os.path.isdir(os.path.join(d, "commands")) or os.path.isdir(os.path.join(d, "skills")):
                found.append(d)
    return found


def set_description(path, text):
    """머리말의 description을 text로 바꿉니다. 바뀌었으면 True."""
    with open(path, encoding="utf-8") as f:
        src = f.read()
    m = re.match(r"^---\n(.*?)\n---\n", src, re.S)
    if not m:
        return False
    lines = m.group(1).split("\n")
    start = next((i for i, l in enumerate(lines) if l.startswith("description:")), None)
    if start is None:
        return False
    end = start + 1
    while end < len(lines) and (lines[end].startswith((" ", "\t")) or lines[end] == ""):
        end += 1
    new = "description: " + json.dumps(text, ensure_ascii=False)
    if lines[start:end] == [new]:
        return False
    lines[start:end] = [new]
    out = "---\n" + "\n".join(lines) + "\n---\n" + src[m.end():]
    with open(path, "w", encoding="utf-8") as f:
        f.write(out)
    return True


def main():
    ko = load_translations()
    dirs = sys.argv[1:] or find_ecc_dirs()
    if not dirs:
        print("ECC 설치본을 찾지 못했습니다. 건너뜁니다.")
        return 0
    for d in dirs:
        changed = missing = 0
        for name, text in ko["commands"].items():
            p = os.path.join(d, "commands", name + ".md")
            if os.path.isfile(p):
                changed += set_description(p, text)
        for name, text in ko["skills"].items():
            p = os.path.join(d, "skills", name, "SKILL.md")
            if os.path.isfile(p):
                changed += set_description(p, text)
        for p in glob.glob(os.path.join(d, "commands", "*.md")):
            if os.path.basename(p)[:-3] not in ko["commands"]:
                missing += 1
        for p in glob.glob(os.path.join(d, "skills", "*", "SKILL.md")):
            if os.path.basename(os.path.dirname(p)) not in ko["skills"]:
                missing += 1
        print(f"{d}: 한글로 바꾼 파일 {changed}개, 번역표에 없는 파일 {missing}개")
    return 0


if __name__ == "__main__":
    sys.exit(main())
