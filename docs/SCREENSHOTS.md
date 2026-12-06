# README 화면 캡처

`images/`의 PNG는 Viz Atlas v0.4.0의 실제 화면을 Playwright로 캡처한 것입니다. 설명을 위해 차트나 수치를 합성·수정하지 않습니다. 모든 화면의 데이터 자체는 앱에서 생성하는 교육용 합성 데이터입니다.

| 파일                         | 화면 및 조건                                                      |
| ---------------------------- | ----------------------------------------------------------------- |
| `prediction-lab.png`         | 라이트 · 날짜별 잔차 분포부터 평가 지표 카드까지                  |
| `conditional-comparison.png` | 라이트 · 특정 설비의 성능 저하 · 조건별 히트맵과 모델 개선도 카드 |
| `interval-calibration.png`   | 라이트 · 과신 시나리오 · 모델 A의 구간 보정 카드                  |
| `visualization-library.png`  | 라이트 · 시각화 라이브러리의 카드 9개                             |
| `dark-mode.png`              | 다크 · 실제값·예측값 산점도와 오차 추세 카드                      |
| `mobile.png`                 | 라이트 · 모바일 상단 메뉴부터 날짜 슬라이더까지                   |

데스크톱은 너비 1440 CSS px, 모바일은 390 CSS px에서 캡처합니다. 첫 화면은 마지막 카드가 온전히 들어오는 높이로 맞추고, 기능별 이미지는 해당 차트 영역을 캡처합니다. 글자와 곡선을 확대해 볼 수 있도록 PNG는 1.5배 해상도로 저장합니다. 새 브라우저 컨텍스트와 기본 모델 A를 사용하며, 테마는 시스템 설정을 모사합니다. 글꼴 로딩 완료를 기다리고 애니메이션을 비활성화합니다.

`prediction-lab-en.png`과 `mobile-en.png`은 같은 분석 조건의 영어 화면입니다. 스크립트는 각 화면의 `lang=ko` / `lang=en`을 명시하고 HTML 언어 속성도 확인합니다.

## 공개 데모에서 재생성

저장소 루트에서 실행합니다. 기본 대상은 GitHub Pages 데모입니다.

```bash
npm ci
npx playwright install chromium
node scripts/capture-docs.mjs
```

Chrome이 설치되어 있다면 `PW_CHROME=1 node scripts/capture-docs.mjs`를 사용할 수 있습니다.

## 배포 전 로컬 화면에서 재생성

먼저 빌드와 미리보기를 실행합니다.

```bash
npm run build
npm run preview -- --port 4173
```

다른 터미널에서 실행합니다.

```bash
node scripts/capture-docs.mjs http://127.0.0.1:4173/viz-atlas/
```

캡처 후 이미지의 글꼴·차트·잘림을 확인하고 README의 이미지 경로와 앱 버전 설명도 함께 갱신합니다. PNG는 문서용이며 앱 배포 파일에는 포함되지 않습니다.
