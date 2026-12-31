/* ==========================================================================
   AS QUATRO VONTADES · CAPÍTULO I · AHERYN — roteiro interativo
   --------------------------------------------------------------------------
   Texto canônico = o capítulo publicado, dividido em páginas.
   Texto NOVO (ramos das escolhas) está marcado com  // NOVO  para revisão.
   Estado da história (st):
     st.luz        0–100  quanto o Aheryn deixou a luz acender
     st.aug        relação com os Aug (Nuuk, Gromm)
     st.gelunah    vínculo com Gelunah
     st.f          flags: bronze, ferido, hesitou, passoPerdido ...
   Cada parágrafo pode ser texto ou { se: st => condição, t: 'texto' }.
   ========================================================================== */

// perfil invisível: + deixa o mundo chegar perto, − mantém distância
// v21: os três Aheryns, pela Luz do momento (quieto é o cânone)
window.quieto = (st) => st.luz <= 30;
window.medido = (st) => st.luz > 30 && st.luz < 60;
window.aceso = (st) => st.luz >= 60;
window.frascoVazio = (st) => !!st.f.frascoVazio; // v51: afogou tudo e bebeu cinco goles ou mais
window.frascosSobra = (st) => Math.max(0, (st.f.frascosCheios != null ? st.f.frascosCheios : (st.f.deuPinguins ? 8 : 12)) - 1); // v37 (E6)
window.olhouGromm = (st) => !!(st.f.olhouFerida || st.f.olhouPeito); // v35
window.perfil = (st) => ((st.perfil && st.perfil.perto) || 0) - ((st.perfil && st.perfil.longe) || 0);

