# Astral Party Chip Planner

팬메이드 아스트랄 파티 칩 플래너 프로토타입입니다.

## 실행
```bash
npm install
npm run dev
```

## 현재 구현
- 캐릭터 선택과 캐릭터별 필수 칩 기본 고정
- 목표 칩 선택(필수 칩 포함 최대 2종)
- 목표 칩의 역할군 태그를 이용한 코어 / 무난 분류
- 스택 계열 2종 선택 UI
- 슬롯 가정별 가상 추첨 시뮬레이터

## 데이터 정확도 안내
현재 캐릭터/칩 목록은 UI 및 로직 검증을 위한 제한된 샘플입니다. 보니-저격, 루루-회복 이외 캐릭터별 필수 칩, 모든 칩의 역할군/스택 태그, 캐릭터 초기 점수는 공식 게임 데이터와 대조가 끝나지 않았습니다.

시뮬레이터의 역할군 점수와 가중치 배수는 실제 게임의 검증된 확률표가 아니라 임시 가정입니다. 슬롯별 정확한 후보군, 희귀도 보정, 복수 역할군 칩 처리, 획득 후 점수 누적 규칙을 검증한 뒤 `src/main.jsx`의 `CHARACTERS`, `CHIPS`, 추첨 함수를 실제 데이터로 교체해야 합니다. 따라서 현재 퍼센트는 게임 내 실제 등장 확률이 아닙니다.

## 참고 자료
- https://arca.live/b/astralparty/181959083 (자동 열람 불가)
- https://arca.live/b/astralparty/185223225 (자동 열람 불가)
- note의 아스트랄 파티 칩 등장 검증 및 캐릭터별 칩 가이드 자료

## 기술
Vite + React


## 공개 배포 (GitHub Pages)

`main` 브랜치에 push하면 GitHub Actions가 자동으로 빌드하고 Pages에 배포합니다.

최초 1회 저장소 설정이 필요합니다.

1. GitHub 저장소의 **Settings → Pages**로 이동합니다.
2. **Build and deployment → Source**를 **GitHub Actions**로 설정합니다.
3. **Actions** 탭에서 **Deploy to GitHub Pages** 워크플로 실행 결과를 확인합니다.

배포가 성공하면 공개 주소는 `https://ninetaild.github.io/party/` 입니다.
