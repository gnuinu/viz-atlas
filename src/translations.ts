// Korean source messages and their English equivalents. Numeric placeholders are interpolated.
export const english: Record<string, string> = {
  '내 데이터': 'My data',
  '내 데이터로 보기': 'Use my data',
  '절대오차 누적분포': 'Cumulative distribution of absolute error',
  없음: 'None',
  '내 예측은 어떤 모양일까요?': 'What shape are your predictions?',
  '실제값과 예측값이 담긴 표를 붙여 넣으면 같은 차트로 보여 줍니다.':
    'Paste a table with actual and predicted values to see it in the same charts.',
  '이 브라우저 안에서만 읽습니다': 'Read only in this browser',
  '표 넣기': 'Add a table',
  '표 붙여 넣기': 'Paste a table',
  'CSV 파일 열기': 'Open a CSV file',
  비우기: 'Clear',
  '예시로 보기': 'Try an example',
  '엑셀이나 스프레드시트에서 복사해 붙여 넣어도 됩니다. 파일을 이 칸에 끌어다 놓아도 열립니다.':
    'You can paste straight from Excel or a spreadsheet, or drop a file here.',
  '나누어 볼 열': 'Group by',
  '구간 아래 끝': 'Interval lower end',
  '구간 위 끝': 'Interval upper end',
  단위: 'Unit',
  '파일을 읽지 못했습니다. CSV로 저장한 파일인지 확인해 주세요.':
    'Could not read the file. Check that it was saved as CSV.',
  '{0}줄을 읽었습니다.': 'Read {0} rows.',
  '숫자로 된 열이 두 개 필요합니다. 실제값과 예측값 열을 골라 주세요.':
    'Two numeric columns are needed. Choose the actual and predicted columns.',
  '숫자가 아닌 {0}줄은 뺐습니다.': 'Left out {0} rows that were not numbers.',
  '길어서 앞의 {0}줄만 봅니다.': 'The table is long, so only the first {0} rows are used.',
  '결정계수 R² {0}': 'R² {0}',
  '구간이 실제값을 포함한 비율 {0}%': 'Intervals contain the actual value {0}% of the time',
  '{0} 안에 {1}%가 들어옵니다.': '{1}% of predictions fall within {0}.',
  '{0}별 오차': 'Error by {0}',
  '오차가 큰 순서': 'Largest error first',
  '막대는 평균 절대오차입니다. 줄을 누르면 그 묶음만 봅니다.':
    'Bars show mean absolute error. Click a row to view only that group.',
  '선택한 조건에 해당하는 샘플이 없습니다.': 'No samples match these filters.',
  '시나리오 탐색': 'Explore scenarios',
  '날짜별 잔차 분포': 'Daily residual distributions',
  '각 곡선은 하루의 잔차 분포를 나타냅니다.':
    'Each curve shows one day’s distribution of residuals.',
  '분포를 살펴볼 날짜': 'Date to explore',
  '허용 오차 이내': 'Within tolerance',
  '허용 오차 초과': 'Outside tolerance',
  '평균 잔차': 'Mean residual',
  실제값: 'Actual',
  예측값: 'Predicted',
  '실제값 · 구간 내': 'Actual · inside interval',
  '실제값 · 구간 밖': 'Actual · outside interval',
  '예측 구간': 'Prediction interval',
  '모델 A': 'Model A',
  '모델 B': 'Model B',
  '읽는 법 & 노트': 'Reading guide & notes',
  '시각화 라이브러리': 'Visualization library',
  '현재 시나리오와 필터가 담긴 링크를 복사했습니다.':
    'Copied a link with the current scenario and filters.',
  '링크를 복사하지 못했습니다. 주소창의 URL로 같은 화면을 공유할 수 있습니다.':
    'Could not copy the link. Share the URL in the address bar to open this view.',
  전체: 'All',
  '{0}개 샘플의 CSV를 내려받았습니다.': 'Downloaded a CSV with {0} samples.',
  '본문으로 이동': 'Skip to content',
  '메뉴 닫기': 'Close menu',
  'Viz Atlas 홈': 'Viz Atlas home',
  '데이터를 이해하는 새로운 방법': 'A new way to understand data',
  워크스페이스: 'Workspace',
  '메인 메뉴': 'Main navigation',
  '지금 보고 있는 컬렉션': 'Current collection',
  '회귀 모델의 예측 진단': 'Regression prediction diagnostics',
  '처음이라면, 여기부터': 'New here? Start here.',
  '차트를 읽는 방법부터': 'From reading charts',
  '결과를 전달하는 방법까지.': 'to communicating results.',
  '시작 가이드': 'Getting started',
  '메뉴 열기': 'Open menu',
  '다크 모드': 'Dark mode',
  '다크 모드로 전환': 'Switch to dark mode',
  '라이트 모드로 전환': 'Switch to light mode',
  '브라우저에서 실행': 'Runs in your browser',
  'GitHub 저장소': 'GitHub repository',
  '좋은 질문에, 알맞은 차트': 'Good questions, clear charts',
  '설명하고 싶은 데이터에 맞는 시각화를 찾아보세요.':
    'Find the right visualization for the data you want to explain.',
  '9가지 시각화 기법': '9 visualization techniques',
  '직접 살펴보기': 'Explore this chart',
  '실제값과 얼마나 가까울까?': 'How close are predictions to actual values?',
  '대각선과 허용 오차 영역으로 예측의 일치도를 살펴봅니다.':
    'Check agreement against the identity line and tolerance band.',
  일치도: 'Agreement',
  '어디에서 체계적으로 틀릴까?': 'Where are errors systematic?',
  '편향, 비선형 패턴, 오차 크기의 변화를 찾아봅니다.':
    'Look for bias, nonlinear patterns, and changing error spread.',
  '오차 구조': 'Error structure',
  '어떤 설비에서 문제가 생길까?': 'Which machine has a problem?',
  '집단별 잔차의 중앙값, 산포, 이상치를 비교합니다.':
    'Compare group medians, spread, and outliers in residuals.',
  '집단 비교': 'Group comparison',
  '기준을 만족하는 예측은 몇 %일까?': 'What percentage meets the requirement?',
  '허용 오차에 따른 충족률을 모델별로 비교합니다.':
    'Compare the share within tolerance for each model.',
  '업무 기준': 'Acceptance criteria',
  '예측 범위를 얼마나 믿을까?': 'How reliable is the predicted range?',
  '구간의 실제 포함률과 폭을 함께 검증합니다.':
    'Evaluate observed coverage together with interval width.',
  불확실성: 'Uncertainty',
  '언제부터 성능이 달라졌을까?': 'When did performance change?',
  '날짜별 실제값, 예측값과 오차 추이를 탐색합니다.':
    'Explore daily actual values, predictions, and error trends.',
  '시간 변화': 'Change over time',
  '어떤 조건에서 오차가 커질까?': 'Under which conditions do errors grow?',
  '설비와 실제값 구간별 오차를 탐색하고 필터로 연결합니다.':
    'Explore errors by machine and actual-value band with linked filters.',
  '조건별 진단': 'Conditional diagnostics',
  '새 모델은 어떤 샘플을 개선했을까?': 'Which samples did the new model improve?',
  '동일 표본의 절대오차 차이로 개선과 악화를 함께 봅니다.':
    'Compare improvements and regressions in absolute error on matched samples.',
  '모델 비교': 'Model comparison',
  '목표 포함률과 실제 포함률이 맞을까?': 'Does observed coverage match the target?',
  '50–95% 목표별 전체·설비별 포함률과 구간 폭을 확인합니다.':
    'Check overall and machine-level coverage and width at 50–95% targets.',
  '구간 보정': 'Interval calibration',
  'Prediction Lab · 실제값과 예측값': 'Prediction Lab · Actual vs. Predicted',
  '예측 결과를 한눈에': 'Predictions at a glance',
  '실제값과 예측값, 숫자 뒤에 숨은 패턴을 살펴보세요.':
    'Explore actual values, predictions, and the patterns behind the numbers.',
  '링크 공유': 'Share link',
  'CSV 내보내기': 'Export CSV',
  '반도체 박막 두께 예측': 'Semiconductor thin-film thickness prediction',
  '설비 3대': '3 machines',
  '비교 모델 바꾸기': 'Switch compared model',
  '표본 {0}개': '{0} observations',
  '합성 데이터': 'Synthetic data',
  시나리오: 'Scenario',
  '비교 모델': 'Compare models',
  모델: 'Model',
  개선: 'Improved',
  '허용 오차': 'Tolerance',
  '플러스 마이너스 {0} 나노미터': 'Plus or minus {0} nanometers',
  '엄격하게 · 1': 'Strict · 1',
  '12 · 넓게': '12 · Lenient',
  설비: 'Machine',
  '실제값 구간': 'Actual-value band',
  '전체 범위': 'Full range',
  초기화: 'Reset',
  '데이터 탐색 설정': 'Data exploration settings',
  '평균 절대오차': 'Mean absolute error',
  '예측이 평균적으로 벗어난 거리': 'Average distance from the actual value',
  '제곱근 평균제곱오차': 'Root mean squared error',
  '큰 오차에 더 민감한 지표': 'More sensitive to large errors',
  '음수: 실제값보다 높게 예측': 'Negative: predictions exceed actual values',
  '양수: 실제값보다 낮게 예측': 'Positive: predictions fall below actual values',
  '0에 가까울수록 방향성 편향이 작음': 'Closer to zero means less directional bias',
  '허용 오차 충족률': 'Within tolerance',
  '개 샘플이 기준 충족': 'samples meet the requirement',
  '선택된 데이터의 평가 지표': 'Metrics for the selected data',
  '정확도 진단': 'Accuracy',
  '조건별 비교': 'Conditions',
  '시간별 추이': 'Time trends',
  '분석 보기': 'Analysis views',
  '시간에 따른 변화': 'Change over time',
  '시간이 흐르면, 오차도 달라집니다.': 'Errors change as time passes.',
  '선택한 설비·실제값 구간의 관측을 일별 집계합니다. 표본이 없는 날짜는 선을 끊어 표시합니다.':
    'Aggregate observations for the selected machine and actual-value band by day. Lines break on days without samples.',
  '2026년 9월 · 30일': 'September 2026 · 30 days',
  '일별 실제값과 예측값': 'Daily actuals and predictions',
  일평균: 'Daily means',
  '일평균은 개별 샘플의 큰 오차를 가릴 수 있습니다. 정확도 진단의 산점도와 함께 확인하세요.':
    'Daily averages can hide large errors in individual samples. Check the accuracy scatter plot as well.',
  '성능 변화 추적': 'Track performance changes',
  '일별 집계': 'Daily aggregation',
  'MAE는 오차의 크기, 평균 잔차는 방향을 나타냅니다. 잔차의 부호가 상쇄되어도 MAE는 남습니다.':
    'MAE measures magnitude; mean residual measures direction. Opposite residuals can cancel while MAE remains.',
  '시간에 따른 진단과 미래 예측은 구분합니다.':
    'Distinguish diagnostics over time from forecasting.',
  '이 예제는 날짜가 있는 합성 회귀 예측을 진단합니다. 미래 시계열 예측의 rolling-origin 검증이나 예측 거리별 평가는 아직 포함하지 않습니다.':
    'This demo diagnoses synthetic regression predictions with dates. Rolling-origin validation and evaluation by forecast horizon are not included yet.',
  '예측의 불확실성': 'Prediction uncertainty',
  '예측 범위도 검증이 필요합니다.': 'Predicted ranges need validation too.',
  '240개 별도 보정 표본으로 구간을 계산하고, 360개 평가 표본 중 선택한 설비·실제값 구간에서 검증합니다.':
    'Intervals use 240 separate calibration samples and are evaluated on the selected machine and actual-value band from 360 test samples.',
  '목표 포함률': 'Target coverage',
  '실제 포함률': 'Observed coverage',
  '평균 구간 폭': 'Mean interval width',
  '예측 구간과 실제값': 'Prediction intervals and actuals',
  '{0}개 표시': '{0} shown',
  '예측값 순서로 정렬해 고르게 뽑은 최대 36개입니다. 세로선은 예측 구간, 가로 눈금은 예측값, 점은 실제값입니다.':
    'Up to 36 evenly selected samples, sorted by prediction. Vertical lines show intervals, ticks show predictions, and dots show actuals.',
  '설비마다 같은 신뢰도일까요?': 'Is reliability consistent across machines?',
  '점선은 목표 포함률 90%입니다. 전체 포함률이 높아도 특정 설비의 포함률은 낮을 수 있습니다.':
    'The dashed line marks 90% target coverage. High overall coverage can still hide low coverage on one machine.',
  '이 구간은 합성 데이터의 split conformal 예제입니다.':
    'These intervals illustrate split conformal prediction on synthetic data.',
  '이 구간은 의도적으로 좁힌 실패 사례입니다.':
    'These intervals are deliberately narrowed to illustrate a failure.',
  '실제값과 예측값의 절대오차로 구간 폭을 보정했습니다. 교환가능성 등 가정이 필요하며, 모든 설비나 개별 예측에 90%를 보장하지 않습니다. 시간에 따른 분포 변화 시나리오는 이 한계를 보여줍니다.':
    'Interval width is calibrated using absolute prediction errors. Assumptions such as exchangeability are required; 90% coverage is not guaranteed for every machine or individual prediction. The drift scenario illustrates this limitation.',
  '모델 A의 구간 폭을 보정된 구간의 35%로 축소했습니다. 모델 B로 바꾸면 같은 점 예측의 보정된 구간을 볼 수 있습니다.':
    'Model A uses 35% of the calibrated interval width. Switch to model B to see calibrated intervals with the same point predictions.',
  '실제값과 예측값': 'Actuals and predictions',
  '모델 {0}': 'Model {0}',
  '대각선에 가까울수록 정확한 예측입니다. 음영은 허용 오차 범위입니다.':
    'Points near the identity line indicate accurate predictions. Shading marks the tolerance band.',
  '오차 속 패턴': 'Patterns in the errors',
  '실제 − 예측': 'Actual − predicted',
  '0 위는 과소예측, 아래는 과대예측입니다. 오차의 방향과 산포를 살펴보세요.':
    'Above zero: underprediction. Below zero: overprediction. Look at direction and spread.',
  '차트 해석 가이드': 'Chart interpretation guide',
  '설비별 오차 분포': 'Error distributions by machine',
  '전체 설비': 'All machines',
  '박스: 25–75% · 가운데 선: 중앙값 · 수염: 1.5 IQR 내 관측값. 설비를 클릭하면 필터가 적용됩니다.':
    'Box: 25–75%. Center: median. Whiskers: observed values within 1.5 IQR. Click a machine to filter.',
  '어디까지 허용할 수 있을까요?': 'How much error is acceptable?',
  'A / B 비교': 'Compare A / B',
  '현재 기준 ±{0} nm에서 모델 {1}은 {2}%, 모델 {3}는 {4}%를 충족합니다.':
    'At ±{0} nm, model {1} meets tolerance for {2}% of samples and model {3} for {4}%.',
  '선택한 샘플': 'Selected sample',
  실제: 'Actual',
  예측: 'Predicted',
  잔차: 'Residual',
  '샘플 선택 해제': 'Clear sample selection',
  '샘플 탐색': 'Explore samples',
  '절대오차가 큰 상위 8개 · 키보드로도 선택할 수 있습니다':
    'Top 8 by absolute error · keyboard selection supported',
  샘플: 'Sample',
  '실제값 (nm)': 'Actual (nm)',
  '예측값 (nm)': 'Predicted (nm)',
  '잔차 (nm)': 'Residual (nm)',
  초과: 'Outside',
  이내: 'Within',
  '언제나 같은 데이터로': 'The same data, every time',
  '고정 시드의 합성 데이터 · 가상 모델 A/B · 단위 nm · 잔차 = 실제 − 예측':
    'Fixed-seed synthetic data · simulated models A/B · units: nm · residual = actual − predicted',
  '데이터와 계산 방법': 'Data and calculations',
  '데이터가 쉬워지는 순간': 'Making data easier to understand',
  '보고, 이해하고, 설명하세요': 'See, understand, and explain',
  '숫자 너머의 이야기 읽기': 'Read the story behind the numbers',
  '예측을 설명할 때 알아두면 좋은 질문과 원칙들.':
    'Questions and principles for explaining predictions.',
  '실험 시작하기': 'Start exploring',
  '“얼마나 잘 맞는가”에서': 'From “how accurate is it?”',
  '“어디에서, 왜 틀리는가”까지.': 'to “where and why does it fail?”',
  '하나의 평균 지표는 모델의 모든 모습을 보여주지 못합니다. 같은 데이터의 여러 단면을 함께 살펴보고, 실제 업무의 허용 기준으로 판단해 보세요.':
    'One average metric cannot describe an entire model. Explore several views of the same data and judge performance against practical acceptance criteria.',
  '01 · 여기서 시작하세요': '01 · Start here',
  '예측 결과를 설명하는 순서': 'How to explain prediction results',
  '업무 기준을 정합니다.': 'Define the acceptance criteria.',
  '박막 두께를 몇 nm까지 틀려도 사용할 수 있을까요? 허용 오차를 먼저 설정합니다.':
    'How many nanometers of error are acceptable for thin-film thickness? Set the tolerance first.',
  '전체 일치도를 봅니다.': 'Check overall agreement.',
  'Parity Plot의 점이 y=x 주변에 모이는지, 허용 영역 밖의 점이 어디에 있는지 확인합니다.':
    'Check whether parity-plot points cluster around y=x and where points fall outside the tolerance band.',
  '오차가 집중된 조건을 찾습니다.': 'Find conditions with concentrated errors.',
  '설비별 박스 플롯과 잔차 플롯을 연결합니다. EQ-03 선택 후 모델 A/B를 비교해 보세요.':
    'Connect the grouped box plot and residual plot. Select EQ-03, then compare models A and B.',
  '불확실성과 시간 변화를 확인합니다.': 'Check uncertainty and change over time.',
  '예측 구간의 포함률과 폭을 함께 보고, 특정 날짜 이후 오차가 늘어나는지 살펴봅니다.':
    'Read interval coverage together with width and look for errors increasing after a specific date.',
  '02 · 숫자를 읽는 방법': '02 · Reading the numbers',
  '지표가 말해주는 것': 'What the metrics tell you',
  '절대오차의 평균. 실제 단위인 nm로 오차의 크기를 설명할 수 있습니다.':
    'Mean absolute error. Describes error magnitude in the original unit, nm.',
  '오차를 제곱해 평균 낸 뒤 제곱근을 구합니다. 큰 오차에 더 민감합니다.':
    'Square errors, average them, then take the square root. More sensitive to large errors.',
  '잔차(실제 − 예측)의 평균. 양수는 과소예측, 음수는 과대예측을 뜻합니다. 양·음 오차가 상쇄될 수 있습니다.':
    'Mean residual (actual − predicted). Positive means underprediction; negative means overprediction. Opposite signs can cancel.',
  충족률: 'Within tolerance',
  '|실제 − 예측| ≤ 허용 오차인 샘플의 비율입니다. 예측 구간의 포함률과는 다른 업무 지표입니다.':
    'Share of samples where |actual − predicted| ≤ tolerance. An acceptance metric distinct from interval coverage.',
  포함률: 'Coverage',
  '실제값이 예측 구간 안에 들어온 비율. 구간 폭과 함께 평가해야 합니다.':
    'Share of actual values inside the prediction interval. Evaluate together with width.',
  '03 · 해석할 때 주의할 점': '03 · Interpretation notes',
  '해석할 때 놓치기 쉬운 점': 'Easy-to-miss details',
  '실제값과 예측값의 분포가 같아도, 샘플별 예측은 틀릴 수 있습니다. 짝지어진 오차를 확인하세요.':
    'Matching actual and predicted distributions does not imply accurate predictions on individual samples. Check paired errors.',
  'Parity Plot의 기준선은 회귀 적합선이 아니라 y=x입니다. 두 축의 범위와 단위 비율을 같게 유지합니다.':
    'The parity-plot reference is y=x, not a fitted regression line. Keep the ranges and unit scaling equal on both axes.',
  '전체 평균이 좋은 모델도 특정 설비에서는 나쁠 수 있습니다. 집단별 표본 수도 함께 확인하세요.':
    'A model with a good overall average can perform poorly on one machine. Check group sample counts too.',
  '일반적인 모델 평가는 학습에 사용하지 않은 데이터로 합니다. 시간 순서가 중요하면 미래 정보가 새지 않도록 분리해야 합니다.':
    'Evaluate models on data not used for training. When time order matters, split data to prevent leakage of future information.',
  '예측 구간은 개별 관측값의 범위입니다. 평균 추정치의 신뢰구간과 구분해야 합니다.':
    'Prediction intervals describe individual observations. Distinguish them from confidence intervals for an estimated mean.',
  '실제값이 0에 가까우면 MAPE는 불안정합니다. 이 데모는 nm 단위 오차와 허용 오차 충족률을 중심으로 구성했습니다.':
    'MAPE is unstable when actual values approach zero. This demo focuses on errors in nm and the share within tolerance.',
  '04 · 데이터와 계산': '04 · Data and calculations',
  '이 예제의 데이터와 계산': 'Data and calculations in this demo',
  '실제 반도체 회사의 데이터를 사용하지 않습니다. 40–100 nm 범위의 가상 박막 두께와 설비 3대, 30일의 평가 표본 360개를 고정 난수 시드로 만듭니다. 모델 A/B는 학습한 모델이 아니라 실패 패턴을 설명하기 위해 생성한 예측값입니다.':
    'No real semiconductor company data is used. A fixed random seed generates 360 test samples across 3 machines and 30 days, with synthetic thin-film thicknesses of 40–100 nm. Models A/B are simulated predictions designed to illustrate failure patterns, not trained models.',
  '별도 시드로 만든 240개 보정 표본의 절대오차를 정렬하고, ceil((n+1) × 목표 포함률)번째 값을 예측 구간의 반폭으로 사용합니다. ‘좁은 예측 구간’ 시나리오에서는 모델 A의 반폭을 35%로 축소합니다. 모델 B의 점 예측은 A와 같아, 구간 폭만 비교할 수 있습니다.':
    'Sort absolute errors from 240 separately seeded calibration samples and use the ceil((n+1) × target coverage)-th value as the interval half-width. In the overconfident scenario, model A uses 35% of this half-width. Model B has identical point predictions so only interval width changes.',
  '집단별 분포 차이와 시간 변화에서는 전체 포함률과 집단별 포함률이 달라질 수 있습니다. 교환가능성 가정이 깨지는 시간 변화 사례에서 90% 보장을 주장하지 않습니다. 보정 구간은 전체 설비에서 계산하고, 설비·실제값 구간 필터는 평가 대상만 바꿉니다. 보정 곡선은 50·70·80·90·95% 목표를 같은 보정 표본으로 계산하며, 필터마다 재보정하지 않습니다.':
    'Overall and group coverage can differ when group distributions or time patterns change. No 90% guarantee is claimed in the drift example, where exchangeability can fail. Intervals are calibrated across all machines; machine and actual-value filters only change evaluation samples. The 50/70/80/90/95% curves use the same calibration set without recalibration per filter.',
  '현재 링크는 시나리오·모델·설비·실제값 구간·히트맵 지표·허용 오차·분석 탭을 저장합니다. CSV는 선택된 데이터 전체와 예측 구간을 포함합니다.':
    'Shared links preserve scenario, model, machine, actual-value band, heatmap metric, tolerance, and analysis tab. CSV exports include all selected samples and prediction intervals.',
  '05 · 조건별 진단': '05 · Conditional diagnostics',
  '평균 뒤에 숨은 차이 읽기': 'Read the differences behind averages',
  '히트맵은 설비 × 실제값 10 nm 구간별 MAE·평균 잔차·허용 오차 충족률을 표시합니다. 구간은 하한을 포함하고 상한을 제외하며, 마지막 구간은 100 nm를 포함합니다. 색 범위는 A/B에 공통으로 고정됩니다. 표본 수가 적은 셀의 수치를 과도하게 해석하지 마세요.':
    'The heatmap shows MAE, mean residual, or tolerance attainment by machine and 10 nm actual-value band. Bands include the lower bound and exclude the upper bound, except the final band includes 100 nm. A/B share one color range. Avoid overinterpreting cells with few samples.',
  '실제값을 기준으로 나눈 구간은 관측 이후의 진단 도구입니다. 예측 시점에는 실제값을 모르므로 이를 운영 중 모델 선택 규칙에 그대로 사용할 수 없습니다.':
    'Bands based on actual values are retrospective diagnostic tools. Actual values are unknown at prediction time, so these bands cannot directly serve as model-selection rules in production.',
  '표본별 개선도는 |오차 A| − |오차 B|입니다. 같은 표본의 ID·실제값·설비·날짜를 확인한 뒤 비교하며, 양수는 B의 개선입니다. 평균 개선도는 MAE A − MAE B와 같지만 일부 샘플은 악화될 수 있습니다.':
    'Per-sample improvement is |error A| − |error B|. Compare only samples with matching ID, actual value, machine, and date. Positive means B improved. Mean improvement equals MAE A − MAE B, but some samples can worsen.',
  '보정 곡선의 대각선은 목표 포함률과 실제 포함률이 같은 위치입니다. 유한한 평가 표본에서는 변동이 생깁니다. 전체 포함률이 목표에 가까워도 모든 설비나 실제값 구간에서 같은 포함률을 보장하지 않습니다. 포함률뿐 아니라 구간 폭도 함께 보세요.':
    'The calibration diagonal marks equal target and observed coverage. Finite test samples introduce variation. Overall coverage near the target does not guarantee the same coverage for every machine or actual-value band. Check interval width too.',
  '06 · 더 알아보기': '06 · Further reading',
  '참고 자료': 'References',
  '실제값·예측값 비교와 잔차 시각화': 'Actual vs. predicted and residual visualization',
  '오차 진단, 취약 집단, 기준 데이터와의 비교':
    'Error diagnostics, weak groups, and reference-data comparisons',
  '예측 구간, 포함률, 적용 가정': 'Prediction intervals, coverage, and assumptions',
  '시계열 검증과 확률적 예측 평가': 'Time-series validation and probabilistic forecast evaluation',
  '직접 해보세요': 'Try it yourself',
  '5분 데모 코스': 'A 5-minute demo',
  '‘특정 설비의 성능 저하’를 선택하고, EQ-03 → 모델 B → 허용 오차 순서로 바꿔보세요.':
    'Choose “One machine underperforms”, then change EQ-03 → model B → tolerance.',
  'Prediction Lab 열기': 'Open Prediction Lab',
  '함께 쓰는 규칙': 'Shared conventions',
  '잔차 = 실제 − 예측': 'Residual = actual − predicted',
  '프로젝트 전체에서 같은 부호 규칙을 사용합니다.':
    'The same sign convention is used throughout the project.',
  '잔차 · 실제 − 예측 (nm)': 'Residual · actual − predicted (nm)',
  '실제값과 예측값 비교. 대각선에 가까울수록 오차가 작습니다.':
    'Actual vs. predicted. Points closer to the identity line have smaller errors.',
  '예측값에 따른 잔차. 잔차는 실제값에서 예측값을 뺀 값입니다.':
    'Residuals by predicted value. A residual is actual minus predicted.',
  '/ 예측': '/ predicted',
  '설비 · 전체 데이터에서 비교': 'Machine · compare all groups',
  '설비별 잔차 박스 플롯. 박스는 사분위 범위, 가운데 선은 중앙값입니다.':
    'Residual box plots by machine. Boxes show the interquartile range; the center line is the median.',
  '절대오차 허용 범위 (nm)': 'Absolute-error tolerance (nm)',
  '누적 비율 (%)': 'Cumulative share (%)',
  '모델 A와 B의 절대오차 누적분포. 같은 허용 범위에서 높은 선이 더 많은 예측을 포함합니다.':
    'Absolute-error ECDFs for models A and B. At the same tolerance, a higher line includes more predictions.',
  ': 실제': ': actual',
  ', 구간': ', interval',
  '표시 순서 · 예측값 기준 정렬': 'Display order · sorted by prediction',
  '박막 두께 (nm)': 'Film thickness (nm)',
  '예측값 순서로 정렬한 {0}개 샘플의 예측 구간과 실제값. 전체 표본으로 포함률을 계산합니다.':
    'Intervals and actuals for {0} samples sorted by prediction. Coverage uses all selected samples.',
  '목표 90%': '90% target',
  '실제 포함률 (%)': 'Observed coverage (%)',
  '설비별 예측 구간의 실제 포함률과 90% 목표선':
    'Observed interval coverage by machine and a 90% target line',
  '변화 시작': 'Drift begins',
  '일 · n=': ' · n=',
  '2026년 9월 · 일별 집계': 'September 2026 · daily aggregation',
  '일평균 박막 두께 (nm)': 'Daily mean thickness (nm)',
  '일별 오차 (nm)': 'Daily error (nm)',
  '시간에 따른 일평균 실제값과 예측값': 'Daily mean actuals and predictions over time',
  '시간에 따른 일별 평균 절대오차와 평균 잔차': 'Daily MAE and mean residual over time',
  '{0}일': 'Day {0}',
  '조건별로 자세히 보기': 'Explore individual conditions',
  '어떤 조건에서, 어떤 샘플이 달라졌을까요?': 'Which conditions and samples changed?',
  '히트맵의 셀을 선택하면 같은 표본으로 모델 A와 B를 비교합니다.':
    'Select a heatmap cell to compare models A and B on the same samples.',
  '히트맵 지표': 'Heatmap metric',
  '· A/B 공통 색 범위': '· shared A/B color range',
  '좌우로 스크롤하면 모든 실제값 구간을 볼 수 있습니다.':
    'Scroll horizontally to see all actual-value bands.',
  '실제값 (nm) →': 'Actual (nm) →',
  '{0}, {1} nm, {2} {3}, 표본 {4}개': '{0}, {1} nm, {2} {3}, {4} samples',
  '{0} · 과대예측': '{0} · overprediction',
  'nm · 낮을수록 좋음': 'nm · lower is better',
  '% · 높을수록 좋음': '% · higher is better',
  '· 과소예측': '· underprediction',
  '지도는 모든 조건을 유지합니다. 현재 평가:': 'The map keeps all conditions. Current evaluation:',
  '전체 실제값': 'All actual values',
  개: 'samples',
  '설비 × 실제값 구간': 'Machine × actual-value band',
  '모델 {0} · 전체 조건 지도': 'Model {0} · all conditions',
  '숫자 아래는 표본 수입니다. † 15개 미만은 적은 표본을 알리는 데모 표시이며, 통계적 유의성 기준이 아닙니다. 셀을 다시 누르면 조건이 해제됩니다.':
    'Sample counts appear below values. † marks fewer than 15 samples for this demo; it is not a statistical significance threshold. Click a cell again to clear the filter.',
  'B 개선': 'B improved',
  'B 악화': 'B worsened',
  동일: 'Unchanged',
  '· 개선도': '· improvement',
  'nm · 오차 A': 'nm · error A',
  '절대오차 개선도 (nm)': 'Absolute-error improvement (nm)',
  '모델 B의 표본별 개선도. {0}개 개선, {1}개 악화, {2}개 동일.':
    'Per-sample improvement of model B. {0} improved, {1} worsened, {2} unchanged.',
  '같은 샘플, 달라진 오차': 'Same samples, different errors',
  '개선도 = |오차 A| − |오차 B|. 0 위는 B의 개선, 0 아래는 악화입니다. 모델 선택과 관계없이 A → B 방향을 유지합니다.':
    'Improvement = |error A| − |error B|. Above zero: B improved; below zero: B worsened. The direction remains A → B regardless of model selection.',
  '모델의 변화를 읽는 방법': 'Reading model changes',
  '평균이 좋아져도': 'A better average',
  '모두 좋아지지는 않습니다.': 'does not mean every sample improved.',
  'nm 평균 개선': 'nm mean improvement',
  악화: 'Worsened',
  '같은 ID·실제값·설비·날짜를 가진': 'Comparing',
  '쌍의 비교입니다. 일부 표본의 개선은 모델 변경에 따른 인과 효과나 유의한 성능 향상을 증명하지 않습니다.':
    'matched pairs with the same ID, actual value, machine, and date. Improvements on some samples do not establish causality or a statistically significant performance gain.',
  '모델 개선 요약': 'Model improvement summary',
  '개선과 악화가 큰 샘플': 'Samples with the largest changes',
  '양쪽 끝 최대 4개씩 · 선택한 샘플 포함': 'Up to 4 from each tail · includes selected sample',
  '|오차 A|': '|Error A|',
  '|오차 B|': '|Error B|',
  '개선도 (nm)': 'Improvement (nm)',
  '별도 보정 표본 240개로 목표별 구간을 계산합니다.':
    'Intervals for each target use 240 separate calibration samples.',
  '실제값 {0} nm': 'Actual {0} nm',
  '전체 실제값 범위': 'Full actual-value range',
  '에서 모든 설비를 함께 비교하며, 선택한 설비는 굵게 표시합니다.':
    ': all machines are compared; the selected machine is emphasized.',
  ': 목표': ': target',
  '%, 실제': '%, observed',
  '%, 폭': '%, width',
  '목표 포함률 (%)': 'Target coverage (%)',
  '50, 70, 80, 90, 95% 목표의 전체 및 설비별 실제 포함률. 표에 정확한 값과 구간 폭이 제공됩니다.':
    'Overall and machine-level observed coverage at 50, 70, 80, 90, and 95% targets. The table gives exact values and interval widths.',
  '포함률과 구간 폭 함께 읽기': 'Read coverage and width together',
  '실제 포함률 (%) · 폭은 모든 설비에 공통': 'Observed coverage (%) · shared width across machines',
  목표: 'Target',
  '폭 (nm)': 'Width (nm)',
  '필터는 평가 표본만 바꿉니다. 선택한 설비나 실제값 구간으로 재보정하지 않습니다. 표본이 없는 집단은 ‘—’로 표시합니다.':
    'Filters only change evaluation samples. No recalibration by selected machine or actual-value band. Groups without samples display “—”.',
  '목표를 높이면, 실제 포함률도 따라올까요?': 'Does observed coverage rise with the target?',
  '대각선 아래는 목표보다 낮은 포함률입니다. 표본의 변동으로 선 위·아래에 놓일 수 있습니다. 구간 폭과 표본 수를 함께 확인하고, 집단별 보장으로 해석하지 마세요.':
    'Below the diagonal means coverage is below target. Sampling variation can place curves above or below the line. Check interval width and sample counts; do not interpret this as a group-level guarantee.',
  '균형 잡힌 예측': 'Balanced predictions',
  '좋은 예측은 어떤 모양일까요?': 'What do good predictions look like?',
  '오차가 한 방향에 치우치지 않는 기본 시나리오입니다.':
    'A baseline scenario without systematic error direction.',
  '점이 대각선 주변에 모이고, 잔차는 0을 중심으로 퍼집니다. 허용 오차 충족률을 함께 확인하세요.':
    'Points cluster around the identity line and residuals spread around zero. Check the share within tolerance too.',
  '일정한 과대예측': 'Consistent overprediction',
  '잘 따라가지만, 항상 높게 예측한다면?': 'Tracks the trend, but always predicts too high?',
  '모델 A가 실제값보다 평균적으로 높게 예측합니다.':
    'Model A predicts higher than actual values on average.',
  '상관관계가 높아도 예측은 편향될 수 있습니다. 대각선 위로 이동한 점과 음수 쪽으로 치우친 잔차를 확인하세요.':
    'High correlation can coexist with bias. Look for points above the identity line and negative residuals.',
  '큰 값에서 커지는 오차': 'Errors grow with actual values',
  '큰 값에서도 같은 정확도를 유지할까요?': 'Does accuracy hold for larger values?',
  '실제값이 커질수록 오차의 산포가 증가합니다.': 'Error spread increases as actual values grow.',
  '잔차의 부채꼴 모양은 오차 크기가 일정하지 않다는 단서입니다. 전체 평균과 값의 범위별 성능을 함께 살펴보세요.':
    'A fan-shaped residual pattern suggests changing error magnitude. Check overall averages together with performance by value range.',
  '특정 설비의 성능 저하': 'One machine underperforms',
  '평균에 가려진 오차를 발견하세요.': 'Find errors hidden by the average.',
  'EQ-03에서만 과소예측과 큰 오차가 발생합니다.':
    'Only EQ-03 exhibits underprediction and large errors.',
  'EQ-03을 선택해 보세요. 전체 평균으로는 보이지 않던 설비의 편향이 선명해집니다. 모델 B는 이 현상을 완화한 가상 비교 모델입니다.':
    'Select EQ-03 to reveal bias hidden by the overall average. Model B is a simulated comparison model designed to reduce this issue.',
  '시간에 따른 성능 저하': 'Performance drifts over time',
  '어제의 정확도가 오늘도 유지될까요?': 'Does yesterday’s accuracy hold today?',
  '평가 기간 후반부터 예측이 점차 실제값에서 벗어납니다.':
    'Predictions increasingly deviate from actual values in the second half of evaluation.',
  '시간별 추이에서 후반의 오차 변화를 확인하세요. 과거 보정 데이터로 만든 예측 구간도 분포가 바뀌면 포함률이 떨어질 수 있습니다.':
    'Check late-period errors in Time trends. Intervals calibrated on past data can lose coverage when the distribution changes.',
  '지나치게 좁은 예측 구간': 'Overconfident intervals',
  '정확해 보이는 예측, 얼마나 믿을 수 있나요?':
    'Accurate-looking predictions: how much can you trust them?',
  '점 예측은 같지만 모델 A의 예측 구간만 의도적으로 좁힙니다.':
    'Point predictions are identical, but model A’s intervals are deliberately narrowed.',
  '좁은 구간이 항상 좋은 구간은 아닙니다. 불확실성 탭에서 목표 포함률 90%와 실제 포함률을 비교하세요.':
    'Narrow intervals are not always better. Compare the 90% target with observed coverage in the Uncertainty tab.',
  언어: 'Language',
  '표시 언어': 'Display language',
  '같은 ID·실제값·설비·날짜를 가진 {0}쌍의 비교입니다. 일부 표본의 개선은 모델 변경에 따른 인과 효과나 유의한 성능 향상을 증명하지 않습니다.':
    'Comparing {0} pairs with matching ID, actual value, machine, and date. Improvements on some samples do not establish causality or a statistically significant performance gain.',
  '{0} / {1}개 샘플이 기준 충족': '{0} / {1} samples meet the requirement',
}
