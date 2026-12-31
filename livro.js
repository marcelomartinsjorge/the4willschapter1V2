/* ==========================================================================
   MOTOR DO LIVRO INTERATIVO · As Quatro Vontades
   Páginas, escolhas (com tempo), diálogo, Luz, minijogos, som por página,
   codex, progresso salvo e estatísticas de escolhas (Supabase).
   O conteúdo vem de window.LIVRO (capitulo1.js); o codex, de CHAPTER_CONFIG.
   ========================================================================== */
(() => {
'use strict';
const L = window.LIVRO, CODEX = (window.CHAPTER_CONFIG && window.CHAPTER_CONFIG.codex) || {}, ZONES = Object.assign({}, (window.CHAPTER_CONFIG && window.CHAPTER_CONFIG.zones) || {}, L.zonas || {});
const SUPA = { url: 'https://qoxvlgscpljsrybywivf.supabase.co', key: 'sb_publishable_XvoczGgXZGAezAmabNUBrQ_r25L-7ga' };
const $ = (s, r = document) => r.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const IS_TOUCH = matchMedia('(pointer: coarse)').matches;
const H264 = !!document.createElement('video').canPlayType('video/mp4; codecs="avc1.42E01E"');
const LEVE = matchMedia('(max-width: 820px), (pointer: coarse)').matches; // v43 mobile: versões leves de imagem e vídeo
const MLIST = window.LIVRO_MOBILE || {};
const vsrc = (u) => { if (LEVE && MLIST[u]) return MLIST[u]; return H264 || !/\.mp4$/.test(u) ? u : u.replace(/\.mp4$/, '.webm'); };
const isrc = (u) => (LEVE && u && MLIST[u] ? MLIST[u] : u);
const SAVE_KEY = 'livro_' + L.id;
// idioma: o livro começa em inglês; o leitor pode trocar para português
let LANG = 'en'; try { LANG = localStorage.getItem('livro_lang') || 'en'; } catch (e) {}
const EN = window.LIVRO_EN || {};
const tr = (t) => (LANG === 'en' && t != null ? (EN[t] != null ? EN[t] : t) : t);
const UI = {
  pt: { cantar: '▶ Deixar Aheryn cantar', parte: 'Parte', prox: 'Próxima', fim: 'Encerrar o capítulo', voltar: '← Voltar', ouvir: 'Ouvir Aheryn', cena: '▶ Ver a cena', oque: 'O que Aheryn faz?', decida: 'Decida', decidir: 'Decidir', escolheu: 'Você escolheu:', resp: 'Responder a', silencio: 'ficar em silêncio', momento: 'Momento de jogo',
    tutLuz: 'Esta é a Luz de Aheryn.', tutLuz2: 'Quando ele sente, as veias acendem. Quando se cala, apagam.', tutOk: 'Entendi',
    gelo: 'O gelo obedece', geloSub: 'Toque as runas que acendem. Não toque as armadilhas.', geloRuna: 'Runa: toque', geloTrap: 'Armadilha: não toque', geloLuz: (r) => ['A luz quase não acendeu hoje.', 'A luz está nas pontas dos dedos.', 'A luz está nos pulsos.', 'A luz chegou ao pescoço.', 'A luz chegou ao peito.', 'A luz chegou ao rosto.'][r] + ' Quanto mais acesa, mais rápido os Tacets chegam.',
    suasTodas: 'Suas escolhas', travaQuieta: 'Minha cabeça está quieta demais para isso.', travaAcesa: 'A luz não me deixa calar.',
    persona: { quieto: 'O Aheryn que você fez: quieto.', medido: 'O Aheryn que você fez: medido. Pensou só o que podia pagar.', aceso: 'O Aheryn que você fez: aceso. Pensou tudo o que um Lúmae pensa e brilhou por isso.' }, regioes: ['nada', 'dedos', 'pulsos', 'pescoço', 'peito', 'rosto'], apagarA: 'Apagar',
    goL1: 'Não desviei.', goL2: 'A pedra de Gromm não errou. Aheryn morreu no Glaciar Oco.', goBtn: 'Voltar a Gromm', rsQ: { armadilha: 'A cova', gelunah: 'Gelunah', passo: 'Atrás de Nuuk', atencao: 'O que Aheryn percebeu', bronze: 'O bronze no chão', pedra: 'A pedra de Gromm', mente: 'Sozinho com o trenó', cacadores: 'Os caçadores', culpa: 'A culpa diante de Gromm', sujeira: 'A sujeira', ritual: 'A noite na cabana', hino: 'O hino', proibido: 'O proibido', dicaGromm: 'Antes de sair do aposento', adeusNuuk: 'Nuuk', titulo: 'O Título', promessa: 'A promessa a Nuuk' }, mesmoQue: 'escolheram igual',
    segure: 'segure', mg: { escuta: 'Ouvir pelo frio', goles: 'Um pensamento a menos', 'hino-do-gelo': 'O gelo obedece', cabana: 'Conferir a casa', despedida: 'O que levar', olhar: 'Olhar sem ser visto', frascos: 'Encher os frascos' },
    ex: { abrir: 'Abrir', fechar: 'Fechar', voltar: '← Voltar', levar: 'Levar', deixar: 'Deixar', recolocar: 'Recolocar a tábua', falta: 'Escolha o que fazer com o diário antes de partir.', diarioCab: 'Lembranças do Velho Mundo', deslize: 'Deslize para ver a cabana inteira', deslizeOlhar: 'Deslize para ver o aposento', olheClique: 'Clique em duas coisas para olhar', olheToque: 'Toque em duas coisas para olhar' },
    dica: { escuta: 'Segure para deixar a luz descer até os pés e ouvir o chão. Solte para abrir os olhos.', frascos: 'Segure para derramar o destilado e solte na marca. Passou da marca, derrama no chão.', olhar: 'Segure um ponto para olhar. Cabem dois olhares no tempo de uma respiração de Gromm. Cada olhar acende um pouco a luz.', cabana: 'Toque em cada coisa da cabana antes de sair.', despedida: 'Escolha o que vai na mochila.', goles: 'Cada gole apaga um pensamento. Você escolhe quais afogar e quando parar de beber. O que ficar aceso vira Luz.', jogo: (r) => `${['A luz quase não acendeu hoje.', 'A luz está nas pontas dos dedos.', 'A luz está nos pulsos.', 'A luz chegou ao pescoço.', 'A luz chegou ao peito.', 'A luz chegou ao rosto.'][r]} O que acendeu começa aceso no gelo, mas faz os Tacets chegarem mais rápido.` }, dicaSegure: 'segure para pensar', descartar: 'apagar', tutPensa: ['Segure: Aheryn pensa nisso, e a pele acende.', 'Apague: o pensamento some, e ele continua no escuro, escondido.', 'Nenhuma das duas é a certa.'], tutPassa: 'Se você não fizer nada, ele passa sozinho.', continuar: 'Continuar', esNao: 'Seguir sem ouvir', pular: 'toque para pular', pularPc: 'clique para pular', dicaApaga: 'toque para apagar',
    coverEye: 'As Quatro Vontades · Livro I · Capítulo I', coverLede: 'Cem anos escondido no fim do mundo. Aheryn: o último dos Lúmae.', coverGo: 'Entrar no mundo gelado', coverCont: 'Continuar de onde parei', coverRestart: 'Começar do início', coverHint: 'Use fones para uma experiência melhor. Leia com atenção, no seu tempo. Avance deslizando a tela ou com as teclas →, Espaço ou Enter.', coverHintToque: 'Use fones para uma experiência melhor. Leia com atenção, no seu tempo. Avance deslizando a tela.',
    luzTitle: 'A Luz do Aheryn: sobe quando ele sente, lembra e canta; desce quando ele se cala',
    confirm: 'Recomeçar o capítulo? Suas escolhas serão apagadas.', capI: 'Capítulo I', fimCap: 'Fim do Capítulo I', ficou: 'O que ficou de você no gelo', luz: 'Luz', suas: 'O que você levou', pedraQ: 'A pedra', diarioQ: 'O diário', levouPedra: 'Levou a pedra', deixouPedra: 'Deixou a pedra onde estava', nuncaPedra: 'Nunca a encontrou', levouDiario: 'Levou o diário', deixouDiario: 'Deixou o diário', reler: 'Reler e escolher diferente', mesmo: (p) => `${p}% dos leitores fizeram o mesmo`,
    fraseAlta: 'Aheryn deixou a luz subir mais do que devia. Alguém, em algum lugar, pode ter visto.', fraseBaixa: 'Aheryn quase não acendeu. Em cem léguas, não haveria quem soubesse que ele esteve ali.', fraseMeio: 'Aheryn acendeu e apagou na medida de quem sobrevive há um século.',
    augMais: 'Os Aug: Nuuk vai lembrar de você com algum respeito.', augMenos: 'Os Aug: Nuuk vai lembrar de você com desconfiança.', augZero: 'Os Aug: nada mudou entre vocês.', augPulou: 'Os Aug: Nuuk levou você direto à bebida. Gromm ficou sem ser visto.', gelMais: 'Gelunah: algo entre vocês ficou mais perto.', gelZero: 'Gelunah: a distância de sempre.',
    jogoVenceu: (t, s) => `O gelo obedeceu em ${t}, com ${s} pontos.`, jogoSeguiu: 'O primeiro Tacet chegou antes do gelo. Aheryn carrega a marca de bronze no braço.', venceu: 'Venceu', perdeu: 'Os Tacets chegaram primeiro', silencioR: 'Silêncio', desviou: 'Desviou', atingido: 'Foi atingido',
    passoT: 'Acompanhar Nuuk', passoSub: 'Não perca Nuuk de vista.', sumindo: 'Nuuk está sumindo nas curvas…', perdi: 'Perdi Nuuk de vista.', atras: 'Você ficou para trás.', junto: 'Você acompanhou Nuuk.', esq: 'Pé esquerdo', dir: 'Pé direito',
    pedraSub: 'Gromm levanta alguma coisa…', pedraOk: 'Desviou por pouco.', pedraHit: 'A pedra acertou.',
    golesT: 'Um pensamento a menos', golesSub: 'Toque um pensamento para afogá-lo com um gole.', frSub: 'Segure para encher. Solte na marca.', parar: 'Parar de beber', sobrou: 'O que ficou aceso se juntou ao Título.', unico: 'Sobrou um único pensamento.', guardados: 'Pensamentos que Aheryn guardou', afogados: 'afogou tudo',
  },
  en: { cantar: '▶ Let Aheryn sing', parte: 'Part', prox: 'Next', fim: 'Close the chapter', voltar: '← Back', ouvir: 'Listen to Aheryn', cena: '▶ Watch the scene', oque: 'What does Aheryn do?', decida: 'Decide', decidir: 'Decide', escolheu: 'You chose:', resp: 'Answer', silencio: 'stay silent', momento: 'Moment of play',
    tutLuz: 'This is Aheryn’s Light.', tutLuz2: 'When he feels, his veins light up. When he goes quiet, they go dark.', tutOk: 'Got it',
    gelo: 'The ice obeys', geloSub: 'Tap the runes that light up. Don’t touch the traps.', geloRuna: 'Rune: tap it', geloTrap: 'Trap: don’t touch', geloLuz: (r) => ['The light barely rose today.', 'The light is at the fingertips.', 'The light is at the wrists.', 'The light has reached the neck.', 'The light has reached the chest.', 'The light has reached the face.'][r] + ' The brighter it is, the faster the Tacets come.',
    suasTodas: 'Your choices', travaQuieta: 'My head is too quiet for that.', travaAcesa: 'The light won’t let me stay silent.',
    persona: { quieto: 'The Aheryn you made: quiet.', medido: 'The Aheryn you made: measured. He thought only what he could pay for.', aceso: 'The Aheryn you made: lit. He thought everything a Lúmae thinks, and shone for it.' }, regioes: ['nothing', 'fingertips', 'wrists', 'neck', 'chest', 'face'], apagarA: 'Put it out',
    goL1: 'I didn\'t move.', goL2: 'Gromm\'s rock didn\'t miss. Aheryn died in the Hollow Glacier.', goBtn: 'Back to Gromm', rsQ: { armadilha: 'The pit', gelunah: 'Gelunah', passo: 'Behind Nuuk', atencao: 'What Aheryn noticed', bronze: 'The bronze on the floor', pedra: 'Gromm’s rock', mente: 'Alone with the sled', cacadores: 'The hunters', culpa: 'The blame before Gromm', sujeira: 'The trash', ritual: 'The night in the cabin', hino: 'The hymn', proibido: 'The forbidden', dicaGromm: 'Before leaving the chamber', adeusNuuk: 'Nuuk', titulo: 'The Title', promessa: 'The promise to Nuuk' }, mesmoQue: 'chose the same',
    segure: 'hold', mg: { escuta: 'Listen through the cold', goles: 'One thought less', 'hino-do-gelo': 'The ice obeys', cabana: 'Check the house', despedida: 'What to take', olhar: 'Look without being seen', frascos: 'Fill the flasks' },
    ex: { abrir: 'Open', fechar: 'Close', voltar: '← Back', levar: 'Take it', deixar: 'Leave it', recolocar: 'Put the board back', falta: 'Decide what to do with the diary before leaving.', diarioCab: 'Memories of the Old World', deslize: 'Swipe to see the whole cabin', deslizeOlhar: 'Swipe to see the whole chamber', olheClique: 'Click two things to look at', olheToque: 'Tap two things to look at' },
    dica: { escuta: 'Hold to let the light sink to your feet and hear the ground. Let go to open your eyes.', frascos: 'Hold to pour the spirit and let go at the line. Past the line, it spills on the floor.', olhar: 'Hold a spot to look. There is time for two looks in one of Gromm’s breaths. Each look lights you a little.', cabana: 'Touch each thing in the cabin before leaving.', despedida: 'Choose what goes in the pack.', goles: 'Each swallow drowns one thought. You choose which to drown and when to stop drinking. Whatever stays lit becomes Light.', jogo: (r) => `${['The light barely rose today.', 'The light is at the fingertips.', 'The light is at the wrists.', 'The light has reached the neck.', 'The light has reached the chest.', 'The light has reached the face.'][r]} What is lit starts lit in the ice, but it brings the Tacets faster.` }, dicaSegure: 'hold to think', descartar: 'put it out', tutPensa: ['Hold: Aheryn thinks it through, and his skin lights up.', 'Put it out: the thought is gone, and he stays dark and hidden.', 'Neither one is the right answer.'], tutPassa: 'Do nothing, and it passes on its own.', continuar: 'Continue', esNao: 'Go on without listening', pular: 'tap to skip', pularPc: 'click to skip', dicaApaga: 'tap to put it out',
    coverEye: 'The Four Wills · Book I · Chapter I', coverLede: 'A hundred years hidden at the end of the world. Aheryn: the last of the Lúmae.', coverGo: 'Enter the frozen world', coverCont: 'Continue where I left off', coverRestart: 'Start from the beginning', coverHint: 'Wear headphones for a better experience. Read closely, at your own pace. Move on by swiping, or with the →, Space or Enter keys.', coverHintToque: 'Wear headphones for a better experience. Read closely, at your own pace. Swipe to move on.',
    luzTitle: 'Aheryn’s Light: it rises when he feels, remembers and sings; it falls when he goes silent',
    confirm: 'Restart the chapter? Your choices will be erased.', capI: 'Chapter I', fimCap: 'End of Chapter I', ficou: 'What of you remained in the ice', luz: 'Light', suas: 'What you carried', pedraQ: 'The stone', diarioQ: 'The diary', levouPedra: 'Took the stone', deixouPedra: 'Left the stone where it was', nuncaPedra: 'Never found it', levouDiario: 'Took the diary', deixouDiario: 'Left the diary', reler: 'Read again and choose differently', mesmo: (p) => `${p}% of readers did the same`,
    fraseAlta: 'Aheryn let the light rise more than he should have. Someone, somewhere, may have seen it.', fraseBaixa: 'Aheryn barely lit at all. No one for a hundred leagues would know he had been there.', fraseMeio: 'Aheryn lit and dimmed in the measure of someone who has survived for a century.',
    augMais: 'The Aug: Nuuk will remember you with some respect.', augMenos: 'The Aug: Nuuk will remember you with suspicion.', augZero: 'The Aug: nothing changed between you.', augPulou: 'The Aug: Nuuk took you straight to the drink. Gromm went unseen.', gelMais: 'Gelunah: something between you drew closer.', gelZero: 'Gelunah: the usual distance.',
    jogoVenceu: (t, s) => `The ice obeyed in ${t}, with ${s} points.`, jogoSeguiu: 'The first Tacet reached him before the ice. Aheryn carries the bronze mark on his arm.', venceu: 'Won', perdeu: 'The Tacets arrived first', silencioR: 'Silence', desviou: 'Dodged', atingido: 'Was hit',
    passoT: 'Keep up with Nuuk', passoSub: 'Don’t lose sight of Nuuk.', sumindo: 'Nuuk is vanishing around the bends…', perdi: 'I lost sight of Nuuk.', atras: 'You fell behind.', junto: 'You kept up with Nuuk.', esq: 'Left foot', dir: 'Right foot',
    pedraSub: 'Gromm lifts something…', pedraOk: 'Dodged by a hair.', pedraHit: 'The rock hit.',
    golesT: 'One thought less', golesSub: 'Tap a thought to drown it with a swallow.', frSub: 'Hold to pour. Let go at the line.', parar: 'Stop drinking', sobrou: 'Whatever stayed lit joined the Title.', unico: 'A single thought remained.', guardados: 'Thoughts Aheryn kept', afogados: 'drowned them all',
  },
};
const U = (k) => UI[LANG][k];
let golesN = 0;


// ---------------------------------------------------------------- estado
const novoEstado = () => ({ i: 0, luz: L.luzInicial, aug: 0, gelunah: 0, perfil: {}, f: {}, escolhas: {}, rotulos: {}, dialogo: {}, feitos: {}, jogo: null, sessao: (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random()) });
let st = novoEstado();
const salvar = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(st)); } catch (e) {} };
const carregar = () => { try { const j = JSON.parse(localStorage.getItem(SAVE_KEY)); return j && j.sessao ? j : null; } catch (e) { return null; } };
const P = L.paginas;
const visivel = (p) => !p.se || p.se(st);
const vozUrl = (n) => 'assets/audio/voz/' + n + '.mp3';
const narrOf = (p) => (typeof p.narracao === 'function' ? p.narracao(st) : p.narracao);
const fala = (nome, depois) => { if (A.ctx && nome) A.narrate(vozUrl(nome), depois); };
// uma fala ou uma fila de falas, uma depois da outra
// fala na fila: se outra voz do Aheryn está tocando, espera ela acabar (nunca corta, nunca sobrepõe); some se a página mudar
const falaFila = (nome, pg = st.i, t0 = Date.now()) => { if (!A.ctx || !nome || st.i !== pg) return; if (A.narr && Date.now() - t0 < 45000) { timers.push(setTimeout(() => falaFila(nome, pg, t0), 300)); return; } fala(nome); };
const falaSeq = (v) => { if (!v) return; if (!Array.isArray(v)) return fala(v); if (!v.length) return; fala(v[0], () => setTimeout(() => falaSeq(v.slice(1)), 350)); };
const idxVis = (from, dir) => { let i = from + dir; while (i >= 0 && i < P.length && !visivel(P[i])) i += dir; return i; };

