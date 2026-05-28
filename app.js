
(() => {
  'use strict';

  const STORAGE_KEY = 'mech-equation-coach:v1';
  const DAILY_GOAL = 20;

  const state = {
    cards: [],
    mode: 'deck',
    deck: 'All topics',
    current: null,
    revealed: false,
    queueSeed: Math.random(),
    search: ''
  };

  const $ = (id) => document.getElementById(id);

  const el = {
    statMastered: $('statMastered'), statDue: $('statDue'), statStreak: $('statStreak'), dailyDonut: $('dailyDonut'), dailyCount: $('dailyCount'),
    topicFilter: $('topicFilter'), shuffleBtn: $('shuffleBtn'), deckControls: $('deckControls'),
    cardStage: $('cardStage'), card: $('flashcard'), cardTopic: $('cardTopic'), cardType: $('cardType'), cardLevel: $('cardLevel'), cardTitle: $('cardTitle'), cardPrompt: $('cardPrompt'), cardEquation: $('cardEquation'),
    cardAnswer: $('cardAnswer'), cardWhen: $('cardWhen'), exampleQuestion: $('exampleQuestion'), exampleAnswer: $('exampleAnswer'), cardDerivation: $('cardDerivation'), exampleDetails: $('exampleDetails'), derivationDetails: $('derivationDetails'),
    missedBtn: $('missedBtn'), shakyBtn: $('shakyBtn'), knewBtn: $('knewBtn'), masteredBtn: $('masteredBtn'),
    mapStage: $('mapStage'), browseStage: $('browseStage'), browseList: $('browseList'), searchInput: $('searchInput'), resetProgressBtn: $('resetProgressBtn'),
    installStage: $('installStage'), installHelpBtn: $('installHelpBtn'), dailyPrompt: $('dailyPrompt')
  };

  function todayKey(){ return new Date().toISOString().slice(0,10); }

  function loadProgress(){
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if(!raw) return {cards:{}, daily:{date:todayKey(), count:0}, streak:0, lastActive:null};
      const parsed = JSON.parse(raw);
      if(!parsed.cards) parsed.cards = {};
      if(!parsed.daily || parsed.daily.date !== todayKey()) parsed.daily = {date:todayKey(), count:0};
      if(typeof parsed.streak !== 'number') parsed.streak = 0;
      return parsed;
    } catch(err){
      console.warn('Progress storage was unreadable. Starting fresh.', err);
      return {cards:{}, daily:{date:todayKey(), count:0}, streak:0, lastActive:null};
    }
  }
  let progress = loadProgress();

  function saveProgress(){ localStorage.setItem(STORAGE_KEY, JSON.stringify(progress)); }

  function ensureCardProgress(cardId){
    if(!progress.cards[cardId]) progress.cards[cardId] = {score:0, seen:0, correct:0, wrong:0, lastSeen:0, nextDue:0};
    return progress.cards[cardId];
  }

  function escapeHtml(str){
    return String(str ?? '').replace(/[&<>"']/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[s]));
  }

  function initCards(){
    if(Array.isArray(window.MECH_CARDS)) {
      state.cards = window.MECH_CARDS;
      afterCardsLoaded();
    } else {
      fetch('cards.json').then(r => r.json()).then(data => { state.cards = data; afterCardsLoaded(); }).catch(err => {
        console.error('Could not load cards', err);
        el.cardTitle.textContent = 'Could not load cards';
        el.cardPrompt.textContent = 'Check that cards.js or cards.json is present in this folder.';
      });
    }
  }

  function afterCardsLoaded(){
    state.cards.forEach(c => ensureCardProgress(c.id));
    populateTopics();
    buildMap();
    renderStats();
    pickNextCard();
    renderBrowse();
    registerServiceWorker();
  }

  function populateTopics(){
    const topics = ['All topics', ...Array.from(new Set(state.cards.map(c => c.topic)))];
    el.topicFilter.innerHTML = topics.map(t => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('');
    el.topicFilter.value = state.deck;
  }

  function filteredCards(){
    let list = state.cards.slice();
    if(state.mode === 'weak') list = list.filter(c => (progress.cards[c.id]?.score ?? 0) < 2 || (progress.cards[c.id]?.wrong ?? 0) > 0);
    if(state.mode === 'chains') list = list.filter(c => c.topic === 'Interview chains' || c.type === 'chain');
    if(state.mode === 'deck' && state.deck !== 'All topics') list = list.filter(c => c.topic === state.deck);
    return list.length ? list : state.cards.slice();
  }

  function dueWeight(card){
    const p = ensureCardProgress(card.id);
    const now = Date.now();
    const dueBonus = (p.nextDue || 0) <= now ? 100 : 0;
    const weakBonus = (4 - (p.score || 0)) * 20;
    const wrongBonus = (p.wrong || 0) * 8;
    const novelty = p.seen ? 0 : 45;
    return dueBonus + weakBonus + wrongBonus + novelty + Math.random() * 10;
  }

  function pickNextCard(){
    const list = filteredCards();
    list.sort((a,b) => dueWeight(b) - dueWeight(a));
    state.current = list[0];
    state.revealed = false;
    renderCard();
  }

  function renderCard(){
    const c = state.current;
    if(!c) return;
    el.card.classList.remove('revealed');
    el.card.querySelector('.card-back').hidden = true;
    el.card.querySelector('.card-front').hidden = false;
    el.cardTopic.textContent = c.topic;
    el.cardType.textContent = c.type;
    el.cardLevel.textContent = `L${c.level}`;
    el.cardTitle.innerHTML = c.title || 'Untitled';
    el.cardPrompt.innerHTML = c.prompt || '';
    el.cardEquation.innerHTML = c.equation || 'Choose the governing balance';
    el.cardAnswer.innerHTML = c.answer || '';
    el.cardWhen.innerHTML = c.when ? `<b>When to use:</b> ${c.when}` : '';
    el.exampleQuestion.innerHTML = c.example?.question ? `<b>Question:</b> ${c.example.question}` : 'No worked example for this card yet.';
    el.exampleAnswer.innerHTML = c.example?.answer ? `<b>Answer:</b> ${c.example.answer}` : '';
    el.cardDerivation.innerHTML = c.derivation || 'No derivation trail for this card yet.';
    el.exampleDetails.open = false;
    el.derivationDetails.open = false;
  }

  function revealCard(){
    if(!state.current || state.revealed) return;
    state.revealed = true;
    el.card.classList.add('revealed');
    el.card.querySelector('.card-back').hidden = false;
    el.card.querySelector('.card-front').hidden = true;
  }

  function rateCurrent(rating){
    if(!state.current) return;
    const p = ensureCardProgress(state.current.id);
    const now = Date.now();
    p.seen += 1;
    p.lastSeen = now;
    const intervals = {
      missed: 2 * 60 * 1000,
      shaky: 45 * 60 * 1000,
      knew: 24 * 60 * 60 * 1000,
      mastered: 5 * 24 * 60 * 60 * 1000
    };
    if(rating === 'missed') { p.wrong += 1; p.score = Math.max(0, p.score - 1); }
    if(rating === 'shaky') { p.wrong += 1; p.score = Math.max(1, Math.min(2, p.score)); }
    if(rating === 'knew') { p.correct += 1; p.score = Math.min(3, p.score + 1); }
    if(rating === 'mastered') { p.correct += 1; p.score = 4; }
    p.nextDue = now + intervals[rating];
    updateDailyCount();
    saveProgress();
    renderStats();
    pickNextCard();
  }

  function updateDailyCount(){
    const tk = todayKey();
    if(progress.daily.date !== tk) progress.daily = {date:tk, count:0};
    progress.daily.count += 1;
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0,10);
    if(progress.lastActive !== tk){
      progress.streak = progress.lastActive === yesterday ? (progress.streak || 0) + 1 : 1;
      progress.lastActive = tk;
    }
  }

  function renderStats(){
    const now = Date.now();
    const vals = state.cards.map(c => ensureCardProgress(c.id));
    const mastered = vals.filter(p => p.score >= 4).length;
    const due = vals.filter(p => (p.nextDue || 0) <= now && p.score < 4).length;
    el.statMastered.textContent = mastered;
    el.statDue.textContent = due;
    el.statStreak.textContent = progress.streak || 0;
    const count = progress.daily?.date === todayKey() ? progress.daily.count : 0;
    el.dailyCount.textContent = `${Math.min(count, DAILY_GOAL)}/${DAILY_GOAL}`;
    const pct = Math.min(100, Math.round((count / DAILY_GOAL) * 100));
    el.dailyDonut.style.strokeDasharray = `${pct} 100`;
  }

  function setMode(mode){
    state.mode = mode;
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
    el.cardStage.hidden = mode === 'map' || mode === 'browse';
    el.mapStage.hidden = mode !== 'map';
    el.browseStage.hidden = mode !== 'browse';
    el.installStage.hidden = true;
    el.deckControls.hidden = !(mode === 'deck');
    if(mode !== 'map' && mode !== 'browse') pickNextCard();
    if(mode === 'browse') renderBrowse();
  }

  function buildMap(){
    const map = [
      ['Core balance laws', [
        ['Newton', 'ΣF=ma → static ΣF=0; inertial loads F=nmg'],
        ['Moment', 'ΣM=Iα → static ΣM=0; M=Fr'],
        ['Energy', 'E_initial + W_in = E_final + W_loss'],
        ['Impulse', 'J=∫Fdt=Δp; FΔt=mΔv'],
        ['Power', 'P=dE/dt; P=Fv; P=τω'],
        ['Heat', 'mc_p dT/dt=Q̇_in−Q̇_out'],
        ['Flow', 'ṁ=ρQ=ρAv']
      ]],
      ['Loads → stresses → margins', [
        ['Direct load', 'σ=F/A; τ=V/A'],
        ['Offset load', 'M=Fr → σ=Mc/I'],
        ['Pin/bolt/hole', 'σ_b=F/(td); τ=F/A_b'],
        ['Torque', 'τ=Tr/J; θ=TL/(GJ)'],
        ['Combined ductile stress', 'σ_vm=√(σ²+3τ²)'],
        ['Margin', 'FoS=allowable/applied; MoS=FoS−1']
      ]],
      ['Stiffness and stability', [
        ['Material stiffness', 'σ=Eε; τ=Gγ'],
        ['Axial stiffness', 'k=EA/L'],
        ['Beam deflection', 'δ≈FL³/(EI); cantilever δ=FL³/(3EI)'],
        ['Load sharing', 'F_i=k_iF_total/Σk'],
        ['Buckling', 'P_cr=π²EI/(KL)² versus P_y=σ_yA']
      ]],
      ['Energy, power and impulse', [
        ['Kinetic', 'E_k=½mv²; E_rot=½Iω²'],
        ['Potential', 'E_p=mgh; E_s=½kx²'],
        ['Stopping distance', 'F_avg=E/d=mv²/(2d)'],
        ['Shock time', 'F_avg=mΔv/Δt'],
        ['Electrical', 'P=VI; P_loss=I²R; E_Wh=VAh'],
        ['Heating', 'Q=Pt; ΔT=Q/(mc_p)']
      ]],
      ['Thermal', [
        ['Short event', 'ΔT=Pt/(mc_p)'],
        ['Conduction', 'Q̇=kAΔT/L; R_cond=L/(kA)'],
        ['Convection', 'Q̇=hAΔT; R_conv=1/(hA)'],
        ['Transient', 'τ=mc_p/(hA); ΔT(t)=ΔT_ss(1−e^(−t/τ))'],
        ['Expansion', 'ΔL=αLΔT; σ_th≈EαΔT if constrained']
      ]],
      ['Fluids and aero', [
        ['Continuity', 'Q=Av; ṁ=ρQ'],
        ['Bernoulli', 'p+½ρV²+ρgh=constant'],
        ['Dynamic pressure', 'q=½ρV²'],
        ['Aero force', 'D=qC_DA; L=qC_LA'],
        ['Drag power', 'P_drag=DV=½ρV³C_DA'],
        ['Pressure loss', 'Δp=f(L/D)q; minor loss Δp=Kq'],
        ['Fluid power', 'P=ΔpQ']
      ]],
      ['Vibration, fatigue and practical design', [
        ['SDOF', 'mẍ+cẋ+kx=F(t)'],
        ['Natural frequency', 'f_n=(1/2π)√(k/m)'],
        ['Damping', 'ζ=c/(2√km)'],
        ['Fatigue cycle', 'σ_a=(σmax−σmin)/2; σ_m=(σmax+σmin)/2'],
        ['Goodman', 'σ_a/S_e + σ_m/S_u ≤ 1/FoS'],
        ['Tolerance load', 'mismatch δ → reaction F=kδ']
      ]]
    ];
    el.mapStage.innerHTML = `<h2>Hierarchical equation map</h2><p class="small-note">Open each family, then use the cards to drill recall and application.</p>` +
      map.map(([title,nodes]) => `<details class="map-section" open><summary>${escapeHtml(title)}</summary><div class="map-body">${nodes.map(([name,eq]) => `<div class="map-node"><b>${escapeHtml(name)}</b><br><code>${escapeHtml(eq)}</code></div>`).join('')}</div></details>`).join('');
  }

  function renderBrowse(){
    const q = (el.searchInput.value || '').trim().toLowerCase();
    const list = state.cards.filter(c => !q || JSON.stringify(c).toLowerCase().includes(q));
    el.browseList.innerHTML = list.map(c => {
      const p = ensureCardProgress(c.id);
      return `<article class="browse-item">
        <h3>${escapeHtml(c.title)}</h3>
        <p><b>${escapeHtml(c.topic)}</b> · ${escapeHtml(c.subtopic)} · score ${p.score}/4</p>
        <p class="mini-eq">${c.equation || ''}</p>
        <p>${c.prompt}</p>
      </article>`;
    }).join('');
  }

  function registerServiceWorker(){
    if('serviceWorker' in navigator && location.protocol.startsWith('http')){
      navigator.serviceWorker.register('./service-worker.js').catch(err => console.warn('Service worker registration failed', err));
    }
  }

  // Events
  document.querySelectorAll('.mode-btn').forEach(btn => btn.addEventListener('click', () => setMode(btn.dataset.mode)));
  el.topicFilter.addEventListener('change', () => { state.deck = el.topicFilter.value; pickNextCard(); });
  el.shuffleBtn.addEventListener('click', () => { state.queueSeed = Math.random(); pickNextCard(); });
  el.card.addEventListener('click', revealCard);
  el.missedBtn.addEventListener('click', () => rateCurrent('missed'));
  el.shakyBtn.addEventListener('click', () => rateCurrent('shaky'));
  el.knewBtn.addEventListener('click', () => rateCurrent('knew'));
  el.masteredBtn.addEventListener('click', () => rateCurrent('mastered'));
  el.searchInput.addEventListener('input', renderBrowse);
  el.resetProgressBtn.addEventListener('click', () => {
    if(confirm('Reset all local progress on this device?')){
      localStorage.removeItem(STORAGE_KEY);
      progress = loadProgress();
      state.cards.forEach(c => ensureCardProgress(c.id));
      saveProgress();
      renderStats();
      renderBrowse();
      pickNextCard();
    }
  });
  el.installHelpBtn.addEventListener('click', () => {
    el.cardStage.hidden = true; el.mapStage.hidden = true; el.browseStage.hidden = true; el.deckControls.hidden = true; el.installStage.hidden = false;
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
  });

  let touchStartX = 0, touchStartY = 0;
  el.card.addEventListener('touchstart', (e) => {
    const t = e.changedTouches[0]; touchStartX = t.clientX; touchStartY = t.clientY;
  }, {passive:true});
  el.card.addEventListener('touchend', (e) => {
    const t = e.changedTouches[0]; const dx = t.clientX - touchStartX; const dy = t.clientY - touchStartY;
    if(Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy)){
      el.card.classList.add(dx > 0 ? 'swipe-right' : 'swipe-left');
      setTimeout(() => el.card.classList.remove('swipe-right','swipe-left'), 160);
      if(!state.revealed) revealCard(); else rateCurrent(dx > 0 ? 'knew' : 'missed');
    } else if(Math.abs(dy) > 65 && Math.abs(dy) > Math.abs(dx)){
      revealCard();
      if(dy < 0) el.exampleDetails.open = true;
      if(dy > 0) el.derivationDetails.open = true;
    }
  }, {passive:true});

  document.addEventListener('keydown', (e) => {
    if(e.key === ' ' || e.key === 'Enter') { e.preventDefault(); revealCard(); }
    if(e.key === '1') rateCurrent('missed');
    if(e.key === '2') rateCurrent('shaky');
    if(e.key === '3') rateCurrent('knew');
    if(e.key === '4') rateCurrent('mastered');
  });

  initCards();
})();
