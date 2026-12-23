import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const ROLE_KEYS = ['지원', '방어', '공격', '카드'];
const STACKS = [
  { id:'mark', name:'저격', original:'마크', color:'mark', desc:'표식 부여와 공격 연계' },
  { id:'starlight', name:'지원', original:'스타라이트', color:'starlight', desc:'코인·이동·스타라이트' },
  { id:'heal', name:'회복', original:'힐', color:'heal', desc:'회복 중첩과 생존·공격 보조' },
  { id:'energy', name:'에너지', original:'에너지', color:'energy', desc:'에너지 축적과 소모' }
];
const CHARACTERS = [
 ['mimi','미미',80,15,15,30],['parnan','파루난',60,15,15,60],['penny','페니',100,15,15,15],
 ['alana','알라나',15,15,100,15],['komachi','코마치',15,15,15,100],['padman','패드맨',15,15,100,15],
 ['papara','파파라',15,15,100,15],['ren','렌',60,15,15,60],['z3000','Z3000',15,15,100,30],
 ['pandaman','판다맨',60,60,15,15],['lulu','루루',15,100,15,15],['pen','펜',15,15,100,15],
 ['haechung','해청',100,15,15,15],['misaki','미사키',15,15,100,15],['nardis','나르디스',15,15,60,60],
 ['jasmine','자스민',15,15,100,15],['luca','루카',15,15,100,15],['nancy','낸시 루',15,15,100,15],
 ['megas','메가스',60,15,15,60],['yume','유메',15,100,15,15],['al','A.L.',80,15,15,30],
 ['rin','린',30,15,15,80],['teru','테루',30,15,80,15],['moses','모제스',15,15,100,15],
 ['mamushi','마무시',15,15,100,15],['inkshadow','잉크 섀도우',15,15,100,15],['bonnie','보니',15,15,100,15],
 ['lingling','링링',15,15,100,15],['sykes','사이크스',30,15,15,80],['choten','초텐쨩',100,15,15,15],
 ['ame','아메',15,15,100,15],['jill','질',80,30,15,15],['dorothy','도로시',15,60,60,15],
 ['hanna','한나',60,15,15,60],['sherry','셰리',15,15,100,15],
 ['ema','사쿠라바 에마',15,15,60,60],['hiro','니카이도 히로',15,15,100,15]
].map(([id,name,support,defense,attack,card])=>({id,name,base:{지원:support,방어:defense,공격:attack,카드:card},source:id==='ema'||id==='hiro'?'외부 캐릭터 데이터':'1.txt'}));

