import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const CLASSES = ['공격', '지원', '생존', '카드'];
const STACKS = ['마크', '회복', '스타라이트', '차지'];
const CHARACTERS = [
  { id: 'bonnie', name: '보니', required: '저격', initial: { 공격: 1, 지원: 1, 생존: 1, 카드: 1 } },
  { id: 'lulu', name: '루루', required: '회복', initial: { 공격: 1, 지원: 1, 생존: 1, 카드: 1 } }
];
const CHIPS = [
  { id: 'sniper', name: '저격', classes: ['공격'], stack: '마크', note: '보니 기본 필수 칩' },
  { id: 'heal', name: '회복', classes: ['지원'], stack: '회복', note: '루루 기본 필수 칩' },
  { id: 'aim', name: '조준 보조', classes: ['공격'], stack: '마크' },
  { id: 'guard', name: '방어 보조', classes: ['생존'], stack: '차지' },
  { id: 'draw', name: '드로우 보조', classes: ['카드'], stack: '스타라이트' },
  { id: 'support', name: '지원 보조', classes: ['지원'], stack: null },
  { id: 'utility', name: '범용 보조', classes: [], stack: null }
];

function App() {
  const [characterId, setCharacterId] = useState('bonnie');
  const character = CHARACTERS.find(c => c.id === characterId);
  const [targets, setTargets] = useState(['sniper']);
  const [stackChoice, setStackChoice] = useState(['마크', '회복']);
  const [trials, setTrials] = useState(5000);
  const [seed, setSeed] = useState(0);
  const [slot, setSlot] = useState('all');

  const mandatory = CHIPS.find(c => c.name === character.required);
  const selectedTargets = useMemo(() => {
    const selected = CHIPS.filter(c => targets.includes(c.id));
    if (!selected.some(c => c.id === mandatory.id)) selected.unshift(mandatory);
    return selected.slice(0, 2);
  }, [targets, mandatory]);

  const toggleTarget = id => {
    if (id === mandatory.id) return;
    setTargets(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev.filter(x => x !== mandatory.id).slice(0, 0), mandatory.id, id]);
  };

  const core = useMemo(() => {
    const wantedClasses = [...new Set(selectedTargets.flatMap(c => c.classes))];
    return CHIPS.filter(c => c.id !== mandatory.id && c.classes.some(tag => wantedClasses.includes(tag)));
  }, [selectedTargets, mandatory]);
  const neutral = CHIPS.filter(c => !c.classes.length);

  const simulation = useMemo(() => {
    // Illustrative weighted model only. Exact game draw tables are not yet verified.
    const activeStacks = new Set(stackChoice);
    const candidates = CHIPS.filter(c => {
      if (c.stack && activeStacks.size >= 2 && !activeStacks.has(c.stack)) return false;
      return true;
    });
    const wanted = new Set(selectedTargets.map(c => c.id));
    const roleWeights = { ...character.initial };
    selectedTargets.forEach(c => c.classes.forEach(tag => roleWeights[tag] = (roleWeights[tag] || 0) + 20));
    const weights = candidates.map(c => {
      const role = c.classes.reduce((sum, tag) => sum + (roleWeights[tag] || 0), 0);
      const stack = c.stack && activeStacks.has(c.stack) ? 2 : 1;
      return Math.max(1, (c.classes.length ? role : 20) * stack);
    });
    const total = weights.reduce((a,b) => a+b, 0);
    const probabilities = candidates.map((c,i) => ({...c, probability: weights[i] / total, wanted: wanted.has(c.id)}));
    let rng = (0x12345678 + seed) >>> 0;
    const random = () => { rng = (1664525 * rng + 1013904223) >>> 0; return rng / 4294967296; };
    let hits = 0;
    for (let i=0;i<trials;i++) {
      const r = random() * total;
      let acc = 0;
      for (let j=0;j<candidates.length;j++) {
        acc += weights[j];
        if (r <= acc) { if (wanted.has(candidates[j].id)) hits++; break; }
      }
    }
    return { probabilities, hitRate: hits / trials, total, candidates: candidates.length };
  }, [character, selectedTargets, stackChoice, trials, seed, slot]);

  return <main className="shell">
    <header className="hero">
      <div className="eyebrow">ASTRAL PARTY / CHIP LAB</div>
      <h1>CHIP <span>PLANNER</span></h1>
      <p>캐릭터의 필수 칩을 고정하고, 목표 빌드의 칩 등장 흐름을 살펴보세요.</p>
      <div className="status"><i /> 데이터 기반 프로토타입 · 등장 확률식 검증 중</div>
    </header>

    <section className="panel">
      <div className="section-title"><b>01</b><div><h2>캐릭터 선택</h2><p>캐릭터별 필수 칩은 기본값으로 자동 고정됩니다.</p></div></div>
      <div className="character-grid">
        {CHARACTERS.map(c => <button key={c.id} onClick={() => {setCharacterId(c.id);setTargets([c.id === 'bonnie' ? 'sniper' : 'heal']);}} className={characterId === c.id ? 'character active' : 'character'}>
          <span className="avatar">{c.name.slice(0,1)}</span><span className="char-name">{c.name}</span><span className="char-required">필수 · {c.required}</span>
        </button>)}
      </div>
      <div className="locked-row"><span className="lock">▣</span><div><strong>필수 칩 · {character.required}</strong><small>캐릭터 선택에 따라 자동 변경 / 선택 해제 불가</small></div><span className="fixed">FIXED</span></div>
    </section>

    <section className="panel">
      <div className="section-title"><b>02</b><div><h2>목표 칩 설정</h2><p>필수 칩 외에 원하는 칩 1종을 선택하세요. 최대 2종입니다.</p></div></div>
      <div className="chip-grid">
        {CHIPS.filter(c => c.id !== mandatory.id).map(c => <button key={c.id} onClick={() => toggleTarget(c.id)} className={targets.includes(c.id) ? 'chip selected' : 'chip'}>
          <span className="chip-mark">{c.stack ? c.stack.slice(0,1) : '◇'}</span><strong>{c.name}</strong><small>{c.classes.length ? c.classes.join(' · ') : '무속성'}</small>
        </button>)}
      </div>
      <div className="selected-line"><span>목표 칩</span>{selectedTargets.map(c => <em key={c.id}>{c.name}</em>)}</div>
    </section>

    <section className="panel">
      <div className="section-title"><b>03</b><div><h2>칩 분류</h2><p>목표 칩의 역할군 태그를 기준으로 분류합니다.</p></div></div>
      <div className="legend-grid">
        <div className="legend core"><div className="legend-head"><span>CORE</span><strong>코어 칩</strong></div><p>목표 칩과 역할군이 겹치는 칩입니다. 역할군 점수에 영향을 주는 후보로 표시합니다.</p><div className="tag-list">{core.map(c => <span key={c.id}>{c.name}</span>)}</div></div>
        <div className="legend neutral"><div className="legend-head"><span>NEUTRAL</span><strong>무난 칩</strong></div><p>역할군 태그가 없는 칩입니다. 역할군 점수 가중치와 별도로 취급합니다.</p><div className="tag-list">{neutral.map(c => <span key={c.id}>{c.name}</span>)}</div></div>
      </div>
    </section>

    <section className="panel simulation">
      <div className="section-title"><b>04</b><div><h2>등장 시뮬레이션</h2><p>역할군 점수와 스택 선택을 반영한 실험 영역입니다.</p></div></div>
      <details className="simulation-details">
        <summary><span>시뮬레이션 설정과 결과 보기</span><small>접기 / 펼치기</small></summary>
        <div className="simulation-content">
      <div className="notice"><strong>주의 · 임시 계산 모델</strong><p>현재는 공개 가이드에서 확인된 구조를 바탕으로 만든 가설 모델입니다. 실제 게임의 슬롯별 후보군·가중치·확률표가 모두 검증되기 전까지 결과를 실제 등장 확률로 해석하면 안 됩니다.</p></div>
      <div className="controls">
        <div><label>시뮬레이션 횟수</label><select value={trials} onChange={e=>setTrials(Number(e.target.value))}><option value="1000">1,000회</option><option value="5000">5,000회</option><option value="20000">20,000회</option><option value="100000">100,000회</option></select></div>
        <div><label>추첨 슬롯 가정</label><select value={slot} onChange={e=>setSlot(e.target.value)}><option value="all">전체 슬롯 단순 모델</option><option value="fixed">왼쪽 고정 슬롯 (역할군)</option><option value="stack">중앙·오른쪽 (스택)</option><option value="mission">미션 보상</option></select></div>
      </div>
      <label className="stack-label">활성 스택 계열 · 최대 2종</label>
      <div className="stack-options">{STACKS.map(s=><button key={s} onClick={()=>setStackChoice(prev=>prev.includes(s)?prev.filter(x=>x!==s):prev.length<2?[...prev,s]:prev)} className={stackChoice.includes(s)?'stack active':'stack'}>{s}</button>)}</div>
      <div className="weight-card"><div><span>캐릭터 기본 역할군 점수 (임시 균등값)</span><strong>{CLASSES.map(k=>k+ ' '+character.initial[k]).join('  /  ')}</strong></div><div><span>목표 칩 반영 역할군</span><strong>{[...new Set(selectedTargets.flatMap(c=>c.classes))].join(' · ') || '없음'}</strong></div></div>
      <div className="result-head"><div><span>선택한 목표 칩의 합산 등장 비율</span><strong>{(simulation.hitRate*100).toFixed(2)}<small>%</small></strong></div><button onClick={()=>setSeed(x=>x+1)}>다시 계산 ↻</button></div>
      <div className="bar"><i style={{width:(simulation.hitRate*100)+'%'}} /></div>
      <p className="result-caption">가상 추첨 {trials.toLocaleString()}회 · 후보 칩 {simulation.candidates}종 · 난수 시드 {seed+1}</p>
      <div className="prob-list">{simulation.probabilities.map(c=><div className="prob-row" key={c.id}><span>{c.name}{c.wanted && <b> TARGET</b>}</span><div className="mini-bar"><i style={{width:(c.probability*100)+'%'}} /></div><strong>{(c.probability*100).toFixed(1)}%</strong></div>)}</div>
        </div>
      </details>
    </section>

    <section className="panel sources">
      <div className="section-title"><b>05</b><div><h2>추첨 로직 메모</h2><p>확인된 설명과 검증이 필요한 가정을 분리합니다.</p></div></div>
      <ul>
        <li><b>역할군 축</b> — 캐릭터별 기본 점수가 있고, 역할군 태그가 붙은 칩이 등장 경향에 영향을 주는 구조로 설명됩니다.</li>
        <li><b>스택 축</b> — 마크·회복·스타라이트·차지 계열 중 선택한 2종을 중심으로 등장 후보가 제한되는 구조로 소개됩니다.</li>
        <li><b>슬롯 구분</b> — 왼쪽 고정 슬롯, 중앙·오른쪽 슬롯, 미션 보상은 같은 추첨 규칙으로 취급하면 안 됩니다.</li>
        <li><b>추가 검증</b> — 슬롯별 가중치 수치, 희귀도 보정, 복수 역할군 칩의 처리, 칩 획득 후 점수 누적량은 원자료 대조와 실측이 필요합니다.</li>
      </ul>
      <p className="source-links">참고: <a href="https://note.com/" target="_blank" rel="noreferrer">note 공략·검증 글</a> · <a href="https://arca.live/b/astralparty/181959083" target="_blank" rel="noreferrer">아카라이브 자료 1</a> · <a href="https://arca.live/b/astralparty/185223225" target="_blank" rel="noreferrer">아카라이브 자료 2</a></p>
    </section>
    <footer>ASTRAL PARTY CHIP LAB <span>Fan-made planning tool · Not affiliated with the game</span></footer>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
