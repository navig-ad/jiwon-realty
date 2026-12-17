# 지원공인중개사사무소 웹사이트

- 제작·운영: 나빅(NAVIG) 나빅애드 / 고객: 지원공인중개사사무소 (대표 김함중, 안산 상록구 석삼말로 21-1)
- 호스팅: GitHub Pages (무료), 저장소 navig-ad/jiwon-realty. 빌드 도구 없음, 순수 HTML/CSS/JS.
- 저작권: LICENSE 참고 (All rights reserved, 오픈소스 아님)

## 구조
- `index.html` 모든 문구. 섹션마다 `<!-- ===== -->` 주석으로 구분
- `assets/css/style.css` 디자인. 색은 맨 위 `:root` 변수만 수정
- `assets/brand/` 지원이 심볼마크(jiwoni-mark.png)·부엉이·아이콘·대표 사진·공유 이미지(og.jpg)
- - `_src/` 원본·작업 시트 (배포 제외)

## 수정 규칙 (나빅 내부)
1. 매물 가격·현재 매물은 올리지 않는다 (공인중개사법 표시·광고 규정, 허위매물 위험). 현재 매물은 전화 안내.
2. 하단 법정 표시(상호, 대표, 등록번호, 소재지, 전화)는 지우지 않는다.
3. 영업시간은 대표 확인 전까지 표기하지 않는다.
4. 도메인 연결: 고객 도메인 구매 후 DNS 설정, 저장소에 `CNAME` 추가, canonical·og·sitemap 주소 교체.

## v1.4 (12/17) 벤치마킹 반영
- 알스퀘어: 빠른 메뉴(전화·보수 계산·길찾기·위로), 지역 해시태그
- 젠스타메이트: 숫자 카운트업과 기준일 표기
- 집토스: 주택 중개보수 계산기(경기도 상한요율, 시행규칙 별표1), 조건 고르기 상담 카드, 계약 점검표
- 중개보수 요율이 바뀌면 assets/js/main.js 의 SALE·LEASE 표만 고친다.

## v1.5 (12/17) 글 줄이기, 여백, 전화 전환, AI 티 제거
- 참고 도구(별점 순): pbakaus/impeccable(감지기 63규칙, 검사 결과 24건 → 0건), Leonxlnx/taste-skill, anthropics/skills frontend-design, epoko77-ai/im-not-ai(한글 문구)
- 영어 소제목(ABOUT 등)·한 단어 색 강조·기울인 카드·스크롤마다 나타나는 효과 제거, 흰 바탕과 주황 띠 한 곳
- 전화: 첫 화면 큰 번호, 계산 결과·조건 고르기·점검표 끝에 전화 버튼, PC는 번호 안내 창(복사), PC 떠 있는 전화 버튼, 모바일 하단 바
- 검사: `npx impeccable detect index.html assets/css/style.css`
