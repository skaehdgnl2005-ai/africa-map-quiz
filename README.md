# africa-map-quiz — 지도에서 아프리카 54개국을 맞히는 퀴즈

> A bilingual (Korean/English) map quiz that highlights one of 54 African countries and asks you to name it. React 19 + d3-geo, deployed on Firebase Hosting.

**한 줄로**: 지도에 표시된 나라를 보기 5개 중에서 고르며 아프리카 54개국의 위치를 익히는 웹 퀴즈. [바로 해보기](https://africa-quiz-app-2026.web.app)

## 무엇을 만들었나

- 문제마다 나라 하나를 강조하고, 그 나라의 중심과 면적에 맞춰 지도를 이동·확대
- 한국어 / 영어, 문제 수 선택, 다크 모드
- 끝나면 점수와 틀린 나라 목록을 보여준다

## 왜 이렇게 만들었나

- **지도 데이터를 앱에 포함했다.** 전 세계 GeoJSON에서 아프리카만 추려(`extract-africa-geo.js`) 같은 도메인에서 불러오므로 외부 서버나 CORS에 의존하지 않는다.
- **문제로 낼 나라의 기준을 정했다.** 원본 목록에 섞인 해외령 등을 빼고 54개국만 남겼다(`clean-data.js`).

## 어떻게 검증했나

- `validate.js`: 기준 목록 54개국과 대조해 누락 0, 초과 0, 모든 나라에 지도 도형이 있음을 확인 (2026-12-15)
- ESLint 오류 0, 프로덕션 빌드 통과
- 자동화된 UI 테스트는 없다

## 기술 스택

React 19 · Vite 7 · Tailwind CSS 4 · react-simple-maps · d3-geo · Firebase Hosting

## 실행 방법

```bash
npm install --legacy-peer-deps   # react-simple-maps의 peer 범위에 React 19가 없다
npm run dev
node validate.js                 # 국가 데이터 검증 (네트워크 필요)
```

## 데이터 출처

지도: [datasets/geo-countries](https://github.com/datasets/geo-countries) · 국가 이름: [REST Countries](https://restcountries.com)

## 상태

배포 운영 중.
