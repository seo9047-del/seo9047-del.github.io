# 귀선 증시 가이드 (Gwiseon Stock Guide)

한국 주식시장의 거래시간, 시장경보제도, 배당, 공모주 청약, 한·미 증시 일정, 2027년 1월 연말정산·세제 일정을 공식 자료로 확인해 정리한 **정적 웹사이트**입니다. 서버 코드 없이 GitHub Pages 같은 정적 호스팅에 그대로 올릴 수 있고, AI 에이전트가 읽기 좋도록 `llms.txt`·`llms-full.txt`·`robots.txt`·`sitemap.xml`·JSON-LD를 함께 제공합니다.

- 기준일: **2026-12-24**
- 공개 주소: <https://seo9047-del.github.io/>
- 언어: 한국어 (ko-KR)
- 개인정보: 사이트 코드·문서 어디에도 실명·전화번호·이메일·계정 정보를 넣지 않습니다. 브랜드 표기는 `귀선 증시 가이드`만 사용합니다.

## 파일 구조

```
.
├── index.html          메인 허브 — 거래시간, 가격제한폭, VI, 서킷브레이커, 결제
├── market-alert.html   시장경보제도 — 투자주의·투자경고·투자위험
├── dividend.html       배당 & 연말 일정 — 기준일·배당락·세금
├── ipo.html            공모주 청약 — 균등·비례배정, 증거금, 따따블
├── calendar.html       2026년 12월~2027년 1월 한·미 증시 일정 + 2027년 1월 연말정산·세제·공모주·휴장일
├── 404.html            없는 주소 안내
├── assets/
│   ├── style.css       공통 스타일 (라이트/다크 모드)
│   ├── site.js         테마 전환·모바일 메뉴
│   └── favicon.svg
├── robots.txt          검색엔진·AI 크롤러 허용
├── sitemap.xml
├── llms.txt            AI 에이전트용 요약 + 링크
├── llms-full.txt       AI 에이전트용 전체 문서
├── .nojekyll           GitHub Pages에서 Jekyll 처리 없이 그대로 서빙
└── .well-known/        (clue.ad 소유 확인 파일이 들어가는 자리)
```

## 배포 (GitHub Pages)

1. 저장소 이름이 `seo9047-del.github.io`이면 사이트가 루트 도메인(`https://seo9047-del.github.io/`)에 올라갑니다. 이때 `/llms.txt`와 `/.well-known/…`을 루트에 둘 수 있습니다.
2. 다른 이름의 저장소라면 하위 경로(`https://<계정>.github.io/<저장소>/`)가 되므로, `index.html`·`sitemap.xml`·`llms.txt`·JSON-LD의 절대 URL을 모두 바꿔야 합니다.
3. 설정 → Pages → Source: `Deploy from a branch`, Branch: `main`, Folder: `/` (root).
4. 배포 후 아래 주소가 200으로 응답하는지 확인합니다.
   - `/`, `/market-alert.html`, `/dividend.html`, `/ipo.html`, `/calendar.html`
   - `/robots.txt`, `/sitemap.xml`, `/llms.txt`, `/llms-full.txt`

## clue.ad 연동 (완료)

매체 ID **26** (`귀선 증시 가이드`, 도메인 `seo9047-del.github.io`)으로 등록되어 있습니다.

- 소유 확인 메타 태그: 모든 HTML `<head>`의 `<!-- CLUE_VERIFICATION_AND_TAG -->` 아래에 삽입
  - `clue-site-verification` = `0376184a5b800c22fdc791f5`
- 소유 확인 파일(방법 B, 예비): `/.well-known/clue-verify.txt` = 같은 코드
- JavaScript 태그(브라우징 에이전트): `data-site="site_Gar6HFNNUvEv" data-unit="unit_GxYPgYGKJsE"`
- llms.txt 슬롯: `unit_4P35jArOxWI` — `llms.txt`의 `## Sponsored` 링크
- 비밀 키(`sk_…`)는 서버 측 전용이며 이 저장소에 넣지 않습니다. 정적 사이트에서는 쓰지 않습니다.

확인:

```bash
curl -s https://seo9047-del.github.io/ | grep -c clue
curl -s https://seo9047-del.github.io/.well-known/clue-verify.txt
```

## 내용 갱신 주기

| 페이지 | 자주 바뀌는 항목 | 확인처 |
| --- | --- | --- |
| index, market-alert | 거래시간·가격제한폭·VI·경보 요건 | 한국거래소 규정 <https://regulation.krx.co.kr/> |
| dividend | 배당기준일·배당락일·세율 | 한국거래소 연말 공지, 국세청 |
| ipo | 증거금률·균형배정·상장일 규정 | 금융투자협회 규정, DART 증권신고서 |
| calendar | 휴장일·FOMC·금통위·지표 발표일·연말정산·공모주·2027년 휴장일 | 한국거래소, 한국은행, 연준, BEA, BLS, NYSE, 국세청, DART |

수치를 고칠 때는 `llms.txt`·`llms-full.txt`와 JSON-LD의 `dateModified`도 함께 갱신합니다.

## 검증

```bash
python3 -m http.server 8080
# 브라우저에서 http://localhost:8080/ 접속 → 5개 페이지 링크·모바일 뷰·콘솔 에러 확인
```

- 모든 내부 링크는 상대 경로라 로컬 서버와 어떤 정적 호스트에서도 동작합니다.
- 외부 폰트(jsDelivr Pretendard)가 차단되어도 시스템 폰트로 표시됩니다.
- 다크 모드는 OS 설정을 따르고, 우측 상단 버튼으로 수동 전환할 수 있습니다.

## 고지

이 사이트는 제도와 일정을 설명하는 정보 문서이며, 투자 권유나 법률·세무 자문이 아닙니다. 투자 판단과 결과는 투자자 본인에게 있습니다.