window.LIVRO = {
  id: 'cap01',
  titulo: 'Aheryn',
  subtitulo: 'A Luz na Borda do Mundo',
  subtituloEn: 'The Light at the Edge of the World',
  capa: 'assets/images/capa-2.jpg',
  luzInicial: 20,
  proximo: { titulo: 'Capítulo II · Laura D’Orrose, Sob a Seda', tituloEn: 'Chapter II · Laura D’Orrose, Beneath the Silk', url: 'https://marcelomartinsjorge.github.io/the4willschapter2V2/' },

  // camas sonoras extras (somam-se às do capítulo antigo)
  zonas: {
    tunel: { src: 'assets/audio/tunel-loop.mp3', volume: .45 },
    'cabana-dentro': { src: 'assets/audio/cabana-dentro-loop.mp3', volume: .55 },
    'cabana-dia': { src: 'assets/audio/cabana-dia-loop.mp3', volume: .5 },
    'cabana-amanhecer': { src: 'assets/audio/cabana-amanhecer-loop.mp3', volume: .5 },
  },

  // o diário de Aheryn (cabana, de manhã)
  diario: {
    capa: 'Um caderno de couro, mais novo do que o que guarda. Na capa, na língua que só eu leio: Lembranças do Velho Mundo. Algumas anotações de como era a vida nas Cidades-Espelho, feitas quando eu achava que a memória precisava de ajuda. Descobri depois que ela só precisava de descanso.', // NOVO
    entradas: [
      { id: 'noite', titulo: 'I. A Noite Luminosa', voz: 'noite-luminosa', texto: 'Na primeira noite de cada estação, nos reuníamos ao pôr do sol e iluminávamos juntos os nossos pensamentos, em silêncio, uma comunhão, uma grande reunião sem palavras. Noite virava dia.' }, // NOVO
      { id: 'estrelas', titulo: 'II. Estrelas', texto: 'Os pontos luminosos no céu e nossos heróis na terra. Uma vez por ano, uma grande festividade para honrar nossos heróis, vivos ou mortos, por seus avanços na filosofia, na matemática, na arquitetura, na magia, no estudo dos seres vivos e em outros conhecimentos importantes.' }, // NOVO
      { id: 'ajudantes', titulo: 'III. Ajudantes', flag: 'leu_tacets', voz: 'diario-ajudantes', img: 'assets/images/diario-tacet.jpg', texto: 'Os Tacets chegaram numa manhã, de bronze e de magia, para carregar o que não queríamos carregar. Uma invenção que nos elevou como raça dominante. O primeiro que vi na vida varria a praça toda manhã, e eu nunca a vi suja. Hoje, me procuram para me matar com a mesma disciplina com que varriam a praça.' }, // NOVO
      { id: 'outras', titulo: 'IV. Outras anotações', texto: 'Não é o momento de visitar todo o passado agora.' }, // NOVO
    ],
  },

  // a pedra debaixo da tábua
  pedra: {
    lembranca: [
      'Uma tábua solta ao lado do catre, que eu nunca preguei. Debaixo dela, embrulhada num pano, a pedra.',
      'Achei-a numa viagem, meio enterrada no cascalho de um rio seco, entre pedras que não eram da mesma família. Azul, e violeta quando a girei contra a luz, e depois cinza, como o gelo faz. Conheço pedras melhor do que a maioria, e não sei que mineral é este.',
    ], // NOVO
    recolocar: 'Recoloquei a tábua. Melhor deixá-la guardada.', // NOVO
    curta: 'Uma tábua solta ao lado do catre. Debaixo dela, embrulhada num pano, uma pedra que achei numa viagem e nunca soube o que era.', // NOVO
    levantar: 'Levantei a tábua. A pedra estava no pano, do jeito que eu a deixei.', // NOVO
    deixar: 'Recoloquei a tábua e pisei nela até assentar. A pedra ficou onde estava, sem ninguém para lhe dar nome.', // NOVO
    pergunta: 'Por que ele a leva?',
    razoes: [
      { id: 'valer', voz: 'pedra-valer', txt: 'Porque parece valer alguma coisa.', nome: 'a Pedra da Borda', resultado: 'Levei porque uma pedra assim paga um inverno, ou serve para convencer algumas bocas de que eu não existo.' }, // NOVO
      { id: 'cor', soSe: (st) => st.f.afogouGelunah, txt: 'Porque tem a cor de alguma coisa.', nome: 'a pedra azul', resultado: 'Levei porque tem a cor de alguma coisa que eu não consegui lembrar. Fiquei um tempo olhando para ela, tentando.' }, // NOVO v22 (Gelunah afogada nos goles)
      { id: 'gelunah', soSe: (st) => !st.f.afogouGelunah, voz: 'pedra-gelunah', txt: 'Porque me lembra Gelunah.', nome: 'o Olho de Gelunah', resultado: 'Levei porque tem a cor do olho dela. A Mãe do Inverno que me fez companhia, mesmo que solitária, por todos esses anos na Borda do Mundo.' }, // NOVO
      { id: 'misterio', voz: 'pedra-misterio', txt: 'Parece mágica, misteriosa.', nome: 'a pedra', resultado: 'Levei porque não sei o que é, de que material é feita. É um mistério que preciso solucionar.' }, // NOVO
    ],
  },
  diarioDespedida: {
    pergunta: 'O diário, na mesa.',
    vozLevar: 'diario-levar', vozDeixar: 'diario-deixar',
    levar: 'Coloquei o diário no fundo da mochila, embaixo do resto, como uma memória que não se quer lembrar, mas que também não se pode esquecer.', // NOVO
    deixar: 'Deixei o diário na mesa, fechado. As luzes já são provas suficientes contra mim.', // NOVO
  },

  // nomes que aparecem no resumo final
  escolhas: {
    armadilha: 'Os pinguins vivos',
    gelunah: 'Quando Gelunah passou',
    nuuk1: 'A primeira pergunta a Nuuk',
    nuuk3: 'O pedido a Nuuk',
    sinal: 'A troca com Nuuk',
    cabanas: 'As outras cabanas',
    diario: 'O diário',
    joia: 'A pedra debaixo da tábua',
    passo: 'Nos túneis com Nuuk',
    atencao: 'O que Aheryn percebeu nos túneis',
    pedra: 'A pedra de Gromm',
    destilaria: 'Com Nuuk, enchendo os frascos',
    ritual: 'Antes de beber',
    hino: 'Como cantou o hino',
    proibido: 'A magia proibida',
    jogo: 'O gelo obedece',
  },

  paginas: [

    // ===================================================== ABERTURA (v20): tela preta, a contenção
    { id: 'abertura', escuro: true, olhos: { gole: 'assets/clip/bebendo.mp4', poster: 'assets/images/gole.jpg', dia: 'assets/images/cabana-dia.jpg', cedo: 'assets/images/cabana-amanhecer.jpg',
        // v49: quem ele é e o que a luz custa, antes da primeira decisão
        prologo: [
          { cena: 'gole', voz: 'intro-1', t: 'Bebo para não precisar pensar.' },
          { cena: 'rosto', img: 'assets/images/rosto-veias.jpg', voz: 'intro-2', t: 'Sou um Lúmae. Quando um de nós pensa, a luz sobe pela pele.' },
          { cena: 'longe', img: 'assets/images/frestas.jpg', voz: 'intro-3', t: 'Essa luz se vê de longe, e há homens que me caçam por causa dela.' },
        ] },
      estado: 'seco', zona: 'borda', fundo: { img: 'assets/images/soleira.jpg', kb: 'none', dim: .95 },
      // v35: os nove dias sem bebida. v49: seis pensamentos em nove dias; os dias sem pensamento passam num piscar
      dias: { atraso: 4200, total: 9, vozTexto: 'intro-4', lista: [
        { dia: 1, id: 'dia1', voz: 'dia1', vozMais: 'dia1-mais', luz: 3, luzSolta: -1, t: 'Na primeira noite de cada estação, a cidade inteira acendia junto.', mais: 'Na Noite Luminosa nada se escondia, e de longe parecia que o chão tinha pegado fogo.' },
        { dia: 2, id: 'dia2', voz: 'dia2', vozMais: 'dia2-mais', luz: 3, luzSolta: -1, t: 'A dragã passou baixo ontem. Ou anteontem.', mais: 'Fiquei na soleira olhando até não ver mais nada, e os pulsos esquentaram.' },
        { dia: 4, id: 'dia3', voz: 'dia3', vozMais: 'dia3-mais', luz: 3, luzSolta: -1, t: 'Antes da Borda houve outros esconderijos. Lembro de quatro. Devem ter sido mais.', mais: 'Em todos, alguém acabou me achando. Foi sempre pela luz.' },
        { dia: 5, id: 'dia7', voz: 'dia7', vozMais: 'dia7-mais', luz: 3, luzSolta: -1, t: 'No século passado eu sabia o nome de todas as estrelas. Hoje chego a umas vinte e paro.', mais: 'Naquela noite cheguei a trinta e uma.' },
        { dia: 7, id: 'dia8', voz: 'dia8', vozMais: 'dia8-mais', luz: 3, luzSolta: -1, t: 'Me deram um Título. Não sobrou vivo quem saiba pronunciá-lo.', mais: 'Às vezes eu o digo baixo, para ver se ainda sai certo. Sai.' },
        { dia: 9, id: 'dia9', voz: 'dia9', luz: 3, luzSolta: -1, t: 'Há uma magia que eu recuso há cem anos. No nono dia sem beber, ela fica mais perto da mão.' },
      ], escapa: 'A luz saiu antes de eu fechar a mão. Um instante só, dourada na parede da cabana. Contei até ela descer.', vozEscapa: 'intro-escapa', vozSaida: 'intro-saida', // v37
        eco: { src: 'assets/audio/hino/louvor.mp3', ini: 6.8, dur: 6, vol: .09, lp: 700 }, // v37: o Título, ao longe
        saida: ['No décimo dia, saí para buscar mais.'] },
      texto: ['O último frasco tinha secado havia nove dias.'] }, // v35

    // ===================================================== I · BORDA DO MUNDO
    { id: 'parte-I', parte: 'I', zona: 'borda', fundo: { img: 'assets/images/codex-borda-do-mundo.webp', kb: 'in', dim: .62, clima: 'neve' },
      cartao: { num: 'I', nome: 'A Borda do Mundo', epigrafe: 'Ao frio não se pede menos frio, nem calor aos deuses. A Gelunah se dá paz e comida.', fonte: 'ditado dos caçadores de Frígia' } }, // NOVO (epígrafe)

    { id: 'p01', zona: 'borda', fundo: { img: 'assets/images/soleira.jpg', kb: 'in', foco: '72% 45%', clima: 'neve' },
      narracao: 'assets/audio/narration/line1.mp3', narracaoLang: 'en', som: 'assets/audio/corvos.mp3', capitular: true,
      texto: [
        'A neve daquele ano chegou cedo, e chegou seca, do jeito que ela manda quando anda de bom humor. Depois de tantas décadas vivendo na Borda do Mundo, é natural para mim reconhecer o estado de espírito da Mãe do Inverno.',
        { se: (st) => st.feitos['dias:abertura'] && st.luz <= 15, t: 'As mãos estavam frias. Nove dias segurando a luz sem bebida.' }, // v35 (P1)
        { se: (st) => st.feitos['dias:abertura'] && st.luz > 15 && st.luz < 30, t: 'As pontas dos dedos ainda guardavam um pouco do calor dos nove dias.' }, // v35 (P1)
        { se: (st) => st.feitos['dias:abertura'] && st.luz >= 30, t: 'Os pulsos ainda estavam quentes dos nove dias. Puxei as mangas até os dedos.' }, // v35 (P1)
        'Saí da soleira rumo à armadilha de cova que uso para capturar os pinguins. Os Aug adoram o sabor de pinguins, mas, com mais que o dobro da altura de um homem, é muito difícil capturarem um. E eles não sabem fazer armadilhas. O escambo é simples: eu junto centenas de pinguins e troco com eles por outros materiais. Pele de urso das neves, madeiras das árvores de Frígia e, claro, bebida alcoólica. Muita.',
      ] },

    { id: 'c-armadilha', silencio: 3200, falas: [{ n: 'cova-1', ms: 2400 }], zona: 'borda', fundo: { img: 'assets/images/cova.jpg', kb: 'in', dim: .4, foco: '65% 40%', clima: 'neve' },
      texto: [
        'Cheguei à beira da cova. Uma colônia nova tinha caído lá, e alguns estavam vivos. Depois de tanto tempo, ver um bicho morrer no fundo de um buraco ainda me incomoda. Restam poucas coisas que me incomodam.',
        'Três se mexiam no fundo da cova, machucados demais da queda para subir sozinhos. Um deles tinha parado de tentar e me olhava.', // NOVO
        'As pegadas na borda não vinham do lado da colônia. Vinham do lado do Glaciar Oco, em fila, muito juntas. Pinguim só corre assim quando alguma coisa vem atrás. Olhei para aquele lado e não vi nada.', // v35 (I2)
      ],
      pensa: [{ id: 'cova', t: 'Ele me olhava como eu olho para o norte.', mais: 'Toda manhã, da soleira. Nunca soube o que esperava ver lá.', luz: 3, atraso: 3600 }], // NOVO v20
      escolha: { id: 'armadilha', opcoes: [
        { eixo: 'perto', id: 'rapido', txt: 'Descer e acabar com eles, rápido.', rs: 'Acabou com eles, rápido.', luz: 4,
          resultado: ['Desci pela borda de gelo. Três vezes a mesma torção, a mesma pressa. Quando subi, a ponta dos meus dedos ainda estava acesa. Fechei as mãos dentro das mangas até apagar.'] }, // NOVO
        { eixo: 'longe', id: 'frio', txt: 'Deixar que morram sozinhos.', rs: 'Deixou que morressem sozinhos.', luz: -4,
          resultado: ['Não desci. Fiquei de costas para a cova, contando a respiração, até o fundo ficar quieto.'] }, // NOVO
        { eixo: 'perto', id: 'salvar', voz: 'cova-2', vozAtraso: 2600, txt: 'Tirar da cova o que me olhava.', rs: 'Tirou da cova o pinguim que olhava para ele.', luz: 8, fundo: { img: 'assets/images/pinguim-salvo.jpg', kb: 'in', dim: .35, foco: '70% 60%', clima: 'neve' },
          resultado: ['Desci, peguei o que me olhava pelo meio do corpo e o pus na neve, longe da borda. Ele ficou parado um tempo, depois foi embora sem pressa, sem colônia, sem família, sozinho. Aquilo me entristeceu, porque me fez pensar em mim mesmo. Os outros dois deixei como estavam.'] }, // NOVO
      ] } },

    { id: 'ponte', zona: 'borda', fundo: { img: 'assets/images/encosta.jpg', kb: 'in', dim: .45, foco: '30% 50%', lado: 'dir', clima: 'neve' },
      narracao: 'assets/audio/voz/ponte.mp3', narracaoLang: 'en',
      texto: [
        'Contei os pinguins, era o suficiente. Cem, contando os da cova.', // NOVO
        { se: (st) => st.escolhas.armadilha === 'salvar', t: 'Noventa e nove, na verdade. Para os Aug, cem.' }, // NOVO (sem voz, depois da gravação) // v43: junto da conta
        'Amarrei os pinguins no trenó e voltei à cabana para buscar os frascos, que eu levava vazios e trazia cheios. Às vezes, parece que minha vida sempre foi sobre isso.', // NOVO
      ] },

    { id: 'p02', zona: 'borda', fundo: { img: 'assets/images/codex-gelunah.webp', kb: 'out', dim: .55, foco: '40% 40%', lado: 'dir', retrato: true, clima: 'neve' },
      texto: [
        'No início eu me importava com a severidade do inverno. Claro que por aqui sempre fez frio, mas quando Gelunah, a Mãe do Inverno, se incomodava com algo, geralmente fome, ela tornava o ambiente inabitável. Exceto para mim… e para os Aug, os gigantes que são os únicos seres minimamente conscientes com quem mantenho contato desde que cheguei.',
        'Gelunah também é consciente, claro, de um jeito que não sei medir. Mas a comunicação com ela é diferente: não diria telepatia, e sim algo “espiritual”. Algo que eu, como Lúmae, devo evitar sentir. Foi exatamente esse tipo de investigação mais profunda do imaterial que levou à extinção completa dos meus semelhantes, e é o motivo de eu viver na Borda do Mundo.',
      ] },

    { id: 'p03', zona: 'borda', fundo: { img: 'assets/images/codex-lumae.webp', kb: 'none', dim: .45, retrato: true, foco: '50% 12%' }, // v35 (P3): p03 e p04 numa tela só
      texto: [
        'Alguns anos passam sem eu proferir uma única palavra. Os Aug não ligam para o que eu sou. Para eles sou o pequenino dos pinguins, e há anos isso me descansa. Aprendi a silenciar os pensamentos, por sobrevivência. Esse domínio sobre a própria mente me ensinou também a deixar de sentir o frio. Quanto mais intenso o pensamento, mais forte a luz sob a pele, e é uma atenção que não posso me dar ao luxo de atrair.',
        'O ciclo é quase sempre o mesmo: me localizam. Querem me matar porque são recompensados por isso, ou porque são justiceiros e protetores do mundo, decididos a acabar com todo praticante de magia. E a magia que me protege deles é a mesma que guia os próximos até aqui.',
        'Mas já são cinquenta e seis ou cinquenta e sete anos aqui. Sou realmente grato a Gelunah, mas é um sentimento que não devo nutrir, porque me faz brilhar e eu acho que, de algum modo, ela sabe disso.',
      ],
      // v38 (O3): a regra das veias, sentida no momento em que é explicada
      pensamento: { id: 'cabanas', pergunta: 'Uma lembrança sobe.', t: 'As outras cabanas.', opcoes: [
        { eixo: 'perto', id: 'lembrar', txt: 'Segurar a lembrança', luz: 4,
          resultado: ['Deixei vir. Outras soleiras, outras neves, sempre a mesma espera. Os pulsos esquentaram antes de eu chegar à terceira.'] },
        { eixo: 'longe', id: 'esvaziar', txt: 'Esvaziar a cabeça', luz: -2,
          resultado: ['Não deixei vir. Contei até o calor descer dos pulsos, como no nono dia.'] },
      ] } },

    { id: 'cabana-manha', zona: 'cabana-dia', fundo: { img: 'assets/images/cabana-dia.jpg', kb: 'in', dim: .4, foco: '50% 45%', lado: 'dir' },
      narracao: 'assets/audio/narration/line4.mp3', narracaoDepois: 'assets/audio/voz/cabana-manha-2.mp3', narracaoLang: 'en', capitular: true,
      texto: [
        'A cabana em que moro é pequena de propósito. Uma mesa. Um catre que não uso para dormir, porque não durmo. Fico quieto, de olhos abertos, que é o mais perto do sono que a minha espécie alcança, e deixo a noite passar por mim como a água passa pelo gelo.',
        'De manhã ela parece ainda menor, prefiro assim. Antes de sair, confiro tudo, não é paranoia.', // NOVO
      ],
      minijogo: 'cabana',
      depois: ['Estava tudo onde eu tinha deixado. Peguei os frascos e abri a porta.'], // NOVO
      explorar: {
        img: 'assets/images/cabana-dia.jpg', proporcao: 1672 / 941,
        instrucao: 'Conferir a casa', porta: 'Abrir a porta',
        fecho: 'Estava tudo onde eu tinha deixado. Peguei os frascos e abri a porta.', // NOVO
        pontos: [
          { id: 'viga', rotulo: 'A viga', x: 76, y: 8, w: 24, h: 11, som: 'viga-riscos', voz: ['viga', 'viga-conta'],
            texto: ['Um risco por inverno, na viga sobre a porta. Comecei a contar no primeiro e parei de conferir no vigésimo. Hoje a viga diz cinquenta e seis e a minha memória diz cinquenta e sete. Tanto faz.'] }, // NOVO
          { id: 'catre', rotulo: 'O catre', x: 13, y: 63, w: 25, h: 24, voz: 'catre', // v35: voz regravada
            texto: ['O catre está feito como no primeiro dia, a pele esticada, o canto dobrado. Nunca deitei nele. Uma cabana sem catre denuncia quem não dorme, e a minha precisa parecer a de um homem comum, para o caso de alguém me visitar. Nunca ninguém visitou. O catre continua feito.'] }, // NOVO
          { id: 'mesa', rotulo: 'A mesa', x: 41, y: 52, w: 15, h: 10, som: 'frascos', voz: 'mesa',
            texto: ['Os frascos em fila sobre a mesa, vazios, virados para a janela como uma plateia que já conhece o final. Doze, um por mês, se eu me comportar. Ou melhor, se eu não pensar muito.'] }, // NOVO
          { id: 'peles', rotulo: 'As peles', x: 88.5, y: 57, w: 9, h: 30,
            texto: ['Pele de urso das neves em rolos, madeira de Frígia empilhada até a altura do joelho, tudo o que os Aug aceitam em troca de pinguim. Eles não regateiam, e por isso me obrigo a ser justo.', 'Uma vez tentei explicar a Nuuk o que é troco. Depois disso, nunca mais tentei explicar nada a nenhum Aug.'] }, // NOVO
          { id: 'bacia', rotulo: 'A bacia', x: 79, y: 55, w: 9.5, h: 12, som: 'bacia-gelo',
            texto: [
              'A água do degelo na bacia tem uma película de gelo que eu quebro com o dedo toda manhã.', // NOVO
              { se: (st) => st.escolhas.armadilha === 'rapido', t: 'Lavei as mãos duas vezes. A segunda foi por causa do cheiro, que não era da água.' }, // NOVO
              { se: (st) => st.escolhas.armadilha === 'frio', t: 'Lavei as mãos por hábito, embora não tivessem matado nenhum.' }, // NOVO
              { se: (st) => st.escolhas.armadilha === 'salvar', t: 'Lavei as mãos. Havia uma pena de pinguim presa na manga, e eu a deixei onde estava.' }, // NOVO
            ] },
          { id: 'janela', rotulo: 'A janela', x: 44.5, y: 29, w: 16, h: 25, som: 'vidraca-geada',
            texto: ['O vidro é a única coisa da cabana que não fabriquei. A geada nele começa a desenhar formas se eu olho por tempo demais. Passei a manga e as formas viraram água.'] }, // NOVO
          { id: 'diario', rotulo: 'O diário', x: 53, y: 53.5, w: 7.5, h: 7, tipo: 'diario' },
          { id: 'tabua', x: 25.5, y: 73.5, w: 6, h: 7, tipo: 'pedra', oculto: true, opcional: true },
        ],
      } },

    { id: 'c-gelunah', geada: { ms: 900 }, falas: [{ n: 'gelunah-evitar', ms: 5200 }], trai: { atraso: 1400 }, zona: 'borda', fundo: { video: 'assets/video/gelunah-flight.mp4', kb: 'none', clima: 'neve-leve', focoRetrato: '70% 40%' },
      texto: [
        'Na soleira, com a mão ainda na porta, o frio mudou, e alguma coisa se apertou no peito.', // ALTERADO
        'Gelunah passou a oeste, longe, sobre a montanha mais distante. Linda. As escamas níveas devolviam o sol fraco, e ela voava quase sem bater as asas. Os olhos azul-violeta brilhavam feito pedra preciosa, e eram tristes… foi a tristeza que me apertou o peito. Parecia um aviso.',
        { se: (st) => st.f.viu_pedra, t: 'O olho dela deslizou um instante na direção da cabana. Azul, depois violeta, a cor que eu tinha girado contra a luz de manhã. Depois ela seguiu.' }, // NOVO
      ],
      olhoSe: (st) => st.f.viu_pedra,
      escolha: { id: 'gelunah', opcoes: [
        { eixo: 'perto', id: 'sentir', txt: 'Deixar o aperto no peito ficar.', luz: 10, gelunah: 1, geada: 'recua', aviso: 'Algo no frio mudou de lado.',
          resultado: ['Deixei. Por um momento não fiz nada contra ele, e as veias dos pulsos esquentaram, acesas por baixo das mangas. Ela não virou a cabeça.'] }, // NOVO
        { eixo: 'longe', id: 'esvaziar', voz: 'gelunah-olhar', vozAtraso: 1200, txt: 'Esvaziar a cabeça, como aprendi.', luz: -6, geada: 'some',
          resultado: ['Fiz o que sempre faço. Tirei da cabeça o nome dela, depois o da montanha, depois o do frio. O aperto ficou onde estava, sem nome, e o dourado não subiu.'] }, // NOVO
      ] } },

    { id: 'p07', zona: 'borda', fundo: { img: 'assets/images/codex-gelunah.webp', kb: 'in', dim: .5, foco: '40% 40%', lado: 'dir', retrato: true, clima: 'neve' },
      texto: [
        'Foi só um instante, fiquei vendo-a sumir rumo ao norte branco. Quando me recompus, atrelei o trenó e comecei a andar.', // ALTERADO
        { se: (st) => quieto(st), t: 'O trenó pesava o mesmo de sempre.' }, // NOVO v21 (quieto)
        { se: (st) => medido(st), t: 'Andei com o frio dela ainda no peito, e não fiz nada para tirá-lo de lá.' }, // NOVO v21 (medido)
        { se: (st) => aceso(st), t: 'Os Lúmae diziam que os dragões não envelhecem. Vendo Gelunah sumir no branco, quase acreditei: de longe, já não dava para saber onde ela acabava e o norte começava.' }, // NOVO v21 (aceso)
      ],
      pensa: [{ id: 'norte', luzMin: 31, t: 'Para onde ela vai, quando some no norte?', luz: 2, atraso: 4200 }], // NOVO v21
      fimDeParte: true },

    { id: 'p08', titulo: { nivel: 2, atraso: 5000 }, zona: 'borda', fundo: { img: 'assets/images/caminho-glaciar.jpg', kb: 'in', dim: .45, foco: '72% 45%', clima: 'neve' }, // v34: imagem nova, ainda na Parte I
      narracao: 'assets/audio/narration/line2.mp3', narracaoLang: 'en', som: 'assets/audio/gelo-quebrando.mp3', capitular: true,
      texto: [
        'Caminhava em direção ao Glaciar Oco, uma espécie de vilarejo da sociedade dos Aug: uma geleira gigante, cheia de fendas e túneis naturais formados pelo degelo e recongelamento milenar. Deve ser tão antiga quanto Gelunah. O gelo que a forma é diferente: ficou azul-turquesa, duro como pedra. É bonito, mas fedido.',
        { se: (st) => st.escolhas.armadilha === 'salvar', t: 'No caminho, um pinguim atravessou a neve, longe demais para eu saber se era o mesmo.' }, // NOVO
      ] },

    // NOVO v25: sozinho com o trenó. Quando o corpo para, a cabeça começa a andar; o brilho chama os caçadores.
    { id: 'treno', estado: 'alerta', zona: 'borda', fundo: { img: 'assets/images/treno.jpg', kb: 'in', dim: .45, foco: '45% 55%', clima: 'neve' },
      texto: ['Parei numa dobra da neve, onde o vento não alcançava, para descansar o ombro da corda do trenó. Foi um erro. Quando o corpo para, a cabeça começa a andar.'],
      mente: {
        limite: 3, fim: 26000,
        alerta: 'As veias estão acendendo.',
        botao: 'Respirar fundo e silenciar a mente, como aprendi.',
        fios: [
          { id: 'g1', ms: 0, t: 'O olho dela, hoje cedo. Azul, depois violeta.', voz: 'mente-gelunah-1' },
          { id: 'g2', ms: 3500, t: 'Ela não voa. É o céu que abre caminho para ela passar.', voz: 'mente-gelunah-2' },
          { id: 'h1', ms: 7500, t: 'Cantaram o meu nome uma vez, numa praça cheia de luz.', voz: 'mente-heroi-1' },
          { id: 'h2', ms: 11000, t: 'Herói de quê? De cem anos escondido, trocando pinguins por esquecimento?', voz: 'mente-heroi-2' },
          { id: 'pg', ms: 14500, se: (st) => st.escolhas.armadilha !== 'salvar', t: 'O do fundo da cova parou de tentar. Eu parei antes dele.', voz: 'mente-pinguim' },
          { id: 'pd', ms: 18500, pedra: true, se: (st) => !st.f.viu_pedra, t: 'A tábua solta, perto do catre… eu guardei alguma coisa ali. Uma vez. O quê?', voz: 'mente-pedra' },
          { id: 'pv', ms: 18500, pedra: true, se: (st) => st.f.viu_pedra, t: 'A pedra debaixo da tábua. Da cor do olho dela.', voz: 'mente-pedra-vista' },
        ],
        murmurios: [
          { t: 'Não pensar.', voz: 'mente-m1' },
          { t: 'Cinquenta e seis. Cinquenta e sete.', voz: 'mente-m2' },
          { t: 'Ela sabe.', voz: 'mente-m3' },
          { t: 'Brilhar era bonito.', voz: 'mente-m4' },
          { t: 'Apaga. Apaga.', voz: 'mente-m5' },
        ],
        cedo: 'Respirei fundo e calei um pensamento de cada vez. As minhas mãos continuaram escuras.',
        tarde: 'Respirei fundo e calei tudo. Mas tinha demorado. O dourado ainda descia dos meus pulsos, devagar, como água voltando para dentro da terra, e na neve cinzenta da tarde aquilo se via de longe.',
        nunca: 'Não calei nada. A luz chegou aos pulsos antes de mim, e por um instante a dobra da neve ficou da cor de uma vela.',
        dica: 'A tábua solta, perto do catre. Fazia anos que eu não olhava debaixo dela.',
      },
      resumoEsc: { id: 'mente', opcoes: [
        { id: 'cedo', rs: 'Silenciou a mente a tempo. Os caçadores passaram sem vê-lo.' },
        { id: 'tarde', rs: 'Demorou a silenciar a mente. O brilho chamou os caçadores.' },
        { id: 'nunca', rs: 'Deixou os pensamentos subirem. O brilho chamou os caçadores.' },
      ] } }, // NOVO v25

    { id: 'cacadores-passam', se: (st) => st.f.naoVisto, estado: 'alerta', zona: 'borda', fundo: { img: 'assets/images/cacadores-passam.jpg', kb: 'in', dim: .45, foco: '50% 40%', clima: 'neve' },
      texto: ['Primeiro, vi silhuetas no horizonte e pensei que fossem pinguins. Vinham na minha direção. Apertei os olhos e entendi: homens, na crista acima de mim. Encolhi-me ao lado do trenó, com as mãos enterradas na neve, escuro como uma pedra. Passaram sem olhar para baixo. Esperei até o último som sumir, e mais um pouco.'] }, // NOVO v25

    // NOVO v22: caçadores de Frígia. Os primeiros humanos do capítulo; diante deles, brilhar é ser descoberto.
    { id: 'cacadores', se: (st) => !st.f.naoVisto, estado: 'alerta', zona: 'borda', fundo: { img: 'assets/images/cacadores-2.jpg', kb: 'in', dim: .42, foco: '50% 50%', clima: 'neve' },
      texto: [
        'Quando levantei a cabeça, havia silhuetas na crista. Pensei em pinguins. Pinguins não ficam parados olhando para baixo. Para mim. Para as minhas mãos.', // v25
        'Desceram até uns cinquenta passos do trenó. Peles de foca, capuzes de lobo, o cheiro de óleo de baleia. Caçadores de Frígia, três: um alto, um de perna ruim e um garoto. O mais alto trazia uma besta armada, apontada para o chão, por enquanto.', // v25
        '— Você estava brilhando, velho.',
        'Ergueu a besta até a altura do meu peito.',
        '— Um Conjurador vale muito ouro em Redom. Muito ouro. Ou com os piratas da Orla.',
      ],
      escolha: { id: 'olharCacadores', pergunta: 'O que Aheryn olha?', opcoes: [
        { id: 'besta', txt: 'A besta.', flag: 'olhouBesta', rs: 'Olhou a besta.',
          resultado: ['A trava estava solta, e o dedo não estava no gatilho, estava ao lado dele. Quem segura uma besta assim já matou gente e não gostou.'] },
        { id: 'mao', txt: 'A mão do que se aproxima do trenó.', flag: 'olhouMao', rs: 'Olhou a mão perto do trenó.',
          resultado: ['O de perna ruim já estava a três passos do trenó, a mão aberta, contando os pinguins.'] },
        { id: 'novo', txt: 'Os olhos do mais novo.', flag: 'olhouNovo', rs: 'Olhou os olhos do mais novo.',
          resultado: ['O mais novo não devia ter vinte invernos. Olhava os pinguins e engolia em seco, de um jeito que eu já tinha visto em outros rostos. Fome de dias.'] },
      ] } },

    { id: 'c-cacadores', se: (st) => !st.f.naoVisto, estado: 'alerta', zona: 'borda', fundo: { img: 'assets/images/cacadores-besta-2.jpg', kb: 'out', dim: .45, foco: '50% 45%', focoRetrato: '45% 35%', clima: 'neve' },
      texto: [
        { se: (st) => quieto(st), t: 'Mantive as mãos dentro das mangas. O que tinham visto de longe já não estava lá.' },
        { se: (st) => medido(st), t: 'Senti os pulsos quentes dentro das mangas e torci para que a luz do dia bastasse para esconder.' },
        { se: (st) => aceso(st), t: 'As veias dos meus pulsos ainda estavam acesas. Ele não precisava de outra prova.' },
      ],
      escolha: { id: 'cacadores', pergunta: 'O que Aheryn faz?', opcoes: [
        { eixo: 'perto', id: 'dar', txt: 'Dar parte dos pinguins.', rs: 'Deu parte dos pinguins.', flag: 'deuPinguins', voz: 'cacador-dar', vozAtraso: 1700,
          resultado: [
            { se: (st) => !st.f.olhouMao, t: 'Soltei a corda de trás do trenó e deixei uns vinte rolarem para a neve.' },
            { se: (st) => st.f.olhouMao, t: 'Soltei a corda de trás do trenó e deixei uns vinte rolarem até os pés do de perna ruim, que era quem ia buscá-los de qualquer jeito.' },
            '— Levem esses e sigam o caminho de vocês.',
            'Redom ficava no fim de uma viagem muito longa. A fome deles estava ali, ao alcance da mão.', // v34
            'O da besta demorou a baixar a arma. Quando baixou, os três recolheram os pinguins sem pressa e sem agradecer, e sumiram atrás da crista. Vinte pinguins a menos. Os Aug iam notar.',
          ] },
        { eixo: 'longe', id: 'mentir', txt: 'Fingir ser um velho caçador a serviço dos gigantes.', rs: 'Mentiu que os pinguins eram dos gigantes.', luzMax: 45, travaAcesaTxt: 'As mãos estão acesas demais para mentir.', voz: 'cacador-mentir', vozAtraso: 1700,
          resultado: [
            'Puxei o capuz, curvei os ombros e deixei a voz sair rouca.',
            '— São do Glaciar. Os gigantes esperam por eles. Quem mexer no trenó vai explicar aos gigantes.',
            { se: (st) => st.f.olhouMao, t: 'Disse isso olhando para o de perna ruim, não para o chefe. Ele tirou a mão de perto do trenó primeiro.' }, // v38 (O6)
            'O da besta olhou para o norte, para a sombra azul do Glaciar. Em Frígia se sabe o tamanho dos Aug. Recuaram de costas até a crista.',
          ] },
        { eixo: 'longe', id: 'lutar', voz: [['cacador-lutar-1', 1600], ['cacador-lutar-ombro', 6400], ['cacador-matar-2', 11200]], txt: 'Sacar a espada curta.', rs: 'Lutou com a espada curta e matou o da besta.', flag: 'feridoBesta', flags: ['matouCacadores'], luz: 5,
          fundo: { img: 'assets/images/cacadores-luta.jpg', kb: 'in', dim: .42, foco: '55% 40%', clima: 'neve' },
          resultado: [
            'A espada curta saiu da bainha antes que eu terminasse de decidir. Fazia décadas que eu não a usava para nada além de cortar corda.',
            '— Último aviso. Ou o trenó, ou a estrada.',
            { se: (st) => st.f.olhouBesta, t: 'Eu sabia que ele ia atirar, e não fui rápido o bastante.' },
            'A seta entrou no meu ombro direito e me girou meio corpo. Cheguei nele assim mesmo, torto, antes que armasse a segunda, e a lâmina entrou abaixo das costelas, até o cabo.',
            'Ele caiu de costas na neve, me olhando sem entender. O de perna ruim puxou o mais novo para trás da crista. Não voltaram para buscar o companheiro.',
            'Fiquei de joelhos ao lado dele até ele parar. Mais de cinquenta anos escondido na Borda do Mundo, e o que eu fiz para continuar vivo foi isso.',
            'Arranquei a seta sozinho, sentado na neve. O braço ainda respondia, mas cada vez que eu fechava a mão, a dor subia até a nuca e apagava todo o resto.',
          ] }, // v24: só a espada mata; a magia dele não mata
        { id: 'gelo', voz: 'cacador-gelo', vozAtraso: 4200, txt: 'Erguer o gelo entre nós, para assustá-los.', rs: 'Ergueu o gelo para assustá-los.', luz: 10, flag: 'viramLuz', aviso: 'Os caçadores viram a luz.',
          fundo: { img: 'assets/images/cacadores-muro.jpg', kb: 'in', dim: .42, foco: '50% 45%', clima: 'neve' },
          resultado: [
            'Pus a mão na neve. A luz subiu dos dedos até o pulso, e o gelo respondeu como um vizinho a quem se pede um favor pequeno: rompeu a neve entre nós em lascas da minha altura, uma fileira torta de dentes azuis.',
            { se: (st) => st.f.olhouBesta, t: 'Eu já sabia para onde ia a seta antes de ela sair. Dei um passo para o lado, e ela se partiu contra o gelo.' },
            { se: (st) => !st.f.olhouBesta, t: 'O da besta disparou por reflexo. A seta se partiu contra o gelo, a um palmo do meu ombro.' },
            '— Vão. Antes que eu esqueça que estou sendo gentil.',
            'Largaram a besta na neve e correram sem olhar para trás. Mas olharam para a minha mão antes de correr, e os três a viram acesa.',
            'Talvez contassem aquilo numa taverna de Frígia. Talvez alguém ouvisse.',
          ] }, // v24: muro de gelo, não fenda
        { eixo: 'perto', id: 'fome', txt: 'Dar comida ao mais novo.', rs: 'Deu comida ao mais novo.', flag: 'deuComida', luz: 3, travaSe: (st) => !st.f.olhouNovo, travaTxt: 'Não reparei em nada que me dissesse isso.', voz: [['cacador-fome', 600], ['cacador-fome-2', 900]],
          resultado: [
            '— Vocês estão com fome, não com raiva. Tem diferença, e eu conheço as duas.',
            '— E se eu for mesmo um Conjurador, acham que uma besta basta?', // v35 voz
            'Peguei cinco pinguins e pus nas mãos do mais novo, não nas do líder. O garoto ficou parado, segurando os bichos contra o peito.',
            'O alto baixou a besta.', // v46 (F5)
            'O garoto perguntou, ainda com os pinguins no colo:', // v43 clareza
            '— De onde você é, velho?',
            'Não respondi. Foram embora pelo mesmo caminho por onde vieram, e o mais novo olhou para trás duas vezes.',
          ] },
      ] } },

    // ===================================================== II · GLACIAR OCO
    { id: 'parte-II', parte: 'II', zona: 'glaciar', fundo: { img: 'assets/images/entrada-glaciar.jpg', kb: 'in', dim: .62, clima: 'neve' },
      cartao: { num: 'II', nome: 'O Glaciar Oco', epigrafe: 'Os Aug contam os anos pelas vezes que o gelo racha. Contam devagar.', fonte: 'anotação à margem de um mapa do norte' } }, // NOVO (epígrafe)

    // NOVO v25: o resto do caminho até o Glaciar, conforme o que aconteceu com os caçadores
    { id: 'chegada-glaciar', zona: 'glaciar', fundo: { img: 'assets/images/entrada-glaciar.jpg', kb: 'in', dim: .5, foco: '60% 55%', clima: 'neve' },
      texto: [
        { se: (st) => st.f.naoVisto, t: 'Passei o dia sem ser visto. Era assim que eu gostava que os dias fossem.' },
        { se: (st) => !st.f.naoVisto && st.escolhas.cacadores === 'dar', t: 'Cheguei ao Glaciar com o trenó mais leve: oitenta e poucos pinguins. Os Aug sabem contar até cem quando o assunto é comida.' },
        { se: (st) => !st.f.naoVisto && st.escolhas.cacadores === 'mentir', t: 'Tinha usado o nome dos Aug para assustar homens. Se soubessem o medo que metem nos outros, dominariam o mundo. Ainda bem que só querem pinguim.' },
        { se: (st) => !st.f.naoVisto && st.escolhas.cacadores === 'lutar', t: 'Puxei o trenó com a mão esquerda até o Glaciar, com o braço direito morto ao lado do corpo e o sangue endurecido na manga. Com sorte, o álcool ia afogar a dor.' },
        { se: (st) => !st.f.naoVisto && st.escolhas.cacadores === 'gelo', t: 'Olhei para trás o resto do caminho. Ninguém me seguia, o que não me deixou mais tranquilo.' },
        { se: (st) => !st.f.naoVisto && st.escolhas.cacadores === 'fome', t: 'O trenó estava cinco pinguins mais leve. Não senti diferença no peso.' },
        'A boca do Glaciar Oco me engoliu como sempre: devagar, azul, e com aquele cheiro.',
      ] }, // NOVO v25

    { id: 'p09', estado: 'companhia', antes: { som: 'passosAug', ms: 1900 }, zona: 'tunel', fundo: { img: 'assets/images/nuuk.jpg', kb: 'in', dim: .38, foco: '62% 8%', focoRetrato: '56% 12%', clima: 'cristais' },
      texto: [
        'Geralmente faço o combinado com o líder deles, Gromm, o Quebra-Marfim, título dado a ele pelos próprios Aug por derrubar um Mamute Colossal com as próprias mãos. Mas naquela noite, quem me recepcionou foi um gigante menor, chamado Nuuk. Disse que Gromm estava com problemas de intestino.',
        { se: (st) => st.f.feridoBesta, t: 'Nuuk farejou o ar antes de falar.' }, // NOVO v25
        { se: (st) => st.f.feridoBesta, t: '— UCÊ SANGUE.' }, // NOVO v25
        { se: (st) => st.f.feridoBesta, t: '— Não é nada.' }, // NOVO v25
        '— GROMM BARRIGA RUIM, JÁ CAGAR UM URSO. NUUK FALAR COM UCÊ.',
        'Não perguntei como se mede isso.', // v35 (H1)
        { se: (st) => !st.f.deuPinguins, t: '— Certo, Nuuk. Vim falar dos pinguins, tenho uma centena deles. Ainda tenho na minha cabana muita madeira e pele. Nessa temporada preciso apenas de banha e do destilado.' },
        { se: (st) => st.f.deuPinguins, t: '— Certo, Nuuk. Vim falar dos pinguins. São menos do que eu queria, oitenta e poucos. Ainda tenho na minha cabana muita madeira e pele. Nessa temporada preciso apenas de banha e do destilado.' }, // NOVO v22
        { se: (st) => st.f.deuPinguins, t: '— PINGUIM POUCO. BEBIDA POUCA.' }, // NOVO v22
        { se: (st) => st.f.deuPinguins, t: 'Era o comércio mais honesto que eu conhecia.' }, // v35 (H2)
        { se: (st) => quieto(st), t: 'Nuuk demorou a responder, olhando para os pinguins.' }, // NOVO v21 (quieto)
        { se: (st) => medido(st), t: 'Nuuk tinha líquen novo nos ombros. Fazia um ano que eu não o via.' }, // NOVO v21 (medido)
        { se: (st) => aceso(st), t: 'Os Aug vivem tão devagar que o musgo cresce neles como cresce nas pedras. Nuuk tinha líquen novo nos ombros, e eu calculei sem querer quantos invernos aquilo levava para pegar.' }, // NOVO v21 (aceso)
      ],
      // v38 (O7): o sinal de troca dos Aug (o Cap. V o usa com Hessa)
      escolha: { id: 'sinal', pergunta: 'Como Aheryn fecha a troca?', opcoes: [
        { eixo: 'perto', id: 'sinal', txt: 'Fazer o sinal de troca.', rs: 'Fez o sinal de troca dos Aug.', flag: 'sinal',
          resultado: ['Abri a mão sobre o peito e depois a virei para baixo, como quem entrega um peso. É o sinal dos Aug para uma troca justa.', 'Nuuk fez o mesmo, devagar, com uma mão maior que o meu peito.'] },
        { eixo: 'perto', id: 'esperar', txt: 'Esperar que Nuuk faça primeiro.', rs: 'Esperou Nuuk fazer o sinal primeiro.', flag: 'sinal',
          resultado: ['Os Aug agem como se tivessem todo o tempo do mundo. Eu realmente tenho.', 'Nuuk acabou abrindo a mão sobre o peito e a virou para baixo, como quem entrega um peso. É o sinal dos Aug para uma troca justa. Devolvi o gesto.'] },
        { eixo: 'longe', id: 'apontar', txt: 'Só apontar o trenó.', rs: 'Só apontou o trenó.',
          resultado: ['Nuuk olhou para a minha mão vazia antes de olhar para os pinguins.'] },
      ] } },

    { id: 'c-passo', zona: 'tunel', fundo: { video: 'assets/video/glaciar-walk.mp4', img: 'assets/images/seguindo-nuuk.jpg', dim: .35, foco: '38% 55%', clima: 'cristais' }, passosGigante: true,
      texto: [
        { se: (st) => st.f.sinal, t: 'Feita a troca, ele se virou. Por mais lentos que sejam a cada passo, a estatura deles me obriga a correr para acompanhá-lo.' }, // v46 (F2)
        { se: (st) => !st.f.sinal, t: 'Ele não respondeu, só se virou. Por mais lentos que sejam a cada passo, a estatura deles me obriga a correr para acompanhá-lo.' },
      ],
      escolha: { id: 'passo', opcoes: [
        { eixo: 'perto', id: 'correr', txt: 'Correr atrás dele.',
          resultado: ['Mantive o passo, meio correndo, meio escorregando, a respiração virando fumaça na frente do rosto.'] }, // NOVO
        { eixo: 'longe', id: 'ritmo', txt: 'Andar no meu ritmo e seguir as pegadas dele.', luz: 3, flag: 'passoPerdido',
          resultado: ['Perdi as costas dele duas vezes nas curvas do túnel, mas pegadas daquele tamanho só podiam ser de Nuuk. Ele não diminuiu o passo por mim.', 'Andando sozinho entre paredes que brilham, é difícil não pensar, e as veias dos pulsos me lembraram disso.'] }, // NOVO
      ] } },

    { id: 'p11', zona: 'tunel', fundo: { img: 'assets/images/dois-aug.jpg', kb: 'in', dim: .42, foco: '70% 55%', clima: 'cristais' },
      texto: [
        { se: (st) => st.f.passoPerdido, t: 'Quando o alcancei, ele estava parado numa curva, olhando para o outro lado.' }, // NOVO
        'Gromm era mais educado, pensei. Quando me contou a história do Mamute, levou algumas horas para dizer o que uma criança humana diria em três frases. Fiquei as horas todas. Foi a conversa mais longa que tive naquela década.', // v37 (E2)
        'Segui Nuuk pelos túneis. Os Aug não são numerosos: mesmo ali, na maior concentração da população deles, vi cerca de quatro ou cinco pelo caminho. É muito raro vê-los conversando entre si, mas me peguei ouvindo a conversa entre dois deles, mesmo a muitos passos de distância.',
        '— GROMM TAR MAL.',
        '— NUM CONSEGUIR FICAR DE PÉ.',
        '— NUNCA VER GROMM ASSIM.',
        'Quando nos viram, calaram.', // v46 (F3)
      ],
      escolha: { id: 'atencao', pergunta: 'O que Aheryn percebe?', opcoes: [
        { eixo: 'perto', id: 'nuuk', txt: 'Nuuk.',
          resultado: ['Ele pisava sempre no mesmo lugar do túnel, onde o gelo já tinha afundado em duas marcas largas. Devia ter feito aquele caminho mil vezes.'] }, // NOVO
        { id: 'gelo', txt: 'O gelo.', luz: 2,
          resultado: ['Por baixo da camada turquesa há outra, mais escura, e por baixo dela outra. Contei sete antes de o azul ficar escuro demais.'] }, // NOVO
        { id: 'cheiro', txt: 'O cheiro.',
          resultado: ['Peixe velho, gordura e, por baixo, um doce que eu conhecia bem.'] }, // NOVO
      ] } },

    { id: 'd-nuuk', zona: 'tunel', fundo: { img: 'assets/images/nuuk.jpg', kb: 'out', dim: .4, foco: '62% 8%', clima: 'cristais' },
      texto: [
        'Quis perguntar a Nuuk o que se passava com Gromm. Os Aug têm dois estômagos e digerem quase qualquer coisa. Já vi Nuuk comer uma corda.', // v35 (H3)
      ],
      dialogo: { interlocutor: 'Nuuk', rodadas: [
        { id: 'nuuk1', pergunta: 'O que Aheryn pergunta a Nuuk?', opcoes: [
          { eixo: 'perto', id: 'contou', txt: 'Nuuk, o que exatamente Gromm te contou? Como ele está?', canon: true },
          { eixo: 'longe', id: 'morrendo', txt: 'Ele está morrendo, Nuuk?', aug: -1, aviso: 'Nuuk ouviu a pergunta inteira.' }, // NOVO
          { eixo: 'perto', id: 'pedra', txt: 'Os Aug não adoecem da barriga, Nuuk. Vocês digerem pedra.', luzMin: 60, flag: 'deduziu', resposta: 'NUUK NUM SABER.' }, // NOVO v21 (só o Aheryn aceso)
          { eixo: 'longe', id: 'silencio', txt: '…', silencio: true, luz: -2, luzMax: 80 },
        ], resposta: 'GROMM NUM FALAR. SÓ GRUNHIR.' },
        { id: 'nuuk2', pergunta: 'O que Aheryn diz?', opcoes: [
          { eixo: 'perto', id: 'ver', txt: 'Posso ver ele?', canon: true },
          { eixo: 'longe', id: 'deixar', txt: 'Tudo bem. Não é da minha conta.', aug: -1, luz: -2, fim: true, flag: 'pulou_gromm', resposta: 'NUUK LEVAR UCÊ BEBIDA.' }, // NOVO
          { eixo: 'longe', id: 'silencio', txt: '…', silencio: true, luz: -2, luzMax: 80, fim: true, flag: 'pulou_gromm', resposta: 'NUUK LEVAR UCÊ BEBIDA.' },
        ], resposta: 'GROMM NUM CONSEGUIR FICAR DE PÉ.' },
        { id: 'nuuk3', pergunta: 'O que Aheryn diz?', opcoes: [
          { eixo: 'perto', id: 'ajudar', txt: 'Às vezes consigo ajudá-lo.', canon: true, aug: 1, aviso: 'Nuuk guardou a resposta.' },
          { eixo: 'longe', id: 'exigir', txt: 'Me leve até ele, Nuuk.', aug: -1, luz: 3 }, // NOVO
        ], resposta: 'NUUK LEVAR UCÊ.' },
      ] },
      depois: [
        { se: (st) => st.escolhas.nuuk1 === 'morrendo' || st.escolhas.nuuk2 === 'deixar', t: 'Nuuk caminhou um pouco mais rígido depois da conversa, os ombros mais altos do que antes.' }, // ALTERADO
        { se: (st) => !st.f.pulou_gromm, t: 'Não sabia se queria mesmo ajudá-lo. Queria entender o que tinha derrubado o maior dos Aug. O passo de Nuuk hesitou, e o corpo dele mudou de direção, para longe do destilado.' },
        { se: (st) => st.f.pulou_gromm, t: 'Nuuk não mudou de direção. Seguiu reto, rumo ao destilado, e o mal-estar de Gromm ficou onde estava, sem que eu o visse.' }, // NOVO
      ] },

    { id: 'v-glaciar', se: (st) => !st.f.pulou_gromm, zona: 'glaciar', fundo: { img: 'assets/images/aposento.jpg', kb: 'in', dim: .4, foco: '30% 55%', lado: 'dir', clima: 'cristais' },
      texto: [
        'O “aposento” de Gromm é um grande amontoado de ossos sobre uma pilha de rochas e ossos menores, formando um platô da altura de dois Aug, um tanto afastado do centro do Glaciar Oco.',
        { se: (st) => quieto(st), t: 'Subi atrás de Nuuk.' }, // NOVO v21 (quieto)
        { se: (st) => medido(st), t: 'Os ossos de baixo eram mais velhos que os de cima. Os Aug constroem como dormem, devagar, uma estação por vez.' }, // NOVO v21 (medido)
        { se: (st) => aceso(st), t: 'Ossos de baleia na base, de mamute no meio, de urso no alto. Quem soubesse ler aquilo leria ali a história do Glaciar Oco em restos de refeição. Os Lúmae teriam passado anos estudando aquilo. Eu só subi por cima.' }, // NOVO v21 (aceso)
      ] },

    { id: 'c-bronze', se: (st) => !st.f.pulou_gromm, zona: 'glaciar', fundo: { img: 'assets/images/aposento.jpg', kb: 'out', dim: .38, foco: '40% 80%', lado: 'dir', clima: 'cristais' },
      texto: [
        'Era a primeira vez que eu pisava ali. Havia dezenas, talvez centenas, de pedaços de bronze espalhados pelo chão. Bronze não sai da terra, é liga, e os Aug não sabem fundir cobre nem estanho. Aquilo não tinha o que fazer ali.',
      ] }, // v38 (O9): a escolha do bronze foi para o minijogo de olhar

    // v35: olhar de longe, antes de Gromm notar. Dois olhares no tempo de uma respiração.
    { id: 'olhar-gromm', se: (st) => !st.f.pulou_gromm, zona: 'glaciar', fundo: { img: 'assets/images/olhar-aposento.jpg', kb: 'in', dim: .4, foco: '70% 50%', focoRetrato: '82% 55%', clima: 'cristais' },
      texto: ['Nuuk parou na soleira do aposento. Gromm ainda não tinha nos visto.'],
      minijogo: 'olhar',
      olhar: {
        img: 'assets/images/olhar-aposento.jpg', proporcao: 1920 / 1072, instrucao: 'Olhar sem ser visto', max: 2, janela: 12, janelaAceso: 9, luz: 2, fechaBtn: 'Gromm se mexeu',
        nada: 'Não olhei nada com atenção. Na casa dos outros não se encara o dono.',
        pontos: [
          { id: 'ferida', rotulo: 'A ferida', x: 82.7, y: 52, w: 6, h: 7, flag: 'olhouFerida',
            texto: 'O flanco esquerdo de Gromm estava aberto, e a carne em volta tinha escurecido. Lá dentro havia alguma coisa escura e lisa, que não era osso nem carne.' },
          { id: 'peito', rotulo: 'O peito', x: 82, y: 42.5, w: 7, h: 6.5, flag: 'olhouPeito',
            texto: 'Gromm respirava em dois tempos: puxava o ar, parava no meio e só depois terminava. Do lado esquerdo do peito, a pele estava roxa, sem corte nenhum, e uma costela daquele lado não subia com as outras.' },
          { id: 'cacos', rotulo: 'Um caco', x: 68, y: 80, w: 34, h: 18, flag: 'viuCacos', flags: ['examinou_bronze'], som: 'bronze-caco', voz: (st) => (st.f.leu_tacets ? 'bronze-2' : 'bronze-1'),
            texto: (st) => 'Peguei um caco. Frio, pesado para o tamanho, com as bordas ainda vivas, de quem quebrou há pouco. Bronze aqui?' + (st.f.leu_tacets ? ' Nada bom.' : '') }, // v38 (O9)
          { id: 'pes', rotulo: 'Os pés de Nuuk', x: 22, y: 72, w: 30, h: 30, flag: 'olhouPes', flags: ['leuNuuk'],
            texto: 'Os pés de Nuuk tinham parado na soleira, já virados para a saída. Os Aug não recuam diante de quase nada.' },
        ],
      },
      depois: [
        { se: (st) => st.f.olhouFerida, t: 'O flanco esquerdo de Gromm estava aberto, e a carne em volta tinha escurecido. Lá dentro havia alguma coisa escura e lisa, que não era osso nem carne.' },
        { se: (st) => st.f.olhouPeito, t: 'Gromm respirava em dois tempos: puxava o ar, parava no meio e só depois terminava. Do lado esquerdo do peito, a pele estava roxa, sem corte nenhum, e uma costela daquele lado não subia com as outras.' },
        { se: (st) => st.f.viuCacos, t: 'Peguei um caco. Frio, pesado para o tamanho, com as bordas ainda vivas, de quem quebrou há pouco. Bronze aqui?' },
        { se: (st) => st.f.viuCacos && st.f.leu_tacets, t: 'Nada bom.' },
        { se: (st) => st.f.viuCacos, t: 'Larguei o caco onde estava. Depois disso fiquei de sobreaviso, com o peso nos calcanhares.' },
        { se: (st) => st.f.olhouPes, t: 'Os pés de Nuuk tinham parado na soleira, já virados para a saída. Os Aug não recuam diante de quase nada.' },
        { se: (st) => !st.f.olhouFerida && !st.f.olhouPeito && !st.f.viuCacos && !st.f.olhouPes, t: 'Não olhei nada com atenção. Na casa dos outros não se encara o dono.' },
      ] },

    { id: 'p15', golpe: { ms: 1300 }, antes: { som: 'respira', ms: 2400 }, se: (st) => !st.f.pulou_gromm, zona: 'glaciar', fundo: { img: 'assets/images/gromm.jpg', kb: 'in', dim: .4, foco: '72% 35%', clima: 'cristais' },
      texto: [
        '— O que são esses pedaços de metal espalhados pelo chão, Nuuk? — perguntei baixo.',
        '— SUJEIRA.',
        'Os Aug não sabem falar baixo. Ou falam em tom normal e eu os ouço gritar, porque são gigantes. Nunca vou saber. Nunca serei um Aug.', // v35
        'Gromm ergueu a cabeça dos ossos, cobriu o flanco com a mão e gritou de dor.', // v37 (E3)
        '— O QUE GROMM FALAR, NUUK?! GROMM MAL, NUM QUERER VER NINGUÉM, NEM PEQUENINO.',
      ] },

    // NOVO v20: Gromm grita com Nuuk por ter trazido o pequenino. Nenhuma opção é segura.
    { id: 'c-culpa', se: (st) => !st.f.pulou_gromm, zona: 'glaciar', fundo: { img: 'assets/images/gromm.jpg', kb: 'out', dim: .42, foco: '72% 35%', clima: 'cristais' },
      texto: ['Nuuk olhou para mim e depois para o chão.'],
      escolha: { id: 'culpa', pergunta: 'Gromm grita com Nuuk. O que Aheryn faz?', opcoes: [
        { eixo: 'perto', id: 'assumir', txt: 'Tomar a culpa para mim.', rs: 'Tomou a culpa para si.', aug: 1, flag: 'culpaMinha', aviso: 'Nuuk sabe quem mentiu por ele.',
          resultado: ['— Fui eu que insisti em vir, Gromm. Nuuk não queria me trazer.', 'Nuuk soltou o ar devagar, um som de fole velho. Gromm virou a cabeça para mim, e era isso que eu queria: que ele olhasse para mim e não para Nuuk.'] },
        { eixo: 'longe', id: 'calar', txt: '…', silencio: true, rs: 'Ficou em silêncio.',
          resultado: ['Nuuk encolheu o pescoço entre os ombros, um gigante tentando caber num lugar menor que ele.'] },
        { eixo: 'longe', id: 'nuuk', txt: 'Deixar a culpa com Nuuk.', rs: 'Deixou a culpa com Nuuk.', aug: -1, flag: 'culpaNuuk', aviso: 'Nuuk sabe quem mentiu sobre ele.',
          resultado: ['— Foi Nuuk que me chamou, Gromm.', 'Era mentira, e Nuuk sabia. Não olhou para mim. Gromm rosnou para ele do fundo do peito, e Nuuk recuou até a entrada.'] },
      ] } },

    { id: 'p16', checkpoint: true, se: (st) => !st.f.pulou_gromm, zona: 'glaciar', fundo: { img: 'assets/images/gromm-ferido.jpg', kb: 'in', dim: .45, tint: 'sangue', foco: '72% 35%' },
      texto: [
        { se: (st) => !st.escolhas.culpa || st.escolhas.culpa === 'calar', t: 'Falei com Gromm, não com Nuuk.' },
        { se: (st) => st.escolhas.culpa === 'assumir' || st.escolhas.culpa === 'nuuk', t: 'Continuei antes que Gromm respondesse.' }, // NOVO v20
        '— Vim te ajudar, Gromm. Sei que está mal da barriga.',
        '— SE PEQUENINO ANDAR MAIS PERTO DE GROMM, PEQUENINO ESMAGADO.',
        { se: (st) => !st.f.olhouFerida, t: 'Havia um líquido viscoso escorrendo pelo chão próximo a Gromm, e não eram fezes. Era sangue, bastante sangue.' },
        { se: (st) => st.f.olhouFerida, t: 'De perto, o sangue tinha juntado numa poça entre os ossos. Era mais do que eu tinha visto da soleira.' }, // v35
        { se: (st) => !st.f.olhouFerida, t: '— Você está ferido, Gromm?' },
        { se: (st) => st.f.olhouFerida, t: '— Isso não foi a barriga, Gromm.' }, // v35
      ] },

    { id: 'c-pedra', se: (st) => !st.f.pulou_gromm, zona: 'glaciar', fundo: { img: 'assets/images/gromm-pedra.jpg', kb: 'out', dim: .5, foco: '58% 40%' },
      texto: [ 'Ele não me respondeu, não da maneira que eu esperava. A reação dele foi se erguer dos ossos, com um urro mais de dor que de raiva, e jogar uma pedra, maior que meu torso, na minha direção.' ],
      escolha: { id: 'pedra', urgente: true, cinema: 'pedra', opcoes: [
        { id: 'desviar', golpe: 500, txt: 'Jogar o corpo para o lado.',
          fundo: { img: 'assets/images/gromm-desvia.jpg', kb: 'in', dim: .4, foco: '45% 45%' },
          resultado: ['Me joguei para o lado. A pedra passou tão perto que senti o vento dela no rosto, e se arrebentou contra o gelo atrás de mim.'] }, // v27
        { eixo: 'perto', id: 'ficar', txt: 'Ficar onde estou, de mãos abertas.', morte: true, // v27: a pedra mata; game over volta à entrada do Glaciar
        },
        { id: 'magia', golpe: 500, txt: 'Erguer o gelo entre mim e a pedra.', luz: 12, aug: -1, flag: 'magiaGromm', aviso: 'Gromm viu a luz.',
          fundo: { img: 'assets/images/gromm-barreira.jpg', kb: 'in', dim: .4, foco: '40% 45%' },
          resultado: ['Não pensei. A luz subiu antes de mim, e o gelo do chão se ergueu numa lâmina entre nós. A pedra se partiu contra ela a um palmo do meu peito, e os pedaços caíram entre os ossos.', 'Gromm parou de bufar. Nuuk deu um passo para trás.'] }, // NOVO
      ] } },

    // v35: antes de sair, o que Aheryn viu de longe pode virar conselho. Fica gravado para a volta ao Glaciar.
    { id: 'dica-gromm', se: (st) => !st.f.pulou_gromm && olhouGromm(st), zona: 'glaciar', fundo: { img: 'assets/images/gromm-ferido.jpg', kb: 'out', dim: .45, tint: 'sangue', foco: '72% 35%' },
      silencio: 1600, soletra: ['— AHERYN.'], // v37 (S4) + v38: o nome, letra a letra
      texto: ['— AHERYN.', 'Do fundo dos ossos, só o nome. Gromm era o único ser vivo que o sabia. Eu tinha dito numa troca, muitos invernos antes, e ele guardou.', 'Nuuk falou da soleira, sem tirar os olhos de Gromm:', '— IR EMBORA OU GROMM MATAR.', 'Era um aviso, não uma ameaça. Percebi na voz de Nuuk o medo que ele sentia de Gromm.'], // v37 (E5)
      escolha: { id: 'dicaGromm', pergunta: 'O que Aheryn diz antes de sair?', opcoes: [
        { eixo: 'perto', id: 'precisa', soSe: (st) => st.f.olhouFerida, txt: 'Dizer a Gromm o que viu na ferida.', rs: 'Disse a Gromm o que viu na ferida.', aviso: 'Gromm ouviu.', voz: 'dica-precisa', vozAtraso: 700,
          resultado: ['— Ficou alguma coisa dentro dessa ferida, Gromm. Tire antes que ela feche, e lave com água de degelo, não com neve.', 'Gromm não respondeu. Virou a cara para a parede de ossos, e o peito dele subiu e parou no meio, como antes.'] },
        { eixo: 'perto', id: 'vaga', soSe: (st) => st.f.olhouPeito, txt: 'Dizer a Gromm o que viu no peito dele.', rs: 'Disse a Gromm o que viu no peito dele.', aviso: 'Gromm ouviu.', voz: 'dica-vaga', vozAtraso: 700,
          resultado: ['— Não se deite sobre esse lado, Gromm. E não deixe ninguém apertar.', 'Gromm não respondeu. Fechou os olhos, e o peito dele subiu e parou no meio, como antes.'] },
        { eixo: 'longe', id: 'nenhuma', txt: 'Seguir a mentira da barriga.', rs: 'Deixou a mentira da barriga em pé.',
          resultado: ['— Certo, vamos buscar a bebida. Espero que melhore da dor de barriga, Gromm.'] },
      ] } },

    { id: 'p18', soletra: ['— AHERYN.'], silencio: (st) => (!st.f.pulou_gromm && !olhouGromm(st) ? 1600 : 0), zona: 'tunel', fundo: { clip: 'assets/clip/tunel.mp4', img: 'assets/images/seguindo-nuuk.jpg', dim: .45, clima: 'cristais' },
      texto: [
        { se: (st) => !st.f.pulou_gromm && !olhouGromm(st), t: '— AHERYN.' }, // v37 (E5)
        { se: (st) => !st.f.pulou_gromm && !olhouGromm(st), t: 'Do fundo dos ossos, só o nome. Gromm era o único ser vivo que o sabia. Eu tinha dito numa troca, muitos invernos antes, e ele guardou.' }, // v37 (E5)
        { se: (st) => !st.f.pulou_gromm && !olhouGromm(st), t: 'Nuuk falou da soleira, sem tirar os olhos de Gromm:' }, // v43 clareza
        { se: (st) => !st.f.pulou_gromm && !olhouGromm(st), t: '— IR EMBORA OU GROMM MATAR.' },
        { se: (st) => !st.f.pulou_gromm && !olhouGromm(st), t: 'Era um aviso, não uma ameaça. Percebi na voz de Nuuk o medo que ele sentia de Gromm.' },
        { se: (st) => !st.f.pulou_gromm && !olhouGromm(st), t: '— Certo, vamos buscar a bebida. Espero que melhore da dor de barriga, Gromm.' },
        { se: (st) => !st.f.pulou_gromm, t: 'Nuuk não disse mais nada. Só me levou de volta pelos túneis.' },
        { se: (st) => st.aug >= 1, t: 'No caminho, sem se virar, ele empurrou com o pé uma pedra solta para fora da minha frente.' }, // NOVO
        { se: (st) => st.escolhas.atencao === 'nuuk' && !st.f.pulou_gromm, t: 'Ele pisou nas mesmas duas marcas da ida.' }, // NOVO (eco: o que Aheryn percebeu)
        { se: (st) => st.aug <= -1 && !st.f.pulou_gromm, t: 'No caminho, ele manteve mais distância entre nós dois do que na ida.' }, // NOVO
        { se: (st) => st.aug <= -1 && st.f.pulou_gromm, t: 'No caminho, ele manteve mais distância entre nós dois do que antes.' }, // NOVO
        { se: (st) => perfil(st) >= 2, t: 'No túnel, andei mais perto dele do que costumo andar de alguém.' }, // NOVO
        { se: (st) => perfil(st) <= -2, t: 'Nuuk caminhava à minha frente, e eu atrás, contando os passos dele.' }, // NOVO
        { se: (st) => quieto(st), t: 'No resto do caminho não pensei em nada. Era o mais seguro.' }, // NOVO v21 (quieto)
        { se: (st) => medido(st) && !st.f.pulou_gromm, t: 'Na volta, o sangue de Gromm ficou comigo mais tempo do que eu queria.' }, // NOVO v21 (medido)
        { se: (st) => aceso(st) && !st.f.pulou_gromm, t: 'Um gigante que derruba mamutes não sangra por causa de uma barriga. Alguma coisa tinha entrado no Glaciar Oco e saído em pedaços, e eu não parava de pensar no que podia ser.' }, // NOVO v21 (aceso)
        { se: (st) => perfil(st) > -2 && perfil(st) < 2 && st.f.pulou_gromm, t: 'Pensei em perguntar de novo sobre Gromm, mas Nuuk andava rápido demais para perguntas.' }, // NOVO
      ], fimDeParte: true },

    // NOVO v20: a mentira de Nuuk ("SUJEIRA"). Insistir ou deixá-la em pé.
    { id: 'c-sujeira', se: (st) => !st.f.pulou_gromm, zona: 'tunel', fundo: { img: 'assets/images/tunel-aheryn.jpg', kb: 'in', dim: .42, foco: '40% 35%', lado: 'dir', clima: 'cristais' },
      texto: ['Na metade do caminho o túnel se alargou, e Nuuk diminuiu o passo.'],
      escolha: { id: 'sujeira', pergunta: 'O que Aheryn diz?', opcoes: [
        { id: 'insistir', txt: '“Aquilo no chão não era sujeira, Nuuk.”', rs: 'Insistiu na pergunta.', flag: 'insistiu',
          resultado: ['— Aquilo no chão não era sujeira, Nuuk.', '— SUJEIRA.', 'Disse mais alto da segunda vez, e mais rápido, e olhou para a parede do túnel em vez de olhar para mim. Os Aug mentem mal.'] },
        { id: 'bronze', txt: '“Bronze não suja, Nuuk. Bronze quebra.”', luzMin: 60, rs: 'Disse a Nuuk o que o bronze era.', flag: 'bronzeQuebra',
          resultado: ['— Bronze não suja, Nuuk. Bronze quebra.', 'Nuuk parou e olhou direto para mim pela primeira vez desde o aposento. Depois voltou a andar, sem responder.'] }, // NOVO v21 (só o Aheryn aceso)
        { eixo: 'perto', id: 'deixar', txt: 'Deixar a mentira dele em pé.', rs: 'Deixou a mentira em pé.', aug: 1, aviso: 'Nuuk guardou o silêncio.',
          resultado: ['Não perguntei mais. Se Nuuk queria que fosse sujeira, que fosse. Ele andou o resto do caminho mais devagar, ao meu lado.'] },
      ] } },

    { id: 'volta-tuneis', zona: 'tunel', se: (st) => st.f.examinou_bronze, fundo: { clip: 'assets/clip/tunel.mp4', img: 'assets/images/seguindo-nuuk.jpg', dim: .45, clima: 'cristais' },
      narracao: 'assets/audio/voz/tuneis.mp3', narracaoLang: 'en',
      texto: ['Na volta pelos túneis ouvi cada passo de Nuuk e cada pingo de água, e senti que havia algo errado. Não era paranoia.'] }, // NOVO

    // ===================================================== III · O DESTILADO
    { id: 'parte-III', parte: 'III', zona: 'glaciar', fundo: { img: 'assets/images/destilaria.jpg', kb: 'in', dim: .62, clima: 'cristais' },
      cartao: { num: 'III', nome: 'O Destilado', epigrafe: 'Todo povo que vive no frio inventa um jeito de esquecer.', fonte: 'provérbio do sul' } }, // NOVO (epígrafe)

    { id: 'p19', zona: 'glaciar', fundo: { img: 'assets/images/destilaria.jpg', kb: 'in', dim: .4, foco: '40% 60%', lado: 'dir', clima: 'cristais' },
      narracao: 'assets/audio/narration/line3.mp3', narracaoLang: 'en', capitular: true,
      texto: [
        'O gigante me levou até onde armazenam o destilado. A vista sempre me faz repensar meu hábito de beber, mas beber é necessário para quem não pode se dar ao luxo de pensar, como eu.',
        'Basicamente eles arrancam uma raiz doce do gelo, mastigam até virar pasta e cospem em uma tina de madeira. Em seguida, guardam a tina perto das fendas quentes por uma semana. A mistura borbulha e vira um líquido aguado.',
        { se: (st) => st.escolhas.atencao === 'cheiro', t: 'O cheiro doce dos túneis vinha dali.' }, // NOVO (eco: o que Aheryn percebeu)
      ],
      pensa: [{ id: 'destilaria', t: 'A última vez que pensei sem medo, havia uma cidade inteira acesa comigo.', mais: 'As veias do meu pulso acenderam por baixo da manga, e Nuuk olhou para elas.', luz: 3, atraso: 6500 }], // NOVO v20
      },

    { id: 'p20', zona: 'glaciar', fundo: { img: 'assets/images/destilaria-osso.jpg', kb: 'out', dim: .45, foco: '40% 60%', lado: 'dir', clima: 'cristais' },
      texto: [
        'Colocam o líquido dentro de um osso oco de baleia, tampam e aquecem no vapor do gêiser. O vapor do álcool sobe, passa por um tubo de tripa de algum animal grande, que na ocasião não procurei identificar nem perguntar, e pinga do outro lado, pronto. Aí chega a parte mais nojenta: eles esvaziam a bexiga de outro animal gigante marinho, lavam com neve e costuram a abertura com tendões. Despejam o líquido lá dentro e dão um nó na entrada.',
        'Abri a mochila e tirei os frascos, o suficiente para um ano de bebida. Daquela vez, a bexiga não me revirou o estômago.',
        'Nuuk segurou a bexiga enquanto eu enchia os frascos, com o cuidado de quem segura um filhote. Para um Aug, é mais ou menos isso.', // v35 (H5)
      ],
      // v35 (P2): encher os frascos é um gesto. Contar é o jeito dele de rezar.
      minijogo: 'frascos',
      frascos: { total: 12, poucos: 8, jogador: 5, numeros: ['Um.', 'Dois.', 'Três.', 'Quatro.', 'Cinco.', 'Seis.', 'Sete.', 'Oito.', 'Nove.', 'Dez.', 'Onze.', 'Doze.'], acabou: 'A bexiga secou antes do último frasco.', instrucao: 'Encher os frascos' },
      depois: [
        { se: (st) => st.f.deuPinguins, t: 'Nuuk me deu menos destilado do que nos outros invernos, porque eu tinha trazido menos pinguins. Cada frasco ia ter de durar mais do que um mês.' }, // NOVO v22
        { se: (st) => (st.f.derramou || 0) >= 2, t: 'Derramei um pouco. Nuuk se abaixou e lambeu o gelo onde tinha caído.' }, // v35 (P2)
        { se: (st) => !st.f.derramou, t: 'Não derramei uma gota.' }, // v35 (P2)
        { se: (st) => quieto(st), t: 'O cheiro subiu e eu não deixei que levasse nada junto.' }, // NOVO v21 (quieto)
        { se: (st) => medido(st) && !st.f.deuPinguins && !(st.f.frascosCheios < 12), t: 'Doze, um por lua, como sempre.' },
        { se: (st) => aceso(st), t: 'Os Lúmae teriam feito disso uma ciência: a raiz certa, o tempo certo, um tratado sobre a melhor maneira de esquecer.' }, // NOVO v21 (aceso)
      ] },

    { id: 'p20b', zona: 'glaciar', fundo: { img: 'assets/images/destilaria-osso.jpg', kb: 'in', dim: .45, foco: '40% 60%', lado: 'dir', clima: 'cristais' }, // v35 (P2): a pergunta a Nuuk vem depois dos frascos
      texto: ['Nuuk deu um nó na boca da bexiga e ficou parado, esperando.'],
      escolha: { id: 'destilaria', pergunta: 'O que Aheryn diz?', opcoes: [
        { eixo: 'perto', id: 'fala', txt: '“Nuuk. Gromm vai ficar bem?”', rs: 'Perguntou a Nuuk por Gromm.',
          resultado: ['— Nuuk. Gromm vai ficar bem?', '— GROMM AINDA TAR MAL.', 'Guardei os frascos e a banha na mochila. Ele esperou eu terminar.', { se: (st) => st.aug < 1, t: 'Depois sumiu pelo túnel, e eu achei a saída sozinho.' }] },
        { eixo: 'longe', id: 'cala', txt: '…', silencio: true, rs: 'Ficou em silêncio com Nuuk.', resultado: ['Guardei os frascos e a banha na mochila. Ele esperou eu terminar.', { se: (st) => st.aug < 1, t: 'Depois sumiu pelo túnel, e eu achei a saída sozinho.' }] },
      ] },
      fimDeParte: true },

    // NOVO v20: se a relação ficou boa, Nuuk acompanha o Aheryn até a saída
    { id: 'boca-glaciar', se: (st) => st.aug >= 1, zona: 'glaciar', fundo: { img: 'assets/images/boca-glaciar.jpg', kb: 'out', dim: .42, foco: '60% 55%', clima: 'neve' },
      texto: [
        'Na saída, Nuuk veio comigo até a boca do Glaciar, mais longe do que costumava vir.',
        '— PEQUENINO VOLTAR.',
      ],
      // v39 (N2): a primeira promessa do jogo
      escolha: { id: 'promessa', pergunta: 'O que Aheryn responde?', opcoes: [
        { eixo: 'perto', id: 'volto', txt: '— Volto, Nuuk. Algum dia… eu espero.', rs: 'Prometeu a Nuuk que voltaria.', flag: 'promessaNuuk', aviso: 'Nuuk vai me esperar.',
          resultado: ['Nuuk baixou a cabeça uma vez, devagar. Para um Aug, isso é assinar.', 'Do alto da encosta olhei para trás. Ele ainda estava lá, parado na boca do Glaciar, do tamanho de uma pedra.'] },
        { eixo: 'perto', id: 'sinal', soSe: (st) => st.f.sinal, txt: 'Fazer o sinal de troca.', rs: 'Fez o sinal de troca com Nuuk.',
          resultado: ['Abri a mão sobre o peito e a virei para baixo. Nuuk fez o mesmo. Eu não sabia o que estava sendo trocado. Acho que ele também não.', 'Do alto da encosta olhei para trás. Ele ainda estava lá, parado na boca do Glaciar, do tamanho de uma pedra.'] },
        { eixo: 'longe', id: 'calar', txt: '…', silencio: true, rs: 'Não respondeu a Nuuk.',
          resultado: ['Não respondi. A expressão no rosto dele continuou a mesma. Talvez esperasse uma resposta que não veio.', 'Do alto da encosta olhei para trás. Ele ainda estava lá, parado na boca do Glaciar, do tamanho de uma pedra.'] },
      ] } },

    // ===================================================== IV · A CABANA
    { id: 'parte-IV', parte: 'IV', zona: 'cabana-dentro', fundo: { img: 'assets/images/cabana-noite.jpg', kb: 'in', dim: .62, clima: 'brasas' },
      cartao: { num: 'IV', nome: 'A Cabana', epigrafe: 'Sæl’orin vethas, dumael corvethune.', fonte: 'louvor Lúmae, primeiro verso' } }, // NOVO (epígrafe)

    { id: 'p21', corta: [{ a: 'Quando os Lúmae ainda se reuniam para…', b: 'Não. Não pensar nisso.', ms: 2400 }], pensa: [{ id: 'noites', luzMin: 60, t: 'Quantas noites como esta cabem num século?', mais: 'Fiz a conta sem querer. Trinta e seis mil e quinhentas, mais ou menos. Passei quase todas olhando para um fogo ou outro.', luz: 3, atraso: 3200 }], estado: 'seco', ecos: [{ som: 'gelo3', ms: 5200 }, { som: 'gelo3', ms: 15500 }], zona: 'cabana-dentro', fundo: { img: 'assets/images/cabana-noite.jpg', kb: 'in', dim: .38, foco: '50% 35%', desloca: .16, clima: 'brasas' },
      capitular: true,
      texto: [
        'Voltei à cabana com os frascos cheios e a noite em cima do telhado.', // ALTERADO
        { se: (st) => st.f.matouCacadores, t: 'Na volta passei pelo caçador morto. A neve já tinha coberto metade dele.' }, // NOVO v25
        { se: (st) => st.escolhas.cacadores === 'gelo', t: 'Na volta, o muro de gelo ainda estava de pé, torto, com a seta partida na base.' }, // NOVO v25
        { se: (st) => st.f.naoVisto, t: 'Na volta, as pegadas dos caçadores cortavam as minhas na crista. Três pares, e nenhum tinha descido.' }, // NOVO v25
        { se: (st) => st.escolhas.destilaria === 'cala' && st.escolhas.promessa !== 'volto', t: 'Não tinha dito uma palavra a Nuuk desde os túneis. Alguns anos passam assim.' }, // NOVO
        { se: (st) => st.f.matouCacadores, t: 'Tentei não pensar no homem da besta, e passei a noite nisso.' }, // NOVO v22
        { se: (st) => st.f.feridoBesta, t: 'Tirei a camisa com cuidado. O furo da seta tinha fechado por fora e continuava aberto por dentro.' }, // NOVO v22
        { se: (st) => st.luz <= 30, t: 'Quando os Lúmae ainda se reuniam para… Não. Não pensar nisso.' }, // NOVO
        { se: (st) => st.luz > 30 && st.luz < 60, t: 'Quando os Lúmae ainda se reuniam para me ouvir, eu contava o que tinha visto, e não pensei no resto.' }, // NOVO
        { se: (st) => st.luz >= 60, t: 'Quando os Lúmae ainda se reuniam para me ouvir, eu contava o que tinha visto do outro lado do que se vê, e eles vinham ver também, todos.' }, // NOVO
        { se: (st) => st.escolhas.gelunah === 'esvaziar', t: 'Naquela noite não contei o dia a Gelunah, como costumo fazer.' }, // v37 (E4)
      ],
      escolha: { id: 'ritual', pergunta: 'Antes de beber, o que Aheryn faz?', opcoes: [
        { eixo: 'perto', id: 'janela', txt: 'Olhar pela janela, para o norte.', luz: 3, flag: 'olhouNorte',
          resultado: ['Nada no norte. Só o branco, e o costume de olhar para ele.'] }, // NOVO
        { id: 'fogo', txt: 'Pôr lenha no fogo.', flag: 'fogo',
          resultado: ['Pus duas achas no fogo. Madeira de Frígia, que chegou até aqui em troca de pinguins.', 'Fogo, para quem não sente frio, é só companhia.'] }, // NOVO
        { eixo: 'longe', id: 'frasco', txt: 'Abrir o frasco antes de tirar as luvas.', luz: -3, flag: 'frasco',
          resultado: ['O primeiro gole veio com gosto de couro.'] }, // NOVO
      ] } },

    // v39 (N3): o que contar a Gelunah (o Cap. V cobra)
    { id: 'c-conta-gelunah', se: (st) => st.escolhas.gelunah !== 'esvaziar', estado: 'seco', zona: 'cabana-dentro', fundo: { img: 'assets/images/cabana-noite.jpg', kb: 'in', dim: .38, foco: '50% 35%', desloca: .16, clima: 'brasas' },
      texto: ['Contei a Gelunah o dia, como faço há anos: os pinguins, os caçadores, o Glaciar. Ela nunca respondeu. Respondo eu, por ela, e ela costuma concordar comigo.'], // v37 (E4)
      escolha: { id: 'contouGelunah', pergunta: 'Naquela noite, o que Aheryn contou primeiro?', opcoes: [
        { eixo: 'perto', id: 'cova', txt: 'O pinguim que me olhava do fundo da cova.',
          resultado: [{ se: (st) => st.escolhas.armadilha === 'salvar', t: 'Ela achou que eu tinha feito bem. Concordei, por educação.' }, { se: (st) => st.escolhas.armadilha !== 'salvar', t: 'Ela achou que eu devia ter feito uma cova mais funda. Concordei.' }] },
        { eixo: 'perto', id: 'gromm', soSe: (st) => !st.f.pulou_gromm, txt: 'O sangue de Gromm.',
          resultado: ['Dessa vez não respondi por ela. Fiquei esperando que respondesse sozinha.'] },
        { eixo: 'perto', id: 'garoto', soSe: (st) => st.f.deuComida, txt: 'O garoto de Frígia, com os pinguins contra o peito.',
          resultado: ['Ela achou que cinco pinguins eram o suficiente. Concordei.'] },
        { eixo: 'longe', id: 'homem', soSe: (st) => st.f.matouCacadores, txt: 'O homem da besta.',
          resultado: ['Não soube o que ela diria, e ela não disse nada, porque eu não respondi por ela.'] },
        { eixo: 'longe', id: 'tempo', txt: 'Mudar de assunto. Falar do tempo, que é o assunto dela.',
          resultado: ['Ela achou que ia nevar. Concordei. Quase sempre neva.'] },
      ] } },

    { id: 'mg-goles', estado: 'bebendo', zona: 'cabana-dentro', fundo: { clip: 'assets/clip/bebendo.mp4', img: 'assets/images/cabana-noite.jpg', dim: .42, foco: '50% 35%', desloca: .16, clima: 'brasas' },
      texto: [],
      minijogo: 'goles' },

    { id: 'c-hino', estado: 'bebado', trai: { atraso: 1200 }, titulo: { nivel: 3, atraso: 1600 }, zona: 'cabana-dentro', fundo: { img: 'assets/images/cabana-noite-luz.jpg', kb: 'in', dim: .38, foco: '50% 35%', desloca: .16, clima: 'brasas' },
      texto: [
        { se: (st) => !st.f.deuPinguins && (!st.guardados || st.guardados.length === 0), t: 'Ao quinto gole, ou ao sexto, sobrava um único pensamento. O Título.' }, // v24
        { se: (st) => st.f.deuPinguins && (!st.guardados || st.guardados.length === 0), t: 'No quarto gole parei, como tinha prometido a mim mesmo, e sobrava um único pensamento. O Título.' }, // NOVO
        { se: (st) => !st.f.deuPinguins && (st.guardados && st.guardados.length === 1), t: 'Ao quinto gole, ou ao sexto, quase tudo tinha ido embora. Sobrou o Título, e sobrou mais uma coisa, que não bebi até apagar.' }, // v24
        { se: (st) => st.f.deuPinguins && (st.guardados && st.guardados.length === 1), t: 'No quarto gole parei, como tinha prometido a mim mesmo, e quase tudo tinha ido embora. Sobrou o Título, e sobrou mais uma coisa, que não bebi até apagar.' }, // NOVO
        { se: (st) => st.guardados && st.guardados.length >= 2, t: 'Parei antes do fim. Ficaram o Título e mais algumas coisas que não tive coragem de afogar.' }, // NOVO
        'Título que me deram quando eu era o orgulho de um povo inteiro, quando a minha gente se reunia para me ouvir, quando ser eu era uma coisa boa de ser. Fizeram de mim uma canção. Uma criatura, no auge, recebe canções, e eu recebi a minha, e ela era bonita.',
        'E eu, bêbado, sozinho, na companhia espiritual da Mãe do Inverno, fiz a única coisa que faço quando a luz dentro de mim se recusa a apagar: cantei.',
      ],
      escolha: { id: 'hino', opcoes: [
        { eixo: 'longe', id: 'dentro', txt: 'Cantar para dentro, quase sem voz.', luz: 6,
          resultado: ['Cantei com a boca quase fechada, a melodia presa entre os dentes. A luz subiu até o pescoço e parou ali.'] }, // NOVO
        { eixo: 'perto', id: 'frestas', txt: 'Deixar a luz vazar pelas frestas da cabana.', luz: 20, frestas: true, aviso: 'A luz saiu pelas frestas.',
          resultado: ['Abri a boca e a garganta junto. A luz passou do peito para os braços, dos braços para as paredes, e as frestas entre as tábuas desenharam na neve lá fora linhas finas de ouro.'] }, // NOVO
      ] } },

    { id: 'hino', frestasSe: (st) => st.escolhas.hino === 'frestas', zona: 'cabana-dentro', fundo: { clip: 'assets/clip/cantando.mp4', img: 'assets/images/rosto-veias.jpg', dim: .35, foco: '50% 35%', lado: 'dir', desloca: -.16, clima: 'brasas' },
      musica: 'assets/audio/hino.mp3',
      louvor: { src: 'assets/audio/hino/louvor.mp3', marcas: [0, 3.6, 6.8, 9.9, 13.8, 17.1] },
      vozes: ['assets/audio/hino/verso1.mp3', 'assets/audio/hino/verso2.mp3', 'assets/audio/hino/verso3.mp3', 'assets/audio/hino/verso4.mp3', 'assets/audio/hino/verso5.mp3', 'assets/audio/hino/verso6.mp3'],
      cantarSob: 'next', // NOVO: só começa a cantar quando o leitor clicar em Próxima
      letraSe: (st) => st.escolhas.hino === 'frestas', // NOVO: as estrofes só existem pra quem canta alto
      texto: [
        { se: (st) => st.escolhas.hino !== 'frestas', t: 'Cantei baixo, na língua que ninguém mais no mundo fala, a língua que morreu na boca dos que a falavam comigo. Um louvor a um homem que viu mais longe do que qualquer um do seu povo jamais vira, que olhou para onde não se deve olhar e voltou inteiro, e ensinou os outros a olhar.' },
        { se: (st) => st.escolhas.hino === 'frestas', t: 'Cantei na língua que ninguém mais no mundo fala, a língua que morreu na boca dos que a falavam comigo. Um louvor a um homem que viu mais longe do que qualquer um do seu povo jamais vira, que olhou para onde não se deve olhar e voltou inteiro, e ensinou os outros a olhar.' }, // ALTERADO (quem cantou alto)
        { se: (st) => st.escolhas.hino === 'frestas', t: 'A melodia subia e o meu peito subia com ela, e a luz subiu também, e dessa vez eu deixei. Deixei brilhar, uma noite, porque em cem léguas não há quem fareje um velho cantando para si mesmo.' }, // NOVO
        { se: (st) => st.escolhas.hino !== 'frestas', t: 'A melodia subia, mas eu a mantive baixa. A luz não passou dos pulsos. Cantei até o último verso como se pensa uma coisa proibida: por dentro, quase sem som.' }, // NOVO
      ],
      letra: [
        ['Sæl’orin vethas, dumael corvethune', 'a luz do saber brilha sob o escuro'],
        ['Yr’onai selu, tharennis vael-korei', 'nós, os perdidos, achamos o caminho'],
        ['Aeth-vorunda, sæl’aeth mor’ilenne', 'ele viu mais longe, e a luz dele subiu'],
        ['Dumael, dumael, corvethune sæl’orin', 'escuro, escuro, e sob ele a luz do saber'],
        ['Yr’onai selu, thariel, thariel', 'nós, os perdidos: brilhai, brilhai'],
        ['Vael-korei sæl’aeth, mor’ilenne vorunda', 'o caminho é a luz dele, que subiu até o longe'],
      ] },

    { id: 'p25', zona: 'cabana', fundo: (st) => (st.escolhas.hino === 'frestas' ? { clip: 'assets/clip/frestas.mp4', img: 'assets/images/frestas.jpg', dim: .35, foco: '40% 50%', lado: 'dir', clima: 'neve' } : { img: 'assets/images/noite-frasco.jpg', kb: 'in', dim: .45, foco: '35% 45%', lado: 'dir' }), musicaSai: true,
      texto: [
        'Cantei o louvor até o fim, cada verso que me chamava de grande.',
        { se: (st) => frascosSobra(st) === 0 && !frascoVazio(st), t: 'Depois contei os frascos. Só restava o aberto.' }, // v51
        { se: (st) => frascosSobra(st) === 0 && frascoVazio(st), t: 'Depois contei os frascos que sobravam. Nenhum. Tinha bebido um mês numa noite.' }, // v51
        { se: (st) => frascosSobra(st) === 1 && !frascoVazio(st), t: 'Depois contei os frascos. Um cheio e um aberto.' }, // v51
        { se: (st) => frascosSobra(st) === 1 && frascoVazio(st), t: 'Depois contei os frascos que sobravam. Um. Tinha bebido um mês numa noite.' }, // v51
        { se: (st) => frascosSobra(st) === 2 && !frascoVazio(st), t: 'Depois contei os frascos. Dois cheios e um aberto.' }, // v51
        { se: (st) => frascosSobra(st) === 2 && frascoVazio(st), t: 'Depois contei os frascos que sobravam. Dois. Tinha bebido um mês numa noite.' }, // v51
        { se: (st) => frascosSobra(st) === 3 && !frascoVazio(st), t: 'Depois contei os frascos. Três cheios e um aberto.' }, // v51
        { se: (st) => frascosSobra(st) === 3 && frascoVazio(st), t: 'Depois contei os frascos que sobravam. Três. Tinha bebido um mês numa noite.' }, // v51
        { se: (st) => frascosSobra(st) === 4 && !frascoVazio(st), t: 'Depois contei os frascos. Quatro cheios e um aberto.' }, // v51
        { se: (st) => frascosSobra(st) === 4 && frascoVazio(st), t: 'Depois contei os frascos que sobravam. Quatro. Tinha bebido um mês numa noite.' }, // v51
        { se: (st) => frascosSobra(st) === 5 && !frascoVazio(st), t: 'Depois contei os frascos. Cinco cheios e um aberto.' }, // v51
        { se: (st) => frascosSobra(st) === 5 && frascoVazio(st), t: 'Depois contei os frascos que sobravam. Cinco. Tinha bebido um mês numa noite.' }, // v51
        { se: (st) => frascosSobra(st) === 6 && !frascoVazio(st), t: 'Depois contei os frascos. Seis cheios e um aberto.' }, // v51
        { se: (st) => frascosSobra(st) === 6 && frascoVazio(st), t: 'Depois contei os frascos que sobravam. Seis. Tinha bebido um mês numa noite.' }, // v51
        { se: (st) => frascosSobra(st) === 7 && !frascoVazio(st), t: 'Depois contei os frascos. Sete cheios e um aberto.' }, // v51
        { se: (st) => frascosSobra(st) === 7 && frascoVazio(st), t: 'Depois contei os frascos que sobravam. Sete. Tinha bebido um mês numa noite.' }, // v51
        { se: (st) => frascosSobra(st) === 8 && !frascoVazio(st), t: 'Depois contei os frascos. Oito cheios e um aberto.' }, // v51
        { se: (st) => frascosSobra(st) === 8 && frascoVazio(st), t: 'Depois contei os frascos que sobravam. Oito. Tinha bebido um mês numa noite.' }, // v51
        { se: (st) => frascosSobra(st) === 9 && !frascoVazio(st), t: 'Depois contei os frascos. Nove cheios e um aberto.' }, // v51
        { se: (st) => frascosSobra(st) === 9 && frascoVazio(st), t: 'Depois contei os frascos que sobravam. Nove. Tinha bebido um mês numa noite.' }, // v51
        { se: (st) => frascosSobra(st) === 10 && !frascoVazio(st), t: 'Depois contei os frascos. Dez cheios e um aberto.' }, // v51
        { se: (st) => frascosSobra(st) === 10 && frascoVazio(st), t: 'Depois contei os frascos que sobravam. Dez. Tinha bebido um mês numa noite.' }, // v51
        { se: (st) => frascosSobra(st) === 11 && !frascoVazio(st), t: 'Depois contei os frascos. Onze cheios e um aberto.' }, // v51
        { se: (st) => frascosSobra(st) === 11 && frascoVazio(st), t: 'Depois contei os frascos que sobravam. Onze. Tinha bebido um mês numa noite.' }, // v51
      ],
      // v39 (N1): o que o Título foi, para a canção
      escolha: { id: 'titulo', pergunta: 'O que Aheryn foi, para a canção?', opcoes: [
        { eixo: 'longe', id: 'orgulho', txt: 'Fui o que viu mais longe. Faz parte da minha história… e da minha maldição.', rs: 'Disse que foi o que viu mais longe.', luz: 2,
          resultado: ['Disse isso em voz alta, para a cabana vazia. Minha voz saiu mais alta do que esperava.'] },
        { eixo: 'perto', id: 'ensinou', txt: 'Fui o que ensinou os outros a olhar além da realidade, que talvez não seja a verdadeira realidade…', rs: 'Disse que ensinou os outros a olhar.',
          resultado: ['Não terminei o pensamento.',
            { se: (st) => !frascoVazio(st), t: 'Dei um gole antes que o resto da frase chegasse.' },
            { se: (st) => frascoVazio(st), t: 'Levei o frasco à boca antes que o resto chegasse. Estava vazio.' }] },
        { eixo: 'longe', id: 'nome', txt: 'Fui um nome numa canção. Canção que só eu ainda canto…', rs: 'Disse que foi só um nome numa canção.', luz: -2,
          resultado: ['Achei graça, uma graça agridoce. Depois fui lavar o rosto.'] },
      ] } },

    { id: 'p25b', zona: 'cabana', fundo: (st) => (st.escolhas.hino === 'frestas' ? { clip: 'assets/clip/frestas.mp4', img: 'assets/images/frestas.jpg', dim: .35, foco: '40% 50%', lado: 'dir', clima: 'neve' } : { img: 'assets/images/noite-frasco.jpg', kb: 'in', dim: .45, foco: '35% 45%', lado: 'dir' }),
      texto: [
        'Do lado de fora da cabana, o céu começava a clarear sem entusiasmo, como faz no inverno.',
        { se: (st) => st.f.fogo, t: 'O fogo tinha virado brasa e ainda esquentava o chão perto da mesa.' }, // NOVO
        { se: (st) => st.f.frasco && frascoVazio(st), t: 'O frasco estava vazio sobre a mesa. Não lembrava de tê-lo terminado.' },
        { se: (st) => st.f.frasco && !frascoVazio(st), t: 'O frasco estava aberto sobre a mesa, ainda com destilado.' }, // NOVO
        { se: (st) => quieto(st), t: 'Lavei o rosto na bacia e esperei a luz da pele sumir antes que a do céu chegasse.' }, // NOVO v21 (quieto)
        { se: (st) => medido(st), t: 'Fiquei sentado até o céu clarear de todo. A garganta guardava a melodia.' }, // NOVO v21 (medido)
        { se: (st) => aceso(st), t: 'Nas Cidades-Espelho, cantar o louvor ao amanhecer era costume, e todo mundo acordava ouvindo o que eu tinha feito. Agora acordava só eu, e era a última coisa que eu queria ouvir.' }, // NOVO v21 (aceso)
      ], fimDeParte: true },

    // ===================================================== V · OS TACETS
    { id: 'parte-V', estado: 'ressaca', parte: 'V', zona: 'tacets', fundo: { img: 'assets/images/tacets-neve.jpg', kb: 'in', dim: .62, clima: 'neve' },
      cartao: { num: 'V', nome: 'Os Tacets', epigrafe: 'Fizemos o que não se cansa, para não termos de nos cansar.', fonte: 'inscrição Lúmae, meio apagada, numa placa de bronze' } }, // NOVO (epígrafe)

    { id: 'p26', zona: 'tacets', fundo: (st) => ({ img: st.luz >= 50 ? 'assets/images/amanhecer-luz.jpg' : 'assets/images/amanhecer.jpg', kb: 'in', dim: .38, foco: '70% 50%', clima: 'neve-leve' }),
      narracao: 'assets/audio/narration/line5.mp3', narracaoLang: 'en', capitular: true,
      texto: [
        'Senti-os antes de os ouvir, e ouvi-os muito antes do que qualquer outro os ouviria.',
        'Foi pela manhã, estava de cócoras recolhendo a água do degelo quando a terra mudou de assunto sob os meus pés. Não era ela. O passo dela eu conhecia, vasto, artístico e frio. Isto era outra coisa. Pequeno. Regular. Pesado de um jeito que a vida não é: a vida pisa torto, descansa, hesita. Aquilo vinha em compasso, metal e pedra mordendo o chão gelado, um estalo seco e outro e outro, todos iguais.',
        { se: (st) => st.f.olhouNorte, t: 'Olhei primeiro para o norte, como na noite anterior. Não era de lá que vinha.' }, // NOVO
      ] },

    // v38 (O14): ouvir pelo frio. A percepção do Aheryn, jogada: o que ele ouve antes dos outros
    { id: 'escuta', zona: 'tacets', fundo: (st) => ({ img: st.luz >= 50 ? 'assets/images/amanhecer-luz.jpg' : 'assets/images/amanhecer.jpg', kb: 'none', dim: .7, foco: '70% 50%', clima: 'neve-leve' }),
      texto: ['Fechei os olhos e deixei a luz descer em vez de subir, pelas pernas, até a planta dos pés. Aprendi isso sozinho, no Manto Branco. Chamo de ouvir pelo frio, e cada vez que faço isso a pele acende um pouco.'],
      minijogo: 'escuta',
      escuta: { instrucao: 'Segure para ouvir. Solte para abrir os olhos.', botao: 'Ouvir pelo frio', fechaBtn: 'Abrir os olhos', luz: { contou: 3, cedo: 1, nada: 0 },
        contou: 'Primeiro, longe, o passo dela, vasto e sem pressa. Depois, por baixo dele, o outro: três batidas secas, uma pausa, três de novo. Escutei até ter certeza.',
        cedo: 'Ouvi o passo dela, longe, e alguma coisa mais seca por baixo. Abri os olhos antes de saber quantos. Ia ter de escutar de novo.',
        nada: 'Não me concentrei. O chão continuou falando sozinho, e eu só o ouvi quando já estava mais perto.' },
      depois: [
        { se: (st) => st.escolhas.escuta === 'contou', t: 'Primeiro, longe, o passo dela, vasto e sem pressa. Depois, por baixo dele, o outro: três batidas secas, uma pausa, três de novo. Escutei até ter certeza.' },
        { se: (st) => st.escolhas.escuta === 'cedo', t: 'Ouvi o passo dela, longe, e alguma coisa mais seca por baixo. Abri os olhos antes de saber quantos. Ia ter de escutar de novo.' },
        { se: (st) => st.escolhas.escuta === 'nada', t: 'Não me concentrei. O chão continuou falando sozinho, e eu só o ouvi quando já estava mais perto.' },
      ] },

    { id: 'p27', estado: 'alerta', conter: { mostra: 1 }, zona: 'tacets', fundo: { img: 'assets/images/tacets-neve.jpg', kb: 'in', dim: .4, foco: '60% 50%', clima: 'neve' }, passos: true,
      texto: [
        'Pousei a concha de água. Fiquei muito quieto, com a planta dos pés colada à terra. Tacets. Três.',
        { se: (st) => !st.f.leu_tacets, t: 'E soube o que eram os três antes de subir ao alto e vê-los recortados contra a neve, porque o compasso daquilo estava gravado em mim mais fundo do que a língua morta, mais fundo que a canção. Eram obra da minha gente. Criamos os Tacets séculos atrás, construídos à base de bronze e magia para nos ajudar nos serviços braçais. Hoje eles vivem por conta própria porque nenhum Lúmae existe mais. Exceto um.' },
        { se: (st) => st.f.leu_tacets, t: 'E soube o que eram os três antes de subir ao alto e vê-los recortados contra a neve, porque o compasso daquilo estava gravado em mim mais fundo do que a língua morta, mais fundo que a canção. Eram obra da minha gente. Hoje eles vivem por conta própria porque nenhum Lúmae existe mais. Exceto um.' }, // ALTERADO (quem leu o diário já sabe o resto)
        { se: (st) => st.f.examinou_bronze && !st.f.leu_tacets, t: 'Bronze. Outra vez.' }, // NOVO
      ] },

    { id: 'tacets-eco', zona: 'tacets', se: (st) => st.f.leu_tacets, fundo: { img: 'assets/images/tacets-neve.jpg', kb: 'in', dim: .4, foco: '60% 50%', clima: 'neve' }, passos: true,
      narracao: (st) => 'assets/audio/voz/' + (st.f.examinou_bronze ? 'tres-tempos-glaciar' : 'tres-tempos') + '.mp3', narracaoLang: 'en',
      texto: [
        { se: (st) => !st.f.examinou_bronze, t: 'Compasso de três, em repouso. Estão me procurando.' }, // NOVO
        { se: (st) => st.f.examinou_bronze, t: 'Compasso de três, em repouso. Estão me procurando desde o Glaciar Oco…' }, // NOVO
      ] },

    { id: 'c-proibido', silencio: 1500, trai: { atraso: 2600 }, zona: 'tacets', fundo: { img: 'assets/images/tacets-perto.jpg', kb: 'in', dim: .4, foco: '55% 30%', clima: 'neve' }, passos: true,
      texto: [
        'O primeiro me viu.',
        'A cabeça lisa se virou, sem olhos, e os pontos de luz na face se acenderam um tom acima, e o compasso quebrou, quebrou pela primeira vez, de três para quatro, mais rápido, porque a coisa tinha um alvo agora e o alvo era eu. Os outros dois se viraram juntos. E aqui é onde um homem corajoso teria agido, feito o que eu sei fazer, o que me valeu uma canção: tocar o que é proibido e desfazer aqueles três num gesto, como quem apaga três contas de um ábaco.',
      ],
      escolha: { id: 'proibido', urgente: true, som: 'decisao', opcoes: [
        { id: 'tocar', segurar: { ms: 1500 }, txt: 'Tocar o que é proibido.', rs: 'Quase tocou o proibido. A visão segurou a mão.', luz: 15, flag: 'hesitou', travaSe: (st) => st.f.afogouMagia, travaTxt: 'Afoguei isso ontem à noite.' },
        { id: 'recusar', txt: 'Recusar.', rs: 'Recusou o proibido.', luz: 2 },
      ] } },

    { id: 'visao', zona: 'tacets', som: 'assets/audio/sfx/visao.mp3', se: (st) => st.escolhas.proibido === 'tocar', fundo: { img: 'assets/images/rosto-veias.jpg', kb: 'in', dim: .35, tint: 'visao', foco: '40% 35%', lado: 'dir' },
      texto: [
        'A mão já subia quando vi o que viria depois. O bronze virando cinza no vento. A cinza chegando ao sul antes de mim, em boca de viajante, em aviso de mercador. Trinta Tacets no ano seguinte. Trezentos caçadores depois deles. Uma cabana nova em outra neve, e a mesma soleira, e a mesma espera.', // NOVO
        'A mão parou no ar.', // NOVO
      ] },

    { id: 'p30', zona: 'tacets', fundo: { img: 'assets/images/olhos-fechados.jpg', kb: 'out', dim: .45, foco: '40% 35%', lado: 'dir' }, passos: true,
      texto: [
        'Pensei nisso. Por meio segundo, pensei.',
        { se: (st) => st.escolhas.proibido !== 'tocar' && st.f.afogouMagia, t: 'Foi o tempo de a luz me subir pela garganta e encontrar fechada a brecha por onde a magia passava. Eu mesmo a tinha tapado na noite anterior, gole a gole.' }, // NOVO v22
        { se: (st) => st.escolhas.proibido !== 'tocar' && !st.f.afogouMagia, t: 'Foi o tempo de a luz me subir pela garganta, oferecida, a magia grande dizendo: usa-me, é para isto que serves, é isto que tu és, e foi o tempo de eu a recusar. Porque o ciclo se repetiria: eu usaria a magia, o bronze viraria cinza, e eu teria de partir outra vez, sei lá para onde.' },
        { se: (st) => st.escolhas.proibido === 'tocar', t: 'Foi o tempo de a luz me subir pela garganta, oferecida, a magia grande dizendo: usa-me, é para isto que serves, é isto que tu és, e foi o tempo de eu a recusar.' }, // ALTERADO (a visão já mostrou o resto)
        { se: (st) => !st.f.afogouGelunah, t: 'Mas em seguida me veio o olhar de Gelunah, na manhã anterior. Era uma despedida. De algum modo ela sabia, e eu não queria continuar ali, atraindo problemas para o jardim de gelo dela.' },
        { se: (st) => st.f.afogouGelunah, t: 'Mas em seguida me veio Gelunah. Só o nome, raso, sem o olhar da manhã: o resto tinha ido com a bebida. Bastou para eu não querer atrair problemas para o gelo dela.' }, // NOVO v22
        { se: (st) => st.f.hesitou, t: 'Fiquei com as mãos abertas mais tempo do que precisava, sentindo o resto do calor que quase tinha virado luz.' }, // NOVO
        { se: (st) => quieto(st), t: 'Fechei as mãos.' }, // NOVO v21 (quieto)
        { se: (st) => medido(st), t: 'Fechei as mãos, e o calor ficou preso dentro delas.' }, // NOVO v21 (medido)
        { se: (st) => aceso(st), t: 'A magia proibida nunca insistiu. Apenas se oferecia, educada. Cem anos recusando, e ela ainda se apresentava como na primeira vez.' }, // NOVO v21 (aceso)
      ] },

    { id: 'jogo', zona: 'tacets', fundo: { clip: 'assets/clip/maos-gelo-v2.mp4', img: 'assets/images/maos-gelo.jpg', dim: .35, foco: '62% 55%', clima: 'neve' },
      texto: [
        'Pus a mão no chão, no chão dela, no frio dela. Meu corpo brilhou e pedi ao gelo, e o gelo me fez a cortesia de obedecer.',
      ],
      minijogo: 'hino-do-gelo' },

    { id: 'marca', golpe: { ms: 900 }, zona: 'tacets', se: (st) => st.jogo && !st.jogo.won, som: 'assets/audio/sfx/visao.mp3',
      fundo: { img: 'assets/images/marca.jpg', kb: 'in', dim: .45, foco: '50% 45%', tint: 'visao', clima: 'neve' },
      texto: [
        'O primeiro chegou antes do gelo.', // NOVO
        'A mão de bronze fechou no meu antebraço, fria como a coisa que era, e pela primeira vez na vida senti a luz ser puxada para fora de mim em vez de subir. Então o chão respondeu.', // NOVO
      ], efeito: { luz: -10, flag: 'marcado' } },

    { id: 'v-fenda', geada: { ms: 3000, dur: 3500, se: (st) => st.gelunah >= 1 }, falas: [{ n: (st) => (st.luz >= 60 ? 'fenda-2' : 'fenda-1'), ms: 2600 }], zona: 'tacets', fundo: { video: 'assets/video/tacets-ice-v2.mp4', clima: 'neve' }, som: 'assets/audio/gelo-quebrando.mp3',
      texto: [
        'A crosta sob os três Tacets se abriu.',
        'Não com fúria, com lógica. Uma fenda reta, limpa, geométrica, do jeito que a minha gente gostava das coisas, e os três caíram pelo rasgo na água escura por baixo, o compasso virando estrondo, e depois nada.',
        { se: (st) => st.escolhas.atencao === 'gelo', t: 'Por baixo da crosta, as mesmas camadas que eu tinha contado no Glaciar, escuras até onde a vista ia.' }, // NOVO (eco: o que Aheryn percebeu)
        { se: (st) => st.gelunah >= 1, t: 'Por um instante, tive certeza de que não era só o meu pedido que o gelo estava atendendo.' }, // NOVO
        { se: (st) => quieto(st), t: 'Fiquei olhando a água fechar.' }, // NOVO v21 (quieto)
        { se: (st) => medido(st), t: 'A água fechou devagar sobre o rasgo, e o gelo voltou a ser só gelo.' }, // NOVO v21 (medido)
        { se: (st) => aceso(st), t: 'Tive orgulho daquela fenda, e me lembrei de que foi esse mesmo orgulho que nos matou.' }, // NOVO v21 (aceso)
      ] },

    { id: 'p33', silencio: 2200, estado: 'seco', zona: 'tacets', fundo: { img: 'assets/images/queda-2.jpg', kb: 'in', dim: .35, foco: '45% 40%', lado: 'dir', clima: 'neve' },
      texto: [
        { se: (st) => st.jogo && st.jogo.won && st.jogo.time <= 75, t: 'Foi rápido. Rápido o bastante para o terceiro não terminar o passo que dava.' }, // NOVO
        { se: (st) => st.jogo && st.jogo.won && st.jogo.time > 75, t: 'Demorou. Quando o gelo cedeu, o primeiro estava perto o bastante para eu ouvir o bronze ranger nas juntas.' }, // NOVO
        'Não os destruí. Bronze daqueles não se afoga; vão andar pelo fundo, cegos, e um dia subir por uma margem qualquer e recomeçar o compasso.',
        { se: (st) => st.jogo && st.jogo.won && st.luz >= 70, t: 'O gelo obedeceu a tempo. Mas a luz tinha subido alto demais, e o que sobe alto demais se vê de longe.' }, // NOVO
        'Os Tacets seguem a luz. Lembrei do nono dia, do instante de ouro na parede da cabana, e de como eu tinha contado até ela descer, como se contar bastasse.', // v37 (E7)
        { se: (st) => !st.f.pulou_gromm, t: 'Foi então que pensei em Gromm: nos cacos de bronze espalhados pelo chão do seu aposento, no sangue, na pedra que ele me jogou. Três Tacets não fazem tanto estrago. Deviam ser trinta, ou perto disso. Talvez Gromm os tivesse enfrentado por mim, talvez só porque entraram no aposento dele. Nunca saberia ao certo. Desejei, sem poder dizer isso a ninguém, que ele estivesse melhor.' }, // v37 (E7)
        { se: (st) => st.f.pulou_gromm, t: 'Foi então que pensei no Glaciar, que ficava no caminho deles. Pensei em Gromm, que eu não tinha visto, e no mal-estar que Nuuk nunca explicou. Os Aug têm dois estômagos e uma digestão incrível, e preferi acreditar que era só isso. Desejei, sem poder dizer isso a ninguém, que ele estivesse melhor.' }, // NOVO
        { mem: 5, se: (st) => st.aug >= 1, t: 'Pensei em Nuuk também, que na noite anterior tirara uma pedra do meu caminho sem se virar.' }, // NOVO
        { mem: 4, se: (st) => st.f.leuNuuk, t: 'O medo nos pés de Nuuk, na soleira do aposento, não era só de Gromm.' }, // NOVO v20
        { mem: 2, se: (st) => st.f.culpaMinha, t: 'Eu tinha tomado para mim a culpa de entrar no aposento de Gromm. A culpa que eu tinha era outra.' }, // NOVO v20
        { mem: 2, se: (st) => st.f.culpaNuuk, t: 'E eu tinha posto em Nuuk a culpa de me levar até lá.' }, // NOVO v20
        { mem: 4, se: (st) => st.f.insistiu, t: 'Sujeira, Nuuk tinha dito. Duas vezes, porque eu perguntei duas vezes.' }, // NOVO v20
        { mem: 1, se: (st) => st.f.matouCacadores, t: 'Na véspera, um homem de Frígia tinha morrido na minha espada por causa de pinguins. Os três Tacets, que vinham me matar, estavam inteiros no fundo da água.' }, // NOVO v22
        { mem: 3, se: (st) => st.f.bronzeQuebra, t: 'Bronze não suja, eu tinha dito a Nuuk. Bronze quebra. Quebra quando alguém do tamanho de Gromm decide quebrá-lo.' }, // NOVO v21
        { mem: 5, se: (st) => st.f.deduziu, t: 'Eu mesmo tinha dito a Nuuk que os Aug digerem pedra.' }, // NOVO v21
        { mem: 3, se: (st) => st.f.magiaGromm, t: 'E Gromm tinha visto a luz. Os Aug não costumam contar o que veem.' }, // NOVO
        { mem: 4, se: (st) => st.f.examinou_bronze, t: 'Eu tivera um daqueles cacos na mão, e tudo o que fiz foi perguntar o que bronze fazia num lugar sem forja.' }, // NOVO
        { mem: 1, se: (st) => st.f.olhouFerida, t: 'A coisa escura e lisa dentro da ferida de Gromm era bronze. Só ali, na beira da fenda, eu soube.' }, // v35
        { mem: 1, se: (st) => st.f.olhouPeito, t: 'A costela quebrada de Gromm, sem um corte por fora, era pancada. Pancada de metal, e muito.' }, // v35
        { mem: 1, se: (st) => st.escolhas.dicaGromm === 'precisa', t: 'Se ele tirou o bronze antes de a ferida fechar, talvez feche limpa.' }, // v38: a dica paga
        { mem: 1, se: (st) => st.escolhas.dicaGromm === 'vaga', t: 'Se ele não se deitou sobre aquele lado, talvez a costela tenha colado.' }, // v38: a dica paga
        { se: (st) => !st.f.pulou_gromm, t: 'Cem anos recusando a magia para não derramar sangue alheio. E o sangue estava no chão de Gromm.' }, // v37 (E7)
      ] },

    { id: 'despedida', falas: [{ n: 'despedida-calar', ms: 2600 }], zona: 'cabana-amanhecer', fundo: { img: 'assets/images/cabana-amanhecer.jpg', kb: 'in', dim: .4, foco: '50% 45%', lado: 'dir' },
      texto: [
        'Entrei. Como sempre, a luz do amanhecer fazia da cabana uma coisa menor. Pus na mochila o que cabe numa mochila quando se faz isto há um século: pouco. O álcool. Sobrava decidir o resto.', // ALTERADO
      ],
      minijogo: 'despedida',
      explorar: {
        img: 'assets/images/cabana-amanhecer.jpg', proporcao: 1672 / 941, porta: 'Partir',
        pontos: [
          { id: 'diario', rotulo: 'O diário', x: 53, y: 53.5, w: 8, h: 7.5, tipo: 'diario-despedida' },
          { id: 'tabua', x: 25.5, y: 73, w: 6, h: 7, tipo: 'pedra-despedida', oculto: (st) => !st.f.viu_pedra && !st.f.dicaPedra, opcional: true },
        ],
      } },

    { id: 'p34', geada: { modo: 'passa', ms: 3200, se: (st) => st.gelunah >= 1 }, oscila: [{ a: 'Cinquenta e seis riscos', b: 'Cinquenta e sete riscos', ms: 3400 }], zona: 'borda', fundo: { img: 'assets/images/soleira.jpg', kb: 'out', dim: .4, foco: '72% 45%', clima: 'neve' },
      texto: [
        'Voltei à soleira uma última vez.',
        'A oeste, sob o gelo, o frio tinha um peso conhecido. Ela estava perto, ou estivera, ou estaria. Com ela os tempos do verbo nunca foram firmes. Não disse adeus. Não se diz adeus a uma vizinha que vai durar mil anos depois de a nossa estrada ter virado pó; seria pretensão minha. Apenas olhei o norte branco uma vez, demoradamente.',
        { se: (st) => st.gelunah >= 1, t: 'O vento virou de norte para oeste e voltou.' }, // NOVO
        { se: (st) => quieto(st), t: 'Fechei a porta da cabana sem olhar para dentro.' }, // NOVO v21 (quieto)
        { se: (st) => medido(st), t: 'Olhei a cabana uma vez antes de fechar a porta. Pequena de propósito, como sempre.' }, // NOVO v21 (medido)
        { se: (st) => aceso(st), t: 'Cinquenta e seis riscos na viga, cinquenta e sete na memória. Um dos dois estava errado, e eu ia embora sem saber qual.' }, // NOVO v21 (aceso)
      ],
      pensa: [{ id: 'ficar', luzMin: 60, t: 'E se eu ficasse?', mais: 'Segurei a pergunta como se fosse uma pedra que valesse alguma coisa. Depois a larguei na neve.', luz: 3, atraso: 3600 }], // NOVO v21
      },

    { id: 'olho-norte', zona: 'borda', se: (st) => st.escolhas.joia === 'gelunah', fundo: { img: 'assets/images/olho-norte.jpg', kb: 'out', dim: .4, foco: '72% 45%', clima: 'neve' },
      narracao: 'assets/audio/voz/ergui-olho.mp3', narracaoLang: 'en',
      texto: ['Ergui o Olho de Gelunah contra o norte, talvez à procura dela. Não a vi para me despedir, mas me senti vigiado. Eu agradeci.'] }, // NOVO

    // v35: a despedida de Nuuk vira escolha
    { id: 'adeus-nuuk', zona: 'borda', fundo: { img: 'assets/images/soleira.jpg', kb: 'out', dim: .42, foco: '72% 45%', clima: 'neve' },
      texto: ['Faltava Nuuk. O Glaciar ficava no caminho de onde os Tacets tinham vindo.'],
      escolha: { id: 'adeusNuuk', pergunta: 'Antes de descer para o sul, o que Aheryn faz?', opcoes: [
        { eixo: 'perto', id: 'glaciar', txt: 'Descer ao Glaciar e dizer a Nuuk que vou embora.', rs: 'Foi ao Glaciar dizer a Nuuk que ia embora.', aviso: 'Nuuk sabe que fui.', voz: 'adeus-nuuk', vozAtraso: 1500,
          fundo: { img: 'assets/images/boca-glaciar.jpg', kb: 'in', dim: .42, foco: '62% 60%', clima: 'neve' },
          resultado: [
            'Era meio dia de desvio. Quase nada. Nuuk estava na boca do Glaciar, parado igual uma pedra, talvez pensando igual uma.',
            '— Vou para o sul, Nuuk. Não volto tão cedo. Talvez nunca mais volte.',
            '— SUL QUENTE. PEQUENINO DERRETER.',
            { se: (st) => st.f.promessaNuuk, t: 'Nuuk olhou para o céu, depois para mim.' }, // v39 (N2)
            { se: (st) => st.f.promessaNuuk, t: '— UM DIA… COM PINGUIM.' }, // v39 (N2)
            { se: (st) => st.f.sinal, t: 'Antes de eu virar as costas, Nuuk abriu a mão sobre o peito e a virou para baixo. Não havia nada para trocar.' }, // v38 (O7)
            { se: (st) => st.escolhas.dicaGromm === 'precisa' || st.escolhas.dicaGromm === 'vaga', t: 'Pedi que lembrasse Gromm do que eu tinha dito. Ele abaixou a cabeça bem lentamente, e entendi que era sim.' },
            'Virei as costas e subi a encosta. Lá do alto não olhei para trás, talvez com medo de mudar de ideia e ficar.',
          ] },
        { eixo: 'perto', id: 'treno', txt: 'Deixar o trenó na porta da cabana, para Nuuk achar.', rs: 'Deixou o trenó na porta para Nuuk.', aviso: 'Nuuk vai achar o trenó.',
          fundo: { img: 'assets/images/treno-porta.jpg', kb: 'none', dim: .38, foco: '62% 60%', clima: 'neve' },
          resultado: ['Virei o trenó na porta, com a corda por cima, num lugar onde a neve ia demorar a cobrir. Se Nuuk viesse, ia achar o trenó e nenhum pinguim. Era o mais perto de um bilhete que eu sabia escrever para um Aug.'] },
        { eixo: 'longe', id: 'nada', txt: '…', silencio: true, rs: 'Foi embora sem se despedir de Nuuk.' },
      ] } },

    { id: 'p35', apagar: true, eco: { src: 'assets/audio/hino/louvor.mp3', ini: 6.8, dur: 7, vol: .07, lp: 600, ms: 4500 }, // v37 (S9)
      zona: 'borda', fundo: { img: 'assets/images/estrada-sul.jpg', kb: 'in', dim: .35, foco: '48% 45%', lado: 'dir', clima: 'neve-leve' },
      texto: [
        'Depois virei as costas ao frio e desci para o sul, onde o mundo era mais morno e mais cheio de gente, e portanto mais perigoso. Eu sabia fugir. Nunca tinha aprendido para quê.', // v37 (E8)
        'Comecei a andar. À frente, a estrada; atrás, mais um lugar onde estive e que não foi meu. Pelo caminho, sem pressa, fui apagando a luz, uma linha de cada vez, e ensaiando o rosto seguinte, o de um homem velho e sem história, sobre quem ninguém mais cantaria.',
        { se: (st) => st.escolhas.titulo === 'orgulho', t: 'Quem viu mais longe ia agora pela estrada, com a cabeça baixa.' }, // v39 (N1)
        { se: (st) => st.escolhas.titulo === 'ensinou', t: 'Quem viu além ia agora pela estrada, com a cabeça baixa, observando os próprios pés.' }, // v39 (N1)
        { se: (st) => st.escolhas.titulo === 'nome', t: 'Quem já teve o nome louvado ia agora pela estrada, com a cabeça baixa, louvando o anonimato.' }, // v39 (N1)
        { mem: 1, se: (st) => st.f.marcado, t: 'No antebraço, onde o bronze fechou, a pele ficou lisa e fria, sem veia nenhuma. A luz passava por ali e não acendia.' }, // NOVO
        { mem: 4, se: (st) => st.luz >= 70, t: 'Levou mais tempo do que das outras vezes. A última linha só apagou quando a Borda já não aparecia atrás de mim.' }, // NOVO
        { mem: 4, se: (st) => st.luz <= 30, t: 'Não levou tempo nenhum. Quase nada tinha acendido.' }, // NOVO
        { mem: 5, se: (st) => st.luz > 30 && st.luz < 70, t: 'Levou o tempo de sempre.' }, // NOVO
        { mem: 4, se: (st) => st.guardados && st.guardados.length === 0, t: 'Não sobrou nenhuma outra memória acesa além do Título. Achei que doeria mais.' }, // NOVO
        { mem: 4, se: (st) => st.guardados && st.guardados.length > 0, t: 'Alguma coisa, além do Título, continuava acesa em mim.' }, // NOVO
        { mem: 3, se: (st) => st.escolhas.joia === 'misterio', t: 'Passei a mão no bolso duas vezes antes do meio-dia, para ver se a pedra ainda estava lá.' }, // NOVO
        { mem: 3, se: (st) => st.escolhas.joia === 'valer', t: 'Passei a mão no bolso duas vezes antes do meio-dia, para ver se a Pedra da Borda ainda estava lá.' }, // NOVO
        { mem: 3, se: (st) => st.escolhas.joia === 'gelunah', t: 'Passei a mão no bolso duas vezes antes do meio-dia, para ver se o Olho de Gelunah ainda estava lá.' }, // NOVO
        { mem: 3, se: (st) => st.escolhas.joia === 'cor', t: 'Passei a mão no bolso duas vezes antes do meio-dia, para ver se a pedra azul ainda estava lá. A cor me lembrava de alguma coisa que eu não alcançava.' }, // NOVO v22
        { mem: 1, se: (st) => st.f.feridoBesta, t: 'O ombro direito, onde a seta de Frígia entrou, latejava no frio a cada passo.' }, // NOVO v22
        { mem: 1, se: (st) => st.f.matouCacadores, t: 'O homem da besta continuava na neve, em algum lugar atrás de mim. Frígia não ia mandar buscá-lo antes da primavera.' }, // v24
        { mem: 2, se: (st) => st.f.viramLuz, t: 'Em algum lugar ao sul, numa taverna de Frígia, talvez três caçadores já estivessem contando de um velho que acendia. A estrada que eu ia tomar passava por lá.' }, // NOVO v22
        { mem: 4, se: (st) => st.f.naoVisto && !(st.jogo && st.jogo.won && st.luz >= 70), t: 'Frígia não sabia que eu existia. Por mais um dia, isso ainda era verdade.' }, // NOVO v25
        { mem: 4, se: (st) => st.f.naoVisto && st.jogo && st.jogo.won && st.luz >= 70, t: 'No caminho do Glaciar, os caçadores de Frígia não tinham me visto. Mas a luz da fenda subiu alto demais, e alguém, de algum lugar, deve ter visto aquela.' }, // NOVO v25
        { mem: 2, se: (st) => st.f.deuComida, t: 'Pensei no garoto de Frígia segurando os pinguins contra o peito, e torci para que tivesse comido.' }, // NOVO v22
        { mem: 2, se: (st) => st.escolhas.adeusNuuk === 'glaciar', t: 'Nuuk sabia que eu tinha ido. Era mais do que eu costumava deixar para trás.' }, // v35
        { mem: 2, se: (st) => st.escolhas.adeusNuuk === 'treno', t: 'Sem o trenó, levei tudo nas costas. Pesava menos do que eu esperava.' }, // v35
        { mem: 2, se: (st) => st.escolhas.adeusNuuk === 'nada', t: 'Não me despedi de Nuuk.' }, // v35
        { mem: 2, se: (st) => st.f.promessaNuuk, t: 'Tinha prometido a Nuuk que voltaria algum dia. Eu descia pela estrada sem saber se faria o caminho oposto.' }, // v39 (N2)
        { mem: 3, se: (st) => st.escolhas.diario === 'levar', t: 'O diário pesava no fundo da mochila mais do que o couro e o papel justificavam.' }, // NOVO
        { mem: 3, se: (st) => st.escolhas.diario === 'deixar', t: 'Da estrada dava para ver a chaminé até certa curva. Depois dela, ficaram para trás a cabana, o diário e a Borda do Mundo.' }, // NOVO
      ],
      fim: true },
  ],
};