// ---------------------------------------------------------------- áudio (Web Audio: funciona igual no celular)
const AC = window.AudioContext || window.webkitAudioContext;
const A = {
  ctx: null, bufs: {}, zone: null, zoneSrc: null, zoneGain: null, music: null, steps: null, narr: null, on: true,
  init() {
    if (this.ctx) return; this.ctx = new AC();
    this.master = this.ctx.createGain(); this.lp = this.ctx.createBiquadFilter(); this.lp.type = 'lowpass'; this.lp.frequency.value = 20000; this.master.connect(this.lp); this.lp.connect(this.ctx.destination);
    this.bed = this.ctx.createGain(); this.bed.connect(this.master);         // ambiente + música (abaixa na narração)
    this.fx = this.ctx.createGain(); this.fx.gain.value = .8; this.fx.connect(this.master);
    const n = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate), d = n.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; this.noise = n;
  },
  resume() { this.ctx && this.ctx.state === 'suspended' && this.ctx.resume(); },
  async buf(url) {
    if (this.bufs[url]) return this.bufs[url];
    const p = fetch(url).then((r) => r.arrayBuffer()).then((ab) => new Promise((res, rej) => this.ctx.decodeAudioData(ab, res, rej))).catch(() => null);
    this.bufs[url] = p; return p;
  },
  async loop(url, vol, fade = 1.5) {
    const b = await this.buf(url); if (!b) return null;
    const s = this.ctx.createBufferSource(); s.buffer = b; s.loop = true;
    const g = this.ctx.createGain(); g.gain.value = 0; s.connect(g); g.connect(this.bed); s.start();
    g.gain.linearRampToValueAtTime(vol, this.ctx.currentTime + fade);
    return { s, g };
  },
  stop(h, fade = 1.5) { if (!h) return; const t = this.ctx.currentTime; h.g.gain.cancelScheduledValues(t); h.g.gain.setValueAtTime(h.g.gain.value, t); h.g.gain.linearRampToValueAtTime(0, t + fade); setTimeout(() => { try { h.s.stop(); } catch (e) {} }, fade * 1000 + 100); },
  async setZone(z) {
    if (!this.ctx || z === this.zone) return; this.zone = z;
    const old = this.zoneH; this.zoneH = null; this.stop(old, 2);
    const cfg = ZONES[z]; if (!cfg) return;
    const h = await this.loop(cfg.src, cfg.volume * .8, 2.2);
    if (this.zone === z) this.zoneH = h; else this.stop(h, .3);
  },
  async once(url, vol = .7) { const b = await this.buf(url); if (!b) return 0; const s = this.ctx.createBufferSource(); s.buffer = b; const g = this.ctx.createGain(); g.gain.value = vol; s.connect(g); g.connect(this.fx); s.start(); return b.duration; },
  // v49: a voz de um pensamento soa dentro da cabeça: um pouco abafada, com eco e uma cauda que some devagar
  mente() {
    if (this._mente) return this._mente; const c = this.ctx, g = (v) => { const n = c.createGain(); n.gain.value = v; return n; };
    const ent = c.createBiquadFilter(); ent.type = 'highpass'; ent.frequency.value = 170; const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 4200; ent.connect(lp);
    const seco = g(.82); lp.connect(seco); seco.connect(this.master);
    const d = c.createDelay(1), fb = g(.36), dlp = c.createBiquadFilter(), dw = g(.34); d.delayTime.value = .27; dlp.type = 'lowpass'; dlp.frequency.value = 1900; lp.connect(d); d.connect(dlp); dlp.connect(fb); fb.connect(d); dlp.connect(dw); dw.connect(this.master);
    const n = Math.floor(c.sampleRate * 2.6), ir = c.createBuffer(2, n, c.sampleRate); for (let k = 0; k < 2; k++) { const x = ir.getChannelData(k); for (let i = 0; i < n; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3.2); }
    const cv = c.createConvolver(); cv.buffer = ir; const cw = g(.3); lp.connect(cv); cv.connect(cw); cw.connect(this.master);
    return (this._mente = ent);
  },
  async narrate(url, onEnd, pensa) {
    this.stopNarr(); const b = await this.buf(url); if (!b) return false;
    const s = this.ctx.createBufferSource(); s.buffer = b; s.connect(pensa ? this.mente() : this.master); s.start();
    this.duck(true); this.narr = s; this.narrDur = b.duration; s.onended = () => { if (this.narr === s) { this.narr = null; this.duck(false); onEnd && onEnd(); } };
    return true;
  },
  stopNarr() { if (this.narr) { const s = this.narr; this.narr = null; try { s.stop(); } catch (e) {} this.duck(false); } },
  duck(on) { const t = this.ctx.currentTime; this.bed.gain.cancelScheduledValues(t); this.bed.gain.setTargetAtTime(on ? .25 : 1, t, .25); },
  async music(url) { if (this.musicH) return; this.musicH = await this.loop(url, .55, 2.5); if (this.zoneH) this.zoneH.g.gain.setTargetAtTime(.08, this.ctx.currentTime, .6); },
  musicOut() { if (!this.musicH) return; this.stop(this.musicH, 4); this.musicH = null; const c = ZONES[this.zone]; if (this.zoneH && c) this.zoneH.g.gain.setTargetAtTime(c.volume * .8, this.ctx.currentTime, 1.2); },
  // v52: som de fundo que só existe em um quadro (nevasca, a praça, o fundo do mar)
  async ambiente(a) { const k = a ? a.join() : null; if (this.ambK === k) return; const mesmo = a && this.ambK && this.ambK.split(',')[0] === a[0]; this.ambK = k;
    if (mesmo && this.ambH) { this.ambH.g.gain.setTargetAtTime(a[1], this.ctx.currentTime, .8); return; }
    const velho = this.ambH; this.ambH = null; this.stop(velho, 1.8); if (!a) return;
    const h = await this.loop('assets/audio/' + a[0] + '.mp3', a[1], 1.6); if (this.ambK === k || (this.ambK && this.ambK.split(',')[0] === a[0])) this.ambH = h; else this.stop(h, .3); },
  async stepsOn() { if (this.stepsH) return; this.stepsH = await this.loop('assets/audio/tacet_passos.mp3', .35, 1.5); },
  stepsOff() { if (this.stepsH) { this.stop(this.stepsH, 1.5); this.stepsH = null; } },
  setOn(on) { this.on = on; if (this.master) this.master.gain.setTargetAtTime(on ? 1 : 0, this.ctx.currentTime, .1); },
  tone(f, d, type = 'sine', v = .08, when = 0, bend = 0) {
    if (!this.ctx) return; const t = this.ctx.currentTime + when, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (bend) o.frequency.exponentialRampToValueAtTime(f * bend, t + d);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(this.fx); o.start(t); o.stop(t + d + .05);
  },
  hiss(d, f, q, v, when = 0, type = 'bandpass') {
    if (!this.ctx) return; const t = this.ctx.currentTime + when, s = this.ctx.createBufferSource(); s.buffer = this.noise;
    const fl = this.ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = this.ctx.createGain();
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + d * .3); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(fl); fl.connect(g); g.connect(this.fx); s.start(t); s.stop(t + d + .05);
  },
  sfx(nome, vol = .6) { if (this.ctx) this.once('assets/audio/sfx/' + nome + '.mp3', vol); },
  carregaSfx() { ['pagina', 'gole', 'apaga', 'passo1', 'passo2', 'passo3', 'escorrega', 'pedra', 'visao', 'luz'].forEach((n) => this.buf('assets/audio/sfx/' + n + '.mp3')); },
  virar() { this.sfx('pagina', .35); },
  escolha() { this.tone(660, .5, 'sine', .05); this.tone(990, .6, 'sine', .035, .06); },
  luzSobe() { this.sfx('luz', .5); },
  luzDesce() { this.tone(330, .7, 'sine', .05, 0, .6); },
  // v38: um passo, claro (quem escuta pelo frio) ou abafado
  passoV(v = .7) { this.sfx('passo' + (1 + Math.floor(Math.random() * 3)), v); if (v > .4) this.tone(1900, .05, 'square', .012); },
  passoGelunah(v = .5) { this.tone(38, 2.4, 'sine', .09 * v / .5, 0, 1.6); this.hiss(2.2, 120, .6, .25 * v, .1, 'lowpass'); },
  golpe() { this.tone(46, .9, 'sine', .12, 0, .6); this.hiss(.4, 300, .8, .5, 0, 'lowpass'); },
  geada() { [2637, 3136, 3951].forEach((f, k) => this.tone(f, 1.6, 'sine', .008, k * .18, 0)); this.hiss(1.8, 5200, 2, .05, 0); },
  aviso() { this.tone(523, .9, 'triangle', .03); this.tone(784, 1.1, 'sine', .025, .1); },
  // v37: o louvor ao longe, abafado (o Título que ele ouve sem querer). ini/dur em segundos do louvor.mp3
  async eco(url, o = {}) {
    if (!this.ctx) return; const b = await this.buf(url); if (!b) return; this.ecoStop(.2);
    const t = this.ctx.currentTime, d = o.dur || 6, v = o.vol || .16, s = this.ctx.createBufferSource(); s.buffer = b;
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lp || 900; const g = this.ctx.createGain();
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + 1.2); g.gain.setValueAtTime(v, t + Math.max(1.3, d - 2.5)); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    s.connect(f); f.connect(g); g.connect(this.fx); s.start(t, o.ini || 0, d + .1); this.ecoH = { s, g };
  },
  ecoStop(fade = 1.5) { const h = this.ecoH; if (!h || !this.ctx) return; this.ecoH = null; const t = this.ctx.currentTime; try { h.g.gain.cancelScheduledValues(t); h.g.gain.setValueAtTime(Math.max(h.g.gain.value, .0001), t); h.g.gain.exponentialRampToValueAtTime(.0001, t + fade); h.s.stop(t + fade + .05); } catch (e) {} },
  // v37: o mundo para por um instante (o ambiente some e volta)
  silencio(ms) { if (!this.ctx) return; const t = this.ctx.currentTime; this.bed.gain.cancelScheduledValues(t); this.bed.gain.setTargetAtTime(.0001, t, .06); clearTimeout(this.silT); this.silT = setTimeout(() => this.duck(!!this.narr), ms); },
  escapa() { this.tone(98, 2.8, 'sawtooth', .035, 0, 2.2); this.tone(392, 1.8, 'sine', .04, .05, 1.5); this.hiss(1.6, 2400, .6, .12, 0); this.sfx('luz', .9); this.tone(294, 1.6, 'sine', .04, 1.9, .55); },
  gole() { this.sfx('gole', .8); golesN++; document.documentElement.style.setProperty('--goles', Math.min(1, golesN / 6).toFixed(2)); },
  filtro(f) { if (this.lp) this.lp.frequency.setTargetAtTime(f, this.ctx.currentTime, .8); },
  // sons da cabeça e do mundo, sintetizados
  gelo3() { [0, .42, .84].forEach((w) => { this.hiss(.18, 2600, 6, .16, w, 'bandpass'); this.tone(1900 + Math.random() * 300, .12, 'triangle', .02, w); }); },
  respira() { this.hiss(1.6, 220, .7, .35, 0, 'lowpass'); this.hiss(1.4, 180, .7, .3, 1.9, 'lowpass'); },
  passosAug() { [0, 1.1].forEach((w) => { this.tone(48, .7, 'sine', .4, w, .6); this.hiss(.5, 140, .8, .3, w, 'lowpass'); }); },
  prende() { this.hiss(1.1, 900, .6, .12, 0, 'lowpass'); this.tone(150, 1, 'sine', .05, 0, .6); },
  sobe() { this.tone(330, 1.4, 'sine', .035, 0, 1.6); this.tone(495, 1.6, 'sine', .02, .15, 1.5); },
  trai() { this.tone(110, 2.2, 'sawtooth', .04, 0, 2); this.hiss(2, 1500, .5, .1, 0); this.sfx('luz', .7); },
  aug() { this.tone(62, .5, 'sine', .28, 0, .7); },
  frasco() { this.sfx('frascos', .8); },
  passosHumanos() { [0, .55, 1.1, 1.5].forEach((w) => setTimeout(() => this.passo(), w * 1000)); },
  apaga() { this.sfx('apaga', .6); },
  passo() { this.sfx('passo' + (1 + Math.floor(Math.random() * 3)), .7); },
  escorrega() { this.sfx('escorrega', .7); },
  impacto() { this.hiss(.9, 180, .5, .6, 0, 'lowpass'); this.tone(60, .9, 'sine', .35, 0, .5); },
  zunido() { this.hiss(1.1, 500, .8, .25, 0); },
};

// ---------------------------------------------------------------- fundos
const bgWrap = $('#bg');
let bgKey = '';
const resolveFundo = (p) => (st.fundoPag && st.fundoPag[p.id]) || (typeof p.fundo === 'function' ? p.fundo(st) : p.fundo);
function setFundo(f) {
  if (!f) return; const key = JSON.stringify(f); if (key === bgKey) return; bgKey = key;
  const layer = document.createElement('div');
  layer.className = 'bgl kb-' + (f.kb || 'in') + (f.tint ? ' tint-' + f.tint : '') + (f.retrato ? ' retrato' : '') + (f.desloca ? ' desloca' : '') + (f.apagada ? ' apagada' : '') + (f.umaVez ? ' uma-vez' : '');
  layer.style.setProperty('--dim', f.dim != null ? f.dim : .5);
  layer.style.setProperty('--foco', f.foco || '50% 40%'); if (f.focoRetrato) layer.style.setProperty('--focoR', f.focoRetrato);
  if (f.desloca) layer.style.setProperty('--dx', (f.desloca * 100) + '%');
  const src = isrc(f.img);
  if (f.retrato || f.desloca) { const b = document.createElement('div'); b.className = 'blur'; b.style.backgroundImage = `url("${src}")`; layer.appendChild(b); }
  if (f.video || f.clip) {
    const v = document.createElement('video'); v.src = vsrc(f.video || f.clip); v.muted = true; v.loop = !f.umaVez; v.playsInline = true; v.setAttribute('playsinline', ''); v.autoplay = true;
    v.className = 'img';
    if (f.img) v.poster = src; layer.appendChild(v); v.play().catch(() => {});
  } else { const im = document.createElement('div'); im.className = 'img'; im.style.backgroundImage = `url("${src}")`; layer.appendChild(im); }
  bgWrap.appendChild(layer);
  document.body.classList.toggle('lado-dir', f.lado === 'dir');
  document.body.classList.toggle('retrato-on', !!f.retrato);
  Clima.set(f.clima || null);
  requestAnimationFrame(() => requestAnimationFrame(() => layer.classList.add('on')));
  const olds = [...bgWrap.children].filter((c) => c !== layer);
  setTimeout(() => olds.forEach((o) => o.remove()), 1600);
}

// ---------------------------------------------------------------- clima: neve lá fora, cristais nas cavernas, brasas na cabana
const Clima = (() => {
  const cv = $('#fx'), cx = cv.getContext('2d'); let modo = null, alvo = 0, dens = 0, parts = [], W = 0, H = 0, t0 = performance.now();
  const PERFIS = {
    neve: { n: 220, cor: '235,242,248', vy: [30, 90], vx: [-10, 25], r: [.8, 2.8], a: [.35, .9], wob: 18 },
    'neve-leve': { n: 90, cor: '235,242,248', vy: [18, 50], vx: [-6, 14], r: [.6, 2], a: [.25, .7], wob: 12 },
    cristais: { n: 70, cor: '170,230,235', vy: [-6, 10], vx: [-8, 8], r: [.5, 1.6], a: [.2, .8], wob: 6, pisca: true },
    brasas: { n: 45, cor: '255,190,110', vy: [-22, -6], vx: [-6, 6], r: [.6, 1.8], a: [.25, .8], wob: 10, pisca: true },
  };
  const rs = () => { const d = Math.min(devicePixelRatio || 1, 2); W = cv.width = innerWidth * d; H = cv.height = innerHeight * d; cx.setTransform(d, 0, 0, d, 0, 0); };
  addEventListener('resize', rs); rs();
  const rnd = (a) => a[0] + Math.random() * (a[1] - a[0]);
  const novo = (pf, topo) => ({ x: Math.random() * innerWidth, y: topo ? -10 : Math.random() * innerHeight, vx: rnd(pf.vx), vy: rnd(pf.vy), r: rnd(pf.r), a: rnd(pf.a), ph: Math.random() * 6.28 });
  let last = performance.now();
  const loop = (now) => {
    const dt = Math.max(0, Math.min((now - last) / 1000, .05)); last = now;
    dens = Math.max(0, dens + (alvo - dens) * Math.min(1, dt * 1.5));
    cx.clearRect(0, 0, innerWidth, innerHeight);
    const pf = PERFIS[modo];
    if (pf) {
      const n = Math.max(0, Math.round(pf.n * dens * (innerWidth < 700 ? .55 : 1)) || 0);
      while (parts.length < n) parts.push(novo(pf, false));
      if (parts.length > n) parts.length = n;
      const tt = (now - t0) / 1000;
      for (const q of parts) {
        q.x += (q.vx + Math.sin(tt * .8 + q.ph) * pf.wob * .3) * dt; q.y += q.vy * dt;
        if (q.y > innerHeight + 10 || q.y < -12 || q.x < -20 || q.x > innerWidth + 20) Object.assign(q, novo(pf, q.vy > 0), q.vy < 0 ? { y: innerHeight + 8 } : {});
        const al = q.a * (pf.pisca ? .55 + .45 * Math.sin(tt * 3 + q.ph * 3) : 1) * dens;
        cx.beginPath(); cx.fillStyle = `rgba(${pf.cor},${al.toFixed(3)})`; cx.arc(q.x, q.y, q.r, 0, 6.283); cx.fill();
      }
    }
    if (!parado) requestAnimationFrame(loop);
  };
  let parado = false;
  requestAnimationFrame(loop);
  return { pausa(sim) { if (sim === parado) return; parado = sim; if (sim) cx.clearRect(0, 0, innerWidth, innerHeight); else { last = performance.now(); requestAnimationFrame(loop); } }, set(m) { if (m === modo) return; if (matchMedia('(prefers-reduced-motion: reduce)').matches) m = null; modo = m; parts = []; dens = 0; alvo = m ? 1 : 0; } };
})();

