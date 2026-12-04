# 호스팅판 만들기: ../index.html + 실시간 방 연결(shim.js) + 공유 미리보기 정보
import pathlib
d = pathlib.Path(__file__).parent
s = (d.parent / 'index.html').read_text(encoding='utf-8')
head = ('<!doctype html><html lang="ko"><head><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">'
        '<meta property="og:title" content="사이버 법당 · doori">'
        '<meta property="og:description" content="링크로 들어와 함께 절하고, 방석에 앉고, 경내를 걷는 온라인 법당">'
        '<meta property="og:image" content="https://doori-beopdang.higgsfield.app/cover.jpg">'
        '<meta name="twitter:card" content="summary_large_image">'
        '<style>*,*::before,*::after{box-sizing:border-box}body{margin:0}</style>'
        '<script src="shim.js"></script></head><body>')
(d / 'index.html').write_text(head + s + '</body></html>', encoding='utf-8')
print('hosted/index.html 생성')