const CHIPS = [
 {id:'boxing1',name:'복싱 글러브 - 초급',rarity:'blue',stack:'none',roles:['공격'],add:{공격:15}},
 {id:'boxing2',name:'복싱 글러브 - 중급',rarity:'purple',stack:'none',roles:['공격'],add:{공격:20}},
 {id:'boxing3',name:'복싱 글러브 - 고급',rarity:'gold',stack:'none',roles:['공격'],add:{공격:30}},
 {id:'skate1',name:'인라인 스케이트 - 초급',rarity:'blue',stack:'none',roles:[],add:{}},
 {id:'skate2',name:'인라인 스케이트 - 중급',rarity:'purple',stack:'none',roles:[],add:{}},
 {id:'skate3',name:'인라인 스케이트 - 고급',rarity:'gold',stack:'none',roles:[],add:{}},
 {id:'cookie1',name:'샌드 쿠키 - 일반',rarity:'blue',stack:'none',roles:['방어'],add:{}},
 {id:'cookie2',name:'샌드 쿠키 - 맛있는',rarity:'purple',stack:'none',roles:['방어'],add:{}},
 {id:'cookie3',name:'샌드 쿠키 - 일품',rarity:'gold',stack:'none',roles:['방어','공격'],add:{공격:10}},
 {id:'helmet1',name:'바이크 헬멧 - 초급',rarity:'blue',stack:'none',roles:['방어'],add:{}},
 {id:'helmet2',name:'바이크 헬멧 - 중급',rarity:'purple',stack:'none',roles:['방어'],add:{}},
 {id:'helmet3',name:'바이크 헬멧 - 고급',rarity:'gold',stack:'none',roles:['방어'],add:{}},
 {id:'whetstone',name:'숫돌',rarity:'purple',stack:'none',roles:['공격'],add:{공격:20}},
 {id:'adrenaline',name:'아드레날린 - 고효율',rarity:'gold',stack:'none',roles:['공격'],add:{공격:40}},
 {id:'battery',name:'추가 배터리',rarity:'purple',stack:'none',roles:[],add:{}},
 {id:'membership',name:'회원 추천서',rarity:'blue',stack:'none',roles:['카드'],add:{카드:30}},
 {id:'bigbag',name:'대형 가방',rarity:'purple',stack:'none',roles:['지원','카드'],add:{카드:30}},
 {id:'tome',name:'마법 비전서',rarity:'purple',stack:'none',roles:['카드'],add:{카드:30}},
 {id:'watch',name:'스마트 워치',rarity:'purple',stack:'none',roles:['카드'],add:{카드:30}},
 {id:'piggy',name:'돼지 저금통',rarity:'blue',stack:'none',roles:['지원','카드'],add:{지원:10,카드:10}},
 {id:'feather',name:'우아한 깃털',rarity:'blue',stack:'none',roles:['공격'],add:{공격:20}},
 {id:'satellite',name:'천공위성',rarity:'gold',stack:'none',roles:['카드'],add:{카드:50}},
 {id:'bookmark',name:'책갈피',rarity:'purple',stack:'none',roles:['카드'],add:{카드:30}},
 {id:'cycle',name:'끝없는 순환',rarity:'blue',stack:'none',roles:[],add:{}},
 {id:'flashlight',name:'손전등 - 강력',rarity:'purple',stack:'starlight',roles:['공격'],add:{공격:30}},
 {id:'bankblue',name:'은행 카드 - 체크 카드',rarity:'blue',stack:'starlight',roles:['지원'],add:{}},
 {id:'bankpurple',name:'은행 카드 - 신용 카드',rarity:'purple',stack:'starlight',roles:['지원'],add:{}},
 {id:'bankgold',name:'은행 카드 - 블랙 카드',rarity:'gold',stack:'starlight',roles:['지원'],add:{}},
 {id:'die',name:'8면 주사위',rarity:'blue',stack:'starlight',roles:['지원'],add:{}},
 {id:'atm',name:'ATM',rarity:'blue',stack:'starlight',roles:['지원'],add:{지원:50}},
 {id:'hammer',name:'스타 코인 해머',rarity:'gold',stack:'starlight',roles:['지원','공격'],add:{지원:20,공격:30}},
 {id:'shootingpurple',name:'슈팅 스타 - 자색',rarity:'purple',stack:'starlight',roles:['지원'],add:{지원:50}},
 {id:'shootinggold',name:'슈팅 스타 - 금색',rarity:'gold',stack:'starlight',roles:['지원'],add:{지원:30}},
 {id:'fanSmall',name:'휴대용 선풍기 - 소형',rarity:'blue',stack:'mark',roles:[],add:{}},
 {id:'spray',name:'마킹 스프레이',rarity:'blue',stack:'mark',roles:['카드'],add:{카드:50}},
 {id:'sight',name:'표준 조준경',rarity:'purple',stack:'mark',roles:['공격'],add:{공격:20}},
 {id:'eagle',name:'이글 아이',rarity:'gold',stack:'mark',roles:['공격'],add:{공격:30}},
 {id:'shuriken',name:'닌자 수리검',rarity:'gold',stack:'mark',roles:['카드'],add:{카드:50}},
 {id:'target',name:'타겟 보드',rarity:'blue',stack:'mark',roles:['공격'],add:{공격:20}},
 {id:'quiver',name:'마법 화살통',rarity:'purple',stack:'mark',roles:['카드'],add:{카드:50}},
 {id:'fanLarge',name:'휴대용 선풍기 - 대형',rarity:'purple',stack:'mark',roles:['카드'],add:{}},
 {id:'cutterBlue',name:'커터칼 - 기본',rarity:'purple',stack:'heal',roles:['방어','공격'],add:{방어:10,공격:30}},
 {id:'cutterGold',name:'커터칼 - 예리한',rarity:'gold',stack:'heal',roles:['방어','공격'],add:{방어:10,공격:30}},
 {id:'firstaidBlue',name:'구급 상자 - 응급 처치',rarity:'blue',stack:'heal',roles:['방어'],add:{방어:20}},
 {id:'firstaidGold',name:'구급 상자 - 완벽 처치',rarity:'gold',stack:'heal',roles:['방어'],add:{방어:30}},
 {id:'vitamin',name:'비타민 알약',rarity:'purple',stack:'heal',roles:['방어','카드'],add:{방어:30}},
 {id:'candy',name:'맛있는 사탕',rarity:'purple',stack:'heal',roles:['방어','카드'],add:{방어:20}},
 {id:'stew',name:'고기 가득 스튜',rarity:'gold',stack:'heal',roles:['방어'],add:{방어:50}},
 {id:'shield',name:'완충 방패',rarity:'blue',stack:'heal',roles:['방어'],add:{방어:20}},
 {id:'badge',name:'우정 배지',rarity:'purple',stack:'heal',roles:['지원','방어'],add:{방어:50}},
 {id:'energyRecovery',name:'에너지 회수 장치',rarity:'blue',stack:'energy',roles:[],add:{}},
 {id:'energySword',name:'에너지 소드',rarity:'blue',stack:'energy',roles:['공격'],add:{공격:30}},
 {id:'warp',name:'워프 엔진',rarity:'blue',stack:'energy',roles:[],add:{}},
 {id:'shock',name:'쇼크 글러브',rarity:'purple',stack:'energy',roles:['공격'],add:{공격:30}},
 {id:'airbag',name:'에어백',rarity:'purple',stack:'energy',roles:['방어'],add:{}},
 {id:'core',name:'전기 코어',rarity:'purple',stack:'energy',roles:[],add:{}},
 {id:'perpetual',name:'영구 기관',rarity:'gold',stack:'energy',roles:[],add:{}},
 {id:'railgun',name:'레일건',rarity:'gold',stack:'energy',roles:['공격'],add:{공격:50}},
 {id:'anchor',name:'거대 닻',rarity:'blue',stack:'none',roles:['공격'],add:{공격:20},map:'아스트랄 드림호'},
 {id:'trident',name:'삼지창',rarity:'purple',stack:'none',roles:[],add:{},map:'아스트랄 드림호'},
 {id:'dreamliner',name:'드림라이너 모델',rarity:'gold',stack:'none',roles:[],add:{},map:'아스트랄 드림호'},
 {id:'cursedSword',name:'저주받은 검',rarity:'blue',stack:'none',roles:['공격'],add:{공격:50},map:'영혼축제'},
 {id:'revengeSpear',name:'복수의 장창',rarity:'purple',stack:'none',roles:[],add:{},map:'영혼축제'},
 {id:'piercingGun',name:'관통의 총',rarity:'gold',stack:'none',roles:['카드'],add:{카드:50},map:'영혼축제'},
 {id:'gong',name:'거대한 징',rarity:'blue',stack:'none',roles:[],add:{},map:'워터타운'},
 {id:'envelope',name:'새해맞이 봉투',rarity:'gold',stack:'none',roles:['지원'],add:{지원:30},map:'워터타운'},
 {id:'teacake',name:'티타임 케이크',rarity:'blue',stack:'none',roles:['공격'],add:{공격:20},map:'마법학원'},
 {id:'ancientWand',name:'고대 지팡이',rarity:'purple',stack:'none',roles:['카드'],add:{카드:20},map:'마법학원'},
 {id:'swordShield',name:'명품 검방 세트',rarity:'gold',stack:'none',roles:['공격'],add:{},map:'마법학원'},
 {id:'snakeDoll',name:'뱀 인형',rarity:'purple',stack:'none',roles:[],add:{},map:'용궁유원지'},
 {id:'koiDoll',name:'잉어 인형',rarity:'purple',stack:'none',roles:['공격'],add:{공격:30},map:'용궁유원지'},
 {id:'seafood',name:'환상적인 해물탕',rarity:'blue',stack:'none',roles:[],add:{},map:'용궁유원지'},
 {id:'infiniteSnake',name:'무한의 뱀',rarity:'gold',stack:'none',roles:[],add:{},map:'용궁유원지'},
 {id:'waveTalisman',name:'성난 파도의 부적',rarity:'blue',stack:'none',roles:[],add:{},map:'용궁유원지'},
 {id:'twinKoi',name:'교차하는 쌍잉어',rarity:'gold',stack:'none',roles:[],add:{},map:'용궁유원지'},
 {id:'timer',name:'타이머',rarity:'blue',stack:'none',roles:['공격'],add:{공격:20},map:'유령골목'},
 {id:'revivalDoll',name:'부활의 인형',rarity:'purple',stack:'none',roles:[],add:{},map:'유령골목'},
 {id:'candyPass',name:'캔디 회원증',rarity:'gold',stack:'none',roles:[],add:{},map:'유령골목'},
 {id:'featherBracelet',name:'채색 깃털 팔찌',rarity:'gold',stack:'none',roles:[],add:{},map:'원림중정'},
 {id:'jadePendant',name:'원앙 비취 펜던트',rarity:'purple',stack:'none',roles:[],add:{},map:'원림중정'},
 {id:'peacockFan',name:'공작 깃털 부채',rarity:'purple',stack:'none',roles:['공격'],add:{공격:30},map:'원림중정'},
 {id:'basket',name:'채집 바구니',rarity:'blue',stack:'none',roles:[],add:{},map:'가을환상숲'},
 {id:'fairyDay',name:'요정의 날',rarity:'purple',stack:'none',roles:[],add:{},map:'가을환상숲'},
 {id:'perfectBranch',name:'완벽한 나무가지',rarity:'gold',stack:'none',roles:[],add:{공격:50},map:'가을환상숲'},
 {id:'unknownForm',name:'미지의 형태',rarity:'blue',stack:'none',roles:[],add:{},map:'이변도서관'},
 {id:'hannaDoll',name:'한나의 인형',rarity:'purple',stack:'none',roles:['지원'],add:{지원:20},map:'이변도서관'},
 {id:'magnifier',name:'돋보기',rarity:'purple',stack:'none',roles:['공격'],add:{공격:30},map:'이변도서관'},
 {id:'magicBroom',name:'마법 빗자루',rarity:'gold',stack:'none',roles:[],add:{},map:'이변도서관'},
 {id:'whiteBird',name:'하얀 새',rarity:'gold',stack:'none',roles:[],add:{},map:'이변도서관'},
 {id:'ceremonialSword',name:'의례검',rarity:'gold',stack:'none',roles:[],add:{},map:'이변도서관'},
 {id:'flowerPin',name:'꽃 머리핀',rarity:'gold',stack:'none',roles:[],add:{},map:'이변도서관'}
];