// ---------------------------------------------------------------- codex (palavras douradas)
function aliasesAtuais() {
  const out = [];
  for (const [id, c] of Object.entries(CODEX)) {
    const al = LANG === 'en' ? (c.aliasesEn || [c.en && c.en.title]) : (c.aliasesPt || [c.pt && c.pt.title]);
    for (const a of al.filter(Boolean)) out.push([a, id]);
  }
  return out.sort((a, b) => b[0].length - a[0].length);
}
const esc = (t) => String(t).replace(/[&<>"]/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
function linkify(text) {
  let html = esc(text); const used = new Set();
  for (const [a, id] of aliasesAtuais()) {
    if (used.has(id)) continue;
    const re = new RegExp(`(^|[^\\p{L}])(${a.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![\\p{L}])`, 'u');
    if (re.test(html)) { html = html.replace(re, `$1<button class="gloss" data-codex="${id}">$2</button>`); used.add(id); }
  }
  return html;
}
function abrirCodex(id) {
  const c = CODEX[id]; if (!c) return; const t = c[LANG] || c.pt || c.en; let pg = 0;
  const m = $('#codex'); $('#cxImg').style.backgroundImage = `url("${c.image}")`; $('#cxEye').textContent = t.eyebrow || ''; $('#cxTitle').textContent = t.title;
  const cxp = (p) => esc(p).replace(/&lt;span class=&quot;gloss&quot; data-codex=&quot;([a-z0-9-]+)&quot;&gt;(.*?)&lt;\/span&gt;/g, '<button class="gloss" data-codex="$1">$2</button>').replace(/&lt;\/?(em|i|strong|b)&gt;/g, '');
  const draw = () => { $('#cxText').innerHTML = t.pages[pg].map((p) => `<p>${cxp(p)}</p>`).join(''); $('#cxPg').textContent = `${pg + 1} / ${t.pages.length}`; $('#cxPrev').disabled = pg === 0; $('#cxNext').disabled = pg === t.pages.length - 1; };
  $('#cxPrev').onclick = () => { pg--; draw(); }; $('#cxNext').onclick = () => { pg++; draw(); };
  draw(); m.classList.add('show'); A.tone(880, .5, 'sine', .03);
}
document.addEventListener('click', (e) => { const g = e.target.closest('.gloss'); if (g) { e.preventDefault(); abrirCodex(g.dataset.codex); } });
$('#cxClose').onclick = () => $('#codex').classList.remove('show');

// ---------------------------------------------------------------- Luz
let luzShown = st.luz;
function mudaLuz(d) {
  if (!d) return; st.luz = clamp(st.luz + d, 0, 100);
  d > 0 ? A.luzSobe() : A.luzDesce();
  // as veias reagem no instante da escolha
  const cl = document.body.classList, k = d > 0 ? 'luz-sobe' : 'luz-desce';
  cl.remove('luz-sobe', 'luz-desce'); void document.body.offsetWidth; cl.add(k);
  clearTimeout(mudaLuz.t); mudaLuz.t = setTimeout(() => cl.remove(k), 1700);
  // quando a luz muda de região do corpo, o nome da região aparece no centro (sem número)
  const r0 = regiao(st.luz - d), r1 = regiao(st.luz);
  if (r0 !== r1) { const c = document.createElement('div'); c.className = 'luzcentro ' + (d > 0 ? 'up' : 'down'); c.innerHTML = `<span>${esc(U('regioes')[r1])}</span>`; document.body.appendChild(c); setTimeout(() => c.remove(), 2200); }
}
function regiao(l) { return l < 8 ? 0 : l < 30 ? 1 : l < 50 ? 2 : l < 68 ? 3 : l < 85 ? 4 : 5; }
function tutorialLuz() {
  const t = document.createElement('div'); t.id = 'tutLuz';
  t.innerHTML = `<div class="tlcard"><svg class="tlsig" viewBox="0 0 60 60" aria-hidden="true"><path d="M30 4v52M30 18l-12-10M30 18l12-10M30 32l-16 8M30 32l16 8M30 44l-8 10M30 44l8 10"/></svg>
    <p class="tl1">${esc(U('tutLuz'))}</p><p class="tl2">${esc(U('tutLuz2'))}</p><button class="cta">${esc(U('tutOk'))}</button></div>`;
  document.body.appendChild(t); document.body.classList.add('tut-luz');
  requestAnimationFrame(() => t.classList.add('on'));
  const fecha = () => { t.classList.remove('on'); document.body.classList.remove('tut-luz'); setTimeout(() => t.remove(), 600); };
  t.onclick = fecha; setTimeout(fecha, 9000);
}
// veias douradas nas bordas: crescem com a Luz (stroke-dashoffset ligado a --luz)
(function veias() {
  let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const W = 1000, H = 1000; let d = '';
  let g = 0;
  const ramo = (x, y, ang, len, prof) => {
    let path = `M${x.toFixed(1)} ${y.toFixed(1)}`; const passos = 8 + Math.floor(rnd() * 4), seg = len / passos;
    for (let i = 0; i < passos; i++) {
      ang += (rnd() - .5) * .45; x += Math.cos(ang) * seg; y += Math.sin(ang) * seg; path += ` L${x.toFixed(1)} ${y.toFixed(1)}`;
      if (prof < 2 && i > 1 && rnd() < .3) ramo(x, y, ang + (rnd() < .5 ? -1 : 1) * (.45 + rnd() * .5), len * .42, prof + 1);
    }
    d += `<path pathLength="1" class="v${prof}" data-g="${g}" d="${path}"/>`;
  };
  // da borda esquerda e direita para dentro, e dos cantos de baixo para cima
  // grupos 0–3 e 8: lado esquerdo (o braço marcado); 4–7 e 9: lado direito
  for (let i = 0; i < 4; i++) { g = i; ramo(0, 120 + i * 230 + rnd() * 80, (rnd() - .5) * .7, 170 + rnd() * 90, 0); }
  for (let i = 0; i < 4; i++) { g = 4 + i; ramo(W, 100 + i * 230 + rnd() * 80, Math.PI + (rnd() - .5) * .7, 170 + rnd() * 90, 0); }
  g = 8; ramo(70, H, -Math.PI / 2 + .35, 200, 0); g = 9; ramo(W - 70, H, -Math.PI / 2 - .35, 200, 0);
  $('#veias').innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">${d}</svg>`;
  [0, 1, 2, 3, 8].forEach((k) => $('#veias').querySelectorAll(`path[data-g="${k}"]`).forEach((pp) => pp.classList.add('esq')));
})();
function drawLuz() {
  luzShown += (st.luz - luzShown) * .08;
  document.documentElement.style.setProperty('--luz', (luzShown / 100).toFixed(3));
  { const r = regiao(luzShown); if (r !== drawLuz.r) { drawLuz.r = r; $('#luzV').textContent = U('regioes')[r]; } }
  const cl = document.body.classList;
  cl.toggle('luz-alta', luzShown >= 60); cl.toggle('luz-baixa', luzShown <= 25);
  requestAnimationFrame(drawLuz);
}
function toast(t) { const el = document.createElement('div'); el.className = 'toast'; el.textContent = t; $('#toasts').appendChild(el); A.aviso(); setTimeout(() => el.classList.add('out'), 3600); setTimeout(() => el.remove(), 4400); }

// ---------------------------------------------------------------- estatísticas (Supabase)
function registrar(escolha, opcao) {
  fetch(`${SUPA.url}/rest/v1/livro_escolhas?on_conflict=sessao,capitulo,escolha`, {
    method: 'POST', headers: { apikey: SUPA.key, 'Content-Type': 'application/json', Prefer: 'resolution=ignore-duplicates,return=minimal' },
    body: JSON.stringify({ capitulo: L.id, escolha, opcao, sessao: st.sessao }),
  }).catch(() => {});
}
async function estatisticas() {
  try {
    const r = await fetch(`${SUPA.url}/rest/v1/rpc/livro_estatisticas`, { method: 'POST', headers: { apikey: SUPA.key, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_capitulo: L.id }) });
    return r.ok ? r.json() : [];
  } catch (e) { return []; }
}

// ---------------------------------------------------------------- a língua de sensação do Aheryn
// Pensamentos sobem e, se o leitor não faz nada, afundam sozinhos (o Aheryn contém).
// Segurar um pensamento é segui-lo: ele acende as veias e o texto se abre. O corpo às vezes trai sozinho.
const camada = document.createElement('div'); camada.id = 'pensa'; document.body.appendChild(camada);
const ESTADOS = { seco: 20000, companhia: 20000, alerta: 20000, bebendo: 2200, bebado: 3000, ressaca: 1400 };
function estadoDe(i) { let k = i; while (k > 0 && !P[k].estado) k--; return (P[k] && P[k].estado) || 'seco'; }
function posPensa(seed) {
  const r = (n) => { const x = Math.sin(seed * 9301 + n * 49297) * 10000; return x - Math.floor(x); };
  const retrato = matchMedia('(max-width: 820px), (orientation: portrait)').matches;
  if (document.body.classList.contains('escuro') && P[st.i].dias) return { x: retrato ? 50 : 46 + r(1) * 8, y: 34 + r(2) * 4 }; // v48: na abertura, sempre no mesmo lugar, para o olho não caçar
  if (retrato) return document.body.classList.contains('escuro') ? { x: 45 + r(1) * 10, y: 26 + r(2) * 30 } : { x: 45 + r(1) * 10, y: 14 + r(2) * 18 };
  const dir = document.body.classList.contains('lado-dir');
  return { x: (dir ? 8 : 54) + r(1) * 26, y: 18 + r(2) * 46 };
}
function sensacao(p, dir) {
  camada.innerHTML = '';
  const e = estadoDe(st.i); document.body.dataset.estado = e; if (A.ctx) A.filtro(ESTADOS[e] || 20000);
  const cl = document.body.classList;
  cl.toggle('escuro', !!p.escuro); cl.remove('nos-dias', 'dias-fim', 'luz-on'); cl.toggle('marcado', !!st.f.marcado);
  if (!p.apagar) { cl.remove('veias-cheias', 'fim-escuro'); document.querySelectorAll('#veias path.off, #veias path.teima').forEach((x) => x.classList.remove('off', 'teima')); }
  txt.classList.remove('espera');
  if (p.antes && !st.feitos['an:' + p.id]) {
    txt.classList.add('espera');
    timers.push(setTimeout(() => A.ctx && A[p.antes.som] && A[p.antes.som](), p.antes.somEm || 250));
    timers.push(setTimeout(() => { txt.classList.remove('espera'); st.feitos['an:' + p.id] = 1; salvar(); }, p.antes.ms));
  }
  (p.ecos || []).forEach((x) => timers.push(setTimeout(() => A.ctx && A[x.som] && A[x.som](), x.ms)));
  (p.pensa || []).forEach((th, k) => {
    const feito = st.feitos['pe:' + th.id];
    if (feito === 'seguiu') { if (th.mais) timers.push(setTimeout(() => txt.insertAdjacentHTML('beforeend', pHTML(tr(th.mais), 'pensado')), 60)); return; }
    if (feito) return;
    if ((th.luzMin && st.luz < th.luzMin) || (th.luzMax && st.luz > th.luzMax)) return;
    timers.push(setTimeout(() => { if (P[st.i] === p) sobePensa(th, k); }, (th.atraso || 2500) + (p.antes && !st.feitos['an:' + p.id] ? p.antes.ms * 0 : 0)));
  });
  if (p.trai && dir > 0 && !st.feitos['tr:' + p.id]) timers.push(setTimeout(() => { if (P[st.i] === p) { st.feitos['tr:' + p.id] = 1; salvar(); traicao(p.trai); } }, p.trai.atraso || 2000));
  if (p.titulo && dir >= 0) timers.push(setTimeout(() => { if (P[st.i] === p) mostraTitulo(p.titulo.nivel); }, p.titulo.atraso || 3000));
  if (p.mente && !st.feitos['mt:' + p.id]) timers.push(setTimeout(() => mente(p), 30));
  else if (p.mente) timers.push(setTimeout(() => menteFim(p, st.escolhas.mente), 40));
  if (p.dias && !st.feitos['dias:' + p.id]) timers.push(setTimeout(() => dias(p), 30));
  if (p.conter && !st.feitos['ct2:' + p.id]) timers.push(setTimeout(() => conter(p), 30));
  else if (p.conter) timers.push(setTimeout(() => { const l = linhaConter(); if (l) txt.children[0] && txt.children[0].insertAdjacentHTML('afterend', pHTML(tr(l))); marcaEspera(); }, 40));
}
function sobePensa(th, k, cb) {
  const el = document.createElement('div'); el.className = 'pensa'; el.tabIndex = 0; el.setAttribute('role', 'button'); // v48: div, porque agora leva um botão dentro
  const ensina = !st.feitos.dicaPensa && !th.prende; // v48: o primeiro pensamento ensina e nunca some sozinho
  el.innerHTML = `<span>${esc(tr(th.t))}</span>` + `<div class="pensa-pe"><small class="pensa-dica">${esc(U('dicaSegure'))}</small><button type="button" class="pensa-larga">${esc(U('descartar'))}</button></div>`
    + (ensina ? `<div class="pensa-tut">${U('tutPensa').map((x) => `<p>${esc(x)}</p>`).join('')}</div>` : '');
  if (ensina) el.classList.add('ensina');
  else if (!st.feitos.dicaPassa && P[st.i].dias) { st.feitos.dicaPassa = 1; el.insertAdjacentHTML('beforeend', `<div class="pensa-tut"><p>${esc(U('tutPassa'))}</p></div>`); } // v49: uma regra por vez
  const pos = posPensa(k + th.id.length * 7); el.style.left = pos.x + '%'; el.style.top = pos.y + '%';
  camada.appendChild(el); A.ctx && A.sobe();
  // v36: nunca nascer em cima de outro pensamento ainda na tela
  const outros = [...camada.querySelectorAll('.pensa')].filter((o) => o !== el && !o.classList.contains('contido') && !o.classList.contains('seguido'));
  const bate = () => { const a = el.getBoundingClientRect(); return outros.some((o) => { const b = o.getBoundingClientRect(); return a.left < b.right + 12 && b.left < a.right + 12 && a.top < b.bottom + 12 && b.top < a.bottom + 12; }); };
  for (let n = 1; n <= 24 && outros.length && bate(); n++) { const q = posPensa(k + th.id.length * 7 + n * 13); el.style.left = q.x + '%'; el.style.top = q.y + '%'; }
  let raf = 0, t0 = 0, fim = false;
  const vida = Math.max(th.vida || 7500, 6000 + tr(th.t).length * 85); // v48: tempo de ler com calma, pelo tamanho da frase
  if (th.voz) A.ctx && A.narrate(vozUrl(th.voz), null, true);
  // v45: enquanto o dedo segura, o tempo do pensamento para; ao soltar, ele continua de onde parou, com uma folga para tentar de novo
  let morre = 0, some = 0, resta = vida, desde = 0, preso = false;
  const corre = (ms) => { clearTimeout(morre); clearTimeout(some); el.classList.remove('indo'); if (ensina) return; some = setTimeout(() => el.classList.add('indo'), Math.max(0, ms - 3500)); resta = ms; desde = performance.now(); morre = setTimeout(acaba, ms); };
  const aprendeu = () => { clearTimeout(morre); clearTimeout(some); if (ensina) st.feitos.dicaPensa = 1; };
  const acaba = () => { if (fim || !el.isConnected) return; fim = true; aprendeu(); cancelAnimationFrame(raf); el.classList.add('contido'); st.feitos['pe:' + th.id] = 'conteve'; salvar(); Olhos.fim('conteve'); if (th.luzSolta) { mudaLuz(th.luzSolta); A.ctx && A.apaga(); } if (th.vozCortar) fala(th.vozCortar); setTimeout(() => el.remove(), 1600); fimCb('conteve'); };
  corre(vida);
  let avisou = false; const fimCb = (r) => { if (avisou) return; avisou = true; cb && cb(r); };
  const segue = () => {
    if (fim) return; fim = true; aprendeu(); cancelAnimationFrame(raf); el.classList.remove('indo'); el.classList.add('seguido');
    Olhos.fim('seguiu'); st.feitos['pe:' + th.id] = 'seguiu'; registrar('pensa:' + th.id, 'seguiu'); salvar(); if (th.vozSeguir) fala(th.vozSeguir);
    mudaLuz(th.luz || 4);
    if (th.vozMais) setTimeout(() => falaFila(th.vozMais), 900);
    if (th.mais) setTimeout(() => { txt.insertAdjacentHTML('beforeend', pHTML(tr(th.mais), 'novo pensado')); panel.scrollTop = panel.scrollHeight; }, 700);
    if (th.prende) setTimeout(() => { document.body.classList.add('prende'); A.ctx && A.prende(); setTimeout(() => document.body.classList.remove('prende'), 2400); }, 1500);
    setTimeout(() => el.remove(), 1500); fimCb('seguiu');
  };
  const anda = () => { const q = Math.min(1, (performance.now() - t0) / 1100); el.style.setProperty('--k', q.toFixed(3)); if (q >= 1) return segue(); raf = requestAnimationFrame(anda); };
  el.addEventListener('pointerdown', (ev) => { if (fim) return; ev.preventDefault(); if (!preso) { preso = true; resta -= performance.now() - desde; clearTimeout(morre); clearTimeout(some); el.classList.remove('indo'); Olhos.segura(true); } cancelAnimationFrame(raf); t0 = performance.now(); el.classList.add('segura'); raf = requestAnimationFrame(anda); });
  const solta = () => { if (fim || !preso) return; preso = false; Olhos.segura(false); corre(Math.max(resta, 5000)); cancelAnimationFrame(raf); el.classList.remove('segura');
    // v29: o toque curto responde (o anel enche um pouco e volta), para o jogador descobrir que segurar faz alguma coisa
    const k0 = parseFloat(el.style.getPropertyValue('--k')) || 0; el.style.setProperty('--k', Math.max(k0, .33).toFixed(2)); clearTimeout(el._volta); el._volta = setTimeout(() => { if (!fim) el.style.setProperty('--k', '0'); }, 280); };
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => el.addEventListener(ev, solta));
  el.addEventListener('contextmenu', (ev) => ev.preventDefault());
  const larga = el.querySelector('.pensa-larga');
  larga.addEventListener('pointerdown', (ev) => ev.stopPropagation()); larga.onclick = (ev) => { ev.stopPropagation(); if (P[st.i].dias) A.stopNarr(); acaba(); }; // v49: apagar cala a voz
  larga.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); if (!ev.repeat) acaba(); } });
  el.addEventListener('keydown', (ev) => { if ((ev.key === 'Enter' || ev.key === ' ') && !fim) { ev.preventDefault(); ev.stopPropagation(); if (!ev.repeat) segue(); } });
}
// v46: a abertura pelos olhos dele. O último gole, o escuro, e depois um piscar por dia, com a cabana cada vez mais nítida.
// segurar um pensamento abre os olhos e doura a cabana; deixar passar fecha os olhos e esfria tudo.
const Olhos = (() => {
  let el = null, base = .4, ts = [];
  const depois = (ms, fn) => ts.push(setTimeout(() => el && fn(), ms));
  const abre = (v) => el && el.style.setProperty('--ab', v), ouro = (v) => el && el.style.setProperty('--ouro', v);
  const DIAS = ['dia', 'noite', 'cedo', 'dia', 'noite', 'cedo', 'noite', 'dia', 'cedo'];
  const cena = (k) => { // k: 1 a 9 · o borrão e a imagem dobrada somem com os dias
    const n = Math.max(0, 1 - (k - 1) / 6); el.dataset.hora = DIAS[k - 1] || 'dia';
    el.style.setProperty('--borra', (n * 7).toFixed(1) + 'px'); el.style.setProperty('--dobra', (n * .45).toFixed(2)); base = .32 + k * .045;
  };
  return {
    get on() { return !!el; },
    monta(O) {
      this.sai(true); el = document.createElement('div'); el.id = 'olhos'; el.setAttribute('aria-hidden', 'true');
      const im = (k, u) => `<i class="ol-im ol-${k}" style="background-image:url('${isrc(u)}')"></i>`;
      el.innerHTML = `<div class="ol-sala">${im('dia', O.dia)}${im('cedo', O.cedo)}<b class="ol-dobra">${im('dia', O.dia)}${im('cedo', O.cedo)}</b></div><div class="ol-ouro"></div><div class="ol-pe"></div>
        <svg class="ol-p ol-c" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0H100V100Q50 40 0 100Z"/></svg><svg class="ol-p ol-b" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 100H100V0Q50 60 0 0Z"/></svg>`;
      document.body.insertBefore(el, document.getElementById('fx')); cena(1);
    },
    // v49: o prólogo. Três frases, três imagens: o gole, a luz na pele, a luz vista de longe. Um toque passa para a próxima.
    prologo(O, fim) {
      const g = document.createElement('div'); g.className = 'ol-pro';
      g.innerHTML = O.prologo.map((x) => `<div class="ol-q ol-q-${x.cena}" ${x.img || x.cena === 'gole' ? `style="background-image:url('${isrc(x.img || O.poster)}')"` : ''}></div>`).join('') + `<p class="ol-fala"></p><small class="ol-pula">${esc(U(IS_TOUCH ? 'pular' : 'pularPc'))}</small>`;
      const v = document.createElement('video'); v.muted = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.src = vsrc(O.gole); g.querySelector('.ol-q-gole').appendChild(v); el.appendChild(g); v.play().catch(() => {});
      const qs = [...g.querySelectorAll('.ol-q')], leg = g.querySelector('.ol-fala'); let k = -1, h = 0, desde = 0, foi = false;
      const vai = () => {
        clearTimeout(h); if (foi || !el) return; k++; desde = performance.now();
        if (k >= O.prologo.length) { foi = true; this._larga(); g.classList.add('sai'); return depois(1500, () => { g.remove(); fim(); }); }
        const x = O.prologo[k], meu = k; qs.forEach((q, n) => q.classList.toggle('on', n === k)); leg.classList.remove('on');
        if (k === 0) { depois(500, () => A.ctx && A.sfx('gole', .7)); } else if (k === 1) A.ctx && A.luzSobe();
        const arma = (ms) => { clearTimeout(h); h = setTimeout(vai, ms); ts.push(h); };
        depois(k ? 700 : 1700, () => { if (k !== meu) return; leg.textContent = tr(x.t); leg.classList.add('on'); fala(x.voz); });
        arma((k ? 700 : 1700) + 2600 + tr(x.t).length * 65); // sem voz: tempo de ler
        if (A.ctx) A.buf(vozUrl(x.voz)).then((b) => { if (b && k === meu && !foi) arma(Math.max(400, (k ? 700 : 1700) + b.duration * 1000 + 1500 - (performance.now() - desde))); }); // com voz: ela acaba, e um respiro
      };
      const toca = () => { if (performance.now() - desde > 500) vai(); };
      const tecla = (e) => { if (['Enter', ' ', 'ArrowRight'].includes(e.key) && !e.repeat) toca(); };
      this._larga = () => { removeEventListener('pointerdown', toca); removeEventListener('keydown', tecla); };
      depois(300, () => { addEventListener('pointerdown', toca); addEventListener('keydown', tecla); }); depois(60, vai);
    },
    dia(k) { if (!el) return; abre(0); ouro(0); el.classList.remove('frio'); depois(k === 1 ? 60 : 950, () => { cena(k); abre(base); }); },
    segura(sim) { if (!el) return; el.classList.toggle('presa', sim); abre(sim ? .92 : base); ouro(sim ? .5 : 0); },
    fim(r) { if (!el) return; el.classList.remove('presa'); if (r === 'seguiu') { abre(1); ouro(.75); } else { ouro(0); el.classList.add('frio'); abre(.06); } },
    escapa() { if (!el) return; cena(9); el.classList.remove('frio'); abre(1.05); ouro(1); depois(2400, () => ouro(.12)); },
    parado() { if (!el) return; cena(9); abre(1.05); ouro(.12); },
    sai(ja) { ts.forEach(clearTimeout); ts = []; if (this._larga) this._larga(); if (!el) return; const e = el; el = null; if (ja) return e.remove(); e.classList.add('sai'); setTimeout(() => e.remove(), 1400); },
  };
})();
// v35: os nove dias. Um risco por dia no pé da tela, um pensamento por dia; segurar acende, deixar passar contém.
function dias(p) {
  const D = p.dias, rs = document.createElement('div'); rs.className = 'riscos';
  rs.innerHTML = '<i></i>'.repeat(D.total); camada.appendChild(rs);
  document.body.classList.add('nos-dias'); // v48: durante os dias, só a última frase fica na página; no fim, a luz que escapa e a saída
  let k = 0, fechou = false, pulou = false; const vez = (dias.vez = (dias.vez || 0) + 1); // v36: se a página renderizar de novo, a fila antiga para
  const proximo = () => {
    if (P[st.i] !== p || fechou || dias.vez !== vez) return;
    if (A.narr && !pulou) return timers.push(setTimeout(proximo, 300)); pulou = false; // v49: a voz acaba antes do próximo dia
    if (k >= D.total) return fecha();
    rs.children[k].classList.add('on'); k++; Olhos.dia(k); const th = D.lista.find((x) => x.dia === k);
    if (A.ctx) A.tone(660, .25, 'sine', .025, 0, .9);
    if (!th) return timers.push(setTimeout(proximo, 2300)); // v49: um dia que passa em branco
    if (st.feitos['pe:' + th.id]) return timers.push(setTimeout(proximo, 250));
    // v48: sem pressa. Quem seguiu um pensamento ganha tempo de ler a frase nova; um toque pula essa espera
    timers.push(setTimeout(() => { if (P[st.i] === p) sobePensa(th, k * 3, (r) => {
      if (r !== 'seguiu' || !th.mais) return timers.push(setTimeout(proximo, 700));
      let foi = false; const vai = () => { if (foi) return; foi = true; removeEventListener('pointerdown', toque); proximo(); }; const toque = () => { pulou = true; vai(); };
      timers.push(setTimeout(() => addEventListener('pointerdown', toque, { once: true }), 1500)); timers.push(setTimeout(vai, 3200 + tr(th.mais).length * 70));
    }); }, 1500));
  };
  const fecha = () => {
    if (fechou) return; fechou = true;
    const contidos = D.lista.filter((t) => st.feitos['pe:' + t.id] === 'conteve').length;
    st.feitos['dias:' + p.id] = 1; st.f.diasContidos = contidos === D.lista.length; st.f.diasSeguidos = D.lista.length - contidos;
    registrar('dias', String(D.lista.length - contidos)); salvar();
    const ok = () => P[st.i] === p && dias.vez === vez;
    timers.push(setTimeout(() => { if (ok()) document.body.classList.add('dias-fim'); }, D.escapa ? 1600 : 0));
    // v37: no nono dia a luz escapa, para todo jogador. É ela que traz os Tacets até o Glaciar.
    const E = D.escapa ? 7000 : 0;
    if (D.escapa) {
      timers.push(setTimeout(() => { if (ok()) { Olhos.escapa(); escapaLuz(); } }, 500));
      timers.push(setTimeout(() => { if (ok()) { appendParas([D.escapa]); fala(D.vozEscapa); } }, 1700));
    }
    timers.push(setTimeout(() => A.ctx && A.frasco(), 500 + E));
    timers.push(setTimeout(() => { if (ok()) { mostraTitulo(1); if (D.eco) A.eco(D.eco.src, D.eco); } }, 1500 + E));
    timers.push(setTimeout(() => { if (!ok()) return; rs.classList.add('sai'); appendParas(D.saida); fala(D.vozSaida); setNext(true); }, 4200 + E));
  };
  if (!p.olhos) return void timers.push(setTimeout(proximo, D.atraso || 2000));
  const comeca = () => { if (P[st.i] !== p || dias.vez !== vez) return; txt.classList.remove('espera'); rs.classList.remove('oculto'); document.body.classList.add('luz-on'); setTimeout(() => P[st.i] === p && fala(D.vozTexto), 500); timers.push(setTimeout(proximo, D.atraso || 2000)); };
  Olhos.monta(p.olhos);
  if (st.feitos['gole:' + p.id]) return comeca();
  txt.classList.add('espera'); rs.classList.add('oculto');
  Olhos.prologo(p.olhos, () => { st.feitos['gole:' + p.id] = 1; salvar(); comeca(); });
}
// ---------------------------------------------------------------- v38: biblioteca de efeitos de tela
// geada: o frio dela nas bordas · golpe: impacto · corta: pensamento interrompido · soletra: letra a letra · oscila: a memória não confere
function camadaFx(id) { let el = document.getElementById(id); if (!el) { el = document.createElement('div'); el.id = id; document.body.appendChild(el); } return el; }
function geada(modo, ms) {
  camadaFx('geada'); const cl = document.body.classList;
  clearTimeout(geada.t);
  if (modo === 'vem') { cl.remove('geada-some', 'geada-recua', 'geada-passa'); cl.add('geada'); A.ctx && A.geada(); if (ms) geada.t = setTimeout(() => geada('some'), ms); }
  else if (modo === 'recua') { cl.add('geada-recua'); geada.t = setTimeout(() => cl.remove('geada', 'geada-recua'), 2600); }
  else if (modo === 'passa') { cl.remove('geada', 'geada-recua', 'geada-some'); void document.body.offsetWidth; cl.add('geada-passa'); A.ctx && A.geada(); geada.t = setTimeout(() => cl.remove('geada-passa'), 3400); }
  else { cl.add('geada-some'); geada.t = setTimeout(() => cl.remove('geada', 'geada-some'), 700); }
}
function golpe() {
  const cl = document.body.classList; cl.remove('golpe'); void document.body.offsetWidth; cl.add('golpe');
  A.ctx && A.golpe(); if (navigator.vibrate) try { navigator.vibrate(60); } catch (e) {}
  setTimeout(() => cl.remove('golpe'), 420);
}
const achaPar = (t) => [...txt.children].find((el) => el.textContent.trim() === t);
function efeitosPagina(p, dir) {
  const cl = document.body.classList;
  if (!p.geada && cl.contains('geada')) geada('some');
  cl.toggle('frestas', !!(p.frestasSe && p.frestasSe(st)));
  const depois = (ms, fn) => timers.push(setTimeout(() => { if (P[st.i] === p) fn(); }, ms));
  if (p.geada && dir >= 0 && (!p.geada.se || p.geada.se(st))) depois(p.geada.ms || 0, () => geada(p.geada.modo || 'vem', p.geada.dur));
  if (p.golpe && dir > 0 && (!p.golpe.se || p.golpe.se(st))) depois(p.golpe.ms || 0, golpe);
  // os efeitos de texto rodam depois que o texto da página foi montado
  depois(30, () => {
    (p.corta || []).forEach((c) => { const a = tr(c.a), b = tr(c.b), el = achaPar(a + ' ' + b); if (!el) return;
      el.innerHTML = `<span class="corta-a">${esc(a)}</span> <span class="corta-b">${esc(b)}</span>`;
      if (dir < 0) { el.classList.add('cortado'); return; }
      timers.push(setTimeout(() => el.classList.add('cortado'), c.ms || 2200)); });
    (p.soletra || []).forEach((t) => { const el = achaPar(tr(t)); if (!el || dir < 0) return; const s = el.textContent; el.textContent = '';
      [...s].forEach((ch, k) => timers.push(setTimeout(() => { el.textContent += ch; }, 500 + k * 170))); });
    (p.oscila || []).forEach((o) => { const a = tr(o.a), b = tr(o.b); const el = [...txt.children].find((x) => x.textContent.includes(a)); if (!el) return;
      el.innerHTML = el.innerHTML.replace(esc(a), `<span class="oscila" data-b="${esc(b)}">${esc(a)}</span>`);
      const sp = el.querySelector('.oscila'); timers.push(setTimeout(() => { sp.textContent = b; sp.classList.add('troca'); }, o.ms || 2600));
      timers.push(setTimeout(() => { sp.textContent = a; sp.classList.remove('troca'); }, (o.ms || 2600) + 420)); });
  });
}

