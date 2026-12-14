# PC 로컬 수집기 설계 — 해외 XRP·SHIB·XLM 피드 → 도리뉴스 v2

2026-12-14 · 도리뉴스 v2 개편에 맞춰 정리했습니다.
**도리님 PC에서 0원으로 돌고, 사이트는 절대 건드리지 않습니다.** 수집 → 브리핑까지가 이 스크립트의 몫이고, 기사 작성·발행은 편집국(승인 절차)의 몫입니다.

---

## 1. 한 장 그림

```
[해외 매체 RSS 5곳]                       [도리님 PC · 3시간마다]
 Times Tabloid (1순위)   ─┐
 CoinDesk                 │
 Cointelegraph            ├─→  운영/v2_watch.py  ─→  운영/수집/v2/2026-12-14.json   (기계용)
 Decrypt                  │        │                  운영/수집/v2/2026-12-14.md     (사람용 브리핑)
 The Block                ─┘        │                  운영/수집/v2/seen.json        (중복 방지)
                                    │
                            코인 태깅·섹션 분류
                     XRP / SHIB / XLM / PORTFOLIO 10
                                    │
                                    ▼
              [편집국] 이슈보드 → 기자(초고) → 교열 → 원문 대조 → 편집장 승인 → 발행
                                    │
                                    ▼
                        lib/news.ts 맨 위에 기사 추가 → 빌드 → 배포
```

## 2. 스크립트

| 파일 | 역할 |
|---|---|
| `운영/v2_watch.py` | **v2 통합 수집기** — 5개 매체 RSS → 코인 태깅 → 섹션 분류 → 중복 제거 → JSON + Markdown 브리핑 |
| `운영/tt_feed.py` | Times Tabloid만 빠르게 훑기(기존) |
| `운영/intl_feed.py` | 국제 4매체만(기존) |
| `운영/kr_feed.py` | 국내(블록미디어·블루밍비트) |

`v2_watch.py` 는 파이썬 표준 라이브러리만 씁니다(설치 없음).

```bat
python 운영\v2_watch.py                  :: 최근 12시간
python 운영\v2_watch.py --hours 36
python 운영\v2_watch.py --section shib    :: SHIB 후보만
python 운영\v2_watch.py --dry-run         :: 저장 없이 화면만
```

출력 예 (2026-12-14 실제 실행):

```
도리뉴스 v2 수집 — 최근 36시간 · 후보 24건
Times Tabloid     9건   정상
CoinDesk          3건   정상
Cointelegraph     6건   정상
Decrypt           4건   정상
The Block         2건   정상
XRP 9건 · SHIB 0건 · XLM 1건 · PORTFOLIO 10 18건
```

**0건의 의미를 구분합니다.** `새 이슈 없음`(정상)과 `실패 — HTTPError`(피드 장애)를 매체별로 찍습니다. 이전 판에서 "조용히 0건"이 되던 문제를 없앤 부분입니다.

## 3. 무엇을 거르고 무엇을 남기나

- **남김**: 제목 또는 요약에 XRP·SHIB·XLM·BTC·ETH·ADA·BCH·BNB·TRX·ETC(또는 Ripple·Shiba Inu·Stellar·Cardano…)가 있는 기사.
- **거름**: `price prediction` · `technical analysis` · `weekly recap` · `roundup` · `sponsored` · `press release` · `giveaway` · `promo` — 도리뉴스가 다루지 않는 유형(가격 전망·광고·모음).
- **저장 안 함**: 원문 본문. 제목·주소·시각·요약 한 줄(300자)만 남깁니다. 재작성은 편집국이 하고, 원문을 그대로 옮기지 않습니다.
- **중복**: 링크 기준 `seen.json`(최근 5,000건)에 남겨 다시 브리핑에 올리지 않습니다.
- **매체 예절**: 매체 사이 1.2초 간격, UA에 사이트 주소 표기, 30초 타임아웃, 공개 RSS만.

## 4. PC 예약 실행 (윈도우 작업 스케줄러)

3시간마다 한 번, 창 없이:

```bat
schtasks /Create /TN "DooriNews v2 Watch" /SC HOURLY /MO 3 ^
 /TR "cmd /c cd /d C:\path\to\vinacrypto\doori-news && python 운영\v2_watch.py --hours 6 >> 운영\수집\v2\watch.log 2>&1" ^
 /ST 00:10 /F
```

- `--hours 6` (3시간 주기 × 여유 2배)로 겹쳐도 `seen.json` 이 중복을 막습니다.
- 로그는 `운영/수집/v2/watch.log`. **3일 연속 새 파일이 없으면 수집기가 멈춘 것**이므로, 이 신호를 텔레그램 봇(Secrets 3개 설정 후)으로 보내면 발행 감시까지 한 줄로 이어집니다.
- PC가 꺼져 있으면 안 돕니다. 24시간 감시가 필요하면 GitHub Actions 크론(`schedule:`)으로 같은 스크립트를 돌리면 됩니다(단, Actions에는 Python 설치 단계 한 줄 추가).

## 5. 편집국 연결 규칙 (v2 기사 만들기)

브리핑(`운영/수집/v2/*.md`)에서 후보를 고른 뒤:

1. **사실 확인** — 원문에서 숫자·날짜·기관명만 뽑아 표로 적는다. 확인 안 된 숫자는 쓰지 않는다.
2. **도리님 시각 1개 고르기** — 영상에서 이미 말한 프레임 중 하나를 붙인다: ① 양자 금융 대비(검증자 구조) ② 기관 테이블 합류 ③ 포트폴리오 10과 지수 상품(8/10). **기사 본문과 분리된 "DooriArk 시각" 상자**에 넣는다.
3. **재작성** — 원문 문장을 옮기지 않는다. 3개 언어(VI·JA·ZH-TW) 각각 새로 쓴다. 요약 3줄 + 소제목 4~5개 + 마지막 "무엇을 지켜볼까".
4. **그래픽 자체 제작** — 원문 사진 금지. `lib/news.ts` 의 `image`(16:9 대표) + `figure`(본문 도해). 만드는 법은 `운영/썸네일가이드.md`, v2 시범 기사 그래픽은 `work/g20-graphics.py` 참고.
5. **섹션 배치** — `coins` 배열이 `/vi/xrp/`·`/vi/shib/`·`/vi/xlm/`·`/vi/portfolio/` 를 결정한다. 예: `coins: ["XRP","XLM"]` → XRP·XLM 섹션에 동시 노출.
6. **발행** — `lib/news.ts` 맨 위에 추가 → `npm run build` → 커밋. **자동화가 `news.ts` 를 직접 고치는 것은 금지**(편집장 승인 뒤 발행 담당만).

## 6. 안전 규칙 (도리님 지시 반영)

- 금융·계정 로그인 없음. 공개 RSS만 읽습니다.
- 원문 100% 복사 금지 — 저장하는 것도 제목·주소·한 줄 요약까지.
- 사이트 파일 자동 수정 금지 — 수집기는 **읽기만** 하고, 발행은 승인 절차를 거칩니다.
- 매체 요청 간격·식별 UA 준수로 차단당하지 않게 합니다.
