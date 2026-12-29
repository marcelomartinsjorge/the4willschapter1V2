/* ==========================================================================
   CAP. I · QUADROS (v52)
   Divide as telas de texto longo em quadros: uma imagem, um trecho curto, uma voz.
   O texto continua inteiro em capitulo1.js; aqui só se diz ONDE cortar e o que cada quadro mostra.
   - cut(id, parágrafo, [['começo do trecho em PT', 'começo do trecho em EN'], ...]) corta e registra a tradução.
   - voz: arquivo em assets/audio/voz (acende o texto junto). trecho: [PT, EN] quando a voz cobre só parte do parágrafo (só essas frases acendem).
   - sfx: [['nome', atraso em ms, volume]] · amb: som de fundo só deste quadro · compasso: 3, 4 ou 0 (os Tacets na tela)
   ========================================================================== */
(() => {
  const L = window.LIVRO, EN = window.LIVRO_EN || {}, V = 'assets/audio/voz/', I = 'assets/images/', D = 'assets/video/';
  const pag = (id) => L.paginas.find((p) => p.id === id);
  const txt = (id, k) => { const t = pag(id).texto[k]; return typeof t === 'string' ? t : t.t; };
  const cut = (id, k, marcas) => {
    const s = txt(id, k), e = EN[s]; const out = []; let r = s, re = e || '';
    marcas.forEach(([m, me]) => { const i = r.indexOf(m), j = re.indexOf(me); if (i < 0 || (e && j < 0)) { console.warn('quadros: corte não achado', id, m, me); return; }
      const a = r.slice(0, i).trim(); out.push(a); if (e) EN[a] = re.slice(0, j).trim(); r = r.slice(i); re = re.slice(j); });
    out.push(r.trim()); if (e) EN[r.trim()] = re.trim(); return out;
  };
  const T = (id, ...ks) => ks.map((k) => pag(id).texto[k]);
  const img = (n, o) => Object.assign({ img: I + n + '.jpg', kb: 'in', dim: .32, foco: '66% 45%', clima: 'neve-leve' }, o);
  const vid = (n, o) => Object.assign({ video: D + n + '.mp4', img: I + n + '.jpg', kb: 'none', dim: .3, foco: '66% 45%', clima: null }, o);
  const fundoDe = (id, o) => { const f = pag(id).fundo; return typeof f === 'function' ? (st) => Object.assign({}, f(st), o) : Object.assign({}, f, o); };
  const GELO = { clima: 'cristais' }, SEMNEVE = { clima: null };
  const tem = (list) => (st) => list.some((x) => typeof x === 'string' || x.se(st));

  // ----- as lembranças do fim, cada uma com a imagem do que aquele jogador viveu
  const p35 = pag('p35').texto;
  const ate4 = (m) => { if (m.length <= 4) return m; const f = new Set(m.map((x, i) => [x, i]).sort((a, b) => a[0].mem - b[0].mem || a[1] - b[1]).slice(0, 4).map((x) => x[0])); return m.filter((x) => f.has(x)); };
  const FIGURAS = [
    ['No antebraço', 'marca', '50% 45%'], ['Passei a mão no bolso', 'pedra-a', '50% 50%'], ['O ombro direito', 'cacadores-besta-2', '60% 45%'], ['O homem da besta', 'cacadores-luta', '55% 40%'],
    ['Em algum lugar ao sul', 'cacadores-muro', '60% 40%'], ['Frígia não sabia', 'cacadores-passam', '45% 45%'], ['No caminho do Glaciar', 'cacadores-passam', '45% 45%'], ['Pensei no garoto', 'cacadores-2', '70% 40%'],
    ['Nuuk sabia', 'boca-glaciar', '62% 60%'], ['Sem o trenó', 'treno-porta', '62% 60%'], ['Não me despedi', 'nuuk', '62% 8%'], ['Tinha prometido', 'entrada-glaciar', '60% 55%'],
    ['O diário pesava', 'diario-fechado', '55% 50%'], ['Da estrada dava', 'encosta', '25% 45%'],
  ];
  const figura = (x) => FIGURAS.find(([a]) => x.t.startsWith(a));
  const daLuz = (st) => p35.filter((x) => x.mem && !figura(x) && x.se(st)), dasFotos = (st) => ate4(p35.filter((x) => x.mem && figura(x) && x.se(st)));
  const foto = (k) => ({ se: (st) => dasFotos(st).length > k, texto: p35.filter((x) => x.mem && figura(x)).map((x) => ({ se: (st) => dasFotos(st)[k] === x, t: x.t })), lembranca: true,
    fundo: (st) => { const x = dasFotos(st)[k], f = x && figura(x); return img(f ? f[1] : 'estrada-sul-2', { foco: f ? f[2] : '66% 45%', dim: .3, apagada: true, clima: 'neve-leve' }); } });

  const c1 = cut('p01', 4, [['O escambo é simples', 'The trade is simple']]);
  const c2 = cut('p02', 0, [['Exceto para mim', 'Except for me']]), c2b = cut('p02', 1, [['Foi exatamente esse tipo', 'It was exactly that kind']]);
  const c3 = cut('p03', 0, [['Aprendi a silenciar', "I've learned to silence"]]);
  const c9 = cut('p09', 0, [['Mas naquela noite', 'But that night']]);
  const c19 = cut('p19', 1, [['Em seguida, guardam', 'Then they keep the tub']]), c20 = cut('p20', 0, [['Aí chega a parte', 'Then comes the most']]);
  const c27 = [1, 2].map((k) => cut('p27', k, [[k === 1 ? 'Criamos os Tacets' : 'Hoje eles vivem', k === 1 ? 'We built the Tacets' : 'Today they live']]));
  const c50 = cut('c-proibido', 1, [['E aqui é onde', 'And this is where']]);
  const c51 = cut('visao', 0, [['Trinta Tacets', 'Thirty Tacets'], ['Trezentos caçadores', 'Three hundred hunters'], ['Uma cabana nova', 'A new cabin']]);

  const Q = {
    // telas que já tinham voz: ficam inteiras, só ganham o texto que acende
    ponte: [{ texto: pag('ponte').texto, fundo: pag('ponte').fundo }], p08: [{ texto: pag('p08').texto, fundo: pag('p08').fundo }],
    'volta-tuneis': [{ texto: pag('volta-tuneis').texto, fundo: pag('volta-tuneis').fundo }], 'olho-norte': [{ texto: pag('olho-norte').texto, fundo: pag('olho-norte').fundo }],
    p01: [
      { texto: T('p01', 0, 1, 2, 3), fundo: pag('p01').fundo, voz: '../narration/line1' },
      { texto: [c1[0]], fundo: img('andar-cova'), voz: 'p01-cova' },
      { texto: [c1[1]], fundo: img('escambo', GELO), voz: 'p01-troca' },
    ],
    'c-armadilha': [
      { texto: T('c-armadilha', 0), fundo: pag('c-armadilha').fundo, voz: 'cova-beira' },
      { texto: T('c-armadilha', 1), fundo: vid('cova-pinguins', { foco: '62% 45%', focoRetrato: '80% 45%' }), voz: 'cova-olhar', vozAtraso: 1500, sfx: [['cova-pinguins', 200, .7]], falas: [{ n: 'cova-1', ms: 3200 }], pensa: [Object.assign({}, pag('c-armadilha').pensa[0], { atraso: 15500 })] },
      { texto: T('c-armadilha', 2), fundo: img('pegadas-cova', { foco: '55% 45%' }), voz: 'cova-pegadas', falas: null, pensa: null },
    ],
    p02: [
      { texto: [c2[0]], fundo: vid('nevasca-cabana', { foco: '70% 50%' }), voz: 'p02-inverno', amb: ['nevasca', .6] },
      { texto: [c2[1]], fundo: img('aug-nevasca', { foco: '68% 35%', clima: 'neve' }), voz: 'p02-aug', amb: ['nevasca', .4] },
      { texto: [c2b[0]], fundo: { img: I + 'codex-gelunah.webp', kb: 'in', dim: .3, foco: '78% 60%', focoRetrato: '66% 90%', clima: 'neve' }, voz: 'p02-gelunah' },
      { texto: [c2b[1]], fundo: img('cidade-vazia', { foco: '62% 40%', clima: null, dim: .22 }), voz: 'p02-extincao' },
    ],
    p03: [
      { texto: [c3[0]], fundo: img('aug-recebe', GELO), voz: 'p03-silencio' },
      { texto: [c3[1]], fundo: img('maos-apagam', SEMNEVE), voz: 'p03-mente' },
      { texto: T('p03', 1), fundo: img('cacadores-tochas'), voz: 'p03-ciclo' },
      { texto: T('p03', 2), fundo: img('viga-riscos', { clima: null, dim: .2, foco: '80% 40%' }), voz: 'p03-anos' },
    ],
    'c-gelunah': [
      { texto: T('c-gelunah', 0), fundo: img('soleira', { foco: '30% 45%', lado: 'dir', clima: 'neve', dim: .38 }), voz: 'gelunah-frio' },
      { se: (st) => st.f.viu_pedra, texto: T('c-gelunah', 1), fundo: pag('c-gelunah').fundo, voz: 'gelunah-voo' },
      { texto: [{ se: (st) => !st.f.viu_pedra, t: txt('c-gelunah', 1), voz: true }, pag('c-gelunah').texto[2]], fundo: pag('c-gelunah').fundo, voz: (st) => (st.f.viu_pedra ? null : 'gelunah-voo') },
    ],
    p07: [{ texto: pag('p07').texto, fundo: vid('gelunah-some', { umaVez: true, foco: '70% 40%', clima: 'neve-leve' }), voz: 'gelunah-some', sfx: [['asas-longe', 0, .9]], pensa: [Object.assign({}, pag('p07').pensa[0], { atraso: 12500 })] }],
    treno: [{ texto: pag('treno').texto, fundo: pag('treno').fundo, voz: 'treno-parado' }],
    'chegada-glaciar': [{ texto: pag('chegada-glaciar').texto, fundo: pag('chegada-glaciar').fundo, voz: 'glaciar-boca', vozAtraso: 1800 }],
    p09: [
      { texto: [c9[0]], antes: null, fundo: img('gromm-mamute', { foco: '66% 40%' }), sfx: [['mamute', 250, .75]], voz: 'gromm-titulo', vozAtraso: 3000 },
      { texto: [c9[1]], fundo: pag('p09').fundo, antes: { som: 'passosAug', ms: 1900 }, voz: 'gromm-nuuk', vozAtraso: 2100 },
      { texto: T('p09', 1, 2, 3, 4).concat([{ se: () => true, t: txt('p09', 5), voz: true }]), fundo: pag('p09').fundo, sfx: [['aug-grunhido-1', 300, .8]], voz: 'nao-perguntei', vozAtraso: 5200 },
      { texto: pag('p09').texto.slice(6), fundo: pag('p09').fundo },
    ],
    p11: [
      { texto: T('p11', 1), fundo: img('gromm-conta', Object.assign({ dim: .24 }, GELO, { foco: '68% 40%' })), voz: 'gromm-horas' },
      { texto: T('p11', 0, 2), fundo: pag('p11').fundo, voz: 'tuneis-ouvir' },
      { texto: T('p11', 3, 4, 5), fundo: pag('p11').fundo, sfx: [['aug-grunhido-2', 200, .8]] },
      { texto: T('p11', 6), fundo: img('aug-calados', Object.assign({}, GELO, { foco: '66% 30%' })) },
    ],
    'd-nuuk': [{ texto: pag('d-nuuk').texto, fundo: img('nuuk-corda', Object.assign({}, GELO, { foco: '68% 30%' })), fundoFala: pag('d-nuuk').fundo }],
    'c-bronze': [{ texto: pag('c-bronze').texto, fundo: { img: I + 'olhar-aposento.jpg', kb: 'perto', dim: .3, foco: '66% 84%', clima: 'cristais' } }],
    p15: [
      { texto: T('p15', 0, 1, 2), fundo: fundoDe('olhar-gromm', { kb: 'out' }), antes: null, golpe: null, sfx: [['aug-grunhido-1', 1500, .7]] },
      { texto: T('p15', 3, 4), fundo: pag('p15').fundo, antes: pag('p15').antes, golpe: { ms: 2500 }, sfx: [['gromm-urro', 2450, .8]] },
    ],
    'c-pedra': [{ texto: pag('c-pedra').texto, fundo: pag('c-pedra').fundo, sfx: [['gromm-urro', 100, .6]] }],
    p18: [
      { se: (st) => !st.f.pulou_gromm && !olhouGromm(st), zona: 'glaciar', texto: pag('p18').texto.slice(0, 6), fundo: fundoDe('dica-gromm'), soletra: pag('p18').soletra },
      { texto: pag('p18').texto.slice(6), fundo: pag('p18').fundo, soletra: null },
    ],
    p19: [
      { texto: T('p19', 0), fundo: pag('p19').fundo, voz: '../narration/line3' },
      { texto: [c19[0]], fundo: img('aug-raiz', Object.assign({}, GELO, { foco: '66% 45%' })), sfx: [['raiz-arranca', 500, .8]] },
      { texto: [c19[1]].concat(T('p19', 2)), fundo: img('tina-borbulha', Object.assign({}, GELO)), sfx: [['tina-borbulha', 200, .8]] },
    ],
    p20: [
      { texto: [c20[0]], fundo: pag('p20').fundo },
      { texto: [c20[1]], fundo: img('bexiga-costura', Object.assign({}, GELO)), sfx: [['costura-tendao', 400, .8]] },
      { texto: T('p20', 1), fundo: img('frascos-gelo', Object.assign({}, GELO)), sfx: [['frascos', 500, .5]] },
      { texto: T('p20', 2), fundo: fundoDe('p20', { kb: 'in' }), voz: 'nuuk-segura' },
    ],
    p21: [
      { texto: T('p21', 0, 1, 2, 3), fundo: img('cabana-volta', { foco: '68% 45%', clima: 'neve-leve' }) },
      { texto: pag('p21').texto.slice(4), fundo: pag('p21').fundo },
    ],
    'c-hino': [
      { texto: T('c-hino', 0, 1, 2, 3, 4), fundo: pag('c-hino').fundo, titulo: pag('c-hino').titulo },
      { texto: T('c-hino', 5), estado: 'lembranca', fundo: img('praca-luminosa', { clima: null, dim: .12, foco: '70% 45%' }), amb: ['cidade-viva', .7] },
      { texto: T('c-hino', 6), estado: 'bebado', fundo: fundoDe('c-hino', { kb: 'out' }), titulo: null, voz: 'titulo-cantei' },
    ],
    p25b: [
      { texto: T('p25b', 0), fundo: (st) => (st.escolhas.hino === 'frestas' ? pag2('p25b')(st) : img('cabana-clareia', { foco: '70% 50%' })) },
      { texto: pag('p25b').texto.slice(1), fundo: pag('p25b').fundo },
    ],
    'parte-V': null,
    p26: [
      { texto: T('p26', 0), fundo: pag('p26').fundo, voz: '../narration/line5' },
      { texto: T('p26', 1, 2), fundo: vid('agua-tremor', { foco: '58% 50%', dim: .06 }), compasso: 3, compassoVol: .22 },
    ],
    p27: [
      { texto: T('p27', 0), fundo: fundoDe('p26', { kb: 'out' }), conter: { mostra: 1 }, passos: false, voz: 'tacets-tres' },
      { texto: [c27[0][0]], fundo: img('tacets-crista', { foco: '78% 45%', dim: .25 }), compasso: 3, compassoVol: .3 },
      { texto: [Object.assign({}, pag('p27').texto[1], { t: c27[0][1] }), Object.assign({}, pag('p27').texto[2], { t: c27[1][1] }), pag('p27').texto[3]], fundo: pag('p27').fundo, conter: null, compasso: 3, compassoVol: .4 },
    ],
    'tacets-eco': [{ texto: pag('tacets-eco').texto.map((x) => Object.assign({ voz: true }, x)), fundo: pag('tacets-eco').fundo, compasso: 3, compassoVol: .4 }],
    'c-proibido': [
      { texto: T('c-proibido', 0), fundo: vid('tacets-viram', { umaVez: true, dim: .12, foco: '70% 30%', clima: 'neve-leve' }), sfx: [['tacet-vira', 0, .9]], voz: 'tacet-viu' },
      { texto: [c50[0]], fundo: pag('c-proibido').fundo, sfx: [['tacets-viram-dois', 150, .8]], compasso: 4, compassoVol: .5 },
      { texto: [c50[1]], fundo: img('mao-ergue', { foco: '68% 35%', clima: 'neve', desloca: .15, dim: .18 }), compasso: 4, compassoVol: .5 },
    ],
    visao: [
      { texto: [c51[0]], fundo: img('bronze-cinza', { tint: 'visao', clima: null }) },
      { texto: [c51[1]], fundo: img('trinta-tacets', { tint: 'visao', clima: null }) },
      { texto: [c51[2]], fundo: img('cacadores-neve', { tint: 'visao', clima: null, foco: '50% 35%' }) },
      { texto: [c51[3]], fundo: img('cabana-volta', { tint: 'visao', clima: null }) },
      { texto: T('visao', 1), fundo: fundoDe('visao', { tint: null }) },
    ],
    p30: [
      { texto: T('p30', 0, 1, 2, 3), fundo: pag('p30').fundo, passos: false, compasso: 4, compassoVol: .35 },
      { texto: pag('p30').texto.slice(4), fundo: (st) => (st.f.afogouGelunah ? img('norte-branco') : { img: I + 'olho-gelunah.jpg', kb: 'in', dim: .35, foco: '60% 45%', clima: 'neve-leve' }), passos: false, compasso: 0 },
    ],
    p33: [
      { texto: T('p33', 0, 1, 2), fundo: vid('tacets-fundo', { foco: '62% 40%', focoRetrato: '24% 40%', dim: .2 }), amb: ['fundo-do-mar', .6] },
      { texto: [pag('p33').texto[3], Object.assign({}, typeof pag('p33').texto[4] === 'string' ? { se: () => true, t: txt('p33', 4) } : pag('p33').texto[4], { voz: true })], fundo: img('luz-parede', { clima: null, dim: .12, foco: '78% 40%' }), voz: 'seguem-a-luz' },
      { texto: T('p33', 5, 6), fundo: (st) => (st.f.pulou_gromm ? img('glaciar-longe') : { img: I + 'gromm-ferido.jpg', kb: 'in', dim: .4, foco: '72% 35%', apagada: true }) },
      { se: tem(pag('p33').texto.slice(7)), texto: pag('p33').texto.slice(7), fundo: img('fenda-fechada', { foco: '60% 50%' }) },
    ],
    p34: [
      { texto: T('p34', 0), fundo: pag('p34').fundo },
      { texto: T('p34', 1), fundo: img('norte-branco', { foco: '60% 50%' }), geada: pag('p34').geada, voz: 'sem-adeus', trecho: ["Não disse adeus. Não se diz adeus a uma vizinha que vai durar mil anos depois de a nossa estrada ter virado pó; seria pretensão minha.", "I didn't say goodbye. You don't say goodbye to a neighbor who'll outlast you by a thousand years after your road has turned to dust; that would be presumptuous of me."] },
      { texto: pag('p34').texto.slice(2), fundo: fundoDe('p34', { kb: 'in' }) },
    ],
    'adeus-nuuk': [{ texto: pag('adeus-nuuk').texto, fundo: img('glaciar-longe', { foco: '66% 45%' }) }],
    p35: [
      { texto: T('p35', 0), fundo: img('estrada-sul-2', { foco: '70% 45%' }), voz: 'para-o-sul', trecho: ['Eu sabia fugir. Nunca tinha aprendido para quê.', 'I knew how to run. I had never learned what for.'] },
      { texto: T('p35', 1).concat(p35.filter((x) => x.mem && !figura(x)).map((x) => ({ se: (st) => daLuz(st).includes(x), t: x.t }))), fundo: img('nuca-apaga', { foco: '66% 40%' }), voz: 'rosto-seguinte', trecho: ['Pelo caminho, sem pressa, fui apagando a luz, uma linha de cada vez, e ensaiando o rosto seguinte, o de um homem velho e sem história, sobre quem ninguém mais cantaria.', 'Along the way, unhurried, I put out the light, one line at a time, rehearsing the next face, that of an old man with no story, one no one would ever sing about again.'] },
      foto(0), foto(1), foto(2), foto(3),
      { texto: T('p35', 2, 3, 4), fundo: img('estrada-sul-2', { foco: '70% 45%', kb: 'out' }) },
    ],
  };
  function pag2(id) { return originais[id]; }
  const originais = { p25b: pag('p25b').fundo };
  delete Q['parte-V'];
  pag('parte-V').fundo = vid('agua-tremor', { foco: '58% 50%', dim: .4 });

  // o que a página faz ao entrar fica no primeiro quadro; o que faz ao sair (escolha, jogo, fim) fica no último
  const ENTRA = ['som', 'antes', 'silencio', 'geada', 'golpe', 'capitular', 'estado', 'narracao', 'narracaoLang', 'narracaoDepois'];
  const url = (v) => (v && V + v + '.mp3').toString().replace('voz/../', '');
  L.paginas = L.paginas.flatMap((p) => {
    const qs = Q[p.id]; if (!qs) return [p];
    if (p.passos && !qs.some((q) => 'compasso' in q)) console.warn('quadros: passos sem compasso', p.id);
    return qs.map((q, k) => {
      const ult = k === qs.length - 1, o = { zona: p.zona };
      if (p.passosGigante) o.passosGigante = true; if (p.frestasSe) o.frestasSe = p.frestasSe;
      Object.keys(p).forEach((c) => { if (c === 'texto' || c === 'passos' || c === 'se') return; if (ENTRA.includes(c) ? k === 0 : ult) o[c] = p[c]; });
      const vz = q.voz; Object.assign(o, q); delete o.voz;
      Object.keys(o).forEach((c) => { if (o[c] === null) delete o[c]; });
      o.id = ult ? p.id : p.id + '.' + (k + 1); o.quadro = k + 1; o.quadros = qs.length;
      if (vz) { o.narracao = typeof vz === 'function' ? (st) => { const v = vz(st); return v ? url(v) : null; } : url(vz); o.narracaoLang = 'en'; }
      const a = p.se, b = q.se; if (a && b) o.se = (st) => a(st) && b(st); else if (a || b) o.se = a || b;
      return o;
    });
  });
})();