const CHIP_IMAGES = {
 target:'https://aspa.qwqb.net/assets/target-board-DvRazr6j.webp',
 sight:'https://aspa.qwqb.net/assets/standard-sight-BSY6oqVT.webp',
 eagle:'https://aspa.qwqb.net/assets/eagle-eye-sight-23d9243h.webp',
 fanSmall:'https://aspa.qwqb.net/assets/handheld-fan-small-q8q1K7g_.webp',
 fanLarge:'https://aspa.qwqb.net/assets/handheld-fan-large-Ch2x85n7.webp',
 spray:'https://aspa.qwqb.net/assets/marking-spray-can-Db9BrGC5.webp',
 shuriken:'https://aspa.qwqb.net/assets/ninja-throwing-darts-CYB6s4MR.webp',
 cutterBlue:'https://aspa.qwqb.net/assets/utility-knife-basic-C9wHpFWv.webp',
 cutterGold:'https://aspa.qwqb.net/assets/utility-knife-sharp-D_WmShgb.webp',
 firstaidBlue:'https://aspa.qwqb.net/assets/medical-kit-emergency-treatment-DlwUpKkM.webp',
 firstaidGold:'https://aspa.qwqb.net/assets/medical-kit-comprehensive-treatment-AUCsIE0B.webp',
 vitamin:'https://aspa.qwqb.net/assets/vitamin-pills-Di8uD_HL.webp',
 candy:'https://aspa.qwqb.net/assets/tasty-candy-CjDPJmoc.webp',
 stew:'https://aspa.qwqb.net/assets/gourmet-stew-Ds3y4kpe.webp',
 shield:'https://aspa.qwqb.net/assets/buffer-shield-BXJYIpTc.webp',
 badge:'https://aspa.qwqb.net/assets/friendship-badge-DOGWlYPd.webp',
 energyRecovery:'https://aspa.qwqb.net/assets/energy-recycler-chggbOae.webp',
 energySword:'https://aspa.qwqb.net/assets/electric-blade-C08MUPHM.webp',
 warp:'https://aspa.qwqb.net/assets/warp-engine-2p8XurvE.webp',
 airbag:'https://aspa.qwqb.net/assets/air-bag-DpuQ5cbo.webp',
 core:'https://aspa.qwqb.net/assets/electric-core-DgsVabWw.webp',
 perpetual:'https://aspa.qwqb.net/assets/perpetual-motion-machine-CfbAhq_5.webp',
 flashlight:'https://aspa.qwqb.net/assets/flashlight-bright-DmbRt1OB.webp',
 bankblue:'https://aspa.qwqb.net/assets/bank-card-low-balance-BqFFWnFT.webp',
 bankpurple:'https://aspa.qwqb.net/assets/bank-card-high-balance-C76eS9Dk.webp',
 bankgold:'https://aspa.qwqb.net/assets/bank-card-unlimited-balance-KLPMorJ5.webp',
 die:'https://aspa.qwqb.net/assets/8-sided-die-D4a_jGAz.webp',
 atm:'https://aspa.qwqb.net/assets/atm-Dz7vdsD5.webp',
 hammer:'https://aspa.qwqb.net/assets/star-coin-hammer-ByXThY3P.webp',
 shootingpurple:'https://aspa.qwqb.net/assets/shooting-star-purple-UPw3P71L.webp',
 shootinggold:'https://aspa.qwqb.net/assets/shooting-star-gold-Daask_Ne.webp'
};
const CHIP_EFFECTS = {
 eagle:'공격 시 표식 +1. 대상의 표식 수에 비례해 공격력이 상승합니다.',
 sight:'공격력 +2. 적을 공격할 때 표식 +1.',
 target:'턴 시작 시 가까운 적에게 표식을 부여합니다.',
 fanSmall:'스킬 사용 시 주변 적에게 표식을 부여합니다.',
 fanLarge:'스킬 사용 시 주변 적에게 표식을 부여하고 카드를 얻습니다.',
 airbag:'피해를 받을 때 에너지를 얻고, 치명 피해를 에너지로 무효화합니다.',
 energySword:'공격 적중 시 에너지를 얻고, 에너지가 쌓이면 공격력이 상승합니다.',
 energyRecovery:'이동 누적에 따라 에너지를 얻습니다.',
 core:'스킬 사용 시 카드 사용 횟수를 늘리고, 에너지를 소모해 쿨타임을 줄입니다.',
 perpetual:'턴 시작 시 에너지 상태에 따라 이동력을 보완합니다.',
 shield:'피격 시 회복 중첩과 코인을 얻습니다.',
 badge:'아군을 회복하거나 송금할 때 자신과 대상에게 회복 중첩을 부여합니다.',
 cutterBlue:'HP가 가득 찼을 때 공격력이 오르고, 회복 중첩에 따라 공격력이 더 상승합니다.',
 cutterGold:'HP가 가득 찼을 때 공격력이 크게 오르고, 회복 중첩에 따라 공격력이 더 상승합니다.',
 vitamin:'카드를 얻을 때 회복 중첩을 얻습니다.',
 candy:'카드를 사용할 때 회복 중첩을 얻고 조건을 만족하면 카드 사용 횟수가 증가합니다.',
 piggy:'카드를 일정 횟수 사용하면 코인을 얻습니다.',
 atm:'송금할 때 자신과 아군이 스타라이트를 얻습니다.',
 die:'주사위와 이동 누적 조건으로 코인·스타라이트를 얻습니다.',
 hammer:'스타라이트를 쌓고 코인을 소모해 공격력을 높입니다.',
 flashlight:'적을 공격할 때 스타라이트를 얻고, 누적량에 따라 공격력이 상승합니다.',
 battery:'스킬 쿨타임을 줄입니다.'
};
const CHARACTER_TIPS = {
 bonnie:{title:'표식 중심 공격 빌드',body:'표적 → 표준 조준경 → 이글 아이 순으로 노리는 구성이 대표적입니다. 보니는 공격 역할 점수가 높아 왼쪽 고정 칸에서 공격 태그 칩을 노리기 좋습니다. 표식 계열을 먼저 고정하면 중앙·오른쪽 칸에서 표식 칩이 더 자주 제시됩니다.',chips:['target','sight','eagle','fanSmall'],source:'https://note.com/futaru3/n/n6f7b6e6b7df8'},
 lulu:{title:'회복 중첩과 커터 연계',body:'우정 배지·버퍼 방패로 회복 중첩과 코인을 확보하고, 커터칼로 공격력을 끌어올리는 구성이 핵심입니다. 회복 스택을 유지할 수 있는지, HP 만충 조건을 맞출 수 있는지를 함께 고려합니다.',chips:['badge','shield','cutterBlue','cutterGold'],source:'https://note.com/lionraikou/n/n77cbe2e4efb2'},
 ema:{title:'마크 우선, 힐은 팀 상황에 따라',body:'마크 빌드는 스킬의 공격 버프와 표식의 피해 증가를 겹치는 방향입니다. 선풍기·표준 조준경·이글 아이가 핵심입니다. 생존과 코인 수급이 불안하면 버퍼 방패·커터·우정 배지 등 힐 빌드를 고려합니다. 스타라이트는 코인 지원이 부족할 때 대안입니다.',chips:['fanSmall','fanLarge','sight','eagle','shield','cutterBlue','badge','atm'],source:'https://note.com/facelessss8844/n/n1219ed43fa50'},
 hiro:{title:'마크 + 에너지 조합',body:'히로는 마크와 에너지를 함께 가져가는 공략이 제안됩니다. 표적으로 스킬 대상에게 표식을 먼저 붙이고, 에너지 계열로 스킬 회전과 생존을 보완합니다. 우아한 깃털·숫돌·아드레날린·헬멧도 상황에 따라 선택합니다. 에마와 함께라면 시작 시 부활 관련 시너지가 생깁니다.',chips:['target','feather','whetstone','adrenaline','battery','core','perpetual','airbag'],source:'https://note.com/t0kunani/n/ndb4a684a5b95'}
};