// v37: a luz escapa (abertura). Um clarão dourado no escuro, as veias no máximo, e a luz descendo devagar.
function escapaLuz() {
  let el = document.getElementById('escapa'); if (!el) { el = document.createElement('div'); el.id = 'escapa'; document.body.appendChild(el); }
  const cl = document.body.classList; cl.remove('escapa', 'trai'); void document.body.offsetWidth; cl.add('escapa', 'trai');
  A.ctx && A.escapa(); if (navigator.vibrate) try { navigator.vibrate([40, 60, 120]); } catch (e) {}
  setTimeout(() => cl.remove('trai'), 2600); setTimeout(() => cl.remove('escapa'), 4200);
}
// o corpo trai: as veias sobem sem o leitor fazer nada
function traicao(t) {
  const cl = document.body.classList; cl.remove('trai'); void document.body.offsetWidth; cl.add('trai');
  A.ctx && A.trai(); if (t.luz) mudaLuz(t.luz);
  setTimeout(() => cl.remove('trai'), 2600);
}
// o Título: um verso na língua morta, cada vez menos borrado. Nunca traduzido aqui.
function mostraTitulo(nivel) {
  const el = document.createElement('div'); el.className = 'titulo-pensa n' + nivel;
  el.textContent = 'Aeth-vorunda, sæl’aeth mor’ilenne';
  camada.appendChild(el); A.ctx && A.tone(220, 3, 'sine', .03, 0, 1.01); if (nivel >= 3) setTimeout(() => fala('titulo-verso'), 500);
  setTimeout(() => el.classList.add('sai'), 5200); setTimeout(() => el.remove(), 7000);
}
// o compasso: os pensamentos que o leitor guardou nos goles voltam enquanto ele conta os passos.
// Agora é preciso contê-los com um toque, antes que acendam.
function linhaConter() {
  const g = st.guardados || [], n = st.f.acesosCompasso || 0;
  if (!st.feitos['ct2:' + P[st.i].id]) return null;
  if (!g.length) return 'Nenhum pensamento veio atrapalhar: tinha afogado todos na noite anterior. Isto a bebida não alcançava.';
  if (!n) return 'O que eu não tinha afogado na noite anterior escolheu aquela hora para voltar. Apaguei uma lembrança de cada vez, antes que chegasse aos pulsos.';
  return 'O que eu não tinha afogado na noite anterior escolheu aquela hora para voltar, e nem tudo apagou a tempo. Senti os pulsos quentes.';
}
function conter(p) {
  const ps = [...txt.children], m = p.conter.mostra || 1;
  ps.slice(m).forEach((el) => { el.style.display = 'none'; });
  const g = (st.guardados || []).slice(0, 4); let acesos = 0, k = 0;
  let passo = 0; const ritmo = () => { if (P[st.i] !== p) return; A.ctx && A.passo(); bate(); passo++; timers.push(setTimeout(ritmo, passo % 3 === 0 ? 1250 : 520)); };
  timers.push(setTimeout(ritmo, 900));
  const proximo = () => {
    if (P[st.i] !== p) return;
    if (k >= g.length) return timers.push(setTimeout(fecha, 1600));
    const t = g[k++]; const el = document.createElement('button'); el.className = 'pensa sozinho'; el.type = 'button';
    el.innerHTML = `<span>${esc(tr(t))}</span>` + (k === 1 ? `<small class="pensa-dica">${esc(U('dicaApaga'))}</small>` : ''); const pos = posPensa(k * 3 + 1); el.style.left = pos.x + '%'; el.style.top = pos.y + '%';
    camada.appendChild(el); A.ctx && A.sobe();
    let fim = false; const t0 = performance.now(), dur = 3400;
    const cresce = () => { if (fim) return; const q = Math.min(1, (performance.now() - t0) / dur); el.style.setProperty('--k', q.toFixed(3));
      if (q >= 1) { fim = true; acesos++; el.classList.add('seguido'); traicao({}); /* v29: o que acende no compasso traz os Tacets mais cedo (tempo do hino), não Luz */ setTimeout(() => el.remove(), 1400); timers.push(setTimeout(proximo, 900)); return; }
      requestAnimationFrame(cresce); };
    requestAnimationFrame(cresce);
    el.addEventListener('pointerdown', (ev) => { ev.preventDefault(); if (fim) return; fim = true; el.classList.add('contido'); A.ctx && A.apaga(); setTimeout(() => el.remove(), 1400); timers.push(setTimeout(proximo, 700)); });
  };
  const fecha = () => {
    if (P[st.i] !== p) return;
    st.f.acesosCompasso = acesos; st.feitos['ct2:' + p.id] = 1; registrar('compasso', String(acesos)); salvar();
    ps.slice(m).forEach((el, j) => { el.style.display = ''; el.classList.add('novo'); el.style.animationDelay = (j * .4) + 's'; });
    const l = linhaConter(); if (l && ps[0]) ps[0].insertAdjacentHTML('afterend', pHTML(tr(l), 'novo'));
    marcaEspera();
    setNext(true);
  };
  timers.push(setTimeout(proximo, g.length ? 1800 : 2600));
}
// a mente agitada (v25): os pensamentos sobem sozinhos, vozes por cima de vozes, e a luz sobe junto.
// Só um gesto cala tudo: respirar e silenciar, como ele aprendeu. Quanto mais o leitor espera, mais ouve, e mais brilha.
function mente(p) {
  const M = p.mente, fios = M.fios.filter((f) => !f.se || f.se(st)), meus = [], fontes = [], frags = [];
  let n = 0, fim = false, t0 = 0;
  const later = (fn, ms) => { const h = setTimeout(fn, ms); meus.push(h); timers.push(h); };
  const toca = async (nome, vol, rate = 1) => {
    if (!A.ctx || fim) return; const b = await A.buf(vozUrl(nome)); if (!b || fim || P[st.i] !== p) return;
    const s = A.ctx.createBufferSource(); s.buffer = b; s.playbackRate.value = rate;
    const g = A.ctx.createGain(); g.gain.value = vol; const pan = A.ctx.createStereoPanner ? A.ctx.createStereoPanner() : null;
    if (pan) { pan.pan.value = (Math.random() * 1.4) - .7; s.connect(g); g.connect(pan); pan.connect(A.master); } else { s.connect(g); g.connect(A.master); }
    s.start(); fontes.push({ s, g }); A.vozes = (A.vozes || []).concat(s);
  };
  const frag = (t, cls, seed) => {
    const el = document.createElement('div'); el.className = 'pensa sozinho mente-frag ' + cls;
    el.innerHTML = `<span>${esc(tr(t))}</span>`;
    const r = (k) => { const x = Math.sin(seed * 9301 + k * 49297) * 10000; return x - Math.floor(x); };
    const retrato = matchMedia('(max-width: 820px), (orientation: portrait)').matches;
    el.style.left = (retrato ? 38 + r(1) * 24 : (document.body.classList.contains('lado-dir') ? 18 + r(1) * 30 : 55 + r(1) * 30)) + '%';
    el.style.top = (retrato ? 8 + r(2) * 40 : 12 + r(2) * 58) + '%';
    if (cls === 'principal') frags.forEach((x) => x.classList.contains('principal') && x.classList.add('antigo'));
    camada.appendChild(el); frags.push(el); return el;
  };
  if (A.ctx) M.fios.concat(M.murmurios).forEach((f) => A.buf(vozUrl(f.voz)));
  txt.insertAdjacentHTML('beforeend', `<div class="mente"><p class="mente-alerta">${esc(tr(M.alerta))}</p><button class="cta mente-btn">${esc(tr(M.botao))}</button></div>`);
  const box = txt.querySelector('.mente'); box.style.display = 'none';
  const comeca = () => {
    if (P[st.i] !== p) return; t0 = performance.now(); box.style.display = ''; panel.scrollTop = panel.scrollHeight;
    box.querySelector('.mente-btn').onclick = () => acaba('calou');
    fios.forEach((f, k) => later(() => {
      n++; mudaLuz(3); A.ctx && A.sobe(); frag(f.t, 'principal', k * 5 + 3);
      if (f.pedra) st.f.pensouPedra = true;
      toca(f.voz, .95); document.body.style.setProperty('--agita', Math.min(1, n / fios.length).toFixed(2));
      if (n === M.limite) traicao({});
    }, f.ms));
    let m = 0; const murmura = () => {
      if (fim || P[st.i] !== p) return; const el = (performance.now() - t0) / 1000;
      const mu = M.murmurios[m++ % M.murmurios.length];
      const fr = frag(mu.t, 'murmurio', m * 7 + 11); setTimeout(() => fr.classList.add('some'), 2600); setTimeout(() => fr.remove(), 3800);
      toca(mu.voz, Math.min(.75, .25 + el * .025), .94 + Math.random() * .12);
      later(murmura, Math.max(700, 2600 - el * 90));
    };
    later(murmura, 2000);
    later(() => acaba('nunca'), M.fim);
  };
  const acaba = (modo) => {
    if (fim) return; fim = true; meus.forEach(clearTimeout);
    const agora = A.ctx ? A.ctx.currentTime : 0;
    fontes.forEach(({ s, g }) => { try { g.gain.setTargetAtTime(0, agora, .25); s.stop(agora + 1.2); } catch (e) {} });
    document.body.style.removeProperty('--agita');
    if (modo === 'nunca') traicao({ luz: 4 }); else { A.ctx && A.apaga(); }
    frags.forEach((el) => { el.classList.add(modo === 'nunca' ? 'seguido' : 'contido'); setTimeout(() => el.remove(), 1500); });
    const visto = modo === 'nunca' || n >= M.limite;
    st.f.naoVisto = !visto;
    if (st.f.pensouPedra && !st.f.viu_pedra) st.f.dicaPedra = true;
    const res = modo === 'nunca' ? 'nunca' : visto ? 'tarde' : 'cedo';
    st.escolhas.mente = res; st.feitos['mt:' + p.id] = 1; registrar('mente', res); salvar();
    box.remove(); menteFim(p, res); setNext(true);
  };
  // v49 (C1): as vozes só sobem depois que o leitor terminou o parágrafo e tocou em Continuar
  txt.insertAdjacentHTML('beforeend', `<div class="mente mente-antes"><button class="cta">${esc(U('continuar'))}</button></div>`);
  const antes = txt.querySelector('.mente-antes'); antes.querySelector('button').onclick = () => { antes.remove(); A.stopNarr(); apagaPartes(); const nb = $('#narr'); if (nb) nb.classList.remove('on'); later(comeca, 700); };
}
function menteFim(p, res) {
  const M = p.mente; if (!res || txt.querySelector('.mente-res')) return;
  const l = [M[res]]; if (st.f.dicaPedra && !st.f.viu_pedra) l.push(M.dica);
  l.forEach((t, k) => { txt.insertAdjacentHTML('beforeend', pHTML(tr(t), 'novo mente-res')); txt.lastElementChild.style.animationDelay = (k * .5) + 's'; });
  panel.scrollTop = panel.scrollHeight;
}
// o fim: o leitor apaga a luz do Aheryn, uma linha de cada vez
function renderApagar(p) {
  const ps = [...txt.children]; const cl = document.body.classList;
  if (st.feitos['ap:' + p.id]) { cl.add('fim-escuro'); return true; }
  cl.add('veias-cheias');
  ps.slice(1).forEach((el) => { el.style.display = 'none'; });
  const esq = new Set([0, 1, 2, 3, 8]);
  let grupos = [9, 4, 5, 6, 7, 8, 0, 1, 2, 3].filter((x) => !(st.f.marcado && esq.has(x)));
  const teima = (st.guardados || []).length ? grupos[grupos.length - 1] : null;
  let vis = 1; const total = ps.length;
  box.innerHTML = `<button class="apagar-btn" aria-label="${esc(U('apagarA'))}"><svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 4v52M30 18l-12-10M30 18l12-10M30 32l-16 8M30 32l16 8M30 44l-8 10M30 44l8 10"/></svg></button>`;
  const btn = box.querySelector('.apagar-btn');
  const apagaGrupo = (x) => document.querySelectorAll(`#veias path[data-g="${x}"]`).forEach((pp) => pp.classList.add('off'));
  btn.onclick = () => {
    A.ctx && A.apaga();
    const passos = Math.max(1, total - 1), porVez = Math.ceil(grupos.length / passos);
    grupos.splice(0, porVez).forEach((x) => { if (x !== teima) apagaGrupo(x); else grupos.push(x); });
    if (vis < total) { const el = ps[vis++]; el.style.display = ''; el.classList.add('novo'); panel.scrollTop = panel.scrollHeight; }
    if (vis >= total) {
      [...grupos].forEach((x) => { if (x !== teima) apagaGrupo(x); });
      if (teima != null) document.querySelectorAll(`#veias path[data-g="${teima}"]`).forEach((pp) => pp.classList.add('teima'));
      btn.remove(); st.feitos['ap:' + p.id] = 1; salvar();
      setTimeout(() => { cl.add('fim-escuro'); setNext(true); }, 1400);
    }
  };
  return false;
}

// ---------------------------------------------------------------- render de página
const txt = $('#ptext'), box = $('#choices'), btnNext = $('#next'), btnPrev = $('#prev'), panel = $('#page');
// v43 mobile: no retrato, a imagem ocupa o que sobra acima do painel de texto
if (window.ResizeObserver) new ResizeObserver(() => { document.body.style.setProperty('--painelH', Math.round(panel.getBoundingClientRect().height) + 'px'); }).observe(panel);
// v49: lembranças com peso (mem): no máximo quatro por tela, as mais importantes, na ordem do texto
const quatro = (list) => { const m = (list || []).filter((x) => x && x.mem && x.se(st)); if (m.length <= 4) return list; const fica = new Set(m.map((x, i) => [x, i]).sort((a, b) => a[0].mem - b[0].mem || a[1] - b[1]).slice(0, 4).map((x) => x[0])); return list.filter((x) => !x.mem || fica.has(x)); };
const paras = (list) => (quatro(list) || []).map((p) => (typeof p === 'string' ? p : (p.se(st) ? p.t : null))).filter(Boolean).map(tr);
const ehAug = (p) => { const f = p.replace(/^—\s*/, ''); return /[A-ZÀ-Ú]{2}/.test(f) && f === f.toUpperCase(); };
function pHTML(p, extra = '') { const dlg = p.startsWith('—'); return `<p class="${dlg ? 'dlg' : ''}${dlg && ehAug(p) ? ' aug' : ''} ${extra}">${linkify(p)}</p>`; }
let timers = [];
const clearTimers = () => { timers.forEach(clearTimeout); timers = []; };
const rotulo = (o) => (o.silencio ? U('silencioR') : tr(o.txt));

