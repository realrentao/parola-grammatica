/* Unità 1–5 · Livello A1 — Fondamenta */
window.GRAMMAR_UNITS = (window.GRAMMAR_UNITS || []).concat([
{
  id: 1, level: 'A1', titleIt: 'Il sostantivo', titleZh: '名词', tagline: '性、数与词尾的规律：先看结尾，再定单复数。',
  minutes: 20,
  objectives: ['判断常见名词的阴阳性', '掌握 -o / -a / -e 的复数变化', '识别 -tà、-ista、-io 等特殊复数'],
  ruleSections: [
    {
      title: '-o 与 -a：最常见的两类', it: 'Sostantivi in -o e in -a',
      blocks: [
        { type: 'p', html: '意大利语名词分<b>阳性</b>和<b>阴性</b>。以 <span class="it">-o</span> 结尾的名词通常是阳性，复数变 <span class="it">-i</span>；以 <span class="it">-a</span> 结尾的通常是阴性，复数变 <span class="it">-e</span>。' },
        { type: 'table', head: ['', '单数', '复数'], rows: [['阳性', '<span class="it">-o</span> → libro', '<span class="it">-i</span> → libri'], ['阴性', '<span class="it">-a</span> → penna', '<span class="it">-e</span> → penne']] },
        { type: 'examples', items: [ { it: 'Il libro è sul tavolo.', zh: '书在桌子上。' }, { it: 'Le penne sono nuove.', zh: '这些笔是新的。' }, { it: 'Marco è un ragazzo simpatico.', zh: '马尔科是个讨人喜欢的男孩。' } ] },
        { type: 'note', html: '<b>例外要单独记：</b><span class="it">il problema → i problemi</span>、<span class="it">il sistema → i sistemi</span>、<span class="it">il tema → i temi</span> 都是阳性，虽然以 -a 结尾；<span class="it">la mano → le mani</span> 是阴性，虽然以 -o 结尾。' }
      ]
    },
    {
      title: '-e 结尾：阳性还是阴性？', it: 'Sostantivi in -e',
      blocks: [
        { type: 'p', html: '以 <span class="it">-e</span> 结尾的名词可能是阳性，也可能是阴性，单数同形，<b>复数一律变 -i</b>。判断时可借助词尾和词义。' },
        { type: 'table', head: ['常见规律', '例词'], rows: [['阳性：指男性、以 -ore 结尾', 'ristorante → ristoranti；fiore → fiori；attore → attori'], ['阴性：指女性、以 -zione / -sione / -gione 结尾', 'stazione → stazioni；televisione → televisioni；lezione → lezioni'], ['其他常见阴性', 'madre → madri；notte → notti；classe → classi']] },
        { type: 'examples', items: [ { it: 'Il ristorante è aperto fino a tardi.', zh: '这家餐厅营业到很晚。' }, { it: 'Le stazioni di Milano sono affollate.', zh: '米兰的车站很拥挤。' }, { it: 'Mia madre e mio padre sono a casa.', zh: '我妈妈和爸爸在家。' } ] },
        { type: 'note', html: '<span class="it">nipote</span> 既可指“侄子/外甥”，也可指“孙子/孙女”，复数 <span class="it">nipoti</span> 男女通用，要看上下文。' }
      ]
    },
    {
      title: '其他词尾与特殊复数', it: 'Altri sostantivi',
      blocks: [
        { type: 'table', head: ['类型', '单数 → 复数', '说明'], rows: [['-tà / -tù', 'città → città；università → università；gioventù → gioventù', '阴性，复数不变'], ['-io', 'ufficio → uffici；bacio → baci', '只保留一个 -i'], ['-co / -go', 'amico → amici；albergo → alberghi；fuoco → fuochi', '多数加 -h 保持硬音，少数如 amico 变 -ci / -gi'], ['-ista', 'giornalista → giornalisti / giornaliste', '阴阳同形，复数看性别'], ['-si', 'analisi → analisi；crisi → crisi', '阴性，复数不变'], ['外来词', 'film → film；bar → bar；sport → sport', '通常阳性，复数不变']] },
        { type: 'p', html: '一些阳性名词的复数有<b>不规则变化</b>，最常见的是身体部位：<span class="it">il braccio → le braccia</span>、<span class="it">il dito → le dita</span>、<span class="it">il ginocchio → le ginocchia</span>。它们复数变阴性，修饰语也要跟着变阴性复数。' },
        { type: 'examples', items: [ { it: 'Le università italiane sono antiche.', zh: '意大利的大学历史悠久。' }, { it: 'Gli uffici sono al secondo piano.', zh: '办公室在二楼。' }, { it: 'Le sue braccia sono molto forti.', zh: '他的双臂很有力。' } ] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '记单词时不要只背单数，把“冠词 + 单数 → 复数”一起念出来：il libro → i libri；la stazione → le stazioni。冠词会提醒你阴阳性，复数会提醒你词尾。' },
  exercises: [
    {
      id: '1-1', type: 'choice', title: '性数归位', instruction: '选择正确的名词形式，把句子补完整。',
      items: [
        { q: 'Il ___ è sul tavolo.', options: ['libro', 'libra', 'libre'], a: 0, explain: 'libro 以 -o 结尾，是阳性单数。' },
        { q: 'Le ___ sono nuove.', options: ['penne', 'penna', 'penni'], a: 0, explain: 'penna 是阴性，复数 -a → -e：penne。' },
        { q: 'I ___ sono aperte.', options: ['stazioni', 'stazione', 'stazionie'], a: 0, explain: 'stazione 是阴性，复数 -e → -i：stazioni；aperte 也是阴性复数。' },
        { q: 'Le ___ italiane sono molto antiche.', options: ['università', 'universitàs', 'universitate'], a: 0, explain: '以 -tà 结尾的阴性名词复数不变：università。' },
        { q: 'Le ___ sono arrivate in ritardo.', options: ['giornaliste', 'giornalisti', 'giornalista'], a: 0, explain: 'giornalista 阴阳同形；阴性复数变 -e：giornaliste。' },
        { q: '___ scultore ha realizzato questa statua.', options: ['Lo', 'Il', 'La'], a: 0, explain: 'scultore 以 s + 辅音开头，阳性单数用 lo。' }
      ]
    },
    {
      id: '1-2', type: 'fill', title: '写出复数', instruction: '把单数名词变成复数，注意重音符号和拼写。',
      items: [
        { q: 'libro → ___', a: [['libri']], hint: '-o → -i', explain: 'libro（阳性）→ libri。' },
        { q: 'stazione → ___', a: [['stazioni']], hint: '-e → -i', explain: 'stazione（阴性）→ stazioni。' },
        { q: 'città → ___', a: [['città', 'citta']], hint: '以 -tà 结尾', explain: 'città 复数不变，仍是 città。' },
        { q: 'amico → ___', a: [['amici']], hint: '这里是 -co → -ci 的例外', explain: 'amico → amici，不写 amichi。' },
        { q: 'ufficio → ___', a: [['uffici']], hint: '-io 只保留一个 i', explain: 'ufficio → uffici。' },
        { q: 'braccio → ___', a: [['braccia']], hint: '身体部位的不规则复数', explain: 'il braccio（阳性单数）→ le braccia（阴性复数）。' }
      ]
    },
    {
      id: '1-3', type: 'match', title: '单数配复数', instruction: '先点左边的单数，再点右边对应的复数。',
      pairs: [ { l: 'il film', r: 'i film' }, { l: 'la città', r: 'le città' }, { l: 'il fiore', r: 'i fiori' }, { l: 'la lezione', r: 'le lezioni' }, { l: 'il problema', r: 'i problemi' }, { l: 'il bar', r: 'i bar' } ]
    },
    {
      id: '1-4', type: 'choice', title: '阴性还是阳性', instruction: '判断下列名词是阳性（maschile）还是阴性（femminile）。',
      items: [
        { q: '<span class="it">ristorante</span> 是？', options: ['maschile', 'femminile'], a: 0, explain: 'ristorante 以 -ante 结尾，是阳性名词：il ristorante。' },
        { q: '<span class="it">pizza</span> 是？', options: ['maschile', 'femminile'], a: 1, explain: 'pizza 以 -a 结尾，是阴性名词：la pizza。' },
        { q: '<span class="it">formaggio</span> 是？', options: ['maschile', 'femminile'], a: 0, explain: 'formaggio 以 -o 结尾，是阳性名词：il formaggio。' },
        { q: '<span class="it">birra</span> 是？', options: ['maschile', 'femminile'], a: 1, explain: 'birra 以 -a 结尾，是阴性名词：la birra。' },
        { q: '<span class="it">prosciutto</span> 是？', options: ['maschile', 'femminile'], a: 0, explain: 'prosciutto 以 -o 结尾，是阳性名词：il prosciutto。' },
        { q: '<span class="it">verdura</span> 是？', options: ['maschile', 'femminile'], a: 1, explain: 'verdura 以 -a 结尾，是阴性名词：la verdura。' }
      ]
    },
    {
      id: '1-5', type: 'choice', title: '安娜的购物清单', instruction: 'Anna 在超市采购，把清单上的名词放进正确的栏目：maschile（阳性）还是 femminile（阴性）。',
      items: [
        { q: '<span class="it">vino</span> →', options: ['maschile', 'femminile'], a: 0, explain: 'il vino，阳性（书上的示例）。' },
        { q: '<span class="it">aranciata</span> →', options: ['maschile', 'femminile'], a: 1, explain: 'l’aranciata，阴性（书上的示例）。' },
        { q: '<span class="it">pasta</span> →', options: ['maschile', 'femminile'], a: 1, explain: 'la pasta，阴性。' },
        { q: '<span class="it">formaggio</span> →', options: ['maschile', 'femminile'], a: 0, explain: 'il formaggio，阳性。' },
        { q: '<span class="it">birra</span> →', options: ['maschile', 'femminile'], a: 1, explain: 'la birra，阴性。' },
        { q: '<span class="it">acqua</span> →', options: ['maschile', 'femminile'], a: 1, explain: 'l’acqua，阴性。' },
        { q: '<span class="it">prosciutto</span> →', options: ['maschile', 'femminile'], a: 0, explain: 'il prosciutto，阳性。' },
        { q: '<span class="it">gelato</span> →', options: ['maschile', 'femminile'], a: 0, explain: 'il gelato，阳性。' },
        { q: '<span class="it">frutta</span> →', options: ['maschile', 'femminile'], a: 1, explain: 'la frutta，阴性。' },
        { q: '<span class="it">verdura</span> →', options: ['maschile', 'femminile'], a: 1, explain: 'la verdura，阴性。' },
        { q: '<span class="it">marmellata</span> →', options: ['maschile', 'femminile'], a: 1, explain: 'la marmellata，阴性。' },
        { q: '<span class="it">olio</span> →', options: ['maschile', 'femminile'], a: 0, explain: 'l’olio，阳性。' },
        { q: '<span class="it">burro</span> →', options: ['maschile', 'femminile'], a: 0, explain: 'il burro，阳性。' },
        { q: '<span class="it">panna</span> →', options: ['maschile', 'femminile'], a: 1, explain: 'la panna，阴性。' }
      ]
    },
    {
      id: '1-6', type: 'choice', title: '连 Marco 还是 Anna', instruction: '阳性名词连 Marco，阴性名词连 Anna。选择每个词应该连向谁。',
      items: [
        { q: '<span class="it">marito</span> →', options: ['Marco', 'Anna'], a: 0, explain: 'il marito（丈夫）是阳性，连 Marco（书上的示例）。' },
        { q: '<span class="it">moglie</span> →', options: ['Marco', 'Anna'], a: 1, explain: 'la moglie（妻子）是阴性，连 Anna（书上的示例）。' },
        { q: '<span class="it">ragazza</span> →', options: ['Marco', 'Anna'], a: 1, explain: 'la ragazza（女孩）是阴性，连 Anna。' },
        { q: '<span class="it">studente</span> →', options: ['Marco', 'Anna'], a: 0, explain: 'lo studente（男学生）是阳性，连 Marco。' },
        { q: '<span class="it">studentessa</span> →', options: ['Marco', 'Anna'], a: 1, explain: 'la studentessa（女学生）是阴性，连 Anna。' },
        { q: '<span class="it">commesso</span> →', options: ['Marco', 'Anna'], a: 0, explain: 'il commesso（男店员）是阳性，连 Marco。' },
        { q: '<span class="it">cameriera</span> →', options: ['Marco', 'Anna'], a: 1, explain: 'la cameriera（女服务员）是阴性，连 Anna。' },
        { q: '<span class="it">cameriere</span> →', options: ['Marco', 'Anna'], a: 0, explain: 'il cameriere（男服务员）是阳性，连 Marco。' },
        { q: '<span class="it">italiano</span> →', options: ['Marco', 'Anna'], a: 0, explain: 'italiano（意大利人，阳性）连 Marco。' },
        { q: '<span class="it">italiana</span> →', options: ['Marco', 'Anna'], a: 1, explain: 'italiana（意大利人，阴性）连 Anna。' },
        { q: '<span class="it">segretario</span> →', options: ['Marco', 'Anna'], a: 0, explain: 'il segretario（男秘书）是阳性，连 Marco。' },
        { q: '<span class="it">segretaria</span> →', options: ['Marco', 'Anna'], a: 1, explain: 'la segretaria（女秘书）是阴性，连 Anna。' },
        { q: '<span class="it">dottore</span> →', options: ['Marco', 'Anna'], a: 0, explain: 'il dottore（男医生）是阳性，连 Marco。' },
        { q: '<span class="it">dottoressa</span> →', options: ['Marco', 'Anna'], a: 1, explain: 'la dottoressa（女医生）是阴性，连 Anna。' },
        { q: '<span class="it">uomo</span> →', options: ['Marco', 'Anna'], a: 0, explain: 'l’uomo（男人）是阳性，连 Marco。' },
        { q: '<span class="it">donna</span> →', options: ['Marco', 'Anna'], a: 1, explain: 'la donna（女人）是阴性，连 Anna。' },
        { q: '<span class="it">attore</span> →', options: ['Marco', 'Anna'], a: 0, explain: 'l’attore（男演员）是阳性，连 Marco。' },
        { q: '<span class="it">attrice</span> →', options: ['Marco', 'Anna'], a: 1, explain: 'l’attrice（女演员）是阴性，连 Anna。' },
        { q: '<span class="it">madre</span> →', options: ['Marco', 'Anna'], a: 1, explain: 'la madre（母亲）是阴性，连 Anna。' },
        { q: '<span class="it">padre</span> →', options: ['Marco', 'Anna'], a: 0, explain: 'il padre（父亲）是阳性，连 Marco。' }
      ]
    },
    {
      id: '1-7', type: 'fill', title: '首字母里的意大利名人', instruction: '划掉所有阴性名词，把剩下阳性名词的首字母按顺序拼起来，就是一位著名意大利人的名字。',
      items: [
        { q: 'burro · mozzarella · orologio · stazione · acqua · chiave<br>madre · tavolo · passione · estate · nave · treno<br>pensione · impiegato · bicicletta · ora · cane · errore<br>borsa · gente · lavoro · televisione · luce · casa<br>patata · infermiera · ambizione · libro · italiano · cucina<br><br>Il nome è: B ___', a: [['botticelli']], hint: '只保留阳性名词：burro、orologio、tavolo、treno、impiegato、cane、errore、lavoro、libro、italiano。', explain: '阳性名词的首字母依次是 B-O-T-T-I-C-E-L-L-I，即文艺复兴画家 Sandro Botticelli（桑德罗·波提切利）。' }
      ]
    },
    {
      id: '1-8', type: 'fill', title: '看单数，写复数', instruction: '按例子写出名词的复数形式，注意拼写与重音。',
      items: [
        { q: 'mano → ___', a: [['mani']], hint: '不规则：a → i', explain: 'la mano（阴性）→ le mani，不写 mane。' },
        { q: 'computer → ___', a: [['computer']], hint: '外来词不变', explain: 'computer 是外来词，单复数同形：il computer / i computer。' },
        { q: 'orologio → ___', a: [['orologi']], hint: '-io → -i，只留一个 i', explain: 'orologio → orologi。' },
        { q: 'amica → ___', a: [['amiche']], hint: '-a → -e', explain: 'amica（阴性）→ amiche。' },
        { q: 'programma → ___', a: [['programmi']], hint: '-mma → -mi', explain: 'programma → programmi。' },
        { q: 'radio → ___', a: [['radio']], hint: '以 -io 结尾且重音在前，不变', explain: 'radio 单复数同形：la radio / le radio。' },
        { q: 'camicia → ___', a: [['camicie']], hint: '-cia → -cie', explain: 'camicia → camicie。' },
        { q: 'crisi → ___', a: [['crisi']], hint: '以 -si 结尾，不变', explain: 'crisi 单复数同形：la crisi / le crisi。' },
        { q: 'dito → ___', a: [['dita']], hint: '不规则，且复数变阴性', explain: 'il dito → le dita（手指，复数用阴性）。' }
      ]
    },
    {
      id: '1-9', type: 'fill', title: '看复数，写单数', instruction: '按例子写出名词的单数形式。',
      items: [
        { q: '___ → dentisti', a: [['dentista']], hint: '阴阳同形职业词', explain: 'dentista 阴阳同形，单数 dentista → 复数 dentisti。' },
        { q: '___ → autobus', a: [['autobus']], hint: '外来词不变', explain: 'autobus 单复数同形。' },
        { q: '___ → cuoche', a: [['cuoca']], hint: '-e → -a', explain: 'le cuoche → la cuoca（女厨师）。' },
        { q: '___ → università', a: [['università']], hint: '以 -tà 结尾，不变', explain: 'università 单复数同形。' },
        { q: '___ → foto', a: [['foto']], hint: '缩略词不变', explain: 'foto 单复数同形。' },
        { q: '___ → pacchi', a: [['pacco']], hint: '-i → -o', explain: 'i pacchi → il pacco（包裹）。' },
        { q: '___ → baci', a: [['bacio']], hint: '-i → -io', explain: 'i baci → il bacio（吻）。' },
        { q: '___ → uova', a: [['uovo']], hint: '不规则：单数阳性、复数阴性', explain: 'l’uovo（阳性单数）→ le uova（阴性复数）。' },
        { q: '___ → spiagge', a: [['spiaggia']], hint: '-e → -ia', explain: 'le spiagge → la spiaggia（海滩）。' }
      ]
    },
    {
      id: '1-10', type: 'chain', mode: 'path', title: '选出正确的复数 · 走到意大利最大的湖', instruction: '每组四个写法里只有一个是正确复数。每答对一题，通往湖的小路就亮起一段；七段全亮，就能走到终点。最后写出那座湖的名字。',
      items: [
        { q: 'sport →', options: ['sports', 'sporte', 'sport', 'sporti'], a: 2, explain: 'sport 是外来词，单复数同形。' },
        { q: 'pacco →', options: ['pacci', 'pacchi', 'pacche', 'pacchii'], a: 1, explain: '-co → -chi：pacchi。' },
        { q: 'operaio →', options: ['operaai', 'operae', 'operarie', 'operai'], a: 3, explain: '-io → -ai（重音在 i 上）：operai。' },
        { q: 'albergo →', options: ['alberghi', 'alberghii', 'alberghe', 'alberge'], a: 0, explain: '-go → -ghi：alberghi。' },
        { q: 'radio →', options: ['radii', 'radi', 'radio', 'radie'], a: 2, explain: 'radio 单复数同形。' },
        { q: 'greco →', options: ['grechi', 'greci', 'grecci', 'greche'], a: 1, explain: '-co → -ci：greci。' },
        { q: 'problema →', options: ['probleme', 'problema', 'problemii', 'problemi'], a: 3, explain: '-ma（希腊语阳性）→ -mi：problemi。', note: '<div class="bridge-title">终点湖名四选一：</div><div class="bridge-lakes"><span class="lake-chip">Lago di Garda</span><span class="lake-chip">Lago Maggiore</span><span class="lake-chip">Lago di Como</span><span class="lake-chip">Lago Trasimeno</span></div>' }
      ],
      finale: {
        q: '小路尽头是意大利最大的湖：Lago di ___',
        a: [['garda']],
        hint: 'Como / Maggiore / Trasimeno / Garda，四选一。',
        explain: 'Lago di Garda（加尔达湖）是意大利面积最大的湖，位于北部。'
      }
    },
    {
      id: '1-12', type: 'choice', title: '海滨城市选词', instruction: '在短文里选出与上下文性数一致的正确名词形式。',
      items: [
        { q: 'La ___ è sul mare Adriatico.', options: ['cite', 'città', 'citte'], a: 1, explain: 'città 以 -à 结尾，阴性且单复数同形。' },
        { q: 'Ha pochi ___ d’inverno, ma d’estate ci sono sempre molti ___.', options: ['abitante / turista', 'abitanti / turisti', 'abitanti / turiste'], a: 1, explain: 'pochi / molti 后接阳性复数：abitanti、turisti。' },
        { q: '... specialmente ___ e ___.', options: ['tedeschi / slavi', 'tedesco / slavo', 'tedesche / slave'], a: 0, explain: '指人群用阳性复数：tedeschi（德国人）、slavi（斯拉夫人）。' },
        { q: 'Ci sono molte ___ private e pubbliche.', options: ['spiaggia', 'spiagge', 'spiaggie'], a: 1, explain: 'molte 后接阴性复数：spiagge（拼写是 -gge，不是 -ggie）。' },
        { q: '... lunghe e con ___ e ___ che giocano con la sabbia.', options: ['sabbia / bambini', 'sabbie / bambino', 'sabbia / bambino'], a: 0, explain: 'sabbia（沙子，阴性单数）+ bambini（复数，孩子们）。' },
        { q: '... ragazzi e ___ che giocano con il pallone e ___ al sole.', options: ['ragazza / persone', 'ragazze / persona', 'ragazza / persona'], a: 0, explain: 'ragazza（单数，一个女孩）+ persone（复数，人们）。' },
        { q: 'La sera aprono i ___ e le ___.', options: ['ristorante / discoteca', 'ristoranti / discoteche', 'ristoranti / discoteca'], a: 1, explain: 'i + 阳性复数 ristoranti；le + 阴性复数 discoteche。' },
        { q: '... e i bar ... la ___ è lunghissima e divertentissima!', options: ['notti', 'notte', 'le notte'], a: 1, explain: 'la 后接阴性单数：notte（夜晚）。' }
      ]
    },
    {
      id: '1-13', type: 'chain', mode: 'acrostic', title: '选出正确的词 · 拼出一座海滨城市', instruction: '选出每个句子的正确单词。每答对一题，它的首字母就会亮起一格；六个字母全部点亮，会拼出前面短文描述的那座海滨城市。最后写出城市名。',
      items: [
        { q: 'La capitale d’Italia è Torino / Milano / <span class="it">Roma</span>.', options: ['Torino', 'Milano', 'Roma', 'Napoli'], a: 2, reveal: 'R', explain: '意大利首都是 Roma，首字母 R。' },
        { q: 'La vespa è un’automobile / <span class="it">un insetto</span> / un cibo.', options: ['un automobile', 'un insetto', 'un cibo', 'un animale'], a: 1, reveal: 'I', explain: 'vespa 是黄蜂，也是一种小型摩托车；此处取“昆虫”un insetto，首字母 I。' },
        { q: 'Il Tirreno è un lago / <span class="it">un mare</span> / un fiume.', options: ['un lago', 'un fiume', 'un mare', 'un monte'], a: 2, reveal: 'M', explain: '第勒尼安海是海洋 un mare，首字母 M。' },
        { q: 'La Sardegna è <span class="it">un’isola</span> / una città / una nazione.', options: ['una città', 'un’isola', 'una nazione', 'una regione'], a: 1, reveal: 'I', explain: '撒丁岛是岛屿 un’isola，首字母 I。' },
        { q: 'Dopo la sera viene il giorno / <span class="it">la notte</span> / la mattina.', options: ['il giorno', 'la mattina', 'la notte', 'il pomeriggio'], a: 2, reveal: 'N', explain: '傍晚之后是夜晚 la notte，首字母 N。' },
        { q: 'Un’isola vicina a Capri è <span class="it">Ischia</span> / Sicilia / Elba.', options: ['Sicilia', 'Elba', 'Ischia', 'Sardegna'], a: 2, reveal: 'I', explain: '卡普里附近的岛是 Ischia（伊斯基亚），首字母 I。' }
      ],
      finale: {
        q: '点亮的首字母拼出的海滨城市是 ___',
        a: [['rimini']],
        hint: '亚得里亚海边的城市；把上面六个首字母按顺序连起来读。',
        explain: 'RIMINI（里米尼）：亚得里亚海边的海滨城市，正是前面短文描述的那座城市。'
      }
    },
    {
      id: '1-15', type: 'fill', title: 'Marco 的购物单', instruction: '按例子写出各名词的复数形式。',
      items: [
        { q: '2 (fiasco) ___ di vino', a: [['fiaschi']], hint: '-co → -chi', explain: 'il fiasco → i fiaschi（酒瓶）。' },
        { q: '3 (salsiccia) ___', a: [['salsicce']], hint: '-cia → -ce', explain: 'la salsiccia → le salsicce（香肠）。' },
        { q: '6 (arancia) ___', a: [['arance']], hint: '-cia → -ce', explain: 'l’arancia → le arance（橙子）。' },
        { q: '2 (pacco) ___ di pasta', a: [['pacchi']], hint: '-co → -chi', explain: 'il pacco → i pacchi（包裹）。' },
        { q: '4 (yogurt) ___', a: [['yogurt']], hint: '外来词不变', explain: 'yogurt 单复数同形。' },
        { q: '2 (gelato) ___', a: [['gelati']], hint: '-o → -i', explain: 'il gelato → i gelati（冰淇淋）。' },
        { q: '1 kg di (asparago) ___', a: [['asparagi']], hint: '-go → -gi', explain: 'l’asparago → gli asparagi（芦笋）。' },
        { q: '6 (pesca) ___', a: [['pesche']], hint: '-ca → -che', explain: 'la pesca → le pesche（桃子）。' },
        { q: '4 (ananas) ___', a: [['ananas']], hint: '外来词不变', explain: 'ananas 单复数同形。' },
        { q: '1 kg di (ciliegia) ___', a: [['ciliegie']], hint: '-ia → -ie', explain: 'la ciliegia → le ciliegie（樱桃）。' }
      ]
    },
    {
      id: '1-16', type: 'fill', title: '补全缺失的字母', instruction: '名词的复数形式缺了几个字母，把它们补全。',
      items: [
        { q: 'spiaggia → sp___agge', a: [['i']], hint: 'spiagge', explain: 'spiaggia → spiagge，缺字母 i。' },
        { q: 'problema → problem___', a: [['i']], hint: 'problemi', explain: 'problema → problemi，缺字母 i。' },
        { q: 'poeta → p___eti', a: [['o']], hint: 'poeti', explain: 'poeta → poeti，缺字母 o。' },
        { q: 'autobus → a___tobus', a: [['u']], hint: 'autobus 不变', explain: 'autobus 单复数同形，缺字母 u。' },
        { q: 'film → ___ilm', a: [['f']], hint: 'film 不变', explain: 'film 单复数同形，缺字母 f。' },
        { q: 'università → universit___', a: [['à']], hint: 'università 不变', explain: 'università 单复数同形，缺重音字母 à。' },
        { q: 'moglie → mo___li', a: [['g']], hint: 'mogli', explain: 'moglie → mogli，缺字母 g。' },
        { q: 'superficie → superfic___', a: [['i']], hint: 'superfici', explain: 'superficie → superfici，缺字母 i。' },
        { q: 'serie → ser___e', a: [['i']], hint: 'serie 不变', explain: 'serie 单复数同形，缺字母 i。' },
        { q: 'cinema → cine___', a: [['ma']], hint: 'cinema 不变', explain: 'cinema 单复数同形，缺字母 ma。' },
        { q: 'foto → f___to', a: [['o']], hint: 'foto 不变', explain: 'foto 单复数同形，缺字母 o。' },
        { q: 'radio → radi___', a: [['o']], hint: 'radio 不变', explain: 'radio 单复数同形，缺字母 o。' },
        { q: 'mano → ___ani', a: [['m']], hint: 'mani', explain: 'mano → mani，缺字母 m。' },
        { q: 'valigia → valig___e', a: [['i']], hint: 'valigie', explain: 'valigia → valigie，缺字母 i。' },
        { q: 'banca → banc___e', a: [['h']], hint: 'banche', explain: 'banca → banche，缺字母 h。' },
        { q: 'amico → ami___i', a: [['c']], hint: 'amici', explain: 'amico → amici，缺字母 c。' },
        { q: 'amica → amich___', a: [['e']], hint: 'amiche', explain: 'amica → amiche，缺字母 e。' }
      ]
    }
  ],
  quiz: [
    { q: "La ___ di italiano è molto interessante.", options: ["lezione", "leziona", "lezioni"], a: 0, explain: "lezione 是阴性单数，-zione 结尾通常为阴性。" },
    { q: "I ___ sono italiani.", options: ["turisti", "turiste", "turista"], a: 0, explain: "turista 阴阳同形，阳性复数 -i：turisti。" },
    { q: "Le ___ sono chiuse.", options: ["porte", "porta", "porti"], a: 0, explain: "porta（阴性）→ porte。" },
    { q: "il cappuccino → ___", a: [["cappuccini"]], explain: "cappuccino 以 -o 结尾，复数 -i：cappuccini。", type: 'fill' },
    { q: "3 (salsiccia) ___", a: [["salsicce"]], explain: "la salsiccia → le salsicce（香肠）。", type: 'fill' },
    { q: "<span class=\"it\">studente</span> →", options: ["Marco", "Anna"], a: 0, explain: "lo studente（男学生）是阳性，连 Marco。" },
    { q: "R-I-M-I-N-I → ___", a: [["rimini"]], explain: "RIMINI（里米尼）：亚得里亚海边的海滨城市，正是前面短文描述的那座城市。", type: 'fill' },
    { q: "braccio → ___", a: [["braccia"]], explain: "il braccio（阳性单数）→ le braccia（阴性复数）。", type: 'fill' },
    { q: "<span class=\"it\">segretaria</span> →", options: ["Marco", "Anna"], a: 1, explain: "la segretaria（女秘书）是阴性，连 Anna。" },
    { q: "problema → problem___", a: [["i"]], explain: "problema → problemi，缺字母 i。", type: 'fill' },
    { q: "选出意大利语「Mia madre e mio padre sono a casa.」的正确中文意思", options: ["我妈妈和爸爸在家。", "书在桌子上。", "办公室在二楼。", "意大利的大学历史悠久。"], a: 0, explain: "Mia madre e mio padre sono a casa. = 我妈妈和爸爸在家。" },
    { q: "<span class=\"it\">formaggio</span> 是？", options: ["maschile", "femminile"], a: 0, explain: "formaggio 以 -o 结尾，是阳性名词：il formaggio。" },
    { q: "<span class=\"it\">moglie</span> →", options: ["Marco", "Anna"], a: 1, explain: "la moglie（妻子）是阴性，连 Anna（书上的示例）。" },
    { q: "<span class=\"it\">birra</span> 是？", options: ["maschile", "femminile"], a: 1, explain: "birra 以 -a 结尾，是阴性名词：la birra。" },
    { q: "<span class=\"it\">aranciata</span> →", options: ["maschile", "femminile"], a: 1, explain: "l’aranciata，阴性（书上的示例）。" },
    { q: "4 (ananas) ___", a: [["ananas"]], explain: "ananas 单复数同形。", type: 'fill' },
    { q: "<span class=\"it\">gelato</span> →", options: ["maschile", "femminile"], a: 0, explain: "il gelato，阳性。" },
    { q: "选出与中文「米兰的车站很拥挤。」对应的意大利语", options: ["Marco è un ragazzo simpatico.", "Il ristorante è aperto fino a tardi.", "Le sue braccia sono molto forti.", "Le stazioni di Milano sono affollate."], a: 3, explain: "Le stazioni di Milano sono affollate. = 米兰的车站很拥挤。" },
    { q: "选出与中文「意大利的大学历史悠久。」对应的意大利语", options: ["Le penne sono nuove.", "Le università italiane sono antiche.", "Le stazioni di Milano sono affollate.", "Il libro è sul tavolo."], a: 1, explain: "Le università italiane sono antiche. = 意大利的大学历史悠久。" },
    { q: "<span class=\"it\">italiano</span> →", options: ["Marco", "Anna"], a: 0, explain: "italiano（意大利人，阳性）连 Marco。" }
  ]
},
{
  id: 2, level: 'A1', titleIt: "L'articolo", titleZh: '冠词', tagline: '定冠词与不定冠词：给名词戴上合适的“帽子”。',
  minutes: 22,
  objectives: ['根据首字母和性别选择定冠词', '掌握 il / lo / l’ 与 un / uno / un’ 的区别', '在句中正确使用定冠词和不定冠词'],
  ruleSections: [
    {
      title: '定冠词：il, lo, l’ / la, l’', it: 'Articolo determinativo',
      blocks: [
        { type: 'p', html: '定冠词相当于中文里的“这个/那个”或一类事物的总称，但它使用得比中文频繁得多。选择哪一个，取决于名词的<b>阴阳性、单复数和开头字母</b>。' },
        { type: 'table', head: ['', '单数', '复数'], rows: [['阳性', '<span class="it">il</span> libro / <span class="it">lo</span> studente / <span class="it">l’</span>amico', '<span class="it">i</span> libri / <span class="it">gli</span> studenti / <span class="it">gli</span> amici'], ['阴性', '<span class="it">la</span> casa / <span class="it">l’</span>amica', '<span class="it">le</span> case / <span class="it">le</span> amiche']] },
        { type: 'ul', items: ['<b>il / i</b>：一般阳性名词，辅音开头。', '<b>lo / gli</b>：阳性名词以 s + 辅音、z、gn、ps、x、y 开头。', '<b>l’ / gli</b>：阳性或阴性名词以元音开头，单数省音写 l’。', '<b>la / le</b>：一般阴性名词；元音开头单数也写 l’。'] },
        { type: 'examples', items: [ { it: 'Lo studente è in biblioteca.', zh: '那名学生在图书馆。' }, { it: 'Gli studenti sono in biblioteca.', zh: '学生们在图书馆。' }, { it: 'L’amica di Luca è simpatica.', zh: '卢卡的朋友很随和。' }, { it: 'Lo zaino è nuovo.', zh: '这个书包是新的。' } ] },
        { type: 'note', html: '<b>注意：</b>以 <span class="it">-zione</span> 结尾的阴性名词多用定冠词：<span class="it">La lezione è difficile.</span>；以 <span class="it">-ista</span> 结尾的名词，单数只有一种形式，靠冠词区分男女：<span class="it">il giornalista / la giornalista</span>。' }
      ]
    },
    {
      title: '不定冠词：un, uno, una, un’', it: 'Articolo indeterminativo',
      blocks: [
        { type: 'p', html: '不定冠词相当于“一个”，用于首次提到、不特指的人或物。阳性有 <span class="it">un</span> 和 <span class="it">uno</span>，阴性有 <span class="it">una</span> 和 <span class="it">un’</span>。' },
        { type: 'table', head: ['形式', '使用条件', '例'], rows: [['un', '阳性，一般辅音或元音开头', 'un libro, un amico'], ['uno', '阳性，s + 辅音 / z / gn / ps 开头', 'uno studente, uno zaino'], ['una', '阴性，辅音开头', 'una penna, una casa'], ['un’', '阴性，元音开头（省音）', 'un’amica, un’arancia']] },
        { type: 'examples', items: [ { it: 'Ho comprato un libro e una penna.', zh: '我买了一本书和一支笔。' }, { it: 'C’è uno studente straniero in classe.', zh: '班里有一位外国学生。' }, { it: 'Vorrei un’arancia, per favore.', zh: '请给我一个橙子。' } ] },
        { type: 'note', html: '形容词修饰名词时，不定冠词放在形容词前，并可能按形容词开头选择形式：<span class="it">un amico → un vecchio amico</span>；<span class="it">uno studente → un bravo studente</span>（bravo 以辅音开头，所以用 un）。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先记“特殊开头用 lo / uno / gli”：s+辅音、z、gn、ps。遇到元音开头，单数可大胆用 l’ / un’，但别忘了先判断阴阳性：l’amico（男）→ gli amici；l’amica（女）→ le amiche。' },
  exercises: [
    {
      id: '2-1', type: 'choice', title: '选对冠词', instruction: '为空格选择最合适的定冠词或不定冠词。',
      items: [
        { q: '___ zaino è nuovo.', options: ['Lo', 'Il', 'L’'], a: 0, explain: 'zaino 以 z 开头，阳性单数用 lo。' },
        { q: '___ amica di Luca è simpatica.', options: ['L’', 'La', 'Un’'], a: 0, explain: 'amica 以元音开头、阴性单数，用 l’。' },
        { q: '___ studenti sono in aula.', options: ['Gli', 'I', 'Le'], a: 0, explain: 'studenti 以 st 开头，阳性复数用 gli。' },
        { q: 'Ho comprato ___ chitarra.', options: ['una', 'un', 'un’'], a: 0, explain: 'chitarra 是阴性、辅音开头，用 una。' },
        { q: '___ ora di pranzo è arrivata.', options: ['L’', 'La', 'Il'], a: 0, explain: 'ora 以元音开头、阴性单数，用 l’。' },
        { q: '___ sport fa bene alla salute.', options: ['Lo', 'Il', 'L’'], a: 0, explain: 'sport 以 sp 开头，阳性单数用 lo。' }
      ]
    },
    {
      id: '2-2', type: 'fill', title: '补全句子', instruction: '填入正确的冠词（定冠词或不定冠词）。注意大小写不敏感。',
      items: [
        { q: '___ mare è caldo oggi.', a: [['il']], hint: 'mare 是阳性单数', explain: 'mare 以辅音开头，阳性单数用 il。' },
        { q: '___ arancia è dolce.', a: [['l’', "l'"]], hint: '阴性、元音开头', explain: 'arancia 是阴性单数、元音开头，定冠词用 l’。' },
        { q: '___ amici di Marco sono simpatici.', a: [['gli']], hint: 'amico 的阳性复数', explain: 'amico 以元音开头，阳性复数用 gli。' },
        { q: 'Vorrei ___ caffè, per favore.', a: [['un']], hint: '“一杯咖啡”', explain: 'caffè 以辅音开头，阳性不定冠词用 un。' },
        { q: '___ hotel è molto elegante.', a: [['l’', "l'"]], hint: 'h 不发音，按元音处理', explain: 'hotel 以元音音素开头，用 l’。' },
        { q: '___ studentessa parla tre lingue.', a: [['la', 'una']], hint: '阴性单数，st 开头', explain: 'studentessa 是阴性单数，辅音开头，用 la（定冠）或 una（不定冠）。' }
      ]
    },
    {
      id: '2-3', type: 'order', title: '组成完整句', instruction: '点击单词，按正确语序组成句子。',
      items: [
        { zh: '学生们在图书馆。', a: 'Gli studenti sono in biblioteca.', tokens: ['studenti', 'sono', 'Gli', 'in', 'biblioteca.'], explain: 'Gli studenti（主语）+ sono（系动词）+ in biblioteca（地点）。' },
        { zh: '我买了一个橙子和一本书。', a: 'Ho comprato un’arancia e un libro.', tokens: ['comprato', 'un’arancia', 'Ho', 'e', 'un', 'libro.'], explain: 'Ho comprato 是近过去时；un’arancia（元音开头的阴性）与 un libro 对比记忆。' }
      ]
    }
  ],
  quiz: [
    { q: "___ gnomo vive nel bosco.", options: ["Lo", "Il", "L’"], a: 0, explain: "gn 开头的阳性名词用 lo。" },
    { q: "Vorrei ___ amica in Italia.", options: ["un’", "una", "un"], a: 0, explain: "amica 是阴性、元音开头，不定冠词用 un’。" },
    { q: "___ case di questo quartiere sono care.", options: ["Le", "Gli", "I"], a: 0, explain: "case 是阴性复数，用 le。" },
    { q: "___ psicologo ha uno studio in centro.", a: [["lo"]], explain: "ps 开头、阳性单数，定冠词用 lo。", type: 'fill' },
    { q: "选出意大利语「Ho comprato un libro e una penna.」的正确中文意思", options: ["学生们在图书馆。", "请给我一个橙子。", "我买了一本书和一支笔。", "这个书包是新的。"], a: 2, explain: "Ho comprato un libro e una penna. = 我买了一本书和一支笔。" },
    { q: "选出与中文「学生们在图书馆。」对应的意大利语", options: ["Gli studenti sono in biblioteca.", "Lo zaino è nuovo.", "L’amica di Luca è simpatica.", "Ho comprato un libro e una penna."], a: 0, explain: "Gli studenti sono in biblioteca. = 学生们在图书馆。" },
    { q: "选出意大利语「Lo studente è in biblioteca.」的正确中文意思", options: ["那名学生在图书馆。", "我买了一本书和一支笔。", "这个书包是新的。", "班里有一位外国学生。"], a: 0, explain: "Lo studente è in biblioteca. = 那名学生在图书馆。" },
    { q: "___ studenti sono in aula.", options: ["Gli", "I", "Le"], a: 0, explain: "studenti 以 st 开头，阳性复数用 gli。" },
    { q: "选出意大利语「L’amica di Luca è simpatica.」的正确中文意思", options: ["我买了一本书和一支笔。", "班里有一位外国学生。", "请给我一个橙子。", "卢卡的朋友很随和。"], a: 3, explain: "L’amica di Luca è simpatica. = 卢卡的朋友很随和。" },
    { q: "选出与中文「这个书包是新的。」对应的意大利语", options: ["Vorrei un’arancia, per favore.", "Lo zaino è nuovo.", "Ho comprato un libro e una penna.", "Lo studente è in biblioteca."], a: 1, explain: "Lo zaino è nuovo. = 这个书包是新的。" },
    { q: "___ arancia è dolce.", a: [["l’","l'"]], explain: "arancia 是阴性单数、元音开头，定冠词用 l’。", type: 'fill' },
    { q: "___ studentessa parla tre lingue.", a: [["la","una"]], explain: "studentessa 是阴性单数，辅音开头，用 la（定冠）或 una（不定冠）。", type: 'fill' },
    { q: "选出与中文「那名学生在图书馆。」对应的意大利语", options: ["Gli studenti sono in biblioteca.", "Lo studente è in biblioteca.", "C’è uno studente straniero in classe.", "Ho comprato un libro e una penna."], a: 1, explain: "Lo studente è in biblioteca. = 那名学生在图书馆。" },
    { q: "选出与中文「卢卡的朋友很随和。」对应的意大利语", options: ["Gli studenti sono in biblioteca.", "Lo zaino è nuovo.", "Vorrei un’arancia, per favore.", "L’amica di Luca è simpatica."], a: 3, explain: "L’amica di Luca è simpatica. = 卢卡的朋友很随和。" },
    { q: "___ ora di pranzo è arrivata.", options: ["L’", "La", "Il"], a: 0, explain: "ora 以元音开头、阴性单数，用 l’。" },
    { q: "选出意大利语「Lo zaino è nuovo.」的正确中文意思", options: ["请给我一个橙子。", "我买了一本书和一支笔。", "班里有一位外国学生。", "这个书包是新的。"], a: 3, explain: "Lo zaino è nuovo. = 这个书包是新的。" },
    { q: "Ho ___ un’arancia e un libro.（我买了一个橙子和一本书。）", a: [["comprato"]], explain: "完整句子：Ho comprato un’arancia e un libro.", type: 'fill' },
    { q: "___ amici di Marco sono simpatici.", a: [["gli"]], explain: "amico 以元音开头，阳性复数用 gli。", type: 'fill' },
    { q: "___ mare è caldo oggi.", a: [["il"]], explain: "mare 以辅音开头，阳性单数用 il。", type: 'fill' },
    { q: "选出与中文「班里有一位外国学生。」对应的意大利语", options: ["Lo studente è in biblioteca.", "C’è uno studente straniero in classe.", "L’amica di Luca è simpatica.", "Gli studenti sono in biblioteca."], a: 1, explain: "C’è uno studente straniero in classe. = 班里有一位外国学生。" }
  ]
},
{
  id: 3, level: 'A1', titleIt: 'Essere e avere', titleZh: '动词 essere 与 avere', tagline: '“是”与“有”：最基础、也最常被中文思维带偏的两个动词。',
  minutes: 20,
  objectives: ['熟记 essere 和 avere 的现在时变位', '用 essere 表达身份、国籍和来源', '用 avere 表达拥有、年龄和身体状态'],
  ruleSections: [
    {
      title: 'essere：我是、你是、他是……', it: 'Il verbo essere',
      blocks: [
        { type: 'p', html: '<span class="it">essere</span> 相当于“是”，用于身份、职业、国籍、来源、特征等。注意：说职业和国籍时，<b>名词前通常不加冠词</b>。' },
        { type: 'table', head: ['人称', '变位', '例'], rows: [['io', 'sono', 'Sono cinese.'], ['tu', 'sei', 'Sei studente?'], ['lui / lei', 'è', 'Marco è italiano.'], ['noi', 'siamo', 'Siamo a casa.'], ['voi', 'siete', 'Di dove siete?'], ['loro', 'sono', 'Sono insegnanti.']] },
        { type: 'examples', items: [ { it: 'Sono cinese, ma vivo in Italia.', zh: '我是中国人，但我住在意大利。' }, { it: 'Sei uno studente?', zh: '你是学生吗？' }, { it: 'Marco è di Milano.', zh: '马尔科是米兰人。' }, { it: 'Siamo stanchi dopo il viaggio.', zh: '旅行之后我们很累。' } ] },
        { type: 'note', html: '<b>表达存在：</b><span class="it">c’è</span> + 单数名词，<span class="it">ci sono</span> + 复数名词，意思是“有/存在”。<span class="it">In camera c’è un letto e ci sono due finestre.</span>（房间里有张床和两扇窗。）' }
      ]
    },
    {
      title: 'avere：我有、你有、他有……', it: 'Il verbo avere',
      blocks: [
        { type: 'p', html: '<span class="it">avere</span> 相当于“有”，表示拥有、亲属关系，也用于<b>年龄</b>和一些固定表达。中文说“我 20 岁”，意大利语说“我有 20 岁”。' },
        { type: 'table', head: ['人称', '变位', '例'], rows: [['io', 'ho', 'Ho una sorella.'], ['tu', 'hai', 'Hai ragione.'], ['lui / lei', 'ha', 'Ha vent’anni.'], ['noi', 'abbiamo', 'Abbiamo una casa in campagna.'], ['voi', 'avete', 'Avete tempo?'], ['loro', 'hanno', 'Hanno due cani.']] },
        { type: 'examples', items: [ { it: 'Ho vent’anni e sono studentessa.', zh: '我 20 岁，是学生。' }, { it: 'Hai fame? Ho fame, sì.', zh: '你饿了吗？是的，我饿了。' }, { it: 'Abbiamo bisogno di aiuto.', zh: '我们需要帮助。' }, { it: 'Hanno una casa in montagna.', zh: '他们在山里有座房子。' } ] },
        { type: 'note', html: '<b>固定搭配：</b><span class="it">avere fame</span>（饿）、<span class="it">avere sete</span>（渴）、<span class="it">avere sonno</span>（困）、<span class="it">avere freddo / caldo</span>（冷/热）、<span class="it">avere fretta</span>（赶时间）、<span class="it">avere ragione</span>（有道理）。这些都不用 essere。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '把 essere 的变位按“sono – sei – è – siamo – siete – sono”唱熟；avere 的 h 不发音但必须写：ho, hai, ha, hanno。说年龄、冷热、饥饿时，先想“我用 avere 还是 essere”，再开口。' },
  exercises: [
    {
      id: '3-1', type: 'fill', title: '变位填空', instruction: '用括号中动词的现在时形式填空。代词（io, tu…）只用来提示人称，不需要写进空格。',
      items: [
        { q: 'Io ___ cinese, ma vivo a Milano.', a: [['sono']], hint: 'essere, io', explain: 'essere 第一人称单数：sono。' },
        { q: 'Tu ___ studente?', a: [['sei']], hint: 'essere, tu', explain: 'essere 第二人称单数：sei。' },
        { q: 'Marco ___ italiano.', a: [['è', 'e']], hint: 'essere, lui', explain: 'essere 第三人称单数：è。' },
        { q: 'Noi ___ una casa in campagna.', a: [['abbiamo']], hint: 'avere, noi', explain: 'avere 第一人称复数：abbiamo。' },
        { q: 'Loro ___ due cani.', a: [['hanno']], hint: 'avere, loro', explain: 'avere 第三人称复数：hanno，别漏掉 h。' },
        { q: '(io) ___ vent’anni e (essere) ___ studentessa.', a: [['ho'], ['sono']], hint: '年龄用 avere；身份用 essere', explain: 'Ho vent’anni e sono studentessa. 年龄用 avere，身份用 essere。' }
      ]
    },
    {
      id: '3-2', type: 'choice', title: 'essere 还是 avere？', instruction: '选择正确的动词形式。',
      items: [
        { q: '___ fame, andiamo a mangiare qualcosa?', options: ['Ho', 'Sono', 'Ha'], a: 0, explain: 'avere fame 是固定搭配：我饿了。' },
        { q: 'Di dove ___? — Sono di Napoli.', options: ['sei', 'hai', 'ha'], a: 0, explain: '询问来源用 essere：Di dove sei?（你是哪里人？）' },
        { q: 'Loro ___ insegnanti di italiano.', options: ['sono', 'hanno', 'siete'], a: 0, explain: '身份用 essere，loro 对应 sono。' },
        { q: 'Quanti anni ___ tua sorella?', options: ['ha', 'è', 'hai'], a: 0, explain: '年龄用 avere：Quanti anni ha tua sorella?（你姐姐几岁？）' },
        { q: 'In classe ___ venti studenti.', options: ['ci sono', 'c’è', 'hanno'], a: 0, explain: '复数名词用 ci sono 表示“有”。' }
      ]
    },
    {
      id: '3-3', type: 'order', title: '连词成句', instruction: '点击单词，组成语法正确的句子。',
      items: [
        { zh: '我是中国人，但我住在意大利。', a: 'Sono cinese, ma vivo in Italia.', tokens: ['cinese,', 'ma', 'Sono', 'vivo', 'in', 'Italia.'], explain: 'Sono cinese 表国籍，名词前不加冠词。' },
        { zh: '房间里有张床和两扇窗。', a: 'In camera c’è un letto e ci sono due finestre.', tokens: ['camera', 'c’è', 'un', 'letto', 'e', 'ci', 'sono', 'due', 'finestre.', 'In'], explain: '单数用 c’è，复数用 ci sono。' }
      ]
    }
  ],
  quiz: [
    { q: "Noi ___ italiani.", options: ["siamo", "siete", "abbiamo"], a: 0, explain: "noi + essere → siamo。" },
    { q: "Quanti anni ___ tu?", options: ["hai", "sei", "ha"], a: 0, explain: "问年龄用 avere：Quanti anni hai?。" },
    { q: "Loro ___ una bella casa.", options: ["hanno", "sono", "avete"], a: 0, explain: "loro + avere → hanno。" },
    { q: "Marco ___ stanco oggi.", a: [["è","e"]], explain: "描述状态用 essere：Marco è stanco。", type: 'fill' },
    { q: "选出意大利语「Abbiamo bisogno di aiuto.」的正确中文意思", options: ["我们需要帮助。", "你饿了吗？是的，我饿了。", "我 20 岁，是学生。", "马尔科是米兰人。"], a: 0, explain: "Abbiamo bisogno di aiuto. = 我们需要帮助。" },
    { q: "___ fame, andiamo a mangiare qualcosa?", options: ["Ho", "Sono", "Ha"], a: 0, explain: "avere fame 是固定搭配：我饿了。" },
    { q: "选出与中文「我 20 岁，是学生。」对应的意大利语", options: ["Marco è di Milano.", "Siamo stanchi dopo il viaggio.", "Abbiamo bisogno di aiuto.", "Ho vent’anni e sono studentessa."], a: 3, explain: "Ho vent’anni e sono studentessa. = 我 20 岁，是学生。" },
    { q: "Marco ___ italiano.", a: [["è","e"]], explain: "essere 第三人称单数：è。", type: 'fill' },
    { q: "选出意大利语「Sei uno studente?」的正确中文意思", options: ["他们在山里有座房子。", "旅行之后我们很累。", "你是学生吗？", "我们需要帮助。"], a: 2, explain: "Sei uno studente? = 你是学生吗？" },
    { q: "选出与中文「马尔科是米兰人。」对应的意大利语", options: ["Abbiamo bisogno di aiuto.", "Marco è di Milano.", "Sono cinese, ma vivo in Italia.", "Siamo stanchi dopo il viaggio."], a: 1, explain: "Marco è di Milano. = 马尔科是米兰人。" },
    { q: "选出与中文「旅行之后我们很累。」对应的意大利语", options: ["Sei uno studente?", "Hanno una casa in montagna.", "Sono cinese, ma vivo in Italia.", "Siamo stanchi dopo il viaggio."], a: 3, explain: "Siamo stanchi dopo il viaggio. = 旅行之后我们很累。" },
    { q: "Noi ___ una casa in campagna.", a: [["abbiamo"]], explain: "avere 第一人称复数：abbiamo。", type: 'fill' },
    { q: "Di dove ___? — Sono di Napoli.", options: ["sei", "hai", "ha"], a: 0, explain: "询问来源用 essere：Di dove sei?（你是哪里人？）" },
    { q: "选出与中文「你是学生吗？」对应的意大利语", options: ["Sei uno studente?", "Ho vent’anni e sono studentessa.", "Hanno una casa in montagna.", "Sono cinese, ma vivo in Italia."], a: 0, explain: "Sei uno studente? = 你是学生吗？" },
    { q: "选出意大利语「Siamo stanchi dopo il viaggio.」的正确中文意思", options: ["旅行之后我们很累。", "你饿了吗？是的，我饿了。", "我们需要帮助。", "马尔科是米兰人。"], a: 0, explain: "Siamo stanchi dopo il viaggio. = 旅行之后我们很累。" },
    { q: "Loro ___ insegnanti di italiano.", options: ["sono", "hanno", "siete"], a: 0, explain: "身份用 essere，loro 对应 sono。" },
    { q: "Loro ___ due cani.", a: [["hanno"]], explain: "avere 第三人称复数：hanno，别漏掉 h。", type: 'fill' },
    { q: "选出意大利语「Marco è di Milano.」的正确中文意思", options: ["你饿了吗？是的，我饿了。", "我 20 岁，是学生。", "旅行之后我们很累。", "马尔科是米兰人。"], a: 3, explain: "Marco è di Milano. = 马尔科是米兰人。" },
    { q: "选出与中文「我们需要帮助。」对应的意大利语", options: ["Abbiamo bisogno di aiuto.", "Hanno una casa in montagna.", "Sono cinese, ma vivo in Italia.", "Hai fame? Ho fame, sì."], a: 0, explain: "Abbiamo bisogno di aiuto. = 我们需要帮助。" },
    { q: "(io) ___ vent’anni e (essere) ___ studentessa.", a: [["ho"],["sono"]], explain: "Ho vent’anni e sono studentessa. 年龄用 avere，身份用 essere。", type: 'fill' }
  ]
},
{
  id: 4, level: 'A1', titleIt: "L'aggettivo", titleZh: '形容词', tagline: '形容词要跟名词“同进同退”：性一致，数也一致。',
  minutes: 20,
  objectives: ['掌握第一组形容词 -o / -a / -i / -e 的变化', '掌握第二组形容词 -e / -i 的变化', '让形容词与名词保持性数一致'],
  ruleSections: [
    {
      title: '第一组形容词：-o / -a / -i / -e', it: 'Aggettivi in -o',
      blocks: [
        { type: 'p', html: '以 <span class="it">-o</span> 结尾的形容词有四种形式，像名词一样跟随所修饰词的阴阳性和单复数变化。' },
        { type: 'table', head: ['', '单数', '复数'], rows: [['阳性', 'un ragazzo <b>alto</b>', 'due ragazzi <b>alti</b>'], ['阴性', 'una ragazza <b>alta</b>', 'due ragazze <b>alte</b>']] },
        { type: 'examples', items: [ { it: 'Nuria è una ragazza argentina.', zh: '努里娅是个阿根廷女孩。' }, { it: 'Carlo e Luca sono molto simpatici.', zh: '卡洛和卢卡都很讨人喜欢。' }, { it: 'Le case sono grandi e luminose.', zh: '这些房子又大又明亮。' } ] },
        { type: 'note', html: '<b>位置：</b>形容词通常放在名词<b>后面</b>：<span class="it">un libro interessante</span>、<span class="it">una città bellissima</span>。少数常用形容词（如 <span class="it">bello, buono, grande</span>）也可前置，但初学阶段先掌握后置更稳妥。' }
      ]
    },
    {
      title: '第二组形容词：-e / -i', it: 'Aggettivi in -e',
      blocks: [
        { type: 'p', html: '以 <span class="it">-e</span> 结尾的形容词，不管修饰阳性还是阴性，单数都是 <span class="it">-e</span>，复数都变 <span class="it">-i</span>。' },
        { type: 'table', head: ['', '单数', '复数'], rows: [['阳性', 'un libro <b>interessante</b>', 'due libri <b>interessanti</b>'], ['阴性', 'una lezione <b>interessante</b>', 'due lezioni <b>interessanti</b>']] },
        { type: 'examples', items: [ { it: 'Il film è abbastanza interessante.', zh: '这部电影相当有趣。' }, { it: 'Le lezioni sono noiose?', zh: '这些课很无聊吗？' }, { it: 'Marco è un ragazzo gentile.', zh: '马尔科是个有礼貌的男孩。' } ] },
        { type: 'note', html: '常见 -e 形容词：<span class="it">grande</span>（大的）、<span class="it">piccolo</span> 属于 -o 组，<span class="it">giovane</span>（年轻的）、<span class="it">facile</span>（容易的）、<span class="it">difficile</span>（困难的）、<span class="it">dolce</span>（甜的）、<span class="it">forte</span>（强/浓的）、<span class="it">verde</span>（绿色的）。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先看名词再选形容词词尾：名词是 -a 单数，形容词就用 -a；名词是 -e 单数，形容词可能是 -e 或 -o/-a（取决于形容词本身属于哪一组）。写完后检查“四件套”：o / a / i / e 是否和名词对齐。' },
  exercises: [
    {
      id: '4-1', type: 'choice', title: '性数一致', instruction: '选择与名词性数一致的形容词。',
      items: [
        { q: 'Nuria è una ragazza ___.', options: ['argentina', 'argentino', 'argentini'], a: 0, explain: 'ragazza 是阴性单数，形容词用 -a。' },
        { q: 'I libri sono ___.', options: ['interessanti', 'interessante', 'interessanta'], a: 0, explain: 'interessante 是 -e 组，复数统一为 -i。' },
        { q: 'Le città italiane sono ___.', options: ['belle', 'belli', 'bella'], a: 0, explain: 'città 是阴性复数，bello 变为 belle。' },
        { q: 'Marco e Luca sono molto ___.', options: ['simpatici', 'simpatiche', 'simpatica'], a: 0, explain: '两个男孩是阳性复数，用 -i。' },
        { q: 'Questa è una lezione ___.', options: ['facile', 'facili', 'facila'], a: 0, explain: 'facile 是 -e 组，阴性单数仍是 facile。' }
      ]
    },
    {
      id: '4-2', type: 'fill', title: '填形容词', instruction: '用括号中形容词的正确形式填空。',
      items: [
        { q: 'Ho una sorella ___ (biondo).', a: [['bionda']], hint: 'sorella 阴性单数', explain: 'biondo → bionda。' },
        { q: 'I nostri vicini sono molto ___ (gentile).', a: [['gentili']], hint: 'vicini 阳性复数', explain: 'gentile 是 -e 组，复数 gentili。' },
        { q: 'Queste case sono ___ (grande) e luminose.', a: [['grandi']], hint: 'case 阴性复数', explain: 'grande 是 -e 组，复数 grandi，阴阳同形。' },
        { q: 'Un caffè ___ (caldo), per favore.', a: [['caldo']], hint: 'caffè 阳性单数', explain: 'caldo → caldo。' },
        { q: 'Le montagne sono ___ (alto) e coperte di neve.', a: [['alte']], hint: 'montagne 阴性复数', explain: 'alto → alte（阴性复数）。' },
        { q: 'Un’amica ___ (vero) è un tesoro.', a: [['vera']], hint: 'amica 阴性单数', explain: 'vero → vera。' }
      ]
    },
    {
      id: '4-3', type: 'match', title: '形容词配对', instruction: '把形容词原形与它在句中的正确形式配对。',
      pairs: [ { l: 'alto (ragazze)', r: 'alte' }, { l: 'simpatico (ragazzi)', r: 'simpatici' }, { l: 'facile (esame)', r: 'facile' }, { l: 'facile (esami)', r: 'facili' }, { l: 'buono (pizza)', r: 'buona' }, { l: 'verde (giardini)', r: 'verdi' } ]
    }
  ],
  quiz: [
    { q: "Le finestre sono ___.", options: ["aperte", "aperti", "aperta"], a: 0, explain: "finestre 阴性复数 → aperte。" },
    { q: "Un libro ___, per favore.", options: ["nuovo", "nuova", "nuovi"], a: 0, explain: "libro 阳性单数 → nuovo。" },
    { q: "I miei compagni sono ___.", options: ["simpatici", "simpatiche", "simpatica"], a: 0, explain: "compagni 阳性复数 → simpatici。" },
    { q: "Questa lezione è molto ___ (difficile).", a: [["difficile"]], explain: "difficile 是 -e 组形容词，阴性单数不变。", type: 'fill' },
    { q: "选出意大利语「Il film è abbastanza interessante.」的正确中文意思", options: ["努里娅是个阿根廷女孩。", "这些房子又大又明亮。", "卡洛和卢卡都很讨人喜欢。", "这部电影相当有趣。"], a: 3, explain: "Il film è abbastanza interessante. = 这部电影相当有趣。" },
    { q: "I libri sono ___.", options: ["interessanti", "interessante", "interessanta"], a: 0, explain: "interessante 是 -e 组，复数统一为 -i。" },
    { q: "Questa è una lezione ___.", options: ["facile", "facili", "facila"], a: 0, explain: "facile 是 -e 组，阴性单数仍是 facile。" },
    { q: "选出与「facile (esame)」正确配对的一项", options: ["facili", "verdi", "facile", "simpatici"], a: 2, explain: "facile (esame) → facile" },
    { q: "Ho una sorella ___ (biondo).", a: [["bionda"]], explain: "biondo → bionda。", type: 'fill' },
    { q: "选出与「alto (ragazze)」正确配对的一项", options: ["alte", "facile", "verdi", "buona"], a: 0, explain: "alto (ragazze) → alte" },
    { q: "选出与中文「努里娅是个阿根廷女孩。」对应的意大利语", options: ["Il film è abbastanza interessante.", "Carlo e Luca sono molto simpatici.", "Le case sono grandi e luminose.", "Nuria è una ragazza argentina."], a: 3, explain: "Nuria è una ragazza argentina. = 努里娅是个阿根廷女孩。" },
    { q: "选出与「simpatico (ragazzi)」正确配对的一项", options: ["buona", "verdi", "facili", "simpatici"], a: 3, explain: "simpatico (ragazzi) → simpatici" },
    { q: "选出与「verde (giardini)」正确配对的一项", options: ["facile", "facili", "verdi", "buona"], a: 2, explain: "verde (giardini) → verdi" },
    { q: "选出意大利语「Carlo e Luca sono molto simpatici.」的正确中文意思", options: ["这部电影相当有趣。", "努里娅是个阿根廷女孩。", "卡洛和卢卡都很讨人喜欢。", "这些房子又大又明亮。"], a: 2, explain: "Carlo e Luca sono molto simpatici. = 卡洛和卢卡都很讨人喜欢。" },
    { q: "Un’amica ___ (vero) è un tesoro.", a: [["vera"]], explain: "vero → vera。", type: 'fill' },
    { q: "选出与中文「这部电影相当有趣。」对应的意大利语", options: ["Il film è abbastanza interessante.", "Le case sono grandi e luminose.", "Nuria è una ragazza argentina.", "Marco è un ragazzo gentile."], a: 0, explain: "Il film è abbastanza interessante. = 这部电影相当有趣。" },
    { q: "I nostri vicini sono molto ___ (gentile).", a: [["gentili"]], explain: "gentile 是 -e 组，复数 gentili。", type: 'fill' },
    { q: "Un caffè ___ (caldo), per favore.", a: [["caldo"]], explain: "caldo → caldo。", type: 'fill' },
    { q: "选出与中文「马尔科是个有礼貌的男孩。」对应的意大利语", options: ["Le case sono grandi e luminose.", "Le lezioni sono noiose?", "Marco è un ragazzo gentile.", "Il film è abbastanza interessante."], a: 2, explain: "Marco è un ragazzo gentile. = 马尔科是个有礼貌的男孩。" },
    { q: "Queste case sono ___ (grande) e luminose.", a: [["grandi"]], explain: "grande 是 -e 组，复数 grandi，阴阳同形。", type: 'fill' }
  ]
},
{
  id: 5, level: 'A1', titleIt: 'Presente dei verbi regolari', titleZh: '规则动词现在时', tagline: '-are、-ere、-ire 三组变位，外加 -isc 型动词。',
  minutes: 24,
  objectives: ['掌握三组规则动词的现在时词尾', '区分 dormire 型与 finire 型（-isc）', '用现在时描述日常习惯和即将发生的动作'],
  ruleSections: [
    {
      title: '三组变位一目了然', it: 'Verbi in -are, -ere, -ire',
      blocks: [
        { type: 'p', html: '规则动词按不定式词尾分为三组：<span class="it">-are</span>（parlare）、<span class="it">-ere</span>（prendere）、<span class="it">-ire</span>（dormire / finire）。去掉词尾，加上对应人称的词尾即可。' },
        { type: 'table', head: ['人称', 'parlare', 'prendere', 'dormire', 'finire'], rows: [['io', 'parlo', 'prendo', 'dormo', 'finisco'], ['tu', 'parli', 'prendi', 'dormi', 'finisci'], ['lui/lei', 'parla', 'prende', 'dorme', 'finisce'], ['noi', 'parliamo', 'prendiamo', 'dormiamo', 'finiamo'], ['voi', 'parlate', 'prendete', 'dormite', 'finite'], ['loro', 'parlano', 'prendono', 'dormono', 'finiscono']] },
        { type: 'examples', items: [ { it: 'Ogni mattina prendo un caffè al bar.', zh: '每天早上我在酒吧喝一杯咖啡。' }, { it: 'Gli studenti parlano italiano in classe.', zh: '学生们在课堂上说意大利语。' }, { it: 'Dormiamo otto ore ogni notte.', zh: '我们每晚睡八个小时。' } ] }
      ]
    },
    {
      title: '-ire 的两种类型：dormire 与 finire', it: 'Verbi in -ire con -isc',
      blocks: [
        { type: 'p', html: '大部分 <span class="it">-ire</span> 动词按 <span class="it">dormire</span> 变位：<span class="it">dormo, dormi, dorme, dormiamo, dormite, dormono</span>。但有一类常用动词（如 <span class="it">finire, capire, preferire, pulire, spedire</span>）在单数和第三人称复数加 <span class="it">-isc-</span>：<span class="it">finisco, finisci, finisce, finiamo, finite, finiscono</span>。' },
        { type: 'table', head: ['人称', 'capire（-isc 型）', 'partire（普通 -ire 型）'], rows: [['io', 'capisco', 'parto'], ['tu', 'capisci', 'parti'], ['lui/lei', 'capisce', 'parte'], ['noi', 'capiamo', 'partiamo'], ['voi', 'capite', 'partite'], ['loro', 'capiscono', 'partono']] },
        { type: 'examples', items: [ { it: 'Non capisco questa frase.', zh: '我不明白这个句子。' }, { it: 'Preferisco il tè al caffè.', zh: '比起咖啡我更喜欢茶。' }, { it: 'Partiamo per Roma domani mattina.', zh: '我们明天早上出发去罗马。' } ] },
        { type: 'note', html: '<b>现在时的三种用法：</b>① 正在发生/习惯性动作：<span class="it">Ogni giorno studio italiano.</span> ② 普遍事实：<span class="it">In Italia si mangia pasta.</span> ③ 近期将来（尤其搭配时间词）：<span class="it">Domani parto per Milano.</span>' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先背 parlare 的词尾：-o, -i, -a, -iamo, -ate, -ano；-ere 把 a 换成 e；-ire 把 a 换成 i（noi 都是 -iamo）。遇到 finire 类动词，记住“单数加 -isc-，noi/voi 不加”。' },
  exercises: [
    {
      id: '5-1', type: 'fill', title: '动词变位', instruction: '用括号中动词的现在时形式填空。',
      items: [
        { q: 'Ogni mattina (io) ___ un caffè al bar. (prendere)', a: [['prendo']], hint: '-ere 第一人称', explain: 'prendere → prendo。' },
        { q: 'Gli studenti ___ italiano in classe. (parlare)', a: [['parlano']], hint: '-are 第三人称复数', explain: 'parlare → parlano。' },
        { q: 'Noi ___ otto ore ogni notte. (dormire)', a: [['dormiamo']], hint: 'noi 词尾 -iamo', explain: 'dormire → dormiamo。' },
        { q: 'Non (io) ___ questa frase. (capire)', a: [['capisco']], hint: 'capire 是 -isc 型', explain: 'capire → capisco。' },
        { q: 'Loro ___ per Roma domani mattina. (partire)', a: [['partono']], hint: 'partire 是普通 -ire 型', explain: 'partire → partono，不加 -isc-。' },
        { q: 'Tu ___ il tè al caffè? (preferire)', a: [['preferisci']], hint: 'preferire 是 -isc 型', explain: 'preferire → preferisci。' }
      ]
    },
    {
      id: '5-2', type: 'choice', title: '选对变位', instruction: '选择正确的动词形式。',
      items: [
        { q: 'Io ___ italiano ogni giorno.', options: ['studio', 'studi', 'studia'], a: 0, explain: 'studiare → studio（io）。' },
        { q: 'Voi ___ il giornale la mattina?', options: ['leggete', 'legge', 'leggono'], a: 0, explain: 'leggere → leggete（voi）。' },
        { q: 'Marco ___ sempre la porta.', options: ['chiude', 'chiudi', 'chiudono'], a: 0, explain: 'chiudere → chiude（lui/lei）。' },
        { q: 'Noi ___ la lezione alle nove.', options: ['cominciamo', 'cominciate', 'comincia'], a: 0, explain: 'cominciare → cominciamo（noi）。' },
        { q: 'I bambini non ___ di stare zitti.', options: ['finiscono', 'finisce', 'finite'], a: 0, explain: 'finire 是 -isc 型，loro → finiscono。' }
      ]
    },
    {
      id: '5-3', type: 'order', title: '组句练习', instruction: '点击单词，组成完整的句子。',
      items: [
        { zh: '我们每天早上在酒吧喝一杯咖啡。', a: 'Ogni mattina prendiamo un caffè al bar.', tokens: ['mattina', 'prendiamo', 'un', 'caffè', 'al', 'bar.', 'Ogni'], explain: 'prendere → prendiamo；al bar = a + il bar。' },
        { zh: '我明天早上出发去罗马。', a: 'Domani mattina parto per Roma.', tokens: ['mattina', 'parto', 'per', 'Roma.', 'Domani'], explain: 'partire → parto；现在时可表示近期将来。' }
      ]
    }
  ],
  quiz: [
    { q: "Loro ___ il tè ogni pomeriggio.", options: ["prendono", "prende", "prendete"], a: 0, explain: "prendere → prendono（loro）。" },
    { q: "Io non ___ il numero di telefono.", options: ["capisco", "capisci", "capiscono"], a: 0, explain: "capire → capisco（io）。" },
    { q: "Voi ___ a casa alle sette.", options: ["tornate", "torna", "torniamo"], a: 0, explain: "tornare → tornate（voi）。" },
    { q: "Noi ___ il libro stasera. (finire)", a: [["finiamo"]], explain: "finire 的 noi 形式是 finiamo，不加 -isc-。", type: 'fill' },
    { q: "___ mattina prendiamo un caffè al bar.（我们每天早上在酒吧喝一杯咖啡。）", a: [["Ogni"]], explain: "完整句子：Ogni mattina prendiamo un caffè al bar.", type: 'fill' },
    { q: "选出意大利语「Ogni mattina prendo un caffè al bar.」的正确中文意思", options: ["我们每晚睡八个小时。", "每天早上我在酒吧喝一杯咖啡。", "学生们在课堂上说意大利语。", "我不明白这个句子。"], a: 1, explain: "Ogni mattina prendo un caffè al bar. = 每天早上我在酒吧喝一杯咖啡。" },
    { q: "Marco ___ sempre la porta.", options: ["chiude", "chiudi", "chiudono"], a: 0, explain: "chiudere → chiude（lui/lei）。" },
    { q: "选出与中文「我们每晚睡八个小时。」对应的意大利语", options: ["Preferisco il tè al caffè.", "Dormiamo otto ore ogni notte.", "Ogni mattina prendo un caffè al bar.", "Gli studenti parlano italiano in classe."], a: 1, explain: "Dormiamo otto ore ogni notte. = 我们每晚睡八个小时。" },
    { q: "选出意大利语「Gli studenti parlano italiano in classe.」的正确中文意思", options: ["每天早上我在酒吧喝一杯咖啡。", "我们每晚睡八个小时。", "学生们在课堂上说意大利语。", "我们明天早上出发去罗马。"], a: 2, explain: "Gli studenti parlano italiano in classe. = 学生们在课堂上说意大利语。" },
    { q: "选出与中文「学生们在课堂上说意大利语。」对应的意大利语", options: ["Non capisco questa frase.", "Preferisco il tè al caffè.", "Ogni mattina prendo un caffè al bar.", "Gli studenti parlano italiano in classe."], a: 3, explain: "Gli studenti parlano italiano in classe. = 学生们在课堂上说意大利语。" },
    { q: "选出与中文「比起咖啡我更喜欢茶。」对应的意大利语", options: ["Gli studenti parlano italiano in classe.", "Preferisco il tè al caffè.", "Dormiamo otto ore ogni notte.", "Partiamo per Roma domani mattina."], a: 1, explain: "Preferisco il tè al caffè. = 比起咖啡我更喜欢茶。" },
    { q: "Loro ___ per Roma domani mattina. (partire)", a: [["partono"]], explain: "partire → partono，不加 -isc-。", type: 'fill' },
    { q: "选出与中文「我不明白这个句子。」对应的意大利语", options: ["Ogni mattina prendo un caffè al bar.", "Gli studenti parlano italiano in classe.", "Dormiamo otto ore ogni notte.", "Non capisco questa frase."], a: 3, explain: "Non capisco questa frase. = 我不明白这个句子。" },
    { q: "Ogni mattina (io) ___ un caffè al bar. (prendere)", a: [["prendo"]], explain: "prendere → prendo。", type: 'fill' },
    { q: "选出意大利语「Partiamo per Roma domani mattina.」的正确中文意思", options: ["比起咖啡我更喜欢茶。", "我们明天早上出发去罗马。", "每天早上我在酒吧喝一杯咖啡。", "我们每晚睡八个小时。"], a: 1, explain: "Partiamo per Roma domani mattina. = 我们明天早上出发去罗马。" },
    { q: "Non (io) ___ questa frase. (capire)", a: [["capisco"]], explain: "capire → capisco。", type: 'fill' },
    { q: "Io ___ italiano ogni giorno.", options: ["studio", "studi", "studia"], a: 0, explain: "studiare → studio（io）。" },
    { q: "选出意大利语「Dormiamo otto ore ogni notte.」的正确中文意思", options: ["我不明白这个句子。", "学生们在课堂上说意大利语。", "我们每晚睡八个小时。", "每天早上我在酒吧喝一杯咖啡。"], a: 2, explain: "Dormiamo otto ore ogni notte. = 我们每晚睡八个小时。" },
    { q: "Tu ___ il tè al caffè? (preferire)", a: [["preferisci"]], explain: "preferire → preferisci。", type: 'fill' },
    { q: "Noi ___ la lezione alle nove.", options: ["cominciamo", "cominciate", "comincia"], a: 0, explain: "cominciare → cominciamo（noi）。" }
  ]
}
]);
