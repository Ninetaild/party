# Astral Party Chip Planner

아스트랄 파티의 칩 도감과 칩 선택 3중 1택 흐름을 검토하기 위한 팬메이드 플래너입니다.

## 실행
```bash
npm install
npm run dev
```

## 현재 구현
- TXT 원자료의 캐릭터 역할 점수 35명 + 마노사바 콜라보 2차 에마·히로 추가
- TXT 원자료의 칩 91종: 희귀도, 계열, 역할 태그, 획득 시 추가 역할 점수
- 저격(마크)·지원(스타라이트)·회복(힐)·에너지 4계열 중 2계열 선택
- 무속성 칩은 계속 등장하며, 선택하지 않은 계열은 후보에서 제외
- 왼쪽 고정 슬롯: 스타 레벨에 따른 희귀도 고정, 캐릭터 역할 점수에 따른 역할 우선 추첨
- 중앙·오른쪽 슬롯: 난이도·레벨별 희귀도 비율과 보유 계열 가중치 반영
- 맵 선택에 따른 맵 전용 칩 후보 제한
- 주요 칩 아이콘, 일부 툴팁 요약, 보니·루루·에마·히로의 note 공략 연결

## 추첨 로직의 한계
게임 내부의 완전한 확률표는 공개되어 있지 않습니다. 현재 시뮬레이터는 공개된 관측 결과를 근사한 모델입니다.

- 왼쪽 고정 슬롯의 역할 선택은 캐릭터의 역할 점수와 칩 역할 태그를 이용한 역할 우선 추첨으로 근사했습니다.
- 중앙·오른쪽 슬롯의 계열 가중치는 FTR의 실측 추정치 약 2.3배(95% 신뢰구간 1.85~2.85)를 기본값으로 사용합니다. 별도 500회 검증에서는 2배가 추정되어 차이가 있습니다.
- 희귀도 비율은 난이도와 스타 레벨별 공개 자료를 적용합니다.
- 맵 전용 칩의 세부 출현 조건, 특정 미션 보상, 모든 리롤 상황은 완전히 재현하지 않습니다.
- 앱의 확률은 실제 인게임 확률로 단정할 수 없습니다.

## 참고 자료
- 칩 원자료: `1.txt`, `2.txt` (사용자 제공)
- 공식 업데이트: https://steamcommunity.com/app/2622000/announcements/
- 칩 기본 규칙: https://aspa.qwqb.net/guide/chips
- 칩 추첨 상세: https://aspa.qwqb.net/guide/chips-advanced
- 칩 도감·이미지·툴팁: https://aspa.qwqb.net/catalog/chip
- 계열 가중치 실측: https://note.com/futaru3/n/n6e9af76fd8bb
- 독립 500회 검증: https://note.com/mayuchips_astp/n/n634241918af7
- 보니 칩 선택 팁: https://note.com/futaru3/n/nf6b7e6b7df8
- 에마 추천 칩: https://note.com/facelessss8844/n/n1219ed43fa50
- 히로 추천 칩: https://note.com/t0kunani/n/ndb4a684a5b95
- 루루 추천 칩: https://note.com/lionraikou/n/n77cbe2e4efb2

## 기술
Vite + React

## 공개 배포 (GitHub Pages)

`main` 브랜치에 push하면 GitHub Actions가 자동으로 빌드하고 Pages에 배포합니다.

최초 1회 저장소 설정:
1. **Settings → Pages**로 이동합니다.
2. **Build and deployment → Source**를 **GitHub Actions**로 설정합니다.
3. **Actions** 탭에서 **Deploy to GitHub Pages** 결과를 확인합니다.

배포 주소: https://ninetaild.github.io/party/