function render(dir = 1) {
  clearTimers(); A.stopNarr(); A.stopVozes && A.stopVozes();
  const p = P[st.i]; if (!p) return;
  setFundo(resolveFundo(p));
  if (!p.olhos) Olhos.sai(); else if (st.feitos['dias:' + p.id]) { Olhos.monta(p.olhos); Olhos.parado(); }
  if (A.ctx) {
    A.setZone(p.zona);
    if (p.som && dir > 0) A.once(p.som, .55);
    if (p.musicaSai) A.musicOut();
    if (!p.eco) A.ecoStop();
    { const sl = typeof p.silencio === 'function' ? p.silencio(st) : p.silencio; if (sl && dir > 0) A.silencio(sl); }
    if (p.eco && dir > 0) timers.push(setTimeout(() => { if (P[st.i] === p) A.eco(p.eco.src, p.eco); }, p.eco.ms || 0));
    if (p.passos) A.stepsOn(); else A.stepsOff();
    A.ambiente(p.amb || null);
    if (p.sfx && dir > 0) p.sfx.forEach(([n, ms, v]) => timers.push(setTimeout(() => { if (P[st.i] === p) A.sfx(n, v); }, ms)));
  }
  if (p.compasso) compasso(p);
  efeitosPagina(p, dir);
  document.body.dataset.zona = p.zona;
  sensacao(p, dir);
  // falas do Aheryn ligadas à página (uma vez por jogo, a não ser que a página peça de novo)
  if (p.falas && dir >= 0 && A.ctx) p.falas.forEach((f, k) => { const key = 'fala:' + p.id + ':' + k; if (st.feitos[key] || (f.se && !f.se(st))) return; timers.push(setTimeout(() => { if (P[st.i] !== p) return; st.feitos[key] = 1; falaFila(typeof f.n === 'function' ? f.n(st) : f.n); }, f.ms || 1500)); });
  { let k = st.i; while (k > 0 && !P[k].parte) k--; $('#parte').textContent = U('parte') + ' ' + (P[k].parte || 'I'); }
  const vis = P.filter(visivel), n = vis.indexOf(p) + 1; $('#pnum').textContent = `${contaTelas(vis.slice(0, n))}`; // v52: quadros da mesma cena contam como uma página só
  $('#prog').style.setProperty('--p', (n / vis.length).toFixed(3));
  panel.classList.remove('in'); void panel.offsetWidth; panel.classList.add('in');
  panel.classList.toggle('cartao', !!p.cartao); panel.classList.toggle('quadro', !!p.quadro); panel.classList.toggle('lembranca', !!p.lembranca);
  if (p.cartao) {
    const c = p.cartao;
    txt.innerHTML = `<div class="ct"><p class="ct-num">${U('parte')} ${c.num}</p><h2 class="ct-nome">${esc(tr(c.nome))}</h2><span class="ct-orn">✦</span>
      <blockquote class="ct-epi"><p>${esc(tr(c.epigrafe))}</p><cite>${esc(tr(c.fonte))}</cite></blockquote></div>`;
  } else txt.innerHTML = paras(p.texto).map((t, k) => pHTML(t, k === 0 && p.capitular ? 'cap' : '')).join('');
  txt.classList.remove('falando'); if (p.quadro && narrOf(p)) partes(p);
  box.innerHTML = ''; box.classList.remove('urgente');
  [...txt.children].forEach((el, k) => { el.style.animationDelay = (k * .35) + 's'; });
  const extras = $('#extras'); extras.innerHTML = '';
  // a gravação antiga (5 páginas) só existe em inglês; mostra pra todo mundo, só avisando quando é noutra língua da leitura
  const narracaoOk = !!narrOf(p);
  const narrTag = p.narracaoLang && p.narracaoLang !== LANG ? ` (${p.narracaoLang.toUpperCase()})` : '';
  if (narracaoOk) extras.insertAdjacentHTML('beforeend', `<button class="chip" id="narr"><i class="eq"></i>${U('ouvir')}${narrTag}</button>`);
  if (p.cena) extras.insertAdjacentHTML('beforeend', `<button class="chip" id="cena">${U('cena')}</button>`);
  if (narracaoOk) {
    ligaNarr(p);
    if (A.ctx && A.on && dir >= 0) { if (p.quadro) txt.classList.add('falando'); timers.push(setTimeout(() => { const b = $('#narr'); if (b && P[st.i] === p && !A.narr) b.click(); }, p.vozAtraso || 700)); }
  }
  if (p.cena) $('#cena').onclick = () => verCena(p.cena);
  if (p.efeito && !st.feitos['ef:' + p.id]) { st.feitos['ef:' + p.id] = 1; if (p.efeito.flag) st.f[p.efeito.flag] = true; if (p.efeito.luz) timers.push(setTimeout(() => mudaLuz(p.efeito.luz), 1200)); }
  if (p.olhoSe && p.olhoSe(st) && !st.feitos.olho && dir > 0) timers.push(setTimeout(() => { if (P[st.i] === p) { st.feitos.olho = 1; salvar(); CINEMA.olho(); } }, 1200));
  if (p.passosGigante && A.ctx) { let k = 0; const passo = () => { A.passo(); k++; timers.push(setTimeout(passo, 950)); }; timers.push(setTimeout(passo, 600)); }
  // contagem: parte do texto espera os passos soarem antes de aparecer
  let contando = false;
  if (p.contagem && !st.feitos['ct:' + p.id]) {
    contando = true;
    const ps = [...txt.children]; ps.slice(p.contagem.mostra).forEach((el) => { el.style.display = 'none'; });
    for (let k = 0; k < p.contagem.passos; k++) timers.push(setTimeout(() => A.passo(), 1400 + k * 950));
    timers.push(setTimeout(() => {
      st.feitos['ct:' + p.id] = 1; salvar();
      ps.slice(p.contagem.mostra).forEach((el, k) => { el.style.display = ''; el.classList.add('novo'); el.style.animationDelay = (k * .4) + 's'; });
      setNext(true);
    }, 1400 + p.contagem.passos * 950 + 500));
  }
  // quieto: nenhum botão; se o leitor esperar, surge um "…" que ele pode ou não tocar
  if (p.quieto) {
    const q = p.quieto, ja = st.escolhas[q.id];
    const fala = () => {
      txt.insertAdjacentHTML('beforeend', `<p class="dlg eu novo">— ${esc(tr(q.fala))}</p>`);
      timers.push(setTimeout(() => { txt.insertAdjacentHTML('beforeend', `<p class="dlg ele novo">— ${esc(tr(q.resposta))}</p>`); A.tone(110, .5, 'sawtooth', .05, 0, .8); }, 900));
      timers.push(setTimeout(() => appendParas(q.depois), 1800));
    };
    if (ja === 'fala') { txt.insertAdjacentHTML('beforeend', `<p class="dlg eu">— ${esc(tr(q.fala))}</p><p class="dlg ele">— ${esc(tr(q.resposta))}</p>`); appendParas(q.depois); }
    else if (!ja) timers.push(setTimeout(() => {
      if (P[st.i] !== p || st.escolhas[q.id]) return;
      txt.insertAdjacentHTML('beforeend', '<button class="quieto" aria-label="…">…</button>');
      txt.querySelector('.quieto').onclick = (e) => {
        e.currentTarget.remove(); st.escolhas[q.id] = 'fala'; aplicar({ eixo: q.eixo }); registrar(q.id, 'fala'); salvar(); fala();
      };
    }, q.espera * 1000));
  }
  let livre = !contando;
  const cantaAqui = p.letra && (!p.letraSe || p.letraSe(st));
  if (cantaAqui) {
    if (p.cantarSob === 'next' && !p._cantado) { /* espera o clique de Próxima; ver irProxima() */ }
    else { livre = false; setNext(false); hino(p); }
  }
  p._gate = null;
  if (p.escolha) livre = renderEscolha(p);
  if (p.dialogo) livre = renderDialogo(p);
  if (p.minijogo) livre = renderMinijogo(p);
  if (p.pensamento) livre = renderPensamento(p);
  if (p.antes && !st.feitos['an:' + p.id]) { const segura = livre; if (segura) { livre = false; timers.push(setTimeout(() => { if (P[st.i] === p) setNext(true); }, p.antes.ms)); } }
  if (p.apagar) livre = renderApagar(p);
  if (p.conter && !st.feitos['ct2:' + p.id]) livre = false;
  if (p.dias) { if (st.feitos['dias:' + p.id]) { p.dias.lista.forEach((th) => { if (th.mais && st.feitos['pe:' + th.id] === 'seguiu') txt.insertAdjacentHTML('beforeend', pHTML(tr(th.mais), 'pensado')); }); appendParas(p.dias.saida); } else livre = false; }
  if (p.mente && !st.feitos['mt:' + p.id]) livre = false;
  setNext(livre);
  btnPrev.disabled = idxVis(st.i, -1) < 0; btnPrev.textContent = U('voltar');
  btnNext.textContent = p.fim ? U('fim') : U('prox');
  if (p.checkpoint && dir >= 0) guardaCheckpoint();
  st.feitos[p.id] = st.feitos[p.id] || 1; st.pid = p.id; salvar();
  panel.scrollTop = 0;
}
function ligaNarr(p) {
  const b = $('#narr'); if (!b) return;
  const fim = () => { b.classList.remove('on'); apagaPartes(); };
  b.onclick = () => {
    if (A.narr) { A.stopNarr(); fim(); return; }
    b.classList.add('on');
    A.narrate(p._narr || narrOf(p), () => {
      if (p.narracaoDepois) A.narrate(p.narracaoDepois, fim); else fim();
    }).then((ok) => { if (!ok) return fim(); if (p.quadro) acendePartes(A.narrDur); });
  };
}
// ----- v52: quadros
const contaTelas = (vis) => new Set(vis.map((x) => (x.quadro ? x.id.replace(/\.\d+$/, '') : x.id))).size;
// o texto falado é dividido em frases; cada uma acende quando a voz chega nela (as outras ficam legíveis, só mais apagadas)
function partes(p) {
  const marcado = (p.texto || []).some((x) => x && x.voz); // se algum trecho diz voz: true, só ele é falado
  const falados = new Set((p.texto || []).filter((x) => (typeof x === 'string' ? !marcado : x.voz && x.se(st))).map((x) => tr(typeof x === 'string' ? x : x.t))); let k = 0;
  [...txt.children].forEach((el) => {
    if (!falados.has(el.textContent)) { el.classList.add('muda'); return; }
    [...el.childNodes].forEach((no) => {
      if (no.nodeType !== 3) { no.dataset.k = k; no.classList.add('fr'); return; }
      const f = document.createDocumentFragment(); (no.textContent.match(/[^.!?…]+[.!?…]*["”’)]*\s*|[.!?…]+\s*/g) || [no.textContent]).forEach((s) => { const sp = document.createElement('span'); sp.className = !p.trecho || p.trecho.some((t) => t.includes(s.trim())) ? 'fr' : 'espera'; sp.dataset.k = k; sp.textContent = s; f.appendChild(sp); if (/[.!?…]["”’)]*\s*$/.test(s)) k++; });
      no.replaceWith(f);
    }); k++;
  });
  marcaEspera();
}
// parágrafo sem dublagem: aceso se vem antes da fala; se vem depois, apagado até a voz passar
function marcaEspera() {
  if (!txt.querySelector('.fr')) return;
  [...txt.children].forEach((el) => { if (el.tagName === 'P' && !el.querySelector('.fr')) el.classList.add('espera'); });
  for (const el of txt.querySelectorAll('.fr, .espera')) { if (el.classList.contains('fr')) break; el.classList.add('dita'); }
}
let partesT = [];
// v53: o texto acende em ordem de leitura. O que não é dublado e vem depois de uma parte dublada espera a voz passar por ela
function acendePartes(dur) {
  partesT.forEach(clearTimeout); partesT = [];
  const fr = [...txt.querySelectorAll('.fr')]; if (!fr.length) return; const ks = [...new Set(fr.map((x) => x.dataset.k))], tam = ks.map((k) => fr.filter((x) => x.dataset.k === k).reduce((a, x) => a + x.textContent.length, 0) + 9);
  const tot = tam.reduce((a, b) => a + b, 0), fim = []; let t = 0; txt.classList.add('falando');
  const em = (els, s) => partesT.push(setTimeout(() => els.forEach((x) => x.classList.add('dita')), Math.max(0, s * 1000 - 250)));
  ks.forEach((k, i) => { em(fr.filter((x) => x.dataset.k === k), t * dur); t += tam[i] / tot; fim[i] = t * dur; });
  marcaEspera(); // pega também o que entrou na tela depois
  let ult = -1;
  txt.querySelectorAll('.fr, .espera').forEach((el) => { if (el.classList.contains('fr')) ult = ks.indexOf(el.dataset.k); else if (ult >= 0) em([el], fim[ult] + .25); });
}
function apagaPartes() { partesT.forEach(clearTimeout); partesT = []; txt.classList.remove('falando'); }
// os Tacets mandam na tela: três batidas e uma pausa; depois que o veem, quatro, mais rápidas
const semMovimento = matchMedia('(prefers-reduced-motion: reduce)');
function bate(f = 1) { if (!semMovimento.matches && bgWrap.animate) bgWrap.animate([{ transform: 'none' }, { transform: `translateY(${(4 * f).toFixed(1)}px) scale(${(1 + .004 * f).toFixed(4)})`, offset: .25 }, { transform: 'none' }], { duration: 230, easing: 'ease-out' }); }
function compasso(p) {
  const vol = p.compassoVol || .35, passo = () => { A.ctx && A.passoV(vol); bate(p.compasso === 4 ? 1.3 : vol < .28 ? .4 : 1); };
  const vd = p.fundo && p.fundo.video && /agua-tremor/.test(p.fundo.video);
  if (vd) { // a água já ondula no compasso: o som segue o relógio do vídeo
    let ult = -1; const B = [0, .52, 1.04], C = 2.2917; const olha = () => { if (P[st.i] !== p) return; const v = [...bgWrap.querySelectorAll('video')].pop();
      if (v && !v.paused && !document.body.classList.contains('mg-on')) { const c = Math.floor(v.currentTime / C), r = v.currentTime - c * C, k = B.filter((x) => r >= x).length - 1, id = c * 10 + k; if (id !== ult) { if (ult !== -1) passo(); ult = id; } }
      timers.push(setTimeout(olha, 40)); }; timers.push(setTimeout(olha, 900)); return;
  }
  let k = 0; const n = p.compasso, vai = () => { if (P[st.i] !== p) return; if (!document.body.classList.contains('mg-on')) passo(); k++; timers.push(setTimeout(vai, k % n === 0 ? (n === 4 ? 820 : 1250) : (n === 4 ? 380 : 520))); };
  timers.push(setTimeout(vai, 1100));
}
function setNext(on) { btnNext.disabled = !on; btnNext.classList.toggle('pulse', on); }
function appendParas(list, cls = '') { paras(list).forEach((t, k) => { txt.insertAdjacentHTML('beforeend', pHTML(t, 'novo ' + cls)); txt.lastElementChild.style.animationDelay = (k * .35) + 's'; }); }
const travaDe = (o) => (o.travaSe && o.travaSe(st) ? tr(o.travaTxt) : o.luzMin && st.luz < o.luzMin ? U('travaQuieta') : o.luzMax && st.luz > o.luzMax ? (o.travaAcesaTxt ? tr(o.travaAcesaTxt) : U('travaAcesa')) : null);
const optHTML = (o, k) => { const tv = travaDe(o), rot = o.silencio ? `<em>${U('silencio')}</em>` : esc(tr(o.txt));
  if (tv) return `<button class="opt travada" disabled data-id="${o.id}"><span class="k">✕</span><span><s>${rot}</s><small>${esc(tv)}</small></span></button>`;
  return `<button class="opt ${o.silencio ? 'sil' : ''} ${o.luzMin ? 'acesa' : ''}" data-id="${o.id}"><span class="k">${k + 1}</span>${rot}</button>`; };

// ----- escolhas (sem relógio: o leitor decide no tempo dele)
function renderEscolha(p) {
  const e = p.escolha, feita = st.escolhas[e.id];
  if (feita) { const o = e.opcoes.find((x) => x.id === feita); if (o) box.innerHTML = `<p class="feita">${U('escolheu')} ${esc(rotulo(o))}</p>`; appendParas(o && o.resultado); return true; }
  // algumas escolhas ficam escondidas atrás de um botão "Decidir": só a partir do clique
  // é que o relógio (e a tensão sonora) começam — assim ninguém perde tempo de leitura pra isso
  // v40 (F1): a tela abre só com o texto; as opções surgem no primeiro Próxima
  box.innerHTML = ''; box.classList.remove('urgente');
  p._gate = () => abreEscolha(p);
  return true;
}
function abreEscolha(p) {
  const e = p.escolha;
  box.innerHTML = `<p class="eyebrow">${e.urgente ? U('decida') : (e.pergunta ? esc(tr(e.pergunta)) : U('oque'))}</p>` + e.opcoes.filter((o) => !o.soSe || o.soSe(st)).map(optHTML).join('');
  box.classList.toggle('urgente', !!e.urgente);
  box.querySelectorAll('.opt').forEach((b) => b.onclick = () => escolher(p, b.dataset.id));
  e.opcoes.filter((o) => o.segurar).forEach((o) => { const b = box.querySelector(`.opt[data-id="${o.id}"]`); if (b && !b.disabled) seguraOpcao(p, o, b); });
  if (e.som) A.sfx(e.som, .85); // v40 (F2): sem relógio; a tensão fica no texto, no silêncio e no gesto
}
// v38: uma opção que só se escolhe segurando: a luz sobe enquanto o dedo fica (a magia proibida)
function seguraOpcao(p, o, b) {
  b.onclick = null; b.classList.add('segurar'); b.insertAdjacentHTML('beforeend', `<small class="seg-dica">${esc(U('segure'))}</small>`);
  const vei = document.getElementById('veias'); let raf = 0, t0 = 0; const DUR = o.segurar.ms || 1600;
  const larga = () => { cancelAnimationFrame(raf); b.style.setProperty('--k', '0'); if (vei) vei.style.removeProperty('--luz'); };
  const anda = () => { const k = Math.min(1, (performance.now() - t0) / DUR); b.style.setProperty('--k', k.toFixed(3));
    if (vei) vei.style.setProperty('--luz', Math.min(1, (st.luz / 100) + k).toFixed(3));
    if (k >= 1) { if (vei) setTimeout(() => vei.style.removeProperty('--luz'), 900); return escolher(p, o.id); } raf = requestAnimationFrame(anda); };
  b.addEventListener('pointerdown', (ev) => { if (st.escolhas[p.escolha.id]) return; ev.preventDefault(); t0 = performance.now(); A.ctx && A.tone(220, DUR / 1000, 'sawtooth', .03, 0, 2); raf = requestAnimationFrame(anda); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => b.addEventListener(ev, () => { if (!st.escolhas[p.escolha.id]) larga(); }));
  b.addEventListener('contextmenu', (ev) => ev.preventDefault());
  b.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); escolher(p, o.id); } });
}
function aplicar(o) {
  if (o.eixo) { st.perfil = st.perfil || {}; st.perfil[o.eixo] = (st.perfil[o.eixo] || 0) + 1; }
  if (o.luz) mudaLuz(o.luz);
  if (o.aug) st.aug += o.aug; if (o.gelunah) st.gelunah += o.gelunah; if (o.flag) st.f[o.flag] = true; if (o.flags) o.flags.forEach((f) => { st.f[f] = true; });
  if (o.aviso) timers.push(setTimeout(() => toast(tr(o.aviso)), 500));
  if (o.geada) geada(o.geada);
  if (o.golpe) timers.push(setTimeout(golpe, o.golpe));
  if (o.frestas) document.body.classList.add('frestas');
}
function escolher(p, id) {
  const e = p.escolha; if (st.escolhas[e.id]) return;
  const o = e.opcoes.find((x) => x.id === id); st.escolhas[e.id] = id;
  if (o.fundo) { (st.fundoPag = st.fundoPag || {})[p.id] = o.fundo; setFundo(o.fundo); }
  box.querySelectorAll('.opt').forEach((b) => { b.disabled = true; b.classList.toggle('sel', b.dataset.id === id); });
  if (o.som) A.sfx(o.som, .7);
  const segue = () => { aplicar(o); A.escolha(); registrar(e.id, id); salvar(); setTimeout(() => { appendParas(o.resultado); setNext(true); }, 450);
    if (Array.isArray(o.voz)) o.voz.forEach(([n, ms]) => timers.push(setTimeout(() => falaFila(n), ms)));
    else if (o.voz) timers.push(setTimeout(() => falaFila(typeof o.voz === 'function' ? o.voz(st) : o.voz), o.vozAtraso || 1500)); };
  if (e.cinema && CINEMA[e.cinema]) CINEMA[e.cinema](id).then(segue); else segue();
}

