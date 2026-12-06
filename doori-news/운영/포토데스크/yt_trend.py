"""베트남 크립토 유튜브 인기 썸네일 조사 — 하루 조회수(조회수 ÷ 올린 지 며칠)로 줄 세운다.

사용법: python3 doori-news/운영/포토데스크/yt_trend.py [개수=12]
결과:   운영/포토데스크/조사-인기썸네일.jpg (상위 썸네일 모음) + 화면에 목록
매주 일요일 편집회의에서 퀴벌레·포토 데스크가 보고, 틀(README.md)의 "인기 공식"을 고친다.
주의: 조회수는 채널 크기 영향이 크다. 썸네일 하나만의 힘으로 읽지 말고 여러 채널에 공통인 것만 따른다.
"""
import io, json, os, re, subprocess, sys, urllib.parse
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
QUERIES = ["tin tức bitcoin hôm nay", "phân tích XRP", "tin crypto việt nam", "altcoin hôm nay", "bitcoin sập",
           "XRP tin nóng", "crypto tin nóng hôm nay", "ethereum hôm nay", "memecoin việt nam", "đầu tư crypto"]
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36"


def num(t):
    m = re.search(r"([\d.,]+)\s*(N|n|K|k|Tr|tr|M|Tỷ|tỷ)?", t.replace(" ", " "))
    if not m:
        return 0
    v = float(m.group(1).replace(".", "").replace(",", "."))
    return int(v * {"n": 1e3, "k": 1e3, "tr": 1e6, "m": 1e6, "tỷ": 1e9}.get((m.group(2) or "").lower(), 1))


def days(p):
    m = re.match(r"(\d+)\s*(giây|phút|giờ|ngày|tuần|tháng|năm)", p)
    if not m:
        return 9999
    return max(0.5, int(m.group(1)) * {"giây": 1 / 86400, "phút": 1 / 1440, "giờ": 1 / 24, "ngày": 1, "tuần": 7, "tháng": 30, "năm": 365}[m.group(2)])


def walk(o):
    if isinstance(o, dict):
        if "videoRenderer" in o:
            yield o["videoRenderer"]
        for v in o.values():
            yield from walk(v)
    elif isinstance(o, list):
        for v in o:
            yield from walk(v)


def main():
    n = int(sys.argv[1]) if len(sys.argv) > 1 else 12
    seen = {}
    for q in QUERIES:
        html = subprocess.run(["curl", "-sL", "-m", "20", "-A", UA, "-H", "Accept-Language: vi-VN",
                               "https://www.youtube.com/results?hl=vi&gl=VN&search_query=" + urllib.parse.quote(q)],
                              capture_output=True, text=True).stdout
        m = re.search(r"var ytInitialData = (\{.*?\});</script>", html)
        if not m:
            continue
        for r in walk(json.loads(m.group(1))):
            vid = r.get("videoId")
            pub = r.get("publishedTimeText", {}).get("simpleText", "")
            vc = r.get("viewCountText", {})
            vct = vc.get("simpleText") or "".join(x.get("text", "") for x in vc.get("runs", []))
            if not vid or vid in seen or not pub or "đang xem" in vct:
                continue
            seen[vid] = dict(v=vid, c="".join(x.get("text", "") for x in r.get("ownerText", {}).get("runs", [])),
                             t="".join(x.get("text", "") for x in r.get("title", {}).get("runs", [])),
                             views=num(vct), pub=pub)
    for r in seen.values():
        r["vpd"] = r["views"] / days(r["pub"])
    top = sorted(seen.values(), key=lambda r: -r["vpd"])[:n]
    if not top:
        print("유튜브 결과 없음 (네트워크 또는 페이지 구조 변경)")
        return 1
    f = ImageFont.truetype(os.path.join(HERE, "fonts", "BeVietnamPro-700.ttf"), 16)
    W, H, cols = 480, 270, 4
    sheet = Image.new("RGB", (cols * W, ((len(top) + cols - 1) // cols) * (H + 26)), "white")
    d = ImageDraw.Draw(sheet)
    for i, r in enumerate(top):
        print(f"{i + 1:>2}. {int(r['vpd']):>8,}/ngày  {r['c'][:22]:<22} {r['t'][:60]}")
        b = subprocess.run(["curl", "-s", "-m", "15", f"https://i.ytimg.com/vi/{r['v']}/hqdefault.jpg"], capture_output=True).stdout
        try:
            im = Image.open(io.BytesIO(b)).convert("RGB").crop((0, 45, 480, 315))
        except Exception:
            continue
        x, y = (i % cols) * W, (i // cols) * (H + 26)
        sheet.paste(im, (x, y))
        d.text((x + 4, y + H + 3), f"{i + 1}. {r['c'][:24]} · {int(r['vpd']):,}/ngày", font=f, fill="black")
    out = os.path.join(HERE, "조사-인기썸네일.jpg")
    sheet.save(out, quality=80)
    print("저장:", out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
