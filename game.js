(() => {
  'use strict';

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const cardCatalog = {
    strike: { id: 'strike', name: 'Strike', cost: 1, type: 'ATTACK', text: 'Deal 6 damage.', art: 'assets/cards/strike.png', damage: 6 },
    guard: { id: 'guard', name: 'Guard', cost: 1, type: 'SKILL', text: 'Gain 5 Ward.', art: 'assets/cards/guard.png', ward: 5 },
    sunbrand: { id: 'sunbrand', name: 'Sunbrand', cost: 2, type: 'ATTACK', text: 'Deal 8 damage. Apply 2 Exposed.', phase: '☀ SOL · Gain 2 Radiance', art: 'assets/cards/sunbrand.png', damage: 8, exposed: 2, solRadiance: 2 },
    twinEdge: { id: 'twin-edge', name: 'Twin Edge', cost: 1, type: 'ATTACK', text: 'Deal 4 damage twice.', phase: '☀ SOL · Hit a third time', art: 'assets/cards/strike.png', damage: 4, hits: 2, solHits: 3 },
    vigilance: { id: 'vigil', name: 'Vigil', cost: 1, type: 'SKILL', text: 'Hold. Gain 7 Ward.', phase: '☾ UMBRA · Gain 1 Radiance', art: 'assets/cards/guard.png', ward: 7, hold: true, umbraRadiance: 1 },
    dawntide: { id: 'dawntide', name: 'Dawn Tithe', cost: 1, type: 'SKILL', text: 'Gain 4 Ward. Draw 1 card.', phase: '☀ SOL · Gain 1 Radiance', art: 'assets/cards/sunbrand.png', ward: 4, draw: 1, solRadiance: 1 },
    starforged: { id: 'starforged', name: 'Starforged Plate', cost: 2, type: 'POWER', text: 'At turn end, gain 3 Ward.', art: 'assets/cards/guard.png', power: 'starforged' },
    shieldBash: { id: 'shield-bash', name: 'Shield Bash', cost: 1, type: 'ATTACK', text: 'Deal damage equal to your Ward.', art: 'assets/cards/guard.png', damageByWard: true },
    searingCut: { id: 'searing-cut', name: 'Searing Cut', cost: 2, type: 'ATTACK', text: 'Deal 11 damage.', phase: '☀ SOL · Deal 15 instead', art: 'assets/cards/strike.png', damage: 11, solDamage: 15 },
    dawnbreaker: { id: 'dawnbreaker', name: 'Dawnbreaker', cost: 2, type: 'ATTACK', text: 'Spend all Radiance. Deal 5 damage per Radiance.', art: 'assets/cards/sunbrand.png', spendRadiance: true },
    eclipseOath: { id: 'eclipse-oath', name: 'Eclipse Oath', cost: 1, type: 'SKILL', text: 'Fade. Switch the phase. Draw 2 cards.', phase: '☀ SOL · Gain 1 Radiance', art: 'assets/cards/sunbrand.png', draw: 2, solRadiance: 1, shiftPhase: true, fade: true },
    haloShield: { id: 'halo-shield', name: 'Halo Shield', cost: 2, type: 'SKILL', text: 'Gain 12 Ward.', phase: '☀ SOL · Gain 16 Ward instead', art: 'assets/cards/guard.png', ward: 12, solWard: 16 },
    solarFlare: { id: 'solar-flare', name: 'Solar Flare', cost: 2, type: 'ATTACK', text: 'Deal 7 damage to all enemies.', phase: '☀ SOL · Deal 10 to all', art: 'assets/cards/sunbrand.png', damage: 7, solDamage: 10, allDamage: true },
    oathkeepersVow: { id: 'oathkeepers-vow', name: 'Oathkeeper’s Vow', cost: 1, type: 'POWER', text: 'Gain 2 Might for this fight.', phase: '☾ UMBRA · Gain 1 Radiance', art: 'assets/cards/guard.png', might: 2, umbraRadiance: 1 },
    starwardCounter: { id: 'starward-counter', name: 'Starward Counter', cost: 1, type: 'SKILL', text: 'Gain 4 Ward. The next foe to hit you takes 6 damage.', art: 'assets/cards/guard.png', ward: 4, counter: 6 },
    eclipseFeint: { id: 'eclipse-feint', name: 'Eclipse Feint', cost: 1, type: 'ATTACK', text: 'Deal 4 damage.', phase: '☀ 7 damage · ☾ +1 Radiance', art: 'assets/cards/sunbrand.png', damage: 4, solDamage: 7, umbraRadiance: 1 },
    crescentArc: { id: 'crescent-arc', name: 'Crescent Arc', cost: 2, type: 'ATTACK', text: 'Deal 3 damage to all enemies.', phase: '☀ 5 damage to all', art: 'assets/cards/sunbrand.png', damage: 3, solDamage: 5, allDamage: true },
    radiantLance: { id: 'radiant-lance', name: 'Radiant Lance', cost: 1, type: 'ATTACK', text: 'Deal 5 damage, plus 2 per Radiance.', art: 'assets/cards/sunbrand.png', damage: 5, radianceBonus: 2 },
    eclipseEngine: { id: 'eclipse-engine', name: 'Eclipse Engine', cost: 2, type: 'POWER', text: 'Whenever the cycle enters Umbra, gain 2 Radiance.', art: 'assets/cards/sunbrand.png', power: 'eclipse-engine', powerRadiance: 2 },
    cometCharge: { id: 'comet-charge', name: 'Comet Charge', cost: 3, type: 'ATTACK', text: 'Deal 22 damage.', phase: '☀ SOL · Deal 28 instead', art: 'assets/cards/strike.png', damage: 22, solDamage: 28 },
    nightWatch: { id: 'night-watch', name: 'Night Watch', cost: 1, type: 'SKILL', text: 'Gain 5 Ward.', phase: '☾ UMBRA · Gain 1 Radiance', art: 'assets/cards/guard.png', ward: 5, umbraRadiance: 1 },
    lanternLight: { id: 'lantern-light', name: 'Lantern Light', cost: 1, type: 'SKILL', text: 'Gain 6 Ward. Draw 1 card.', art: 'assets/cards/guard.png', ward: 6, draw: 1 },
  };
  const enemiesCatalog = [
    { id: 'crypt-goblin', name: 'Crypt Goblin', hp: 14, maxHp: 14, damage: 6, image: 'assets/enemies/crypt-goblin.png', intent: 'attack' },
    { id: 'bone-archer', name: 'Bone Archer', hp: 22, maxHp: 22, damage: 10, image: 'assets/enemies/bone-archer.png', intent: 'attack' },
    { id: 'moss-slime', name: 'Moss Slime', hp: 30, maxHp: 30, damage: 7, image: 'assets/enemies/moss-slime.png', intent: 'attack' },
  ];
  const rewardPool = ['twinEdge', 'vigilance', 'dawntide', 'starforged', 'shieldBash', 'searingCut', 'dawnbreaker', 'eclipseOath', 'haloShield', 'solarFlare', 'oathkeepersVow', 'cometCharge', 'nightWatch', 'lanternLight', 'starwardCounter', 'eclipseFeint', 'crescentArc', 'radiantLance', 'eclipseEngine'];
  const acts = {
    1: { title: 'THE SUNKEN HALLS', subtitle: 'Mossy crypts, torchlight, and the first whispers of the fallen star.', boss: 'The Lantern King', theme: 'SUNKEN HALLS' },
    2: { title: 'THE CRYSTAL DEEP', subtitle: 'Fungal forests and living crystal beneath the old kingdom.', boss: 'Mother of Shards', theme: 'CRYSTAL DEEP' },
    3: { title: 'THE HOLLOW CORE', subtitle: 'A dead starship-heart still hums in the dark.', boss: 'The Fallen Star', theme: 'HOLLOW CORE' },
  };
  const nodeDefs = {
    fight: { icon: '⚔', name: 'Skirmish', description: 'A patrol blocks the way. Win to claim Shards and a card choice.' },
    elite: { icon: '♜', name: 'Elite', description: 'A dangerous guardian holds a rare reward.' },
    event: { icon: '❓', name: 'Mystery', description: 'Something stirs in a forgotten side chamber.' },
    campfire: { icon: '🔥', name: 'Campfire', description: 'Rest and recover, or forge one card in your deck.' },
    merchant: { icon: '⌂', name: 'Merchant', description: 'Trade Shards for supplies and strange relics.' },
    vault: { icon: '◇', name: 'Vault', description: 'An old star-vault waits, unopened.' },
    boss: { icon: '♛', name: 'Act Boss', description: 'The ruler of this depth stands between you and the next act.' },
  };
  const relicPool = ['Cracked Sundial', 'Star Shard', 'Moss Heart', 'Void-Touched Lantern', 'Knight’s Signet'];
  const state = { seed: 'MOON-4821', rng: 1, act: 1, floor: 1, hp: 80, maxHp: 80, ward: 0, radiance: 0, reprisal: 0, weakTurns: 0, energy: 3, phase: 'SOL', turn: 1, deck: [], drawPile: [], discardPile: [], hand: [], enemies: [], powers: [], relics: [], shards: 0, selected: null, busy: false, speed: 1, musicEnabled: true, sfxEnabled: true, screen: 'home', reward: [], rewardChosen: false, currentNode: 'fight', sundialReady: false, mapOptions: [], mapOptionsFloor: 0 };
  let audioContext = null;
  let audioBus = null;
  let musicBus = null;
  let sfxBus = null;
  let musicTimer = null;
  let musicStep = 0;
  let droneOscillators = [];
  let noiseBuffer = null;
  const soundFiles = {
    card: ['assets/audio/card-flick.ogg'],
    swordSwing: ['assets/audio/sword-swing.ogg'],
    swordClash: ['assets/audio/sword-clash.ogg'],
    bowShot: ['assets/audio/bow-shot.ogg'],
    arrowHit: ['assets/audio/arrow-hit.ogg'],
    shieldBlock: ['assets/audio/shield-block.ogg'],
    armorHit: ['assets/audio/armor-hit.ogg'],
    bodyFall: ['assets/audio/body-fall.ogg', 'assets/audio/creature-fall.ogg'],
    creatureHurt: ['assets/audio/creature-hurt-1.ogg', 'assets/audio/creature-hurt-2.ogg'],
    heroGrunt: ['assets/audio/hero-grunt-1.ogg', 'assets/audio/hero-grunt-2.ogg', 'assets/audio/hero-grunt-3.ogg'],
    goblinScream: ['assets/audio/goblin-scream-1.ogg', 'assets/audio/goblin-scream-2.ogg'],
    goblinGrowl: ['assets/audio/monster-growl.ogg'],
    slimeSplat: ['assets/audio/slime-splat.ogg'],
    spell: ['assets/audio/spell.ogg'],
  };
  const soundPlayers = new Map();
  const overlappingSounds = new Set();
  const lastSoundVariant = new Map();
  let suppressCardClickUntil = 0;
  let pointerCardDrag = null;

  function hashSeed(seed) { let h = 2166136261; for (const char of seed) { h ^= char.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0 || 1; }
  function random() { state.rng = (state.rng * 1664525 + 1013904223) >>> 0; return state.rng / 4294967296; }
  function shuffle(list) { for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; } return list; }
  function cloneCard(id) { return { ...cardCatalog[id], instance: `${id}-${Math.random().toString(36).slice(2, 8)}` }; }
  function sleep(ms) { return new Promise((resolve) => setTimeout(resolve, ms / state.speed)); }

  function prepareSoundPlayers() {
    if (soundPlayers.size) return;
    Object.entries(soundFiles).forEach(([name, paths]) => {
      soundPlayers.set(name, paths.map((path) => {
        const player = new Audio(path);
        player.preload = 'auto';
        player.muted = !state.sfxEnabled;
        player.load();
        return player;
      }));
    });
  }

  function syncSoundMute() {
    soundPlayers.forEach((players) => players.forEach((player) => { player.muted = !state.sfxEnabled; }));
    overlappingSounds.forEach((player) => { player.muted = !state.sfxEnabled; });
  }

  function ensureAudio() {
    prepareSoundPlayers();
    syncSoundMute();
    if (audioContext) { if (audioContext.state !== 'running') audioContext.resume().catch((error) => console.warn('Hollowstar audio could not resume:', error)); if (sfxBus) sfxBus.gain.setTargetAtTime(state.sfxEnabled ? 0.82 : 0, audioContext.currentTime, 0.04); return true; }
    const AudioApi = window.AudioContext || window.webkitAudioContext;
    if (!AudioApi) { announce('This browser does not support game audio.'); return false; }
    audioContext = new AudioApi();
    if (audioContext.state !== 'running') audioContext.resume().catch((error) => console.warn('Hollowstar audio could not start:', error));
    const compressor = audioContext.createDynamicsCompressor(); compressor.threshold.value = -22; compressor.ratio.value = 3; compressor.connect(audioContext.destination);
    audioBus = audioContext.createGain(); audioBus.gain.value = 0.82; audioBus.connect(compressor);
    musicBus = audioContext.createGain(); musicBus.gain.value = 0; musicBus.connect(audioBus);
    sfxBus = audioContext.createGain(); sfxBus.gain.value = state.sfxEnabled ? 0.82 : 0; sfxBus.connect(audioBus);
    const delay = audioContext.createDelay(1.4); delay.delayTime.value = 0.42;
    const feedback = audioContext.createGain(); feedback.gain.value = 0.18;
    const wet = audioContext.createGain(); wet.gain.value = 0.2;
    delay.connect(feedback); feedback.connect(delay); delay.connect(wet); wet.connect(musicBus);
    musicBus.delayNode = delay;
    return true;
  }

  function playSample(name, volume = 0.82) {
    if (!state.sfxEnabled || !ensureAudio()) return;
    const players = soundPlayers.get(name);
    if (!players?.length) { console.warn('Hollowstar sound sample is missing:', name); return; }
    let index = Math.floor(Math.random() * players.length);
    if (players.length > 1 && index === lastSoundVariant.get(name)) index = (index + 1) % players.length;
    lastSoundVariant.set(name, index);
    let player = players[index];
    if (!player.paused && !player.ended) {
      player = player.cloneNode(); player.preload = 'auto'; player.muted = !state.sfxEnabled;
      overlappingSounds.add(player); player.addEventListener('ended', () => overlappingSounds.delete(player), { once: true });
    }
    player.volume = Math.max(0, Math.min(1, volume * (0.94 + Math.random() * 0.12)));
    try { player.currentTime = 0; } catch {}
    player.play().catch((error) => console.warn('Hollowstar sample could not play:', name, error));
  }

  function playSound(name) {
    if (!state.sfxEnabled) return;
    const samples = {
      card: 'card', sword: 'swordSwing', 'sword-clash': 'swordClash', arrow: 'bowShot',
      'arrow-hit': 'arrowHit', block: 'shieldBlock', 'armor-hit': 'armorHit',
      hit: 'creatureHurt', 'hero-grunt': 'heroGrunt', goblin: 'goblinScream',
      'goblin-growl': 'goblinGrowl', slime: 'slimeSplat', 'slime-attack': 'slimeSplat', spell: 'spell',
      phase: 'spell', death: 'bodyFall',
    };
    if (samples[name]) playSample(samples[name], name === 'card' ? 0.3 : name === 'hero-grunt' ? 0.62 : 0.82);
  }

  function enemyImpactSound(enemy) {
    if (enemy.image.includes('moss-slime')) return 'slime';
    if (enemy.image.includes('iron-warden')) return 'armor-hit';
    return 'hit';
  }

  function playNoise(duration, volume, cutoff, filterType = 'lowpass', destination = sfxBus, soundEffectsOnly = true) {
    if ((soundEffectsOnly && !state.sfxEnabled) || !ensureAudio()) return;
    const now = audioContext.currentTime;
    if (!noiseBuffer) { noiseBuffer = audioContext.createBuffer(1, audioContext.sampleRate * 2, audioContext.sampleRate); const data = noiseBuffer.getChannelData(0); for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1; }
    const source = audioContext.createBufferSource(); const filter = audioContext.createBiquadFilter(); const gain = audioContext.createGain();
    source.buffer = noiseBuffer; filter.type = filterType; filter.frequency.setValueAtTime(cutoff, now); filter.frequency.exponentialRampToValueAtTime(Math.max(90, cutoff * .24), now + duration);
    gain.gain.setValueAtTime(volume, now); gain.gain.exponentialRampToValueAtTime(.0001, now + duration); source.connect(filter); filter.connect(gain); gain.connect(destination || sfxBus); source.start(now); source.stop(now + duration);
  }


  function setDronePhase() {
    if (!audioContext || !state.musicEnabled || !droneOscillators.length) return;
    const notes = state.phase === 'SOL' ? [73.42, 110, 146.83] : [69.3, 103.83, 138.59];
    droneOscillators.forEach((oscillator, index) => oscillator.frequency.setTargetAtTime(notes[index], audioContext.currentTime, 1.2));
  }

  function musicPluck() {
    if (!audioContext || !state.musicEnabled) return;
    const solNotes = [293.66, 349.23, 440, 523.25, 440, 349.23, 329.63, 261.63];
    const umbraNotes = [277.18, 329.63, 415.3, 493.88, 415.3, 329.63, 311.13, 246.94];
    const note = (state.phase === 'SOL' ? solNotes : umbraNotes)[musicStep % 8];
    const now = audioContext.currentTime; const oscillator = audioContext.createOscillator(); const envelope = audioContext.createGain(); const filter = audioContext.createBiquadFilter();
    oscillator.type = 'sine'; oscillator.frequency.value = note; filter.type = 'lowpass'; filter.frequency.value = 1500;
    envelope.gain.setValueAtTime(0.0001, now); envelope.gain.exponentialRampToValueAtTime(0.045, now + 0.08); envelope.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
    oscillator.connect(filter); filter.connect(envelope); envelope.connect(musicBus); if (musicBus.delayNode) envelope.connect(musicBus.delayNode);
    oscillator.start(now); oscillator.stop(now + 2.25);
    if (musicStep % 4 === 0) { const drum = audioContext.createOscillator(); const thump = audioContext.createGain(); drum.type = 'sine'; drum.frequency.setValueAtTime(92, now); drum.frequency.exponentialRampToValueAtTime(38, now + .32); thump.gain.setValueAtTime(.0001, now); thump.gain.linearRampToValueAtTime(.15, now + .012); thump.gain.exponentialRampToValueAtTime(.0001, now + .34); drum.connect(thump); thump.connect(musicBus); drum.start(now); drum.stop(now + .36); }
    if (musicStep % 2 === 1) playNoise(0.1, 0.012, 5200, 'highpass', musicBus, false);
    musicStep++;
  }

  function startMusic() {
    if (!ensureAudio()) return;
    state.musicEnabled = true;
    const now = audioContext.currentTime;
    musicBus.gain.cancelScheduledValues(now); musicBus.gain.setTargetAtTime(0.24, now, 0.8);
    if (!droneOscillators.length) {
      const notes = [73.42, 110, 146.83];
      droneOscillators = notes.map((frequency, index) => { const oscillator = audioContext.createOscillator(); const gain = audioContext.createGain(); oscillator.type = index === 0 ? 'triangle' : 'sine'; oscillator.frequency.value = frequency; oscillator.detune.value = index === 1 ? -4 : index === 2 ? 5 : 0; gain.gain.value = index === 0 ? 0.06 : 0.025; oscillator.connect(gain); gain.connect(musicBus); oscillator.start(); return oscillator; });
    }
    setDronePhase(); musicPluck(); clearInterval(musicTimer); musicTimer = setInterval(musicPluck, 2600);
  }

  function playGameOverCue(result) {
    if (!state.musicEnabled || !ensureAudio()) return;
    clearInterval(musicTimer); musicTimer = null;
    const now = audioContext.currentTime;
    musicBus.gain.cancelScheduledValues(now); musicBus.gain.setTargetAtTime(0.035, now, 0.18);
    const notes = result === 'win' ? [261.63, 329.63, 392, 523.25, 659.25] : [233.08, 277.18, 349.23, 261.63, 196];
    notes.forEach((frequency, index) => {
      const start = now + index * (result === 'win' ? 0.23 : 0.3);
      const oscillator = audioContext.createOscillator(); const overtone = audioContext.createOscillator(); const envelope = audioContext.createGain(); const filter = audioContext.createBiquadFilter();
      oscillator.type = 'triangle'; oscillator.frequency.setValueAtTime(frequency, start); overtone.type = 'sine'; overtone.frequency.setValueAtTime(frequency * 2.01, start); filter.type = 'lowpass'; filter.frequency.value = 2200;
      envelope.gain.setValueAtTime(0.0001, start); envelope.gain.exponentialRampToValueAtTime(result === 'win' ? 0.085 : 0.07, start + 0.12); envelope.gain.exponentialRampToValueAtTime(0.0001, start + (result === 'win' ? 1.65 : 1.9));
      oscillator.connect(filter); overtone.connect(filter); filter.connect(envelope); envelope.connect(musicBus); oscillator.start(start); overtone.start(start); oscillator.stop(start + 2); overtone.stop(start + 2);
    });
    setTimeout(() => { if (state.musicEnabled && state.screen === 'reward') { musicBus.gain.setTargetAtTime(0.24, audioContext.currentTime, 0.6); musicPluck(); musicTimer = setInterval(musicPluck, 2600); } }, 2500);
    if (result === 'win') playSound('sword-clash'); else playSound('death');
  }

  function stopMusic() {
    state.musicEnabled = false; clearInterval(musicTimer); musicTimer = null;
    if (!audioContext || !musicBus) return;
    const now = audioContext.currentTime; musicBus.gain.cancelScheduledValues(now); musicBus.gain.setTargetAtTime(0.0001, now, 0.35);
    droneOscillators.forEach((oscillator) => { try { oscillator.stop(now + 1.2); } catch {} }); droneOscillators = [];
  }
  function announce(message, toast = false) { $('#combat-message').textContent = message; $('#toast-region').textContent = message; if (toast) { const el = $('#battle-toast'); el.textContent = message; el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); } }
  function showScreen(name) { state.screen = name; ['home', 'combat', 'map', 'node', 'reward'].forEach((key) => $(`#screen-${key}`).classList.toggle('hidden', key !== name)); $('#quit-button').classList.toggle('hidden', name === 'home'); }

  function startRun(seedValue) {
    const freshSeed = `STAR-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    state.seed = (seedValue || freshSeed).trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 16) || freshSeed;
    ensureAudio(); if (state.musicEnabled) startMusic(); $('#music-button').textContent = state.musicEnabled ? 'MUSIC ON' : 'MUSIC OFF'; $('#sfx-button').textContent = state.sfxEnabled ? 'SFX ON' : 'SFX OFF';
    state.rng = hashSeed(state.seed); state.act = 1; state.floor = 1; state.hp = state.maxHp = 80; state.ward = 0; state.radiance = 0; state.weakTurns = 0; state.turn = 1; state.phase = 'SOL'; state.powers = []; state.relics = []; state.shards = 0; state.rewardChosen = false; state.selected = null; state.busy = false; state.mapOptions = []; state.mapOptionsFloor = 0;
    const starterVariants = shuffle(['oathkeepersVow', 'starwardCounter', 'eclipseFeint', 'vigilance', 'dawntide', 'crescentArc', 'radiantLance', 'nightWatch']).slice(0, 3);
    state.deck = [...Array(3)].map(() => cloneCard('strike')).concat([...Array(3)].map(() => cloneCard('guard')), [cloneCard('sunbrand'), ...starterVariants.map(cloneCard)]);
    $('#seed-label').textContent = `SEED ${state.seed}`; renderMap(); showScreen('map'); saveRun();
  }

  function saveRun() {
    const save = { seed: state.seed, rng: state.rng, act: state.act, floor: state.floor, hp: state.hp, maxHp: state.maxHp, deck: state.deck, relics: state.relics, shards: state.shards, mapOptions: state.mapOptions, mapOptionsFloor: state.mapOptionsFloor };
    try { localStorage.setItem('hollowstar-run', JSON.stringify(save)); $('#resume-run').classList.remove('hidden'); } catch { /* The run remains playable if browser storage is unavailable. */ }
  }
  function resumeRun() {
    try {
      const save = JSON.parse(localStorage.getItem('hollowstar-run') || 'null'); if (!save || !Array.isArray(save.deck)) return;
      Object.assign(state, save); ensureAudio(); if (state.musicEnabled) startMusic(); $('#music-button').textContent = state.musicEnabled ? 'MUSIC ON' : 'MUSIC OFF'; $('#sfx-button').textContent = state.sfxEnabled ? 'SFX ON' : 'SFX OFF'; state.selected = null; state.busy = false; $('#seed-input').value = state.seed; $('#seed-label').textContent = `SEED ${state.seed}`; renderMap(); showScreen('map');
    } catch { localStorage.removeItem('hollowstar-run'); }
  }

  function beginEncounter() {
    state.drawPile = shuffle(state.deck.map((card) => ({ ...card }))); state.discardPile = []; state.hand = []; state.phase = 'SOL'; state.turn = 1; state.ward = 0; state.radiance = state.relics.includes('Star Shard') ? 1 : 0; state.reprisal = 0; state.weakTurns = 0; state.might = 0; state.powers = []; state.energy = 3; state.sundialReady = true; drawCards(5);
  }

  function drawCards(amount) { for (let i = 0; i < amount; i++) { if (!state.drawPile.length && state.discardPile.length) { state.drawPile = shuffle(state.discardPile.splice(0)); } if (!state.drawPile.length || state.hand.length >= 10) break; state.hand.push(state.drawPile.pop()); } }
  function showTutorial(text) { const pop = $('#tutorial-pop'); pop.textContent = text; pop.classList.remove('hidden'); setTimeout(() => pop.classList.add('hidden'), 6500); localStorage.setItem('hollowstar-tutorial-seen', '1'); }

  function floorOptions() {
    if (state.floor === 1) return ['fight'];
    if (state.floor === 2) return shuffle(['fight', 'event', 'campfire']);
    if (state.floor === 3) return shuffle(['fight', 'event', 'vault']);
    if (state.floor === 4) return shuffle(['elite', 'merchant', 'campfire']);
    if (state.floor === 5) return shuffle(['fight', 'vault', 'event']);
    return ['boss'];
  }

  function renderRunHeader() {
    const act = acts[state.act]; if (!act) return;
    const numeral = ['I', 'II', 'III'][state.act - 1] || String(state.act);
    $('#act-label').innerHTML = `ACT ${numeral} <b>·</b> ${act.title}`;
    $('#floor-label').textContent = state.floor === 6 ? 'ACT BOSS' : `FLOOR ${state.floor} / 5`;
  }

  function renderMap() {
    renderRunHeader();
    const act = acts[state.act]; $('#map-act-title').textContent = act.title; $('#map-act-subtitle').textContent = act.subtitle;
    $('#map-hp').textContent = `${state.hp} / ${state.maxHp}`; $('#map-shards').textContent = `${state.shards} SHARDS`; $('#map-relics').textContent = `${state.relics.length} RELICS`;
    $('#map-floor-label').textContent = state.floor === 6 ? 'ACT BOSS' : `FLOOR ${state.floor} OF 5`;
    if (state.mapOptionsFloor !== state.floor) { state.mapOptions = floorOptions(); state.mapOptionsFloor = state.floor; }
    $('#route-progress').innerHTML = [...Array(6)].map((_, i) => { const floor = i + 1; const icon = floor === 6 ? '♛' : floor === 4 ? '♜' : floor === 3 ? '❓' : '⚔'; const klass = floor < state.floor ? 'done' : floor === state.floor ? 'current' : ''; return `<div class="route-step ${klass} ${floor === 6 ? 'boss' : ''}"><span class="route-dot">${floor < state.floor ? '✓' : icon}</span><span>${floor === 6 ? 'BOSS' : `FLOOR ${floor}`}</span></div>`; }).join('');
    $('#map-node-options').innerHTML = state.mapOptions.map((type) => { const node = nodeDefs[type]; const copy = type === 'boss' ? `${act.boss} waits at the end of this act.` : node.description; return `<button class="map-node" data-node="${type}"><span class="map-node-icon">${node.icon}</span><strong>${type === 'boss' ? act.boss : node.name}</strong><small>${copy}</small></button>`; }).join('');
    $$('#map-node-options [data-node]').forEach((button) => button.addEventListener('click', () => chooseNode(button.dataset.node)));
  }

  function chooseNode(type) {
    state.currentNode = type;
    if (type === 'fight' || type === 'elite' || type === 'boss') { launchEncounter(type); return; }
    openNode(type);
  }

  function makeEnemy(id, name, hp, damage, image, extra = {}) { return { id, name, hp, maxHp: hp, damage, image, pose: 'idle', poseUntil: 0, dyingUntil: 0, intent: 'attack', exposed: 0, weak: 0, buff: 0, ...extra }; }
  function fallbackEncounterRoster() {
    return [
      makeEnemy('crypt-goblin', 'Crypt Goblin', 14, 6, 'assets/enemies/crypt-goblin.png'),
      makeEnemy('bone-archer', 'Bone Archer', 22, 10, 'assets/enemies/bone-archer.png'),
    ];
  }
  function encounterRoster(type) {
    if (type === 'boss') {
      if (state.act === 1) return [makeEnemy('lantern-king', 'The Lantern King', 105, 12, 'assets/enemies/starcult-acolyte.png', { boss: true })];
      if (state.act === 2) return [makeEnemy('mother-of-shards', 'Mother of Shards', 120, 11, 'assets/enemies/moss-slime.png', { boss: true })];
      return [makeEnemy('fallen-star', 'The Fallen Star', 135, 13, 'assets/enemies/iron-warden.png', { boss: true })];
    }
    if (type === 'elite') return [makeEnemy('iron-warden', 'Iron Warden', 75, 25, 'assets/enemies/iron-warden.png', { elite: true })];
    const catalogs = {
      1: [
        { id: 'crypt-goblin', name: 'Crypt Goblin', hp: 14, damage: 6, image: 'assets/enemies/crypt-goblin.png' },
        { id: 'bone-archer', name: 'Bone Archer', hp: 22, damage: 10, image: 'assets/enemies/bone-archer.png' },
        { id: 'moss-slime', name: 'Moss Slime', hp: 30, damage: 7, image: 'assets/enemies/moss-slime.png' },
        { id: 'starcult-acolyte', name: 'Starcult Acolyte', hp: 28, damage: 7, image: 'assets/enemies/starcult-acolyte.png' },
      ],
      2: [
        { id: 'crystal-slime', name: 'Shard Ooze', hp: 35, damage: 8, image: 'assets/enemies/moss-slime.png' },
        { id: 'crystal-archer', name: 'Prism Stalker', hp: 27, damage: 11, image: 'assets/enemies/bone-archer.png' },
        { id: 'crystal-goblin', name: 'Cave Scavenger', hp: 23, damage: 8, image: 'assets/enemies/crypt-goblin.png' },
        { id: 'crystal-cultist', name: 'Shard Acolyte', hp: 33, damage: 8, image: 'assets/enemies/starcult-acolyte.png' },
      ],
      3: [
        { id: 'core-warden', name: 'Core Warden', hp: 47, damage: 12, image: 'assets/enemies/iron-warden.png' },
        { id: 'void-archer', name: 'Void Archer', hp: 36, damage: 12, image: 'assets/enemies/bone-archer.png' },
        { id: 'hollow-cultist', name: 'Hollow Cultist', hp: 35, damage: 9, image: 'assets/enemies/starcult-acolyte.png' },
        { id: 'starved-ooze', name: 'Starved Ooze', hp: 42, damage: 9, image: 'assets/enemies/moss-slime.png' },
      ],
    };
    const candidates = shuffle((catalogs[state.act] || catalogs[3]).slice());
    const count = state.act === 1 && state.floor === 1 ? 3 : 2;
    return candidates.slice(0, count).map((enemy) => {
      const variance = () => .92 + random() * .16;
      const hp = Math.max(1, Math.round(enemy.hp * variance()));
      const damage = Math.max(1, Math.round(enemy.damage * variance()));
      return makeEnemy(enemy.id, enemy.name, hp, damage, enemy.image);
    });
  }

  function launchEncounter(type) {
    state.busy = false; state.selected = null; pointerCardDrag = null;
    state.enemies = []; state.hand = []; state.drawPile = []; state.discardPile = [];
    $('#enemy-lane').replaceChildren();
    if (!Array.isArray(state.deck) || state.deck.length === 0) {
      state.deck = [...Array(3)].map(() => cloneCard('strike')).concat([...Array(3)].map(() => cloneCard('guard')), [cloneCard('sunbrand')]);
    }
    const roster = encounterRoster(type);
    state.enemies = Array.isArray(roster) ? roster.filter((enemy) => enemy && enemy.hp > 0) : [];
    if (!state.enemies.length) { console.error('Encounter roster was empty; loading a mixed fallback patrol.', { type, act: state.act, floor: state.floor }); state.enemies = fallbackEncounterRoster(); }
    beginEncounter();
    if (!state.hand.length) { drawCards(Math.min(5, state.deck.length)); }
    $('#turn-label').textContent = 'TURN 1'; showScreen('combat'); render(); announce('Choose a card. Your enemies are watching.');
    seedBattleAmbience();
    if (!localStorage.getItem('hollowstar-tutorial-seen')) showTutorial('Click an attack, then choose an enemy, or drag it onto a target. Drop skills on Kaelen. Press E to end your turn.');
  }

  function openNode(type) {
    const node = nodeDefs[type]; $('#node-symbol').textContent = node.icon; $('#node-kicker').textContent = `${acts[state.act].theme} · FLOOR ${state.floor}`; $('#node-title').textContent = node.name.toUpperCase(); $('#node-description').textContent = node.description;
    let choices = [];
    if (type === 'event') choices = [
      { title: 'Touch the fallen star', detail: 'Gain 1 Radiance at the start of every fight.', action: () => gainRelic('Star Shard') },
      { title: 'Search the old reliquary', detail: 'Find 30 Shards, but lose 6 HP to the warding curse.', action: () => { state.shards += 30; state.hp = Math.max(1, state.hp - 6); } },
    ];
    if (type === 'campfire') choices = [
      { title: 'Rest by the flame', detail: `Restore ${Math.ceil(state.maxHp * .3)} HP.`, action: () => { state.hp = Math.min(state.maxHp, state.hp + Math.ceil(state.maxHp * .3)); } },
      { title: 'Forge a card', detail: 'Upgrade one card in your deck.', action: () => { openForge(); return 'select'; } },
    ];
    if (type === 'merchant') choices = [
      { title: 'Buy a card · Twin Edge', detail: 'Add Twin Edge to your deck.', cost: 35, action: () => state.deck.push(cloneCard('twinEdge')) },
      { title: 'Buy a relic', detail: 'Choose a random relic.', cost: 65, action: () => gainRelic(relicPool[Math.floor(random() * relicPool.length)]) },
      { title: 'Remove a card', detail: 'Permanently remove a Strike or Guard.', cost: 50, action: () => { openRemoveCard(); return 'select'; } },
    ];
    if (type === 'vault') choices = [{ title: 'Open the star-vault', detail: 'Claim a relic and 25 Shards.', action: () => { gainRelic(relicPool[Math.floor(random() * relicPool.length)]); state.shards += 25; } }];
    drawNodeChoices(choices);
    $('#node-leave').onclick = () => { advanceFloor(); };
    $('#node-leave').textContent = type === 'event' ? 'LEAVE WITHOUT A CHOICE' : 'LEAVE';
    showScreen('node');
  }

  function drawNodeChoices(choices) {
    $('#node-options').innerHTML = choices.map((choice, i) => `<button class="node-choice" data-choice="${i}" ${choice.cost && state.shards < choice.cost ? 'disabled' : ''}><span><strong>${choice.title}</strong><small>${choice.detail}</small></span>${choice.cost ? `<b>${choice.cost} ◈</b>` : '<b>→</b>'}</button>`).join('');
    $$('#node-options [data-choice]').forEach((button, i) => button.addEventListener('click', () => {
      const choice = choices[i]; if (choice.cost && state.shards < choice.cost) return;
      if (choice.cost) state.shards -= choice.cost;
      const result = choice.action(); if (result === 'select') return;
      advanceFloor();
    }));
  }

  function gainRelic(name) { if (!state.relics.includes(name)) state.relics.push(name); announce(`${name} joins your relics.`, true); }
  function openForge() {
    const candidates = state.deck.filter((card) => ['strike', 'guard', 'sunbrand'].includes(card.id) && !card.upgraded);
    if (!candidates.length) { $('#node-description').textContent = 'Every card you can forge is already at its finest. Choose Rest instead.'; return; }
    $('#node-title').textContent = 'CHOOSE A CARD TO FORGE'; $('#node-description').textContent = 'The forge adds strength to the selected card for the rest of this run.';
    $('#node-options').innerHTML = candidates.slice(0, 6).map((card, i) => `<button class="node-choice" data-forge="${i}"><span><strong>${card.name}</strong><small>${card.text}</small></span><b>FORGE</b></button>`).join('');
    $$('#node-options [data-forge]').forEach((button, i) => button.addEventListener('click', () => { upgradeCard(candidates[i]); advanceFloor(); }));
  }
  function upgradeCard(card) {
    card.upgraded = true;
    if (card.damage) card.damage += 3;
    if (card.solDamage) card.solDamage += 3;
    if (card.ward) card.ward += 3;
    if (card.exposed) card.exposed += 1;
    if (card.counter) card.counter += 2;
    if (card.radianceBonus) card.radianceBonus += 1;
    if (card.powerRadiance) card.powerRadiance += 1;
    if (card.might) card.might += 1;
    card.name += '+';
    if (card.id === 'starward-counter') card.text = `Gain ${card.ward} Ward. The next foe to hit you takes ${card.counter} damage.`;
    else if (card.id === 'eclipse-feint') { card.text = `Deal ${card.damage} damage.`; card.phase = `☀ ${card.solDamage} damage · ☾ +${card.umbraRadiance} Radiance`; }
    else if (card.id === 'crescent-arc') { card.text = `Deal ${card.damage} damage to all enemies.`; card.phase = `☀ ${card.solDamage} damage to all`; }
    else if (card.id === 'radiant-lance') card.text = `Deal ${card.damage} damage, plus ${card.radianceBonus} per Radiance.`;
    else if (card.id === 'eclipse-engine') card.text = `Whenever the cycle enters Umbra, gain ${card.powerRadiance} Radiance.`;
    else if (card.id === 'oathkeepers-vow') card.text = `Gain ${card.might} Might for this fight.`;
    else if (card.damage) {
      card.text = `Deal ${card.damage} damage${card.allDamage ? ' to all enemies' : card.hits ? ` ${card.hits} times` : ''}${card.exposed ? `. Apply ${card.exposed} Exposed.` : '.'}`;
      if (card.solDamage) card.phase = `☀ SOL · Deal ${card.solDamage}${card.allDamage ? ' to all' : ''}`;
    } else if (card.ward) card.text = `${card.hold ? 'Hold. ' : ''}Gain ${card.ward} Ward${card.draw ? `. Draw ${card.draw} card${card.draw === 1 ? '' : 's'}` : ''}.`;
  }
  function openRemoveCard() {
    const candidates = state.deck.filter((card) => ['strike', 'guard'].includes(card.id));
    if (!candidates.length) { $('#node-description').textContent = 'There are no basic cards left to remove.'; return; }
    $('#node-title').textContent = 'REMOVE A CARD'; $('#node-description').textContent = 'Choose one basic card to remove from your deck.';
    $('#node-options').innerHTML = candidates.slice(0, 8).map((card, i) => `<button class="node-choice" data-remove="${i}"><span><strong>${card.name}</strong><small>${card.text}</small></span><b>REMOVE</b></button>`).join('');
    $$('#node-options [data-remove]').forEach((button, i) => button.addEventListener('click', () => { const index = state.deck.indexOf(candidates[i]); if (index >= 0) state.deck.splice(index, 1); advanceFloor(); }));
  }

  function clearEncounterState() {
    state.enemies = []; state.hand = []; state.drawPile = []; state.discardPile = []; state.powers = [];
    state.ward = 0; state.reprisal = 0; state.selected = null; state.busy = false; pointerCardDrag = null;
  }

  function advanceFloor() {
    if (state.currentNode === 'boss') {
      if (state.act === 3) { localStorage.removeItem('hollowstar-run'); showFinalVictory(); return; }
      clearEncounterState(); state.currentNode = null; state.act++; state.floor = 1; state.hp = Math.min(state.maxHp, state.hp + 30); state.shards += 25; state.mapOptionsFloor = 0; renderMap(); showScreen('map'); saveRun(); return;
    }
    clearEncounterState(); state.currentNode = null; state.floor++; state.mapOptionsFloor = 0; renderMap(); showScreen('map'); saveRun();
  }

  function showFinalVictory() {
    playGameOverCue('win');
    $('#resume-run').classList.add('hidden'); $('#reward-title').textContent = 'THE STAR FALLS SILENT'; $('#reward-description').textContent = 'Kaelen has reached the heart of the Hollowstar and ended its long dream.'; $('#reward-options').innerHTML = ''; $('#reward-skipped-note').textContent = `Seed ${state.seed} · ${state.deck.length} cards · ${state.relics.length} relics · ${state.hp} HP`; $('#skip-reward').classList.add('hidden'); $('#continue-run').classList.add('hidden'); $('#new-run').classList.remove('hidden'); showScreen('reward');
  }

  function cardMarkup(card, index, reward = false) {
    const activePhaseText = card.phase ? (card.phase.includes('☀') && state.phase === 'SOL' || card.phase.includes('☾') && state.phase === 'UMBRA') : false;
    const typeClass = `type-${card.type.toLowerCase()}`;
    const cost = reward ? card.cost : effectiveCost(card);
    return `<article class="card ${typeClass} ${state.selected === index && !reward ? 'selected' : ''} ${!reward && cost > state.energy ? 'disabled' : ''} ${reward ? 'reward-card' : ''}" ${reward ? `data-reward="${index}"` : `data-card="${index}" draggable="false"`} tabindex="0" aria-label="${card.name}, cost ${cost}. ${card.text}">
      <div class="card-art" style="background-image:url('${card.art || 'assets/cards/strike.png'}')"></div><div class="card-shade"></div><span class="card-cost">${cost}</span><span class="card-type">${card.type}</span>
      <div class="card-copy"><div class="card-title">${card.name}</div><div class="card-rule"></div><div class="card-description">${card.text}</div>${card.phase ? `<div class="card-phase ${card.phase.startsWith('☾') || card.phase.includes('☾') && state.phase === 'UMBRA' ? 'umbra' : ''}" style="opacity:${activePhaseText ? 1 : .75}">${card.phase}</div>` : ''}</div></article>`;
  }
  function effectiveCost(card) { return state.relics.includes('Cracked Sundial') && state.phase === 'SOL' && state.sundialReady ? 0 : card.cost; }

  function render() {
    const hasLivingEnemy = Array.isArray(state.enemies) && state.enemies.some((enemy) => enemy && enemy.hp > 0);
    const finalBlowInProgress = state.busy && Array.isArray(state.enemies) && state.enemies.some((enemy) => enemy && enemy.hp <= 0);
    if (state.screen === 'combat' && (!Array.isArray(state.enemies) || state.enemies.length === 0 || (!hasLivingEnemy && !finalBlowInProgress))) {
      console.error('Combat had no living enemies; restoring a mixed fallback patrol.', { act: state.act, floor: state.floor, node: state.currentNode });
      state.enemies = fallbackEncounterRoster(); state.busy = false; state.selected = null;
    }
    renderRunHeader();
    $('#player-health-fill').style.width = `${Math.max(0, state.hp / state.maxHp * 100)}%`; $('#player-health-text').textContent = `${state.hp} / ${state.maxHp}`;
    $('#player-ward').classList.toggle('hidden', state.ward <= 0); $('#player-ward').textContent = `◈ ${state.ward}`; $('#radiance-count').textContent = state.radiance;
    $('#energy-count').textContent = `${state.energy} / 3`; $('#energy-orbs').innerHTML = [...Array(3)].map((_, i) => `<i class="${i >= state.energy ? 'empty' : ''}"></i>`).join('');
    $('#draw-count').textContent = state.drawPile.length; $('#discard-count').textContent = state.discardPile.length; $('#turn-label').textContent = `TURN ${state.turn}`;
    $('#counter-status').classList.toggle('hidden', state.reprisal <= 0); $('#counter-status').textContent = `RIPOSTE · ${state.reprisal}`;
    $('#phase-name').textContent = state.phase; $('#phase-dial').setAttribute('aria-label', `Current cycle: ${state.phase === 'SOL' ? 'Sol' : 'Umbra'}`); $('#phase-dial').classList.toggle('umbra', state.phase === 'UMBRA'); $('#battle-stage').classList.toggle('umbra', state.phase === 'UMBRA');
    $('#hand').innerHTML = state.hand.map((card, i) => cardMarkup(card, i)).join('');
    $('#hand').classList.toggle('has-selection', state.selected !== null); $('#hand').classList.toggle('crowded', state.hand.length > 6);
    const handGap = state.hand.length > 6 ? 6 : 10; const availableHandWidth = $('#hand').clientWidth - 32 - handGap * Math.max(0, state.hand.length - 1);
    $('#hand').style.setProperty('--hand-card-gap', `${handGap}px`); $('#hand').style.setProperty('--hand-card-width', `${Math.max(84, Math.min(206, availableHandWidth / Math.max(1, state.hand.length)))}px`);
    $('#selection-hint').classList.toggle('hidden', state.selected === null); if (state.selected !== null) $('#combat-message').textContent = 'Choose an enemy to strike.';
    const visibleEnemies = state.enemies.filter((enemy) => enemy.hp > 0 || enemy.dyingUntil > Date.now());
    $('#enemy-lane').innerHTML = visibleEnemies.map((enemy) => {
      const intent = getIntent(enemy); const intentText = intent.type === 'attack' ? `⚔ ${intent.amount}` : intent.type === 'weak' ? '☠ WEAK' : `🛡 ${intent.amount}`;
      const pose = enemy.hp <= 0 ? 'defeat' : enemy.poseUntil > Date.now() ? enemy.pose : 'idle';
      return `<div class="enemy-card ${state.selected !== null && enemy.hp > 0 ? 'targetable' : ''} ${enemy.hp <= 0 ? 'dead' : ''}" data-enemy="${enemy.id}" tabindex="0" role="button" aria-label="${enemy.hp > 0 ? `Target ${enemy.name}, ${enemy.hp} health. Intent: ${intentText}` : `${enemy.name} defeated`}">
        <div class="enemy-visual"><img class="enemy-sprite" src="${poseAsset(enemy.image, pose)}" data-idle="${enemy.image}" data-attack="${poseAsset(enemy.image, 'attack')}" data-hit="${poseAsset(enemy.image, 'hit')}" data-defeat="${poseAsset(enemy.image, 'defeat')}" alt="" /><div class="enemy-top"><span class="intent">${intentText}</span><span class="intent-label">${intent.type === 'attack' ? 'INTENDS TO STRIKE' : intent.type === 'weak' ? 'INTENDS TO WEAKEN' : 'INTENDS TO GUARD'}</span></div></div>
        <span class="enemy-name">${enemy.name}${enemy.exposed ? ` · EXPOSED ${enemy.exposed}` : ''}</span><span class="enemy-hp-text">${Math.max(0, enemy.hp)} / ${enemy.maxHp} HP</span><span class="enemy-health"><i style="width:${Math.max(0, enemy.hp / enemy.maxHp * 100)}%"></i></span></div>`;
    }).join('');
    visibleEnemies.filter((enemy) => enemy.hp <= 0 && !enemy.deathFxSpawned).forEach((enemy) => { const element = $(`[data-enemy="${enemy.id}"]`); if (element) { spawnDeathBurst(element); enemy.deathFxSpawned = true; } });
    $$('#hand [data-card]').forEach((el) => { el.addEventListener('click', () => { if (Date.now() < suppressCardClickUntil) return; selectCard(Number(el.dataset.card)); }); el.addEventListener('pointerdown', (event) => { if (event.button !== 0 || state.busy) return; const index = Number(el.dataset.card); const card = state.hand[index]; if (!card || effectiveCost(card) > state.energy) return; pointerCardDrag = { index, pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, source: el, active: false }; }); el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectCard(Number(el.dataset.card)); } }); });
    $$('#enemy-lane [data-enemy]').forEach((el) => { el.addEventListener('click', () => selectEnemy(el.dataset.enemy)); el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectEnemy(el.dataset.enemy); } }); });
  }

  document.addEventListener('selectstart', (event) => { if (pointerCardDrag?.active) event.preventDefault(); });
  document.addEventListener('dragstart', (event) => { if (event.target.closest('#screen-combat')) event.preventDefault(); });

  document.addEventListener('pointermove', (event) => {
    const drag = pointerCardDrag; if (!drag || drag.pointerId !== event.pointerId || state.busy) return;
    if (!drag.active && Math.hypot(event.clientX - drag.startX, event.clientY - drag.startY) < 8) return;
    if (!drag.active) { drag.active = true; $('#battle-stage').classList.add('card-dragging'); drag.source.classList.add('dragging'); window.getSelection()?.removeAllRanges(); }
    event.preventDefault(); drag.source.style.translate = `${event.clientX - drag.startX}px ${event.clientY - drag.startY}px`; $$('.drag-hover').forEach((node) => node.classList.remove('drag-hover'));
    const underPointer = document.elementFromPoint(event.clientX, event.clientY); const enemy = underPointer?.closest('#enemy-lane [data-enemy]'); const self = underPointer?.closest('#player-stage'); const card = state.hand[drag.index];
    if (enemy && card?.type === 'ATTACK' && state.enemies.some((item) => item.id === enemy.dataset.enemy && item.hp > 0)) enemy.classList.add('drag-hover'); else if (self && card?.type !== 'ATTACK') self.classList.add('drag-hover');
  });
  document.addEventListener('pointerup', (event) => {
    const drag = pointerCardDrag; if (!drag || drag.pointerId !== event.pointerId) return; pointerCardDrag = null;
    if (!drag.active) return;
    suppressCardClickUntil = Date.now() + 300; const underPointer = document.elementFromPoint(event.clientX, event.clientY); const enemyElement = underPointer?.closest('#enemy-lane [data-enemy]'); const selfElement = underPointer?.closest('#player-stage'); const card = state.hand[drag.index];
    $$('.drag-hover').forEach((node) => node.classList.remove('drag-hover')); $('#battle-stage').classList.remove('card-dragging'); $$('.dragging').forEach((node) => { node.classList.remove('dragging'); node.style.translate = ''; });
    if (!state.busy && card?.type === 'ATTACK' && enemyElement) { const target = state.enemies.find((item) => item.id === enemyElement.dataset.enemy && item.hp > 0); if (target) { state.selected = null; playCard(drag.index, target); } }
    else if (!state.busy && card && card.type !== 'ATTACK' && selfElement && effectiveCost(card) <= state.energy) { state.selected = null; playCard(drag.index, null); }
  });
  document.addEventListener('pointercancel', () => { pointerCardDrag?.source?.style.removeProperty('translate'); pointerCardDrag = null; $('#battle-stage').classList.remove('card-dragging'); $$('.dragging,.drag-hover').forEach((node) => { node.classList.remove('dragging', 'drag-hover'); node.style.removeProperty('translate'); }); });

  window.addEventListener('resize', () => { if (state.screen === 'combat') render(); });

  function getIntent(enemy) {
    if (enemy.boss && enemy.hp <= enemy.maxHp / 2 && state.turn % 2 === 0) return { type: 'attack', amount: enemy.damage + 7 };
    if (enemy.boss && enemy.id === 'mother-of-shards' && state.turn % 3 === 0) return { type: 'block', amount: 12 };
    if (enemy.id === 'bone-archer' && state.phase === 'UMBRA') return { type: 'weak', amount: 1 };
    if (enemy.id === 'iron-warden' && state.turn % 2 === 0) return { type: 'block', amount: 8 };
    return { type: 'attack', amount: enemy.damage + enemy.buff };
  }
  function poseAsset(image, pose) { return pose === 'idle' ? image : image.replace(/\.png$/i, `-${pose}.png`); }
  function setSpritePose(sprite, pose, duration = 0) {
    if (!sprite) return;
    const source = sprite.dataset[pose] || sprite.dataset.idle;
    if (!source) return;
    const token = (Number(sprite.dataset.poseToken) || 0) + 1; sprite.dataset.poseToken = token; sprite.dataset.currentPose = pose; sprite.src = source;
    if (duration > 0 && pose !== 'defeat') setTimeout(() => { if (Number(sprite.dataset.poseToken) === token) setSpritePose(sprite, 'idle'); }, duration);
  }
  function setEnemyPose(enemy, pose, duration = 0) {
    enemy.pose = pose; enemy.poseUntil = duration > 0 ? Date.now() + duration : 0;
    const sprite = $(`[data-enemy="${enemy.id}"] .enemy-sprite`); if (sprite) setSpritePose(sprite, pose, duration);
    if (duration > 0) setTimeout(() => { if (enemy.pose === pose && enemy.poseUntil <= Date.now()) { enemy.pose = 'idle'; enemy.poseUntil = 0; const current = $(`[data-enemy="${enemy.id}"] .enemy-sprite`); if (current) setSpritePose(current, 'idle'); } }, duration + 20);
  }
  function selectCard(index) {
    if (state.busy || state.screen !== 'combat') return;
    const card = state.hand[index]; if (!card) return;
    if (effectiveCost(card) > state.energy) { announce('Not enough energy.'); return; }
    if (card.type === 'ATTACK') { state.selected = state.selected === index ? null : index; announce(state.selected === null ? 'Card selection cleared.' : 'Choose an enemy, or drag the selected card onto one.'); render(); return; }
    playCard(index, null);
  }
  function selectEnemy(enemyId) {
    if (state.busy || state.selected === null) { if (state.selected === null) announce('Choose an attack card first.'); return; }
    const target = state.enemies.find((enemy) => enemy.id === enemyId && enemy.hp > 0); if (!target) return;
    const card = state.hand[state.selected]; if (!card || card.type !== 'ATTACK') return;
    const index = state.selected; state.selected = null; playCard(index, target);
  }

  async function playCard(index, target) {
    if (state.busy) return;
    const card = state.hand[index]; if (!card || effectiveCost(card) > state.energy) return;
    const cardElement = $(`[data-card="${index}"]`); const targetElement = target ? $(`[data-enemy="${target.id}"]`) : $('#player-sprite');
    const cardFlight = animateCardFlight(cardElement, targetElement, card);
    const cost = effectiveCost(card); state.busy = true; state.energy -= cost; if (cost < card.cost) state.sundialReady = false; state.hand.splice(index, 1); if (!card.fade && card.type !== 'POWER') state.discardPile.push(card); render();
    playSound('card');
    const player = $('#player-sprite');
    if (card.type === 'ATTACK') {
      await cardFlight;
      const hits = card.id === 'twin-edge' ? (state.phase === 'SOL' ? 3 : 2) : card.hits || 1;
      let baseDamage = card.damage || 0;
      if (card.damageByWard) baseDamage = state.ward;
      if (card.radianceBonus) baseDamage += state.radiance * card.radianceBonus;
      if (card.spendRadiance) { baseDamage = state.radiance * 5; state.radiance = 0; }
      if (state.phase === 'SOL' && card.solDamage) baseDamage = card.solDamage;
      const targets = card.allDamage ? state.enemies.filter((enemy) => enemy.hp > 0) : [target];
      for (const victim of targets) for (let hit = 0; hit < hits; hit++) { if (victim.hp <= 0) break; await performMelee(player, $(`[data-enemy="${victim.id}"]`)); const bonus = baseDamage + state.might; dealDamage(victim, state.weakTurns ? Math.floor(bonus * .75) : bonus); }
      if (card.exposed && target.hp > 0) target.exposed = Math.max(target.exposed, card.exposed);
      const radiant = state.phase === 'SOL' ? card.solRadiance || 0 : 0; const moonRadiant = state.phase === 'UMBRA' ? card.umbraRadiance || 0 : 0;
      if (radiant || moonRadiant) { const gain = (radiant + moonRadiant) * (state.phase === 'SOL' ? 2 : 1); state.radiance += gain; announce(`The reactor flares: +${gain} Radiance.`, true); }
      if (card.power) state.powers.push(card.power === 'eclipse-engine' ? { id: card.power, radiance: card.powerRadiance || 2 } : card.power);
      if (card.might) state.might += card.might;
    } else {
      player.classList.remove('cast'); void player.offsetWidth; player.classList.add('cast');
      await cardFlight;
      playSound('spell'); spawnMagicBurst(player);
      if (card.ward) state.ward += state.phase === 'SOL' && card.solWard ? card.solWard : card.ward;
      if (card.counter) { state.reprisal = Math.max(state.reprisal, card.counter); announce(`Your next attacker will feel the Starward Counter.`, true); }
      const gain = (state.phase === 'SOL' ? card.solRadiance || 0 : card.umbraRadiance || 0) * (state.phase === 'SOL' ? 2 : 1); if (gain) state.radiance += gain;
      if (card.draw) drawCards(card.draw);
      if (card.power) state.powers.push(card.power === 'eclipse-engine' ? { id: card.power, radiance: card.powerRadiance || 2 } : card.power);
      if (card.might) { state.might += card.might; announce(`Oathkeeper’s Vow grants ${card.might} Might for this fight.`, true); }
    }
    if (card.shiftPhase) { state.phase = state.phase === 'SOL' ? 'UMBRA' : 'SOL'; phasePulse(); }
    render(); await sleep(100);
    if (state.enemies.every((enemy) => enemy.hp <= 0)) { await sleep(680); state.busy = false; winFight(); } else { state.busy = false; render(); }
  }

  async function performMelee(player, enemyElement) {
    if (!player || !enemyElement) { await sleep(180); playSound('sword'); return; }
    const stage = $('#battle-stage'); const stageRect = stage.getBoundingClientRect(); const from = player.getBoundingClientRect(); const to = enemyElement.getBoundingClientRect();
    setSpritePose(player, 'attack', 520); player.classList.remove('attack-windup', 'lunge'); void player.offsetWidth; player.classList.add('attack-windup'); playSound('sword'); await sleep(90);
    player.classList.remove('attack-windup'); void player.offsetWidth; player.classList.add('lunge');
    enemyElement.classList.remove('enemy-recoil'); void enemyElement.offsetWidth; enemyElement.classList.add('enemy-recoil');
    const x = from.left + from.width * .73 - stageRect.left; const y = from.top + from.height * .43 - stageRect.top;
    const dx = to.left + to.width * .47 - stageRect.left - x; const dy = to.top + to.height * .43 - stageRect.top - y;
    spawnSlash(x, y, dx, dy);
    $('#battle-stage').classList.add('impact-beat'); setTimeout(() => $('#battle-stage').classList.remove('impact-beat'), 240);
    await sleep(270);
  }

  function spawnSlash(x, y, dx, dy) {
    const fx = $('#battle-vfx'); const slash = document.createElement('span'); slash.className = 'slash-trail';
    const length = Math.hypot(dx, dy); slash.style.left = x + 'px'; slash.style.top = y + 'px'; slash.style.width = length + 'px'; slash.style.setProperty('--slash-angle', Math.atan2(dy, dx) + 'rad'); fx.append(slash);
    slash.addEventListener('animationend', () => slash.remove(), { once: true });
    const spark = document.createElement('span'); spark.className = 'slash-impact'; spark.style.left = (x + dx) + 'px'; spark.style.top = (y + dy) + 'px'; fx.append(spark); spark.addEventListener('animationend', () => spark.remove(), { once: true });
  }

  function spawnMagicBurst(actor) {
    const stage = $('#battle-stage').getBoundingClientRect(); const box = actor.getBoundingClientRect(); const burst = document.createElement('span'); burst.className = 'magic-burst'; burst.style.left = (box.left + box.width * .6 - stage.left) + 'px'; burst.style.top = (box.top + box.height * .48 - stage.top) + 'px'; $('#battle-vfx').append(burst); burst.addEventListener('animationend', () => burst.remove(), { once: true });
  }

  function seedBattleAmbience() {
    const layer = $('.battle-ambience'); if (!layer || layer.childElementCount) return;
    for (let i = 0; i < 28; i++) { const mote = document.createElement('i'); mote.className = 'ambient-mote'; mote.style.left = (Math.random() * 100) + '%'; mote.style.top = (22 + Math.random() * 75) + '%'; mote.style.setProperty('--drift', (Math.random() * 90 - 45) + 'px'); mote.style.setProperty('--duration', (5 + Math.random() * 8) + 's'); mote.style.animationDelay = (-Math.random() * 12) + 's'; layer.append(mote); }
  }

  function animateCardFlight(source, target, card) {
    if (!source || !target || !source.animate) return Promise.resolve();
    const from = source.getBoundingClientRect(); const to = target.getBoundingClientRect();
    const flight = document.createElement('div'); flight.className = 'card-flight'; flight.setAttribute('aria-hidden', 'true');
    flight.innerHTML = `<span class="flight-cost">${card.cost}</span><div class="flight-art" style="background-image:url('${card.art || 'assets/cards/strike.png'}')"></div><b>${card.name}</b>`;
    Object.assign(flight.style, { left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px` }); document.body.append(flight);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2); const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    const animation = flight.animate([{ transform: 'translate(0,0) scale(1) rotate(0deg)', opacity: 1 }, { transform: `translate(${dx * 0.55}px,${dy * 0.55}px) scale(.82) rotate(-5deg)`, opacity: 1, offset: 0.68 }, { transform: `translate(${dx}px,${dy}px) scale(.18) rotate(8deg)`, opacity: 0.25 }], { duration: 380 / state.speed, easing: 'cubic-bezier(.18,.72,.25,1)', fill: 'forwards' });
    return animation.finished.catch(() => {}).then(() => flight.remove());
  }

  function impactBurst(enemyElement) {
    if (!enemyElement) return;
    const burst = document.createElement('span'); burst.className = 'impact-burst';
    for (let i = 0; i < 8; i++) { const spark = document.createElement('i'); const angle = i * Math.PI / 4; const distance = 24 + (i % 3) * 9; spark.style.setProperty('--spark-x', `${Math.cos(angle) * distance}px`); spark.style.setProperty('--spark-y', `${Math.sin(angle) * distance}px`); burst.append(spark); }
    enemyElement.append(burst); setTimeout(() => burst.remove(), 520);
  }

  function dealDamage(enemy, amount) {
    if (!enemy || enemy.hp <= 0) return;
    const dealt = Math.max(0, Math.round(amount * (enemy.exposed ? 1.5 : 1))); enemy.hp = Math.max(0, enemy.hp - dealt);
    const el = $(`[data-enemy="${enemy.id}"]`); if (el) { if (enemy.hp > 0) setEnemyPose(enemy, 'hit', 560); else { enemy.pose = 'defeat'; enemy.poseUntil = 0; enemy.dyingUntil = Date.now() + 900; setSpritePose(el.querySelector('.enemy-sprite'), 'defeat'); el.classList.add('dead'); } el.classList.add('hit'); impactBurst(el); const number = document.createElement('span'); number.className = 'enemy-damage'; number.textContent = `-${dealt}`; el.append(number); if (dealt >= 15) $('#battle-stage').classList.add('shake'); setTimeout(() => $('#battle-stage').classList.remove('shake'), 300); }
    playSound(enemyImpactSound(enemy));
    if (enemy.hp <= 0) { if (el) { playSound('death'); if (enemy.id.includes('goblin')) playSound('goblin'); } setTimeout(() => { if (state.screen === 'combat') render(); }, 920); }
  }

  function spawnDeathBurst(enemyElement) {
    const stage = $('#battle-stage').getBoundingClientRect(); const bounds = enemyElement.getBoundingClientRect(); const layer = $('#battle-vfx');
    const colors = ['#ffd47c', '#e77b67', '#a994ff'];
    for (let i = 0; i < 12; i++) { const shard = document.createElement('i'); shard.className = 'death-shard'; shard.style.left = (bounds.left + bounds.width * (.34 + Math.random() * .32) - stage.left) + 'px'; shard.style.top = (bounds.top + bounds.height * (.48 + Math.random() * .35) - stage.top) + 'px'; shard.style.setProperty('--shard-x', (Math.random() * 100 - 50) + 'px'); shard.style.setProperty('--shard-y', (-18 - Math.random() * 74) + 'px'); shard.style.setProperty('--shard-color', colors[i % colors.length]); layer.append(shard); }
  }

  async function endTurn() {
    if (state.busy || state.screen !== 'combat') return;
    state.busy = true; state.selected = null; $('#selection-hint').classList.add('hidden');
    if (state.weakTurns) state.weakTurns--;
    for (const power of state.powers) if (power === 'starforged') state.ward += 3;
    const heldCards = state.hand.filter((card) => card.hold); state.discardPile.push(...state.hand.filter((card) => !card.hold)); state.hand = heldCards;
    render(); await sleep(220);
    for (const enemy of state.enemies.filter((item) => item.hp > 0)) {
      const intent = getIntent(enemy); if (intent.type === 'attack') {
        const enemyElement = $(`[data-enemy="${enemy.id}"]`); setEnemyPose(enemy, 'attack', 560); if (enemyElement) presentEnemyAttack(enemy, enemyElement); await sleep(340);
        const damage = Math.max(0, Math.round(intent.amount * (enemy.weak ? .75 : 1))); const absorbed = Math.min(state.ward, damage); state.ward -= absorbed; const hpDamage = damage - absorbed; state.hp = Math.max(0, state.hp - hpDamage);
        if (absorbed) playSound('block');
        else {
          if (enemy.image.includes('bone-archer')) playSound('arrow-hit');
          else if (enemy.image.includes('moss-slime')) playSound('slime');
          else playSound('armor-hit');
          playSound('hero-grunt');
        }
        const player = $('#player-sprite'); if (hpDamage > 0) setSpritePose(player, 'hit', 640); player.classList.remove('block-flash'); void player.offsetWidth; player.classList.add(absorbed ? 'block-flash' : 'hit'); if (hpDamage >= 15) $('#battle-stage').classList.add('shake'); announce(absorbed ? `Ward absorbs ${absorbed}. ${hpDamage ? `${hpDamage} damage gets through.` : 'No damage taken.'}` : `Kaelen takes ${hpDamage} damage.`, true); render(); await sleep(280);
        if (state.reprisal > 0 && enemy.hp > 0) { const counterDamage = state.reprisal; state.reprisal = 0; announce(`Starward Counter hits ${enemy.name} for ${counterDamage}.`, true); await sleep(100); dealDamage(enemy, counterDamage); render(); await sleep(220); if (state.hp > 0 && state.enemies.every((item) => item.hp <= 0)) { state.busy = false; winFight(); return; } }
      } else if (intent.type === 'weak') { state.weakTurns = 1; announce('The Bone Archer curses you: your attacks are weakened next turn.', true); await sleep(220); }
      else if (intent.type === 'block') { enemy.buff = 2; if (enemy.image.includes('iron-warden')) playSound('sword-clash'); announce(`${enemy.name} braces behind its stone armor.`, true); await sleep(220); }
      if (state.hp <= 0) { setSpritePose($('#player-sprite'), 'defeat'); $('#player-sprite').classList.add('hero-fall'); playSound('death'); await sleep(620); loseRun(); state.busy = false; return; }
    }
    state.enemies.forEach((enemy) => { if (enemy.exposed) enemy.exposed--; if (enemy.weak) enemy.weak--; });
    state.phase = state.phase === 'SOL' ? 'UMBRA' : 'SOL'; state.turn++; state.energy = 3; state.ward = 0; $('#battle-stage').classList.remove('shake'); phasePulse(); drawCards(5); await sleep(350); state.busy = false; render(); announce(`Turn ${state.turn}. ${state.phase} rises.`);
  }

  function spawnSlashFromEnemy(enemyElement) {
    const stage = $('#battle-stage').getBoundingClientRect(); const from = enemyElement.getBoundingClientRect(); const to = $('#player-sprite').getBoundingClientRect();
    spawnSlash(from.left + from.width * .25 - stage.left, from.top + from.height * .42 - stage.top, to.left + to.width * .62 - stage.left - (from.left + from.width * .25 - stage.left), to.top + to.height * .42 - stage.top - (from.top + from.height * .42 - stage.top));
  }

  function presentEnemyAttack(enemy, enemyElement) {
    enemyElement.classList.remove('enemy-lunge', 'enemy-cast'); void enemyElement.offsetWidth;
    if (enemy.image.includes('bone-archer')) { enemyElement.classList.add('enemy-cast'); spawnEnemyProjectile(enemyElement, 'arrow'); playSound('arrow'); return; }
    if (enemy.image.includes('starcult-acolyte')) { enemyElement.classList.add('enemy-cast'); spawnEnemyProjectile(enemyElement, 'spell'); playSound('spell'); return; }
    if (enemy.image.includes('moss-slime')) { enemyElement.classList.add('enemy-cast'); spawnEnemyProjectile(enemyElement, 'slime'); playSound('slime-attack'); playNoise(.34, .055, 620, 'lowpass'); return; }
    enemyElement.classList.add('enemy-lunge'); spawnSlashFromEnemy(enemyElement); playSound(enemy.id.includes('goblin') ? 'goblin-growl' : 'sword');
  }

  function spawnEnemyProjectile(enemyElement, kind) {
    const stage = $('#battle-stage').getBoundingClientRect(); const from = enemyElement.getBoundingClientRect(); const to = $('#player-sprite').getBoundingClientRect();
    const projectile = document.createElement('span'); projectile.className = `enemy-projectile ${kind}`; projectile.style.left = (from.left + from.width * .28 - stage.left) + 'px'; projectile.style.top = (from.top + from.height * .42 - stage.top) + 'px';
    projectile.style.setProperty('--travel-x', (to.left + to.width * .62 - stage.left - (from.left + from.width * .28 - stage.left)) + 'px'); projectile.style.setProperty('--travel-y', (to.top + to.height * .42 - stage.top - (from.top + from.height * .42 - stage.top)) + 'px');
    $('#battle-vfx').append(projectile); projectile.addEventListener('animationend', () => projectile.remove(), { once: true });
  }

  function phasePulse() { const wash = $('#phase-wash'); wash.classList.remove('flash'); void wash.offsetWidth; wash.classList.add('flash'); const dial = $('#phase-dial'); dial.classList.remove('cycle-turn'); void dial.offsetWidth; dial.classList.add('cycle-turn'); setDronePhase(); if (state.phase === 'UMBRA') state.powers.filter((power) => typeof power === 'object' && power.id === 'eclipse-engine').forEach((power) => { state.radiance += power.radiance; }); playSound('phase'); }
  function winFight() { state.busy = false; state.selected = null; state.rewardChosen = false; state.shards += state.currentNode === 'elite' ? 30 : state.currentNode === 'boss' ? 0 : 12; if (state.relics.includes('Moss Heart')) state.hp = Math.min(state.maxHp, state.hp + 2); if (state.currentNode === 'boss') { state.hp = Math.min(state.maxHp, state.hp + 20); gainRelic(relicPool[Math.floor(random() * relicPool.length)]); } state.reward = shuffle(rewardPool.slice()).slice(0, 3).map(cloneCard); $('#reward-title').textContent = state.currentNode === 'boss' ? 'BOSS DEFEATED' : state.currentNode === 'elite' ? 'ELITE DEFEATED' : 'VICTORY'; $('#reward-description').textContent = state.currentNode === 'boss' ? `${acts[state.act].boss} has fallen. Claim a card before choosing the next act.` : state.currentNode === 'elite' ? 'The guardian falls. You find extra Shards and a relic.' : 'The enemies withdraw. Choose a card or take 8 Shards.'; if (state.currentNode === 'elite') gainRelic(relicPool[Math.floor(random() * relicPool.length)]); $('#reward-options').innerHTML = state.reward.map((card, i) => cardMarkup(card, i, true)).join(''); $('#reward-options').querySelectorAll('[data-reward]').forEach((el) => el.addEventListener('click', () => chooseReward(Number(el.dataset.reward)))); $('#skip-reward').classList.remove('hidden'); $('#skip-reward').textContent = 'SKIP · +8 SHARDS'; $('#continue-run').classList.add('hidden'); $('#new-run').classList.add('hidden'); $('#reward-skipped-note').textContent = `Victory · +${state.currentNode === 'elite' ? 30 : state.currentNode === 'boss' ? 0 : 12} Shards for the fight · choose one card or skip for +8.`; showScreen('reward'); }
  function chooseReward(index) { if (state.rewardChosen) return; const chosen = state.reward[index]; if (!chosen) return; state.rewardChosen = true; state.deck.push(cloneCard(chosen.id)); $$('#reward-options .reward-card').forEach((card, i) => card.classList.toggle('chosen', i === index)); $('#reward-skipped-note').textContent = `${chosen.name} added to your deck.`; $('#skip-reward').classList.add('hidden'); $('#continue-run').classList.remove('hidden'); $('#continue-run').onclick = advanceFloor; }
  function skipReward() { if (state.rewardChosen) return; state.rewardChosen = true; state.shards += 8; $('#reward-skipped-note').textContent = 'Card skipped · +8 Shards added to your pouch.'; $('#skip-reward').classList.add('hidden'); saveRun(); $('#continue-run').classList.remove('hidden'); $('#continue-run').onclick = advanceFloor; }
  function loseRun() { playGameOverCue('lose'); localStorage.removeItem('hollowstar-run'); $('#resume-run').classList.add('hidden'); $('#reward-title').textContent = 'THE HALLS CLAIM YOU'; $('#reward-description').textContent = 'Kaelen’s light fades beneath the fallen star.'; $('#reward-options').innerHTML = ''; $('#reward-skipped-note').textContent = `Seed ${state.seed} · reached turn ${state.turn}`; $('#skip-reward').classList.add('hidden'); $('#continue-run').classList.add('hidden'); $('#new-run').classList.remove('hidden'); showScreen('reward'); }
  function randomSeed() { const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; let out = ''; for (let i = 0; i < 4; i++) out += chars[Math.floor(Math.random() * chars.length)]; $('#seed-input').value = `STAR-${out}`; }

  $('#start-run').addEventListener('click', () => startRun($('#seed-input').value)); $('#resume-run').addEventListener('click', resumeRun); $('#random-seed').addEventListener('click', randomSeed); $('#end-turn').addEventListener('click', endTurn); $('#skip-reward').addEventListener('click', skipReward); $('#new-run').addEventListener('click', () => { $('#seed-input').value = ''; showScreen('home'); });
  try { if (localStorage.getItem('hollowstar-run')) $('#resume-run').classList.remove('hidden'); } catch { /* Storage is optional. */ }
  $('#speed-button').addEventListener('click', () => { state.speed = state.speed === 1 ? 2 : 1; $('#speed-button').textContent = state.speed === 1 ? 'NORMAL' : 'FAST'; });
  $('#help-button').addEventListener('click', () => { $('#help-panel').classList.remove('hidden'); $('#help-close').focus(); });
  $('#quit-button').addEventListener('click', () => {
    if (state.screen === 'home') return;
    $('#quit-confirm').classList.remove('hidden'); $('#cancel-quit').focus();
  });
  function closeQuitConfirm() { $('#quit-confirm').classList.add('hidden'); $('#quit-button').focus(); }
  function quitRun() {
    $('#quit-confirm').classList.add('hidden');
    state.busy = false; state.selected = null; pointerCardDrag = null;
    clearEncounterState(); state.currentNode = null;
    showScreen('home');
  }
  $('#cancel-quit').addEventListener('click', closeQuitConfirm);
  $('#confirm-quit').addEventListener('click', quitRun);
  $('#quit-confirm').addEventListener('click', (event) => { if (event.target === $('#quit-confirm')) closeQuitConfirm(); });
  function closeHelp() { $('#help-panel').classList.add('hidden'); $('#help-button').focus(); }
  $('#help-close').addEventListener('click', closeHelp); $('#help-done').addEventListener('click', closeHelp);
  $('#help-panel').addEventListener('click', (event) => { if (event.target === $('#help-panel')) closeHelp(); });
  $('#music-button').addEventListener('click', () => { if (state.musicEnabled) { stopMusic(); $('#music-button').textContent = 'MUSIC OFF'; } else { startMusic(); $('#music-button').textContent = 'MUSIC ON'; } });
  $('#sfx-button').addEventListener('click', () => { state.sfxEnabled = !state.sfxEnabled; $('#sfx-button').textContent = state.sfxEnabled ? 'SFX ON' : 'SFX OFF'; syncSoundMute(); if (state.sfxEnabled) { ensureAudio(); if (sfxBus) sfxBus.gain.setTargetAtTime(0.82, audioContext.currentTime, 0.06); playSound('card'); } else if (sfxBus && audioContext) sfxBus.gain.setTargetAtTime(0, audioContext.currentTime, 0.06); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && !$('#quit-confirm').classList.contains('hidden')) { closeQuitConfirm(); return; } if (event.key === 'Escape' && !$('#help-panel').classList.contains('hidden')) { closeHelp(); return; } if (state.screen !== 'combat' || event.repeat) return; if (event.key.toLowerCase() === 'e') endTurn(); if (/^[1-5]$/.test(event.key)) selectCard(Number(event.key) - 1); if (event.key === 'Escape') { state.selected = null; render(); } });
  $('#seed-input').addEventListener('keydown', (event) => { if (event.key === 'Enter') startRun($('#seed-input').value); });
})();