// ----- pensamento: o verbo da Luz. Um pensamento sobe; segurar o dedo nele deixa acender, ou o leitor o afoga
function renderPensamento(p) {
  const q = p.pensamento, feito = st.escolhas[q.id];
  if (feito) { const o = q.opcoes.find((x) => x.id === feito); appendParas(o && o.resultado); return true; }
  const [ficar, afogar] = q.opcoes;
  p._gate = () => abrePensamento(p); box.innerHTML = ''; return true;
}
function abrePensamento(p) {
  const q = p.pensamento, [ficar, afogar] = q.opcoes;
  box.innerHTML = `<p class="eyebrow">${esc(tr(q.pergunta))}</p><div class="pens-wrap"><button class="pens-orb" aria-label="${esc(tr(ficar.txt))}"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="46"/></svg><span>${esc(tr(q.t))}</span></button>
    <p class="pens-dica">${esc(tr(ficar.txt))}</p><button class="opt pens-afogar">${esc(tr(afogar.txt))}</button></div>`;
  const orb = box.querySelector('.pens-orb'), ring = orb.querySelector('circle'); let t0 = 0, raf = 0;
  const fim = (o) => {
    cancelAnimationFrame(raf); if (st.escolhas[q.id]) return; st.escolhas[q.id] = o.id; aplicar(o); registrar(q.id, o.id); salvar();
    box.querySelector('.pens-wrap').classList.add(o === ficar ? 'acende' : 'afoga');
    if (o === afogar) A.apaga();
    setTimeout(() => { box.innerHTML = ''; appendParas(o.resultado); setNext(true); }, 1100);
  };
  const anda = () => { const k = Math.min(1, (performance.now() - t0) / 1200); ring.style.strokeDashoffset = String(1 - k); orb.style.setProperty('--k', k.toFixed(3));
    if (k >= 1) return fim(ficar); raf = requestAnimationFrame(anda); };
  const solta = () => { if (st.escolhas[q.id]) return; cancelAnimationFrame(raf); ring.style.strokeDashoffset = '1'; orb.style.setProperty('--k', '0'); };
  orb.addEventListener('pointerdown', (e) => { e.preventDefault(); t0 = performance.now(); A.ctx && A.tone(440, 1.2, 'sine', .03, 0, 1.5); raf = requestAnimationFrame(anda); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((ev) => orb.addEventListener(ev, solta));
  orb.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fim(ficar); } });
  box.querySelector('.pens-afogar').onclick = () => fim(afogar);
}

// ----- diálogo (rodadas, sem relógio)
function renderDialogo(p) {
  const d = p.dialogo, feito = st.dialogo[p.id] || [];
  const acabou = () => (st.dialogo[p.id] || []).some(([rid, oid]) => { const rr = d.rodadas.find((x) => x.id === rid); const oo = rr && rr.opcoes.find((x) => x.id === oid); return (oo && oo.fim) || (st.dialogo[p.id] || []).length >= d.rodadas.length; });
  const log = document.createElement('div'); log.className = 'dlog'; txt.appendChild(log);
  const linha = (quem, t) => { log.insertAdjacentHTML('beforeend', `<p class="dlg ${quem}">— ${esc(t)}</p>`); };
  feito.forEach(([rid, oid]) => { const r = d.rodadas.find((x) => x.id === rid), o = r.opcoes.find((x) => x.id === oid); o.silencio ? log.insertAdjacentHTML('beforeend', '<p class="dlg sil">…</p>') : linha('eu', tr(o.txt)); linha('ele', tr(o.resposta || r.resposta)); });
  const next = () => {
    const k = (st.dialogo[p.id] || []).length;
    if (acabou()) { box.innerHTML = ''; appendParas(p.depois); setNext(true); return; }
    const r = d.rodadas[k];
    box.innerHTML = `<p class="eyebrow">${r.pergunta ? esc(tr(r.pergunta)) : U('resp') + ' ' + d.interlocutor}</p>` + r.opcoes.map(optHTML).join('');
    box.querySelectorAll('.opt').forEach((b) => b.onclick = () => {
      const o = r.opcoes.find((x) => x.id === b.dataset.id);
      (st.dialogo[p.id] = st.dialogo[p.id] || []).push([r.id, o.id]); st.escolhas[r.id] = o.id;
      aplicar(o); registrar(r.id, o.id); salvar(); A.escolha(); box.innerHTML = '';
      o.silencio ? log.insertAdjacentHTML('beforeend', '<p class="dlg sil novo">…</p>') : linha('eu', tr(o.txt));
      timers.push(setTimeout(() => { A.tone(110, .5, 'sawtooth', .05, 0, .8); linha('ele', tr(o.resposta || r.resposta)); log.lastElementChild.classList.add('novo'); }, 900));
      timers.push(setTimeout(next, 2000));
    });
  };
  if (acabou()) { next(); return true; }
  if (!feito.length) { box.innerHTML = ''; p._gate = () => { if (p.fundoFala) setFundo(p.fundoFala); next(); }; return true; }
  if (p.fundoFala) setFundo(p.fundoFala);
  next();
  return false;
}

// ----- o hino: a voz do Aheryn verso a verso (se os arquivos existirem); senão, a trilha
async function hino(p) {
  const el = document.createElement('div'); el.className = 'letra'; txt.appendChild(el);
  const liberar = () => { if (P[st.i] === p) setNext(true); };
  const verso = (k) => { const [l, g] = p.letra[k]; el.insertAdjacentHTML('beforeend', `<p><span>${esc(l)}</span><em>${esc(tr(g))}</em></p>`); };
  let tocou = false;
  if (A.ctx && p.louvor) {
    const b = await A.buf(p.louvor.src);
    if (b && P[st.i] === p) {
      tocou = true; A.duck(true); const ini = 1.2;
      const s0 = A.ctx.createBufferSource(); s0.buffer = b; s0.connect(A.master); s0.start(A.ctx.currentTime + ini); A.vozes = [s0];
      p.louvor.marcas.forEach((m, k) => timers.push(setTimeout(() => verso(k), (ini + m) * 1000)));
      timers.push(setTimeout(() => A.duck(false), (ini + b.duration + .5) * 1000));
      timers.push(setTimeout(liberar, (ini + b.duration + .5) * 1000));
    }
  }
  if (!tocou && A.ctx && p.vozes) {
    const bufs = await Promise.all(p.vozes.map((u) => A.buf(u)));
    if (bufs.every(Boolean) && P[st.i] === p) {
      tocou = true; A.duck(true); let t = 0;
      A.vozes = [];
      bufs.forEach((b, k) => {
        timers.push(setTimeout(() => verso(k), (1.2 + t) * 1000));
        const s = A.ctx.createBufferSource(); s.buffer = b; s.connect(A.master); s.start(A.ctx.currentTime + 1.2 + t); A.vozes.push(s);
        t += b.duration + 0.9;
      });
      timers.push(setTimeout(() => A.duck(false), (1.2 + t) * 1000));
      timers.push(setTimeout(liberar, (1.2 + t) * 1000));
    }
  }
  if (!tocou) {
    if (A.ctx && p.musica) A.music(p.musica);
    p.letra.forEach((_, k) => timers.push(setTimeout(() => verso(k), 2500 + k * 6500)));
    timers.push(setTimeout(liberar, 2500 + p.letra.length * 6500));
  }
}
A.stopVozes = () => { (A.vozes || []).forEach((s) => { try { s.stop(); } catch (e) {} }); A.vozes = []; };

// ----- vídeo em tela cheia
function verCena(src) {
  const m = $('#cenaModal'), v = $('#cenaV'); v.src = vsrc(src); m.classList.add('show'); A.duck(true); v.play().catch(() => {});
  const close = () => { v.pause(); m.classList.remove('show'); A.duck(false); };
  $('#cenaClose').onclick = close; v.onended = close;
}

// ---------------------------------------------------------------- cinemáticas curtas depois de uma escolha
const CINEMA = {
  olho() {
    return new Promise((resolve) => {
      const o = abreOverlay('olho');
      o.innerHTML = `<video src="${vsrc('assets/clip/olho-gelunah.mp4')}" poster="assets/images/olho-gelunah.jpg" muted playsinline autoplay></video>`;
      const v = o.querySelector('video'); v.play().catch(() => {}); A.sfx('pedra-brilha', .5);
      requestAnimationFrame(() => o.classList.add('on'));
      let fechado = false;
      const fim = () => {
        if (fechado) return; fechado = true; A.stopNarr(); o.classList.remove('on');
        setTimeout(() => { if (o.classList.contains('olho')) fechaOverlay(); resolve(); }, 900);
      };
      const t0 = Date.now(); o.onclick = () => { if (Date.now() - t0 > 3000) fim(); }; // v34: um toque apressado nos 3 primeiros segundos não fecha o olho
      // v52: o vídeo tem 8 s e a voz quase 12. O vídeo desacelera para acabar junto com ela, e a cena fecha sem quadro parado
      v.onended = fim;
      setTimeout(() => {
        if (fechado || !A.ctx || !A.on) return;
        A.narrate(vozUrl('olho-gelunah'), fim).then((ok) => { if (!ok || fechado) return; const resta = (v.duration || 8) - v.currentTime; v.playbackRate = Math.max(.45, Math.min(1, resta / (A.narrDur + 1.1))); });
      }, 900);
      setTimeout(fim, 18000);
    });
  },
  pedra(modo) {
    return new Promise((resolve) => {
      // desviar e barreira: a imagem da opção entra no fundo, com o som; sem vídeo
      if (modo === 'desviar') { A.ctx && A.zunido(); return setTimeout(resolve, 350); }
      if (modo === 'magia') { A.ctx && (A.luzSobe(), A.sfx('visao', .4)); return setTimeout(resolve, 350); }
      // ficar: o vídeo corre até a pedra chegar, e a tela apaga. Aheryn morre.
      const o = abreOverlay('pedra cine');
      o.innerHTML = `<div class="cam"><video class="pv" src="${vsrc('assets/clip/pedra.mp4')}" playsinline preload="auto"></video></div><div class="morte"></div>`;
      const v = o.querySelector('.pv'); v.muted = !A.on;
      const t0 = performance.now(), vt = () => (v.currentTime > .05 ? v.currentTime : (performance.now() - t0) / 1000);
      v.play().catch(() => {});
      const chk = setInterval(() => {
        if (vt() < 3.2) return; clearInterval(chk);
        A.ctx && A.impacto(); o.classList.add('apaga'); A.stopNarr();
        setTimeout(() => { v.pause(); gameOver(o); }, 1600);
      }, 20);
    });
  },
};
// game over: volta ao último ponto salvo (v29: a tela logo antes da pedra, com as escolhas já feitas)
const CP_KEY = SAVE_KEY + ':cp';
function guardaCheckpoint() { try { localStorage.setItem(CP_KEY, JSON.stringify(st)); } catch (e) {} }
function gameOver(o) {
  o.innerHTML = `<div class="gameover"><p class="go-l1">${esc(U('goL1'))}</p><p class="go-l2">${esc(U('goL2'))}</p><button class="cta go-btn">${esc(U('goBtn'))}</button></div>`;
  o.classList.remove('apaga'); o.classList.add('fim');
  o.querySelector('.go-btn').onclick = () => {
    let cp = null; try { cp = JSON.parse(localStorage.getItem(CP_KEY)); } catch (e) {}
    const i = P.findIndex((x) => x.checkpoint);
    if (cp) st = cp; else { delete st.escolhas.pedra; }
    st.i = cp ? cp.i : i; salvar(); fechaOverlay(); render(1);
  };
}

// ---------------------------------------------------------------- minijogos
function renderMinijogo(p) {
  const done = st.feitos['mg:' + p.id];
  if (p.minijogo === 'goles') txt.innerHTML = golesTexto(done ? 99 : 0).map((t) => pHTML(t)).join('');
  if (done) { appendParas(p.depois); if (p.minijogo === 'goles' && st.guardados) mostraGuardados(); return true; }
  const dicas = { escuta: U('dica').escuta, frascos: U('dica').frascos, olhar: U('dica').olhar, cabana: U('dica').cabana, despedida: U('dica').despedida, goles: U('dica').goles, 'hino-do-gelo': U('dica').jogo(regiao(st.luz)) };
  box.innerHTML = `<p class="eyebrow">${U('momento')}</p><button class="opt jogar" id="mgGo"><span class="k">▶</span>${U('mg')[p.minijogo]}</button><p class="dica">${dicas[p.minijogo]}</p>`;
  $('#mgGo').onclick = () => { box.innerHTML = ''; MG[p.minijogo](p).then((res) => { st.feitos['mg:' + p.id] = 1; salvar(); if (res !== 'nav') { if (p.minijogo === 'goles') { txt.innerHTML = golesTexto(99).map((t) => pHTML(t)).join(''); mostraGuardados(); } appendParas(p.depois); setNext(true); } }); };
  return false;
}
function mostraGuardados() {
  const g = st.guardados || [];
  txt.insertAdjacentHTML('beforeend', `<p class="guardados"><span>${U('guardados')}:</span> ${g.length ? g.map((t) => esc(tr(t))).join(' · ') : U('afogados')}</p>`);
}
const overlay = $('#mg');
// v43 mobile: enquanto um minijogo está aberto, o fundo do livro para (vídeo e neve), e volta ao fechar
const pausaFundo = (sim) => { bgWrap.querySelectorAll('video').forEach((v) => { if (sim) v.pause(); else v.play().catch(() => {}); }); Clima.pausa(sim); };
function abreOverlay(cls) { overlay.className = 'show ' + cls; overlay.innerHTML = ''; document.body.classList.add('mg-on'); pausaFundo(true); return overlay; }
function fechaOverlay() { overlay.className = ''; overlay.innerHTML = ''; document.body.classList.remove('mg-on'); pausaFundo(false); }
document.addEventListener('visibilitychange', () => { if (document.hidden) pausaFundo(true); else if (!document.body.classList.contains('mg-on')) pausaFundo(false); });

// ---------------------------------------------------------------- explorar: a cabana em point-and-click
function explorar(p, modo) {
  return new Promise((resolve) => {
    const ex = p.explorar, o = abreOverlay('explorar ' + modo);
    st.explorar = st.explorar || {};
    const reg = st.explorar[p.id] = st.explorar[p.id] || { vistos: [] };
    const oculto = (pt) => (typeof pt.oculto === 'function' ? pt.oculto(st) : !!pt.oculto);
    const obrig = ex.pontos.filter((pt) => !pt.opcional);
    if (A.ctx) { ex.pontos.forEach((pt) => [].concat(pt.voz || []).forEach((v) => A.buf(vozUrl(v)))); if (modo === 'cabana') L.diario.entradas.forEach((e) => e.voz && A.buf(vozUrl(e.voz))); else ['diario-levar', 'diario-deixar'].concat(L.pedra.razoes.map((r) => r.voz)).forEach((n) => A.buf(vozUrl(n))); }
    o.innerHTML = `<div class="ex-rolo"><div class="ex-caixa" style="--r:${ex.proporcao};background-image:url('${isrc(ex.img)}')"></div></div>
      <p class="ex-instr"></p>
      <div class="ex-texto"><div class="ex-corpo"></div><div class="ex-acoes"></div></div>`;
    const caixa = o.querySelector('.ex-caixa'), corpo = o.querySelector('.ex-corpo'), acoes = o.querySelector('.ex-acoes'), instr = o.querySelector('.ex-instr'), rolo = o.querySelector('.ex-rolo');
    let ocupado = false;
    const mostra = (lista) => { corpo.innerHTML = paras(lista).map((t) => `<p>${linkify(t)}</p>`).join(''); corpo.scrollTop = 0; corpo.classList.remove('novo'); void corpo.offsetWidth; corpo.classList.add('novo'); };
    const marca = (pt, b) => { if (!reg.vistos.includes(pt.id)) reg.vistos.push(pt.id); b.classList.add('visto'); salvar(); atualiza(); };
    const porta = () => {
      if (acoes.querySelector('.porta')) return;
      acoes.innerHTML = (modo === 'cabana' && ex.fecho ? `<p class="ex-fecho">${esc(tr(ex.fecho))}</p>` : '') + `<button class="cta porta">${esc(tr(ex.porta))}</button>`;
      acoes.querySelector('.porta').onclick = () => {
        if (modo === 'despedida' && !st.escolhas.diario) { mostra([U('ex').falta]); return; }
        if (modo === 'despedida') { A.sfx('mochila', .7); setTimeout(() => A.sfx('porta-frio', .6), 700); } else A.sfx('porta-frio', .7);
        st.feitos['mg:' + p.id] = 1; salvar(); fechaOverlay(); resolve('nav'); irProxima();
      };
    };
    const atualiza = () => {
      if (modo === 'cabana') {
        const n = obrig.filter((pt) => reg.vistos.includes(pt.id)).length;
        instr.textContent = `${tr(ex.instrucao)} · ${n}/${obrig.length}`;
        if (n >= obrig.length && !ocupado && !acoes.querySelector('.porta')) porta();
      } else { instr.textContent = ''; porta(); }
    };
    const modal = (html, cls) => {
      const m = document.createElement('div'); m.className = 'ex-modal ' + cls; m.innerHTML = html; o.appendChild(m); ocupado = true;
      requestAnimationFrame(() => m.classList.add('on')); return m;
    };
    const fechaModal = (m) => { m.classList.remove('on'); setTimeout(() => m.remove(), 380); ocupado = false; atualiza(); };
    const botoes = (lista) => `<div class="dz-acoes">${lista.map(([cls, t]) => `<button class="${cls}">${esc(t)}</button>`).join('')}</div>`;

    // ---- o diário, de manhã: capa, abrir, entradas
    const diario = (pt, b) => {
      const D = L.diario; A.sfx('diario-abre', .6);
      const m = modal(`<div class="dz" style="background-image:url('assets/images/diario-fechado.jpg')"></div><div class="dz-texto"></div>`, 'diario');
      const tx = m.querySelector('.dz-texto'), img = m.querySelector('.dz');
      const fechar = () => { A.stopNarr(); A.sfx('diario-fecha', .6); fechaModal(m); };
      const capa = () => {
        tx.innerHTML = `<h3>${esc(U('ex').diarioCab)}</h3><p>${esc(tr(D.capa))}</p>` + botoes([['cta dz-abrir', U('ex').abrir], ['ghost dz-fechar', U('ex').fechar]]);
        tx.querySelector('.dz-abrir').onclick = () => { A.sfx('diario-pagina', .6); img.style.backgroundImage = "url('assets/images/diario-aberto.jpg')"; marca(pt, b); lista(); };
        tx.querySelector('.dz-fechar').onclick = fechar;
      };
      const lista = () => {
        A.stopNarr();
        tx.innerHTML = `<h3>${esc(U('ex').diarioCab)}</h3><ol class="dz-lista">${D.entradas.map((e, i) => `<li><button data-i="${i}">${esc(tr(e.titulo))}</button></li>`).join('')}</ol>` + botoes([['ghost dz-fechar', U('ex').fechar]]);
        tx.querySelectorAll('.dz-lista button').forEach((bt) => bt.onclick = () => entrada(D.entradas[+bt.dataset.i]));
        tx.querySelector('.dz-fechar').onclick = fechar;
      };
      const entrada = (e) => {
        A.sfx('diario-pagina', .6);
        if (e.flag) { st.f[e.flag] = true; salvar(); }
        if (e.voz) falaSeq(e.voz);
        tx.innerHTML = `<h3>${esc(tr(e.titulo))}</h3>${e.img ? `<img class="dz-img" src="${e.img}" alt="">` : ''}<p>${esc(tr(e.texto))}</p>` + botoes([['ghost dz-voltar', U('ex').voltar], ['ghost dz-fechar', U('ex').fechar]]);
        tx.querySelector('.dz-voltar').onclick = lista; tx.querySelector('.dz-fechar').onclick = fechar;
      };
      if (reg.vistos.includes(pt.id)) { img.style.backgroundImage = "url('assets/images/diario-aberto.jpg')"; lista(); } else capa();
    };

    // ---- a pedra debaixo da tábua
    const pedraModal = () => modal(`<video class="pz" src="${vsrc('assets/clip/pedra-gira.mp4')}" poster="assets/images/pedra-a.jpg" muted loop playsinline autoplay></video><div class="dz-texto"></div>`, 'pedra');
    const pedraCabana = (pt, b) => {
      A.sfx('tabua-solta', .7); setTimeout(() => A.sfx('pedra-brilha', .5), 700);
      st.f.viu_pedra = true; salvar();
      const m = pedraModal(), tx = m.querySelector('.dz-texto'); m.querySelector('video').play().catch(() => {});
      tx.innerHTML = L.pedra.lembranca.map((t) => `<p>${esc(tr(t))}</p>`).join('') + botoes([['cta dz-ok', U('ex').recolocar]]);
      tx.querySelector('.dz-ok').onclick = () => { A.sfx('pedra-mesa', .5); marca(pt, b); fechaModal(m); mostra([L.pedra.recolocar]); };
    };
    const pedraDespedida = (pt, b) => {
      A.sfx('tabua-solta', .7); setTimeout(() => A.sfx('pedra-brilha', .5), 700);
      const m = pedraModal(), tx = m.querySelector('.dz-texto'); m.querySelector('video').play().catch(() => {});
      const fim = (texto) => { tx.innerHTML = `<p>${esc(tr(texto))}</p>` + botoes([['ghost dz-ok', U('ex').fechar]]); tx.querySelector('.dz-ok').onclick = () => { marca(pt, b); fechaModal(m); mostra([texto]); }; };
      const ja = st.escolhas.joia;
      if (ja) { const r = L.pedra.razoes.find((x) => x.id === ja); return fim(r ? r.resultado : L.pedra.deixar); }
      const abertura = st.f.viu_pedra ? L.pedra.levantar : L.pedra.curta;
      tx.innerHTML = `<p>${esc(tr(abertura))}</p>` + botoes([['cta dz-levar', U('ex').levar], ['ghost dz-deixar', U('ex').deixar]]);
      tx.querySelector('.dz-deixar').onclick = () => { st.escolhas.joia = 'deixar'; registrar('joia', 'deixar'); salvar(); A.sfx('pedra-mesa', .5); fim(L.pedra.deixar); };
      tx.querySelector('.dz-levar').onclick = () => {
        tx.innerHTML = `<p class="eyebrow">${esc(tr(L.pedra.pergunta))}</p>` + `<div class="dz-razoes">${L.pedra.razoes.filter((r) => !r.soSe || r.soSe(st)).map((r) => `<button class="opt" data-id="${r.id}">${esc(tr(r.txt))}</button>`).join('')}</div>`;
        tx.querySelectorAll('.dz-razoes button').forEach((bt) => bt.onclick = () => {
          const r = L.pedra.razoes.find((x) => x.id === bt.dataset.id);
          st.escolhas.joia = r.id; registrar('joia', r.id); salvar(); A.sfx('pedra-brilha', .5); A.escolha(); fim(r.resultado); fala(r.voz);
        });
      };
    };

    // ---- o diário, na despedida: levar ou deixar
    const diarioDespedida = (pt, b) => {
      const DD = L.diarioDespedida; A.sfx('diario-fecha', .5);
      const m = modal(`<div class="dz" style="background-image:url('assets/images/diario-fechado.jpg')"></div><div class="dz-texto"></div>`, 'diario');
      const tx = m.querySelector('.dz-texto');
      const fim = (v) => { const t = DD[v]; tx.innerHTML = `<p>${esc(tr(t))}</p>` + botoes([['ghost dz-ok', U('ex').fechar]]); tx.querySelector('.dz-ok').onclick = () => { marca(pt, b); fechaModal(m); mostra([t]); }; };
      if (st.escolhas.diario) return fim(st.escolhas.diario);
      tx.innerHTML = `<p class="eyebrow">${esc(tr(DD.pergunta))}</p>` + botoes([['cta dz-levar', U('ex').levar], ['ghost dz-deixar', U('ex').deixar]]);
      const decide = (v) => { st.escolhas.diario = v; registrar('diario', v); salvar(); A.escolha(); if (v === 'levar') A.sfx('mochila', .5); fim(v); fala(v === 'levar' ? DD.vozLevar : DD.vozDeixar); };
      tx.querySelector('.dz-levar').onclick = () => decide('levar');
      tx.querySelector('.dz-deixar').onclick = () => decide('deixar');
    };

    const toca = (pt, b) => {
      if (ocupado) return;
      if (pt.tipo === 'diario') return diario(pt, b);
      if (pt.tipo === 'pedra') return pedraCabana(pt, b);
      if (pt.tipo === 'diario-despedida') return diarioDespedida(pt, b);
      if (pt.tipo === 'pedra-despedida') return pedraDespedida(pt, b);
      if (pt.som) A.sfx(pt.som, .6);
      mostra(pt.texto); marca(pt, b); if (pt.voz) falaSeq(pt.voz);
    };
    ex.pontos.forEach((pt) => {
      const b = document.createElement('button');
      const esc_ = oculto(pt);
      b.className = 'ex-pt' + (esc_ ? ' oculto' : '') + (pt.tipo === 'pedra-despedida' && !esc_ ? ' gema' : '') + (reg.vistos.includes(pt.id) ? ' visto' : '');
      Object.assign(b.style, { left: (pt.x - pt.w / 2) + '%', top: (pt.y - pt.h / 2) + '%', width: pt.w + '%', height: pt.h + '%' });
      b.setAttribute('aria-label', pt.rotulo ? tr(pt.rotulo) : '…');
      b.innerHTML = '<i></i>' + (pt.rotulo ? `<span>${esc(tr(pt.rotulo))}</span>` : '');
      b.onclick = (e) => { e.stopPropagation(); toca(pt, b); };
      caixa.appendChild(b);
    });
    // na tela vertical a imagem rola de lado; começa no centro, com uma dica que some ao rolar
    requestAnimationFrame(() => {
      rolo.scrollLeft = (rolo.scrollWidth - rolo.clientWidth) / 2;
      if (rolo.scrollWidth > rolo.clientWidth + 20) {
        const d = document.createElement('p'); d.className = 'ex-deslize'; d.textContent = '‹  ' + U('ex').deslize + '  ›'; o.appendChild(d);
        rolo.addEventListener('scroll', () => d.classList.add('some'), { once: true });
      }
    });
    mostra(paras(p.texto).slice(-1));
    atualiza();
  });
}

