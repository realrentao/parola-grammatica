/* Unità 1–5 · Livello A1 — Fondamenta */
const PERSON_ANDREA="data:image/png;base64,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";
const PERSON_SIMONE="data:image/png;base64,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";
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
        { q: 'problema →', options: ['probleme', 'problema', 'problemii', 'problemi'], a: 3, explain: '-ma（希腊语阳性）→ -mi：problemi。', note: '<div class="bridge-title">终点湖名四选一：</div><div class="bridge-lakes"><span class="lake-chip">Lago di Como</span><span class="lake-chip">Lago Maggiore</span><span class="lake-chip">Lago Trasimeno</span><span class="lake-chip">Lago di Garda</span></div>' }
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
    { q: "单数 <span class=\"it\">cappuccino</span> → 复数 ___", a: [["cappuccini"]], explain: "cappuccino 以 -o 结尾，复数 -i：cappuccini。", type: 'fill' },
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
    },
    {
      id: '2-4', type: 'fill', title: '礼物清单 · 填冠词', instruction: '给每件礼物填上合适的定冠词，注意阴阳性、单复数和开头字母。',
      items: [
        { q: '___ lavatrice nuova', a: [['la']], hint: '阴性单数', explain: 'la lavatrice nuova（新洗衣机）。' },
        { q: '___ occhiali da sole', a: [['gli']], hint: '阳性复数、元音开头', explain: 'gli occhiali da sole（太阳镜）：occhiali 阳性复数，用 gli。' },
        { q: '___ scarpe di Ferragamo', a: [['le']], hint: '阴性复数', explain: 'le scarpe di Ferragamo（Ferragamo 鞋）。' },
        { q: '___ vestito di Armani', a: [['il']], hint: '阳性单数', explain: 'il vestito di Armani（Armani 西装）。' },
        { q: '___ zaino Invicta', a: [['lo']], hint: 'z 开头', explain: 'lo zaino Invicta：z 开头的阳性单数用 lo。' },
        { q: '___ casco', a: [['il']], hint: '阳性单数', explain: 'il casco（头盔）。' },
        { q: '___ moto', a: [['la']], hint: '阴性', explain: 'la moto（摩托车）：moto 是阴性名词。' },
        { q: '___ appartamento in centro', a: [['l’', "l'"]], hint: '元音开头阳性', explain: 'l’appartamento in centro（市中心的公寓）。' },
        { q: '___ bicicletta nuova', a: [['la']], hint: '阴性', explain: 'la bicicletta nuova（新自行车）。' },
        { q: '___ stivali di Dolce e Gabbana', a: [['gli']], hint: 'st- 开头阳性复数', explain: 'gli stivali di Dolce e Gabbana：stivali 以 st 开头，阳性复数用 gli。' },
        { q: '___ orologio', a: [['l’', "l'"]], hint: '元音开头阳性', explain: 'l’orologio（手表）。' },
        { q: '___ borsa di Gucci', a: [['la']], hint: '阴性', explain: 'la borsa di Gucci（Gucci 手袋）。' },
        { q: '___ computer portatile', a: [['il']], hint: '阳性', explain: 'il computer portatile（笔记本电脑）。' },
        { q: '___ automobile elettrica', a: [['l’', "l'"]], hint: '元音开头阴性', explain: 'l’automobile elettrica（电动汽车）。' },
        { q: '___ biglietti per La Scala', a: [['i']], hint: '阳性复数', explain: 'i biglietti per La Scala（斯卡拉歌剧院的门票）。' }
      ]
    },
    {
      id: '2-5', type: 'choice', title: '看图选冠词', instruction: '为每句话选出正确的定冠词。',
      items: [
        { q: '___ mattina beve il caffellatte.', options: ['La', 'Le'], a: 0, explain: 'mattina 阴性单数，用 la。' },
        { q: 'Legge ___ giornale.', options: ['il', 'le'], a: 0, explain: 'giornale 阳性单数，用 il。' },
        { q: 'Mangia ___ biscotti.', options: ['i', 'gli'], a: 0, explain: 'biscotti 一般阳性复数，用 i。' },
        { q: 'Prende ___ valigetta.', options: ['la', 'il'], a: 0, explain: 'valigetta 阴性单数，用 la。' },
        { q: 'Bacia ___ moglie.', options: ['la', 'le'], a: 0, explain: 'moglie 阴性单数，用 la。' },
        { q: 'Saluta ___ famiglia.', options: ['la', 'lo'], a: 0, explain: 'famiglia 阴性单数，用 la。' },
        { q: 'Compra ___ biglietto.', options: ['il', 'lo'], a: 0, explain: 'biglietto 一般阳性单数，用 il。' },
        { q: 'Prende ___ autobus.', options: ['l’', 'la'], a: 0, explain: 'autobus 元音开头、阳性单数，用 l’（l’autobus）。' }
      ]
    },
    {
      id: '2-6', type: 'fill', title: 'Vacanze romane', instruction: '给这篇短文填上合适的定冠词，注意上下文里的阴阳性、单复数。',
      items: [
        { q: 'Tutti ___ stranieri conoscono Roma, ___ capitale d’Italia.', a: [['gli'], ['la']], hint: 'stranieri / capitale', explain: 'gli stranieri（外国人们，st 开头阳性复数）；la capitale d’Italia（意大利首都）。' },
        { q: '___ turisti di solito visitano ___ monumenti famosi.', a: [['i'], ['i']], hint: '复数', explain: 'i turisti（游客们）；i monumenti（古迹）。' },
        { q: 'come ___ Colosseo, ___ Colonna Traiana e ___ Basilica di San Pietro.', a: [['il'], ['la'], ['la']], hint: '专有名词', explain: 'il Colosseo（斗兽场）；la Colonna Traiana（图拉真柱）；la Basilica di San Pietro（圣彼得大教堂）。' },
        { q: 'vanno a vedere ___ piazze più belle, come Piazza di Spagna.', a: [['le']], hint: '阴性复数', explain: 'le piazze（广场）。' },
        { q: 'con ___ scalinata di Trinità dei Monti.', a: [['la']], hint: '阴性单数', explain: 'la scalinata（阶梯）。' },
        { q: 'con ___ fontana del Bernini.', a: [['la']], hint: '阴性单数', explain: 'la fontana（喷泉）。' },
        { q: '___ notte romana è vivace e divertente.', a: [['la']], hint: '阴性单数', explain: 'la notte romana（罗马的夜晚）。' },
        { q: '___ ristoranti sono ottimi, ___ osterie sono piene.', a: [['i'], ['le']], hint: '看名词结尾', explain: 'i ristoranti（餐馆，阳性复数）；le osterie（小酒馆，阴性复数）。' },
        { q: '___ bar sono aperti fino a tardi.', a: [['i']], hint: '阳性复数', explain: 'i bar（酒吧）。' },
        { q: 'Dopo ___ cena ___ romani vanno a ballare.', a: [['la'], ['i']], hint: 'cena / romani', explain: 'la cena（晚餐）；i romani（罗马人）。' },
        { q: '___ discoteche del centro sono molto frequentate.', a: [['le']], hint: '阴性复数', explain: 'le discoteche（迪斯科舞厅）。' },
        { q: 'per chi rimane fuori tutta ___ notte.', a: [['la']], hint: '阴性单数', explain: 'tutta la notte（整夜）。' },
        { q: 'è normale fare ___ colazione al bar.', a: [['la']], hint: '阴性单数', explain: 'fare la colazione（吃早餐）。' },
        { q: 'con ___ amici prima di andare a casa.', a: [['gli']], hint: '元音开头阳性复数', explain: 'gli amici（朋友们）：amico 元音开头，阳性复数用 gli。' }
      ]
    },
    {
      id: '2-7', type: 'fill', title: '一项著名的运动', instruction: '只填阳性定冠词（il / lo / i / gli）。全部填对后，最后一行会拼出这项运动的答案。',
      items: [
        { q: 'È per ___ italiani ___ sport preferito.', a: [['gli'], ['lo']], hint: 'italiani / sport', explain: 'gli italiani（意大利人，阳性复数 st 开头）；lo sport（运动，sp 开头阳性单数用 lo）。' },
        { q: '___ bambini giocano sempre con ___ genitori.', a: [['i'], ['i']], hint: '一般阳性复数', explain: 'i bambini（孩子们）；i genitori（父母）。' },
        { q: '___ studenti giocano dopo la scuola con ___ amici.', a: [['gli'], ['gli']], hint: 'st 开头 / 元音开头', explain: 'gli studenti（学生们）；gli amici（朋友们，元音开头阳性复数）。' },
        { q: '___ appassionati di questo sport vanno a vedere una partita e ___ stadi sono sempre pieni.', a: [['gli'], ['gli']], hint: '复数', explain: 'gli appassionati（爱好者们）；gli stadi（体育场，st 开头阳性复数）。' },
        { q: '___ spettatori guardano ___ 22 uomini che rincorrono ___ pallone.', a: [['gli'], ['i'], ['il']], hint: 'sp 开头 / 数字 / 单数', explain: 'gli spettatori（观众们）；i 22 uomini（22 名男子）；il pallone（球）。' },
        { q: 'Alla fine ___ tifosi vanno al bar per commentare la partita.', a: [['i']], hint: '阳性复数', explain: 'i tifosi（球迷们）。' },
        { q: 'Conosci questo sport? Come si chiama? Il ___', a: [['calcio']], hint: '意大利人最热爱、22 人分两队踢的运动', explain: 'il calcio（足球）：意大利的国粹运动。' }
      ]
    },
    {
      id: '2-8', type: 'fill', title: '意大利人的饮食习惯 · 判断', instruction: '先填入正确的定冠词，再结合常识判断这句话是否符合意大利人的饮食习惯（解析里有说明）。',
      items: [
        { q: 'A colazione molti mangiano ___ cornetto.', a: [['il']], hint: '阳性单数', explain: 'il cornetto（羊角面包）：意大利人早餐常吃，符合习惯。' },
        { q: 'Dopo pranzo molti bevono ___ cappuccino.', a: [['il']], hint: '阳性单数', explain: 'il cappuccino（卡布奇诺）：其实只在早上喝，饭后通常喝 espresso，不符合习惯。' },
        { q: 'Prima di pranzo tutti bevono ___ amaro.', a: [['l’', "l'"]], hint: '元音开头阳性', explain: 'l’amaro（苦酒）是餐后饮用的，不是餐前，不符合习惯。' },
        { q: 'A Natale e Capodanno è normale bere ___ spumante.', a: [['lo']], hint: 'sp 开头阳性', explain: 'lo spumante（起泡酒）：节日庆祝常见，符合习惯。' },
        { q: 'Per primo è normale mangiare ___ insalata.', a: [['l’', "l'"]], hint: '元音开头阴性', explain: 'l’insalata（沙拉）：常作为前菜，符合习惯。' },
        { q: 'A colazione molti mangiano ___ zuppa di pesce.', a: [['la']], hint: '阴性单数', explain: 'la zuppa di pesce（鱼汤）：不是早餐食物，不符合习惯。' },
        { q: 'Alle 17 molti bambini fanno ___ merenda.', a: [['la']], hint: '阴性单数', explain: 'la merenda（下午点心）：符合习惯。' },
        { q: 'È normale bere ___ latte a pranzo.', a: [['il']], hint: '阳性单数', explain: 'il latte（牛奶）：午餐一般不喝牛奶，不符合习惯。' },
        { q: 'Normalmente gli italiani bevono ___ birra con la pizza.', a: [['la']], hint: '阴性单数', explain: 'la birra（啤酒）：披萨配啤酒很常见，符合习惯。' },
        { q: 'Per aperitivo molti bevono ___ prosecco.', a: [['il']], hint: '阳性单数', explain: 'il prosecco（普罗塞克起泡酒）：开胃酒常见，符合习惯。' },
        { q: 'Molti italiani mangiano ___ spaghetti.', a: [['gli']], hint: 'sp 开头阳性复数', explain: 'gli spaghetti（意大利面）：符合习惯。' },
        { q: 'Con il pesce gli italiani bevono ___ vino rosso.', a: [['il']], hint: '阳性单数', explain: 'il vino rosso（红酒）：吃鱼一般配白酒，不符合习惯。' }
      ]
    },
    {
      id: '2-9', type: 'choice', title: '找出用错的冠词', instruction: '短文里有几处冠词用错了。逐句选出正文中被用错的那个冠词。',
      items: [
        { q: '…prendono <b>la</b> auto e lasciano le città.', options: ['la', 'le', 'l’'], a: 0, explain: 'auto 以元音开头，应为 l’auto，正文写成 la auto，所以错在 la。' },
        { q: '…ci sono le isole, <b>la</b> spiaggia dell’Adriatico o del Tirreno…', options: ['la', 'le', 'i'], a: 0, explain: '这里指多条海岸沙滩，应为 le spiagge，正文 la 用错。' },
        { q: 'Molti italiani amano <b>gli</b> laghi come il Lago di Garda…', options: ['gli', 'i', 'le'], a: 0, explain: 'laghi 是一般阳性复数，应为 i laghi，正文 gli 用错。' }
      ]
    },
    {
      id: '2-10', type: 'choice', title: '看图填不定冠词', instruction: '给每张图里的名词选出正确的不定冠词 un / uno / una / un’。',
      items: [
        { q: '___ giornale（报纸）', options: ['un', 'uno', 'una', 'un’'], a: 0, explain: 'giornale 阳性、辅音开头，用 un。' },
        { q: '___ sedia（椅子）', options: ['un', 'uno', 'una', 'un’'], a: 2, explain: 'sedia 阴性、辅音开头，用 una。' },
        { q: '___ spazzolino（牙刷）', options: ['un', 'uno', 'una', 'un’'], a: 1, explain: 'spazzolino 以 sp 开头，阳性用 uno。' },
        { q: '___ ombrello（雨伞）', options: ['un', 'uno', 'una', 'un’'], a: 0, explain: 'ombrello 阳性、元音开头，用 un。' },
        { q: '___ oliva（橄榄）', options: ['un', 'uno', 'una', 'un’'], a: 3, explain: 'oliva 阴性、元音开头，用 un’。' },
        { q: '___ zaino（背包）', options: ['un', 'uno', 'una', 'un’'], a: 1, explain: 'zaino 以 z 开头，阳性用 uno。' },
        { q: '___ bicicletta（自行车）', options: ['un', 'uno', 'una', 'un’'], a: 2, explain: 'bicicletta 阴性、辅音开头，用 una。' },
        { q: '___ automobile（汽车）', options: ['un', 'uno', 'una', 'un’'], a: 3, explain: 'automobile 阴性、元音开头，用 un’。' }
      ]
    },
    {
      id: '2-11', type: 'fill', title: '名词按冠词归类', instruction: '把下列名词按正确冠词归类，在空格里填 un / uno / una / un’。',
      items: [
        { q: '___ ristorante indiano', a: [['un']], hint: '阳性、辅音开头', explain: 'un ristorante indiano。' },
        { q: '___ servizio taxi', a: [['un']], hint: '阳性', explain: 'un servizio taxi。' },
        { q: '___ zoo', a: [['uno']], hint: 'z 开头', explain: 'uno zoo：z 开头的阳性名词用 uno。' },
        { q: '___ spiaggia', a: [['una']], hint: '阴性', explain: 'una spiaggia。' },
        { q: '___ cinema', a: [['un']], hint: '阳性', explain: 'un cinema。' },
        { q: '___ hotel', a: [['un']], hint: '阳性、h 不发音', explain: 'un hotel。' },
        { q: '___ stadio', a: [['uno']], hint: 'st 开头', explain: 'uno stadio：st 开头的阳性名词用 uno。' },
        { q: '___ pizzeria', a: [['una']], hint: '阴性', explain: 'una pizzeria。' },
        { q: '___ università', a: [['un’', "un'"]], hint: '阴性、元音开头', explain: 'un’università。' },
        { q: '___ scuola', a: [['una']], hint: '阴性', explain: 'una scuola。' },
        { q: '___ parco', a: [['un']], hint: '阳性', explain: 'un parco。' },
        { q: '___ supermercato', a: [['un']], hint: '阳性', explain: 'un supermercato。' },
        { q: '___ banca', a: [['una']], hint: '阴性', explain: 'una banca。' },
        { q: '___ ospedale', a: [['un']], hint: '阳性、元音开头', explain: 'un ospedale：元音开头的阳性用 un。' },
        { q: '___ autostrada', a: [['un’', "un'"]], hint: '阴性、元音开头', explain: 'un’autostrada。' },
        { q: '___ discoteca', a: [['una']], hint: '阴性', explain: 'una discoteca。' },
        { q: '___ ufficio postale', a: [['un']], hint: '阳性', explain: 'un ufficio postale。' },
        { q: '___ stazione', a: [['una']], hint: '阴性', explain: 'una stazione。' },
        { q: '___ teatro', a: [['un']], hint: '阳性', explain: 'un teatro。' }
      ]
    },
    {
      id: '2-12', type: 'fill', title: '读短文猜人物', instruction: '先给短文选出正确的不定冠词，全部填对后，最后三行会给出这三位名人的名字（答案不提前显示）。',
      items: [
        { q: 'a. È ___ donna italiana, ___ imprenditrice, ___ stilista e ___ influencer molto famosa.', a: [['una'], ['un’', "un'"], ['una'], ['un’', "un'"]], hint: '注意 donna 是辅音开头', explain: 'una donna（辅音开头）、un’imprenditrice、una stilista、un’influencer。这位是时尚界的女企业家。' },
        { q: 'a. 这位女企业家是谁？___', a: [['chiara', 'chiara ferragni']], hint: '名字里有“基娅拉”，姓氏是 Ferragni', explain: 'Chiara Ferragni（基娅拉·费拉尼），意大利知名时尚博主与企业家。' },
        { q: 'b. È ___ attore comico italiano e anche ___ regista.', a: [['un'], ['un']], hint: '阳性', explain: 'un attore、un regista。这位是意大利著名喜剧演员兼导演。' },
        { q: 'b. 这位喜剧演员是谁？___', a: [['roberto', 'roberto benigni']], hint: '名字里有“罗伯托”，主演过《美丽人生》', explain: 'Roberto Benigni（罗伯托·贝尼尼），《美丽人生》的导演与主演。' },
        { q: 'c. È ___ italiano, ___ inventore, ___ pittore, ___ scienziato e ___ grande scrittore.', a: [['un'], ['un'], ['un'], ['un'], ['un']], hint: '阳性', explain: 'un italiano、un inventore、un pittore、un scienziato、un grande scrittore（grande 辅音开头，用 un）。' },
        { q: 'c. 这位艺术大师是谁？___', a: [['leonardo', 'leonardo da vinci']], hint: '画过《蒙娜丽莎》', explain: 'Leonardo da Vinci（列奥纳多·达·芬奇），文艺复兴全才。' }
      ]
    },
    {
      id: '2-13', type: 'fill', title: '填冠词 · 判断真伪', instruction: '填入正确的不定冠词，并结合常识判断这句话是否成立（解析里有说明）。',
      items: [
        { q: 'Il cane è ___ animale.', a: [['un']], hint: '阳性', explain: 'un animale：狗是动物，成立。' },
        { q: 'Il barista è ___ uomo che lavora in ___ bar.', a: [['un'], ['un']], hint: '阳性', explain: 'un uomo、un bar：咖啡师是在酒吧/咖啡馆工作的人，成立。' },
        { q: 'La commessa è ___ donna che lavora in casa.', a: [['una']], hint: '阴性', explain: 'una donna：但 commessa 是店员，在店里工作，不在家里，不成立。' },
        { q: 'Il tiramisù è ___ dolce.', a: [['un']], hint: '阳性', explain: 'un dolce：提拉米苏是甜点，成立。' },
        { q: 'Il pesce è ___ persona che parla molto.', a: [['una']], hint: '阴性', explain: 'una persona：鱼当然不是人，不成立。' },
        { q: 'Gli Uffizi sono ___ museo di Livorno.', a: [['un']], hint: '阳性', explain: 'un museo：乌菲齐美术馆在佛罗伦萨，不在里窝那，不成立。' },
        { q: 'La Torre pendente è ___ monumento di Pisa.', a: [['un']], hint: '阳性', explain: 'un monumento：比萨斜塔是比萨的地标，成立。' },
        { q: 'La pizza è ___ piatto tipico di Torino.', a: [['un']], hint: '阳性', explain: 'un piatto：披萨是那不勒斯的特色，不是都灵，不成立。' },
        { q: 'Sofia Loren è ___ attrice italiana.', a: [['un’', "un'"]], hint: '元音开头阴性', explain: 'un’attrice：索菲亚·罗兰是意大利女演员，成立。' },
        { q: 'Il portiere di notte lavora in ___ albergo.', a: [['un']], hint: '阳性、元音开头', explain: 'un albergo：夜间门房在酒店工作，成立。' },
        { q: 'Il “corretto” è ___ esercizio di grammatica.', a: [['un']], hint: '阳性', explain: 'un esercizio：corretto 其实是一杯加咖啡的格拉帕酒，不是语法练习，不成立。' },
        { q: 'Il limoncello è ___ liquore.', a: [['un']], hint: '阳性', explain: 'un liquore：柠檬利口酒是酒，成立。' }
      ]
    },
    {
      id: '2-14', type: 'fill', title: '行李箱里的物品', instruction: '给每件物品填上正确的不定冠词，再想想它最可能属于谁：游客 turista、球迷 tifoso 还是经理 manager。',
      items: [
        { q: '___ costume（泳衣）', a: [['un']], hint: '阳性', explain: 'un costume：游客的度假装备。' },
        { q: '___ striscione con scritto FORZA ROMA（写有“FORZA ROMA”的横幅）', a: [['uno']], hint: 'str 开头', explain: 'uno striscione：球迷的助威横幅。' },
        { q: '___ computer portatile（笔记本电脑）', a: [['un']], hint: '阳性', explain: 'un computer portatile：经理的办公用品。' },
        { q: '___ agenda（日程本）', a: [['un’', "un'"]], hint: '元音开头阴性', explain: 'un’agenda：经理的日程本。' },
        { q: '___ biglietto da visita（名片）', a: [['un']], hint: '阳性', explain: 'un biglietto da visita：经理的名片。' },
        { q: '___ biglietto per lo stadio（球赛门票）', a: [['un']], hint: '阳性', explain: 'un biglietto per lo stadio：球迷的球票。' },
        { q: '___ camicia hawaiana（夏威夷衬衫）', a: [['una']], hint: '阴性', explain: 'una camicia hawaiana：游客的度假衬衫。' },
        { q: '___ cartella di documenti（文件夹）', a: [['una']], hint: '阴性', explain: 'una cartella di documenti：经理的文件。' },
        { q: '___ cravatta（领带）', a: [['una']], hint: '阴性', explain: 'una cravatta：经理的领带。' },
        { q: '___ giornale sportivo（体育报纸）', a: [['un']], hint: '阳性', explain: 'un giornale sportivo：球迷爱读的体育报。' },
        { q: '___ maglietta della squadra（球队球衣）', a: [['una']], hint: '阴性', explain: 'una maglietta della squadra：球迷的球衣。' },
        { q: '___ maschera subacquea（潜水面罩）', a: [['una']], hint: '阴性', explain: 'una maschera subacquea：游客的浮潜装备。' },
        { q: '___ paio di pantaloncini sportivi（一条运动短裤）', a: [['un']], hint: 'paio 阳性', explain: 'un paio di pantaloncini sportivi：球迷的运动短裤。' },
        { q: '___ passaporto（护照）', a: [['un']], hint: '阳性', explain: 'un passaporto：游客的护照。' },
        { q: '___ penna（钢笔）', a: [['una']], hint: '阴性', explain: 'una penna：经理的笔。' },
        { q: '___ scarpa della squadra（球队球鞋）', a: [['una']], hint: '阴性', explain: 'una scarpa della squadra：球迷的球鞋。' },
        { q: '___ telo da spiaggia（沙滩巾）', a: [['un']], hint: '阳性', explain: 'un telo da spiaggia：游客的沙滩巾。' },
        { q: '___ tubetto di crema solare（一支防晒霜）', a: [['un']], hint: 'tubetto 阳性', explain: 'un tubetto di crema solare：游客的防晒霜。' }
      ]
    },
    {
      id: '2-15', type: 'fill', title: '填不定冠词 · 12 句', instruction: '为每句话填入正确的不定冠词 un / uno / una / un’。',
      items: [
        { q: 'Massimo è ___ insegnante paziente.', a: [['un']], hint: '阳性', explain: 'un insegnante（insegnante 是阳性名词）。' },
        { q: 'Questa è ___ estate caldissima.', a: [['un’', "un'"]], hint: '元音开头阴性', explain: 'un’estate。' },
        { q: 'Ho ___ zio molto simpatico.', a: [['uno']], hint: 'z 开头', explain: 'uno zio。' },
        { q: 'Grazia è ___ insegnante paziente.', a: [['un’', "un'"]], hint: '注意人名是女性', explain: 'un’insegnante（这里指女性教师，用 un’）。' },
        { q: 'A colazione mangio ___ yogurt.', a: [['uno']], hint: 'y 开头', explain: 'uno yogurt：以 y 开头的阳性名词用 uno。' },
        { q: 'Paul è ___ inglese, di Londra.', a: [['un']], hint: '阳性', explain: 'un inglese。' },
        { q: 'In centro c’è ___ cinema.', a: [['un']], hint: '阳性', explain: 'un cinema。' },
        { q: 'Vivo in ___ appartamento grande.', a: [['un']], hint: '阳性', explain: 'un appartamento grande（grande 辅音开头，用 un）。' },
        { q: 'Eleonor è ___ inglese, di Liverpool.', a: [['un’', "un'"]], hint: '女性', explain: 'un’inglese。' },
        { q: 'Jessica è ___ amica di mio fratello.', a: [['un’', "un'"]], hint: '元音开头阴性', explain: 'un’amica。' },
        { q: 'Farid è ___ studente marocchino.', a: [['un']], hint: '阳性', explain: 'un studente。' },
        { q: 'Lorenzo è ___ amico di Carla.', a: [['un']], hint: '阳性', explain: 'un amico。' }
      ]
    },
    {
      id: '2-16', type: 'fill', title: '这是哪部电影？', instruction: '先为短文选出正确的冠词，全部填对后，最后一行会拼出这部电影的名字（答案不提前显示）。',
      items: [
        { q: 'È ___ film italiano molto famoso e vincitore di ___ Oscar.', a: [['un'], ['un']], hint: '阳性', explain: 'un film、un Oscar。' },
        { q: '___ storia si svolge su ___ isola greca durante ___ Seconda Guerra Mondiale.', a: [['la'], ['un’', "un'"], ['la']], hint: '注意 isola 元音开头', explain: 'la storia、un’isola、la Seconda Guerra Mondiale。' },
        { q: 'Otto soldati italiani e ___ asino sono obbligati a rimanere sull’isola per 3 anni.', a: [['un']], hint: '元音开头阳性', explain: 'un asino（一头驴）。' },
        { q: 'Dopo un po’ i soldati fanno amicizia con ___ gente del posto.', a: [['la']], hint: '阴性', explain: 'la gente（人们）。' },
        { q: 'Dimenticano ___ guerra e ___ problemi.', a: [['la'], ['i']], hint: '单数 / 复数', explain: 'la guerra（战争）、i problemi（问题）。' },
        { q: 'Solo ___ soldato rimane sull’isola perché ama ___ donna.', a: [['un'], ['una']], hint: '阳性 / 阴性', explain: 'un soldato、una donna。' },
        { q: 'Vive lì e apre ___ ristorante.', a: [['un']], hint: '阳性', explain: 'un ristorante。' },
        { q: 'Il nome è anche il titolo del film: M _ _ _ I _ _ _ _ _ _ N _. 写出这部电影的名字 ___', a: [['mediterraneo']], hint: '意大利人把这片海称作“我们的海”', explain: 'Mediterraneo（《地中海》）：影片讲二战期间意大利士兵滞留在希腊小岛的故事，片名正是地中海。' }
      ]
    },
    {
      id: '2-17', type: 'fill', title: '定冠词还是不定冠词？', instruction: '为每句话填入合适的定冠词或不定冠词。',
      items: [
        { q: '___ Italia è nell’Europa meridionale.', a: [['l’', "l'"]], hint: '国家名、元音开头', explain: 'l’Italia。' },
        { q: '___ Vaticano è ___ stato indipendente.', a: [['il'], ['uno']], hint: '国家 / “一个”', explain: 'il Vaticano、uno stato indipendente。' },
        { q: 'Venezia è ___ città del Veneto.', a: [['una']], hint: '“一座城市”', explain: 'una città del Veneto。' },
        { q: 'Dante è ___ famoso poeta italiano.', a: [['un']], hint: 'famoso 辅音开头', explain: 'un famoso poeta italiano。' },
        { q: 'Ferragosto (15 agosto) è ___ festa nazionale.', a: [['una']], hint: '阴性', explain: 'una festa nazionale。' },
        { q: '___ Chianti è ___ vino toscano.', a: [['il'], ['un']], hint: '产区名 / “一种”', explain: 'il Chianti、un vino toscano。' },
        { q: '___ 17 è un numero sfortunato.', a: [['il']], hint: '数字', explain: 'il 17（数字 17）。' },
        { q: '___ “torta co’ bischeri” è ___ ottima torta toscana.', a: [['la'], ['un’', "un'"]], hint: '阴性 / ottima 元音开头', explain: 'la torta co’ bischeri、un’ottima torta toscana。' },
        { q: 'Di solito ___ italiani dopo pranzo bevono ___ caffè.', a: [['gli'], ['il']], hint: '复数人群 / 泛指', explain: 'gli italiani、il caffè。' }
      ]
    },
    {
      id: '2-18', type: 'fill', title: '宪兵笑话 · 填冠词', instruction: '从 il / lo / l’ / un 中选出正确的冠词，补全这则小笑话。',
      items: [
        { q: 'Due carabinieri sono in ___ palazzo.', a: [['un']], hint: '“一栋楼”', explain: 'un palazzo。' },
        { q: 'Cercano ___ criminale che abita all’ultimo piano.', a: [['un']], hint: '“一名罪犯”', explain: 'un criminale。' },
        { q: 'Devono prendere ___ ascensore.', a: [['l’', "l'"]], hint: '元音开头阳性', explain: 'l’ascensore。' },
        { q: '___ carabiniere dice all’altro: “Chiama ___ ascensore.”', a: [['il'], ['l’', "l'"]], hint: '特指 / 元音开头', explain: 'il carabiniere、l’ascensore。' },
        { q: '___ secondo carabiniere allora urla: “Ascensore!”', a: [['il']], hint: '序数词', explain: 'il secondo carabiniere。' },
        { q: '___ primo carabiniere arrabbiato dice: “Stupido! Usa ___ dito!”', a: [['il'], ['il']], hint: '序数词 / 身体部位', explain: 'il primo carabiniere、il dito。' },
        { q: '___ secondo carabiniere allora mette ___ dito in bocca e urla: “Ascensore!”', a: [['il'], ['il']], hint: '序数词 / 身体部位', explain: 'il secondo carabiniere、il dito。' }
      ]
    },
    {
      id: '2-19', type: 'fill', title: '一封读者来信 · 综合填空', instruction: '读这封短信，为每处空格填入正确的定冠词或不定冠词。',
      items: [
        { q: 'Mi chiamo Maria e sono ___ insegnante di storia e ho ___ figlio di 16 anni.', a: [['un’', "un'"], ['un']], hint: '女性教师 / 一个儿子', explain: 'un’insegnante、un figlio。' },
        { q: 'Io e ___ padre di Edoardo siamo divorziati da cinque anni.', a: [['il']], hint: '特指孩子的父亲', explain: 'il padre di Edoardo。' },
        { q: 'Ora sono sposata con Carlo, ___ uomo meraviglioso.', a: [['un']], hint: '“一个很棒的人”', explain: 'un uomo meraviglioso。' },
        { q: 'Carlo ha ___ figlia, Cosetta, di 10 anni.', a: [['una']], hint: '阴性', explain: 'una figlia。' },
        { q: 'Vive con noi e Peppina, ___ nostra gatta.', a: [['la']], hint: '特指“我们的猫”', explain: 'la nostra gatta。' },
        { q: 'Cosetta è ___ bambina allegra, che ama ___ sport e ___ studio.', a: [['una'], ['lo'], ['lo']], hint: '女孩 / sport / studio', explain: 'una bambina、lo sport（sp 开头）、lo studio（st 开头）。' },
        { q: '___ vita in famiglia con Cosetta non è ___ problema.', a: [['la'], ['un']], hint: '生活 / “一个问题”', explain: 'la vita、un problema。' },
        { q: '___ problemi, purtroppo, sono con Edoardo.', a: [['i']], hint: '复数', explain: 'i problemi。' },
        { q: 'Edoardo è ___ ragazzo chiuso e non parla molto.', a: [['un']], hint: '阳性', explain: 'un ragazzo chiuso。' },
        { q: 'Quando Carlo organizza ___ vacanze o ___ fine settimana per tutta ___ famiglia…', a: [['le'], ['il'], ['la']], hint: '复数 / 单数 / 特指', explain: 'le vacanze、il fine settimana、tutta la famiglia。' },
        { q: 'Edoardo preferisce sempre andare con ___ amici.', a: [['gli']], hint: '元音开头阳性复数', explain: 'gli amici。' },
        { q: 'So che Edoardo ha ___ ragazza.', a: [['una']], hint: '阴性', explain: 'una ragazza（女朋友）。' },
        { q: 'Per questo non sta volentieri con noi e ___ sua sorellina.', a: [['la']], hint: '特指“他的妹妹”', explain: 'la sua sorellina。' },
        { q: 'Ho bisogno di ___ consiglio, che devo fare?', a: [['un']], hint: '“一个建议”', explain: 'un consiglio。' }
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
    },
    {
      id: '3-4', type: 'fill', title: '变位表填空', instruction: '补全现在时变位表：括号里已给出的人称形式不用填，把其余空格填上（只写动词变位）。',
      items: [
        { q: '<b>essere：</b>io ___, tu ___, lui / lei / Lei è, noi siamo, voi ___, loro ___', a: [['sono'], ['sei'], ['siete'], ['sono']], hint: 'sono – sei – è – siamo – siete – sono', explain: 'essere 变位：io sono, tu sei, lui/lei è, noi siamo, voi siete, loro sono。' },
        { q: '<b>avere：</b>io ___, tu hai, lui / lei / Lei ___, noi ___, voi avete, loro ___', a: [['ho'], ['ha'], ['abbiamo'], ['hanno']], hint: 'ho – hai – ha – abbiamo – avete – hanno', explain: 'avere 变位：io ho, tu hai, lui/lei ha, noi abbiamo, voi avete, loro hanno。' }
      ]
    },
    {
      id: '3-5', type: 'choice', title: '看图猜状态', instruction: '看人物表情，选出符合他/她状态的短语（他/她怎么了？）。',
      items: [
        { q: '<img class="expr-face" src="assets/img/expr1.png" alt="Maria"> <b>Maria</b> 怎么了？', options: ['ha fame', 'è triste', 'ha sonno', 'ha freddo'], a: 1, explain: 'Maria 在哭，伤心 → è triste（她很悲伤）。' },
        { q: '<img class="expr-face" src="assets/img/expr2.png" alt="Ugo"> <b>Ugo</b> 怎么了？', options: ['ha caldo', 'ha fame', 'è contento', 'ha sete'], a: 2, explain: 'Ugo 开怀大笑 → è contento（他很高兴）。' },
        { q: '<img class="expr-face" src="assets/img/expr3.png" alt="Laura"> <b>Laura</b> 怎么了？', options: ['ha fame', 'ha sete', 'è triste', 'ha sonno'], a: 0, explain: 'Laura 脑子里想着披萨 → ha fame（她饿了）。' },
        { q: '<img class="expr-face" src="assets/img/expr4.png" alt="Paola"> <b>Paola</b> 怎么了？', options: ['ha freddo', 'ha caldo', 'è sorpreso', 'ha sonno'], a: 3, explain: 'Paola 脑子里是床 → ha sonno（她困了）。' },
        { q: '<img class="expr-face" src="assets/img/expr5.png" alt="Rita"> <b>Rita</b> 怎么了？', options: ['ha caldo', 'è arrabbiato', 'ha fame', 'ha sete'], a: 0, explain: 'Rita 皱眉、冒汗 → ha caldo（她觉得热）。' },
        { q: '<img class="expr-face" src="assets/img/expr6.png" alt="Luigi"> <b>Luigi</b> 怎么了？', options: ['è sorpreso', 'ha freddo', 'ha sonno', 'ha caldo'], a: 1, explain: 'Luigi 围着围巾、冻得发抖 → ha freddo（他觉得冷）。' },
        { q: '<img class="expr-face" src="assets/img/expr7.png" alt="Sergio"> <b>Sergio</b> 怎么了？', options: ['ha sete', 'ha sonno', 'è contento', 'è sorpreso'], a: 3, explain: 'Sergio 张着嘴、一脸意外 → è sorpreso（他很惊讶）。' },
        { q: '<img class="expr-face" src="assets/img/expr8.png" alt="Fabio"> <b>Fabio</b> 怎么了？', options: ['ha caldo', 'ha fame', 'è arrabbiato', 'ha freddo'], a: 2, explain: 'Fabio 怒眉紧锁 → è arrabbiato（他生气了）。' },
        { q: '<img class="expr-face" src="assets/img/expr9.png" alt="Carlo"> <b>Carlo</b> 怎么了？', options: ['ha sete', 'è triste', 'ha sonno', 'ha fame'], a: 0, explain: 'Carlo 吐着舌头想着一大杯啤酒 → ha sete（他渴了）。' }
      ]
    },
    {
      id: '3-6', type: 'choice', title: '选出正确的 essere', instruction: '选出与句意相符的 essere 变位形式。',
      items: [
        { q: 'Berlino ___ la capitale della Germania.', options: ['è', 'sono'], a: 0, explain: 'Berlino 是单数城市名 → è。' },
        { q: 'Molti italiani ___ appassionati di opera.', options: ['sono', 'è'], a: 0, explain: 'Molti italiani 是阳性复数 → sono。' },
        { q: 'La “Madama Butterfly” ___ un’opera di Giacomo Puccini.', options: ['è', 'sono'], a: 0, explain: '单数歌剧名 → è。' },
        { q: 'Quando vediamo “La bohème” (noi) ___ sempre commossi.', options: ['siamo', 'siete'], a: 0, explain: 'noi 对应 siamo。' },
        { q: '“Nabucco” e “Rigoletto” ___ opere di Giuseppe Verdi.', options: ['sono', 'siamo'], a: 0, explain: '两部歌剧是复数 → sono。' },
        { q: 'Luciano Pavarotti ___ un famoso tenore italiano.', options: ['è', 'sei'], a: 0, explain: '第三人称单数 → è。' },
        { q: 'Quando (voi) ___ a Verona andate all’Arena a vedere l’Aida.', options: ['siete', 'sono'], a: 0, explain: 'voi 对应 siete。' },
        { q: 'Mimì ___ la protagonista de “La bohème”.', options: ['è', 'sei'], a: 0, explain: 'Mimì 第三人称单数 → è。' },
        { q: '“Io ___ un melomane” significa: “io ___ un appassionato d’opera”.', options: ['sono', 'sei'], a: 0, explain: 'io 对应 sono。' }
      ]
    },
    {
      id: '3-7', type: 'choice', title: '选出正确的 avere · 猜国籍', instruction: '选出正确的 avere 变位，再根据短文线索猜出说话人来自哪个国家（不剧透，先想再点提示）。',
      items: [
        { q: 'La nostra nazione è nel Nord Europa e (ha / avete) un clima molto umido. Tutti pensano che (noi) (avete / abbiamo) un carattere riservato… Avete / Abbiamo una monarchia e parliamo una lingua che molti studiano. — Sai chi siamo?', options: ['i finlandesi', 'gli inglesi', 'i danesi'], a: 1, hint: '北欧、君主制、很多人学这门语言', explain: 'ha / abbiamo / Abbiamo；北欧君主制、英语被很多人学习 → gli inglesi（英国人）。' },
        { q: 'Siamo nel continente americano. La nostra nazione (hanno / ha) un gran numero di italiani e le famiglie italiane qui (avete / hanno) una lunga tradizione. Avete / Abbiamo una lingua parlata anche in Europa e la nostra musica e le nostre danze (ha / hanno) fama in tutto il mondo. — Sai chi siamo?', options: ['i messicani', 'i cileni', 'i brasiliani'], a: 2, hint: '美洲、大量意大利移民、音乐舞蹈世界闻名', explain: 'ha / hanno / Abbiamo / hanno；美洲、意大利移民众多、桑巴与足球闻名 → i brasiliani（巴西人）。' },
        { q: 'Se (tu) (hai / ha) voglia di passare delle belle vacanze vieni da noi! Avete / Abbiamo isole bellissime e un clima caldo. La nostra nazione (hai / ha) una storia antica e i nostri filosofi (ha / hanno) una parte importante nella storia della filosofia. Per scrivere (ho / abbiamo) un alfabeto particolare. — Sai chi siamo?', options: ['i greci', 'gli spagnoli', 'i portoghesi'], a: 0, hint: '岛屿众多、气候炎热、古代哲学发源地、独特字母', explain: 'hai / Abbiamo / ha / hanno / abbiamo；爱琴海岛屿、古希腊哲学、希腊字母 → i greci（希腊人）。' }
      ]
    },
    {
      id: '3-8', type: 'fill', title: '短文填空 · 猜城市', instruction: '用 essere 或 avere 的现在时形式填空，最后根据线索猜出描述的是哪座城市。',
      items: [
        { q: 'Questa (essere) ___ la città più importante della Toscana. (Avere) ___ circa 400.000 abitanti. Il turismo (essere) ___ importantissimo per la sua economia, infatti le sue opere d’arte (essere) ___ conosciute e famose in tutto il mondo. In questa città ci (essere) ___ molti musei, come la Galleria degli Uffizi, che (avere) ___ moltissimi visitatori ogni anno.', a: [['è'], ['ha'], ['è'], ['sono'], ['sono'], ['ha']], hint: '托斯卡纳首府、乌菲齐美术馆', explain: 'è / Ha / è / sono / sono / ha。' },
        { q: 'Il suo centro storico (essere) ___ un gioiello del Rinascimento italiano: qui ci (essere) ___ monumenti famosi come il Duomo, il Battistero e il Campanile di Giotto. Le chiese poi (avere) ___ tutte opere d’arte da ammirare. Se (tu) (essere) ___ in questa città devi vedere il Ponte Vecchio, con le botteghe di gioiellieri che (avere) ___ le vetrine più belle del mondo.', a: [['è'], ['sono'], ['hanno'], ['sei'], ['hanno']], hint: '花之圣母大教堂、老桥', explain: 'è / sono / hanno / sei / hanno。' },
        { q: 'E devi andare al giardino di Boboli: un parco che (essere) ___ a sud del fiume Arno, dietro al Palazzo Pitti. Dentro il giardino di Boboli c’ (essere) ___ una strana fontana molto famosa. — Quale città è? ___', a: [['è'], ['è'], ['Firenze', 'firenze']], hint: '阿诺河、皮蒂宫、波波里花园', explain: 'è / è；这座城市是 Firenze（佛罗伦萨）。' }
      ]
    },
    {
      id: '3-9', type: 'choice', title: 'c’è 还是 ci sono？', instruction: '单数用 c’è，复数用 ci sono。选出正确的一项。',
      items: [
        { q: 'Nel nord Italia ___ le Alpi.', options: ['ci sono', 'c’è'], a: 0, explain: 'le Alpi 是复数 → ci sono。' },
        { q: 'Vicino Roma ___ il mare.', options: ['c’è', 'ci sono'], a: 0, explain: 'il mare 是单数 → c’è。' },
        { q: 'A Milano ___ la nebbia.', options: ['c’è', 'ci sono'], a: 0, explain: 'la nebbia 是单数 → c’è。' },
        { q: 'A Venezia ___ i canali.', options: ['ci sono', 'c’è'], a: 0, explain: 'i canali 是复数 → ci sono。' },
        { q: 'In Puglia non ___ montagne.', options: ['ci sono', 'c’è'], a: 0, explain: 'montagne 是复数 → ci sono。' },
        { q: 'In Emilia Romagna ___ la Pianura Padana.', options: ['c’è', 'ci sono'], a: 0, explain: 'la Pianura Padana 是单数 → c’è。' },
        { q: 'In Umbria non ___ il mare.', options: ['c’è', 'ci sono'], a: 0, explain: 'il mare 是单数 → c’è。' },
        { q: 'In Italia ___ molte isole.', options: ['ci sono', 'c’è'], a: 0, explain: 'molte isole 是复数 → ci sono。' }
      ]
    },
    {
      id: '3-10', type: 'match', title: '问答连线', instruction: '先点左边的问句，再点右边对应的答句（答句里已给出正确的 essere / avere 形式）。',
      pairs: [
        { l: 'Hai tempo di prendere un caffè?', r: 'No, ho fretta, non ho tempo.' },
        { l: 'Come stai?', r: 'Non bene, ho mal di testa.' },
        { l: 'Guardiamo un film?', r: 'Sì. Questo film è tristissimo.' },
        { l: 'Sei / Hai sete?', r: 'Sì, ho sete.' },
        { l: 'Che ore sono?', r: 'È mezzogiorno.' },
        { l: 'Che sei / hai? Piangi?', r: 'No, ho sonno. Vado a letto.' },
        { l: 'Cuciniamo qualcosa?', r: 'Sì, prendiamo una birra.' }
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
    },
    {
      id: '4-4', type: 'choice', title: '短文里的形容词 · 归类', instruction: '读短文，判断每个形容词修饰的是阳性还是阴性、单数还是复数。',
      items: [
        { q: '<span class="it">un libro interessante</span> — interessante 是？', options: ['maschile singolare', 'maschile plurale', 'femminile singolare'], a: 0, explain: 'libro 是阳性单数，interessante 以 -e 结尾阴阳同形，这里是阳性单数。' },
        { q: '<span class="it">tempo abbondante</span> — abbondante 是？', options: ['maschile singolare', 'femminile singolare', 'femminile plurale'], a: 0, explain: 'tempo 是阳性单数 → abbondante 阳性单数。' },
        { q: '<span class="it">una persona rilassata</span> — rilassata 是？', options: ['femminile singolare', 'maschile singolare', 'femminile plurale'], a: 0, explain: 'persona 是阴性单数 → rilassata。' },
        { q: '<span class="it">la porta chiusa</span> — chiusa 是？', options: ['femminile singolare', 'maschile singolare', 'maschile plurale'], a: 0, explain: 'porta 阴性单数 → chiusa。' },
        { q: '<span class="it">la televisione spenta</span> — spenta 是？', options: ['femminile singolare', 'maschile plurale', 'femminile plurale'], a: 0, explain: 'televisione 阴性单数 → spenta。' },
        { q: '<span class="it">una posizione comoda</span> — comoda 是？', options: ['femminile singolare', 'maschile singolare', 'femminile plurale'], a: 0, explain: 'posizione 阴性单数 → comoda。' },
        { q: '<span class="it">la posizione ideale</span> — ideale 是？', options: ['femminile singolare', 'maschile singolare', 'femminile plurale'], a: 0, explain: 'ideale 以 -e 结尾阴阳同形，修饰 posizione（阴性单数）。' },
        { q: '<span class="it">le gambe allungate</span> — allungate 是？', options: ['femminile plurale', 'femminile singolare', 'maschile plurale'], a: 0, explain: 'gambe 阴性复数 → allungate。' },
        { q: '<span class="it">i piedi distesi</span> — distesi 是？', options: ['maschile plurale', 'maschile singolare', 'femminile plurale'], a: 0, explain: 'piedi 阳性复数 → distesi。' },
        { q: '<span class="it">la luce forte / debole</span> — forte、debole 是？', options: ['femminile singolare', 'maschile singolare', 'femminile plurale'], a: 0, explain: 'luce 阴性单数；forte / debole 以 -e 结尾阴阳同形，这里是阴性单数。' },
        { q: '<span class="it">l’atmosfera adatta</span> — adatta 是？', options: ['femminile singolare', 'maschile singolare', 'maschile plurale'], a: 0, explain: 'atmosfera 阴性单数 → adatta。' }
      ]
    },
    {
      id: '4-5', type: 'choice', title: 'Andrea 还是 Simone？', instruction: `Andrea 是位拄拐的老人，Simone 是位打网球的年轻女孩。看图判断每个形容词该给谁。<div class="person-compare"><div class="person-item"><img class="person-pic" src="${PERSON_ANDREA}" alt="Andrea"><span class="person-name">Andrea</span></div><div class="person-item"><img class="person-pic" src="${PERSON_SIMONE}" alt="Simone"><span class="person-name">Simone</span></div></div>`,
      items: [
        { q: '<b>anziano</b>（年老的）适合谁？', options: ['Andrea', 'Simone'], a: 0, explain: 'Andrea 是老人 → anziano（阳性单数）。' },
        { q: '<b>calvo</b>（秃顶的）适合谁？', options: ['Andrea', 'Simone'], a: 0, explain: 'Andrea 秃顶 → calvo。' },
        { q: '<b>basso</b>（矮的）适合谁？', options: ['Andrea', 'Simone'], a: 0, explain: 'Andrea 个子矮 → basso。' },
        { q: '<b>miope</b>（近视的）适合谁？', options: ['Andrea', 'Simone'], a: 0, explain: 'Andrea 戴眼镜 → miope。' },
        { q: '<b>alta</b>（高的）适合谁？', options: ['Simone', 'Andrea'], a: 0, explain: 'Simone 年轻高挑 → alta（阴性单数）。' },
        { q: '<b>giovane</b>（年轻的）适合谁？', options: ['Simone', 'Andrea'], a: 0, explain: 'Simone 年轻 → giovane。' },
        { q: '<b>bionda</b>（金发的）适合谁？', options: ['Simone', 'Andrea'], a: 0, explain: 'Simone 金发 → bionda。' },
        { q: '<b>riccia</b>（卷发的）适合谁？', options: ['Simone', 'Andrea'], a: 0, explain: 'Simone 卷发 → riccia。' },
        { q: '<b>sportiva</b>（爱运动的）适合谁？', options: ['Simone', 'Andrea'], a: 0, explain: 'Simone 打网球 → sportiva。' },
        { q: '<b>felice</b>（快乐的）适合谁？', options: ['Simone', 'Andrea'], a: 0, explain: 'Simone 笑容满面 → felice。' }
      ]
    },
    {
      id: '4-6', type: 'choice', title: '选出正确搭配 · 猜最南端', instruction: '每行只有一个性数搭配正确。选出全部正确项后，再猜出意大利最南端的地点（答案放在最后一题，不剧透）。',
      items: [
        { q: '哪个搭配正确？', options: ['un cane bianca', 'un cane bianche', 'un cane bianco'], a: 2, explain: 'cane 是阳性单数 → un cane bianco。' },
        { q: '哪个搭配正确？', options: ['un letto grande', 'un letto grandi', 'un letto granda'], a: 0, explain: 'letto 阳性单数 → un letto grande。' },
        { q: '哪个搭配正确？', options: ['un gatto nero', 'un gatto neri', 'un gatto nera'], a: 0, explain: 'gatto 阳性单数 → un gatto nero。' },
        { q: '哪个搭配正确？', options: ['un film americano', 'un film americane', 'un film americani'], a: 0, explain: 'film 阳性单数 → un film americano。' },
        { q: '哪个搭配正确？', options: ['un lavoro stressante', 'un lavoro stressanti', 'un lavoro stressanta'], a: 0, explain: 'lavoro 阳性单数 → un lavoro stressante。' },
        { q: '意大利最南端的地点是？', options: ['Linosa', 'Lampedusa', 'Pantelleria', 'Siracusa'], a: 1, explain: 'Lampedusa（兰佩杜萨岛）是意大利最南端的有人居住岛屿。' }
      ]
    },
    {
      id: '4-7', type: 'choice', title: '星座与宠物 · 选对形容词', instruction: '读短文，选出与名词性数一致的形容词形式。',
      items: [
        { q: 'I cani sono ___ e simpatici.', options: ['fedeli', 'fedele'], a: 0, explain: 'cani 阳性复数 → fedeli（忠实的）。' },
        { q: 'Alcune persone preferiscono i cani, perché sono fedeli e ___.', options: ['simpatici', 'simpatiche'], a: 0, explain: 'cani 阳性复数 → simpatici。' },
        { q: 'Altre persone vogliono i gatti, perché sono più ___ e puliti.', options: ['eleganti', 'elegante'], a: 0, explain: 'gatti 阳性复数 → eleganti（优雅的）。' },
        { q: 'Sono eleganti e ___ (i gatti).', options: ['puliti', 'pulite'], a: 0, explain: 'gatti 阳性复数 → puliti（干净的）。' },
        { q: 'Ogni segno zodiacale ha un animale ___?', options: ['ideale', 'ideali'], a: 0, explain: 'un animale 单数 → ideale。' },
        { q: 'L’animale ___ per l’Ariete è il cane.', options: ['perfetto', 'perfette'], a: 0, explain: 'animale 阳性单数 → perfetto。' },
        { q: 'Il Toro deve prendere un animale ___ o lento.', options: ['pigro', 'pigri'], a: 0, explain: 'un animale 单数 → pigro（懒的）。' },
        { q: 'Un animale pigro o ___, come la tartaruga.', options: ['lento', 'lenta'], a: 0, explain: 'animale 阳性单数 → lento（慢的）。' },
        { q: 'Un animale ___ e indipendente come il gatto.', options: ['solitario', 'solitaria'], a: 0, explain: 'animale 阳性单数 → solitario（独居的）。' },
        { q: 'Solitario e ___ come il gatto.', options: ['indipendente', 'indipendenti'], a: 0, explain: 'animale 单数 → indipendente（独立的，-e 结尾阴阳同形）。' },
        { q: 'Per la Bilancia il gatto non va bene, perché non è abbastanza ___.', options: ['affettuoso', 'affettuose'], a: 0, explain: 'gatto 阳性单数 → affettuoso（亲人的）。' },
        { q: 'L’Acquario sta bene con cani ___.', options: ['anziani', 'anziane'], a: 0, explain: 'cani 阳性复数 → anziani（年长的）。' },
        { q: 'Ha una personalità ___ e gentili.', options: ['generosa', 'generoso'], a: 0, explain: 'personalità 是阴性 → generosa（慷慨的）。' },
        { q: 'Per la Vergine va bene un animale ___ e ordinato.', options: ['preciso', 'precise'], a: 0, explain: 'un animale 阳性单数 → preciso（精确的）。' },
        { q: 'Preciso e ___, come il gatto della Birmiana.', options: ['ordinato', 'ordinata'], a: 0, explain: 'animale 阳性单数 → ordinato（有条理的）。' },
        { q: 'Il gatto della Birmiana è anche intelligente e ___.', options: ['socievole', 'socievoli'], a: 0, explain: 'gatto 单数 → socievole（合群的，-e 结尾不变）。' },
        { q: 'I Gemelli apprezzano i pappagalli, ___ come loro.', options: ['chiacchieroni', 'chiacchierona'], a: 0, explain: 'pappagalli 阳性复数 → chiacchieroni（话多的）。' },
        { q: 'I cani Beagle hanno un ___ cuore.', options: ['grande', 'grandi'], a: 0, explain: 'un cuore 阳性单数 → grande（大大的心）。' }
      ]
    },
    {
      id: '4-8', type: 'fill', title: '补全词尾 · 判断真伪', instruction: '先补全形容词词尾，再判断这句话说的是真是假（意大利常识）。',
      items: [
        { q: 'Es. L’inverno è molto cald___.（例句：冬天很热 → 假）', a: [['o']], hint: 'caldo', explain: 'caldo；例句判定为假（falso）。' },
        { q: 'Al sud la temperatura primaverile è fredd___.', a: [['a']], hint: 'fredda；这句话是真是假？', explain: 'fredda（阴性单数）；意大利南部春天并不冷 → 假。' },
        { q: 'I mesi estiv___ sono cald___.', a: [['i'], ['i']], hint: 'estivi / caldi；这句话是真是假？', explain: 'mesi 阳性复数 → estivi；caldi。夏天很热 → 真。' },
        { q: 'Il 15 agosto è una festa nazional___.', a: [['e']], hint: 'nazionale；这句话是真是假？', explain: 'festa 阴性单数，nazionale 以 -e 结尾阴阳同形 → 真（8月15日是国家节日 Ferragosto）。' },
        { q: 'D’estate c’è pioggia abbondant___.', a: [['e']], hint: 'abbondante；这句话是真是假？', explain: 'pioggia 阴性单数，abbondante 以 -e 结尾不变 → 假（意大利夏天少雨）。' },
        { q: 'D’inverno comincia l’anno scolastic___.', a: [['o']], hint: 'scolastico；这句话是真是假？', explain: 'anno 阳性单数 → scolastico → 真（学年在秋冬开始）。' },
        { q: 'Il primo maggio è un giorno festiv___.', a: [['o']], hint: 'festivo；这句话是真是假？', explain: 'giorno 阳性单数 → festivo → 真（5月1日劳动节）。' },
        { q: 'D’inverno le località sciistiche sono pien___ di turisti.', a: [['e']], hint: 'piene；这句话是真是假？', explain: 'località 阴性复数 → piene → 真。' },
        { q: 'Nel periodo invern___ c’è il Carnevale.', a: [['e']], hint: 'invernale；这句话是真是假？', explain: 'periodo 阳性单数，invernale 以 -e 结尾不变 → 真（狂欢节在冬末）。' }
      ]
    },
    {
      id: '4-9', type: 'fill', title: '反义词改写短文', instruction: '把下列句中划线的形容词换成意思相反的词，重写这段关于 Mario 公寓的话。',
      items: [
        { q: 'L’appartamento di Mario è <s>piccolo</s>, ma ___ .', a: [['grande']], hint: 'piccolo 的反义词', explain: 'piccolo（小）↔ grande（大）。' },
        { q: 'L’appartamento di Mario è grande, ma ___ (bello 的反义词).', a: [['brutto']], hint: 'bello 的反义词', explain: 'bello（美）↔ brutto（丑）。' },
        { q: 'Ci sono ___ stanze (poche 的反义词) e la camera da letto è grande.', a: [['molte']], hint: 'poche 的反义词', explain: 'poche（少）↔ molte（多）。' },
        { q: 'In camera Mario ha un letto ___ (grande 的反义词).', a: [['piccolo']], hint: 'grande 的反义词', explain: 'grande（大）↔ piccolo（小）。' },
        { q: '…un tavolo ___ (vecchio 的反义词), una libreria ___ (nuova 的反义词)…', a: [['nuovo'], ['vecchia']], hint: '注意性数一致', explain: 'vecchio ↔ nuovo；nuova ↔ vecchia（libreria 阴性单数）。' },
        { q: '…e delle ___ foto (belle 的反义词) dei suoi viaggi.', a: [['brutte']], hint: 'belle 的反义词', explain: 'belle（漂亮）↔ brutte（难看），foto 阴性复数。' },
        { q: 'Mario infatti è un ___ fotografo (bravo 的反义词).', a: [['cattivo']], hint: 'bravo 的反义词', explain: 'bravo（好）↔ cattivo（差）。' },
        { q: 'Alessandra è più ___ di Mario (giovane 的反义词).', a: [['vecchia']], hint: 'giovane 的反义词', explain: 'giovane（年轻）↔ vecchia（年长），Alessandra 是阴性。' },
        { q: 'È ___ e ___ (simpatica、interessante 的反义词).', a: [['antipatica'], ['noiosa']], hint: '两个都要变', explain: 'simpatica ↔ antipatica（不讨喜）；interessante ↔ noiosa（无趣，阴性单数）。' }
      ]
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
    },
    {
      id: '5-4', type: 'match', title: '职业与工作 · 连线', instruction: '把职业与它对应的工作描述配对。',
      pairs: [
        { l: 'Il postino（邮递员）', r: 'porta la posta（送信）' },
        { l: 'Il commesso（店员）', r: 'serve i clienti di un negozio（在商店接待顾客）' },
        { l: 'Lo spazzino（清洁工）', r: 'pulisce le strade（清扫街道）' },
        { l: 'La barista（酒吧女招待）', r: 'lavora nel bar（在酒吧工作）' },
        { l: 'Il pittore（画家）', r: 'dipinge quadri（画油画）' },
        { l: 'La cantante（女歌手）', r: 'canta le canzoni（唱歌）' },
        { l: 'L’infermiera（护士）', r: 'lavora in ospedale（在医院工作）' },
        { l: 'Il cuoco（厨师）', r: 'prepara da mangiare（准备食物）' },
        { l: 'Il militare（军人）', r: 'esegue gli ordini（执行命令）' },
        { l: 'La casalinga（家庭主妇）', r: 'lavora in casa（在家操持家务）' },
        { l: 'L’impiegata（女职员）', r: 'lavora in un ufficio（在办公室工作）' },
        { l: 'L’ingegnere（工程师）', r: 'progetta macchine（设计机器）' },
        { l: 'Lo scrittore（作家）', r: 'scrive libri（写书）' }
      ]
    },
    {
      id: '5-5', type: 'fill', title: '四组动词变位表 · 补全', instruction: '补全 parlare / vedere / partire / finire 四个动词的现在时变位表（部分形式已给出）。',
      items: [
        { q: '<b>parlare</b>：io parlo · tu ___ · lui/lei parla · noi ___ · voi ___ · loro ___', a: [['parli'], ['parliamo'], ['parlate'], ['parlano']], hint: '-are 词尾', explain: 'parlo / parli / parla / parliamo / parlate / parlano。' },
        { q: '<b>vedere</b>：io ___ · tu ___ · lui/lei vede · noi ___ · voi ___ · loro ___', a: [['vedo'], ['vedi'], ['vediamo'], ['vedete'], ['vedono']], hint: '-ere 词尾', explain: 'vedo / vedi / vede / vediamo / vedete / vedono。' },
        { q: '<b>partire</b>：io parto · tu ___ · lui/lei ___ · noi partiamo · voi ___ · loro ___', a: [['parti'], ['parte'], ['partite'], ['partono']], hint: '普通 -ire，不加 -isc-', explain: 'parto / parti / parte / partiamo / partite / partono。' },
        { q: '<b>finire</b>：io ___ · tu finisci · lui/lei ___ · noi ___ · voi finite · loro ___', a: [['finisco'], ['finisce'], ['finiamo'], ['finiscono']], hint: '-isc 型：单数加 -isc-', explain: 'finisco / finisci / finisce / finiamo / finite / finiscono；noi/voi 不加 -isc-。' }
      ]
    },
    {
      id: '5-6', type: 'fill', title: 'Verbi in -are · 填空', instruction: '用括号里 -are 动词的现在时形式填空。',
      items: [
        { q: 'Io (lavorare) ___ in banca.', a: [['lavoro']], hint: 'io → -o', explain: 'lavorare → lavoro（我在银行工作）。' },
        { q: 'Stefano (parlare) ___ bene l’inglese perché (abitare) ___ in America.', a: [['parla'], ['abita']], hint: 'lui → -a', explain: 'parla / abita（斯特凡诺英语说得好，因为住在美国）。' },
        { q: 'Quando (voi / giocare) ___ a calcio?', a: [['giocate']], hint: 'voi → -ate', explain: 'giocare → giocate（你们什么时候踢足球？）。' },
        { q: '(io / Pensare) ___ spesso alla mia famiglia.', a: [['penso']], hint: 'io → -o', explain: 'pensare → penso（我经常想起家人）。' },
        { q: 'Scusi, a che ora (arrivare) ___ il treno?', a: [['arriva']], hint: 'il treno 是第三人称单数', explain: 'arrivare → arriva（火车几点到？）。' },
        { q: 'Perché non (tu / comprare) ___ un biglietto della lotteria?', a: [['compri']], hint: 'tu → -i', explain: 'comprare → compri（你为什么不买张彩票？）。' },
        { q: 'Anna (portare) ___ la figlia a scuola.', a: [['porta']], hint: 'lui/lei → -a', explain: 'portare → porta（安娜送女儿上学）。' },
        { q: 'Normalmente gli italiani (studiare) ___ inglese a scuola.', a: [['studiano']], hint: 'loro → -ano', explain: 'studiare → studiano（意大利人通常在学校学英语）。' },
        { q: '(noi / Tornare) ___ a Roma lunedì.', a: [['torniamo']], hint: 'noi → -iamo', explain: 'tornare → torniamo（我们周一回罗马）。' },
        { q: 'Francesca (suonare) ___ il violino.', a: [['suona']], hint: 'lei → -a', explain: 'suonare → suona（弗朗切斯卡拉小提琴）。' }
      ]
    },
    {
      id: '5-7', type: 'fill', title: 'Verbi in -ere · 填空', instruction: '用括号里 -ere 动词的现在时形式填空。',
      items: [
        { q: '(tu / Vedere) ___ quella donna? È russa.', a: [['vedi']], hint: 'vedere → tu', explain: 'vedere → vedi（你看见那个女人了吗？她是俄罗斯人）。' },
        { q: '(io / Perdere) ___ sempre le chiavi di casa.', a: [['perdo']], hint: 'perdere → io', explain: 'perdere → perdo（我总丢家门钥匙）。' },
        { q: 'Scusi, (Lei / chiudere) ___ la porta per piacere?', a: [['chiude']], hint: 'Lei 尊称 → 第三人称单数', explain: 'chiudere → chiude（劳驾关一下门好吗？）。' },
        { q: '(io / Vivere) ___ in Inghilterra da 4 anni.', a: [['vivo']], hint: 'vivere → io', explain: 'vivere → vivo（我在英国住了四年了）。' },
        { q: 'Se non (voi / mettere) ___ l’indirizzo corretto, il pacco non arriva.', a: [['mettete']], hint: 'mettere → voi', explain: 'mettere → mettete（如果你们不写对地址，包裹就到不了）。' },
        { q: 'Loro non (permettere) ___ al figlio di uscire la sera.', a: [['permettono']], hint: 'permettere → loro', explain: 'permettere → permettono（他们不允许儿子晚上出门）。' },
        { q: 'Noi (vivere) ___ in un appartamento.', a: [['viviamo']], hint: 'vivere → noi', explain: 'vivere → viviamo（我们住在一套公寓里）。' },
        { q: 'Paola (cadere) ___ spesso da cavallo.', a: [['cade']], hint: 'cadere → lei', explain: 'cadere → cade（保拉经常从马上摔下来）。' },
        { q: 'Alberto è un pittore e (vendere) ___ molti quadri.', a: [['vende']], hint: 'vendere → lui', explain: 'vendere → vende（阿尔贝托是画家，卖很多画）。' },
        { q: 'Noi (vedere) ___ molti film in lingua originale.', a: [['vediamo']], hint: 'vedere → noi', explain: 'vedere → vediamo（我们看很多原声电影）。' }
      ]
    },
    {
      id: '5-8', type: 'fill', title: 'Verbi in -ire · 填空', instruction: '用括号里 -ire 动词的现在时形式填空，注意 dormire 型与 -isc 型的区别。',
      items: [
        { q: 'Quale vino (Lei / preferire) ___? D’estate (io / preferire) ___ il bianco.', a: [['preferisce'], ['preferisco']], hint: 'preferire 是 -isc 型', explain: 'preferisce（您喜欢哪种酒？）/ preferisco（我喜欢白葡萄酒）。' },
        { q: 'L’aereo per Parigi (partire) ___ alle 18:30.', a: [['parte']], hint: 'partire 普通 -ire → -e', explain: 'partire → parte（去巴黎的飞机 18:30 起飞）。' },
        { q: 'A che ora (tu / finire) ___ di lavorare?', a: [['finisci']], hint: 'finire 是 -isc 型', explain: 'finire → finisci（你几点下班？）。' },
        { q: '(tu / Sentire) ___ questa musica?', a: [['senti']], hint: 'sentire 普通 -ire → -i', explain: 'sentire → senti（你听见这音乐吗？）。' },
        { q: 'Il concerto (finire) ___ fra un’ora.', a: [['finisce']], hint: 'finire 是 -isc 型', explain: 'finire → finisce（音乐会一小时后结束）。' },
        { q: 'Anna (dormire) ___ sempre troppo.', a: [['dorme']], hint: 'dormire 普通 -ire → -e', explain: 'dormire → dorme（安娜总是睡太多）。' },
        { q: 'Loro non (capire) ___ l’inglese.', a: [['capiscono']], hint: 'capire 是 -isc 型，loro → -iscono', explain: 'capire → capiscono（他们不懂英语）。' },
        { q: 'Oggi (offrire) ___ noi!', a: [['offriamo']], hint: 'offrire → noi', explain: 'offrire → offriamo（今天我们请客！）。' },
        { q: 'Oggi (io / pulire) ___ il bagno.', a: [['pulisco']], hint: 'pulire 是 -isc 型', explain: 'pulire → pulisco（今天我打扫浴室）。' },
        { q: 'A che ora (voi / partire) ___?', a: [['partite']], hint: 'partire → voi', explain: 'partire → partite（你们几点出发？）。' }
      ]
    },
    {
      id: '5-9', type: 'fill', title: '三组动词混合填空', instruction: '每句填入括号里动词的正确现在时形式，注意区分 -are / -ere / -ire。',
      items: [
        { q: 'Paola (vivere) ___ a Venezia e (lavorare) ___ in un negozio di abbigliamento.', a: [['vive'], ['lavora']], hint: 'vivere / lavorare → lei', explain: 'vive / lavora（保拉住在威尼斯，在一家服装店工作）。' },
        { q: 'Quando (io / studiare) ___, (io / ascoltare) ___ sempre la radio.', a: [['studio'], ['ascolto']], hint: 'io → -o', explain: 'studio / ascolto（我学习的时候总听收音机）。' },
        { q: 'Ornella e Luca (partire) ___ oggi per le vacanze. (Prendere) ___ il treno fino a Napoli e poi il traghetto fino a Ischia.', a: [['partono'], ['prendono']], hint: 'loro → -ono', explain: 'partono / prendono（奥尔内拉和卢卡今天出发度假，坐火车到那不勒斯再坐渡轮去伊斯基亚）。' },
        { q: 'Perché non (tu / pulire) ___ la cucina, quando (tu / mangiare) ___?', a: [['pulisci'], ['mangi']], hint: 'pulire 是 -isc 型 / mangiare 普通 -are', explain: 'pulisci / mangi（你吃完饭为什么不打扫厨房？）。' },
        { q: 'Voi (lavorare) ___ troppo.', a: [['lavorate']], hint: 'voi → -ate', explain: 'lavorare → lavorate（你们工作太辛苦了）。' },
        { q: 'Signor Fabi, se (preferire) ___ un appuntamento per la prossima settimana, sono libero martedì.', a: [['preferisce']], hint: 'Lei 尊称 → -isc 型第三人称', explain: 'preferire → preferisce（法比先生，如果您想约下周，我周二有空）。' },
        { q: 'Annalisa (giocare) ___ molto bene a tennis.', a: [['gioca']], hint: 'lei → -a', explain: 'giocare → gioca（安娜莉萨网球打得很好）。' },
        { q: 'Quando l’insegnante (parlare) ___ veloce, gli studenti non (capire) ___ quasi niente.', a: [['parla'], ['capiscono']], hint: 'parlare → lei / capire → loro（-isc 型）', explain: 'parla / capiscono（老师讲得快时，学生几乎什么都听不懂）。' },
        { q: 'Questo esercizio non (finire) ___ mai!', a: [['finisce']], hint: 'finire 是 -isc 型', explain: 'finire → finisce（这个练习永远做不完！）。' },
        { q: 'Signora, (vedere) ___ quella fontana? L’autobus (passare) ___ proprio là davanti.', a: [['vede'], ['passa']], hint: 'Lei 尊称 / lui（l’autobus）', explain: 'vede / passa（夫人，您看见那个喷泉了吗？公交车就从那前面经过）。' }
      ]
    },
    {
      id: '5-10', type: 'fill', title: '短文里的现在时动词 · 找原形', instruction: '下面是一段关于社交网络的短文。写出每个划线动词的现在时形式对应的动词不定式。',
      items: [
        { q: 'Chi non <b>conosce</b> Facebook? → ___', a: [['conoscere']], hint: '第三人称单数', explain: 'conosce → conoscere（认识），第三人称单数。' },
        { q: 'Voi <b>usate</b> questo social network? → ___', a: [['usare']], hint: '第二人称复数', explain: 'usate → usare（使用），第二人称复数。' },
        { q: 'Su Facebook <b>succedono</b> molti fatti strani. → ___', a: [['succedere']], hint: '第三人称复数', explain: 'succedono → succedere（发生），第三人称复数。' },
        { q: 'Due ragazzi <b>diventano</b> amici su Facebook. → ___', a: [['diventare']], hint: '第三人称复数', explain: 'diventano → diventare（成为），第三人称复数。' },
        { q: 'Dopo un po’ di mesi, <b>decidono</b> di incontrarsi. → ___', a: [['decidere']], hint: '第三人称复数', explain: 'decidono → decidere（决定），第三人称复数。' },
        { q: 'Ora <b>sono</b> felicemente sposati. → ___', a: [['essere']], hint: '不规则动词', explain: 'sono → essere（是），第一人称复数。' },
        { q: 'Un ragazzo italo-egiziano <b>cerca</b> e <b>trova</b> la madre. → ___ / ___', a: [['cercare'], ['trovare']], hint: '都是第三人称单数', explain: 'cerca → cercare（寻找）；trova → trovare（找到）。' },
        { q: 'Una donna <b>ritrova</b> dopo 8 anni il suo gatto. → ___', a: [['ritrovare']], hint: '第三人称单数', explain: 'ritrova → ritrovare（重新找到）。' },
        { q: 'Quando <b>legge</b> la pagina Facebook del WWF. → ___', a: [['leggere']], hint: '第三人称单数，-ere 不规则', explain: 'legge → leggere（读），第三人称单数。' },
        { q: 'Una classe di studenti <b>contatta</b> la maestra. → ___', a: [['contattare']], hint: '第三人称单数', explain: 'contatta → contattare（联系），第三人称单数。' }
      ]
    },
    {
      id: '5-11', type: 'fill', title: '猜人物 · 选对动词再猜身份', instruction: '先填入括号里动词的正确形式，再根据线索猜出这段自述说的是谁（答案放在最后一空，不提前显示）。',
      items: [
        { q: 'a. Sono italiano e (girare) ___ tutto il mondo per cantare, ma vivo in Italia. Gli italiani mi (conoscere) ___ e comprano i miei dischi. Mi chiamo Andrea, sono un tenore e (cantare) ___ molti tipi di musica.', a: [['giro'], ['conoscono'], ['canto']], hint: '都是第一/第三人称现在时', explain: 'giro / conoscono / canto（我周游世界唱歌，但住在意大利；意大利人认识我、买我的唱片；我叫安德烈，是男高音，唱很多种音乐）。' },
        { q: 'a. 这位男高音是谁？（名字首字母 A. B.）→ ___', a: [['Andrea Bocelli', 'andrea bocelli', 'Bocelli', 'bocelli']], hint: '意大利盲人男高音', explain: 'Andrea Bocelli（安德烈·波切利），意大利著名男高音。' },
        { q: 'b. Sono una persona molto importante. (abitare) ___ in un piccolo stato indipendente dentro l’Italia. La domenica molta gente (aspettare) ___ di vedermi quando parlo. Le guardie del mio stato (parlare) ___ tedesco perché sono tutte svizzere.', a: [['abito'], ['aspetta'], ['parlano']], hint: '注意 gente 是单数', explain: 'abito / aspetta / parlano（我是位重要人物，住在意大利境内一个独立小国；周日很多人等我讲话；我的卫兵说德语，因为他们都是瑞士人）。' },
        { q: 'b. 这位重要人物是谁？（两个字，首字母 I. P.）→ ___', a: [['Il Papa', 'il papa', 'Papa', 'papa']], hint: '住在梵蒂冈', explain: 'Il Papa（教宗），住在梵蒂冈城国，卫兵是瑞士近卫队。' },
        { q: 'c. Sono italiana, viaggio molto e vivo fra gli Stati Uniti e l’Italia. (Lavorare) ___ nella famosa casa di moda creata da mio fratello Gianni. Uomini e donne (indossare) ___ i vestiti che io disegno. Mi chiamo Donatella.', a: [['lavoro'], ['indossano']], hint: 'lavorare → io / indossare → loro', explain: 'lavoro / indossano（我是意大利人，在哥哥詹尼创立的著名时装屋工作；男女都穿我设计的服装；我叫多娜泰拉）。' },
        { q: 'c. 这位时装设计师是谁？（名字首字母 D. V.）→ ___', a: [['Donatella Versace', 'donatella versace', 'Versace', 'versace']], hint: '哥哥叫 Gianni', explain: 'Donatella Versace（多娜泰拉·范思哲），范思哲时装屋创始人詹尼·范思哲的妹妹。' }
      ]
    },
    {
      id: '5-12', type: 'fill', title: '猜城市 · 填动词看线索', instruction: '先填入动词的现在时形式，再从线索里猜出这座城市（答案放在每段最后一空，不提前显示）。',
      items: [
        { q: '1. In questa città gli abitanti (viaggiare) ___ con barche, vaporetto o a piedi e ogni anno a febbraio o a marzo (organizzare) ___ le bellissime feste in maschera. La città (ospitare) ___ un famoso Festival del Cinema e ogni due anni (allestire) ___ la Biennale d’Arte Moderna.', a: [['viaggiano'], ['organizzano'], ['ospita'], ['allestisce']], hint: 'viaggiare / organizzare → loro；ospitare / allestire → lei', explain: 'viaggiano / organizzano / ospita / allestisce（居民乘船、水上巴士或步行出行，每年二三月举办狂欢节，举办电影节和双年展）。' },
        { q: '1. Come si chiama? ___（首字母 E，末字母 Z）', a: [['Venezia', 'venezia']], hint: '水城、面具狂欢节、电影节', explain: 'Venezia（威尼斯）：建在水上的城市，以贡多拉、狂欢节和威尼斯电影节闻名。' },
        { q: '2. Quando (tu / visitare) ___ questa città trovi tante cose da vedere. Se (tu / decidere) ___ di girare il centro, (scoprire) ___ angoli particolari. Se (tu / camminare) ___ lungo il mare, (tu / vedere) ___ un vulcano famosissimo. A Natale devi visitare via San Gregorio Armeno, che in quel periodo (diventare) ___ una strada piena di artigiani che (vendere) ___ le statue del presepe. Gli abitanti (mangiare) ___ la vera pizza e (preparare) ___ il caffè più buono d’Italia.', a: [['visiti'], ['decidi'], ['scopri'], ['cammini'], ['vedi'], ['diventa'], ['vendono'], ['mangiano'], ['preparano']], hint: 'tu → -i；loro → -ano', explain: 'visiti / decidi / scopri / cammini / vedi / diventa / vendono / mangiano / preparano（有维苏威火山、圣诞街、正宗披萨和咖啡）。' },
        { q: '2. Come si chiama? ___（首字母 P）', a: [['Napoli', 'napoli']], hint: '火山、圣诞马槽街、披萨之乡', explain: 'Napoli（那不勒斯）：维苏威火山脚下，圣诞马槽街，正宗披萨和咖啡的发源地。' },
        { q: '3. È una piccola città della Basilicata. Gli abitanti (abitare) ___ in collina, in una zona con molte rocce. Quando i turisti (camminare) ___ fra i Sassi, (ammirare) ___ le antiche case scavate come grotte. Qui i turisti (visitare) ___ anche la cattedrale medievale. Non lontano dalla città (noi / trovare) ___ un bel castello, il Castello Tramontano.', a: [['abitano'], ['camminano'], ['ammirano'], ['visitano'], ['troviamo']], hint: 'loro → -ano；noi → -iamo', explain: 'abitano / camminano / ammirano / visitano / troviamo（巴西利卡塔大区，石头民居 Sassi，被列入世界遗产）。' },
        { q: '3. Come si chiama? ___（首字母 M，末字母 A）', a: [['Matera', 'matera']], hint: 'Sassi 石头城、世界遗产', explain: 'Matera（马泰拉）：以 Sassi 石头洞穴民居闻名，1993 年列入联合国教科文组织世界遗产。' }
      ]
    },
    {
      id: '5-13', type: 'fill', title: 'L’amica geniale · 短文填空', instruction: '读这段关于埃莱娜·费兰特的小说介绍，用括号里动词的现在时形式填空。',
      items: [
        { q: 'Nessuno (conoscere) ___ la vera identità di questa scrittrice.', a: [['conosce']], hint: 'nessuno → 第三人称单数', explain: 'conosce（没有人知道这位作家的真实身份）。' },
        { q: 'Alcuni (affermare) ___ che forse è un uomo.', a: [['affermano']], hint: 'alcuni → 第三人称复数', explain: 'affermano（有些人声称她可能是个男人）。' },
        { q: 'I romanzi (raccontare) ___ la storia di due donne, Elena e Raffaella.', a: [['raccontano']], hint: 'i romanzi → 第三人称复数', explain: 'raccontano（小说讲述了两个女人的故事）。' },
        { q: 'I romanzi (descrivere) ___ circa 60 anni della loro vita.', a: [['descrivono']], hint: 'descrivere → loro', explain: 'descrivono（描述了她们大约六十年的生活）。' },
        { q: 'Lenù (crescere) ___ in un quartiere della periferia di Napoli.', a: [['cresce']], hint: 'crescere → lei', explain: 'cresce（莉努在那不勒斯郊区的街区长大）。' },
        { q: 'Le due amiche (diventare) ___ grandi amiche.', a: [['diventano']], hint: 'diventare → loro', explain: 'diventano（两个女孩成了好朋友）。' },
        { q: 'Le loro vite però (cambiare) ___ molto negli anni.', a: [['cambiano']], hint: 'le vite → 第三人称复数', explain: 'cambiano（然而她们的生活在这些年里变化很大）。' },
        { q: 'Le due amiche (perdere) ___ i contatti.', a: [['perdono']], hint: 'perdere → loro', explain: 'perdono（两个朋友失去了联系）。' },
        { q: 'Nei romanzi (noi / leggere) ___ non solo le loro avventure.', a: [['leggiamo']], hint: 'leggere → noi', explain: 'leggiamo（在小说里我们不仅读到她们的冒险）。' },
        { q: 'Ma (noi / vedere) ___ anche la vita nell’Italia di quegli anni.', a: [['vediamo']], hint: 'vedere → noi', explain: 'vediamo（也看到那个年代意大利的生活）。' },
        { q: 'Questi romanzi (essere) ___ l’ispirazione per una famosa serie televisiva.', a: [['sono']], hint: 'essere → loro', explain: 'sono（这些小说是一部著名电视剧的灵感来源）。' }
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
