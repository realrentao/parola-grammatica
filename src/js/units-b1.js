/* Unità 16–25 · Livello B1 — Raccontare e argomentare */
window.GRAMMAR_UNITS = (window.GRAMMAR_UNITS || []).concat([
{
  id: 16, level: 'B1', titleIt: "L'imperfetto", titleZh: '未完成过去时', tagline: '过去的“背景画面”与“习惯动作”：描述、铺陈、回忆。',
  minutes: 24,
  objectives: ['掌握 -are / -ere / -ire 及 essere 的未完成过去时变位', '用未完成过去时描写背景、习惯和状态', '区分近过去时与未完成过去时，理解词义变化'],
  ruleSections: [
    {
      title: '形式：一套高度规则的词尾', it: 'Forme dell’imperfetto',
      blocks: [
        { type: 'p', html: '未完成过去时几乎没有不规则：<span class="it">-are</span> 动词用 <span class="it">-avo</span> 系列，<span class="it">-ere</span> 和 <span class="it">-ire</span> 动词都用 <span class="it">-evo / -ivo</span> 系列。只有 <span class="it">essere</span> 等少数动词需要特别记忆。' },
        { type: 'table', head: ['人称', 'parlare', 'credere', 'dormire', 'essere'], rows: [['io', 'parlavo', 'credevo', 'dormivo', 'ero'], ['tu', 'parlavi', 'credevi', 'dormivi', 'eri'], ['lui/lei', 'parlava', 'credeva', 'dormiva', 'era'], ['noi', 'parlavamo', 'credevamo', 'dormivamo', 'eravamo'], ['voi', 'parlavate', 'credevate', 'dormivate', 'eravate'], ['loro', 'parlavano', 'credevano', 'dormivano', 'erano']] },
        { type: 'p', html: '常见不规则：<span class="it">fare → facevo</span>；<span class="it">dire → dicevo</span>；<span class="it">bere → bevevo</span>；<span class="it">avere → avevo</span>；<span class="it">stare → stavo</span>；<span class="it">dare → davo</span>；<span class="it">venire → venivo</span>；<span class="it">volere → volevo</span>；<span class="it">potere → potevo</span>；<span class="it">sapere → sapevo</span>。' }
      ]
    },
    {
      title: '用法：背景、习惯、描写', it: 'Uso dell’imperfetto',
      blocks: [
        { type: 'ul', items: ['<b>背景与场景描写</b>：<span class="it">Era una bella giornata, il sole splendeva e tutti erano in piazza.</span>', '<b>过去的习惯动作</b>：<span class="it">Da bambino giocavo sempre a calcio.</span>（对比单次完成：<span class="it">Ieri ho giocato a calcio.</span>）', '<b>两个同时进行的动作</b>：<span class="it">Mentre leggevo, mia sorella guardava la TV.</span>', '<b>年龄、时间、天气</b>：<span class="it">Avevo dieci anni.</span> / <span class="it">Erano le tre.</span> / <span class="it">Faceva freddo.</span>', '<b>委婉请求</b>：<span class="it">Volevo chiederti un favore.</span>（我想请你帮个忙。）'] },
        { type: 'examples', items: [ { it: 'Da bambino abitavo in campagna e giocavo sempre all’aperto.', zh: '小时候我住在乡下，总是在户外玩。' }, { it: 'Mentre studiavo, il telefono ha squillato.', zh: '我正在学习时，电话响了。' }, { it: 'Com’era il tempo ieri? Faceva caldo.', zh: '昨天天气怎么样？很热。' } ] }
      ]
    },
    {
      title: '近过去时还是未完成过去时？', it: 'Passato prossimo o imperfetto',
      blocks: [
        { type: 'table', head: ['动词', '未完成过去时', '近过去时'], rows: [['conoscere', 'conoscevo = 那时认识', 'ho conosciuto = 认识了/结识了'], ['sapere', 'sapevo = 那时知道', 'ho saputo = 得知了'], ['volere', 'volevo = 当时想要', 'ho voluto = 决意要了'], ['potere', 'potevo = 当时能够', 'ho potuto = 设法做成了'], ['dovere', 'dovevo = 当时应该', 'ho dovuto = 不得不做了']] },
        { type: 'examples', items: [ { it: 'Conoscevo già Marco, ma l’ho incontrato per caso ieri.', zh: '我早就认识马尔科，但昨天是偶然遇到他的。' }, { it: 'Non sapevo che fossi italiano! L’ho saputo solo ora.', zh: '我不知道你是意大利人！我刚知道。' }, { it: 'Dovevo studiare, ma alla fine sono uscito con gli amici.', zh: '我本该学习，但最后还是和朋友出去了。' } ] },
        { type: 'note', html: '<b>判断口诀：</b>“正在铺背景/以前常这样/当时的状态” → 未完成过去时；“发生了一件、完成了、有明确次数” → 近过去时。两句话常配合：<span class="it">Stavo dormendo quando è arrivato il messaggio.</span>' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '重音都在倒数第二音节：par-là-vo, cre-dé-vo, dor-mì-vo。记住 essere 的四个不规则：ero, eri, era, erano（noi/voi 规则：eravamo, eravate）。' },
  exercises: [
    {
      id: '16-1', type: 'fill', title: '未完成过去时变位', instruction: '用括号中动词的未完成过去时填空。',
      items: [
        { q: 'Da bambino (io) ___ sempre in campagna. (abitare)', a: [['abitavo']], hint: 'io + -are', explain: 'abitare → abitavo。' },
        { q: 'Mentre (noi) ___ , il telefono ha squillato. (studiare)', a: [['studiavamo']], hint: 'noi + -are', explain: 'studiare → studiavamo。' },
        { q: 'Quando ero piccolo, ___ sempre freddo. (fare)', a: [['faceva']], hint: 'fare 不规则', explain: 'fare → faceva。' },
        { q: 'Loro ___ spesso al parco. (correre)', a: [['correvano']], hint: 'loro + -ere', explain: 'correre → correvano。' },
        { q: 'A quell’epoca tu non ___ la verità. (sapere)', a: [['sapevi']], hint: 'sapere 不规则', explain: 'sapere → sapevi。' },
        { q: 'Io ___ dieci anni e mia sorella ne aveva otto. (avere)', a: [['avevo']], hint: 'avere 不规则', explain: 'avere → avevo。' }
      ]
    },
    {
      id: '16-2', type: 'choice', title: '近过去时还是未完成过去时？', instruction: '根据语境选择正确的时态。',
      items: [
        { q: 'Ieri sera ___ una pizza con i miei amici.', options: ['ho mangiato', 'mangiavo', 'mangio'], a: 0, explain: '昨晚的一次完成动作 → 近过去时。' },
        { q: 'Da bambino ___ sempre in campagna.', options: ['abitavo', 'ho abitato', 'abito'], a: 0, explain: '过去的习惯 → 未完成过去时。' },
        { q: 'Mentre ___ , è arrivato Marco.', options: ['studiavo', 'ho studiato', 'studio'], a: 0, explain: '正在进行的背景动作 → 未完成过去时。' },
        { q: 'Quando ero piccolo, ___ paura del buio.', options: ['avevo', 'ho avuto', 'ho'], a: 0, explain: '过去的状态 → 未完成过去时。' },
        { q: 'Ieri ___ Marco in centro: non lo vedevo da anni!', options: ['ho incontrato', 'incontravo', 'incontravo, '], a: 0, explain: '一次具体的相遇 → 近过去时。' },
        { q: 'Non ___ che il museo fosse chiuso, quindi siamo andati lo stesso.', options: ['sapevo', 'ho saputo', 'so'], a: 0, explain: '“当时不知道” → sapevo；ho saputo 是“得知了”。' }
      ]
    },
    {
      id: '16-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '我正在学习时，电话响了。', a: 'Mentre studiavo, il telefono ha squillato.', tokens: ['studiavo,', 'il', 'telefono', 'ha', 'squillato.', 'Mentre'], explain: 'Mentre + 未完成过去时表示背景动作；ha squillato 是突然发生的完成动作。' },
        { zh: '我小时候住在乡下。', a: 'Da bambino abitavo in campagna.', tokens: ['bambino', 'abitavo', 'in', 'campagna.', 'Da'], explain: '过去习惯用未完成过去时。' }
      ]
    }
  ],
  quiz: [
    { q: "Quando era giovane, Marco ___ molto sport.", options: ["faceva", "ha fatto", "fa"], a: 0, explain: "过去的习惯 → faceva。" },
    { q: "Ieri sera ___ al cinema con Anna.", options: ["sono andato", "andavo", "vado"], a: 0, explain: "一次完成动作 → 近过去时。" },
    { q: "Mentre dormivo, qualcuno ___ alla porta.", options: ["ha bussato", "bussava", "bussa"], a: 0, explain: "打断背景的完成动作 → 近过去时。" },
    { q: "Da piccola mia sorella ___ sempre i capelli lunghi.", a: [["aveva"]], explain: "过去的状态/外貌描写 → 未完成过去时 aveva。", type: 'fill' },
    { q: "Mentre ___ , è arrivato Marco.", options: ["studiavo", "ho studiato", "studio"], a: 0, explain: "正在进行的背景动作 → 未完成过去时。" },
    { q: "Da bambino ___ sempre in campagna.", options: ["abitavo", "ho abitato", "abito"], a: 0, explain: "过去的习惯 → 未完成过去时。" },
    { q: "选出意大利语「Mentre studiavo, il telefono ha squillato.」的正确中文意思", options: ["我本该学习，但最后还是和朋友出去了。", "我正在学习时，电话响了。", "我不知道你是意大利人！我刚知道。", "小时候我住在乡下，总是在户外玩。"], a: 1, explain: "Mentre studiavo, il telefono ha squillato. = 我正在学习时，电话响了。" },
    { q: "A quell’epoca tu non ___ la verità. (sapere)", a: [["sapevi"]], explain: "sapere → sapevi。", type: 'fill' },
    { q: "选出意大利语「Da bambino abitavo in campagna e giocavo sempre all’aperto.」的正确中文意思", options: ["我早就认识马尔科，但昨天是偶然遇到他的。", "我不知道你是意大利人！我刚知道。", "昨天天气怎么样？很热。", "小时候我住在乡下，总是在户外玩。"], a: 3, explain: "Da bambino abitavo in campagna e giocavo sempre all’aperto. = 小时候我住在乡下，总是在户外玩。" },
    { q: "选出与中文「昨天天气怎么样？很热。」对应的意大利语", options: ["Da bambino abitavo in campagna e giocavo sempre all’aperto.", "Conoscevo già Marco, ma l’ho incontrato per caso ieri.", "Com’era il tempo ieri? Faceva caldo.", "Dovevo studiare, ma alla fine sono uscito con gli amici."], a: 2, explain: "Com’era il tempo ieri? Faceva caldo. = 昨天天气怎么样？很热。" },
    { q: "Quando ero piccolo, ___ paura del buio.", options: ["avevo", "ho avuto", "ho"], a: 0, explain: "过去的状态 → 未完成过去时。" },
    { q: "Da bambino (io) ___ sempre in campagna. (abitare)", a: [["abitavo"]], explain: "abitare → abitavo。", type: 'fill' },
    { q: "Mentre (noi) ___ , il telefono ha squillato. (studiare)", a: [["studiavamo"]], explain: "studiare → studiavamo。", type: 'fill' },
    { q: "选出意大利语「Dovevo studiare, ma alla fine sono uscito con gli amici.」的正确中文意思", options: ["昨天天气怎么样？很热。", "我本该学习，但最后还是和朋友出去了。", "我不知道你是意大利人！我刚知道。", "小时候我住在乡下，总是在户外玩。"], a: 1, explain: "Dovevo studiare, ma alla fine sono uscito con gli amici. = 我本该学习，但最后还是和朋友出去了。" },
    { q: "选出与中文「我本该学习，但最后还是和朋友出去了。」对应的意大利语", options: ["Non sapevo che fossi italiano! L’ho saputo solo ora.", "Conoscevo già Marco, ma l’ho incontrato per caso ieri.", "Com’era il tempo ieri? Faceva caldo.", "Dovevo studiare, ma alla fine sono uscito con gli amici."], a: 3, explain: "Dovevo studiare, ma alla fine sono uscito con gli amici. = 我本该学习，但最后还是和朋友出去了。" },
    { q: "选出意大利语「Conoscevo già Marco, ma l’ho incontrato per caso ieri.」的正确中文意思", options: ["我不知道你是意大利人！我刚知道。", "我正在学习时，电话响了。", "我早就认识马尔科，但昨天是偶然遇到他的。", "小时候我住在乡下，总是在户外玩。"], a: 2, explain: "Conoscevo già Marco, ma l’ho incontrato per caso ieri. = 我早就认识马尔科，但昨天是偶然遇到他的。" },
    { q: "Ieri ___ Marco in centro: non lo vedevo da anni!", options: ["ho incontrato", "incontravo", "incontravo, "], a: 0, explain: "一次具体的相遇 → 近过去时。" },
    { q: "选出与中文「我正在学习时，电话响了。」对应的意大利语", options: ["Conoscevo già Marco, ma l’ho incontrato per caso ieri.", "Com’era il tempo ieri? Faceva caldo.", "Dovevo studiare, ma alla fine sono uscito con gli amici.", "Mentre studiavo, il telefono ha squillato."], a: 3, explain: "Mentre studiavo, il telefono ha squillato. = 我正在学习时，电话响了。" },
    { q: "___ studiavo, il telefono ha squillato.（我正在学习时，电话响了。）", a: [["Mentre"]], explain: "完整句子：Mentre studiavo, il telefono ha squillato.", type: 'fill' },
    { q: "选出意大利语「Com’era il tempo ieri? Faceva caldo.」的正确中文意思", options: ["我本该学习，但最后还是和朋友出去了。", "我不知道你是意大利人！我刚知道。", "我正在学习时，电话响了。", "昨天天气怎么样？很热。"], a: 3, explain: "Com’era il tempo ieri? Faceva caldo. = 昨天天气怎么样？很热。" }
  ]
},
{
  id: 17, level: 'B1', titleIt: 'Pronomi combinati', titleZh: '组合代词', tagline: '“把它给我”“请把它告诉我们”：两个代词叠在一起时怎么变？',
  minutes: 22,
  objectives: ['掌握 me lo, gliela, ce li, ve le 等组合形式', '理解 glielo / gliela 的构成与用法', '在近过去时中正确处理分词与直接宾语的配合'],
  ruleSections: [
    {
      title: '组合表：间接 + 直接', it: 'Pronomi indiretti + pronomi diretti',
      blocks: [
        { type: 'p', html: '当间接宾语代词（<span class="it">mi, ti, gli, le, ci, vi, gli</span>）和直接宾语代词（<span class="it">lo, la, li, le</span>）同时出现时，间接代词在前。规则：<b>mi → me，ti → te，ci → ce，vi → ve，gli/le → glie-</b>，再加 <span class="it">lo/la/li/le</span>（<span class="it">glielo, gliela, glieli, gliele</span> 连写）。' },
        { type: 'table', head: ['', 'lo', 'la', 'li', 'le'], rows: [['a me', 'me lo', 'me la', 'me li', 'me le'], ['a te', 'te lo', 'te la', 'te li', 'te le'], ['a lui / a lei / a Lei', 'glielo', 'gliela', 'glieli', 'gliele'], ['a noi', 'ce lo', 'ce la', 'ce li', 'ce le'], ['a voi', 've lo', 've la', 've li', 've le'], ['a loro', 'glielo', 'gliela', 'glieli', 'gliele']] },
        { type: 'examples', items: [ { it: 'Il libro? Me lo presti?', zh: '那本书？你能借给我吗？' }, { it: 'Le chiavi? Gliele ho date ieri.', zh: '钥匙？我昨天就给她了。' }, { it: 'I biglietti? Ve li mando subito.', zh: '票？我马上发给你们。' }, { it: 'Questa foto? Ce la mostra domani.', zh: '这张照片？他明天给我们看。' } ] }
      ]
    },
    {
      title: '位置、配合与 glielo', it: 'Posizione e accordo',
      blocks: [
        { type: 'ul', items: ['<b>变位动词前</b>：<span class="it">Me lo dai?</span>（你能给我吗？）<span class="it">Non glielo dico.</span>（我不告诉他。）', '<b>不定式可连写</b>：<span class="it">Voglio regalarglielo.</span>（我想把它送给他。）<span class="it">Puoi dirmelo?</span>（你能告诉我吗？）', '<b>近过去时配合直接宾语</b>：<span class="it">Me li ha dati.</span>（他把它们给我了。）<span class="it">Gliela ho comprata.</span>（我给她买了它。）', '<b>肯定命令式 tu / noi / voi 连写</b>：<span class="it">Dammelo!</span>（把它给我！）<span class="it">Diteglielo!</span>（告诉他！）', '<b>否定 tu 命令式代词前置</b>：<span class="it">Non dirmelo!</span>（别告诉我！）'] },
        { type: 'examples', items: [ { it: 'Perché non me lo hai detto prima?', zh: '你为什么之前不告诉我？' }, { it: 'Glieli ho portati io, non preoccuparti.', zh: '我自己把它们带给他了，别担心。' }, { it: 'Signora, gliela spiego subito.', zh: '女士，我马上给您解释。' } ] },
        { type: 'note', html: '<b>自反 + 直接宾语：</b><span class="it">mi lavo le mani → me le lavo</span>（我洗它们，即洗手）；<span class="it">si mette il cappotto → se lo mette</span>（他穿上它）。规则与组合代词相同。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '记一条变形链：mi → me，ti → te，ci → ce，vi → ve，gli/le → glie。然后看直接宾语是 lo / la / li / le 中哪一个，拼在一起；再按近过去时规则让分词与 lo/la/li/le 保持一致。' },
  exercises: [
    {
      id: '17-1', type: 'fill', title: '合成一个词', instruction: '把括号中的两个代词合成正确的组合代词。',
      items: [
        { q: 'Il libro? ___ presti? (a me + lo)', a: [['me lo']], hint: 'mi → me', explain: 'a me + lo → me lo。' },
        { q: 'Le chiavi? ___ restituisco domani. (a te + le)', a: [['te le']], hint: 'ti → te', explain: 'a te + le → te le。' },
        { q: 'Il regalo? ___ do a Marta. (a lei + lo)', a: [['glielo']], hint: 'gli/le + lo 连写', explain: 'a lei + lo → glielo。' },
        { q: 'I biglietti? ___ compro io. (a voi + li)', a: [['ve li']], hint: 'vi → ve', explain: 'a voi + li → ve li。' },
        { q: 'La verità? ___ dico subito. (a lui + la)', a: [['gliela']], hint: 'glie- + la', explain: 'a lui + la → gliela。' },
        { q: 'Le foto? ___ manda il fotografo. (a noi + le)', a: [['ce le']], hint: 'ci → ce', explain: 'a noi + le → ce le。' }
      ]
    },
    {
      id: '17-2', type: 'choice', title: '位置与配合', instruction: '选择正确的形式。',
      items: [
        { q: 'Hai comprato il regalo per Anna? Sì, ___ già comprato.', options: ['gliel’ho', 'le l’ho', 'glielo ho'], a: 0, explain: 'glielo + ho → gliel’ho（元音省音）；regalo 阳性单数，compraio → comprato。' },
        { q: 'Le riviste? ___ presto a Lucia.', options: ['Gliele presto', 'Glieli presto', 'Le glie presto'], a: 0, explain: 'riviste 阴性复数 → gliele。' },
        { q: 'I libri? ___ ha dati Marco.', options: ['Me li', 'Mi li', 'Me ne'], a: 0, explain: 'a me + li → me li；dati 与 li 一致。' },
        { q: 'Vuoi dirmi la verità? Sì, voglio ___.', options: ['dirtela', 'dirti la', 'dirmela'], a: 0, explain: 'a te + la → te la，与 dire 不定式连写：dirtela。' },
        { q: 'Questa foto è bellissima! ___ mostri?', options: ['Ce la', 'Ci la', 'Ce le'], a: 0, explain: 'a noi + la → ce la。' },
        { q: 'Non ___ dire! È un segreto.', options: ['glielo', 'gliela', 'glieli'], a: 0, explain: 'dire qualcosa a lui → glielo；Non glielo dire!。' }
      ]
    },
    {
      id: '17-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '你为什么之前不告诉我？', a: 'Perché non me lo hai detto prima?', tokens: ['non', 'me', 'lo', 'hai', 'detto', 'prima?', 'Perché'], explain: 'me lo 在助动词前；dire → detto。' },
        { zh: '我把它们带给他了，别担心。', a: 'Glieli ho portati io, non preoccuparti.', tokens: ['ho', 'portati', 'io,', 'non', 'preoccuparti.', 'Glieli'], explain: 'glieli 与 portati 一致（阳性复数）。' }
      ]
    }
  ],
  quiz: [
    { q: "La pizza? ___ mangio io, non preoccuparti.", options: ["Me la", "Mi la", "Me lo"], a: 0, explain: "a me + la → me la。" },
    { q: "Hai dato le chiavi a Marco? Sì, ___ date.", options: ["gliele ho", "glielo ho", "glieli ho"], a: 0, explain: "chiavi 阴性复数 → gliele；分词 date 一致。" },
    { q: "I documenti? ___ porta tu?", options: ["Ce li", "Ci li", "Ce le"], a: 0, explain: "a noi + li → ce li。" },
    { q: "Vuoi spiegarmi la regola? Sì, voglio ___. (spiegare + a me + la)", a: [["spiegartela"]], explain: "a te + la → te la；与 spiegare 连写时 te → te：spiegartela。", type: 'fill' },
    { q: "选出与中文「票？我马上发给你们。」对应的意大利语", options: ["Glieli ho portati io, non preoccuparti.", "I biglietti? Ve li mando subito.", "Il libro? Me lo presti?", "Perché non me lo hai detto prima?"], a: 1, explain: "I biglietti? Ve li mando subito. = 票？我马上发给你们。" },
    { q: "___ ho portati io, non preoccuparti.（我把它们带给他了，别担心。）", a: [["Glieli"]], explain: "完整句子：Glieli ho portati io, non preoccuparti.", type: 'fill' },
    { q: "Questa foto è bellissima! ___ mostri?", options: ["Ce la", "Ci la", "Ce le"], a: 0, explain: "a noi + la → ce la。" },
    { q: "选出与中文「这张照片？他明天给我们看。」对应的意大利语", options: ["Le chiavi? Gliele ho date ieri.", "I biglietti? Ve li mando subito.", "Il libro? Me lo presti?", "Questa foto? Ce la mostra domani."], a: 3, explain: "Questa foto? Ce la mostra domani. = 这张照片？他明天给我们看。" },
    { q: "选出与中文「女士，我马上给您解释。」对应的意大利语", options: ["Le chiavi? Gliele ho date ieri.", "Glieli ho portati io, non preoccuparti.", "Signora, gliela spiego subito.", "Questa foto? Ce la mostra domani."], a: 2, explain: "Signora, gliela spiego subito. = 女士，我马上给您解释。" },
    { q: "Le chiavi? ___ restituisco domani. (a te + le)", a: [["te le"]], explain: "a te + le → te le。", type: 'fill' },
    { q: "Vuoi dirmi la verità? Sì, voglio ___.", options: ["dirtela", "dirti la", "dirmela"], a: 0, explain: "a te + la → te la，与 dire 不定式连写：dirtela。" },
    { q: "选出与中文「钥匙？我昨天就给她了。」对应的意大利语", options: ["Perché non me lo hai detto prima?", "Signora, gliela spiego subito.", "Le chiavi? Gliele ho date ieri.", "Glieli ho portati io, non preoccuparti."], a: 2, explain: "Le chiavi? Gliele ho date ieri. = 钥匙？我昨天就给她了。" },
    { q: "选出意大利语「Signora, gliela spiego subito.」的正确中文意思", options: ["女士，我马上给您解释。", "钥匙？我昨天就给她了。", "那本书？你能借给我吗？", "这张照片？他明天给我们看。"], a: 0, explain: "Signora, gliela spiego subito. = 女士，我马上给您解释。" },
    { q: "I biglietti? ___ compro io. (a voi + li)", a: [["ve li"]], explain: "a voi + li → ve li。", type: 'fill' },
    { q: "Le foto? ___ manda il fotografo. (a noi + le)", a: [["ce le"]], explain: "a noi + le → ce le。", type: 'fill' },
    { q: "选出与中文「你为什么之前不告诉我？」对应的意大利语", options: ["Signora, gliela spiego subito.", "Perché non me lo hai detto prima?", "Questa foto? Ce la mostra domani.", "Le chiavi? Gliele ho date ieri."], a: 1, explain: "Perché non me lo hai detto prima? = 你为什么之前不告诉我？" },
    { q: "选出意大利语「Perché non me lo hai detto prima?」的正确中文意思", options: ["你为什么之前不告诉我？", "那本书？你能借给我吗？", "女士，我马上给您解释。", "这张照片？他明天给我们看。"], a: 0, explain: "Perché non me lo hai detto prima? = 你为什么之前不告诉我？" },
    { q: "选出意大利语「I biglietti? Ve li mando subito.」的正确中文意思", options: ["票？我马上发给你们。", "钥匙？我昨天就给她了。", "女士，我马上给您解释。", "我自己把它们带给他了，别担心。"], a: 0, explain: "I biglietti? Ve li mando subito. = 票？我马上发给你们。" },
    { q: "Non ___ dire! È un segreto.", options: ["glielo", "gliela", "glieli"], a: 0, explain: "dire qualcosa a lui → glielo；Non glielo dire!。" },
    { q: "La verità? ___ dico subito. (a lui + la)", a: [["gliela"]], explain: "a lui + la → gliela。", type: 'fill' }
  ]
},
{
  id: 18, level: 'B1', titleIt: 'Condizionale', titleZh: '条件式', tagline: 'vorrei, potresti, avrei voluto……让请求更礼貌，让假设更委婉。',
  minutes: 24,
  objectives: ['掌握条件式现在时的规则与不规则词干', '用条件式表达礼貌请求、愿望和建议', '掌握条件式过去时的构成与“未实现的过去”'],
  ruleSections: [
    {
      title: '条件式现在时：词干 + 词尾', it: 'Condizionale semplice',
      blocks: [
        { type: 'p', html: '条件式现在时由<b>将来时词干</b>加词尾构成。规则动词：<span class="it">-are → -erei</span>（parlerei），<span class="it">-ere → -erei</span>（crederei），<span class="it">-ire → -irei</span>（dormirei）。词尾统一为：<span class="it">-ei, -esti, -ebbe, -emmo, -este, -ebbero</span>。' },
        { type: 'table', head: ['人称', 'parlare', 'prendere', 'dormire', 'essere / avere'], rows: [['io', 'parlerei', 'prenderei', 'dormirei', 'sarei / avrei'], ['tu', 'parleresti', 'prenderesti', 'dormiresti', 'saresti / avresti'], ['lui/lei', 'parlerebbe', 'prenderebbe', 'dormirebbe', 'sarebbe / avrebbe'], ['noi', 'parleremmo', 'prenderemmo', 'dormiremmo', 'saremmo / avremmo'], ['voi', 'parlereste', 'prendereste', 'dormireste', 'sareste / avreste'], ['loro', 'parlerebbero', 'prenderebbero', 'dormirebbero', 'sarebbero / avrebbero']] },
        { type: 'p', html: '常见不规则词干：<span class="it">andare → andrei</span>；<span class="it">venire → verrei</span>；<span class="it">fare → farei</span>；<span class="it">dire → direi</span>；<span class="it">potere → potrei</span>；<span class="it">volere → vorrei</span>；<span class="it">dovere → dovrei</span>；<span class="it">sapere → saprei</span>；<span class="it">stare → starei</span>；<span class="it">dare → darei</span>；<span class="it">bere → berrei</span>；<span class="it">vedere → vedrei</span>；<span class="it">rimanere → rimarrei</span>。' }
      ]
    },
    {
      title: '条件式的用法', it: 'Uso del condizionale',
      blocks: [
        { type: 'ul', items: ['<b>礼貌请求</b>：<span class="it">Vorrei un caffè.</span>（我想要杯咖啡。）<span class="it">Potresti aiutarmi?</span>（你能帮我吗？）<span class="it">Mi diresti dov’è la stazione?</span>', '<b>建议</b>：<span class="it">Dovresti riposare di più.</span>（你应该多休息。）<span class="it">Faresti meglio a studiare.</span>', '<b>愿望</b>：<span class="it">Mi piacerebbe vivere in Italia.</span>（我很想住在意大利。）', '<b>假设句的主句</b>（第 28 单元）：<span class="it">Se avessi tempo, viaggerei di più.</span>', '<b>传闻/不确定</b>：<span class="it">Secondo lui, sarebbe un buon ristorante.</span>（据他说，这是家不错的餐厅。）'] },
        { type: 'examples', items: [ { it: 'Scusi, potrei parlare con il direttore?', zh: '打扰一下，我能和经理谈谈吗？' }, { it: 'Mi piacerebbe visitare la Sicilia in primavera.', zh: '我很想在春天去西西里岛。' }, { it: 'Che cosa prenderesti? — Io prenderei il risotto.', zh: '你点什么？——我要烩饭。' } ] }
      ]
    },
    {
      title: '条件式过去时：没实现的过去', it: 'Condizionale composto',
      blocks: [
        { type: 'p', html: '条件式过去时 = <b>avere 或 essere 的条件式现在时 + 过去分词</b>：<span class="it">avrei parlato, avresti preso, sarebbe andato/a, saremmo rimasti</span>。它表示“本来会……/本来想……（但没能）”，或对过去的推测。' },
        { type: 'examples', items: [ { it: 'Avrei voluto venire, ma non ho potuto.', zh: '我本来想来，但没能来。' }, { it: 'Avresti dovuto studiare di più.', zh: '你本应该多学习的。' }, { it: 'Sarei andato volentieri al mare, ma pioveva.', zh: '我本来很想去海边，但当时在下雨。' }, { it: 'Secondo me, è stato lui: avrebbe detto una bugia.', zh: '我觉得是他：他可能说了谎。' } ] },
        { type: 'note', html: '<b>与近过去时对比：</b><span class="it">Non sono venuto</span>（我没来，事实）；<span class="it">Non sarei venuto</span>（我本来不会来/语境中假设没来）。<span class="it">Ho dovuto studiare</span>（我不得不学了）；<span class="it">Avrei dovuto studiare</span>（我本该学，却没学）。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '条件式词尾都是“-ei, -esti, -ebbe, -emmo, -este, -ebbero”，和将来时只差一个字母（-ò → -ei 等）。先记四个最高频的不规则：vorrei, potrei, dovrei, sarei。“本来想/本该”就用 avrei/sarei + 分词。' },
  exercises: [
    {
      id: '18-1', type: 'fill', title: '条件式现在时', instruction: '用括号中动词的条件式现在时填空。',
      items: [
        { q: 'Scusi, (volere) ___ un caffè.', a: [['vorrei']], hint: 'volere 不规则', explain: 'volere → vorrei。' },
        { q: '(potere) ___ ripetere più lentamente?', a: [['potresti']], hint: 'tu + potere', explain: 'potere → potresti。' },
        { q: 'Noi (andare) ___ volentieri al mare.', a: [['andremmo']], hint: 'andare → andr-', explain: 'andare → andremmo。' },
        { q: 'Loro (fare) ___ meglio a partire prima.', a: [['farebbero']], hint: 'fare → far-', explain: 'fare → farebbero。' },
        { q: 'Tu (dovere) ___ riposare di più.', a: [['dovresti']], hint: 'dovere 不规则', explain: 'dovere → dovresti。' },
        { q: 'Mi (piacere) ___ vivere in Italia.', a: [['piacerebbe']], hint: 'piacere 第三人称单数', explain: 'piacere → piacerebbe。' }
      ]
    },
    {
      id: '18-2', type: 'choice', title: '选对形式', instruction: '选择正确的条件式形式。',
      items: [
        { q: 'Se potessi, ___ in Italia tutto l’anno.', options: ['vivrei', 'vivrò', 'vivevo'], a: 0, explain: '假设句主句用条件式：vivrei。' },
        { q: 'Scusi, ___ dirmi dov’è la posta?', options: ['saprebbe', 'sa', 'saprà'], a: 0, explain: '礼貌请求用条件式：Saprebbe dirmi…?。' },
        { q: '___ venire alla festa, ma ero malato.', options: ['Sarei voluto', 'Avrei voluto', 'Volevo'], a: 0, explain: 'volere 用 avere 作助动词：Avrei voluto venire。' },
        { q: 'Secondo me, loro ___ già partiti.', options: ['sarebbero', 'avrebbero', 'erano'], a: 0, explain: 'partire 用 essere：sarebbero partiti（推测）。' },
        { q: 'Tu che cosa ___ ? — Io prenderei il pesce.', options: ['prenderesti', 'prendi', 'prenderai'], a: 0, explain: '点餐时委婉表达选择：prenderesti。' }
      ]
    },
    {
      id: '18-3', type: 'fill', title: '条件式过去时', instruction: '用括号中动词的条件式过去时填空。',
      items: [
        { q: 'Io ___ ___ volentieri, ma non ho potuto. (venire)', a: [['sarei'], ['venuto']], hint: 'venire 用 essere；注意主语性别', explain: 'Sarei venuto（男）/ Sarei venuta（女）。' },
        { q: 'Tu ___ ___ di più. (studiare)', a: [['avresti'], ['studiato']], hint: 'studiare 用 avere', explain: 'Avresti studiato di più。' },
        { q: 'Loro non ___ ___ il regalo. (gradire)', a: [['avrebbero'], ['gradito']], hint: 'gradire 用 avere', explain: 'Non avrebbero gradito il regalo。' },
        { q: 'Noi ___ ___ prima. (partire)', a: [['saremmo'], ['partiti']], hint: 'partire 用 essere', explain: 'Saremmo partiti prima。' }
      ]
    }
  ],
  quiz: [
    { q: "Scusi, ___ aiutarmi?", options: ["potrebbe", "può", "potrà"], a: 0, explain: "委婉请求用条件式 potrebbe。" },
    { q: "Se avessi tempo, ___ di più.", options: ["viaggerei", "viaggerò", "viaggiavo"], a: 0, explain: "假设句主句用条件式。" },
    { q: "Non ___ venire, ma ho perso il treno.", options: ["sarei voluto", "avrei voluto", "volevo"], a: 0, explain: "volere 用 avrei voluto。" },
    { q: "Tu ___ ___ prima. (arrivare, 条件式过去时)", a: [["saresti"],["arrivato","arrivata"]], explain: "arrivare 用 essere：saresti arrivato/a。", type: 'fill' },
    { q: "选出意大利语「Avresti dovuto studiare di più.」的正确中文意思", options: ["打扰一下，我能和经理谈谈吗？", "你点什么？——我要烩饭。", "你本应该多学习的。", "我本来很想去海边，但当时在下雨。"], a: 2, explain: "Avresti dovuto studiare di più. = 你本应该多学习的。" },
    { q: "Scusi, ___ dirmi dov’è la posta?", options: ["saprebbe", "sa", "saprà"], a: 0, explain: "礼貌请求用条件式：Saprebbe dirmi…?。" },
    { q: "选出与中文「你点什么？——我要烩饭。」对应的意大利语", options: ["Secondo me, è stato lui: avrebbe detto una bugia.", "Mi piacerebbe visitare la Sicilia in primavera.", "Che cosa prenderesti? — Io prenderei il risotto.", "Avrei voluto venire, ma non ho potuto."], a: 2, explain: "Che cosa prenderesti? — Io prenderei il risotto. = 你点什么？——我要烩饭。" },
    { q: "选出与中文「我很想在春天去西西里岛。」对应的意大利语", options: ["Sarei andato volentieri al mare, ma pioveva.", "Scusi, potrei parlare con il direttore?", "Che cosa prenderesti? — Io prenderei il risotto.", "Mi piacerebbe visitare la Sicilia in primavera."], a: 3, explain: "Mi piacerebbe visitare la Sicilia in primavera. = 我很想在春天去西西里岛。" },
    { q: "(potere) ___ ripetere più lentamente?", a: [["potresti"]], explain: "potere → potresti。", type: 'fill' },
    { q: "选出意大利语「Che cosa prenderesti? — Io prenderei il risotto.」的正确中文意思", options: ["打扰一下，我能和经理谈谈吗？", "我本来很想去海边，但当时在下雨。", "你点什么？——我要烩饭。", "我本来想来，但没能来。"], a: 2, explain: "Che cosa prenderesti? — Io prenderei il risotto. = 你点什么？——我要烩饭。" },
    { q: "选出与中文「我本来很想去海边，但当时在下雨。」对应的意大利语", options: ["Che cosa prenderesti? — Io prenderei il risotto.", "Avrei voluto venire, ma non ho potuto.", "Avresti dovuto studiare di più.", "Sarei andato volentieri al mare, ma pioveva."], a: 3, explain: "Sarei andato volentieri al mare, ma pioveva. = 我本来很想去海边，但当时在下雨。" },
    { q: "选出意大利语「Scusi, potrei parlare con il direttore?」的正确中文意思", options: ["我本来想来，但没能来。", "你本应该多学习的。", "打扰一下，我能和经理谈谈吗？", "我觉得是他：他可能说了谎。"], a: 2, explain: "Scusi, potrei parlare con il direttore? = 打扰一下，我能和经理谈谈吗？" },
    { q: "Tu (dovere) ___ riposare di più.", a: [["dovresti"]], explain: "dovere → dovresti。", type: 'fill' },
    { q: "Loro non ___ ___ il regalo. (gradire)", a: [["avrebbero"],["gradito"]], explain: "Non avrebbero gradito il regalo。", type: 'fill' },
    { q: "Tu ___ ___ di più. (studiare)", a: [["avresti"],["studiato"]], explain: "Avresti studiato di più。", type: 'fill' },
    { q: "选出意大利语「Mi piacerebbe visitare la Sicilia in primavera.」的正确中文意思", options: ["你点什么？——我要烩饭。", "我本来很想去海边，但当时在下雨。", "你本应该多学习的。", "我很想在春天去西西里岛。"], a: 3, explain: "Mi piacerebbe visitare la Sicilia in primavera. = 我很想在春天去西西里岛。" },
    { q: "Scusi, (volere) ___ un caffè.", a: [["vorrei"]], explain: "volere → vorrei。", type: 'fill' },
    { q: "___ venire alla festa, ma ero malato.", options: ["Sarei voluto", "Avrei voluto", "Volevo"], a: 0, explain: "volere 用 avere 作助动词：Avrei voluto venire。" },
    { q: "选出意大利语「Sarei andato volentieri al mare, ma pioveva.」的正确中文意思", options: ["我觉得是他：他可能说了谎。", "我很想在春天去西西里岛。", "我本来很想去海边，但当时在下雨。", "你本应该多学习的。"], a: 2, explain: "Sarei andato volentieri al mare, ma pioveva. = 我本来很想去海边，但当时在下雨。" },
    { q: "选出与中文「我本来想来，但没能来。」对应的意大利语", options: ["Secondo me, è stato lui: avrebbe detto una bugia.", "Avrei voluto venire, ma non ho potuto.", "Scusi, potrei parlare con il direttore?", "Mi piacerebbe visitare la Sicilia in primavera."], a: 1, explain: "Avrei voluto venire, ma non ho potuto. = 我本来想来，但没能来。" }
  ]
},
{
  id: 19, level: 'B1', titleIt: 'Avverbi', titleZh: '副词', tagline: '-mente 副词、时间副词和否定搭配：让句子更精确、更地道。',
  minutes: 20,
  objectives: ['掌握 -mente 副词的构成', '记住常用时间、频率、方式副词', '正确使用 già, ancora, mai, non… più 等搭配'],
  ruleSections: [
    {
      title: '-mente 副词与不规则副词', it: 'Avverbi in -mente',
      blocks: [
        { type: 'p', html: '方式副词最常见的构成：<b>阴性形容词 + -mente</b>。以 <span class="it">-e</span> 结尾的形容词（如 facile, veloce）直接加 <span class="it">-mente</span>；以 <span class="it">-o</span> 结尾的形容词先变 <span class="it">-a</span> 再加。' },
        { type: 'table', head: ['形容词', '副词', '例'], rows: [['lento → lenta', 'lentamente', 'Parla lentamente.'], ['attento → attenta', 'attentamente', 'Ascolta attentamente.'], ['facile', 'facilmente', 'È facilmente comprensibile.'], ['veloce', 'velocemente', 'Cammina velocemente.'], ['buono', 'bene', 'Sto bene.'], ['cattivo', 'male', 'Non parla male di nessuno.'], ['molto', 'molto / tanto', 'È molto interessante.'], ['poco', 'poco', 'Studio poco.'], ['bello / migliore', 'bene / meglio', 'Oggi sto meglio.']] },
        { type: 'examples', items: [ { it: 'Per favore, parla più lentamente.', zh: '请说慢一点。' }, { it: 'Ha risposto gentilmente a tutti.', zh: '他礼貌地回答了所有人。' }, { it: 'Oggi mi sento molto meglio.', zh: '今天我感觉好多了。' } ] }
      ]
    },
    {
      title: '时间、频率与否定副词', it: 'Avverbi di tempo e negazione',
      blocks: [
        { type: 'table', head: ['副词', '含义', '例句'], rows: [['già', '已经', 'Ho già mangiato.'], ['ancora', '还、仍然', 'Non ho ancora finito.'], ['non… più', '不再', 'Non abito più a Roma.'], ['mai', '从不、曾经', 'Non sono mai stato in Cina.'], ['sempre', '总是、一直', 'Va sempre in bicicletta.'], ['spesso', '经常', 'Esco spesso con gli amici.'], ['qualche volta', '有时', 'Qualche volta cucino io.'], ['di solito', '通常', 'Di solito mi alzo alle sette.'], ['quasi', '几乎', 'È quasi pronta.'], ['insieme', '一起', 'Studiamo insieme.'], ['subito', '马上', 'Arrivo subito!'], ['finalmente', '终于', 'Finalmente è venerdì!']] },
        { type: 'p', html: '<b>位置与搭配：</b>时间副词通常放在助动词后、分词前：<span class="it">Ho già visto quel film.</span> <span class="it">Non sono mai andato a Parigi.</span> 频率副词通常在变位动词后：<span class="it">Vado spesso al cinema.</span> <span class="it">Non</span> 必须与 <span class="it">mai / più / ancora</span> 呼应：<span class="it">Non bevo più caffè.</span>' },
        { type: 'examples', items: [ { it: 'Non ha ancora finito i compiti.', zh: '他还没做完作业。' }, { it: 'Non siamo mai stati in Giappone.', zh: '我们从没去过日本。' }, { it: 'Da quando vivo qui, non esco più tutte le sere.', zh: '自从住在这里，我不再每晚都出去了。' } ] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '构成 -mente 副词时先问“形容词阴性是什么”：lenta → lentamente；facile 已经是 -e，直接 facilmente。否定搭配记三组：non… ancora（还没）、non… più（不再）、non… mai（从不）。' },
  exercises: [
    {
      id: '19-1', type: 'fill', title: '形容词变副词', instruction: '把括号中的形容词变成副词填空。',
      items: [
        { q: 'Per favore, parla più ___ . (lento)', a: [['lentamente']], hint: 'lenta + -mente', explain: 'lento → lenta → lentamente。' },
        { q: 'Ha risposto ___ a tutti. (gentile)', a: [['gentilmente']], hint: 'gentile 以 -e 结尾', explain: 'gentile + -mente → gentilmente。' },
        { q: 'Questo esercizio è ___ facile. (sorprendente)', a: [['sorprendentemente']], hint: '直接加 -mente', explain: 'sorprendente → sorprendentemente。' },
        { q: 'Oggi sto ___ . (bene)', a: [['bene']], hint: '不规则副词', explain: 'buono 的副词是 bene。' },
        { q: 'Non parla ___ di nessuno. (male)', a: [['male']], hint: '不规则副词', explain: 'cattivo 的副词是 male。' }
      ]
    },
    {
      id: '19-2', type: 'choice', title: '副词位置与搭配', instruction: '选择正确或最自然的句子。',
      items: [
        { q: 'Non ho ___ finito i compiti.', options: ['ancora', 'già', 'più'], a: 0, explain: 'non… ancora = 还没有。' },
        { q: 'Da quando lavoro qui, non esco ___ tutte le sere.', options: ['più', 'mai', 'ancora'], a: 0, explain: 'non… più = 不再。' },
        { q: 'Non sono ___ stato in Giappone.', options: ['mai', 'più', 'già'], a: 0, explain: 'non… mai = 从未。' },
        { q: 'Ho ___ visto quel film, non ti preoccupare.', options: ['già', 'ancora', 'mai'], a: 0, explain: 'già = 已经。' },
        { q: 'Vado ___ al cinema il venerdì.', options: ['spesso', 'quasi', 'subito'], a: 0, explain: 'spesso = 经常，放动词后。' },
        { q: 'Non bevo ___ caffè la sera.', options: ['più', 'già', 'sempre'], a: 0, explain: 'non… più = 不再。' }
      ]
    },
    {
      id: '19-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '他还没做完作业。', a: 'Non ha ancora finito i compiti.', tokens: ['ha', 'ancora', 'finito', 'i', 'compiti.', 'Non'], explain: 'non 在助动词前，ancora 在助动词后。' },
        { zh: '我们从没去过日本。', a: 'Non siamo mai stati in Giappone.', tokens: ['siamo', 'mai', 'stati', 'in', 'Giappone.', 'Non'], explain: 'essere 作助动词，mai 放在 siamo 后、分词前。' }
      ]
    }
  ],
  quiz: [
    { q: "Scrivi più ___ , per favore. (chiaro)", a: [["chiaramente","chiaro"]], explain: "chiaro → chiara + -mente = chiaramente。", type: 'fill' },
    { q: "Non ho ___ visto quel film.", options: ["ancora", "già", "mai"], a: 0, explain: "non… ancora = 还没。" },
    { q: "Da quando è sposato, non esce ___ con gli amici.", options: ["più", "mai", "ancora"], a: 0, explain: "non… più = 不再。" },
    { q: "Rispondi ___ , per favore! (educato)", options: ["educatamente", "educatemente", "educato"], a: 0, explain: "educato → educata + -mente → educatamente。" },
    { q: "选出与中文「他还没做完作业。」对应的意大利语", options: ["Per favore, parla più lentamente.", "Non ha ancora finito i compiti.", "Da quando vivo qui, non esco più tutte le sere.", "Ha risposto gentilmente a tutti."], a: 1, explain: "Non ha ancora finito i compiti. = 他还没做完作业。" },
    { q: "选出与中文「我们从没去过日本。」对应的意大利语", options: ["Non siamo mai stati in Giappone.", "Oggi mi sento molto meglio.", "Non ha ancora finito i compiti.", "Da quando vivo qui, non esco più tutte le sere."], a: 0, explain: "Non siamo mai stati in Giappone. = 我们从没去过日本。" },
    { q: "Per favore, parla più ___ . (lento)", a: [["lentamente"]], explain: "lento → lenta → lentamente。", type: 'fill' },
    { q: "选出意大利语「Non ha ancora finito i compiti.」的正确中文意思", options: ["我们从没去过日本。", "请说慢一点。", "他礼貌地回答了所有人。", "他还没做完作业。"], a: 3, explain: "Non ha ancora finito i compiti. = 他还没做完作业。" },
    { q: "选出意大利语「Per favore, parla più lentamente.」的正确中文意思", options: ["他礼貌地回答了所有人。", "我们从没去过日本。", "今天我感觉好多了。", "请说慢一点。"], a: 3, explain: "Per favore, parla più lentamente. = 请说慢一点。" },
    { q: "Non ___ mai stati in Giappone.（我们从没去过日本。）", a: [["siamo"]], explain: "完整句子：Non siamo mai stati in Giappone.", type: 'fill' },
    { q: "选出意大利语「Non siamo mai stati in Giappone.」的正确中文意思", options: ["今天我感觉好多了。", "他还没做完作业。", "我们从没去过日本。", "请说慢一点。"], a: 2, explain: "Non siamo mai stati in Giappone. = 我们从没去过日本。" },
    { q: "Ho ___ visto quel film, non ti preoccupare.", options: ["già", "ancora", "mai"], a: 0, explain: "già = 已经。" },
    { q: "Questo esercizio è ___ facile. (sorprendente)", a: [["sorprendentemente"]], explain: "sorprendente → sorprendentemente。", type: 'fill' },
    { q: "Non ha ___ finito i compiti.（他还没做完作业。）", a: [["ancora"]], explain: "完整句子：Non ha ancora finito i compiti.", type: 'fill' },
    { q: "选出与中文「自从住在这里，我不再每晚都出去了。」对应的意大利语", options: ["Non ha ancora finito i compiti.", "Per favore, parla più lentamente.", "Non siamo mai stati in Giappone.", "Da quando vivo qui, non esco più tutte le sere."], a: 3, explain: "Da quando vivo qui, non esco più tutte le sere. = 自从住在这里，我不再每晚都出去了。" },
    { q: "选出意大利语「Ha risposto gentilmente a tutti.」的正确中文意思", options: ["请说慢一点。", "自从住在这里，我不再每晚都出去了。", "他礼貌地回答了所有人。", "我们从没去过日本。"], a: 2, explain: "Ha risposto gentilmente a tutti. = 他礼貌地回答了所有人。" },
    { q: "Vado ___ al cinema il venerdì.", options: ["spesso", "quasi", "subito"], a: 0, explain: "spesso = 经常，放动词后。" },
    { q: "Non sono ___ stato in Giappone.", options: ["mai", "più", "già"], a: 0, explain: "non… mai = 从未。" },
    { q: "选出意大利语「Oggi mi sento molto meglio.」的正确中文意思", options: ["今天我感觉好多了。", "他礼貌地回答了所有人。", "请说慢一点。", "自从住在这里，我不再每晚都出去了。"], a: 0, explain: "Oggi mi sento molto meglio. = 今天我感觉好多了。" },
    { q: "选出与中文「他礼貌地回答了所有人。」对应的意大利语", options: ["Ha risposto gentilmente a tutti.", "Da quando vivo qui, non esco più tutte le sere.", "Non ha ancora finito i compiti.", "Non siamo mai stati in Giappone."], a: 0, explain: "Ha risposto gentilmente a tutti. = 他礼貌地回答了所有人。" }
  ]
},
{
  id: 20, level: 'B1', titleIt: 'Particelle ci e ne', titleZh: '代词小品词 ci 与 ne', tagline: 'ci = 那里/在这个问题上；ne = 关于它/其中一些。',
  minutes: 28,
  objectives: ['掌握 ci 的地点意义和常用引申用法', '掌握 ne 的部分意义与“关于……”用法', '理解 ce ne, ce l’ho, me ne vado 等组合形式'],
  ruleSections: [
    {
      title: 'ci：那里、这件事', it: 'La particella ci',
      blocks: [
        { type: 'p', html: '<span class="it">ci</span> 最基本的意义是“<b>在那里、去那里、到那里</b>”，替代由 <span class="it">a / in / su</span> 等引出的地点或话题。它放在变位动词前。' },
        { type: 'examples', items: [ { it: 'Vai a Roma? Sì, ci vado domani.', zh: '你去罗马吗？是的，我明天去。' }, { it: 'Sei stato in Italia? No, non ci sono mai stato.', zh: '你去过意大利吗？没有，我从没去过。' }, { it: 'Pensi all’esame? Sì, ci penso spesso.', zh: '你在想考试的事吗？是的，我常想。' }, { it: 'Credi ai fantasmi? No, non ci credo.', zh: '你相信鬼吗？不，我不信。' } ] },
        { type: 'ul', items: ['<b>c’è / ci sono</b>：表示“有/存在”。<span class="it">In aula ci sono venti studenti.</span>', '<b>ci vuole / ci vogliono</b>：表示“需要”。<span class="it">Ci vuole pazienza.</span> / <span class="it">Ci vogliono due ore.</span>', '<b>ci metto</b>：表示“花费时间”。<span class="it">Ci metto un’ora ad arrivare.</span>', '<b>ci + 直接宾语 → ce + lo/la/li/le</b>：<span class="it">I libri? Ce li porto io.</span>（书？我带到那里去。）<span class="it">Ce l’hai la penna?</span>（你有笔吗？）'] }
      ]
    },
    {
      title: 'ne：关于它、其中一些', it: 'La particella ne',
      blocks: [
        { type: 'p', html: '<span class="it">ne</span> 替代 <b>di / da + 名词</b> 或表示<b>部分</b>（其中一些、多少）。它常与数量词、<span class="it">un po’</span>、<span class="it">molti</span>、<span class="it">tre</span> 等连用。' },
        { type: 'examples', items: [ { it: 'Quanti fratelli hai? — Ne ho due.', zh: '你有几个兄弟姐妹？——我有两个。' }, { it: 'Vuoi del vino? — Sì, ne voglio un po’.', zh: '你想喝点酒吗？——好，我要一点。' }, { it: 'Parliamo di questo problema? — Sì, ne parliamo insieme.', zh: '我们谈谈这个问题吗？——好，我们一起谈。' }, { it: 'Sei sicuro di questo? — No, non ne sono sicuro.', zh: '你对此确定吗？——不，我不确定。' } ] },
        { type: 'ul', items: ['<b>ne 与过去分词</b>：<span class="it">Ho comprato delle mele. Ne ho comprate tre.</span>（分词随数量/宾语变为 -e，现代口语也可不变。）', '<b>ci + ne → ce ne</b>：<span class="it">Quanti libri ci sono? Ce ne sono tre.</span>（有多少本书？有三本。）<span class="it">Quanto zucchero ci vuole? Ce ne vuole poco.</span>', '<b>自反 + ne</b>：<span class="it">me ne vado</span>（我走了）、<span class="it">se ne va</span>（他走了）、<span class="it">te ne ricordi?</span>（你记得吗？）', '<b>常用搭配</b>：<span class="it">non ne vale la pena</span>（不值得）、<span class="it">ne ho abbastanza</span>（我受够了）、<span class="it">che ne pensi?</span>（你怎么看？）'] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '把 ci 想成“那里/那件事”，把 ne 想成“of it / some”。看到数量（due, tre, un po’, molti）或“关于……”（di questo, del problema），先想 ne；看到地点或“a ciò”先想 ci。两个碰头：ci + ne = ce ne；ci + lo/la/li/le = ce lo/la/li/le。' },
  exercises: [
    {
      id: '20-1', type: 'fill', title: '填 ci 或 ne', instruction: '用 ci 或 ne 填空（注意组合形式）。',
      items: [
        { q: 'Vai a Roma? Sì, ___ vado domani.', a: [['ci']], hint: '地点“去那里”', explain: 'ci vado：我去那里。' },
        { q: 'Quanti fratelli hai? ___ ho due.', a: [['ne']], hint: '数量“其中两个”', explain: 'ne ho due：我有两个。' },
        { q: 'Sei stato in Italia? No, non ___ sono mai stato.', a: [['ci']], hint: '地点', explain: 'non ci sono mai stato。' },
        { q: 'Vuoi del vino? Sì, ___ voglio un po’.', a: [['ne']], hint: '“一些”', explain: 'ne voglio un po’。' },
        { q: 'Quanti libri ___ sono sul tavolo?', a: [['ci']], hint: 'ci sono = 有', explain: 'Quanti libri ci sono…? 桌上有多少本书？' },
        { q: 'Quanti libri ci sono? ___ sono tre.', a: [['ce ne']], hint: 'ci + ne', explain: 'ce ne sono tre：有三本。' }
      ]
    },
    {
      id: '20-2', type: 'choice', title: '选对形式', instruction: '选择正确的表达。',
      items: [
        { q: 'Pensi spesso a quel viaggio? Sì, ___ spesso.', options: ['ci penso', 'ne penso', 'lo penso'], a: 0, explain: 'pensare a qualcosa → ci penso。' },
        { q: 'Sei sicuro di questa notizia? No, non ___ sicuro.', options: ['ne sono', 'ci sono', 'lo sono'], a: 0, explain: 'sicuro di qualcosa → non ne sono sicuro。' },
        { q: 'Quanto tempo ___ per arrivare in centro?', options: ['ci vuole', 'ci vogliono', 'ne vuole'], a: 0, explain: 'tempo 不可数/单数 → ci vuole。' },
        { q: 'Hai la penna? Sì, ___ .', options: ['ce l’ho', 'ci ho', 'ne ho'], a: 0, explain: 'avere + la penna → ce l’ho。' },
        { q: 'I libri? ___ porto io a scuola.', options: ['Ce li', 'Ci li', 'Ne li'], a: 0, explain: 'ci + li → ce li。' },
        { q: 'Quanto zucchero vuoi nel tè? ___ basta poco.', options: ['Ne', 'Ci', 'Ce ne'], a: 0, explain: '“糖”用 ne 替代部分；Ne basta poco。' }
      ]
    },
    {
      id: '20-3', type: 'fill', title: '组合形式', instruction: '填入正确的组合形式（如 ce l’ho, ce ne, me ne）。',
      items: [
        { q: 'Hai il biglietto? Sì, ___ .', a: [['ce l’ho', "ce l'ho", 'ce l’ho.']], hint: 'avere + lo', explain: 'ce l’ho：我有。' },
        { q: 'Quanti studenti ci sono in classe? ___ venti.', a: [['ce ne sono']], hint: 'ci + ne + sono', explain: 'Ce ne sono venti。' },
        { q: 'Devo andare, ___ vado subito.', a: [['me ne']], hint: 'andarsene', explain: 'me ne vado：我走了。' },
        { q: 'Questo film è bellissimo! ___ ricordi?', a: [['te ne', 'te ne ricordi']], hint: 'ricordarsi di qualcosa', explain: 'Te ne ricordi?：你记得吗？' }
      ]
    }
  ],
  quiz: [
    { q: "Vai in palestra oggi? Sì, ___ vado nel pomeriggio.", options: ["ci", "ne", "la"], a: 0, explain: "地点 → ci vado。" },
    { q: "Quanti caffè bevi al giorno? ___ bevo tre.", options: ["Ne", "Ci", "Li"], a: 0, explain: "数量 → ne bevo tre。" },
    { q: "Hai finito i compiti? Sì, ___ ho finiti.", options: ["li", "ne", "ci"], a: 0, explain: "直接宾语 i compiti → li ho finiti。" },
    { q: "Quanti posti ci sono in teatro? ___ cinquanta.", a: [["ce ne sono"]], explain: "ci + ne → ce ne sono cinquanta。", type: 'fill' },
    { q: "Quanti studenti ci sono in classe? ___ venti.", a: [["ce ne sono"]], explain: "Ce ne sono venti。", type: 'fill' },
    { q: "选出与中文「你有几个兄弟姐妹？——我有两个。」对应的意大利语", options: ["Credi ai fantasmi? No, non ci credo.", "Sei stato in Italia? No, non ci sono mai stato.", "Vai a Roma? Sì, ci vado domani.", "Quanti fratelli hai? — Ne ho due."], a: 3, explain: "Quanti fratelli hai? — Ne ho due. = 你有几个兄弟姐妹？——我有两个。" },
    { q: "Vuoi del vino? Sì, ___ voglio un po’.", a: [["ne"]], explain: "ne voglio un po’。", type: 'fill' },
    { q: "选出与中文「你去过意大利吗？没有，我从没去过。」对应的意大利语", options: ["Parliamo di questo problema? — Sì, ne parliamo insieme.", "Sei sicuro di questo? — No, non ne sono sicuro.", "Sei stato in Italia? No, non ci sono mai stato.", "Credi ai fantasmi? No, non ci credo."], a: 2, explain: "Sei stato in Italia? No, non ci sono mai stato. = 你去过意大利吗？没有，我从没去过。" },
    { q: "Quanti libri ___ sono sul tavolo?", a: [["ci"]], explain: "Quanti libri ci sono…? 桌上有多少本书？", type: 'fill' },
    { q: "I libri? ___ porto io a scuola.", options: ["Ce li", "Ci li", "Ne li"], a: 0, explain: "ci + li → ce li。" },
    { q: "Hai il biglietto? Sì, ___ .", a: [["ce l’ho","ce l'ho","ce l’ho."]], explain: "ce l’ho：我有。", type: 'fill' },
    { q: "Sei stato in Italia? No, non ___ sono mai stato.", a: [["ci"]], explain: "non ci sono mai stato。", type: 'fill' },
    { q: "Devo andare, ___ vado subito.", a: [["me ne"]], explain: "me ne vado：我走了。", type: 'fill' },
    { q: "Questo film è bellissimo! ___ ricordi?", a: [["te ne","te ne ricordi"]], explain: "Te ne ricordi?：你记得吗？", type: 'fill' },
    { q: "Quanto tempo ___ per arrivare in centro?", options: ["ci vuole", "ci vogliono", "ne vuole"], a: 0, explain: "tempo 不可数/单数 → ci vuole。" },
    { q: "选出意大利语「Parliamo di questo problema? — Sì, ne parliamo insieme.」的正确中文意思", options: ["你有几个兄弟姐妹？——我有两个。", "你去罗马吗？是的，我明天去。", "我们谈谈这个问题吗？——好，我们一起谈。", "你对此确定吗？——不，我不确定。"], a: 2, explain: "Parliamo di questo problema? — Sì, ne parliamo insieme. = 我们谈谈这个问题吗？——好，我们一起谈。" },
    { q: "选出与中文「我们谈谈这个问题吗？——好，我们一起谈。」对应的意大利语", options: ["Parliamo di questo problema? — Sì, ne parliamo insieme.", "Credi ai fantasmi? No, non ci credo.", "Quanti fratelli hai? — Ne ho due.", "Vai a Roma? Sì, ci vado domani."], a: 0, explain: "Parliamo di questo problema? — Sì, ne parliamo insieme. = 我们谈谈这个问题吗？——好，我们一起谈。" },
    { q: "选出意大利语「Sei stato in Italia? No, non ci sono mai stato.」的正确中文意思", options: ["我们谈谈这个问题吗？——好，我们一起谈。", "你去罗马吗？是的，我明天去。", "你有几个兄弟姐妹？——我有两个。", "你去过意大利吗？没有，我从没去过。"], a: 3, explain: "Sei stato in Italia? No, non ci sono mai stato. = 你去过意大利吗？没有，我从没去过。" },
    { q: "选出与中文「你对此确定吗？——不，我不确定。」对应的意大利语", options: ["Credi ai fantasmi? No, non ci credo.", "Parliamo di questo problema? — Sì, ne parliamo insieme.", "Sei sicuro di questo? — No, non ne sono sicuro.", "Vai a Roma? Sì, ci vado domani."], a: 2, explain: "Sei sicuro di questo? — No, non ne sono sicuro. = 你对此确定吗？——不，我不确定。" },
    { q: "选出与中文「你相信鬼吗？不，我不信。」对应的意大利语", options: ["Sei sicuro di questo? — No, non ne sono sicuro.", "Credi ai fantasmi? No, non ci credo.", "Quanti fratelli hai? — Ne ho due.", "Parliamo di questo problema? — Sì, ne parliamo insieme."], a: 1, explain: "Credi ai fantasmi? No, non ci credo. = 你相信鬼吗？不，我不信。" }
  ]
},
{
  id: 21, level: 'B1', titleIt: 'Futuro', titleZh: '将来时', tagline: 'futuro semplice 与 futuro anteriore：计划、预测和“等做完之后”。',
  minutes: 22,
  objectives: ['掌握规则与常见不规则动词的将来时变位', '用将来时表达计划、预测和推测', '掌握将来完成时的构成与用法'],
  ruleSections: [
    {
      title: '将来时现在时：词尾与不规则词干', it: 'Futuro semplice',
      blocks: [
        { type: 'p', html: '规则动词构成：<span class="it">-are</span> 把 a 变成 e 再加词尾（parlerò）；<span class="it">-ere / -ire</span> 直接加词尾（prenderò, dormirò）。词尾统一：<span class="it">-ò, -ai, -à, -emo, -ete, -anno</span>。' },
        { type: 'table', head: ['人称', 'parlare', 'prendere', 'dormire', 'essere / avere'], rows: [['io', 'parlerò', 'prenderò', 'dormirò', 'sarò / avrò'], ['tu', 'parlerai', 'prenderai', 'dormirai', 'sarai / avrai'], ['lui/lei', 'parlerà', 'prenderà', 'dormirà', 'sarà / avrà'], ['noi', 'parleremo', 'prenderemo', 'dormiremo', 'saremo / avremo'], ['voi', 'parlerete', 'prenderete', 'dormirete', 'sarete / avrete'], ['loro', 'parleranno', 'prenderanno', 'dormiranno', 'saranno / avranno']] },
        { type: 'p', html: '常见不规则词干：<span class="it">andare → andrò</span>；<span class="it">venire → verrò</span>；<span class="it">fare → farò</span>；<span class="it">dire → dirò</span>；<span class="it">potere → potrò</span>；<span class="it">volere → vorrò</span>；<span class="it">dovere → dovrò</span>；<span class="it">sapere → saprò</span>；<span class="it">vedere → vedrò</span>；<span class="it">stare → starò</span>；<span class="it">dare → darò</span>；<span class="it">bere → berrò</span>；<span class="it">rimanere → rimarrò</span>。' }
      ]
    },
    {
      title: '用法与将来完成时', it: 'Futuro anteriore',
      blocks: [
        { type: 'ul', items: ['<b>将来计划/预测</b>：<span class="it">Domani partirò per Milano.</span> / <span class="it">Tra dieci anni vivrò in Italia.</span>', '<b>现在时表将来更常见（尤其口语/近期）</b>：<span class="it">Domani vado a Roma.</span>', '<b>推测、不确定</b>：<span class="it">Che ore sono? Saranno le cinque.</span>（大概五点了。）<span class="it">Non risponde: sarà in riunione.</span>', '<b>条件句主句（第 28 单元）</b>：<span class="it">Se studio, passerò l’esame.</span>'] },
        { type: 'p', html: '<b>将来完成时（futuro anteriore）</b> = avere / essere 的将来时 + 过去分词：<span class="it">avrò finito, sarai arrivato/a, avremo mangiato</span>。表示“到那时已经完成”，常与 <span class="it">quando, appena, dopo che</span> 连用。' },
        { type: 'examples', items: [ { it: 'Quando avrò finito il lavoro, ti chiamerò.', zh: '等我做完工作，就给你打电话。' }, { it: 'Appena sarai arrivato a casa, mandami un messaggio.', zh: '你一到家就给我发消息。' }, { it: 'Dopo che avremo mangiato, andremo a fare una passeggiata.', zh: '吃完饭后，我们去散步。' } ] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先记词尾“-ò, -ai, -à, -emo, -ete, -anno”，重音永远在最后一个音节。不规则词干很多是“去元音 + r”：andare → andrò, venire → verrò, fare → farò, stare → starò；只有 essere/avere 特殊：sarò / avrò。' },
  exercises: [
    {
      id: '21-1', type: 'fill', title: '将来时变位', instruction: '用括号中动词的将来时简单形式填空。',
      items: [
        { q: 'Domani (io) ___ per Milano. (partire)', a: [['partirò', 'partiro']], hint: '-ire → -irò', explain: 'partire → partirò。' },
        { q: 'Noi (essere) ___ in Italia la prossima estate.', a: [['saremo']], hint: 'essere 不规则', explain: 'essere → saremo。' },
        { q: 'Loro (avere) ___ più tempo domani.', a: [['avranno']], hint: 'avere 不规则', explain: 'avere → avranno。' },
        { q: 'Tu (venire) ___ alla festa?', a: [['verrai']], hint: 'venire → verr-', explain: 'venire → verrai。' },
        { q: 'Che ore sono? (essere) ___ le cinque.', a: [['saranno']], hint: '推测“大概是”', explain: 'Saranno le cinque：大概五点了。' },
        { q: 'Io (fare) ___ del mio meglio.', a: [['farò', 'faro']], hint: 'fare → far-', explain: 'fare → farò。' }
      ]
    },
    {
      id: '21-2', type: 'choice', title: '将来时还是现在时？', instruction: '选择正确的形式。',
      items: [
        { q: 'Domani ___ i miei genitori a Roma.', options: ['arriveranno', 'arrivano', 'arrivavano'], a: 0, explain: '较远的将来计划：arriveranno（arrivano 也可表近期安排）。' },
        { q: 'Non risponde al telefono: ___ in riunione.', options: ['sarà', 'è stato', 'era'], a: 0, explain: '推测现在： sarà in riunione（他大概在开会）。' },
        { q: 'Se studi, ___ l’esame.', options: ['supererai', 'superavi', 'superi'], a: 0, explain: '条件句主句：将来时 supererai。' },
        { q: 'Quando ___ il lavoro, ti chiamerò.', options: ['avrò finito', 'finisco', 'avevo finito'], a: 0, explain: '“等做完”用将来完成时：avrò finito。' },
        { q: 'Appena ___ a casa, mandami un messaggio.', options: ['sarai arrivato', 'arrivi', 'arriverai'], a: 0, explain: '“一到家”用 essere 的将来完成时：sarai arrivato。' }
      ]
    },
    {
      id: '21-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '等我做完工作，就给你打电话。', a: 'Quando avrò finito il lavoro, ti chiamerò.', tokens: ['finito', 'il', 'lavoro,', 'ti', 'chiamerò.', 'Quando', 'avrò'], explain: 'Quando + 将来完成时，主句用将来时。' },
        { zh: '你一到家就给我发消息。', a: 'Appena sarai arrivato a casa, mandami un messaggio.', tokens: ['arrivato', 'a', 'casa,', 'mandami', 'un', 'messaggio.', 'Appena', 'sarai'], explain: 'Appena + 将来完成时；mandami 是肯定命令式 + mi。' }
      ]
    }
  ],
  quiz: [
    { q: "Domani noi ___ al mare.", options: ["andremo", "andiamo", "andavamo"], a: 0, explain: "andare 将来时 → andremo。" },
    { q: "Secondo me, loro ___ ragione.", options: ["avranno", "hanno", "avevano"], a: 0, explain: "推测：avranno ragione（他们大概有理）。" },
    { q: "Quando ___ diciotto anni, prenderò la patente.", options: ["avrò compiuto", "compio", "avevo compiuto"], a: 0, explain: "“满 18 岁”用将来完成时：avrò compiuto diciotto anni。" },
    { q: "Dopo che ___ , andremo a fare una passeggiata. (mangiare, 将来完成时)", a: [["avremo mangiato"]], explain: "avere 将来时 + mangiato = avremo mangiato。", type: 'fill' },
    { q: "Noi (essere) ___ in Italia la prossima estate.", a: [["saremo"]], explain: "essere → saremo。", type: 'fill' },
    { q: "___ avrò finito il lavoro, ti chiamerò.（等我做完工作，就给你打电话。）", a: [["Quando"]], explain: "完整句子：Quando avrò finito il lavoro, ti chiamerò.", type: 'fill' },
    { q: "选出意大利语「Quando avrò finito il lavoro, ti chiamerò.」的正确中文意思", options: ["吃完饭后，我们去散步。", "你一到家就给我发消息。", "等我做完工作，就给你打电话。"], a: 2, explain: "Quando avrò finito il lavoro, ti chiamerò. = 等我做完工作，就给你打电话。" },
    { q: "Quando ___ il lavoro, ti chiamerò.", options: ["avrò finito", "finisco", "avevo finito"], a: 0, explain: "“等做完”用将来完成时：avrò finito。" },
    { q: "Io (fare) ___ del mio meglio.", a: [["farò","faro"]], explain: "fare → farò。", type: 'fill' },
    { q: "___ sarai arrivato a casa, mandami un messaggio.（你一到家就给我发消息。）", a: [["Appena"]], explain: "完整句子：Appena sarai arrivato a casa, mandami un messaggio.", type: 'fill' },
    { q: "选出与中文「等我做完工作，就给你打电话。」对应的意大利语", options: ["Appena sarai arrivato a casa, mandami un messaggio.", "Dopo che avremo mangiato, andremo a fare una passeggiata.", "Quando avrò finito il lavoro, ti chiamerò."], a: 2, explain: "Quando avrò finito il lavoro, ti chiamerò. = 等我做完工作，就给你打电话。" },
    { q: "Loro (avere) ___ più tempo domani.", a: [["avranno"]], explain: "avere → avranno。", type: 'fill' },
    { q: "Appena ___ a casa, mandami un messaggio.", options: ["sarai arrivato", "arrivi", "arriverai"], a: 0, explain: "“一到家”用 essere 的将来完成时：sarai arrivato。" },
    { q: "选出意大利语「Appena sarai arrivato a casa, mandami un messaggio.」的正确中文意思", options: ["你一到家就给我发消息。", "等我做完工作，就给你打电话。", "吃完饭后，我们去散步。"], a: 0, explain: "Appena sarai arrivato a casa, mandami un messaggio. = 你一到家就给我发消息。" },
    { q: "选出意大利语「Dopo che avremo mangiato, andremo a fare una passeggiata.」的正确中文意思", options: ["等我做完工作，就给你打电话。", "你一到家就给我发消息。", "吃完饭后，我们去散步。"], a: 2, explain: "Dopo che avremo mangiato, andremo a fare una passeggiata. = 吃完饭后，我们去散步。" },
    { q: "选出与中文「吃完饭后，我们去散步。」对应的意大利语", options: ["Appena sarai arrivato a casa, mandami un messaggio.", "Dopo che avremo mangiato, andremo a fare una passeggiata.", "Quando avrò finito il lavoro, ti chiamerò."], a: 1, explain: "Dopo che avremo mangiato, andremo a fare una passeggiata. = 吃完饭后，我们去散步。" },
    { q: "Che ore sono? (essere) ___ le cinque.", a: [["saranno"]], explain: "Saranno le cinque：大概五点了。", type: 'fill' },
    { q: "Domani (io) ___ per Milano. (partire)", a: [["partirò","partiro"]], explain: "partire → partirò。", type: 'fill' },
    { q: "Domani ___ i miei genitori a Roma.", options: ["arriveranno", "arrivano", "arrivavano"], a: 0, explain: "较远的将来计划：arriveranno（arrivano 也可表近期安排）。" },
    { q: "Se studi, ___ l’esame.", options: ["supererai", "superavi", "superi"], a: 0, explain: "条件句主句：将来时 supererai。" }
  ]
},
{
  id: 22, level: 'B1', titleIt: 'Comparativo e superlativo', titleZh: '比较级与最高级', tagline: 'più… di / che，il più…，-issimo，还有 migliore / meglio。',
  minutes: 22,
  objectives: ['掌握比较级的三种形式（ maggioranza, minoranza, uguaglianza）', '区分 di 与 che 的使用条件', '掌握相对最高级、绝对最高级和不规则形式'],
  ruleSections: [
    {
      title: '比较级：più / meno / come', it: 'Comparativo di maggioranza, minoranza e uguaglianza',
      blocks: [
        { type: 'table', head: ['类型', '结构', '例'], rows: [[' maggioranza（更……）', 'più + 形容词/副词/名词 + di / che', 'Marco è più alto di Luca.'], ['minoranza（不那么……）', 'meno + 形容词/副词/名词 + di / che', 'Questo libro è meno interessante del primo.'], ['uguaglianza（一样……）', '(così) + 形容词/副词 + come；tanto… quanto', 'Anna è (così) simpatica come Sara.'], ['动词比较', '动词 + più / meno di', 'Lavoro più di te.'], ['名词比较', 'più / meno + 名词 + di', 'Ho più libri di te.']] },
        { type: 'p', html: '<b>di 还是 che？</b>比较两个名词/代词或两个不同质的事物用 <span class="it">di</span>（<span class="it">più alto di Luca</span>）；比较同一事物的两种性质、两个动词、两个形容词/分词或带介词的成分时用 <span class="it">che</span>。' },
        { type: 'examples', items: [ { it: 'Questo film è più noioso che interessante.', zh: '这部电影与其说有趣，不如说无聊。' }, { it: 'In treno è più comodo che in aereo.', zh: '坐火车比坐飞机更舒服。' }, { it: 'È più facile leggere che parlare.', zh: '读比说容易。' } ] }
      ]
    },
    {
      title: '最高级：相对与绝对', it: 'Superlativo relativo e assoluto',
      blocks: [
        { type: 'table', head: ['类型', '结构', '例'], rows: [['相对最高级', 'il / la + più / meno + 形容词 + di / in', 'Marco è il più alto della classe.'], ['绝对最高级', '形容词词干 + -issimo/a/i/e', 'Il cibo è buonissimo.'], ['副词最高级', 'molto / -issimo（副词少见）/ il più', 'Parla molto lentamente.']] },
        { type: 'p', html: '以 <span class="it">-co / -go</span> 结尾的形容词变 <span class="it">-issimo</span> 时通常保留硬音：<span class="it">antico → antichissimo</span>、<span class="it">lungo → lunghissimo</span>；以 <span class="it">-io</span> 结尾的去掉 i：<span class="it">ampio → amplissimo</span>？ 更常见的规则是 <span class="it">-io → -issimo</span>：<span class="it">saggio → saggissimo</span>、<span class="it">serio → serissimo</span>。' }
      ]
    },
    {
      title: '不规则比较级与最高级', it: 'Comparativi e superlativi particolari',
      blocks: [
        { type: 'table', head: ['原级', '比较级（形容词/副词）', '绝对最高级'], rows: [['buono', 'migliore（形）/ meglio（副）', 'ottimo / buonissimo'], ['cattivo', 'peggiore（形）/ peggio（副）', 'pessimo / cattivissimo'], ['grande', 'maggiore（形，抽象/年龄）/ più grande（尺寸）', 'massimo / grandissimo'], ['piccolo', 'minore（形）/ più piccolo（尺寸）', 'minimo / piccolissimo'], ['alto', 'superiore（位置/等级）', 'supremo / altissimo'], ['basso', 'inferiore', 'infimo / bassissimo']] },
        { type: 'examples', items: [ { it: 'Questo vino è migliore di quello che abbiamo bevuto ieri.', zh: '这葡萄酒比昨天喝的那瓶好。' }, { it: 'Oggi sto meglio di ieri.', zh: '今天我感觉比昨天好。' }, { it: 'Mio fratello maggiore vive a Londra.', zh: '我哥哥住在伦敦。' } ] },
        { type: 'note', html: '<b>migliore / peggiore / maggiore / minore</b> 是形容词，直接接名词或作表语，比较时仍用 <span class="it">di</span>；<b>meglio / peggio</b> 是副词，修饰动词：<span class="it">Parla meglio di me.</span>（他说得比我好。）不能说 <span class="it">un libro meglio</span>，应为 <span class="it">un libro migliore</span>。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先判断比较对象：两个“东西/人”用 di，两种性质/两个动作或带介词用 che。最高级：范围比较用“il più… di/in”，单纯强调“非常”用 -issimo。先把四对不规则背成口诀：buono → migliore / ottimo；cattivo → peggiore / pessimo；grande → maggiore；piccolo → minore。' },
  exercises: [
    {
      id: '22-1', type: 'fill', title: '比较级填空', instruction: '用 più / meno / come / di / che 填空（每空一词）。',
      items: [
        { q: 'Marco è ___ alto di Luca.', a: [['più', 'piu']], hint: '“更……”', explain: 'più alto di Luca：比卢卡高。' },
        { q: 'Questo libro è ___ interessante del primo.', a: [['meno']], hint: '“不那么……”', explain: 'meno interessante del primo：不如第一本有趣。' },
        { q: 'Anna è così simpatica ___ Sara.', a: [['come']], hint: '同等比较', explain: 'così… come：和……一样。' },
        { q: 'È più facile leggere ___ parlare.', a: [['che']], hint: '比较两个动词', explain: '比较两个不定式用 che。' },
        { q: 'Il cibo italiano è buonissimo, ___ quello cinese.', a: [['come', 'quanto']], hint: '“和……一样”', explain: 'buonissimo come/quanto quello cinese。' }
      ]
    },
    {
      id: '22-2', type: 'choice', title: '比较级、最高级与不规则形式', instruction: '选择正确的形式。',
      items: [
        { q: 'Questo vino è ___ di quello che abbiamo bevuto ieri.', options: ['migliore', 'meglio', 'più bene'], a: 0, explain: '修饰名词 vino 用形容词 migliore。' },
        { q: 'Oggi parli ___ di ieri.', options: ['meglio', 'migliore', 'più bene'], a: 0, explain: '修饰动词 parli 用副词 meglio。' },
        { q: 'Marco è ___ della classe.', options: ['il più alto', 'il più alto, ', 'più alto'], a: 0, explain: '相对最高级：il più alto della classe。' },
        { q: 'Il film era ___ noioso che interessante.', options: ['più', 'di più', 'molto'], a: 0, explain: 'più… che… 比较同一事物的两种性质。' },
        { q: 'Questa pizza è ___.', options: ['buonissima', 'buonissima, ', 'più buonissima'], a: 0, explain: '绝对最高级：buono → buonissima。' },
        { q: 'Mio ___ fratello vive a Londra.', options: ['fratello maggiore', 'fratello più grande', 'maggiore fratello'], a: 0, explain: '表示“哥哥”用“名词 + maggiore”。' }
      ]
    },
    {
      id: '22-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '马尔科是班里最高的。', a: 'Marco è il più alto della classe.', tokens: ['è', 'il', 'più', 'alto', 'della', 'classe.', 'Marco'], explain: '相对最高级：il più alto della classe。' },
        { zh: '这葡萄酒比昨天的那瓶好。', a: 'Questo vino è migliore di quello di ieri.', tokens: ['vino', 'è', 'migliore', 'di', 'quello', 'di', 'ieri.', 'Questo'], explain: 'migliore 是 buono 的比较级形容词；di 引出比较对象。' }
      ]
    }
  ],
  quiz: [
    { q: "Questo esercizio è ___ difficile del precedente.", options: ["meno", "di meno", "poco"], a: 0, explain: "meno + 形容词 + di。" },
    { q: "Parla ___ di me.", options: ["meglio", "migliore", "più bene"], a: 0, explain: "修饰动词用 meglio。" },
    { q: "È il ristorante ___ della città.", options: ["migliore", "meglio", "più bene"], a: 0, explain: "migliore 作形容词最高级。" },
    { q: "Questo film è ___ che bello: è noioso!", a: [["più","piu"]], explain: "più noioso che bello：与其说好看不如说……", type: 'fill' },
    { q: "___ è il più alto della classe.（马尔科是班里最高的。）", a: [["Marco"]], explain: "完整句子：Marco è il più alto della classe.", type: 'fill' },
    { q: "选出意大利语「È più facile leggere che parlare.」的正确中文意思", options: ["我哥哥住在伦敦。", "这部电影与其说有趣，不如说无聊。", "读比说容易。", "这葡萄酒比昨天喝的那瓶好。"], a: 2, explain: "È più facile leggere che parlare. = 读比说容易。" },
    { q: "Questa pizza è ___.", options: ["buonissima", "buonissima, ", "più buonissima"], a: 0, explain: "绝对最高级：buono → buonissima。" },
    { q: "È più facile leggere ___ parlare.", a: [["che"]], explain: "比较两个不定式用 che。", type: 'fill' },
    { q: "Marco è ___ alto di Luca.", a: [["più","piu"]], explain: "più alto di Luca：比卢卡高。", type: 'fill' },
    { q: "Questo libro è ___ interessante del primo.", a: [["meno"]], explain: "meno interessante del primo：不如第一本有趣。", type: 'fill' },
    { q: "选出意大利语「Mio fratello maggiore vive a Londra.」的正确中文意思", options: ["我哥哥住在伦敦。", "这葡萄酒比昨天喝的那瓶好。", "坐火车比坐飞机更舒服。", "今天我感觉比昨天好。"], a: 0, explain: "Mio fratello maggiore vive a Londra. = 我哥哥住在伦敦。" },
    { q: "选出意大利语「In treno è più comodo che in aereo.」的正确中文意思", options: ["坐火车比坐飞机更舒服。", "这葡萄酒比昨天喝的那瓶好。", "今天我感觉比昨天好。", "这部电影与其说有趣，不如说无聊。"], a: 0, explain: "In treno è più comodo che in aereo. = 坐火车比坐飞机更舒服。" },
    { q: "选出与中文「今天我感觉比昨天好。」对应的意大利语", options: ["È più facile leggere che parlare.", "Mio fratello maggiore vive a Londra.", "Questo vino è migliore di quello che abbiamo bevuto ieri.", "Oggi sto meglio di ieri."], a: 3, explain: "Oggi sto meglio di ieri. = 今天我感觉比昨天好。" },
    { q: "选出意大利语「Oggi sto meglio di ieri.」的正确中文意思", options: ["这部电影与其说有趣，不如说无聊。", "我哥哥住在伦敦。", "今天我感觉比昨天好。", "这葡萄酒比昨天喝的那瓶好。"], a: 2, explain: "Oggi sto meglio di ieri. = 今天我感觉比昨天好。" },
    { q: "选出与中文「我哥哥住在伦敦。」对应的意大利语", options: ["Oggi sto meglio di ieri.", "Mio fratello maggiore vive a Londra.", "Questo film è più noioso che interessante.", "In treno è più comodo che in aereo."], a: 1, explain: "Mio fratello maggiore vive a Londra. = 我哥哥住在伦敦。" },
    { q: "Oggi parli ___ di ieri.", options: ["meglio", "migliore", "più bene"], a: 0, explain: "修饰动词 parli 用副词 meglio。" },
    { q: "选出意大利语「Questo vino è migliore di quello che abbiamo bevuto ieri.」的正确中文意思", options: ["这葡萄酒比昨天喝的那瓶好。", "我哥哥住在伦敦。", "读比说容易。", "今天我感觉比昨天好。"], a: 0, explain: "Questo vino è migliore di quello che abbiamo bevuto ieri. = 这葡萄酒比昨天喝的那瓶好。" },
    { q: "选出与中文「坐火车比坐飞机更舒服。」对应的意大利语", options: ["In treno è più comodo che in aereo.", "Questo film è più noioso che interessante.", "Mio fratello maggiore vive a Londra.", "Oggi sto meglio di ieri."], a: 0, explain: "In treno è più comodo che in aereo. = 坐火车比坐飞机更舒服。" },
    { q: "Il cibo italiano è buonissimo, ___ quello cinese.", a: [["come","quanto"]], explain: "buonissimo come/quanto quello cinese。", type: 'fill' },
    { q: "Marco è ___ della classe.", options: ["il più alto", "il più alto, ", "più alto"], a: 0, explain: "相对最高级：il più alto della classe。" }
  ]
},
{
  id: 23, level: 'B1', titleIt: 'Pronomi relativi che e cui', titleZh: '关系代词 che 与 cui', tagline: '把两句话缝成一句：il libro che leggo, la città in cui vivo, il cui autore…',
  minutes: 24,
  objectives: ['掌握 che 作主语和直接宾语的关系从句', '掌握 cui 与介词搭配（a cui, di cui, in cui, con cui）', '理解 il cui 的所属用法和 il quale 的替代作用'],
  ruleSections: [
    {
      title: 'che：万能的关系代词', it: 'Il pronome relativo che',
      blocks: [
        { type: 'p', html: '<span class="it">che</span> 可以指人或物、阳性或阴性、单数或复数，在从句中作<b>主语</b>或<b>直接宾语</b>；作直接宾语时不能省略。' },
        { type: 'examples', items: [ { it: 'Il libro che leggo è molto interessante.', zh: '我正在读的这本书很有趣。（che = 宾语）' }, { it: 'La ragazza che parla è mia sorella.', zh: '正在说话的女孩是我姐姐。（che = 主语）' }, { it: 'Gli studenti che studiano molto passano l’esame.', zh: '学习刻苦的学生能通过考试。' } ] },
        { type: 'note', html: '<b>对照：</b>先行词是直接宾语时，从句用 <span class="it">che</span>；如果从句中需要一个直接宾语代词 <span class="it">lo/la/li/le</span>，不能再保留：<span class="it">Il libro che leggo</span>（不是 <span class="it">che lo leggo</span>）。' }
      ]
    },
    {
      title: 'cui：介词后面的关系代词', it: 'Il pronome relativo cui',
      blocks: [
        { type: 'p', html: '<span class="it">cui</span> 本身等于“介词 + 关系代词”，常与 <span class="it">a, di, da, in, con, per, su, tra</span> 等连用，指人或物均可，形式不随性数变化。' },
        { type: 'table', head: ['搭配', '含义', '例'], rows: [['a cui', '给谁/对谁', 'La persona a cui ho parlato è Marta.'], ['di cui', '关于/属于', 'Il libro di cui ti ho parlato è nuovo.'], ['in cui', '在……里/时', 'La città in cui vivo è Milano.'], ['con cui', '和……一起/用……', 'L’amico con cui studio è cinese.'], ['da cui', '从……', 'Il paese da cui vengo è la Cina.'], ['per cui', '为此/因此', 'Ecco il motivo per cui sono qui.']] },
        { type: 'examples', items: [ { it: 'La casa in cui abitiamo è vicina al centro.', zh: '我们住的房子离市中心很近。' }, { it: 'Ecco il motivo per cui sono qui.', zh: '这就是我在这里的原因。' }, { it: 'L’amico con cui studio è cinese.', zh: '和我一起学习的朋友是中国人。' } ] }
      ]
    },
    {
      title: 'il cui 与 il quale', it: 'Il cui e il quale',
      blocks: [
        { type: 'ul', items: ['<b>il cui / la cui / i cui / le cui</b>：表示所属，相当于“whose / of whom / of which”，<b>与后面被拥有的名词性数一致</b>：<span class="it">Lo scrittore il cui libro ho letto</span>（我读过其书的作家）；<span class="it">la scrittrice la cui opera è famosa</span>。', '<b>il quale / la quale / i quali / le quali</b>：与 <span class="it">che/cui</span> 同义，但更正式，常与介词连用：<span class="it">Il professore con il quale parlavo</span>；<span class="it">Le ragioni per le quali sono partito</span>。', '介词 + il quale 可缩合：<span class="it">al quale, dalla quale, nei quali, sulle quali</span>。', '<b>chi</b>：只指人，意为“谁/那些……的人”，动词用第三人称单数：<span class="it">Chi studia, impara.</span>（学习者有所得。）<span class="it">Chi non lavora, non mangia.</span>'] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先看从句缺什么：缺主语/直接宾语 → che；缺“介词 + 宾语” → 介词 + cui；缺“某人的/某物的” → il cui / la cui / i cui / le cui（看后面名词的性数）。拿不准介词时，把原句还原：Vivo in una città → La città in cui vivo。' },
  exercises: [
    {
      id: '23-1', type: 'fill', title: '填 che, cui 或 il cui', instruction: '用 che, cui（必要时加介词）或 il cui 填空。',
      items: [
        { q: 'Il libro ___ leggo è molto interessante.', a: [['che']], hint: '从句缺直接宾语', explain: 'leggo il libro → che leggo。' },
        { q: 'La ragazza ___ parla è mia sorella.', a: [['che']], hint: '从句缺主语', explain: 'la ragazza parla → che parla。' },
        { q: 'La persona a ___ ho parlato è Marta.', a: [['cui']], hint: 'parlare a qualcuno', explain: 'a cui ho parlato。' },
        { q: 'La città in ___ vivo è Milano.', a: [['cui']], hint: 'vivere in una città', explain: 'in cui vivo。' },
        { q: 'Lo scrittore ___ libro ho letto è famoso.', a: [['il cui']], hint: '“他的书”', explain: 'libro 阳性单数 → il cui libro。' },
        { q: 'La ragazza con ___ studio è cinese.', a: [['cui']], hint: 'studiare con qualcuno', explain: 'con cui studio。' }
      ]
    },
    {
      id: '23-2', type: 'choice', title: '选对关系代词', instruction: '选择正确的形式。',
      items: [
        { q: 'Il film ___ abbiamo visto ieri era bellissimo.', options: ['che', 'cui', 'il quale'], a: 0, explain: '从句缺直接宾语 → che。' },
        { q: 'La casa ___ abitano è vicina al centro.', options: ['in cui', 'a cui', 'di cui'], a: 0, explain: 'abitare in una casa → in cui。' },
        { q: 'Ecco il motivo ___ sono qui.', options: ['per cui', 'a cui', 'che'], a: 0, explain: 'il motivo per cui…：……的原因。' },
        { q: 'La scrittrice ___ opera è famosa vive a Roma.', options: ['la cui', 'il cui', 'cui'], a: 0, explain: 'opera 阴性单数 → la cui opera。' },
        { q: 'Il professore con ___ parlavo è il mio tutor.', options: ['il quale', 'cui', 'che'], a: 0, explain: 'con + il quale（更正式）或 con cui 均可；此处 con il quale 正确。' },
        { q: '___ studia, impara.', options: ['Chi', 'Che', 'Cui'], a: 0, explain: 'Chi = 那些……的人，动词第三人称单数。' }
      ]
    },
    {
      id: '23-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '这就是我在这里的原因。', a: 'Questo è il motivo per cui sono qui.', tokens: ['è', 'il', 'motivo', 'per', 'cui', 'sono', 'qui.', 'Questo'], explain: 'per cui 引导关系从句。' },
        { zh: '和我一起学习的朋友是中国人。', a: 'L’amico con cui studio è cinese.', tokens: ['con', 'cui', 'studio', 'è', 'cinese.', 'L’amico'], explain: 'con cui = 和他一起。' }
      ]
    }
  ],
  quiz: [
    { q: "La ragazza ___ ho incontrato ieri è simpatica.", options: ["che", "cui", "a cui"], a: 0, explain: "从句缺直接宾语 → che。" },
    { q: "Il paese ___ vengo è la Cina.", options: ["da cui", "in cui", "a cui"], a: 0, explain: "venire da un paese → da cui。" },
    { q: "Lo studente ___ zaino è nuovo è Luca.", options: ["il cui", "la cui", "cui"], a: 0, explain: "zaino 阳性单数 → il cui zaino。" },
    { q: "La città ___ vivo è molto antica. (介词 + cui)", a: [["in cui"]], explain: "vivere in una città → in cui。", type: 'fill' },
    { q: "___ studia, impara.", options: ["Chi", "Che", "Cui"], a: 0, explain: "Chi = 那些……的人，动词第三人称单数。" },
    { q: "选出意大利语「Ecco il motivo per cui sono qui.」的正确中文意思", options: ["我正在读的这本书很有趣。（che = 宾语）", "我们住的房子离市中心很近。", "这就是我在这里的原因。", "正在说话的女孩是我姐姐。（che = 主语）"], a: 2, explain: "Ecco il motivo per cui sono qui. = 这就是我在这里的原因。" },
    { q: "___ con cui studio è cinese.（和我一起学习的朋友是中国人。）", a: [["L’amico"]], explain: "完整句子：L’amico con cui studio è cinese.", type: 'fill' },
    { q: "Il professore con ___ parlavo è il mio tutor.", options: ["il quale", "cui", "che"], a: 0, explain: "con + il quale（更正式）或 con cui 均可；此处 con il quale 正确。" },
    { q: "选出与中文「这就是我在这里的原因。」对应的意大利语", options: ["Ecco il motivo per cui sono qui.", "La casa in cui abitiamo è vicina al centro.", "L’amico con cui studio è cinese.", "La ragazza che parla è mia sorella."], a: 0, explain: "Ecco il motivo per cui sono qui. = 这就是我在这里的原因。" },
    { q: "选出与中文「和我一起学习的朋友是中国人。」对应的意大利语", options: ["L’amico con cui studio è cinese.", "Ecco il motivo per cui sono qui.", "La casa in cui abitiamo è vicina al centro.", "La ragazza che parla è mia sorella."], a: 0, explain: "L’amico con cui studio è cinese. = 和我一起学习的朋友是中国人。" },
    { q: "La persona a ___ ho parlato è Marta.", a: [["cui"]], explain: "a cui ho parlato。", type: 'fill' },
    { q: "选出意大利语「Gli studenti che studiano molto passano l’esame.」的正确中文意思", options: ["和我一起学习的朋友是中国人。", "这就是我在这里的原因。", "学习刻苦的学生能通过考试。", "我们住的房子离市中心很近。"], a: 2, explain: "Gli studenti che studiano molto passano l’esame. = 学习刻苦的学生能通过考试。" },
    { q: "选出与中文「正在说话的女孩是我姐姐。（che = 主语）」对应的意大利语", options: ["La ragazza che parla è mia sorella.", "Il libro che leggo è molto interessante.", "La casa in cui abitiamo è vicina al centro.", "Ecco il motivo per cui sono qui."], a: 0, explain: "La ragazza che parla è mia sorella. = 正在说话的女孩是我姐姐。（che = 主语）" },
    { q: "La città in ___ vivo è Milano.", a: [["cui"]], explain: "in cui vivo。", type: 'fill' },
    { q: "___ è il motivo per cui sono qui.（这就是我在这里的原因。）", a: [["Questo"]], explain: "完整句子：Questo è il motivo per cui sono qui.", type: 'fill' },
    { q: "Ecco il motivo ___ sono qui.", options: ["per cui", "a cui", "che"], a: 0, explain: "il motivo per cui…：……的原因。" },
    { q: "选出意大利语「Il libro che leggo è molto interessante.」的正确中文意思", options: ["学习刻苦的学生能通过考试。", "我正在读的这本书很有趣。（che = 宾语）", "我们住的房子离市中心很近。", "这就是我在这里的原因。"], a: 1, explain: "Il libro che leggo è molto interessante. = 我正在读的这本书很有趣。（che = 宾语）" },
    { q: "选出意大利语「L’amico con cui studio è cinese.」的正确中文意思", options: ["正在说话的女孩是我姐姐。（che = 主语）", "和我一起学习的朋友是中国人。", "我们住的房子离市中心很近。", "我正在读的这本书很有趣。（che = 宾语）"], a: 1, explain: "L’amico con cui studio è cinese. = 和我一起学习的朋友是中国人。" },
    { q: "选出意大利语「La casa in cui abitiamo è vicina al centro.」的正确中文意思", options: ["我正在读的这本书很有趣。（che = 宾语）", "和我一起学习的朋友是中国人。", "我们住的房子离市中心很近。", "正在说话的女孩是我姐姐。（che = 主语）"], a: 2, explain: "La casa in cui abitiamo è vicina al centro. = 我们住的房子离市中心很近。" },
    { q: "Il libro ___ leggo è molto interessante.", a: [["che"]], explain: "leggo il libro → che leggo。", type: 'fill' }
  ]
},
{
  id: 24, level: 'B1', titleIt: 'Trapassato prossimo', titleZh: '过去完成时', tagline: '“等我到的时候，电影已经开始了”：过去的过去。',
  minutes: 20,
  objectives: ['掌握 trapassato prossimo 的构成', '理解“过去之前”的时间关系', '正确选择 avere / essere 并配合过去分词'],
  ruleSections: [
    {
      title: '构成：未完成过去时助动词 + 过去分词', it: 'Forma del trapassato prossimo',
      blocks: [
        { type: 'p', html: '过去完成时由 <b>avere 或 essere 的未完成过去时 + 过去分词</b>构成。选择助动词和分词配合的规则与近过去时完全相同，只是助动词变成了 <span class="it">avevo / ero</span> 系列。' },
        { type: 'table', head: ['人称', 'mangiare (avere)', 'andare (essere)', 'arrivare (essere)'], rows: [['io', 'avevo mangiato', 'ero andato/a', 'ero arrivato/a'], ['tu', 'avevi mangiato', 'eri andato/a', 'eri arrivato/a'], ['lui/lei', 'aveva mangiato', 'era andato/a', 'era arrivato/a'], ['noi', 'avevamo mangiato', 'eravamo andati/e', 'eravamo arrivati/e'], ['voi', 'avevate mangiato', 'eravate andati/e', 'eravate arrivati/e'], ['loro', 'avevano mangiato', 'erano andati/e', 'erano arrivati/e']] },
        { type: 'examples', items: [ { it: 'Quando siamo arrivati al cinema, il film era già cominciato.', zh: '我们到电影院时，电影已经开始了。' }, { it: 'Non avevo mai visto un panorama così bello.', zh: '我从未见过这么美的风景。' }, { it: 'Ci siamo resi conto che avevamo sbagliato strada.', zh: '我们意识到我们走错路了。' } ] }
      ]
    },
    {
      title: '什么时候用？', it: 'Uso del trapassato prossimo',
      blocks: [
        { type: 'ul', items: ['<b>过去的过去</b>：先发生的动作用 trapassato，后发生的用近过去时/未完成过去时。<span class="it">Quando sono uscito, aveva smesso di piovere.</span>', '<b>常与 già, mai, ancora, prima, dopo che, quando</b> 连用：<span class="it">Non ero mai stato in Italia prima di quel viaggio.</span>', '<b>间接引语中的过去完成</b>（第 34 单元）：<span class="it">Ha detto che aveva già visto il film.</span>', '<b>与近过去时的区别</b>：<span class="it">Il film è cominciato</span>（电影开始了，单一事件）；<span class="it">Il film era già cominciato</span>（电影早已开始，为另一过去动作提供背景）。'] },
        { type: 'examples', items: [ { it: 'Prima di trasferirsi a Milano, Luca aveva vissuto a Londra.', zh: '搬到米兰之前，卢卡曾在伦敦生活过。' }, { it: 'Non sapevo che tu avessi già comprato i biglietti. (congiuntivo, 见第 26 单元)', zh: '我不知道你已经买了票。' }, { it: 'Quando è arrivata Anna, noi avevamo già finito la cena.', zh: '安娜到的时候，我们已经吃完饭了。' } ] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '把 trapassato 想成“近过去时的过去版”：ho mangiato → avevo mangiato；sono andato → ero andato。写句子时先排时间轴：最早发生的那个动作用 trapassato。' },
  exercises: [
    {
      id: '24-1', type: 'fill', title: '过去之前', instruction: '用括号中动词的过去完成时填空（注意 essere 时分词配合）。',
      items: [
        { q: 'Quando siamo arrivati al cinema, il film ___ già ___ . (cominciare)', a: [['era'], ['cominciato']], hint: 'cominciare 用 essere；il film 阳性单数', explain: 'era già cominciato。' },
        { q: 'Non ___ mai ___ un panorama così bello. (vedere, io)', a: [['avevo'], ['visto']], hint: 'vedere → visto；avere', explain: 'Non avevo mai visto…。' },
        { q: 'Prima di trasferirsi a Milano, Luca ___ ___ a Londra. (vivere)', a: [['aveva'], ['vissuto']], hint: 'vivere 用 avere', explain: 'aveva vissuto a Londra。' },
        { q: 'Quando è arrivata Anna, noi ___ già ___ la cena. (finire)', a: [['avevamo'], ['finito']], hint: 'finire 用 avere', explain: 'avevamo già finito la cena。' },
        { q: 'Le ragazze ___ ___ tardi. (arrivare)', a: [['erano'], ['arrivate']], hint: 'arrivare 用 essere；ragazze 阴性复数', explain: 'erano arrivate tardi。' },
        { q: 'Non sapevo che tu ___ già ___ i biglietti. (comprare, congiuntivo trapassato)', a: [['avessi'], ['comprato']], hint: 'congiuntivo trapassato：avessi comprato', explain: 'Non sapevo che tu avessi già comprato i biglietti。' }
      ]
    },
    {
      id: '24-2', type: 'choice', title: '先发生的是哪一个？', instruction: '选择正确的时态形式。',
      items: [
        { q: 'Quando siamo usciti, ___ di piovere.', options: ['aveva smesso', 'ha smesso', 'smetteva'], a: 0, explain: '在我们出去之前就已经停了 → aveva smesso。' },
        { q: 'Ieri sera ___ un film, poi siamo andati a letto.', options: ['abbiamo visto', 'avevamo visto', 'vedevamo'], a: 0, explain: '昨晚看完电影然后睡觉，按时间顺序叙述 → 近过去时。' },
        { q: 'Non ___ mai ___ in Italia prima di quel viaggio. (essere, io)', options: ['ero stato', 'sono stato', 'avevo stato'], a: 0, explain: 'essere 用未完成过去时助动词：ero stato。' },
        { q: 'Appena ___ la doccia, ha ricevuto una telefonata.', options: ['aveva fatto', 'ha fatto', 'faceva'], a: 0, explain: '电话之前已经洗完澡 → aveva fatto。' }
      ]
    },
    {
      id: '24-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '我们到电影院时，电影已经开始了。', a: 'Quando siamo arrivati al cinema, il film era già cominciato.', tokens: ['arrivati', 'al', 'cinema,', 'il', 'film', 'era', 'già', 'cominciato.', 'Quando', 'siamo'], explain: '先发生的用 trapassato：era già cominciato。' },
        { zh: '在搬到米兰之前，卢卡曾在伦敦生活。', a: 'Prima di trasferirsi a Milano, Luca aveva vissuto a Londra.', tokens: ['di', 'trasferirsi', 'a', 'Milano,', 'Luca', 'aveva', 'vissuto', 'a', 'Londra.', 'Prima'], explain: 'trapassato：aveva vissuto。' }
      ]
    }
  ],
  quiz: [
    { q: "Quando ho visto Marco, ___ già ___ . (partire)", options: ["era partito", "è partito", "partiva"], a: 0, explain: "“已经走了” → era già partito。" },
    { q: "Non ___ mai visto un film così bello.", options: ["avevo", "ho", "ero"], a: 0, explain: "vedere 用 avere：avevo visto。" },
    { q: "Le ragazze ___ arrivate prima di noi.", options: ["erano", "avevano", "sono"], a: 0, explain: "arrivare 用 essere：erano arrivate。" },
    { q: "Dopo che ___ ___ , siamo usciti. (mangiare, noi)", a: [["avevamo"],["mangiato"]], explain: "avevamo mangiato。", type: 'fill' },
    { q: "Ieri sera ___ un film, poi siamo andati a letto.", options: ["abbiamo visto", "avevamo visto", "vedevamo"], a: 0, explain: "昨晚看完电影然后睡觉，按时间顺序叙述 → 近过去时。" },
    { q: "Le ragazze ___ ___ tardi. (arrivare)", a: [["erano"],["arrivate"]], explain: "erano arrivate tardi。", type: 'fill' },
    { q: "选出与中文「我们意识到我们走错路了。」对应的意大利语", options: ["Quando siamo arrivati al cinema, il film era già cominciato.", "Quando è arrivata Anna, noi avevamo già finito la cena.", "Ci siamo resi conto che avevamo sbagliato strada.", "Non avevo mai visto un panorama così bello."], a: 2, explain: "Ci siamo resi conto che avevamo sbagliato strada. = 我们意识到我们走错路了。" },
    { q: "Quando è arrivata Anna, noi ___ già ___ la cena. (finire)", a: [["avevamo"],["finito"]], explain: "avevamo già finito la cena。", type: 'fill' },
    { q: "___ di trasferirsi a Milano, Luca aveva vissuto a Londra.（在搬到米兰之前，卢卡曾在伦敦生活。）", a: [["Prima"]], explain: "完整句子：Prima di trasferirsi a Milano, Luca aveva vissuto a Londra.", type: 'fill' },
    { q: "选出与中文「安娜到的时候，我们已经吃完饭了。」对应的意大利语", options: ["Prima di trasferirsi a Milano, Luca aveva vissuto a Londra.", "Ci siamo resi conto che avevamo sbagliato strada.", "Quando siamo arrivati al cinema, il film era già cominciato.", "Quando è arrivata Anna, noi avevamo già finito la cena."], a: 3, explain: "Quando è arrivata Anna, noi avevamo già finito la cena. = 安娜到的时候，我们已经吃完饭了。" },
    { q: "选出意大利语「Prima di trasferirsi a Milano, Luca aveva vissuto a Londra.」的正确中文意思", options: ["我不知道你已经买了票。", "我们意识到我们走错路了。", "我从未见过这么美的风景。", "搬到米兰之前，卢卡曾在伦敦生活过。"], a: 3, explain: "Prima di trasferirsi a Milano, Luca aveva vissuto a Londra. = 搬到米兰之前，卢卡曾在伦敦生活过。" },
    { q: "选出意大利语「Non avevo mai visto un panorama così bello.」的正确中文意思", options: ["我从未见过这么美的风景。", "搬到米兰之前，卢卡曾在伦敦生活过。", "我们意识到我们走错路了。", "我不知道你已经买了票。"], a: 0, explain: "Non avevo mai visto un panorama così bello. = 我从未见过这么美的风景。" },
    { q: "选出意大利语「Non sapevo che tu avessi già comprato i biglietti. (congiuntivo, 见第 26 单元)」的正确中文意思", options: ["我们意识到我们走错路了。", "我不知道你已经买了票。", "我从未见过这么美的风景。", "我们到电影院时，电影已经开始了。"], a: 1, explain: "Non sapevo che tu avessi già comprato i biglietti. (congiuntivo, 见第 26 单元) = 我不知道你已经买了票。" },
    { q: "选出与中文「我们到电影院时，电影已经开始了。」对应的意大利语", options: ["Non sapevo che tu avessi già comprato i biglietti. (congiuntivo, 见第 26 单元)", "Non avevo mai visto un panorama così bello.", "Ci siamo resi conto che avevamo sbagliato strada.", "Quando siamo arrivati al cinema, il film era già cominciato."], a: 3, explain: "Quando siamo arrivati al cinema, il film era già cominciato. = 我们到电影院时，电影已经开始了。" },
    { q: "Quando siamo usciti, ___ di piovere.", options: ["aveva smesso", "ha smesso", "smetteva"], a: 0, explain: "在我们出去之前就已经停了 → aveva smesso。" },
    { q: "Prima di trasferirsi a Milano, Luca ___ ___ a Londra. (vivere)", a: [["aveva"],["vissuto"]], explain: "aveva vissuto a Londra。", type: 'fill' },
    { q: "选出与中文「搬到米兰之前，卢卡曾在伦敦生活过。」对应的意大利语", options: ["Non sapevo che tu avessi già comprato i biglietti. (congiuntivo, 见第 26 单元)", "Ci siamo resi conto che avevamo sbagliato strada.", "Quando siamo arrivati al cinema, il film era già cominciato.", "Prima di trasferirsi a Milano, Luca aveva vissuto a Londra."], a: 3, explain: "Prima di trasferirsi a Milano, Luca aveva vissuto a Londra. = 搬到米兰之前，卢卡曾在伦敦生活过。" },
    { q: "选出意大利语「Quando siamo arrivati al cinema, il film era già cominciato.」的正确中文意思", options: ["我从未见过这么美的风景。", "我不知道你已经买了票。", "我们到电影院时，电影已经开始了。", "安娜到的时候，我们已经吃完饭了。"], a: 2, explain: "Quando siamo arrivati al cinema, il film era già cominciato. = 我们到电影院时，电影已经开始了。" },
    { q: "选出意大利语「Ci siamo resi conto che avevamo sbagliato strada.」的正确中文意思", options: ["我们意识到我们走错路了。", "我们到电影院时，电影已经开始了。", "安娜到的时候，我们已经吃完饭了。", "搬到米兰之前，卢卡曾在伦敦生活过。"], a: 0, explain: "Ci siamo resi conto che avevamo sbagliato strada. = 我们意识到我们走错路了。" },
    { q: "Non ___ mai ___ un panorama così bello. (vedere, io)", a: [["avevo"],["visto"]], explain: "Non avevo mai visto…。", type: 'fill' }
  ]
},
{
  id: 25, level: 'B1', titleIt: 'Imperativo diretto', titleZh: '直接命令式', tagline: 'Parla! Parliamo! Parlate! 给建议、下指令，还能把代词挂在后面。',
  minutes: 24,
  objectives: ['掌握 tu / noi / voi 的肯定与否定命令式', '记住常用不规则命令式形式', '掌握命令式与直接、间接代词的连写'],
  ruleSections: [
    {
      title: '肯定命令式：tu, noi, voi', it: 'Imperativo diretto',
      blocks: [
        { type: 'p', html: '直接命令式用于熟悉的 <span class="it">tu</span>、包括说话人的 <span class="it">noi</span>（“咱们……”）和 <span class="it">voi</span>。词尾很规律：<span class="it">-are → -a / -iamo / -ate</span>；<span class="it">-ere → -i / -iamo / -ete</span>；<span class="it">-ire → -i / -iamo / -ite</span>（-isc 型：<span class="it">finisci / finiamo / finite</span>）。' },
        { type: 'table', head: ['动词', 'tu', 'noi', 'voi'], rows: [['parlare', 'parla!', 'parliamo!', 'parlate!'], ['prendere', 'prendi!', 'prendiamo!', 'prendete!'], ['dormire', 'dormi!', 'dormiamo!', 'dormite!'], ['finire', 'finisci!', 'finiamo!', 'finite!'], ['essere', 'sii!', 'siamo!', 'siate!'], ['avere', 'abbi!', 'abbiamo!', 'abbiate!'], ['andare', 'va’ / vai!', 'andiamo!', 'andate!'], ['fare', 'fa’ / fai!', 'facciamo!', 'fate!'], ['dire', 'di’!', 'diciamo!', 'dite!'], ['dare', 'da’ / dai!', 'diamo!', 'date!'], ['stare', 'sta’ / stai!', 'stiamo!', 'state!'], ['sapere', 'sappi!', 'sappiamo!', 'sappiate!']] },
        { type: 'examples', items: [ { it: 'Parla più lentamente, per favore!', zh: '请说慢一点！' }, { it: 'Andiamo al cinema stasera!', zh: '今晚咱们去看电影吧！' }, { it: 'Fate silenzio, ragazzi!', zh: '孩子们，安静！' } ] }
      ]
    },
    {
      title: '否定命令式与代词连写', it: 'Imperativo negativo e pronomi',
      blocks: [
        { type: 'ul', items: ['<b>tu 否定</b>：<span class="it">non + 不定式</span>。<span class="it">Non parlare!</span> / <span class="it">Non andare!</span> / <span class="it">Non essere timido!</span>', '<b>noi / voi 否定</b>：正常加 non。<span class="it">Non parliamo! / Non parlate!</span>', '<b>尊称 Lei 否定</b>：<span class="it">Non parli! / Non vada! / Non sia…!</span>（见第 27 单元）', '<b>肯定命令式 + 一个代词</b>：代词连写在命令式后。<span class="it">Dimmi!</span>（告诉我！）<span class="it">Prendilo!</span>（拿着它！）<span class="it">Aiutami!</span>（帮帮我！）', '<b>肯定命令式 + 两个代词</b>：按组合代词规则连写。<span class="it">Dammelo!</span>（把它给我！）<span class="it">Dimmi la verità → Dimmi la verità / Dimmela!</span> <span class="it">Portaglielo!</span>（把它带给他！）', '<b>tu 否定 + 代词</b>：代词回到动词前。<span class="it">Non dirmelo!</span>（别告诉我！）<span class="it">Non prenderlo!</span>（别拿它！）', '<b>noi / voi 肯定 + 代词</b>：连写。<span class="it">Diamogli una mano!</span>（咱们帮他一把！）<span class="it">Fatelo subito!</span>（你们马上做！）'] },
        { type: 'examples', items: [ { it: 'Dimmi che cosa è successo!', zh: '告诉我发生了什么！' }, { it: 'Prendi il libro e portalo a Marco → Prendilo e portaglielo!', zh: '把书拿给马尔科 → 拿着它带给他！' }, { it: 'Non me lo dire, non voglio saperlo.', zh: '别告诉我，我不想知道。' } ] },
        { type: 'note', html: '<b>不规则 tu 形式的省音</b>：<span class="it">da’</span>（给）、<span class="it">fa’</span>（做）、<span class="it">sta’</span>（待着）、<span class="it">va’</span>（去）、<span class="it">di’</span>（说）在代词前要双写首字母：<span class="it">dammi, fammi, stammi, vattene, dimmi</span>。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '肯定命令式：-are 用 -a，-ere/-ire 用 -i；noi 全是 -iamo，voi 就是现在时去掉主语。tu 否定最省事：non + 动词原形。代词口诀：肯定贴后面，否定（tu）放前面；两个代词按 me lo / glielo 规则合成。' },
  exercises: [
    {
      id: '25-1', type: 'fill', title: '命令式变位', instruction: '用括号中动词的肯定命令式（tu 或 voi，依语境）填空。',
      items: [
        { q: '___ più lentamente, per favore! (parlare, tu)', a: [['parla']], hint: '-are, tu → -a', explain: 'parla!。' },
        { q: '___ silenzio, ragazzi! (fare, voi)', a: [['fate']], hint: 'voi 用现在时形式', explain: 'fate silenzio!。' },
        { q: '___ al cinema stasera! (andare, noi)', a: [['andiamo']], hint: 'noi 命令式', explain: 'andiamo!。' },
        { q: '___ attento! (essere, tu)', a: [['sii']], hint: 'essere 不规则', explain: 'sii attento!。' },
        { q: '___ pure, signora! (entrare, Lei)', a: [['entri']], hint: '尊称用第三人称虚拟式', explain: 'Entri pure!：您请进。' },
        { q: '___ il libro sul tavolo! (mettere, tu)', a: [['metti']], hint: '-ere, tu → -i', explain: 'metti!。' }
      ]
    },
    {
      id: '25-2', type: 'choice', title: '命令式与代词', instruction: '选择正确的形式。',
      items: [
        { q: '___ che cosa è successo! (dire a me)', options: ['Dimmi', 'Dimi', 'Mi di’'], a: 0, explain: 'di’ + mi → dimmi（双写 m）。' },
        { q: '___! È un segreto. (non dire a me + lo)', options: ['Non dirmelo', 'Non dimmelo', 'Dimmelo non'], a: 0, explain: 'tu 否定命令式代词前置：Non me lo dire / Non dirmelo。' },
        { q: 'Il libro? ___ a Marco! (portare a lui + lo)', options: ['Portaglielo', 'Portaglie lo', 'Glielo porta'], a: 0, explain: 'porta + gli + lo → portaglielo。' },
        { q: 'Ragazzi, ___ i compiti! (fare)', options: ['fate', 'facci', 'fai'], a: 0, explain: 'voi 命令式 fare → fate。' },
        { q: '___! Non c’è tempo! (andare via, tu)', options: ['Vattene', 'Vai te ne', 'Te ne va'], a: 0, explain: 'andarsene 的命令式：Vattene!。' },
        { q: 'Signora, ___ pure! (accomodarsi, Lei)', options: ['si accomodi', 'accomodati', 'accomodatevi'], a: 0, explain: '尊称命令式：si accomodi。' }
      ]
    },
    {
      id: '25-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '别告诉我，我不想知道。', a: 'Non me lo dire, non voglio saperlo.', tokens: ['me', 'lo', 'dire,', 'non', 'voglio', 'saperlo.', 'Non'], explain: '否定 tu 命令式：Non + 代词 + 不定式。' },
        { zh: '咱们帮他一把！', a: 'Diamogli una mano!', tokens: ['una', 'mano!', 'Diamogli'], explain: 'dare + gli 连写：diamogli。' }
      ]
    }
  ],
  quiz: [
    { q: "Ragazzi, ___ attenti!", options: ["siate", "siete", "sii"], a: 0, explain: "essere 的 voi 命令式：siate。" },
    { q: "___ il libro! (prendere, tu)", options: ["Prendi", "Prenda", "Prendete"], a: 0, explain: "prendere 的 tu 命令式：prendi。" },
    { q: "___ subito! (farlo, voi)", options: ["Fatelo", "Fate lo", "Lo fate"], a: 0, explain: "voi 肯定命令式 + lo 连写：Fatelo。" },
    { q: "___! (non preoccuparsi, tu)", a: [["non preoccuparti","non ti preoccupare"]], explain: "否定 tu 命令式：Non preoccuparti! / Non ti preoccupare!。", type: 'fill' },
    { q: "___! Non c’è tempo! (andare via, tu)", options: ["Vattene", "Vai te ne", "Te ne va"], a: 0, explain: "andarsene 的命令式：Vattene!。" },
    { q: "选出意大利语「Non me lo dire, non voglio saperlo.」的正确中文意思", options: ["孩子们，安静！", "告诉我发生了什么！", "今晚咱们去看电影吧！", "别告诉我，我不想知道。"], a: 3, explain: "Non me lo dire, non voglio saperlo. = 别告诉我，我不想知道。" },
    { q: "___ una mano!（咱们帮他一把！）", a: [["Diamogli"]], explain: "完整句子：Diamogli una mano!", type: 'fill' },
    { q: "Signora, ___ pure! (accomodarsi, Lei)", options: ["si accomodi", "accomodati", "accomodatevi"], a: 0, explain: "尊称命令式：si accomodi。" },
    { q: "选出与中文「孩子们，安静！」对应的意大利语", options: ["Parla più lentamente, per favore!", "Andiamo al cinema stasera!", "Prendi il libro e portalo a Marco → Prendilo e portaglielo!", "Fate silenzio, ragazzi!"], a: 3, explain: "Fate silenzio, ragazzi! = 孩子们，安静！" },
    { q: "___ che cosa è successo! (dire a me)", options: ["Dimmi", "Dimi", "Mi di’"], a: 0, explain: "di’ + mi → dimmi（双写 m）。" },
    { q: "选出与中文「请说慢一点！」对应的意大利语", options: ["Fate silenzio, ragazzi!", "Non me lo dire, non voglio saperlo.", "Andiamo al cinema stasera!", "Parla più lentamente, per favore!"], a: 3, explain: "Parla più lentamente, per favore! = 请说慢一点！" },
    { q: "选出与中文「把书拿给马尔科 → 拿着它带给他！」对应的意大利语", options: ["Parla più lentamente, per favore!", "Prendi il libro e portalo a Marco → Prendilo e portaglielo!", "Fate silenzio, ragazzi!", "Andiamo al cinema stasera!"], a: 1, explain: "Prendi il libro e portalo a Marco → Prendilo e portaglielo! = 把书拿给马尔科 → 拿着它带给他！" },
    { q: "___ attento! (essere, tu)", a: [["sii"]], explain: "sii attento!。", type: 'fill' },
    { q: "___ silenzio, ragazzi! (fare, voi)", a: [["fate"]], explain: "fate silenzio!。", type: 'fill' },
    { q: "Il libro? ___ a Marco! (portare a lui + lo)", options: ["Portaglielo", "Portaglie lo", "Glielo porta"], a: 0, explain: "porta + gli + lo → portaglielo。" },
    { q: "___! È un segreto. (non dire a me + lo)", options: ["Non dirmelo", "Non dimmelo", "Dimmelo non"], a: 0, explain: "tu 否定命令式代词前置：Non me lo dire / Non dirmelo。" },
    { q: "选出意大利语「Andiamo al cinema stasera!」的正确中文意思", options: ["告诉我发生了什么！", "别告诉我，我不想知道。", "今晚咱们去看电影吧！", "把书拿给马尔科 → 拿着它带给他！"], a: 2, explain: "Andiamo al cinema stasera! = 今晚咱们去看电影吧！" },
    { q: "___ al cinema stasera! (andare, noi)", a: [["andiamo"]], explain: "andiamo!。", type: 'fill' },
    { q: "选出与中文「今晚咱们去看电影吧！」对应的意大利语", options: ["Non me lo dire, non voglio saperlo.", "Dimmi che cosa è successo!", "Andiamo al cinema stasera!", "Prendi il libro e portalo a Marco → Prendilo e portaglielo!"], a: 2, explain: "Andiamo al cinema stasera! = 今晚咱们去看电影吧！" },
    { q: "选出意大利语「Parla più lentamente, per favore!」的正确中文意思", options: ["告诉我发生了什么！", "孩子们，安静！", "别告诉我，我不想知道。", "请说慢一点！"], a: 3, explain: "Parla più lentamente, per favore! = 请说慢一点！" }
  ]
}
]);