const MG = {
  // v35 (P2): encher os frascos. Segurar derrama; soltar na marca fecha o frasco e ele conta. Passar da marca derrama no chão.
  frascos(p) {
    return new Promise((resolve) => {
      const F = p.frascos, o = abreOverlay('frascos'), total = F.total, ini = (st.f.deuPinguins ? F.poucos : total) - F.jogador, cheio = F.jogador + 1.2; // v49 (C3): o jogador enche só os últimos
      let estoque = st.f.deuPinguins ? F.jogador : cheio;
      o.innerHTML = `<p class="mgt">${esc(tr(F.instrucao))}</p><div class="fr-bex"><i></i></div><p class="fr-num"></p>
        <div class="fr-fila">${'<b><i></i><s></s></b>'.repeat(total)}</div><p class="mgsub">${esc(U('frSub'))}</p>`;
      const bs = [...o.querySelectorAll('.fr-fila b')], bex = o.querySelector('.fr-bex i'), num = o.querySelector('.fr-num');
      const MARCA = .8; let k = ini, nivel = 0, raf = 0, t0 = 0, segurando = false, derramando = false, derramou = 0, fim = false;
      bs.slice(0, ini).forEach((b) => { b.classList.add('cheio'); b.style.setProperty('--n', '1'); }); bs[k].classList.add('vez');
      const desenha = () => { if (bs[k]) bs[k].style.setProperty('--n', Math.min(1, nivel).toFixed(3)); bex.style.transform = `scaleX(${Math.max(0, estoque / cheio).toFixed(3)})`; };
      const encerra = (seco) => {
        if (fim) return; fim = true; segurando = false; cancelAnimationFrame(raf);
        if (seco) { num.textContent = tr(F.acabou); bs.slice(k).forEach((b) => b.classList.add('vazio')); }
        st.f.derramou = derramou; st.f.frascosCheios = k; registrar('frascos', String(k)); salvar();
        setTimeout(() => { fechaOverlay(); resolve(); }, 2000);
      };
      const pronto = () => {
        const b = bs[k]; b.classList.remove('vez', 'enche', 'derrama'); b.classList.add('cheio'); A.sfx('frascos', .45);
        num.textContent = tr(F.numeros[k]); num.classList.remove('pulsa'); void num.offsetWidth; num.classList.add('pulsa');
        k++; nivel = 0; if (k >= total) return encerra(false); bs[k].classList.add('vez'); if (estoque <= .05) encerra(true);
      };
      const passo = (now) => {
        if (!segurando || fim) return; const dt = Math.min(.2, (now - t0) / 1000); t0 = now;
        if (estoque <= 0) return encerra(true);
        const d = Math.min(estoque, dt * 1.0); estoque -= d; nivel += d;
        if (nivel > 1.12 && !derramando) { derramando = true; derramou++; bs[k].classList.add('derrama'); }
        desenha(); raf = requestAnimationFrame(passo);
      };
      const segura = (ev) => { if (fim || segurando) return; if (ev) ev.preventDefault(); segurando = true; derramando = false; t0 = performance.now(); bs[k].classList.add('enche'); if (A.ctx) A.hiss(.5, 1300, .6, .04, 0, 'bandpass'); raf = requestAnimationFrame(passo); };
      const solta = () => { if (!segurando || fim) return; segurando = false; cancelAnimationFrame(raf); bs[k].classList.remove('enche', 'derrama'); if (nivel >= MARCA) pronto(); };
      o.addEventListener('pointerdown', segura); ['pointerup', 'pointercancel', 'pointerleave'].forEach((e) => o.addEventListener(e, solta));
      o.addEventListener('contextmenu', (e) => e.preventDefault());
      const kd = (e) => { if (e.key === ' ' || e.key === 'Enter') { if (!o.classList.contains('frascos')) return removeEventListener('keydown', kd); e.preventDefault(); if (!e.repeat) segura(); } };
      const ku = (e) => { if (e.key === ' ' || e.key === 'Enter') { if (!o.classList.contains('frascos')) return removeEventListener('keyup', ku); solta(); } };
      const kb = () => { if (!o.classList.contains('frascos')) return removeEventListener('blur', kb); solta(); };
      addEventListener('keydown', kd); addEventListener('keyup', ku); addEventListener('blur', kb);
      desenha();
    });
  },
  // v35: olhar sem ser visto. Dois olhares no tempo de uma respiração de Gromm; segurar um ponto é olhar.
  olhar(p) {
    return new Promise((resolve) => {
      const ex = p.olhar, o = abreOverlay('explorar olhar');
      const pts = ex.pontos.filter((pt) => !pt.soSe || pt.soSe(st));
      o.innerHTML = `<div class="ex-rolo"><div class="ex-caixa" style="--r:${ex.proporcao};background-image:url('${isrc(ex.img)}')"></div></div>
        <p class="ex-instr"></p><div class="ol-resp"><i></i></div>
        <div class="ex-texto"><div class="ex-corpo"></div><div class="ex-acoes"></div></div>`;
      const caixa = o.querySelector('.ex-caixa'), corpo = o.querySelector('.ex-corpo'), acoes = o.querySelector('.ex-acoes'), instr = o.querySelector('.ex-instr'), barra = o.querySelector('.ol-resp i'), rolo = o.querySelector('.ex-rolo');
      const dur = (aceso(st) ? ex.janelaAceso : ex.janela) * 1000 * (IS_TOUCH ? 1.5 : 1); let vistos = 0, fim = false, t0 = 0, olhando = null; // v43: mais tempo no toque
      const mostra = (t) => { corpo.innerHTML = `<p>${esc(tr(t))}</p>`; corpo.classList.remove('novo'); void corpo.offsetWidth; corpo.classList.add('novo'); };
      const conta = () => { instr.textContent = `${U('ex')[IS_TOUCH ? 'olheToque' : 'olheClique']} · ${vistos}/${ex.max}`; };
      const encerra = () => {
        if (fim) return; fim = true; o.classList.add('fim');
        caixa.querySelectorAll('.ex-pt').forEach((b) => { b.disabled = true; });
        if (!vistos) mostra(ex.nada);
        if (A.ctx) A.respira();
        acoes.innerHTML = `<button class="cta">${esc(tr(ex.fechaBtn))}</button>`;
        acoes.querySelector('button').onclick = () => { fechaOverlay(); resolve(); };
      };
      const olha = (pt, b) => {
        if (fim || b.classList.contains('visto')) return;
        b.classList.remove('segura'); b.classList.add('visto'); vistos++;
        st.f[pt.flag] = true; (pt.flags || []).forEach((f) => { st.f[f] = true; }); registrar('olhar', pt.id); salvar();
        mudaLuz(ex.luz); const lido = typeof pt.texto === 'function' ? pt.texto(st) : pt.texto; mostra(lido); conta(); if (t0) t0 = Math.min(performance.now(), t0 + 1200) + 2000 + tr(lido).length * 60; // v50: o relógio espera a leitura
        if (pt.voz) fala(typeof pt.voz === 'function' ? pt.voz(st) : pt.voz); if (pt.som) A.sfx(pt.som, .6);
        if (vistos >= ex.max) timers.push(setTimeout(encerra, 900));
      };
      pts.forEach((pt) => {
        const b = document.createElement('button'); b.className = 'ex-pt ol-pt';
        Object.assign(b.style, { left: (pt.x - pt.w / 2) + '%', top: (pt.y - pt.h / 2) + '%', width: pt.w + '%', height: pt.h + '%' });
        b.setAttribute('aria-label', tr(pt.rotulo)); b.innerHTML = `<i></i><span>${esc(tr(pt.rotulo))}</span>`;
        // v50: um clique basta. O olhar se completa sozinho, sem precisar segurar
        const comeca = () => {
          if (fim || olhando || vistos >= ex.max || b.classList.contains('visto')) return; olhando = b; inicia(); b.classList.add('segura'); const h0 = performance.now();
          const anda = () => { if (!o.classList.contains('olhar')) return; const k = Math.min(1, (performance.now() - h0) / 700); b.style.setProperty('--k', k.toFixed(3)); if (k >= 1) { olhando = null; return olha(pt, b); } requestAnimationFrame(anda); };
          requestAnimationFrame(anda);
        };
        b.addEventListener('click', comeca);
        b.addEventListener('contextmenu', (ev) => ev.preventDefault());
        b.addEventListener('keydown', (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ev.stopPropagation(); if (!ev.repeat) comeca(); } });
        caixa.appendChild(b);
      });
      conta(); mostra(paras(p.texto)[0] || '');
      let comecou = false;
      const inicia = () => {
        if (comecou || fim) return; comecou = true;
        if (A.ctx) A.respira(); t0 = performance.now();
        const tick = (now) => { if (fim || !o.classList.contains('olhar')) return; const q = Math.max(0, Math.min(1, 1 - (now - t0) / dur)); barra.style.transform = `scaleX(${q.toFixed(3)})`; if (q <= 0 && !olhando) return encerra(); requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(() => {
        rolo.scrollLeft = (rolo.scrollWidth - rolo.clientWidth) / 2;
        const rola = rolo.scrollWidth > rolo.clientWidth + 20;
        if (rola) {
          const d = document.createElement('p'); d.className = 'ex-deslize'; d.textContent = '‹  ' + U('ex').deslizeOlhar + '  ›'; o.appendChild(d);
          rolo.addEventListener('scroll', () => d.classList.add('some'), { once: true });
        } // v50: em qualquer tela, o tempo só começa no primeiro olhar
      });
    });
  },
  // v38: ouvir pelo frio. Segurar é deixar a luz descer até os pés: o chão fala mais claro, e acende um pouco.
  escuta(p) {
    return new Promise((resolve) => {
      const E = p.escuta, o = abreOverlay('escuta');
      o.innerHTML = `<div class="es-wrap"><p class="es-instr">${esc(tr(E.instrucao))}</p>
        <button class="es-orb" aria-label="${esc(tr(E.botao))}"><i></i><span>${esc(tr(E.botao))}</span></button>
        <p class="es-conta" aria-live="polite"></p><div class="es-res"><button class="ghost es-nao">${esc(U('esNao'))}</button></div></div>`;
      const orb = o.querySelector('.es-orb'), conta = o.querySelector('.es-conta'), res = o.querySelector('.es-res'), vei = document.getElementById('veias');
      // v51: segurar fecha os olhos (tela preta), soltar abre (a manhã aparece). Quem solta antes de ouvir o passo seco pode segurar de novo.
      let segura = false, ouvidos = 0, fim = false; const meus = [];
      const para = () => { meus.splice(0).forEach(clearTimeout); };
      const later = (fn, ms) => { const h = setTimeout(fn, ms); meus.push(h); timers.push(h); };
      const pulso = (forte) => { o.classList.remove('pulso', 'pulso-f'); void o.offsetWidth; o.classList.add(forte ? 'pulso-f' : 'pulso'); };
      const luzPele = (v) => { if (vei) { if (v) vei.style.setProperty('--luz', Math.min(1, st.luz / 100 + .25).toFixed(3)); else vei.style.removeProperty('--luz'); } };
      const fecha = () => { if (fim || segura) return; segura = true; o.classList.add('ouvindo'); luzPele(true); A.ctx && A.tone(330, .8, 'sine', .02, 0, -.5); corre(); };
      const abre = () => { if (fim || !segura) return; if (ouvidos) return encerra(); segura = false; o.classList.remove('ouvindo', 'pulso', 'pulso-f'); luzPele(false); para(); };
      const encerra = () => {
        if (fim) return; fim = true; segura = false; para(); luzPele(false); removeEventListener('blur', abre);
        o.classList.remove('ouvindo', 'pulso', 'pulso-f'); o.classList.add('fim'); orb.disabled = true;
        const r = !ouvidos ? 'nada' : ouvidos >= 6 ? 'contou' : 'cedo';
        st.escolhas.escuta = r; registrar('escuta', r); if (E.luz[r]) mudaLuz(E.luz[r]); salvar();
        setTimeout(() => { fechaOverlay(); resolve(); }, 1300); // os olhos abrem e a cena volta, com o que ele ouviu
      };
      const ehTecla = (ev) => ev.key === 'Enter' || ev.key === ' ';
      orb.addEventListener('pointerdown', (ev) => { ev.preventDefault(); try { orb.setPointerCapture(ev.pointerId); } catch (e) {} fecha(); });
      ['pointerup', 'pointercancel'].forEach((ev) => orb.addEventListener(ev, abre));
      orb.addEventListener('contextmenu', (ev) => ev.preventDefault());
      orb.addEventListener('keydown', (ev) => { if (!ehTecla(ev)) return; ev.preventDefault(); ev.stopPropagation(); if (!ev.repeat) fecha(); });
      orb.addEventListener('keyup', (ev) => { if (!ehTecla(ev)) return; ev.preventDefault(); abre(); });
      orb.addEventListener('blur', abre); addEventListener('blur', abre);
      orb.focus({ preventScroll: true });
      res.querySelector('.es-nao').onclick = encerra;
      // primeiro ela, longe e sem compasso; depois eles, três e pausa, três vezes. Recomeça a cada vez que ele fecha os olhos
      const corre = () => {
        [700, 2600].forEach((ms) => later(() => { A.ctx && A.passoGelunah(.6); pulso(true); }, ms));
        let t = 4500;
        for (let g = 0; g < 3; g++) { for (let k = 0; k < 3; k++) { later(() => { A.ctx && A.passoV(.8); ouvidos++; conta.textContent = '●'.repeat(((ouvidos - 1) % 3) + 1); pulso(false); }, t); t += 520; } t += 1250 - 520; }
        later(encerra, t + 600);
      };
    });
  },
  cabana(p) { return explorar(p, 'cabana'); },
  despedida(p) { return explorar(p, 'despedida'); },
  // ---------- acompanhar Nuuk: o túnel corre, Nuuk vai à frente; pise nas pegadas dele alternando os pés
  goles() {
    return new Promise((resolve) => {
      const o = abreOverlay('goles');
      const pens = [
        { id: 'seculo', t: 'O século passado.', voz: 'gole-seculo' }, { id: 'lumae', t: 'Quando os Lúmae existiam.', voz: 'gole-lumae' }, { id: 'heroi', t: 'Quando eu era o herói do meu povo.', forte: 2, voz: 'gole-heroi', vozResiste: 'heroi-jovem' },
        { id: 'magia', t: 'Todas as magias que sei lançar.', voz: 'gole-magia' }, { id: 'gelunah', t: st.gelunah >= 1 ? 'O olhar dela, hoje, sobre a montanha.' : 'Uma dragã triste, a oeste.', voz: st.gelunah >= 1 ? 'gole-gelunah-vivo' : 'gole-gelunah-fraco' },
        { id: 'gromm', t: st.f.pulou_gromm ? 'O gigante que eu não fui ver.' : 'O sangue de Gromm no chão.', voz: st.f.pulou_gromm ? 'gole-gromm-pulou' : 'gole-gromm-sangue' },
      ].concat(st.f.matouCacadores ? [{ id: 'cacadores', t: 'O homem da besta, caindo de costas.', forte: 2, voz: 'gole-besta' }] : []);
      // v35: só volta à noite o que ele segurou de manhã; o que segurou duas vezes resiste a mais um gole
      if (st.feitos['dias:abertura']) {
        const seg = (n) => (st.feitos['pe:dia' + n] === 'seguiu' ? 1 : 0);
        const grupos = { seculo: [3, 7], lumae: [1, 4], heroi: [8, 8], magia: [6, 9] }; // v49
        for (let i = pens.length - 1; i >= 0; i--) {
          const q = pens[i], d = grupos[q.id];
          if (d) { const n = seg(d[0]) + seg(d[1]); if (!n) { pens.splice(i, 1); continue; } q.forte = n >= 2 ? 2 : 1; if (q.forte < 2) delete q.vozResiste; }
          else if (q.id === 'gelunah' && !seg(2) && st.escolhas.gelunah !== 'sentir') pens.splice(i, 1);
        }
      }
      o.innerHTML = `<p class="mgt">${U('golesT')}</p><div class="campo"></div><p class="mgsub">${U('golesSub')}</p><button class="parar" disabled>${U('parar')}</button>`;
      const campo = o.querySelector('.campo'), parar = o.querySelector('.parar'); let goles = 0, fim = false;
      const limite = st.f.deuPinguins ? 4 : 99; // menos pinguins, menos destilado
      pens.forEach((p, k) => {
        const b = document.createElement('button'); b.className = 'pens'; b.textContent = tr(p.t); p.el = b; p.hp = p.forte || 1; p.brilho = .35;
        const a = (k / pens.length) * Math.PI * 2 + Math.random() * .4;
        const estreito = innerWidth < 600; p.x = .5 + Math.cos(a) * (estreito ? .16 : .34); p.y = .5 + Math.sin(a) * .32; p.xmin = estreito ? .32 : .12; p.xmax = estreito ? .68 : .88; p.vx = (Math.random() - .5) * .02; p.vy = (Math.random() - .5) * .02;
        b.onclick = () => {
          if (fim || p.morto) return;
          if (goles >= limite) { o.querySelector('.mgsub').textContent = tr('Quatro goles. Era o combinado comigo mesmo.'); fala('gole-acabou'); setTimeout(encerra, 1400); return; }
          goles++; A.gole(); o.classList.remove('bebe'); void o.offsetWidth; o.classList.add('bebe');
          atualizaTexto(goles); parar.disabled = false;
          if (--p.hp > 0) { if (p.vozResiste) fala(p.vozResiste); b.classList.add('resiste'); setTimeout(() => b.classList.remove('resiste'), 500); return; }
          p.morto = true; b.classList.add('afoga'); A.apaga(); mudaLuz(-4); if (p.voz) fala(p.voz); // v34: cada pensamento afogado apaga a luz na hora
          if (pens.every((q) => q.morto)) encerra();
        };
        campo.appendChild(b);
      });
      const encerra = () => {
        if (fim) return; fim = true; parar.remove();
        const vivos = pens.filter((p) => !p.morto), mortos = pens.length - vivos.length;
        // o que ficou aceso se junta ao Título (o cânone: sobra um único pensamento)
        vivos.forEach((p) => { p.el.classList.add('funde'); p.el.style.left = '50%'; p.el.style.top = '45%'; });
        const ganho = vivos.length * 4; // v34: o que sobrou devolve um pouco (o afogado já tirou na hora)
        st.guardados = vivos.map((p) => p.t);
        // o que foi afogado não volta: some das escolhas de depois (a magia diante dos Tacets, Gelunah na pedra)
        const afog = pens.filter((p) => p.morto).map((p) => p.id); st.afogados = afog;
        st.f.frascoVazio = !vivos.length && goles >= 5; st.f.afogouMagia = afog.includes('magia'); st.f.afogouGelunah = afog.includes('gelunah'); if (st.f.afogouGelunah) st.gelunah -= 1; st.escolhas.goles = String(vivos.length); registrar('goles', String(vivos.length)); salvar();
        atualizaTexto(99); if (goles < limite && goles > 0) setTimeout(() => fala('ultimo-gole'), 900);
        setTimeout(() => {
          const tt = document.createElement('div'); tt.className = 'titulo'; tt.textContent = tr('O Título.'); campo.appendChild(tt); if (ganho > 0) A.luzSobe();
          o.querySelector('.mgsub').textContent = vivos.length ? U('sobrou') : U('unico');
          if (ganho) mudaLuz(ganho);
          setTimeout(() => { fechaOverlay(); resolve(); }, 3400);
        }, 1100);
      };
      parar.onclick = encerra;
      let lastF = performance.now();
      const loop = (now) => {
        if (!o.classList.contains('show') || !o.classList.contains('goles')) return;
        const dt = Math.min((now - lastF) / 1000, .1); lastF = now;
        for (const p of pens) {
          if (p.morto || fim) continue;
          p.x += p.vx * dt; p.y += p.vy * dt; if (p.x < p.xmin || p.x > p.xmax) p.vx *= -1; if (p.y < .15 || p.y > .85) p.vy *= -1;
          p.brilho = Math.min(1, p.brilho + dt * .05);
          p.el.style.left = (p.x * 100) + '%'; p.el.style.top = (p.y * 100) + '%'; p.el.style.setProperty('--b', p.brilho.toFixed(2));
        }
        requestAnimationFrame(loop);
      };
      requestAnimationFrame(loop);
    });
  },

  // ---------- o jogo do hino (O gelo obedece), dentro do livro
  'hino-do-gelo'() {
    return new Promise((resolve) => {
      const o = abreOverlay('jogo');
      const q = new URLSearchParams({ livro: '1',  luz: String(Math.round(st.luz)), bronze: st.f.examinou_bronze ? '1' : '0', tacets: st.f.leu_tacets ? '1' : '0', escuta: st.escolhas.escuta === 'contou' ? '1' : st.escolhas.escuta === 'nada' ? '-1' : '0', acesos: String(st.f.acesosCompasso || 0), besta: st.f.feridoBesta ? '1' : '0', hesitou: st.f.hesitou ? '1' : '0', lang: LANG }); if (/[?&]debug=1/.test(location.search)) q.set('debug', '1');
      const somAntes = A.on;
      o.innerHTML = `<iframe src="jogo/index.html?v=53&${q}" allow="autoplay; fullscreen" title="${U('mg')['hino-do-gelo']}"></iframe>
        <div class="gcard"><p class="g-eye">${U('momento')}</p><h2>${esc(U('gelo'))}</h2><span class="ct-orn">✦</span>
          <p class="g-luz">${esc(U('geloLuz')(regiao(st.luz)))}</p><p class="g-carrega"><i></i><i></i><i></i></p></div>`;
      const fr = o.querySelector('iframe'), card = o.querySelector('.gcard'), t0 = Date.now();
      requestAnimationFrame(() => o.classList.add('in'));
      document.body.classList.add('veias-cheias'); // a única vez em que ele pensa com tudo
      // quando o gelo terminou de carregar, o cartão some e fica a tela do próprio jogo:
      // o toque no botão dele precisa acontecer lá dentro, senão o navegador não libera o som e o hino sai do compasso
      const pronto = setInterval(() => {
        try { const b = fr.contentDocument && fr.contentDocument.getElementById('start'); if (!b || b.disabled) return; } catch (e) { return; }
        if (Date.now() - t0 < 2600) return;
        clearInterval(pronto); A.setOn(false); document.body.classList.remove('veias-cheias');
        card.classList.add('sai'); fr.classList.add('on'); setTimeout(() => card.remove(), 900);
      }, 200);
      const onMsg = (e) => {
        if (!e.data || e.data.type !== 'aheryn:fim') return;
        removeEventListener('message', onMsg);
        st.jogo = { won: e.data.won, score: e.data.score, time: e.data.time, resets: e.data.resets };
        st.escolhas.jogo = e.data.won ? 'venceu' : 'perdeu'; registrar('jogo', st.escolhas.jogo); salvar();
        clearInterval(pronto); document.body.classList.remove('veias-cheias'); A.setOn(somAntes); fechaOverlay(); resolve('nav');
        st.feitos['mg:jogo'] = 1; irProxima();
      };
      addEventListener('message', onMsg);
    });
  },
};

// ----- goles: o texto canônico avança a cada gole
function golesTexto(g) {
  const pre = st.f.diasContidos ? ['Restava pouco para afogar. Eu tinha feito quase todo o trabalho naqueles nove dias, sem frasco.'] : []; // v35
  const seq = ['Bebi.',
    'O líquido era espesso na boca. Gosto de ferro primeiro, depois uma doçura enjoativa, de coisa que fermentou tempo demais, e por fim um amargo de terra e de carne crua. Uma gordura cobria a língua e deixava atrás um sal de bicho. Bebida de quem vive entre a vida e a podridão. Era repugnante, e eu não conseguia parar.',
    'Bebi de novo, e foi um pensamento de menos.',
    'Há noites em que a vontade de pensar é mais forte, de voltar ao século passado e às memórias boas. Quando os Lúmae existiam, quando eu era o herói do meu povo.',
    'Mais um gole, e mais um pensamento se foi.',
    'Naquela noite me perguntei outra vez quanto tempo eu ia aguentar viver assim, antes de erguer as mãos e lançar todas as magias e maldições que sei lançar.'];
  return pre.concat(seq.slice(0, g + 1)).map(tr);
}
function atualizaTexto(g) {
  const lines = golesTexto(g), have = txt.querySelectorAll('p').length;
  lines.slice(have).forEach((t) => txt.insertAdjacentHTML('beforeend', pHTML(t, 'novo')));
}

// ---------------------------------------------------------------- navegação
function irProxima() {
  const p = P[st.i];
  if (p && p._gate) { const g = p._gate; p._gate = null; setNext(false); g(); return; } // v40 (F1)
  const cantaAqui = p && p.letra && (!p.letraSe || p.letraSe(st));
  if (cantaAqui && p.cantarSob === 'next' && !p._cantado) { p._cantado = true; setNext(false); hino(p); return; }
  if (p && p.quieto && !st.escolhas[p.quieto.id]) { st.escolhas[p.quieto.id] = 'cala'; aplicar({ eixo: 'longe' }); registrar(p.quieto.id, 'cala'); salvar(); }
  if (p && p.fim) return resumo();
  const j = idxVis(st.i, 1); if (j >= P.length) return resumo();
  st.i = j; if (A.ctx && !(P[j].quadro > 1)) A.virar(); render(1);
}
function irAnterior() { const j = idxVis(st.i, -1); if (j < 0) return; const deQ = P[st.i].quadro > 1; st.i = j; if (A.ctx && !deQ) A.virar(); render(-1); }
btnNext.onclick = () => { if (!btnNext.disabled) irProxima(); };
btnPrev.onclick = irAnterior;
let porTab = false; // v46: só quem navega com Tab usa Enter e Espaço nos botões; depois de um clique, eles voltam a avançar a página
addEventListener('keydown', (e) => { if (e.key === 'Tab') porTab = true; }, true); addEventListener('pointerdown', () => { porTab = false; }, true);
addEventListener('keydown', (e) => {
  if (document.body.classList.contains('mg-on') || !$('#cover').classList.contains('hide')) return;
  if ($('#codex').classList.contains('show')) { if (e.key === 'Escape') $('#codex').classList.remove('show'); return; }
  // v46: quem anda com Tab aciona o botão em foco; o atalho de avançar só vale fora dos botões
  if (e.key === 'Enter' || e.key === ' ') { const b = e.target.closest && e.target.closest('button, a[href]'); if (b && !b.disabled && porTab) return; }
  if (['ArrowRight', 'Enter', ' '].includes(e.key)) { e.preventDefault(); if (!btnNext.disabled) irProxima(); }
  else if (e.key === 'ArrowLeft') irAnterior();
  else if (/^[1-4]$/.test(e.key)) { const b = [...box.querySelectorAll('.opt:not(:disabled)')].find((x) => { const k = x.querySelector('.k'); return k && k.textContent === e.key; }); b && b.click(); }
});
let sx = null, sy = null;
panel.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
panel.addEventListener('touchend', (e) => {
  if (sx == null) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) { if (dx < 0 && !btnNext.disabled) irProxima(); else if (dx > 0) irAnterior(); }
});

