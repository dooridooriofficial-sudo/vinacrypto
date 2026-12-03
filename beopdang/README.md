# 온라인 법당

3D 경내와 대법당을 걸어다니며 절·목탁·염주·향·연등·씽잉볼을 올리는 온라인 법당.
이 폴더는 vinacrypto 웹사이트와 별개이며, 사이트 빌드에 포함되지 않는다.

- 공개 링크: https://claude.ai/artifact/Ffrfp2nfJ9NxsYqrGDjB9L
- `index.html`: 완성본. 이 파일 하나만 브라우저로 열어도 동작한다(3D는 cdnjs의 three.js r128을 불러옴).
- `template.html`: 원본 소스. 캐릭터 이미지 자리가 `__IMAGES__`로 비어 있다.
- `characters/`: 코인 캐릭터 8종 이미지(꼬까신·브로니·빛슝이·부들이·고도리·퀴벌레·샤샤·슈퍼 시바).
- `build.py`: `python3 beopdang/build.py`로 template + 이미지 → index.html 생성.

기록 저장: claude.ai에서 열면 사용자 계정에, 그 밖에서는 브라우저(localStorage)에 저장된다.
