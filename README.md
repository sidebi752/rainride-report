# RainRide 제보

비 오는 날 하천 자전거길의 상태를 함께 나누는 제보 서비스입니다.

- 배포 주소: https://rainride-report.vercel.app/
- 이전 프로젝트(기획): https://sidebi752.github.io/my-first-web-site/

> 이용자 제보이며 공식 정보가 아닙니다.

## 만든 이유

비가 오는 날에는 하천 자전거길이 침수되거나 미끄러워지는 등 통행에 위험이 생길 수 있다고 생각했습니다. 이러한 정보를 이용자들이 서로 공유하면 자전거길을 이용하기 전에 위험 상황을 파악하는 데 도움이 될 것 같아 이 주제를 선정했습니다. 또한 CRUD 기능을 실제 생활과 연결된 서비스로 구현해 보고 싶었습니다.

## 기능

- 제보 목록 보기와 상태별 필터
- 제보 상세 보기, 등록, 수정, 삭제
- 빈칸, 공백, 글자 수 검증과 칸별 오류 안내
- 저장·삭제 중 버튼 비활성화
- 로딩, 오류, 빈 목록 안내

## 기술 스택

| 기술 | 쓰임 |
|---|---|
| React 19 | 화면 구성 |
| Vite 8 | 개발 서버와 빌드 |
| React Router 8 | 페이지 이동 |
| Supabase | 제보 데이터 저장 |
| Vercel | 배포 |

## 페이지

| 주소 | 화면 |
|---|---|
| `/` | 홈 |
| `/reports` | 제보 목록 |
| `/reports/new` | 제보 등록 |
| `/reports/:id` | 제보 상세, 삭제 |
| `/reports/:id/edit` | 제보 수정 |
| 그 외 | Not Found |

## 실행 방법

Node.js 24에서 개발했습니다.

```bash
git clone https://github.com/sidebi752/rainride-report.git
cd rainride-report
npm install
```

프로젝트 폴더에 `.env.local`을 만들고 Supabase 값을 넣습니다.

```text
VITE_SUPABASE_URL=프로젝트_URL
VITE_SUPABASE_PUBLISHABLE_KEY=Publishable_key
```

```bash
npm run dev
```

`.env.local`은 `.gitignore`로 제외했고, 배포 환경의 값은 Vercel에 따로 등록했습니다.

## 폴더 구조

```text
src/
├─ pages/       주소마다 보여 주는 화면
├─ components/  여러 곳에서 다시 쓰는 부품
├─ hooks/       useReports: 제보 조회·등록·수정·삭제
├─ lib/         Supabase 연결
└─ App.jsx      주소와 화면 연결
```

## 데이터 흐름

`useReports`가 제보 목록과 로딩·오류 상태를 관리합니다.
`App`이 이 훅을 사용해 각 페이지에 데이터와 함수를 props로 내려 줍니다.

```text
등록 버튼 클릭 → 입력 검증 → Supabase에 저장 → 목록 state 변경 → 화면 갱신
```

- 여러 페이지가 함께 쓰는 제보 목록은 `App`에서 사용하는 훅에 두었습니다.
- 한 화면에서만 쓰는 필터와 입력값은 그 컴포넌트 안에 두었습니다.

## 데이터베이스

### Supabase를 선택한 이유

이번 프로젝트는 사용자가 등록한 제보를 여러 페이지에서 조회하고 수정할 수 있어야 했습니다.

직접 백엔드 서버와 데이터베이스 API를 구축하는 것보다
데이터베이스와 API를 함께 제공하는 Supabase를 사용하면
개발 과정에서 서버 구축 부담을 줄이고 React와 데이터 연동에 집중할 수 있다고 판단했습니다.

### Supabase 연동 과정

1. Supabase 프로젝트를 생성하고 reports 테이블을 만들었습니다.
2. 프로젝트 URL과 Publishable Key를 환경 변수에 등록했습니다.
3. `src/lib`에서 Supabase 클라이언트를 생성했습니다.
4. `useReports` 훅에서 Supabase를 이용해 제보 조회, 등록, 수정, 삭제 기능을 구현했습니다.
5. Vercel 배포 환경에도 필요한 환경 변수를 별도로 등록했습니다.

`reports` 테이블

| 열 | 내용 |
|---|---|
| `id` | 자동 번호 |
| `place` | 장소 (2~50자) |
| `status` | 통행 가능 / 주의 / 통행 불가 |
| `cause` | 원인 (1~200자) |
| `created_at` | 등록 시각 |

## 한계와 다음 계획

- 로그인이 없어 누구나 모든 제보를 수정하고 삭제할 수 있습니다. 학습용이므로 개인정보를 넣지 않습니다.
- 지도, 사용자 반응을 추가하고 싶습니다.

## 어려웠던 부분 배운 점

- 닫는 괄호의 위치가 틀리면 오류 없이 화면이 비어 있을 수 있었습니다.
- `Route`는 `Routes` 안에서만 쓸 수 있습니다.
- 컴포넌트는 함수로 만들고, `export`한 뒤, 쓰는 곳에서 `import`해야 합니다.