// ---------------------------------------------------------------- resumo final (estilo Telltale)
function guardaEstado() {
  // o que este capítulo deixa para os próximos (mesmo endereço = mesmo navegador)
  try {
    const todos = JSON.parse(localStorage.getItem('aqv_estado') || '{}');
    const joia = st.escolhas.joia;
    todos.v = 1;
    todos.cap1 = {
      luz: Math.round(st.luz), aug: st.aug, gelunah: st.gelunah, perfil: st.perfil || {},
      viuGromm: !st.f.pulou_gromm, marcado: !!st.f.marcado, besta: !!st.f.feridoBesta, magiaGromm: !!st.f.magiaGromm, hesitou: !!st.f.hesitou,
      leu_tacets: !!st.f.leu_tacets, examinou_bronze: !!st.f.examinou_bronze,
      diario: st.escolhas.diario === 'levar',
      pedra: joia && joia !== 'deixar' ? { motivo: joia, nome: (L.pedra.razoes.find((r) => r.id === joia) || {}).nome } : null,
      cacadores: st.escolhas.cacadores || null, afogados: st.afogados || [],
      pensamentos: Object.fromEntries(Object.entries(st.feitos || {}).filter(([k]) => k.startsWith('pe:')).map(([k, v]) => [k.slice(3), v])), // v41: lido pelo Cap. V
      venceu: st.jogo ? !!st.jogo.won : null, escolhas: st.escolhas, quando: new Date().toISOString(),
    };
    localStorage.setItem('aqv_estado', JSON.stringify(todos));
  } catch (e) {}
}
async function resumo() {
  guardaEstado();
  A.stepsOff(); A.musicOut();
  $('#resumo').classList.add('show');
  const luz = Math.round(st.luz), loc = LANG === 'pt' ? 'pt-BR' : 'en-US';
  if (luz <= 30) setTimeout(() => fala('resumo-quieto'), 1200); else if (luz >= 60) setTimeout(() => fala('resumo-aceso'), 1200); else setTimeout(() => fala('resumo-medido'), 1200);
  $('#rsLuz').textContent = luz; $('#rsFrase').textContent = luz >= 70 ? U('fraseAlta') : luz <= 30 ? U('fraseBaixa') : U('fraseMeio');
  const rel = [st.aug >= 1 ? U('augMais') : st.aug <= -1 ? U('augMenos') : st.f.pulou_gromm ? U('augPulou') : U('augZero'), st.gelunah >= 1 ? U('gelMais') : U('gelZero')];
  rel.unshift(U('persona')[luz <= 30 ? 'quieto' : luz < 60 ? 'medido' : 'aceso']);
  if (st.jogo) rel.push(st.jogo.won ? U('jogoVenceu')(`${Math.floor(st.jogo.time / 60)}:${String(st.jogo.time % 60).padStart(2, '0')}`, Number(st.jogo.score).toLocaleString(loc)) : U('jogoSeguiu'));
  $('#rsRel').innerHTML = rel.map((r) => `<li>${esc(r)}</li>`).join('');
  // só o que mais pesa: a pedra (e o nome que ganhou) e o diário
  const joia = st.escolhas.joia, razao = L.pedra.razoes.find((x) => x.id === joia);
  // todas as escolhas do capítulo, na ordem da história, cada uma com a porcentagem de quem escolheu igual
  const linhas = [], COMPARA = ['armadilha', 'cacadores', 'culpa', 'dicaGromm', 'promessa', 'titulo', 'proibido', 'adeusNuuk'];
  P.forEach((pg) => { const e = pg.escolha || pg.pensamento || pg.resumoEsc; if (!e || !COMPARA.includes(e.id) || !st.escolhas[e.id]) return;
    const o = e.opcoes.find((x) => x.id === st.escolhas[e.id]); if (!o) return;
    linhas.push({ id: e.id, op: o.id, q: (U('rsQ') || {})[e.id] || U('oque'), a: tr(o.rs || o.txt) }); });
  linhas.push({ id: 'joia', op: joia, q: U('pedraQ'), a: joia === 'deixar' ? U('deixouPedra') : razao ? U('levouPedra') + ': ' + tr(razao.nome) : U('nuncaPedra') });
  const desenha = (stats) => {
    $('#rsEsc').innerHTML = linhas.map((l) => {
      const tot = stats.filter((x) => x.escolha === l.id).reduce((a, b) => a + Number(b.total), 0);
      const mine = stats.find((x) => x.escolha === l.id && x.opcao === l.op);
      const pct = tot && mine ? Math.round((Number(mine.total) / tot) * 100) : null;
      return `<li><span class="q">${esc(l.q)}</span><span class="a">${esc(l.a)}</span>${pct != null ? `<span class="pct"><i style="width:${pct}%"></i><b>${U('mesmo')(pct)}</b></span>` : ''}</li>`;
    }).join('');
  };
  desenha([]); desenha(await estatisticas());
}

const reiniciar = () => { st = novoEstado(); salvar(); luzShown = st.luz; $('#resumo').classList.remove('show'); render(1); };
$('#rsReler').onclick = () => { if (confirm(U('confirm'))) reiniciar(); };
$('#menuReset').onclick = () => { if (confirm(U('confirm'))) reiniciar(); };

// ---------------------------------------------------------------- idioma
function aplicaIdioma() {
  document.documentElement.lang = LANG === 'pt' ? 'pt-BR' : 'en';
  document.querySelectorAll('.lang').forEach((b) => { b.textContent = LANG === 'pt' ? 'EN' : 'PT'; b.setAttribute('aria-label', LANG === 'pt' ? 'Read in English' : 'Ler em português'); });
  $('#cvEye').textContent = U('coverEye'); $('#cvSub').textContent = LANG === 'en' ? L.subtituloEn : L.subtitulo; $('#cvLede').textContent = U('coverLede');
  $('#cvGo').textContent = salvo && salvo.i > 0 ? U('coverRestart') : U('coverGo'); $('#cvCont').textContent = U('coverCont'); $('#cvHint').textContent = U(matchMedia('(pointer: coarse)').matches ? 'coverHintToque' : 'coverHint'); // v46: no toque não há teclas
  drawLuz.r = null; $('.tl .cap').textContent = U('capI'); // v49: o nome da região troca de idioma na hora
  $('#rhead').textContent = `${L.titulo} · ${LANG === 'en' ? L.subtituloEn : L.subtitulo}`; $('#luz').title = U('luzTitle'); $('#luz .lbl').textContent = U('luz');
  $('#rsEye').textContent = U('fimCap'); $('#rsH').textContent = U('ficou'); $('#rsLuzL').textContent = U('luz'); $('#rsSuas').textContent = U('suasTodas'); $('#rsReler').textContent = U('reler');
  $('#rsProx').textContent = (LANG === 'en' ? L.proximo.tituloEn : L.proximo.titulo) + ' →';
  document.title = LANG === 'en' ? 'Aheryn, The Light at the Edge of the World · The Four Wills' : 'Aheryn, A Luz na Borda do Mundo · As Quatro Vontades';
}
document.querySelectorAll('.lang').forEach((b) => b.addEventListener('click', () => {
  LANG = LANG === 'pt' ? 'en' : 'pt'; try { localStorage.setItem('livro_lang', LANG); } catch (e) {}
  aplicaIdioma(); if ($('#cover').classList.contains('hide')) render(0); if ($('#resumo').classList.contains('show')) resumo();
}));

// ---------------------------------------------------------------- capa / início
$('#cvTitle').textContent = L.titulo; $('#cover').style.setProperty('--capa', `url("${L.capa}")`);
$('#rsProx').href = L.proximo.url;
const salvo = carregar();
if (salvo && salvo.i > 0) $('#cvCont').hidden = false;
aplicaIdioma();
Clima.set('neve'); document.body.classList.add('na-capa');
const comecar = (continuar) => {
  A.init(); A.resume();
  st = continuar && salvo ? salvo : novoEstado();
  if (st.pid) { const k = P.findIndex((x) => x.id === st.pid); if (k >= 0) st.i = k; }
  luzShown = st.luz; salvar();
  ['assets/audio/tacet_passos.mp3', 'assets/audio/hino.mp3', 'assets/audio/hino/louvor.mp3'].forEach((u) => A.buf(u)); A.carregaSfx();
  $('#cover').classList.add('hide'); document.body.classList.remove('na-capa'); A.virar(); render(1);
};
$('#cvGo').onclick = () => comecar(false);
$('#cvCont').onclick = () => comecar(true);
$('#som').onclick = () => { A.init(); A.setOn(!A.on); $('#som').classList.toggle('off', !A.on); };
drawLuz();
window.__LIVRO = { P, get st() { return st; }, render, irProxima, resumo, MG, A };
})();