const rarityLabel = {blue:'파랑 · Lv0~1',purple:'보라 · Lv2',gold:'금색 · Lv3'};
const stackName = id => STACKS.find(s=>s.id===id)?.name || '무속성';
const weightedPick = (items, weightFn) => {
  if (!items.length) return null;
  const weights=items.map(x=>Math.max(0.001,weightFn(x)));
  const total=weights.reduce((a,b)=>a+b,0);
  let r=Math.random()*total;
  for(let i=0;i<items.length;i++){r-=weights[i];if(r<=0)return items[i];}
  return items[items.length-1];
};
const drawUnique=(items,n,weightFn)=>{
  const pool=[...items], out=[];
  while(pool.length&&out.length<n){const picked=weightedPick(pool,weightFn);out.push(picked);pool.splice(pool.indexOf(picked),1);}
  return out;
};

function App(){
  const [characterId,setCharacterId]=useState('bonnie');
  const character=CHARACTERS.find(c=>c.id===characterId)||CHARACTERS[0];
  const [owned,setOwned]=useState([]);
  const [selectedStacks,setSelectedStacks]=useState([]);
  const [targets,setTargets]=useState(['eagle']);
  const [level,setLevel]=useState(2);
  const [difficulty,setDifficulty]=useState('hard');
  const [offered,setOffered]=useState([]);
  const [history,setHistory]=useState([]);
  const [stackFilter,setStackFilter]=useState('all');
  const [mapFilter,setMapFilter]=useState('all');
  const [simulationMap,setSimulationMap]=useState('공통');
  const [seed,setSeed]=useState(0);

  const ownedStacks=[...new Set(owned.map(id=>CHIPS.find(c=>c.id===id)?.stack).filter(s=>s&&s!=='none'))];
  const lockedStacks=selectedStacks.length===2?selectedStacks:(ownedStacks.length>=2?ownedStacks:[]);
  const available=useMemo(()=>CHIPS.filter(c=>!owned.includes(c.id)&&(!c.map||c.map===simulationMap)&&(!c.stack||c.stack==='none'||!lockedStacks.length||lockedStacks.includes(c.stack))),[owned,lockedStacks.join('|'),simulationMap]);
  const roleScores=useMemo(()=>{
    const result={...character.base};
    owned.forEach(id=>{const chip=CHIPS.find(c=>c.id===id);if(chip)Object.entries(chip.add).forEach(([k,v])=>result[k]=(result[k]||15)+v);});
    return result;
  },[character,owned]);
  const visibleChips=CHIPS.filter(c=>(stackFilter==='all'||c.stack===stackFilter)&&(mapFilter==='all'?( !c.map):c.map===mapFilter));
  const targetsList=CHIPS.filter(c=>targets.includes(c.id));
  const currentRarity=level<=1?'blue':level===2?'purple':'gold';

  function makeOffer(){
    if(selectedStacks.length!==2){setOffered([]);return;}
    const eligible=available.filter(c=>!offered.some(o=>o.id===c.id));
    const fixedPool=eligible.filter(c=>c.rarity===currentRarity&&c.roles.length>0);
    const eligibleRoles=ROLE_KEYS.filter(role=>fixedPool.some(chip=>chip.roles.includes(role)));
    const fixedRole=weightedPick(eligibleRoles,role=>roleScores[role]||15);
    const rolePool=fixedPool.filter(chip=>chip.roles.includes(fixedRole));
    const fixed=weightedPick(rolePool,()=>1);
    const randomPool=eligible.filter(c=>c.id!==fixed?.id);
    const rarityWeights=difficulty==='normal'?(level<=1?{blue:60,purple:30,gold:10}:level===2?{blue:40,purple:40,gold:20}:{blue:20,purple:50,gold:30}):(level<=1?{blue:60,purple:37,gold:3}:level===2?{blue:40,purple:45,gold:15}:{blue:25,purple:50,gold:25});
    const randomWeight=c=>{
      const ownedStack=ownedStacks.includes(c.stack);
      const stackFactor=c.stack&&c.stack!=='none'?(ownedStack?2.3:1):1;
      return (rarityWeights[c.rarity]||1)*stackFactor;
    };
    const random=drawUnique(randomPool,2,randomWeight);
    const result=[fixed,...random].filter(Boolean);
    setOffered(result);
    setSeed(x=>x+1);
  }
  function takeChip(chip){
    if(!chip)return;
    setOwned(prev=>[...prev,chip.id]);
    if(chip.stack&&chip.stack!=='none'&&selectedStacks.length<2&&!selectedStacks.includes(chip.stack))setSelectedStacks(prev=>[...prev,chip.stack]);
    setHistory(prev=>[{chip,level},...prev]);
    setOffered([]);
  }
  function reset(){
    setOwned([]);setSelectedStacks([]);setHistory([]);setOffered([]);setLevel(2);setTargets(['eagle']);
  }
  const roleTotal=ROLE_KEYS.reduce((s,k)=>s+(roleScores[k]||0),0);
  const stats={total:CHIPS.length,available:available.length,owned:owned.length};

  return <main className="shell">
    <header className="hero">
      <div className="eyebrow">ASTRAL PARTY / CHIP LAB</div>
      <h1>CHIP <span>PLANNER</span></h1>
      <p>실제 칩 분류와 캐릭터 역할 점수를 바탕으로 3중 1택 흐름을 확인합니다.</p>
      <div className="status"><i/> TXT 목록 반영 · 실측 가중치와 추정 로직 구분</div>
    </header>

    <section className="panel">
      <div className="section-title"><b>01</b><div><h2>캐릭터 선택</h2><p>기본 역할 점수는 1.txt 기준입니다. 콜라보 2차 캐릭터는 외부 캐릭터 데이터로 보완했습니다.</p></div></div>
      <select className="character-select" value={characterId} onChange={e=>{setCharacterId(e.target.value);reset();}}>
        {CHARACTERS.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
      </select>
      <div className="score-grid">
        {ROLE_KEYS.map(k=><div key={k}><span>{k}</span><strong>{roleScores[k]}</strong></div>)}
      </div>
      <p className="muted">기본 합계 {ROLE_KEYS.reduce((s,k)=>s+character.base[k],0)} · 현재 합계 {roleTotal}. 획득 칩의 추가 역할 점수는 누적 반영합니다.</p>
    </section>

    <section className="panel">
      <div className="section-title"><b>02</b><div><h2>계열 2개 선택</h2><p>저격·지원·회복·에너지 중 2개를 선택하세요. 선택하지 않은 2계열 칩은 후보에서 제외되며, 무속성 칩은 계속 등장합니다.</p></div></div>
      <div className="stack-grid">
        {STACKS.map(s=><button key={s.id} className={'stack-card '+(selectedStacks.includes(s.id)||ownedStacks.includes(s.id)?'active':'') } onClick={()=>{
          if(ownedStacks.includes(s.id))return;
          setSelectedStacks(prev=>prev.includes(s.id)?prev.filter(x=>x!==s.id):(prev.length<2?[...prev,s.id]:prev));
        }}>
          <span className={'stack-icon '+s.color}>{s.name.slice(0,1)}</span><strong>{s.name}</strong><small>{s.original} 계열</small><p>{s.desc}</p><em>{ownedStacks.includes(s.id)?'칩 획득으로 고정':selectedStacks.includes(s.id)?'선택됨':selectedStacks.length>=2?'2개 선택 완료':'계열 선택'}</em>
        </button>)}
      </div>
      <div className="locked-line">선택한 계열: {selectedStacks.length?selectedStacks.map(stackName).join(' + '):'없음'} · 실제 획득: {ownedStacks.length?ownedStacks.map(stackName).join(' + '):'없음'}</div>
    </section>

    <section className="panel">
      <div className="section-title"><b>03</b><div><h2>3중 1택 칩 선택</h2><p>레벨에 따른 왼쪽 고정 칸과 계열 가중치가 적용되는 중앙·오른쪽 칸을 분리했습니다.</p></div></div>
      <div className="controls">
        <label>현재 레벨 / 왼쪽 칸 희귀도
          <select value={level} onChange={e=>{setLevel(Number(e.target.value));setOffered([]);}}>
            <option value="0">Lv0 · 파랑</option><option value="1">Lv1 · 파랑</option><option value="2">Lv2 · 보라</option><option value="3">Lv3 · 금색</option>
          </select>
        </label>
        <label>난이도 / 중앙·오른쪽 희귀도 비율
          <select value={difficulty} onChange={e=>{setDifficulty(e.target.value);setOffered([]);}}>
            <option value="normal">보통</option><option value="hard">어려움 이상</option>
          </select>
        </label>
        <label>플레이 맵
          <select value={simulationMap} onChange={e=>{setSimulationMap(e.target.value);setOffered([]);}}>
            {['공통','아스트랄 드림호','영혼축제','워터타운','마법학원','용궁유원지','유령골목','원림중정','가을환상숲','이변도서관'].map(m=><option key={m} value={m}>{m}</option>)}
          </select>
        </label>
      </div>
      <div className="offer-actions"><button className="primary" onClick={makeOffer}>칩 3개 제시하기</button><button className="secondary" onClick={()=>setOffered([])}>초기화</button></div>
      {offered.length>0?<div className="offer-grid">
        {offered.map((c,i)=><button key={c.id} className="offer-card" onClick={()=>takeChip(c)}>
          <span className="offer-position">{i===0?'고정 칸':i===1?'랜덤 칸 1':'랜덤 칸 2'}</span>
          <span className={'rarity '+c.rarity}>{c.rarity==='blue'?'BLUE':c.rarity==='purple'?'PURPLE':'GOLD'}</span>
          {CHIP_IMAGES[c.id]&&<img className="offer-chip-image" src={CHIP_IMAGES[c.id]} alt={c.name} loading="lazy"/>}
          <strong>{c.name}</strong><small>{stackName(c.stack)} · {c.roles.length?c.roles.join(' / '):'역할 태그 없음'}</small>
          <em>{Object.keys(c.add).length?Object.entries(c.add).map(([k,v])=>k+' +'+v).join(' · '):'추가 역할 점수 없음'}</em>
          <b>이 칩 선택</b>
        </button>)}
      </div>:<div className="empty-offer">계열 2개를 먼저 선택한 뒤 「칩 3개 제시하기」를 누르세요.</div>}
      <div className="formula-note">
        <b>적용 규칙</b>
        <ul>
          <li>고정 칸: 레벨에 맞는 희귀도에서 캐릭터의 지원·방어·공격·카드 점수로 역할을 먼저 가중 추첨하고, 해당 역할 태그가 붙은 칩 중 하나를 제시합니다.</li>
          <li>랜덤 칸: 난이도와 레벨별 희귀도 비율을 적용한 뒤, 보유 계열 가중치 2.3배를 곱하는 모델입니다. 어려움 이상은 60/37/3, 40/45/15, 25/50/25이며 보통은 60/30/10, 40/40/20, 20/50/30입니다.</li>
          <li>이미 획득한 칩과 고정 계열에서 제외된 칩은 후보에서 제거합니다.</li>
        </ul>
        <small>고정 칸의 정확한 내부 추첨식·후보 제외 순서는 공개되지 않았습니다. 이 화면은 공개 자료와 검증 글에 맞춘 근사 모델이며 게임 서버의 확률을 복제한다고 보장하지 않습니다.</small>
      </div>
    </section>

    <section className="panel">
      <div className="section-title"><b>04</b><div><h2>칩 도감</h2><p>2.txt의 이름·희귀도·역할 태그·추가 가중치를 입력했습니다. 맵 전용 칩은 별도 필터로 확인할 수 있습니다.</p></div></div>
      <div className="catalog-filters">
        <select value={stackFilter} onChange={e=>setStackFilter(e.target.value)}>
          <option value="all">전체 계열</option><option value="none">무속성</option><option value="mark">저격 · 마크</option><option value="starlight">지원 · 스타라이트</option><option value="heal">회복 · 힐</option><option value="energy">에너지</option>
        </select>
        <select value={mapFilter} onChange={e=>setMapFilter(e.target.value)}>
          <option value="all">일반 칩</option><option value="아스트랄 드림호">아스트랄 드림호</option><option value="영혼축제">영혼축제</option><option value="워터타운">워터타운</option><option value="마법학원">마법학원</option><option value="용궁유원지">용궁유원지</option><option value="유령골목">유령골목</option><option value="원림중정">원림중정</option><option value="가을환상숲">가을환상숲</option><option value="이변도서관">이변도서관</option>
        </select>
      </div>
      <div className="catalog-count">{visibleChips.length}개 표시 / 전체 {stats.total}개 · 획득 {stats.owned}개</div>
      <div className="chip-catalog">
        {visibleChips.map(c=><article title={CHIP_EFFECTS[c.id]||'툴팁 설명 미확인'} className={'catalog-chip '+(owned.includes(c.id)?'owned':'')} key={c.id}>
          {CHIP_IMAGES[c.id]?<img className="catalog-chip-image" src={CHIP_IMAGES[c.id]} alt={c.name} loading="lazy"/>:<div className={'chip-gem '+(c.stack==='none'?'neutral':c.stack)}>{c.stack==='none'?'◇':stackName(c.stack).slice(0,1)}</div>}
          <div className="catalog-name"><strong>{c.name}</strong><small>{rarityLabel[c.rarity]} · {stackName(c.stack)}{c.map?' · '+c.map:''}</small></div>
          <div className="catalog-meta">{c.roles.length?c.roles.join('·'):'태그 없음'}{CHIP_EFFECTS[c.id]&&<i>{CHIP_EFFECTS[c.id]}</i>}<b>{Object.keys(c.add).length?Object.entries(c.add).map(([k,v])=>k+' +'+v).join(' / '):'추가 점수 없음'}</b></div>
        </article>)}
      </div>
    </section>

    <section className="panel">
      <div className="section-title"><b>05</b><div><h2>획득 기록과 목표</h2><p>선택한 칩이 역할 점수와 계열 고정에 어떻게 반영되는지 확인합니다.</p></div></div>
      <div className="target-select"><label>목표 칩</label><select value={targets[0]||''} onChange={e=>setTargets([e.target.value])}>
        {CHIPS.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
      </select></div>
      <div className="target-state">목표: <b>{CHIPS.find(c=>c.id===targets[0])?.name||'선택 없음'}</b> · {owned.includes(targets[0])?'획득 완료':'미획득'}</div>
      <div className="owned-list">{history.length?history.map((h,i)=><div key={i}><span>Lv{h.level}</span><b>{h.chip.name}</b><small>{stackName(h.chip.stack)}</small></div>):<p>아직 획득한 칩이 없습니다.</p>}</div>
      <button className="secondary reset" onClick={reset}>전체 진행 초기화</button>
    </section>


    <section className="panel">
      <div className="section-title"><b>06</b><div><h2>캐릭터별 칩 팁</h2><p>툴팁 효과와 note 공략을 연결한 추천 방향입니다. 파티·맵·상황에 따라 달라질 수 있습니다.</p></div></div>
      <div className="tips-card">
        <h3>{CHARACTER_TIPS[characterId]?.title||'일반 빌드 참고'}</h3>
        <p>{CHARACTER_TIPS[characterId]?.body||'해당 캐릭터의 상세 공략은 자료가 추가되는 대로 보완합니다.'}</p>
        <div className="tip-chips">{(CHARACTER_TIPS[characterId]?.chips||[]).map(id=>{const x=CHIPS.find(c=>c.id===id);return x?<span key={id}>{x.name}</span>:null;})}</div>
        {CHARACTER_TIPS[characterId]?.source&&<a href={CHARACTER_TIPS[characterId].source} target="_blank" rel="noreferrer">관련 note 공략 읽기</a>}
      </div>
    </section>
    <section className="panel source-panel">
      <div className="section-title"><b>07</b><div><h2>자료와 검증 상태</h2><p>원자료, 실측 검증, 캐릭터 팁을 분리해 반영했습니다.</p></div></div>
      <ul>
        <li><b>1.txt</b> — 캐릭터 기본 역할 점수 35명과 역할군 등장 보정 설명.</li>
        <li><b>2.txt</b> — 칩 90여 종의 희귀도·역할군·추가 역할 가중치 및 맵 전용 칩.</li>
        <li><b>계열 가중치</b> — 중앙·오른쪽·미션 보상은 보유 계열 칩의 추첨 가중치 약 2.3배(95% 신뢰구간 1.85~2.85), 왼쪽 고정 칸은 같은 보정 확인 안 됨.</li>
        <li><b>마노사바 콜라보 2차</b> — 사쿠라바 에마 15/15/60/60, 니카이도 히로 15/15/100/15. (지원/방어/공격/카드 순)</li>
        <li><b>주의</b> — 2.3배는 FTR의 실측 추정치(95% 신뢰구간 1.85~2.85)이며, 별도 500회 검증에서는 2배로 추정되어 차이가 있습니다. 공식 공개 수치는 아닙니다. 맵 전용 칩의 세부 등장 조건과 최신 패치 이후 내부 확률표는 별도 검증 대상입니다.</li>
      </ul>
      <div className="source-links">
        <a href="https://steamcommunity.com/app/2622000/announcements/" target="_blank" rel="noreferrer">공식 업데이트</a>
        <a href="https://note.com/futaru3/n/n6e9af76fd8bb" target="_blank" rel="noreferrer">계열 가중치 실측</a>
        <a href="https://note.com/mayuchips_astp/n/n634241918af7" target="_blank" rel="noreferrer">2배 독립 검증</a>
        <a href="https://note.com/futaru3/n/nf6b7e6b7df8" target="_blank" rel="noreferrer">보니 칩 선택 팁</a>
        <a href="https://aspa.qwqb.net/guide/characters/ema" target="_blank" rel="noreferrer">에마 캐릭터 자료</a>
        <a href="https://aspa.qwqb.net/guide/characters/hiro" target="_blank" rel="noreferrer">히로 캐릭터 자료</a>
        <a href="https://aspa.qwqb.net/guide/chips" target="_blank" rel="noreferrer">칩 기본 규칙</a>
        <a href="https://aspa.qwqb.net/guide/chips-advanced" target="_blank" rel="noreferrer">칩 추첨 상세</a>
        <a href="https://aspa.qwqb.net/catalog/chip" target="_blank" rel="noreferrer">칩 이미지·툴팁 도감</a>
      </div>
      <figure className="game-shot"><img src="https://shared.steamstatic.com/store_item_assets/steam/apps/2622000/ss_ba964294e647ebba6ed8a0ca35dd0b8726a82785.1920x1080.jpg?t=1738730153" alt="아스트랄 파티 인게임 칩 3중 선택 화면"/><figcaption>실제 인게임 칩 3중 선택 화면 예시 · Steam 상점 스크린샷</figcaption></figure>
    </section>
    <footer>ASTRAL PARTY CHIP LAB <span>Fan-made tool · Probability model is an approximation</span></footer>
  </main>;
}
createRoot(document.getElementById('root')).render(<App />);
