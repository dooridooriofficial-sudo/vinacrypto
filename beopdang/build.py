# template.html의 __IMAGES__ 자리에 캐릭터 이미지를 넣어 index.html을 만든다.
# 사용: python3 beopdang/build.py
import json, base64, pathlib
d = pathlib.Path(__file__).parent
names = ['whale', 'poodle', 'monkey', 'sheep', 'unicorn', 'king', 'cow', 'fox']
imgs = {n: 'data:image/jpeg;base64,' + base64.b64encode((d / 'characters' / f'{n}.jpg').read_bytes()).decode() for n in names}
t = (d / 'template.html').read_text(encoding='utf-8')
(d / 'index.html').write_text(t.replace('__IMAGES__', json.dumps(imgs)), encoding='utf-8')
print('index.html 생성 완료')
