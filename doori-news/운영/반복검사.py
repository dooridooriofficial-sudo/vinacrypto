"""로봇 같은 반복 문구 검사 — 발행 전에 돌린다 (발행인 2026-12-06 "로보트처럼 반복적인 문구는 사용하지 않도록").

  python3 운영/반복검사.py            # 최근 베트남어 기사 전체 검사
  python3 운영/반복검사.py <slug>     # 이 기사만 다른 기사들과 비교

잡는 것:
  1) 금지 문구 (상투어·고정 도장·기사 안 면책 문장 — 면책은 사이트가 기사 끝에 자동으로 붙인다)
  2) 같은 소제목이 두 기사 이상에 (소제목은 기사 내용에 맞게 새로)
  3) 같은 6단어 연속이 세 기사 이상에
  4) 한 기사 안 → 줄이 같은 말로 시작
문제가 있으면 종료 코드 1. 기자는 고쳐서 다시 돌린다.
"""
import json, os, re, sys
from collections import defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = open(os.path.join(HERE, "..", "lib", "news.ts"), encoding="utf-8").read()

BANNED = [
    "Góc nhìn DooriNews", "Độ nóng", "Tóm tắt 3 dòng", "Câu hỏi cho bạn", "Giải thích thuật ngữ",
    "không phải lời khuyên đầu tư", "Anh em", "ơi", "Nói thật là", "Hãy cùng", "cùng tìm hiểu",
    "Không thể phủ nhận", "Câu hỏi đặt ra là", "Thời gian sẽ trả lời", "hãy chờ xem", "Chỉ có thời gian",
    "Trong bối cảnh", "Điều này cho thấy", "Có thể nói", "Tóm lại", "Nhìn chung", "Không chỉ vậy",
    "đáng chú ý là", "một điều chắc chắn", "cuộc chơi", "con dao hai lưỡi", "tàu lượn", "bức tranh",
]


def articles():
    out = []
    for m in re.finditer(r'"?slug"?: "([^"]+)"', SRC):
        nxt = re.search(r'"?slug"?: "', SRC[m.end():])
        chunk = SRC[m.start(): m.end() + (nxt.start() if nxt else len(SRC))]
        if not re.search(r'"?locale"?: "vi"', chunk):
            continue
        raw = chunk
        t0 = re.search(r'"?title"?: ', chunk)
        s0 = re.search(r'\n\s*"?source"?: ', chunk)
        chunk = chunk[t0.start() if t0 else 0: s0.start() if s0 else len(chunk)]
        chunk = re.sub(r'"?(title|excerpt|body|h|p)"?: ', "", chunk)
        heads = re.findall(r'"?h"?: "((?:[^"\\]|\\.)*)"', raw)
        texts = [json.loads('"' + t + '"') for t in re.findall(r'"((?:[^"\\]|\\.)*)"', chunk)]
        out.append((m.group(1), [json.loads('"' + h + '"') for h in heads], " ".join(texts), texts))
    return out


def main():
    arts = articles()
    only = sys.argv[1] if len(sys.argv) > 1 else None
    probs = []
    heads = defaultdict(set)
    grams = defaultdict(set)
    for slug, hs, text, texts in arts:
        for h in hs:
            heads[h.lower()].add(slug)
        w = re.findall(r"\w+", text.lower())
        for i in range(len(w) - 5):
            grams[" ".join(w[i:i + 6])].add(slug)
    for slug, hs, text, texts in arts:
        if only and slug != only:
            continue
        for b in BANNED:
            if re.search(r"(?<!\w)" + re.escape(b) + r"(?!\w)", text, re.I):
                probs.append(f"[{slug}] 금지 문구: {b}")
        for h in hs:
            if len(heads[h.lower()]) > 1:
                probs.append(f"[{slug}] 소제목 반복: \"{h}\" (다른 기사: {', '.join(sorted(heads[h.lower()] - {slug}))})")
        arrows = [t[1:].strip().split()[:2] for t in texts if t.startswith("→")]
        starts = [" ".join(a) for a in arrows]
        for s_ in set(starts):
            if starts.count(s_) > 1:
                probs.append(f"[{slug}] → 줄이 같은 말로 시작: \"{s_}\"")
        w = re.findall(r"\w+", text.lower())
        seen = set()
        for i in range(len(w) - 5):
            g = " ".join(w[i:i + 6])
            if len(grams[g]) >= 3 and g not in seen:
                seen.add(g)
                probs.append(f"[{slug}] 세 기사 이상 같은 표현: \"{g}\"")
    for p in sorted(set(probs)):
        print(p)
    print(f"검사 {len(arts)}건, 문제 {len(set(probs))}개")
    return 1 if probs else 0


if __name__ == "__main__":
    sys.exit(main())
