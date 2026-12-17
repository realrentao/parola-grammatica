/* Unità 26–34 · Livello B2 — Padroneggiare */
window.GRAMMAR_UNITS = (window.GRAMMAR_UNITS || []).concat([
{
  id: 26, level: 'B2', titleIt: 'Congiuntivo', titleZh: '虚拟式', tagline: '表达观点、愿望、怀疑和情感：从“陈述事实”转向“表达态度”。',
  minutes: 32,
  objectives: ['掌握虚拟式现在时、过去时、未完成过去时和过去完成时的形式', '掌握主句时态与虚拟式时态的搭配（concordanza）', '在观点、愿望、情感、怀疑和连词从句中正确使用虚拟式'],
  ruleSections: [
    {
      title: '虚拟式现在时与过去时', it: 'Congiuntivo presente e passato',
      blocks: [
        { type: 'p', html: '虚拟式通常放在 <span class="it">che</span> 引导的从句中，表达主观态度。现在时词尾：<span class="it">-are → -i, -i, -i, -iamo, -iate, -ino</span>；<span class="it">-ere → -a, -a, -a, -iamo, -iate, -ano</span>；<span class="it">-ire → -a（-isc 型 -isca）</span>。' },
        { type: 'table', head: ['人称', 'parlare', 'prendere', 'dormire', 'finire', 'essere / avere'], rows: [['io', 'parli', 'prenda', 'dorma', 'finisca', 'sia / abbia'], ['tu', 'parli', 'prenda', 'dorma', 'finisca', 'sia / abbia'], ['lui/lei', 'parli', 'prenda', 'dorma', 'finisca', 'sia / abbia'], ['noi', 'parliamo', 'prendiamo', 'dormiamo', 'finiamo', 'siamo / abbiamo'], ['voi', 'parliate', 'prendiate', 'dormiate', 'finiate', 'siate / abbiate'], ['loro', 'parlino', 'prendano', 'dormano', 'finiscano', 'siano / abbiano']] },
        { type: 'p', html: '高频不规则：<span class="it">andare → vada</span>；<span class="it">venire → venga</span>；<span class="it">fare → faccia</span>；<span class="it">dire → dica</span>；<span class="it">dare → dia</span>；<span class="it">stare → stia</span>；<span class="it">sapere → sappia</span>；<span class="it">potere → possa</span>；<span class="it">volere → voglia</span>；<span class="it">dovere → debba</span>；<span class="it">bere → beva</span>；<span class="it">uscire → esca</span>；<span class="it">rimanere → rimanga</span>。' },
        { type: 'p', html: '<b>虚拟式过去时</b> = <span class="it">abbia / sia + 过去分词</span>：<span class="it">abbia mangiato, sia andato/a</span>。表示在主句动作之前已经发生：<span class="it">Credo che Marco sia già partito.</span>' }
      ]
    },
    {
      title: '虚拟式未完成过去时与过去完成时', it: 'Congiuntivo imperfetto e trapassato',
      blocks: [
        { type: 'p', html: '未完成过去时词尾统一为 <span class="it">-ssi, -ssi, -sse, -ssimo, -ste, -ssero</span>：<span class="it">parlassi, prendessi, dormissi</span>；<span class="it">essere → fossi</span>，<span class="it">avere → avessi</span>。过去完成时 = <span class="it">avessi / fossi + 过去分词</span>。' },
        { type: 'table', head: ['人称', 'parlare', 'prendere', 'dormire', 'essere / avere'], rows: [['io', 'parlassi', 'prendessi', 'dormissi', 'fossi / avessi'], ['tu', 'parlassi', 'prendessi', 'dormissi', 'fossi / avessi'], ['lui/lei', 'parlasse', 'prendesse', 'dormisse', 'fosse / avesse'], ['noi', 'parlassimo', 'prendessimo', 'dormissimo', 'fossimo / avessimo'], ['voi', 'parlaste', 'prendeste', 'dormiste', 'foste / aveste'], ['loro', 'parlassero', 'prendessero', 'dormissero', 'fossero / avessero']] },
        { type: 'p', html: '不规则：<span class="it">fare → facessi</span>；<span class="it">dire → dicessi</span>；<span class="it">dare → dessi</span>；<span class="it">stare → stessi</span>；<span class="it">bere → bevessi</span>；<span class="it">venire → venissi</span>；<span class="it">potere → potessi</span>；<span class="it">volere → volessi</span>；<span class="it">dovere → dovessi</span>；<span class="it">sapere → sapessi</span>。' }
      ]
    },
    {
      title: '时态搭配：主句决定从句', it: 'Concordanza del congiuntivo',
      blocks: [
        { type: 'table', head: ['主句', '从句动作同时/之后', '从句动作之前'], rows: [['现在时 / 将来时', 'congiuntivo presente：Penso che venga.', 'congiuntivo passato：Penso che sia venuto.'], ['过去时 / 条件式', 'congiuntivo imperfetto：Pensavo che venisse.', 'congiuntivo trapassato：Pensavo che fosse venuto.']] },
        { type: 'examples', items: [ { it: 'Credo che Marco abiti a Milano.', zh: '我相信马尔科住在米兰。（同时）' }, { it: 'Credo che Marco sia già partito.', zh: '我相信马尔科已经出发了。（之前）' }, { it: 'Speravo che tu potessi venire.', zh: '我原本希望你能来。（过去主句 + 同时）' }, { it: 'Non sapevo che avessi già comprato i biglietti.', zh: '我不知道你已经买了票。（过去主句 + 更早）' } ] }
      ]
    },
    {
      title: '什么时候必须用虚拟式？', it: 'Uso del congiuntivo',
      blocks: [
        { type: 'ul', items: ['<b>观点与信念</b>：<span class="it">pensare, credere, sapere, immaginare, supporre</span> + che。但 <span class="it">secondo me</span> 后用陈述式。', '<b>愿望与需要</b>：<span class="it">volere che, desiderare che, sperare che, è necessario che, bisogna che</span>。', '<b>情感与评价</b>：<span class="it">mi piace che, mi dispiace che, sono contento che, è strano che, è meglio che</span>。', '<b>怀疑、可能性、不确定</b>：<span class="it">dubitare che, non sapere se, forse, è possibile che, sembra che</span>。', '<b>连词</b>：<span class="it">affinché, perché（为了）, benché, sebbene, nonostante, purché, prima che, senza che, a meno che</span>。', '<b>最高级与不定</b>：<span class="it">È il libro più interessante che abbia mai letto.</span> / <span class="it">Cerco qualcuno che parli cinese.</span>', '<b>不确定的先行词</b>：<span class="it">Voglio un appartamento che sia vicino al centro.</span>（若特指已知公寓则用陈述式：<span class="it">L’appartamento che è vicino al centro…</span>）。'] },
        { type: 'note', html: '<b>陈述式 vs 虚拟式：</b><span class="it">So che Marco è italiano.</span>（事实）↔ <span class="it">Credo che Marco sia italiano.</span>（主观判断）。<span class="it">È vero che…</span> 后通常用陈述式；<span class="it">È possibile che…</span> 后用虚拟式。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先记三套词尾：-i（-are 组）、-a（-ere/-ire 组）、-isca（finire 组）；essere 用 sia，avere 用 abbia。搭配口诀：“主现从现，主过从过；先发生就用完成体（passato / trapassato）”。' },
  exercises: [
    {
      id: '26-1', type: 'fill', title: '虚拟式现在时', instruction: '用括号中动词的虚拟式现在时填空。',
      items: [
        { q: 'Credo che Marco (abitare) ___ a Milano.', a: [['abiti']], hint: '-are → -i', explain: 'abitare → abiti。' },
        { q: 'Spero che tu (stare) ___ bene.', a: [['stia']], hint: 'stare 不规则', explain: 'stare → stia。' },
        { q: 'È necessario che voi (fare) ___ presto.', a: [['facciate']], hint: 'fare → faccia 组', explain: 'fare → facciate。' },
        { q: 'Penso che loro (essere) ___ italiani.', a: [['siano']], hint: 'essere 不规则', explain: 'essere → siano。' },
        { q: 'Voglio che tu (dire) ___ la verità.', a: [['dica']], hint: 'dire 不规则', explain: 'dire → dica。' },
        { q: 'Benché (piovere) ___ , usciamo lo stesso.', a: [['piova']], hint: 'piovere → piova', explain: 'piovere → piova。' }
      ]
    },
    {
      id: '26-2', type: 'choice', title: '虚拟式还是陈述式？', instruction: '选择正确的形式。',
      items: [
        { q: 'Penso che lui ___ ragione.', options: ['abbia', 'ha', 'aveva'], a: 0, explain: 'pensare che + 虚拟式：abbia。' },
        { q: 'Secondo me, lui ___ ragione.', options: ['ha', 'abbia', 'avrebbe'], a: 0, explain: 'secondo me 后用陈述式：ha。' },
        { q: 'Non sapevo che tu ___ già comprato i biglietti.', options: ['avessi', 'hai', 'avevi'], a: 0, explain: '过去主句 + 更早动作 → 虚拟式过去完成时 avessi comprato。' },
        { q: 'È il film più bello che ___ mai visto.', options: ['abbia', 'ho', 'avevo'], a: 0, explain: '最高级后的关系从句用虚拟式：abbia visto。' },
        { q: 'Benché ___ stanco, continua a lavorare.', options: ['sia', 'è', 'era'], a: 0, explain: 'benché + 虚拟式：sia。' },
        { q: 'So che Marco ___ italiano.', options: ['è', 'sia', 'fosse'], a: 0, explain: 'so che 陈述事实，用陈述式 è。' },
        { q: 'Speravo che voi ___ venire alla festa.', options: ['poteste', 'potete', 'potrete'], a: 0, explain: '过去主句 + 同时 → 虚拟式未完成过去时 poteste。' }
      ]
    },
    {
      id: '26-3', type: 'fill', title: '时态搭配', instruction: '根据主句时态，用括号中动词的适当虚拟式形式填空。',
      items: [
        { q: 'Credo che Marco (partire) ___ già.', a: [['sia partito']], hint: '主句现在时 + 已发生', explain: '虚拟式过去时：sia partito。' },
        { q: 'Pensavo che tu (abitare) ___ a Roma.', a: [['abitassi']], hint: '主句过去时 + 同时', explain: '虚拟式未完成过去时：abitassi。' },
        { q: 'Non sapevo che loro (arrivare) ___ .', a: [['fossero arrivati', 'fossero gia arrivati', 'fossero già arrivati']], hint: '主句过去时 + 更早', explain: '虚拟式过去完成时：fossero arrivati。' },
        { q: 'Mi dispiace che tu non (potere) ___ venire.', a: [['possa']], hint: '主句现在时 + 同时/将来', explain: 'potere → possa。' }
      ]
    }
  ],
  quiz: [
    { q: "Penso che loro ___ a casa.", options: ["siano", "sono", "erano"], a: 0, explain: "pensare che + 虚拟式：siano。" },
    { q: "Benché ___ tardi, voglio finire il lavoro.", options: ["sia", "è", "era"], a: 0, explain: "benché + 虚拟式：sia。" },
    { q: "Non sapevo che voi ___ già ___ . (partire)", options: ["foste partiti", "siete partiti", "eravate partiti"], a: 0, explain: "过去主句 + 更早 → 虚拟式过去完成时 foste partiti。" },
    { q: "Credo che Marco ___ già ___ . (mangiare)", a: [["abbia"],["mangiato"]], explain: "虚拟式过去时：abbia mangiato。", type: 'fill' },
    { q: "选出与中文「我不知道你已经买了票。（过去主句 + 更早）」对应的意大利语", options: ["Credo che Marco abiti a Milano.", "Non sapevo che avessi già comprato i biglietti.", "Speravo che tu potessi venire.", "Credo che Marco sia già partito."], a: 1, explain: "Non sapevo che avessi già comprato i biglietti. = 我不知道你已经买了票。（过去主句 + 更早）" },
    { q: "选出与中文「我相信马尔科住在米兰。（同时）」对应的意大利语", options: ["Non sapevo che avessi già comprato i biglietti.", "Credo che Marco sia già partito.", "Speravo che tu potessi venire.", "Credo che Marco abiti a Milano."], a: 3, explain: "Credo che Marco abiti a Milano. = 我相信马尔科住在米兰。（同时）" },
    { q: "Speravo che voi ___ venire alla festa.", options: ["poteste", "potete", "potrete"], a: 0, explain: "过去主句 + 同时 → 虚拟式未完成过去时 poteste。" },
    { q: "Credo che Marco (abitare) ___ a Milano.", a: [["abiti"]], explain: "abitare → abiti。", type: 'fill' },
    { q: "È il film più bello che ___ mai visto.", options: ["abbia", "ho", "avevo"], a: 0, explain: "最高级后的关系从句用虚拟式：abbia visto。" },
    { q: "选出意大利语「Non sapevo che avessi già comprato i biglietti.」的正确中文意思", options: ["我不知道你已经买了票。（过去主句 + 更早）", "我原本希望你能来。（过去主句 + 同时）", "我相信马尔科已经出发了。（之前）", "我相信马尔科住在米兰。（同时）"], a: 0, explain: "Non sapevo che avessi già comprato i biglietti. = 我不知道你已经买了票。（过去主句 + 更早）" },
    { q: "Penso che lui ___ ragione.", options: ["abbia", "ha", "aveva"], a: 0, explain: "pensare che + 虚拟式：abbia。" },
    { q: "选出意大利语「Credo che Marco abiti a Milano.」的正确中文意思", options: ["我不知道你已经买了票。（过去主句 + 更早）", "我相信马尔科已经出发了。（之前）", "我相信马尔科住在米兰。（同时）", "我原本希望你能来。（过去主句 + 同时）"], a: 2, explain: "Credo che Marco abiti a Milano. = 我相信马尔科住在米兰。（同时）" },
    { q: "Spero che tu (stare) ___ bene.", a: [["stia"]], explain: "stare → stia。", type: 'fill' },
    { q: "选出与中文「我原本希望你能来。（过去主句 + 同时）」对应的意大利语", options: ["Speravo che tu potessi venire.", "Credo che Marco abiti a Milano.", "Non sapevo che avessi già comprato i biglietti.", "Credo che Marco sia già partito."], a: 0, explain: "Speravo che tu potessi venire. = 我原本希望你能来。（过去主句 + 同时）" },
    { q: "So che Marco ___ italiano.", options: ["è", "sia", "fosse"], a: 0, explain: "so che 陈述事实，用陈述式 è。" },
    { q: "Benché (piovere) ___ , usciamo lo stesso.", a: [["piova"]], explain: "piovere → piova。", type: 'fill' },
    { q: "Pensavo che tu (abitare) ___ a Roma.", a: [["abitassi"]], explain: "虚拟式未完成过去时：abitassi。", type: 'fill' },
    { q: "选出意大利语「Speravo che tu potessi venire.」的正确中文意思", options: ["我相信马尔科住在米兰。（同时）", "我相信马尔科已经出发了。（之前）", "我不知道你已经买了票。（过去主句 + 更早）", "我原本希望你能来。（过去主句 + 同时）"], a: 3, explain: "Speravo che tu potessi venire. = 我原本希望你能来。（过去主句 + 同时）" },
    { q: "È necessario che voi (fare) ___ presto.", a: [["facciate"]], explain: "fare → facciate。", type: 'fill' },
    { q: "Voglio che tu (dire) ___ la verità.", a: [["dica"]], explain: "dire → dica。", type: 'fill' }
  ]
},
{
  id: 27, level: 'B2', titleIt: 'Imperativo indiretto', titleZh: '尊称命令式（间接命令式）', tagline: '对“您”发指令：用虚拟式现在时第三人称单数，把命令说得得体。',
  minutes: 18,
  objectives: ['掌握尊称命令式的构成（虚拟式现在时第三人称单数）', '掌握尊称命令式的否定形式', '掌握尊称命令式与代词的位置关系'],
  ruleSections: [
    {
      title: '形式：直接用虚拟式现在时 Lei', it: 'Forma dell’imperativo indiretto',
      blocks: [
        { type: 'p', html: '对 <span class="it">Lei</span>（您）发出命令、请求或建议时，动词用<b>虚拟式现在时第三人称单数</b>。大部分形式和第 26 单元的虚拟式现在时相同。' },
        { type: 'table', head: ['动词', '尊称命令式', '否定', '例'], rows: [['parlare', 'parli', 'non parli', 'Parli più lentamente!'], ['prendere', 'prenda', 'non prenda', 'Prenda pure il libro!'], ['dormire', 'dorma', 'non dorma', 'Dorma tranquillo!'], ['finire', 'finisca', 'non finisca', 'Finisca il lavoro!'], ['essere', 'sia', 'non sia', 'Sia gentile!'], ['avere', 'abbia', 'non abbia', 'Abbia pazienza!'], ['andare', 'vada', 'non vada', 'Vada pure!'], ['venire', 'venga', 'non venga', 'Venga a tavola!'], ['fare', 'faccia', 'non faccia', 'Faccia attenzione!'], ['dire', 'dica', 'non dica', 'Mi dica pure!'], ['dare', 'dia', 'non dia', 'Dia retta a me!'], ['stare', 'stia', 'non stia', 'Stia zitto!'], ['sapere', 'sappia', 'non sappia', 'Lo sappia!']] },
        { type: 'examples', items: [ { it: 'Signora, entri pure e si accomodi.', zh: '女士，请进，请坐。' }, { it: 'Dottore, mi dica che cosa devo fare.', zh: '医生，请告诉我该做什么。' }, { it: 'Non si preoccupi, professore.', zh: '教授，您别担心。' } ] }
      ]
    },
    {
      title: '代词的位置与礼貌替代', it: 'Pronomi e alternative di cortesia',
      blocks: [
        { type: 'ul', items: ['<b>代词通常放在动词前</b>：<span class="it">Lo prenda!</span>（您拿着它！）<span class="it">La ascolto.</span>（我听着您说。）<span class="it">Mi dica!</span>（您请说！）<span class="it">Si accomodi!</span>（您请坐！）', '<b>组合代词也前置</b>：<span class="it">Me lo spieghi, per favore.</span>（请您给我解释一下。）<span class="it">Glielo dica!</span>（请您告诉他！）', '<b>否定形式同样前置</b>：<span class="it">Non lo prenda!</span> / <span class="it">Non mi dica!</span> / <span class="it">Non si preoccupi!</span>', '<b>礼貌疑问句替代</b>：<span class="it">Vuole + infinito?</span> / <span class="it">Potrebbe + infinito?</span> / <span class="it">Le dispiace se…?</span> 比命令式更委婉：<span class="it">Vuole accomodarsi?</span>（您要坐下吗？）', '<b>常见固定礼貌用语</b>：<span class="it">Mi scusi!</span>（对不起/劳驾。）<span class="it">Prego, si accomodi.</span> <span class="it">Mi dica.</span> <span class="it">Favorisca!</span> <span class="it">Abbia pazienza!</span>'] },
        { type: 'examples', items: [ { it: 'Mi scusi, può ripetere?', zh: '劳驾，您能再说一遍吗？' }, { it: 'Me lo spieghi di nuovo, per favore.', zh: '请您再给我解释一遍。' }, { it: 'Non si preoccupi, faccio io.', zh: '您别担心，我来做。' } ] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '把尊称命令式想成“虚拟式现在时第三人称单数”：parli, prenda, dorma, finisca, sia, abbia, vada, venga, faccia, dica, dia, stia。否定就是前面加 non。代词记住“尊称代词前置”：Mi dica! / Lo prenda! / Si accomodi!' },
  exercises: [
    {
      id: '27-1', type: 'fill', title: '对“您”说', instruction: '用括号中动词的尊称命令式填空。',
      items: [
        { q: 'Signora, ___ pure! (entrare)', a: [['entri']], hint: '-are → -i', explain: 'entrare → entri。' },
        { q: 'Professore, mi ___ ! (dire)', a: [['dica']], hint: 'dire 不规则', explain: 'dire → dica。' },
        { q: 'Dottore, ___ attenzione! (fare)', a: [['faccia']], hint: 'fare 不规则', explain: 'fare → faccia。' },
        { q: 'Signor Rossi, non ___ preoccuparsi. (dovere)', a: [['debba']], hint: 'dovere → debba', explain: 'Non debba preoccuparsi! 您不必担心。' },
        { q: 'Signora, ___ accomodarsi! (potere)', a: [['possa']], hint: 'potere → possa', explain: 'Possa accomodarsi! 请您坐下。' },
        { q: 'Cliente, ___ il modulo! (compilare)', a: [['compili']], hint: '-are → -i', explain: 'compilare → compili。' }
      ]
    },
    {
      id: '27-2', type: 'choice', title: '尊称命令式与代词', instruction: '选择正确的形式。',
      items: [
        { q: 'Signora, ___ pure il libro.', options: ['prenda', 'prende', 'prendi'], a: 0, explain: '尊称命令式 prenda。' },
        { q: '___! Non è niente di grave.', options: ['Non si preoccupi', 'Non ti preoccupare', 'Non preoccuparsi'], a: 0, explain: '尊称自反命令式否定：Non si preoccupi!。' },
        { q: 'Dottore, ___ che cosa devo fare.', options: ['mi dica', 'dimmi', 'mi dici'], a: 0, explain: '尊称命令式 + mi 前置：mi dica。' },
        { q: 'Il modulo? ___ pure a casa.', options: ['Lo compili', 'Compilo', 'Compila lo'], a: 0, explain: '尊称命令式 + 直接宾语代词前置：Lo compili。' },
        { q: '___ , signora. Il bagno è a destra.', options: ['Mi scusi', 'Scusami', 'Scusate'], a: 0, explain: '尊称命令式：Mi scusi。' }
      ]
    },
    {
      id: '27-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '女士，请进，请坐。', a: 'Signora, entri pure e si accomodi.', tokens: ['pure', 'e', 'si', 'accomodi.', 'Signora,', 'entri'], explain: 'entrare → entri；accomodarsi → si accomodi。' },
        { zh: '请您再给我解释一遍。', a: 'Me lo spieghi di nuovo, per favore.', tokens: ['lo', 'spieghi', 'di', 'nuovo,', 'per', 'favore.', 'Me'], explain: '组合代词 me lo 前置 + 尊称命令式 spieghi。' }
      ]
    }
  ],
  quiz: [
    { q: "Signore, ___ pure! (entrare)", options: ["entri", "entra", "entrate"], a: 0, explain: "尊称命令式：entri。" },
    { q: "___ preoccuparsi, signora.", options: ["Non si", "Non ti", "Non"], a: 0, explain: "尊称否定自反命令式：Non si preoccupi。" },
    { q: "Il libro? ___ a Marco.", options: ["Lo dia", "Dia lo", "Gli dia lo"], a: 0, explain: "直接宾语代词前置 + 尊称命令式：Lo dia。" },
    { q: "Professore, mi ___ ! (scusare)", a: [["scusi"]], explain: "尊称命令式：Mi scusi!。", type: 'fill' },
    { q: "选出与中文「医生，请告诉我该做什么。」对应的意大利语", options: ["Non si preoccupi, professore.", "Dottore, mi dica che cosa devo fare.", "Mi scusi, può ripetere?", "Non si preoccupi, faccio io."], a: 1, explain: "Dottore, mi dica che cosa devo fare. = 医生，请告诉我该做什么。" },
    { q: "___! Non è niente di grave.", options: ["Non si preoccupi", "Non ti preoccupare", "Non preoccuparsi"], a: 0, explain: "尊称自反命令式否定：Non si preoccupi!。" },
    { q: "Cliente, ___ il modulo! (compilare)", a: [["compili"]], explain: "compilare → compili。", type: 'fill' },
    { q: "Il modulo? ___ pure a casa.", options: ["Lo compili", "Compilo", "Compila lo"], a: 0, explain: "尊称命令式 + 直接宾语代词前置：Lo compili。" },
    { q: "___ , signora. Il bagno è a destra.", options: ["Mi scusi", "Scusami", "Scusate"], a: 0, explain: "尊称命令式：Mi scusi。" },
    { q: "Dottore, ___ attenzione! (fare)", a: [["faccia"]], explain: "fare → faccia。", type: 'fill' },
    { q: "Signora, ___ pure il libro.", options: ["prenda", "prende", "prendi"], a: 0, explain: "尊称命令式 prenda。" },
    { q: "选出意大利语「Non si preoccupi, professore.」的正确中文意思", options: ["劳驾，您能再说一遍吗？", "请您再给我解释一遍。", "教授，您别担心。", "医生，请告诉我该做什么。"], a: 2, explain: "Non si preoccupi, professore. = 教授，您别担心。" },
    { q: "选出与中文「请您再给我解释一遍。」对应的意大利语", options: ["Dottore, mi dica che cosa devo fare.", "Signora, entri pure e si accomodi.", "Non si preoccupi, faccio io.", "Me lo spieghi di nuovo, per favore."], a: 3, explain: "Me lo spieghi di nuovo, per favore. = 请您再给我解释一遍。" },
    { q: "Professore, mi ___ ! (dire)", a: [["dica"]], explain: "dire → dica。", type: 'fill' },
    { q: "选出意大利语「Signora, entri pure e si accomodi.」的正确中文意思", options: ["您别担心，我来做。", "劳驾，您能再说一遍吗？", "女士，请进，请坐。", "请您再给我解释一遍。"], a: 2, explain: "Signora, entri pure e si accomodi. = 女士，请进，请坐。" },
    { q: "Signora, ___ accomodarsi! (potere)", a: [["possa"]], explain: "Possa accomodarsi! 请您坐下。", type: 'fill' },
    { q: "选出意大利语「Mi scusi, può ripetere?」的正确中文意思", options: ["劳驾，您能再说一遍吗？", "您别担心，我来做。", "女士，请进，请坐。", "请您再给我解释一遍。"], a: 0, explain: "Mi scusi, può ripetere? = 劳驾，您能再说一遍吗？" },
    { q: "选出与中文「教授，您别担心。」对应的意大利语", options: ["Non si preoccupi, faccio io.", "Me lo spieghi di nuovo, per favore.", "Non si preoccupi, professore.", "Signora, entri pure e si accomodi."], a: 2, explain: "Non si preoccupi, professore. = 教授，您别担心。" },
    { q: "选出与中文「女士，请进，请坐。」对应的意大利语", options: ["Non si preoccupi, professore.", "Signora, entri pure e si accomodi.", "Me lo spieghi di nuovo, per favore.", "Dottore, mi dica che cosa devo fare."], a: 1, explain: "Signora, entri pure e si accomodi. = 女士，请进，请坐。" },
    { q: "选出意大利语「Non si preoccupi, faccio io.」的正确中文意思", options: ["劳驾，您能再说一遍吗？", "教授，您别担心。", "女士，请进，请坐。", "您别担心，我来做。"], a: 3, explain: "Non si preoccupi, faccio io. = 您别担心，我来做。" }
  ]
},
{
  id: 28, level: 'B2', titleIt: 'Periodo ipotetico', titleZh: '条件句', tagline: 'Se…：真实、可能、还是与过去相反？三种条件句一套逻辑。',
  minutes: 24,
  objectives: ['掌握三种条件句的时态搭配', '区分真实条件、可能假设和过去反事实', '能改写和完成条件句'],
  ruleSections: [
    {
      title: '三种条件句', it: 'I tre tipi di periodo ipotetico',
      blocks: [
        { type: 'table', head: ['类型', 'if 从句', '主句', '例'], rows: [['1. 真实（realtà）', 'se + 现在时', '现在时 / 将来时 / 命令式', 'Se hai tempo, vieni con noi.'], ['2. 可能（possibilità）', 'se + 虚拟式未完成过去时', '条件式现在时', 'Se avessi tempo, verrei con voi.'], ['3. 不可能/反事实（irrealtà）', 'se + 虚拟式过去完成时', '条件式过去时', 'Se avessi avuto tempo, sarei venuto.'], ['混合（过去条件 + 现在结果）', 'se + 虚拟式过去完成时', '条件式现在时', 'Se avessi studiato, ora sarei più tranquillo.']] },
        { type: 'examples', items: [ { it: 'Se piove, resto a casa.', zh: '如果下雨，我就待在家里。' }, { it: 'Se avessi più tempo, viaggerei di più.', zh: '如果我有更多时间，我会多旅行。' }, { it: 'Se avessi saputo la verità, non avrei detto niente.', zh: '如果我当时知道真相，我就什么也不说了。' }, { it: 'Se fossi in te, accetterei l’offerta.', zh: '如果我是你，我会接受这个提议。' } ] },
        { type: 'note', html: '<b>语序灵活：</b>主句在前时不用逗号：<span class="it">Verrei con voi se avessi tempo.</span> 条件从句中的 <span class="it">se</span> 后<b>不能</b>用条件式：不能说 <span class="it">se avrei tempo</span>。' }
      ]
    },
    {
      title: '其他假设表达与 come se', it: 'Altre espressioni ipotetiche',
      blocks: [
        { type: 'ul', items: ['<b>Come se + 虚拟式未完成过去时/过去完成时</b>：<span class="it">Parla come se fosse il capo.</span>（他说话好像自己是老板。）<span class="it">Si comportava come se non fosse successo niente.</span>', '<b>Purché / a patto che / a condizione che + 虚拟式</b>：<span class="it">Puoi venire, purché tu avvisi prima.</span>（只要你提前通知就可以来。）', '<b>Senza che + 虚拟式</b>：<span class="it">È entrato senza che noi lo vedessimo.</span>（我们没看见他就进来了。）', '<b>Altrimenti / se no</b>：<span class="it">Sbrigati, altrimenti perdiamo il treno.</span>', '<b>Se + 虚拟式未完成过去时</b> 也可用于非常委婉的请求：<span class="it">Se potessi darmi una mano…</span>（你要是能帮我一下就好了……）'] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '记住“三副扑克牌”：真实 → 直陈现在/将来；可能 → 过去未完成虚拟 + 现在条件式；反事实 → 过去完成虚拟 + 过去条件式。看到 <span class="it">se</span> 后面绝不用条件式；看到主句 <span class="it">-rei / -rebbe</span>，条件从句多半是 <span class="it">-assi / -essi / -isse</span>。' },
  exercises: [
    {
      id: '28-1', type: 'fill', title: '条件句填空', instruction: '用括号中动词的正确形式填空。',
      items: [
        { q: 'Se (io / avere) ___ tempo, verrei con voi.', a: [['avessi']], hint: '类型 2：se + 虚拟式未完成过去时', explain: 'avessi：Se avessi tempo, verrei…。' },
        { q: 'Se piove, (noi / restare) ___ a casa.', a: [['restiamo', 'resteremo']], hint: '类型 1：现在时或将来时', explain: 'Se piove, restiamo / resteremo a casa。' },
        { q: 'Se (tu / sapere) ___ la verità, non avresti detto niente.', a: [['avessi saputo']], hint: '类型 3：se + 虚拟式过去完成时', explain: 'avessi saputo：对过去的反事实。' },
        { q: 'Se (io / essere) ___ in te, accetterei l’offerta.', a: [['fossi']], hint: '类型 2；essere 不规则', explain: 'Se fossi in te…。' },
        { q: 'Se (loro / arrivare) ___ prima, avrebbero visto il film.', a: [['fossero arrivati']], hint: '类型 3；arrivare 用 essere', explain: 'fossero arrivati。' },
        { q: 'Se domani (noi / avere) ___ tempo, andremo al mare.', a: [['avremo', 'abbiamo']], hint: '类型 1：真实将来', explain: 'avremo / abbiamo tempo。' }
      ]
    },
    {
      id: '28-2', type: 'choice', title: '选对时态搭配', instruction: '选择语法正确的选项。',
      items: [
        { q: 'Se ___ più tempo, viaggerei di più.', options: ['avessi', 'avrei', 'avevo'], a: 0, explain: 'se 后不能用条件式，用虚拟式未完成过去时 avessi。' },
        { q: 'Se avessi studiato, ___ l’esame.', options: ['avrei superato', 'supererei', 'avrei superare'], a: 0, explain: '类型 3 主句用条件式过去时 avrei superato。' },
        { q: 'Se vieni a Roma, ___ da me.', options: ['passa', 'passeresti', 'passavi'], a: 0, explain: '类型 1 主句用现在时/将来时：passa。' },
        { q: 'Parla come se ___ il capo.', options: ['fosse', 'era', 'sarebbe'], a: 0, explain: 'come se + 虚拟式未完成过去时 fosse。' },
        { q: 'Se ___ in te, non accetterei.', options: ['fossi', 'ero', 'sarei'], a: 0, explain: 'Se fossi in te…：如果我是你。' },
        { q: 'Se avessimo saputo, ___ prima.', options: ['saremmo partiti', 'partiremmo', 'eravamo partiti'], a: 0, explain: '类型 3 主句：条件式过去时 saremmo partiti。' }
      ]
    },
    {
      id: '28-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '如果我有更多时间，我会多旅行。', a: 'Se avessi più tempo, viaggerei di più.', tokens: ['più', 'tempo,', 'viaggerei', 'di', 'più.', 'Se', 'avessi'], explain: '类型 2：se + imperfetto congiuntivo, condizionale presente。' },
        { zh: '如果我当时知道真相，我就什么也不说了。', a: 'Se avessi saputo la verità, non avrei detto niente.', tokens: ['saputo', 'la', 'verità,', 'non', 'avrei', 'detto', 'niente.', 'Se', 'avessi'], explain: '类型 3：se + trapassato congiuntivo, condizionale passato。' }
      ]
    }
  ],
  quiz: [
    { q: "Se ___ tempo, verrei con voi.", options: ["avessi", "avrei", "avevo"], a: 0, explain: "类型 2：se avessi tempo, verrei。" },
    { q: "Se piove, ___ a casa.", options: ["restiamo", "resteremmo", "saremmo restati"], a: 0, explain: "类型 1：se piove, restiamo。" },
    { q: "Se avessi saputo, non ___ niente.", options: ["avrei detto", "direi", "dicevo"], a: 0, explain: "类型 3：avrei detto。" },
    { q: "Se ___ in te, accetterei. (essere, 虚拟式未完成过去时)", a: [["fossi"]], explain: "Se fossi in te…。", type: 'fill' },
    { q: "Se avessi studiato, ___ l’esame.", options: ["avrei superato", "supererei", "avrei superare"], a: 0, explain: "类型 3 主句用条件式过去时 avrei superato。" },
    { q: "Se ___ saputo la verità, non avrei detto niente.（如果我当时知道真相，我就什么也不说了。）", a: [["avessi"]], explain: "完整句子：Se avessi saputo la verità, non avrei detto niente.", type: 'fill' },
    { q: "Se (loro / arrivare) ___ prima, avrebbero visto il film.", a: [["fossero arrivati"]], explain: "fossero arrivati。", type: 'fill' },
    { q: "选出意大利语「Se avessi più tempo, viaggerei di più.」的正确中文意思", options: ["如果我是你，我会接受这个提议。", "如果我当时知道真相，我就什么也不说了。", "如果下雨，我就待在家里。", "如果我有更多时间，我会多旅行。"], a: 3, explain: "Se avessi più tempo, viaggerei di più. = 如果我有更多时间，我会多旅行。" },
    { q: "选出与中文「如果我是你，我会接受这个提议。」对应的意大利语", options: ["Se piove, resto a casa.", "Se fossi in te, accetterei l’offerta.", "Se avessi più tempo, viaggerei di più.", "Se avessi saputo la verità, non avrei detto niente."], a: 1, explain: "Se fossi in te, accetterei l’offerta. = 如果我是你，我会接受这个提议。" },
    { q: "选出意大利语「Se piove, resto a casa.」的正确中文意思", options: ["如果我有更多时间，我会多旅行。", "如果下雨，我就待在家里。", "如果我当时知道真相，我就什么也不说了。", "如果我是你，我会接受这个提议。"], a: 1, explain: "Se piove, resto a casa. = 如果下雨，我就待在家里。" },
    { q: "Se ___ più tempo, viaggerei di più.", options: ["avessi", "avrei", "avevo"], a: 0, explain: "se 后不能用条件式，用虚拟式未完成过去时 avessi。" },
    { q: "Se domani (noi / avere) ___ tempo, andremo al mare.", a: [["avremo","abbiamo"]], explain: "avremo / abbiamo tempo。", type: 'fill' },
    { q: "选出意大利语「Se fossi in te, accetterei l’offerta.」的正确中文意思", options: ["如果我有更多时间，我会多旅行。", "如果下雨，我就待在家里。", "如果我当时知道真相，我就什么也不说了。", "如果我是你，我会接受这个提议。"], a: 3, explain: "Se fossi in te, accetterei l’offerta. = 如果我是你，我会接受这个提议。" },
    { q: "选出与中文「如果我有更多时间，我会多旅行。」对应的意大利语", options: ["Se fossi in te, accetterei l’offerta.", "Se piove, resto a casa.", "Se avessi saputo la verità, non avrei detto niente.", "Se avessi più tempo, viaggerei di più."], a: 3, explain: "Se avessi più tempo, viaggerei di più. = 如果我有更多时间，我会多旅行。" },
    { q: "选出与中文「如果我当时知道真相，我就什么也不说了。」对应的意大利语", options: ["Se avessi più tempo, viaggerei di più.", "Se piove, resto a casa.", "Se avessi saputo la verità, non avrei detto niente.", "Se fossi in te, accetterei l’offerta."], a: 2, explain: "Se avessi saputo la verità, non avrei detto niente. = 如果我当时知道真相，我就什么也不说了。" },
    { q: "选出与中文「如果下雨，我就待在家里。」对应的意大利语", options: ["Se fossi in te, accetterei l’offerta.", "Se piove, resto a casa.", "Se avessi più tempo, viaggerei di più.", "Se avessi saputo la verità, non avrei detto niente."], a: 1, explain: "Se piove, resto a casa. = 如果下雨，我就待在家里。" },
    { q: "Parla come se ___ il capo.", options: ["fosse", "era", "sarebbe"], a: 0, explain: "come se + 虚拟式未完成过去时 fosse。" },
    { q: "Se (io / avere) ___ tempo, verrei con voi.", a: [["avessi"]], explain: "avessi：Se avessi tempo, verrei…。", type: 'fill' },
    { q: "Se (io / essere) ___ in te, accetterei l’offerta.", a: [["fossi"]], explain: "Se fossi in te…。", type: 'fill' },
    { q: "Se ___ in te, non accetterei.", options: ["fossi", "ero", "sarei"], a: 0, explain: "Se fossi in te…：如果我是你。" }
  ]
},
{
  id: 29, level: 'B2', titleIt: 'Forma passiva', titleZh: '被动语态', tagline: 'essere、venire、andare 和 si：让“被做”的事情站到主语位置。',
  minutes: 24,
  objectives: ['掌握 essere + 过去分词构成被动语态及各时态', '掌握 venire 与 andare + 过去分词的被动用法', '理解 si passivante 的用法与主谓一致'],
  ruleSections: [
    {
      title: 'essere + 过去分词：最常用的被动', it: 'La forma passiva con essere',
      blocks: [
        { type: 'p', html: '被动语态把动作的承受者变为主语：<b>essere（各种时态）+ 过去分词</b>，分词要与主语保持性数一致。动作发出者用 <span class="it">da</span> 引出。' },
        { type: 'table', head: ['时态', '主动', '被动'], rows: [['现在时', 'Marco prepara la cena.', 'La cena è preparata da Marco.'], ['近过去时', 'Marco ha preparato la cena.', 'La cena è stata preparata da Marco.'], ['未完成过去时', 'Marco preparava la cena.', 'La cena era preparata da Marco.'], ['将来时', 'Marco preparerà la cena.', 'La cena sarà preparata da Marco.'], ['条件式', 'Marco preparerebbe la cena.', 'La cena sarebbe preparata da Marco.'], ['情态动词', 'Marco deve preparare la cena.', 'La cena deve essere preparata da Marco.']] },
        { type: 'examples', items: [ { it: 'Il libro è stato scritto da un famoso scrittore.', zh: '这本书是一位著名作家写的。' }, { it: 'Le lettere sono state spedite ieri.', zh: '信件昨天被寄出了。' }, { it: 'La mostra sarà aperta fino a domenica.', zh: '展览将开放到周日。' } ] }
      ]
    },
    {
      title: 'venire 与 andare + 过去分词', it: 'Passiva con venire e andare',
      blocks: [
        { type: 'p', html: '<b>venire + 过去分词</b>：表示被动，但只用于<b>简单时态</b>（现在、未完成过去时、将来时），强调动作本身；不能构成复合时态（不能说 <span class="it">è venuto scritto</span>）。<b>andare + 过去分词</b>：表示“必须被……/需要被……”，相当于 <span class="it">dovere essere + 分词</span>，分词同样与主语一致。' },
        { type: 'table', head: ['结构', '例', '含义'], rows: [['venire + 分词（现在）', 'La porta viene aperta alle otto.', '门八点被打开。'], ['venire + 分词（未完成）', 'I libri venivano venduti in piazza.', '书那时在广场上出售。'], ['andare + 分词', 'Il lavoro va fatto subito.', '工作必须马上做。'], ['andare + 分词（复数）', 'Le verifiche vanno corrette entro venerdì.', '测验必须在周五前批改。'], ['andare + 分词（否定）', 'Questo non va detto!', '这话不该说！']] },
        { type: 'examples', items: [ { it: 'I biglietti vengono controllati all’ingresso.', zh: '入口处检票。' }, { it: 'Le camere vengono pulite ogni mattina.', zh: '房间每天早上被打扫。' }, { it: 'Le tasse vanno pagate entro il 30 giugno.', zh: '税款必须在 6 月 30 日前缴纳。' } ] }
      ]
    },
    {
      title: 'si passivante：si + 及物动词', it: 'Il si passivante',
      blocks: [
        { type: 'p', html: '当主语是事物、动词为及物动词时，<span class="it">si + 动词</span>可以表示被动，动词与主语保持一致：单数用第三人称单数，复数用第三人称复数。这与无人称 si（第 11 单元）不同：无人称 si 没有明确主语，动词永远单数。' },
        { type: 'table', head: ['句子', '分析'], rows: [['Qui si vendono i biglietti.', '主语 i biglietti（复数）→ vendono（被动意义）'], ['In Italia si parla italiano.', '主语 italiano（单数）→ parla'], ['Si affittano camere.', '主语 camere（复数）→ affittano'], ['Si è discusso il problema.', '复合时态：si è + 单数（无人称/被动均可）'], ['Si sono discusse le proposte.', '复数主语 proposte → discusse（配合）']] },
        { type: 'examples', items: [ { it: 'In questo ristorante si servono piatti tipici.', zh: '这家餐厅供应特色菜。' }, { it: 'In Italia si producono molte marche di moda.', zh: '意大利生产许多时尚品牌。' }, { it: 'Le domande si consegnano al professore.', zh: '问题要交给老师。' } ] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '被动三件套：essere（全能，能用于所有时态）、venire（简单时态，强调动作）、andare（必须/应该被）。si 被动看主语：主语复数，动词跟着复数（si vendono libri）；主语单数，动词单数（si vende il pane）。' },
  exercises: [
    {
      id: '29-1', type: 'fill', title: '被动语态变形', instruction: '用括号中动词的被动形式填空（注意分词与主语一致）。',
      items: [
        { q: 'La cena ___ ___ da Marco. (preparare, 现在时)', a: [['è', 'e'], ['preparata']], hint: 'cena 阴性单数', explain: 'La cena è preparata da Marco。' },
        { q: 'Il libro ___ ___ da un famoso scrittore. (scrivere, 近过去时)', a: [['è stato', 'e stato'], ['scritto']], hint: 'libro 阳性单数', explain: 'Il libro è stato scritto…。' },
        { q: 'Le lettere ___ ___ ieri. (spedire, 近过去时)', a: [['sono state'], ['spedite']], hint: 'lettere 阴性复数', explain: 'Le lettere sono state spedite ieri。' },
        { q: 'La mostra ___ ___ fino a domenica. (aprire, 将来时)', a: [['sarà', 'sara'], ['aperta']], hint: 'mostra 阴性单数', explain: 'La mostra sarà aperta…。' },
        { q: 'Il problema ___ ___ subito. (risolvere, andare + 分词)', a: [['va'], ['risolto']], hint: '“必须被解决”', explain: 'Il problema va risolto subito。' },
        { q: 'Qui ___ ___ i biglietti. (vendere, si passivante)', a: [['si'], ['vendono']], hint: 'biglietti 复数', explain: 'Qui si vendono i biglietti。' }
      ]
    },
    {
      id: '29-2', type: 'choice', title: '被动、si 还是 andare？', instruction: '选择正确的形式。',
      items: [
        { q: 'I biglietti ___ all’ingresso.', options: ['vengono controllati', 'vengono controllato', 'viene controllati'], a: 0, explain: 'biglietti 阳性复数 → vengono controllati。' },
        { q: 'Le tasse ___ entro giugno.', options: ['vanno pagate', 'vanno pagato', 'va pagate'], a: 0, explain: 'tasse 阴性复数 → vanno pagate。' },
        { q: 'In Italia ___ molto vino.', options: ['si beve', 'si bevono', 'si bevi'], a: 0, explain: 'vino 单数 → si beve。' },
        { q: 'La lezione ___ dal professore.', options: ['è spiegata', 'è spiegato', 'sono spiegata'], a: 0, explain: 'lezione 阴性单数 → è spiegata。' },
        { q: 'Questo non ___ ! È un segreto.', options: ['va detto', 'viene detto', 'è detto'], a: 0, explain: 'andare + 分词表示“不该被说”。' },
        { q: 'In questo negozio ___ scarpe italiane.', options: ['si vendono', 'si vende', 'si vende le'], a: 0, explain: 'scarpe 复数 → si vendono。' }
      ]
    },
    {
      id: '29-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '这本书是一位著名作家写的。', a: 'Il libro è stato scritto da un famoso scrittore.', tokens: ['libro', 'è', 'stato', 'scritto', 'da', 'un', 'famoso', 'scrittore.', 'Il'], explain: '近过去时被动：è stato scritto。' },
        { zh: '测验必须在周五前批改。', a: 'Le verifiche vanno corrette entro venerdì.', tokens: ['verifiche', 'vanno', 'corrette', 'entro', 'venerdì.', 'Le'], explain: 'andare + 分词，verifiche 阴性复数 → vanno corrette。' }
      ]
    }
  ],
  quiz: [
    { q: "La cena ___ da Marco.", options: ["è preparata", "è preparato", "sono preparata"], a: 0, explain: "cena 阴性单数 → è preparata。" },
    { q: "Le lettere ___ spedite ieri.", options: ["sono state", "è stata", "sono stato"], a: 0, explain: "lettere 阴性复数 → sono state spedite。" },
    { q: "Qui ___ libri usati.", options: ["si vendono", "si vende", "si vende i"], a: 0, explain: "libri 复数 → si vendono。" },
    { q: "Il lavoro ___ fatto subito. (andare, 现在时)", a: [["va"]], explain: "Il lavoro va fatto subito。", type: 'fill' },
    { q: "选出与中文「展览将开放到周日。」对应的意大利语", options: ["La mostra sarà aperta fino a domenica.", "Le camere vengono pulite ogni mattina.", "Il libro è stato scritto da un famoso scrittore.", "Le tasse vanno pagate entro il 30 giugno."], a: 0, explain: "La mostra sarà aperta fino a domenica. = 展览将开放到周日。" },
    { q: "Qui ___ ___ i biglietti. (vendere, si passivante)", a: [["si"],["vendono"]], explain: "Qui si vendono i biglietti。", type: 'fill' },
    { q: "选出意大利语「I biglietti vengono controllati all’ingresso.」的正确中文意思", options: ["入口处检票。", "展览将开放到周日。", "这本书是一位著名作家写的。", "问题要交给老师。"], a: 0, explain: "I biglietti vengono controllati all’ingresso. = 入口处检票。" },
    { q: "选出与中文「房间每天早上被打扫。」对应的意大利语", options: ["Le camere vengono pulite ogni mattina.", "In Italia si producono molte marche di moda.", "I biglietti vengono controllati all’ingresso.", "Le tasse vanno pagate entro il 30 giugno."], a: 0, explain: "Le camere vengono pulite ogni mattina. = 房间每天早上被打扫。" },
    { q: "选出与中文「意大利生产许多时尚品牌。」对应的意大利语", options: ["Il libro è stato scritto da un famoso scrittore.", "Le domande si consegnano al professore.", "La mostra sarà aperta fino a domenica.", "In Italia si producono molte marche di moda."], a: 3, explain: "In Italia si producono molte marche di moda. = 意大利生产许多时尚品牌。" },
    { q: "选出与中文「入口处检票。」对应的意大利语", options: ["I biglietti vengono controllati all’ingresso.", "Le camere vengono pulite ogni mattina.", "Le domande si consegnano al professore.", "In Italia si producono molte marche di moda."], a: 0, explain: "I biglietti vengono controllati all’ingresso. = 入口处检票。" },
    { q: "Le ___ vanno corrette entro venerdì.（测验必须在周五前批改。）", a: [["verifiche"]], explain: "完整句子：Le verifiche vanno corrette entro venerdì.", type: 'fill' },
    { q: "选出与中文「信件昨天被寄出了。」对应的意大利语", options: ["In questo ristorante si servono piatti tipici.", "Le lettere sono state spedite ieri.", "Le camere vengono pulite ogni mattina.", "I biglietti vengono controllati all’ingresso."], a: 1, explain: "Le lettere sono state spedite ieri. = 信件昨天被寄出了。" },
    { q: "Le lettere ___ ___ ieri. (spedire, 近过去时)", a: [["sono state"],["spedite"]], explain: "Le lettere sono state spedite ieri。", type: 'fill' },
    { q: "In questo negozio ___ scarpe italiane.", options: ["si vendono", "si vende", "si vende le"], a: 0, explain: "scarpe 复数 → si vendono。" },
    { q: "选出意大利语「In Italia si producono molte marche di moda.」的正确中文意思", options: ["信件昨天被寄出了。", "问题要交给老师。", "意大利生产许多时尚品牌。", "房间每天早上被打扫。"], a: 2, explain: "In Italia si producono molte marche di moda. = 意大利生产许多时尚品牌。" },
    { q: "In Italia ___ molto vino.", options: ["si beve", "si bevono", "si bevi"], a: 0, explain: "vino 单数 → si beve。" },
    { q: "选出意大利语「In questo ristorante si servono piatti tipici.」的正确中文意思", options: ["这家餐厅供应特色菜。", "入口处检票。", "问题要交给老师。", "税款必须在 6 月 30 日前缴纳。"], a: 0, explain: "In questo ristorante si servono piatti tipici. = 这家餐厅供应特色菜。" },
    { q: "Il problema ___ ___ subito. (risolvere, andare + 分词)", a: [["va"],["risolto"]], explain: "Il problema va risolto subito。", type: 'fill' },
    { q: "选出意大利语「Il libro è stato scritto da un famoso scrittore.」的正确中文意思", options: ["这本书是一位著名作家写的。", "信件昨天被寄出了。", "问题要交给老师。", "这家餐厅供应特色菜。"], a: 0, explain: "Il libro è stato scritto da un famoso scrittore. = 这本书是一位著名作家写的。" },
    { q: "选出意大利语「Le lettere sono state spedite ieri.」的正确中文意思", options: ["信件昨天被寄出了。", "这本书是一位著名作家写的。", "这家餐厅供应特色菜。", "税款必须在 6 月 30 日前缴纳。"], a: 0, explain: "Le lettere sono state spedite ieri. = 信件昨天被寄出了。" }
  ]
},
{
  id: 30, level: 'B2', titleIt: 'Passato remoto e trapassato remoto', titleZh: '远过去时与远过去完成时', tagline: '历史、童话、小说叙述的时态：parlò, nacque, fu；以及“刚一……就”。',
  minutes: 26,
  objectives: ['掌握规则动词和不规则动词的远过去时变位', '了解远过去时的使用场景与地域差异', '掌握远过去完成时的构成与“appena… ebbe fatto”结构'],
  ruleSections: [
    {
      title: '远过去时：规则变位与高频不规则', it: 'Il passato remoto',
      blocks: [
        { type: 'p', html: '远过去时表示很久以前发生、与现在无直接关联的完成动作，常用于历史叙述、文学作品和童话。意大利北部口语中更多用近过去时，但阅读中远过去时极为常见。' },
        { type: 'table', head: ['人称', 'parlare', 'credere', 'dormire', 'essere', 'avere'], rows: [['io', 'parlai', 'credei / credetti', 'dormii', 'fui', 'ebbi'], ['tu', 'parlasti', 'credesti', 'dormisti', 'fosti', 'avesti'], ['lui/lei', 'parlò', 'credette', 'dormì', 'fu', 'ebbe'], ['noi', 'parlammo', 'credemmo', 'dormimmo', 'fummo', 'avemmo'], ['voi', 'parlaste', 'credeste', 'dormiste', 'foste', 'aveste'], ['loro', 'parlarono', 'credettero', 'dormirono', 'furono', 'ebbero']] },
        { type: 'table', head: ['动词', 'io', 'lui/lei', 'loro'], rows: [['fare', 'feci', 'fece', 'fecero'], ['dire', 'dissi', 'disse', 'dissero'], ['andare', 'andai', 'andò', 'andarono'], ['venire', 'venni', 'venne', 'vennero'], ['vedere', 'vidi', 'vide', 'videro'], ['nascere', 'nacqui', 'nacque', 'nacquero'], ['sapere', 'seppi', 'seppe', 'seppero'], ['prendere', 'presi', 'prese', 'presero'], ['scrivere', 'scrissi', 'scrisse', 'scrissero'], ['leggere', 'lessi', 'lesse', 'lessero'], ['dare', 'diedi / detti', 'diede / dette', 'diedero / dettero'], ['stare', 'stetti', 'stette', 'stettero']] },
        { type: 'examples', items: [ { it: 'Dante Alighieri nacque a Firenze nel 1265 e morì a Ravenna nel 1321.', zh: '但丁·阿利吉耶里 1265 年生于佛罗伦萨，1321 年卒于拉文纳。' }, { it: 'Nel 1861 l’Italia divenne un regno unito.', zh: '1861 年，意大利成为统一王国。' }, { it: 'Un tempo in questo castello visse un re.', zh: '从前，这座城堡里住着一位国王。' } ] }
      ]
    },
    {
      title: '远过去完成时：先于远过去时', it: 'Il trapassato remoto',
      blocks: [
        { type: 'p', html: '远过去完成时 = <b>avere / essere 的远过去时 + 过去分词</b>：<span class="it">ebbi finito, avesti visto, ebbe detto, avemmo mangiato</span>；<span class="it">fui arrivato/a, fosti partito/a, fu nato/a, fummo usciti/e</span>。它表示在另一个远过去时动作<b>之前刚刚完成</b>，常与 <span class="it">appena, non appena, dopo che, quando</span> 连用，多见于书面叙述。' },
        { type: 'examples', items: [ { it: 'Appena ebbe finito il lavoro, uscì di casa.', zh: '他刚一做完工作就出了门。' }, { it: 'Dopo che fu arrivata a casa, telefonò alla madre.', zh: '她到家后给母亲打了电话。' }, { it: 'Non appena ebbi saputo la notizia, corsi da lui.', zh: '我一得知消息就赶到了他那里。' } ] },
        { type: 'note', html: '<b>口语替代：</b>在现代口语中，这种结构常被 <span class="it">appena ho finito… sono uscito</span>（近过去时）或 <span class="it">appena ebbi finito… uscii</span>（书面）替代。阅读文学作品时能辨认即可，写作中掌握 <span class="it">appena + trapassato remoto</span> 非常加分。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先背“-ai, -asti, -ò, -ammo, -aste, -arono”（-are 组）和“-ii, -isti, -ì, -immo, -iste, -irono”（-ire 组）。不规则动词重点记三组：essere/avere（fui/ebbi）、fare/dire（feci/dissi）、venire/vedere/nascere（venni/vidi/nacqui）。' },
  exercises: [
    {
      id: '30-1', type: 'fill', title: '远过去时变位', instruction: '用括号中动词的远过去时填空。',
      items: [
        { q: 'Dante ___ a Firenze nel 1265. (nascere)', a: [['nacque']], hint: 'nascere → nacque', explain: 'nacque：第三人称单数远过去时。' },
        { q: 'Nel 1861 l’Italia ___ un regno unito. (diventare)', a: [['divenne', 'diventò', 'divento']], hint: 'diventare 常用 divenne', explain: 'divenne / diventò：都表示“成为”。' },
        { q: 'Noi ___ a casa tardi quella sera. (tornare)', a: [['tornammo']], hint: 'noi + -are', explain: 'tornare → tornammo。' },
        { q: 'Loro ___ tutto quello che potevano. (fare)', a: [['fecero']], hint: 'fare → fecero', explain: 'fare → fecero。' },
        { q: 'Io ___ la verità solo dopo molti anni. (sapere)', a: [['seppi']], hint: 'sapere → seppi', explain: 'sapere → seppi。' },
        { q: 'I bambini ___ la mano destra. (alzare)', a: [['alzarono']], hint: 'loro + -are', explain: 'alzare → alzarono。' }
      ]
    },
    {
      id: '30-2', type: 'choice', title: '远过去时还是近过去时？', instruction: '选择最合适的时态或形式。',
      items: [
        { q: 'Dante ___ a Firenze nel 1265.', options: ['nacque', 'è nato', 'nasceva'], a: 0, explain: '历史人物、久远年代 → 远过去时 nacque。' },
        { q: 'Ieri sera ___ un film bellissimo.', options: ['ho visto', 'vidi', 'vedevo'], a: 0, explain: '与现在相关的近期完成动作 → 近过去时 ho visto。' },
        { q: 'Appena ___ finito il lavoro, uscì.', options: ['ebbe', 'ha', 'aveva'], a: 0, explain: '远过去完成时：ebbe finito。' },
        { q: 'Quando fummo arrivati in albergo, ___ subito.', options: ['ci riposammo', 'ci siamo riposati', 'ci riposavamo'], a: 0, explain: '叙述中的远过去时：ci riposammo。' },
        { q: 'Gli antichi Romani ___ strade e acquedotti.', options: ['costruirono', 'hanno costruito', 'costruivano'], a: 0, explain: '历史事实 → 远过去时 costruirono。' }
      ]
    },
    {
      id: '30-3', type: 'fill', title: '远过去完成时', instruction: '用括号中动词的远过去完成时填空（注意助动词与分词配合）。',
      items: [
        { q: 'Appena (lui / finire) ___ il lavoro, uscì.', a: [['ebbe finito']], hint: 'avere 远过去时 ebbe', explain: 'Appena ebbe finito il lavoro, uscì。' },
        { q: 'Dopo che (lei / arrivare) ___ a casa, telefonò alla madre.', a: [['fu arrivata']], hint: 'arrivare 用 essere；主语阴性单数', explain: 'Dopo che fu arrivata a casa…。' },
        { q: 'Non appena (io / sapere) ___ la notizia, corsi da lui.', a: [['ebbi saputo']], hint: 'sapere → seppi; 这里用 ebbi saputo', explain: 'Non appena ebbi saputo…。' },
        { q: 'Quando (noi / mangiare) ___ , pagammo il conto.', a: [['avemmo mangiato']], hint: 'avere 远过去时 avemmo', explain: 'Quando avemmo mangiato, pagammo il conto。' }
      ]
    }
  ],
  quiz: [
    { q: "Dante ___ nel 1321.", options: ["morì", "è morto", "moriva"], a: 0, explain: "历史年代 → 远过去时 morì。" },
    { q: "Appena ___ la lettera, partì.", options: ["ebbe letto", "ha letto", "aveva letto"], a: 0, explain: "远过去完成时：ebbe letto。" },
    { q: "I Romani ___ un grande impero.", options: ["costruirono", "hanno costruito", "costruivano"], a: 0, explain: "历史叙述 → 远过去时。" },
    { q: "Quando fummo arrivati, il concerto ___ . (cominciare, 远过去时)", a: [["cominciò","comincio","ebbe cominciato","era cominciato"]], explain: "叙述中“已经开始了”可用 era cominciato 或远过去时 cominciò。", type: 'fill' },
    { q: "选出与中文「她到家后给母亲打了电话。」对应的意大利语", options: ["Dopo che fu arrivata a casa, telefonò alla madre.", "Un tempo in questo castello visse un re.", "Dante Alighieri nacque a Firenze nel 1265 e morì a Ravenna nel 1321.", "Nel 1861 l’Italia divenne un regno unito."], a: 0, explain: "Dopo che fu arrivata a casa, telefonò alla madre. = 她到家后给母亲打了电话。" },
    { q: "Quando fummo arrivati in albergo, ___ subito.", options: ["ci riposammo", "ci siamo riposati", "ci riposavamo"], a: 0, explain: "叙述中的远过去时：ci riposammo。" },
    { q: "选出与中文「但丁·阿利吉耶里 1265 年生于佛罗伦萨，1321 年卒于拉文纳。」对应的意大利语", options: ["Dopo che fu arrivata a casa, telefonò alla madre.", "Nel 1861 l’Italia divenne un regno unito.", "Dante Alighieri nacque a Firenze nel 1265 e morì a Ravenna nel 1321.", "Un tempo in questo castello visse un re."], a: 2, explain: "Dante Alighieri nacque a Firenze nel 1265 e morì a Ravenna nel 1321. = 但丁·阿利吉耶里 1265 年生于佛罗伦萨，1321 年卒于拉文纳。" },
    { q: "选出与中文「我一得知消息就赶到了他那里。」对应的意大利语", options: ["Un tempo in questo castello visse un re.", "Nel 1861 l’Italia divenne un regno unito.", "Dante Alighieri nacque a Firenze nel 1265 e morì a Ravenna nel 1321.", "Non appena ebbi saputo la notizia, corsi da lui."], a: 3, explain: "Non appena ebbi saputo la notizia, corsi da lui. = 我一得知消息就赶到了他那里。" },
    { q: "选出与中文「从前，这座城堡里住着一位国王。」对应的意大利语", options: ["Non appena ebbi saputo la notizia, corsi da lui.", "Dante Alighieri nacque a Firenze nel 1265 e morì a Ravenna nel 1321.", "Un tempo in questo castello visse un re.", "Nel 1861 l’Italia divenne un regno unito."], a: 2, explain: "Un tempo in questo castello visse un re. = 从前，这座城堡里住着一位国王。" },
    { q: "选出意大利语「Appena ebbe finito il lavoro, uscì di casa.」的正确中文意思", options: ["她到家后给母亲打了电话。", "我一得知消息就赶到了他那里。", "他刚一做完工作就出了门。", "从前，这座城堡里住着一位国王。"], a: 2, explain: "Appena ebbe finito il lavoro, uscì di casa. = 他刚一做完工作就出了门。" },
    { q: "Appena (lui / finire) ___ il lavoro, uscì.", a: [["ebbe finito"]], explain: "Appena ebbe finito il lavoro, uscì。", type: 'fill' },
    { q: "Dante ___ a Firenze nel 1265. (nascere)", a: [["nacque"]], explain: "nacque：第三人称单数远过去时。", type: 'fill' },
    { q: "Dopo che (lei / arrivare) ___ a casa, telefonò alla madre.", a: [["fu arrivata"]], explain: "Dopo che fu arrivata a casa…。", type: 'fill' },
    { q: "Noi ___ a casa tardi quella sera. (tornare)", a: [["tornammo"]], explain: "tornare → tornammo。", type: 'fill' },
    { q: "Nel 1861 l’Italia ___ un regno unito. (diventare)", a: [["divenne","diventò","divento"]], explain: "divenne / diventò：都表示“成为”。", type: 'fill' },
    { q: "选出意大利语「Non appena ebbi saputo la notizia, corsi da lui.」的正确中文意思", options: ["但丁·阿利吉耶里 1265 年生于佛罗伦萨，1321 年卒于拉文纳。", "我一得知消息就赶到了他那里。", "从前，这座城堡里住着一位国王。", "他刚一做完工作就出了门。"], a: 1, explain: "Non appena ebbi saputo la notizia, corsi da lui. = 我一得知消息就赶到了他那里。" },
    { q: "选出与中文「1861 年，意大利成为统一王国。」对应的意大利语", options: ["Appena ebbe finito il lavoro, uscì di casa.", "Nel 1861 l’Italia divenne un regno unito.", "Dante Alighieri nacque a Firenze nel 1265 e morì a Ravenna nel 1321.", "Un tempo in questo castello visse un re."], a: 1, explain: "Nel 1861 l’Italia divenne un regno unito. = 1861 年，意大利成为统一王国。" },
    { q: "Dante ___ a Firenze nel 1265.", options: ["nacque", "è nato", "nasceva"], a: 0, explain: "历史人物、久远年代 → 远过去时 nacque。" },
    { q: "选出意大利语「Dante Alighieri nacque a Firenze nel 1265 e morì a Ravenna nel 1321.」的正确中文意思", options: ["从前，这座城堡里住着一位国王。", "她到家后给母亲打了电话。", "我一得知消息就赶到了他那里。", "但丁·阿利吉耶里 1265 年生于佛罗伦萨，1321 年卒于拉文纳。"], a: 3, explain: "Dante Alighieri nacque a Firenze nel 1265 e morì a Ravenna nel 1321. = 但丁·阿利吉耶里 1265 年生于佛罗伦萨，1321 年卒于拉文纳。" },
    { q: "Gli antichi Romani ___ strade e acquedotti.", options: ["costruirono", "hanno costruito", "costruivano"], a: 0, explain: "历史事实 → 远过去时 costruirono。" }
  ]
},
{
  id: 31, level: 'B2', titleIt: "Concordanza dei tempi dell'indicativo", titleZh: '直陈式的时态呼应', tagline: '“他说他会来”“我知道他已经走了”：主句时态如何牵动从句时态。',
  minutes: 24,
  objectives: ['掌握主句为现在时时的从句时态选择', '掌握主句为过去时时的从句时态选择（包括将来时在过去的条件式）', '能进行直接引语与间接引语的时态转换'],
  ruleSections: [
    {
      title: '主句是现在时：从句按实际时间选择', it: 'Principale al presente',
      blocks: [
        { type: 'table', head: ['从句时间', '从句时态', '例'], rows: [['同时', '现在时', 'Penso che Marco è / sia a casa.'], ['之前', '近过去时', 'So che Marco è già partito.'], ['之后', '将来时', 'Spero che Marco verrà / venga domani.']] },
        { type: 'examples', items: [ { it: 'Dice che è stanco.', zh: '他说他累了。' }, { it: 'So che ieri sera sono andati al cinema.', zh: '我知道他们昨晚去了电影院。' }, { it: 'Spero che domani avremo belle notizie.', zh: '希望明天我们有好消息。' } ] }
      ]
    },
    {
      title: '主句是过去时：向过去“退一步”', it: 'Principale al passato',
      blocks: [
        { type: 'p', html: '当主句动词是过去时（近过去时、未完成过去时、远过去时），从句的时态通常要“后退一步”：同时 → 未完成过去时；之前 → 过去完成时；之后（将来在过去的视角）→ 条件式现在时（<span class="it">sarebbe venuto</span> 也可表示过去将来完成）。' },
        { type: 'table', head: ['直接引语', '间接引语（主句过去时）', '说明'], rows: [['“Sono stanco.”', 'Ha detto che era stanco.', '现在 → 未完成过去时'], ['“Ho già mangiato.”', 'Ha detto che aveva già mangiato.', '近过去时 → 过去完成时'], ['“Domani verrò.”', 'Ha detto che sarebbe venuto il giorno dopo.', '将来时 → 条件式现在时'], ['“Ho finito il lavoro.”', 'Disse che aveva finito il lavoro.', '近过去时 → 过去完成时'], ['“Partirò appena possibile.”', 'Promise che sarebbe partito appena possibile.', '将来时 → 条件式现在时（essere）']] },
        { type: 'examples', items: [ { it: 'Mi ha detto che sarebbe arrivato alle otto, ma non è ancora qui.', zh: '他跟我说他八点到，但现在还没来。' }, { it: 'Pensavamo che voi foste già partiti.', zh: '我们以为你们已经出发了。' }, { it: 'Sapevo che quel giorno sarebbe successo qualcosa.', zh: '我知道那天会发生点什么事。' } ] },
        { type: 'note', html: '<b>例外：</b>如果从句陈述的是客观事实或仍然为真的情况，口语中也可保留现在时：<span class="it">Mi ha detto che Roma è la capitale d’Italia.</span> 但在考试写作中，按“后退一步”的规则更稳妥。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '画一条时间轴：主句现在时，从句“需要什么时态就用什么时态”；主句过去时，从句整体“往左退一步”：现在 → 过去未完成；过去 → 过去完成；将来 → 条件式（would）。注意意大利语中表示“过去的将来”用条件式现在时：<span class="it">ha detto che sarebbe venuto</span>。' },
  exercises: [
    {
      id: '31-1', type: 'choice', title: '时态呼应', instruction: '选择符合时态呼应的形式。',
      items: [
        { q: 'Mi ha detto che ___ alle otto, ma non è ancora qui.', options: ['sarebbe arrivato', 'arriverà', 'arrivava'], a: 0, explain: '过去主句 + 过去将来 → 条件式现在时 sarebbe arrivato。' },
        { q: 'Pensavo che voi ___ già partiti.', options: ['foste', 'siete', 'sarete'], a: 0, explain: '过去主句 + 更早 → 虚拟式过去完成时 foste partiti（第 26 单元）。' },
        { q: 'Sapevamo che il film ___ alle otto.', options: ['cominciava', 'comincia', 'è cominciato'], a: 0, explain: '过去主句 + 同时 → 未完成过去时 cominciava。' },
        { q: 'Dice che ___ stanco.', options: ['è', 'era', 'sarebbe'], a: 0, explain: '主句现在时 → 从句现在时 è。' },
        { q: 'Spero che domani ___ belle notizie.', options: ['avremo', 'avremmo', 'avevamo'], a: 0, explain: '主句现在时 + 将来 → 将来时 avremo。' }
      ]
    },
    {
      id: '31-2', type: 'fill', title: '主句过去时：改写下句', instruction: '根据括号中的主句时态，用正确的从句时态填空。',
      items: [
        { q: 'Ha detto che (lui / essere) ___ stanco.', a: [['era']], hint: '同时 → 未完成过去时', explain: 'Ha detto che era stanco。' },
        { q: 'Ha detto che (lei / mangiare) ___ già.', a: [['aveva mangiato']], hint: '之前 → 过去完成时', explain: 'Ha detto che aveva già mangiato。' },
        { q: 'Mi ha promesso che (venire) ___ il giorno dopo.', a: [['sarebbe venuto']], hint: '过去将来 → 条件式现在时', explain: 'Mi ha promesso che sarebbe venuto il giorno dopo。' },
        { q: 'Pensavo che loro (abitare) ___ a Roma.', a: [['abitassero']], hint: '过去主句 + 同时（虚拟式未完成）', explain: 'Pensavo che abitassero a Roma。' }
      ]
    },
    {
      id: '31-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '他跟我说他八点到，但现在还没来。', a: 'Mi ha detto che sarebbe arrivato alle otto, ma non è ancora qui.', tokens: ['detto', 'che', 'sarebbe', 'arrivato', 'alle', 'otto,', 'ma', 'non', 'è', 'ancora', 'qui.', 'Mi', 'ha'], explain: '过去主句 ha detto + 过去将来 sarebbe arrivato。' },
        { zh: '我们以为你们已经出发了。', a: 'Pensavamo che foste già partiti.', tokens: ['che', 'foste', 'già', 'partiti.', 'Pensavamo'], explain: '过去主句 pensavamo + 更早动作 → 虚拟式过去完成时。' }
      ]
    }
  ],
  quiz: [
    { q: "Mi ha detto che ___ a Roma.", options: ["era", "è", "sarà"], a: 0, explain: "过去主句 + 同时 → 未完成过去时 era。" },
    { q: "Pensavamo che voi ___ già ___ . (arrivare)", options: ["foste arrivati", "siete arrivati", "eravate arrivati"], a: 0, explain: "过去主句 + 更早（虚拟式过去完成时）foste arrivati。" },
    { q: "Ha promesso che ___ il lavoro entro venerdì.", options: ["avrebbe finito", "ha finito", "finirà"], a: 0, explain: "过去将来完成 → 条件式过去时 avrebbe finito。" },
    { q: "Dice che domani ___ a Milano. (arrivare, 将来时)", a: [["arriverà","arrivera"]], explain: "主句现在时 + 将来 → arriverà。", type: 'fill' },
    { q: "选出与中文「他说他累了。」对应的意大利语", options: ["So che ieri sera sono andati al cinema.", "Dice che è stanco.", "Spero che domani avremo belle notizie.", "Pensavamo che voi foste già partiti."], a: 1, explain: "Dice che è stanco. = 他说他累了。" },
    { q: "选出意大利语「Sapevo che quel giorno sarebbe successo qualcosa.」的正确中文意思", options: ["希望明天我们有好消息。", "他说他累了。", "他跟我说他八点到，但现在还没来。", "我知道那天会发生点什么事。"], a: 3, explain: "Sapevo che quel giorno sarebbe successo qualcosa. = 我知道那天会发生点什么事。" },
    { q: "选出与中文「我知道他们昨晚去了电影院。」对应的意大利语", options: ["So che ieri sera sono andati al cinema.", "Pensavamo che voi foste già partiti.", "Sapevo che quel giorno sarebbe successo qualcosa.", "Mi ha detto che sarebbe arrivato alle otto, ma non è ancora qui."], a: 0, explain: "So che ieri sera sono andati al cinema. = 我知道他们昨晚去了电影院。" },
    { q: "选出意大利语「Spero che domani avremo belle notizie.」的正确中文意思", options: ["我知道他们昨晚去了电影院。", "希望明天我们有好消息。", "他跟我说他八点到，但现在还没来。", "他说他累了。"], a: 1, explain: "Spero che domani avremo belle notizie. = 希望明天我们有好消息。" },
    { q: "Mi ha detto che ___ alle otto, ma non è ancora qui.", options: ["sarebbe arrivato", "arriverà", "arrivava"], a: 0, explain: "过去主句 + 过去将来 → 条件式现在时 sarebbe arrivato。" },
    { q: "选出意大利语「Mi ha detto che sarebbe arrivato alle otto, ma non è ancora qui.」的正确中文意思", options: ["我知道他们昨晚去了电影院。", "希望明天我们有好消息。", "他跟我说他八点到，但现在还没来。", "我知道那天会发生点什么事。"], a: 2, explain: "Mi ha detto che sarebbe arrivato alle otto, ma non è ancora qui. = 他跟我说他八点到，但现在还没来。" },
    { q: "Sapevamo che il film ___ alle otto.", options: ["cominciava", "comincia", "è cominciato"], a: 0, explain: "过去主句 + 同时 → 未完成过去时 cominciava。" },
    { q: "Spero che domani ___ belle notizie.", options: ["avremo", "avremmo", "avevamo"], a: 0, explain: "主句现在时 + 将来 → 将来时 avremo。" },
    { q: "___ che foste già partiti.（我们以为你们已经出发了。）", a: [["Pensavamo"]], explain: "完整句子：Pensavamo che foste già partiti.", type: 'fill' },
    { q: "选出意大利语「So che ieri sera sono andati al cinema.」的正确中文意思", options: ["我知道他们昨晚去了电影院。", "我知道那天会发生点什么事。", "希望明天我们有好消息。", "他跟我说他八点到，但现在还没来。"], a: 0, explain: "So che ieri sera sono andati al cinema. = 我知道他们昨晚去了电影院。" },
    { q: "Pensavo che voi ___ già partiti.", options: ["foste", "siete", "sarete"], a: 0, explain: "过去主句 + 更早 → 虚拟式过去完成时 foste partiti（第 26 单元）。" },
    { q: "选出与中文「希望明天我们有好消息。」对应的意大利语", options: ["Pensavamo che voi foste già partiti.", "Spero che domani avremo belle notizie.", "Dice che è stanco.", "So che ieri sera sono andati al cinema."], a: 1, explain: "Spero che domani avremo belle notizie. = 希望明天我们有好消息。" },
    { q: "选出与中文「我们以为你们已经出发了。」对应的意大利语", options: ["Mi ha detto che sarebbe arrivato alle otto, ma non è ancora qui.", "So che ieri sera sono andati al cinema.", "Pensavamo che voi foste già partiti.", "Dice che è stanco."], a: 2, explain: "Pensavamo che voi foste già partiti. = 我们以为你们已经出发了。" },
    { q: "选出与中文「我知道那天会发生点什么事。」对应的意大利语", options: ["Pensavamo che voi foste già partiti.", "Spero che domani avremo belle notizie.", "Mi ha detto che sarebbe arrivato alle otto, ma non è ancora qui.", "Sapevo che quel giorno sarebbe successo qualcosa."], a: 3, explain: "Sapevo che quel giorno sarebbe successo qualcosa. = 我知道那天会发生点什么事。" },
    { q: "Ha detto che (lei / mangiare) ___ già.", a: [["aveva mangiato"]], explain: "Ha detto che aveva già mangiato。", type: 'fill' },
    { q: "选出意大利语「Pensavamo che voi foste già partiti.」的正确中文意思", options: ["我知道那天会发生点什么事。", "他说他累了。", "我们以为你们已经出发了。", "他跟我说他八点到，但现在还没来。"], a: 2, explain: "Pensavamo che voi foste già partiti. = 我们以为你们已经出发了。" }
  ]
},
{
  id: 32, level: 'B2', titleIt: 'Indefiniti', titleZh: '不定形容词、不定代词与不定副词', tagline: 'qualche, alcuni, nessuno, chiunque… 把“某些、一些、没有任何人”说准确。',
  minutes: 24,
  objectives: ['掌握常用不定形容词的形式与用法', '掌握不定代词（qualcuno, nessuno, ognuno, chiunque 等）', '正确使用不定副词和双重否定'],
  ruleSections: [
    {
      title: '不定形容词', it: 'Aggettivi indefiniti',
      blocks: [
        { type: 'table', head: ['形式', '用法', '例'], rows: [['qualche', '只用于单数，形式不变（口语多与单数名词连用）', 'qualche libro, qualche volta'], ['alcuni / alcune', '复数，用于可数名词', 'alcuni studenti, alcune ragazze'], ['nessuno / nessuna', '单数，否定句；修饰名词时通常用 nessun + 辅音/元音', 'Non ho nessun amico qui. / Nessuna idea.'], ['ogni', '单数，形式不变', 'ogni giorno, ogni studente'], ['tutto / tutta / tutti / tutte', '要带定冠词', 'tutto il giorno, tutti gli studenti, tutte le sere'], ['molto / poco / tanto / abbastanza', '与名词性数一致', 'molti libri, poca acqua, tante persone'], ['altro / altra / altri / altre', '另一个/其他的', 'un altro libro, altre persone'], ['certo / certa / certi / certe', '某个/某些（不确定）', 'certo giorno, certi amici'], ['vario / varia / vari / varie', '多种多样的', 'varie ragioni'], ['qualsiasi / qualunque', '任何，+ 单数名词', 'qualsiasi libro, in qualunque momento']] },
        { type: 'examples', items: [ { it: 'Ho letto qualche libro interessante quest’estate.', zh: '今年夏天我读了几本有趣的书。' }, { it: 'Alcuni studenti sono arrivati in ritardo.', zh: '一些学生迟到了。' }, { it: 'Ogni mattina bevo un caffè.', zh: '每天早上我喝一杯咖啡。' } ] }
      ]
    },
    {
      title: '不定代词与不定副词', it: 'Pronomi e avverbi indefiniti',
      blocks: [
        { type: 'table', head: ['代词', '含义', '例'], rows: [['qualcuno', '某人（只指人，单数）', 'Qualcuno ha chiamato?'], ['qualcosa', '某事/某物（不变）', 'Vuoi qualcosa da bere?'], ['nessuno / niente / nulla', '没有人/没有什么（否定）', 'Non c’è nessuno. / Non ho niente.'], ['ognuno / ciascuno', '每个人（单数）', 'Ognuno fa le sue scelte.'], ['chiunque', '任何人（+ 虚拟式）', 'Chiunque può farlo. / Chiunque voglia venire…'], ['tutti / tutte', '所有人', 'Sono venuti tutti.'], ['alcuni / alcune', '一些人/一些', 'Alcuni dicono di no.'], ['altri / altre', '另一些人/另一些', 'Altri preferiscono restare.']] },
        { type: 'p', html: '<b>不定副词：</b><span class="it">molto, poco, tanto, abbastanza, quasi, niente, nulla, mai, sempre, ovunque, dappertutto</span>。<b>双重否定：</b>意大利语中 <span class="it">non</span> 与 <span class="it">nessuno / niente / mai / più</span> 要同时出现：<span class="it">Non ho visto nessuno.</span>（我没看见任何人。）<span class="it">Non bevo mai caffè la sera.</span> <span class="it">Nessuno</span> 作主语时不用 non：<span class="it">Nessuno è venuto.</span>' },
        { type: 'examples', items: [ { it: 'Qualcuno ha lasciato un ombrello in classe.', zh: '有人把一把伞落在教室了。' }, { it: 'Non c’è niente di più bello di una passeggiata al tramonto.', zh: '没有什么比日落时分散步更美好了。' }, { it: 'Ognuno di noi deve fare la propria parte.', zh: '我们每个人都必须尽自己的一份力。' } ] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: 'qualche 永远单数，但是意思“几个”；alcuni/alcune 也是“几个”，但用复数。nessuno 作宾语时和 non 一起用（Non ho visto nessuno），作主语时单独用（Nessuno è venuto）。qualcuno/qualcosa/ognuno 都是“单数概念”，动词用单数。' },
  exercises: [
    {
      id: '32-1', type: 'fill', title: '不定词填空', instruction: '用括号中的词的正确形式或原形填空。',
      items: [
        { q: 'Ho letto ___ libro interessante. (qualche)', a: [['qualche']], hint: 'qualche + 单数名词', explain: 'qualche libro（单数）。' },
        { q: '___ studenti sono arrivati in ritardo. (alcuni)', a: [['alcuni', 'Alcuni']], hint: 'studenti 阳性复数', explain: 'alcuni studenti。' },
        { q: 'Non ho visto ___ . (nessuno)', a: [['nessuno']], hint: '双重否定：non + nessuno', explain: 'Non ho visto nessuno。' },
        { q: '___ mattina bevo un caffè. (ogni)', a: [['ogni', 'Ogni']], hint: 'ogni + 单数', explain: 'Ogni mattina…。' },
        { q: 'Ho lavorato ___ il giorno. (tutto)', a: [['tutto']], hint: 'tutto + 定冠词 + 单数名词', explain: 'tutto il giorno：一整天。' },
        { q: 'Vuoi ___ da bere? (qualcosa)', a: [['qualcosa']], hint: '不变代词', explain: 'qualcosa da bere：喝的东西。' }
      ]
    },
    {
      id: '32-2', type: 'choice', title: '选对不定词', instruction: '选择正确的形式。',
      items: [
        { q: '___ è venuto alla festa?', options: ['Qualcuno', 'Qualche', 'Alcuni'], a: 0, explain: 'Qualcuno = 有人，作主语，动词单数。' },
        { q: 'Non c’è ___ in casa.', options: ['nessuno', 'qualcuno', 'alcuni'], a: 0, explain: 'Non c’è nessuno：家里没人。' },
        { q: 'Ho comprato ___ mele.', options: ['alcune', 'alcuni', 'qualche'], a: 0, explain: 'mele 阴性复数 → alcune。' },
        { q: '___ di noi deve fare la propria parte.', options: ['Ognuno', 'Ogni', 'Qualche'], a: 0, explain: 'Ognuno di noi：我们每个人。' },
        { q: 'Non ho ___ capito.', options: ['niente', 'nulla', 'nessuno'], a: 0, explain: '非人称宾语“什么也没懂”用 niente / nulla；nessuno 指人。' },
        { q: '___ può partecipare, basta iscriversi.', options: ['Chiunque', 'Qualcuno', 'Qualche'], a: 0, explain: 'Chiunque = 任何人。' }
      ]
    },
    {
      id: '32-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '有人把一把伞落在教室了。', a: 'Qualcuno ha lasciato un ombrello in classe.', tokens: ['ha', 'lasciato', 'un', 'ombrello', 'in', 'classe.', 'Qualcuno'], explain: 'Qualcuno + 单数动词 ha lasciato。' },
        { zh: '我们每个人都必须尽自己的一份力。', a: 'Ognuno di noi deve fare la propria parte.', tokens: ['di', 'noi', 'deve', 'fare', 'la', 'propria', 'parte.', 'Ognuno'], explain: 'Ognuno di noi + 单数动词 deve。' }
      ]
    }
  ],
  quiz: [
    { q: "Non ho ___ amici a Roma.", options: ["nessun", "nessuno", "nessuna"], a: 0, explain: "amici 阳性复数/名词前用 nessun（口语）或 Non ho nessun amico；此处 nessun amici 不标准？正确形式见解析。" },
    { q: "Vuoi ___ da mangiare?", options: ["qualcosa", "qualcuno", "qualche"], a: 0, explain: "qualcosa da mangiare：吃的东西。" },
    { q: "___ sera vado in palestra.", options: ["Ogni", "Ognuno", "Qualche"], a: 0, explain: "Ogni + 单数名词。" },
    { q: "Non ho visto ___ . (nessuno)", a: [["nessuno"]], explain: "Non ho visto nessuno。", type: 'fill' },
    { q: "Ho comprato ___ mele.", options: ["alcune", "alcuni", "qualche"], a: 0, explain: "mele 阴性复数 → alcune。" },
    { q: "选出意大利语「Ogni mattina bevo un caffè.」的正确中文意思", options: ["我们每个人都必须尽自己的一份力。", "一些学生迟到了。", "有人把一把伞落在教室了。", "每天早上我喝一杯咖啡。"], a: 3, explain: "Ogni mattina bevo un caffè. = 每天早上我喝一杯咖啡。" },
    { q: "选出意大利语「Non c’è niente di più bello di una passeggiata al tramonto.」的正确中文意思", options: ["没有什么比日落时分散步更美好了。", "今年夏天我读了几本有趣的书。", "有人把一把伞落在教室了。", "每天早上我喝一杯咖啡。"], a: 0, explain: "Non c’è niente di più bello di una passeggiata al tramonto. = 没有什么比日落时分散步更美好了。" },
    { q: "选出意大利语「Qualcuno ha lasciato un ombrello in classe.」的正确中文意思", options: ["没有什么比日落时分散步更美好了。", "有人把一把伞落在教室了。", "今年夏天我读了几本有趣的书。", "我们每个人都必须尽自己的一份力。"], a: 1, explain: "Qualcuno ha lasciato un ombrello in classe. = 有人把一把伞落在教室了。" },
    { q: "___ di noi deve fare la propria parte.", options: ["Ognuno", "Ogni", "Qualche"], a: 0, explain: "Ognuno di noi：我们每个人。" },
    { q: "选出与中文「有人把一把伞落在教室了。」对应的意大利语", options: ["Alcuni studenti sono arrivati in ritardo.", "Qualcuno ha lasciato un ombrello in classe.", "Non c’è niente di più bello di una passeggiata al tramonto.", "Ognuno di noi deve fare la propria parte."], a: 1, explain: "Qualcuno ha lasciato un ombrello in classe. = 有人把一把伞落在教室了。" },
    { q: "选出意大利语「Alcuni studenti sono arrivati in ritardo.」的正确中文意思", options: ["一些学生迟到了。", "今年夏天我读了几本有趣的书。", "有人把一把伞落在教室了。", "每天早上我喝一杯咖啡。"], a: 0, explain: "Alcuni studenti sono arrivati in ritardo. = 一些学生迟到了。" },
    { q: "选出与中文「今年夏天我读了几本有趣的书。」对应的意大利语", options: ["Qualcuno ha lasciato un ombrello in classe.", "Non c’è niente di più bello di una passeggiata al tramonto.", "Ho letto qualche libro interessante quest’estate.", "Ogni mattina bevo un caffè."], a: 2, explain: "Ho letto qualche libro interessante quest’estate. = 今年夏天我读了几本有趣的书。" },
    { q: "选出与中文「我们每个人都必须尽自己的一份力。」对应的意大利语", options: ["Ho letto qualche libro interessante quest’estate.", "Ogni mattina bevo un caffè.", "Non c’è niente di più bello di una passeggiata al tramonto.", "Ognuno di noi deve fare la propria parte."], a: 3, explain: "Ognuno di noi deve fare la propria parte. = 我们每个人都必须尽自己的一份力。" },
    { q: "选出意大利语「Ho letto qualche libro interessante quest’estate.」的正确中文意思", options: ["我们每个人都必须尽自己的一份力。", "今年夏天我读了几本有趣的书。", "有人把一把伞落在教室了。", "每天早上我喝一杯咖啡。"], a: 1, explain: "Ho letto qualche libro interessante quest’estate. = 今年夏天我读了几本有趣的书。" },
    { q: "___ può partecipare, basta iscriversi.", options: ["Chiunque", "Qualcuno", "Qualche"], a: 0, explain: "Chiunque = 任何人。" },
    { q: "Vuoi ___ da bere? (qualcosa)", a: [["qualcosa"]], explain: "qualcosa da bere：喝的东西。", type: 'fill' },
    { q: "___ è venuto alla festa?", options: ["Qualcuno", "Qualche", "Alcuni"], a: 0, explain: "Qualcuno = 有人，作主语，动词单数。" },
    { q: "___ ha lasciato un ombrello in classe.（有人把一把伞落在教室了。）", a: [["Qualcuno"]], explain: "完整句子：Qualcuno ha lasciato un ombrello in classe.", type: 'fill' },
    { q: "Non ho ___ capito.", options: ["niente", "nulla", "nessuno"], a: 0, explain: "非人称宾语“什么也没懂”用 niente / nulla；nessuno 指人。" },
    { q: "Non c’è ___ in casa.", options: ["nessuno", "qualcuno", "alcuni"], a: 0, explain: "Non c’è nessuno：家里没人。" }
  ]
},
{
  id: 33, level: 'B2', titleIt: 'Forme implicite', titleZh: '非人称形式：副动词、不定式与分词', tagline: '不说“因为/当……的时候”，用 studiando, avendo finito, dopo aver mangiato, finito il lavoro 把句子收紧。',
  minutes: 24,
  objectives: ['掌握副动词现在时与过去时的构成和用法', '掌握不定式现在时与过去时在介词后的使用', '掌握分词独立结构的用法'],
  ruleSections: [
    {
      title: '副动词：gerundio presente e passato', it: 'Gerundio presente e passato',
      blocks: [
        { type: 'p', html: '副动词现在时：<span class="it">-are → -ando</span>（parlando），<span class="it">-ere / -ire → -endo</span>（prendendo, dormendo），<span class="it">-isc 型 → -endo</span>（finendo）。不规则：<span class="it">fare → facendo</span>、<span class="it">dire → dicendo</span>、<span class="it">bere → bevendo</span>、<span class="it">essere → essendo</span>、<span class="it">avere → avendo</span>。过去时：<span class="it">avendo / essendo + 过去分词</span>。' },
        { type: 'ul', items: ['<b>方式/工具</b>：<span class="it">Ho imparato l’italiano guardando film.</span>（通过看电影学会的。）', '<b>原因</b>：<span class="it">Essendo stanco, sono andato a letto presto.</span>（因为累了，我很早就睡了。）', '<b>时间/条件</b>：<span class="it">Studiando ogni giorno, supererai l’esame.</span>', '<b>先发生</b>：<span class="it">Avendo finito il lavoro, è uscito.</span> / <span class="it">Essendo arrivata tardi, non ha visto il film.</span>', '<b>让步</b>：<span class="it">Pur essendo giovane, è molto saggio.</span>', '<b>进行时</b>：<span class="it">Sto leggendo.</span>（第 8 单元）。'] },
        { type: 'note', html: '<b>主语一致：</b>副动词的隐含主语通常要与主句主语一致：<span class="it">Arrivando a casa, ho visto Marco.</span>（我到家的不是马尔科）。若主语不同，改用 <span class="it">mentre / quando / dopo che</span> 等连词加变位动词。' }
      ]
    },
    {
      title: '不定式与分词的非人称用法', it: 'Infinito passato e participio passato',
      blocks: [
        { type: 'p', html: '<b>不定式现在时</b>用于介词后，主语与主句一致：<span class="it">dopo mangiare, prima di partire, senza dire niente, per studiare, invece di dormire</span>。<b>不定式过去时</b>（<span class="it">avere / essere + 过去分词</span>）强调动作先完成：<span class="it">dopo aver mangiato, senza aver capito, prima di essere partito</span>。' },
        { type: 'p', html: '<b>分词独立结构</b>：过去分词可以带自己的主语，构成紧凑的时间/原因从句，分词要与该主语性数一致：<span class="it">Finito il lavoro, uscimmo.</span>（工作做完后，我们出去了。）<span class="it">Vista la situazione, decise di partire.</span>（看到情况后，他决定离开。）<span class="it">Una volta arrivati a Roma, cercarono un albergo.</span>' },
        { type: 'table', head: ['结构', '例', '含义'], rows: [['dopo + 不定式现在时', 'Dopo mangiare, facciamo una passeggiata.', '吃完饭后散步（同一主语、紧接）'], ['dopo + 不定式过去时', 'Dopo aver mangiato, uscimmo.', '吃完之后（强调完成）'], ['senza + 不定式', 'È uscito senza dire niente.', '什么也没说就出去了'], ['pur + 副动词', 'Pur essendo stanco, continua.', '虽然累，仍继续'], ['分词独立结构', 'Conclusa la riunione, tornò a casa.', '会议结束后回家了'], ['con + 分词', 'Con tutte le finestre aperte, aveva freddo.', '所有窗户开着，他感到冷']] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '副动词：-are → -ando，其他 → -endo；先发生就用 avendo / essendo + 分词。介词后跟不定式：同一个主语且动作同时/紧接着用现在不定式，先完成用过去不定式（dopo aver fatto）。分词独立结构记住“分词 + 主语”并保持性数一致：Finito il lavoro… / Vista la situazione…。' },
  exercises: [
    {
      id: '33-1', type: 'fill', title: '副动词填空', instruction: '用括号中动词的副动词形式填空（现在或过去，依语境）。',
      items: [
        { q: 'Ho imparato l’italiano ___ film italiani. (guardare)', a: [['guardando']], hint: '-are → -ando', explain: 'guardando film italiani：通过看电影。' },
        { q: '___ stanco, sono andato a letto presto. (essere)', a: [['essendo', 'Essendo']], hint: '原因；essere → essendo', explain: 'Essendo stanco…：因为累了。' },
        { q: '___ finito il lavoro, è uscito. (avere)', a: [['avendo', 'Avendo']], hint: '先完成；avere → avendo', explain: 'Avendo finito il lavoro…。' },
        { q: '___ arrivata tardi, non ha visto il film. (essere)', a: [['essendo', 'Essendo']], hint: '主语是阴性单数', explain: 'Essendo arrivata tardi…。' },
        { q: 'Pur ___ giovane, è molto saggio. (essere)', a: [['essendo']], hint: 'pur + 副动词', explain: 'Pur essendo giovane…：虽然年轻。' },
        { q: 'Ha risposto senza ___ niente. (dire)', a: [['dire']], hint: 'senza + 不定式', explain: 'senza dire niente。' }
      ]
    },
    {
      id: '33-2', type: 'choice', title: '非人称形式辨析', instruction: '选择正确的形式。',
      items: [
        { q: '___ il lavoro, uscimmo tutti insieme.', options: ['Finito', 'Finiti', 'Finendo'], a: 0, explain: '分词独立结构与主语 il lavoro 一致：Finito il lavoro。' },
        { q: '___ la situazione, decise di partire.', options: ['Vista', 'Visto', 'Vedendo'], a: 0, explain: '与 la situazione 一致 → Vista la situazione。' },
        { q: 'Dopo ___ mangiato, uscimmo.', options: ['aver', 'essere', 'avere'], a: 0, explain: 'dopo + 不定式过去时：dopo aver mangiato。' },
        { q: 'Ha telefonato senza ___ niente.', options: ['dire', 'detto', 'dicendo'], a: 0, explain: 'senza + 不定式现在时：senza dire niente。' },
        { q: '___ ogni giorno, supererai l’esame.', options: ['Studiando', 'Studiato', 'Aver studiato'], a: 0, explain: '副动词表条件/方式：Studiando ogni giorno。' },
        { q: '___ a Roma, visse in un piccolo appartamento.', options: ['Arrivato', 'Arrivando', 'Arriva'], a: 0, explain: '分词独立结构：Arrivato a Roma（他到达罗马后）。' }
      ]
    },
    {
      id: '33-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '通过看意大利电影，我学会了意大利语。', a: 'Ho imparato l’italiano guardando film italiani.', tokens: ['imparato', 'l’italiano', 'guardando', 'film', 'italiani.', 'Ho'], explain: '副动词表方式：guardando film italiani。' },
        { zh: '因为累了，我很早就去睡了。', a: 'Essendo stanco, sono andato a letto presto.', tokens: ['stanco,', 'sono', 'andato', 'a', 'letto', 'presto.', 'Essendo'], explain: 'Essendo stanco 表原因。' }
      ]
    }
  ],
  quiz: [
    { q: "___ la porta, uscì.", options: ["Chiusa", "Chiuso", "Chiudendo"], a: 0, explain: "与 la porta 一致 → Chiusa la porta。" },
    { q: "Ha risposto senza ___ niente.", options: ["dire", "detto", "parlare"], a: 0, explain: "senza + 不定式：senza dire niente。" },
    { q: "Dopo ___ arrivato, mi ha chiamato.", options: ["essere", "avere", "essere stato"], a: 0, explain: "arrivare 用 essere：dopo essere arrivato。" },
    { q: "___ ogni giorno, migliorerai. (studiare, 副动词)", a: [["studiando","Studiando"]], explain: "Studiando ogni giorno, migliorerai。", type: 'fill' },
    { q: "Ho imparato l’italiano ___ film italiani. (guardare)", a: [["guardando"]], explain: "guardando film italiani：通过看电影。", type: 'fill' },
    { q: "___ arrivata tardi, non ha visto il film. (essere)", a: [["essendo","Essendo"]], explain: "Essendo arrivata tardi…。", type: 'fill' },
    { q: "___ a Roma, visse in un piccolo appartamento.", options: ["Arrivato", "Arrivando", "Arriva"], a: 0, explain: "分词独立结构：Arrivato a Roma（他到达罗马后）。" },
    { q: "___ finito il lavoro, è uscito. (avere)", a: [["avendo","Avendo"]], explain: "Avendo finito il lavoro…。", type: 'fill' },
    { q: "___ ogni giorno, supererai l’esame.", options: ["Studiando", "Studiato", "Aver studiato"], a: 0, explain: "副动词表条件/方式：Studiando ogni giorno。" },
    { q: "___ stanco, sono andato a letto presto. (essere)", a: [["essendo","Essendo"]], explain: "Essendo stanco…：因为累了。", type: 'fill' },
    { q: "___ la situazione, decise di partire.", options: ["Vista", "Visto", "Vedendo"], a: 0, explain: "与 la situazione 一致 → Vista la situazione。" },
    { q: "Ha risposto senza ___ niente. (dire)", a: [["dire"]], explain: "senza dire niente。", type: 'fill' },
    { q: "___ il lavoro, uscimmo tutti insieme.", options: ["Finito", "Finiti", "Finendo"], a: 0, explain: "分词独立结构与主语 il lavoro 一致：Finito il lavoro。" },
    { q: "Pur ___ giovane, è molto saggio. (essere)", a: [["essendo"]], explain: "Pur essendo giovane…：虽然年轻。", type: 'fill' },
    { q: "Ha telefonato senza ___ niente.", options: ["dire", "detto", "dicendo"], a: 0, explain: "senza + 不定式现在时：senza dire niente。" },
    { q: "Ho ___ l’italiano guardando film italiani.（通过看意大利电影，我学会了意大利语。）", a: [["imparato"]], explain: "完整句子：Ho imparato l’italiano guardando film italiani.", type: 'fill' },
    { q: "___ stanco, sono andato a letto presto.（因为累了，我很早就去睡了。）", a: [["Essendo"]], explain: "完整句子：Essendo stanco, sono andato a letto presto.", type: 'fill' },
    { q: "Dopo ___ mangiato, uscimmo.", options: ["aver", "essere", "avere"], a: 0, explain: "dopo + 不定式过去时：dopo aver mangiato。" },
    { q: "选出意大利语「Avendo finito il lavoro, è uscito.」的正确中文意思", options: ["做完工作后，他出去了。", "他出去为了完成工作。", "他一边出去一边完成工作。"], a: 0, explain: "avendo + 过去分词表示先发生的动作：做完工作后他出去了。" },
    { q: "选出中文「会议结束后，他回家了。」对应的意大利语", options: ["Conclusa la riunione, tornò a casa.", "Concludendo la riunione, tornò a casa.", "Dopo concludere la riunione, tornò a casa."], a: 0, explain: "分词独立结构：Conclusa la riunione（会议被结束后），分词与主语 la riunione 阴性单数一致。" }
  ]
},
{
  id: 34, level: 'B2', titleIt: 'Discorso indiretto', titleZh: '间接引语', tagline: '“他说……”“她问我是否……”：把别人说的话转述清楚。',
  minutes: 28,
  objectives: ['掌握主句为现在时时的间接引语转换', '掌握主句为过去时时的时态、代词与时空词转换', '掌握 chiedere / domandare 引导的间接疑问句和间接命令'],
  ruleSections: [
    {
      title: '主句是现在时：时态基本不变', it: 'Discorso indiretto con frase principale al presente',
      blocks: [
        { type: 'p', html: '当转述动词是现在时（<span class="it">dice, racconta, spiega, domanda</span> 等），间接引语的动词时态基本保持不变，只需调整<b>人称代词、物主形容词和指示词</b>。' },
        { type: 'table', head: ['直接引语', '间接引语', '变化'], rows: [['Marco dice: “Sono stanco.”', 'Marco dice che è stanco.', 'io → lui；sono → è'], ['“Verrò domani.”', 'Dice che verrà domani.', '将来时保持将来时'], ['“Ho già mangiato.”', 'Dice che ha già mangiato.', '近过去时保持'], ['“Questo libro è mio.”', 'Dice che quel libro è suo.', 'questo → quello；mio → suo'], ['“Ti aiuto io.”', 'Dice che mi aiuta lui.', 'ti → mi；io → lui']] },
        { type: 'examples', items: [ { it: 'Anna dice: “Domani parto per Parigi” → Anna dice che domani parte per Parigi.', zh: '安娜说她明天出发去巴黎。' }, { it: '“Non ho tempo oggi.” → Dice che non ha tempo oggi.', zh: '他说他今天没时间。' } ] }
      ]
    },
    {
      title: '主句是过去时：时态、代词、时空词全调整', it: 'Discorso indiretto con frase principale al passato',
      blocks: [
        { type: 'table', head: ['直接引语', '间接引语（主句过去时）'], rows: [[' presente → imperfetto', '“Sono stanco.” → Ha detto che era stanco.'], ['passato prossimo → trapassato prossimo', '“Ho mangiato.” → Ha detto che aveva mangiato.'], ['imperfetto → imperfetto', '“Quando ero piccolo…” → Diceva che quando era piccolo…'], ['futuro semplice → condizionale presente', '“Partirò.” → Ha detto che sarebbe partito.'], ['futuro anteriore → condizionale passato', '“Avrò finito presto.” → Ha detto che avrebbe finito presto.'], ['imperativo → di + infinito / congiuntivo imperfetto', '“Vieni!” → Mi ha detto di venire / che venissi.'], ['condizionale → condizionale (o condizionale passato)', '“Vorrei venire.” → Ha detto che sarebbe voluto venire / che voleva venire.']] },
        { type: 'table', head: ['类别', '直接引语', '间接引语'], rows: [['人称', 'io / tu', 'lui / lei / io（随转述者）'], ['物主', 'mio / tuo', 'suo / mio'], ['地点', 'qui / questo', 'lì / quello'], ['时间', 'oggi / adesso', 'quel giorno / allora'], ['时间', 'domani / ieri', 'il giorno dopo / il giorno prima'], ['时间', 'prossimo / scorso', 'seguente / precedente']] },
        { type: 'examples', items: [ { it: '“Domani andrò a Roma.” → Ha detto che il giorno dopo sarebbe andato a Roma.', zh: '他说他第二天要去罗马。' }, { it: '“Ho visto Marco ieri.” → Ha raccontato che aveva visto Marco il giorno prima.', zh: '他讲述说他前一天见到了马尔科。' } ] }
      ]
    },
    {
      title: 'chiedere 与 domandare：间接疑问与间接命令', it: 'Discorso indiretto con chiedere e domandare',
      blocks: [
        { type: 'p', html: '转述<b>一般疑问句</b>（是/否问题）用 <span class="it">se</span>；转述<b>特殊疑问句</b>保留疑问词（<span class="it">chi, che cosa, dove, quando, come, perché, quanto, quale</span>），动词按主句时态调整。注意间接疑问句不用问号。' },
        { type: 'table', head: ['直接引语', '间接引语'], rows: [['“Vieni alla festa?”', 'Mi ha chiesto se venivo alla festa.'], ['“Dove abiti?”', 'Mi ha domandato dove abitavo.'], ['“Che cosa fai stasera?”', 'Gli ho chiesto che cosa facesse stasera.'], ['“Perché piangi?”', 'Mi ha chiesto perché piangevo.'], ['“Aspettami!”', 'Mi ha detto di aspettarlo.'], ['“Non andare via!”', 'Gli ha detto di non andare via.']] },
        { type: 'examples', items: [ { it: 'Il poliziotto mi ha chiesto dove abitavo e che cosa facessi.', zh: '警察问我住在哪里、做什么工作。' }, { it: 'Mi ha chiesto se avevo già mangiato.', zh: '他问我是否已经吃过饭。' }, { it: 'Gli ho detto di non preoccuparsi.', zh: '我告诉他别担心。' } ] },
        { type: 'note', html: '<b>转述动词：</b><span class="it">dire a qualcuno di fare</span>（叫某人做）、<span class="it">chiedere a qualcuno di fare</span>（请某人做）、<span class="it">ordinare di fare</span>（命令做）、<span class="it">consigliare di fare</span>（建议做）、<span class="it">promettere di fare</span>（承诺做）。否定命令：<span class="it">di non fare</span>。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先看转述动词的时态：现在时 → 时态基本不动；过去时 → “退一步”（现在→未完成，过去→过去完成，将来→条件式）。再换代词和时空词：io→lui, mio→suo, qui→lì, oggi→quel giorno, domani→il giorno dopo, ieri→il giorno prima。疑问句：是/否 → se；特殊疑问 → 保留疑问词；命令 → di + 不定式。' },
  exercises: [
    {
      id: '34-1', type: 'choice', title: '间接引语转换', instruction: '选择正确的间接引语形式。',
      items: [
        { q: 'Marco: “Sono stanco.” → Marco dice che ___ stanco.', options: ['è', 'era', 'sarebbe'], a: 0, explain: '主句现在时 dice → 从句保持现在时 è。' },
        { q: '“Domani andrò a Roma.” → Ha detto che il giorno dopo ___ a Roma.', options: ['sarebbe andato', 'andrà', 'andava'], a: 0, explain: '过去主句 + 将来 → 条件式现在时 sarebbe andato。' },
        { q: '“Ho visto Marco ieri.” → Ha raccontato che ___ Marco il giorno prima.', options: ['aveva visto', 'ha visto', 'vedeva'], a: 0, explain: '过去主句 + 更早 → 过去完成时 aveva visto。' },
        { q: '“Vieni alla festa?” → Mi ha chiesto ___ venivo alla festa.', options: ['se', 'che', 'di'], a: 0, explain: '一般疑问句用 se。' },
        { q: '“Dove abiti?” → Mi ha domandato dove ___ .', options: ['abitavo', 'abito', 'abiterei'], a: 0, explain: '过去主句 + 同时 → 未完成过去时 abitavo。' },
        { q: '“Aspettami!” → Mi ha detto ___ .', options: ['di aspettarlo', 'di aspettarmi', 'che aspetto'], a: 0, explain: '间接命令：di + 不定式；aspettare me → aspettarlo（转述者“我”变成 lui）。' }
      ]
    },
    {
      id: '34-2', type: 'fill', title: '补全转述', instruction: '根据直接引语，用正确的间接引语形式填空。',
      items: [
        { q: '“Non ho tempo oggi.” → Dice che non ___ tempo oggi.', a: [['ha']], hint: '主句现在时 dice', explain: 'Dice che non ha tempo oggi。' },
        { q: '“Partirò domani.” → Ha detto che ___ il giorno dopo.', a: [['sarebbe partito', 'sarebbe partita']], hint: 'partire 用 essere；过去将来', explain: 'Ha detto che sarebbe partito/a il giorno dopo。' },
        { q: '“Che cosa fai stasera?” → Gli ho chiesto che cosa ___ stasera.', a: [['facesse']], hint: '主句过去时 + 同时（虚拟式未完成）', explain: 'Gli ho chiesto che cosa facesse stasera。' },
        { q: '“Non andare via!” → Gli ha detto di non ___ via.', a: [['andare']], hint: 'di + 不定式', explain: 'Gli ha detto di non andare via。' },
        { q: '“Questo libro è mio.” → Ha detto che ___ libro era suo.', a: [['quel']], hint: 'questo → quello', explain: 'Ha detto che quel libro era suo。' }
      ]
    },
    {
      id: '34-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '他跟我说他第二天要去罗马。', a: 'Ha detto che il giorno dopo sarebbe andato a Roma.', tokens: ['detto', 'che', 'il', 'giorno', 'dopo', 'sarebbe', 'andato', 'a', 'Roma.', 'Ha'], explain: 'domani → il giorno dopo；andrò → sarebbe andato。' },
        { zh: '他问我是否已经吃过饭。', a: 'Mi ha chiesto se avevo già mangiato.', tokens: ['ha', 'chiesto', 'se', 'avevo', 'già', 'mangiato.', 'Mi'], explain: '一般疑问句 → se；过去完成时 avevo mangiato。' }
      ]
    }
  ],
  quiz: [
    { q: "“Sono stanco.” → Ha detto che ___ stanco.", options: ["era", "è", "sarà"], a: 0, explain: "过去主句 → 未完成过去时 era。" },
    { q: "“Domani verrò.” → Ha detto che il giorno dopo ___ .", options: ["sarebbe venuto", "verrà", "veniva"], a: 0, explain: "过去将来 → 条件式现在时 sarebbe venuto。" },
    { q: "“Dove abiti?” → Mi ha chiesto dove ___ .", options: ["abitavo", "abito", "abiterò"], a: 0, explain: "过去主句 + 同时 → 未完成过去时。" },
    { q: "“Non partire!” → Gli ha detto di non ___ .", a: [["partire"]], explain: "Gli ha detto di non partire。", type: 'fill' },
    { q: "选出意大利语「Mi ha chiesto se avevo già mangiato.」的正确中文意思", options: ["他讲述说他前一天见到了马尔科。", "他说他第二天要去罗马。", "我告诉他别担心。", "他问我是否已经吃过饭。"], a: 3, explain: "Mi ha chiesto se avevo già mangiato. = 他问我是否已经吃过饭。" },
    { q: "“Questo libro è mio.” → Ha detto che ___ libro era suo.", a: [["quel"]], explain: "Ha detto che quel libro era suo。", type: 'fill' },
    { q: "“Che cosa fai stasera?” → Gli ho chiesto che cosa ___ stasera.", a: [["facesse"]], explain: "Gli ho chiesto che cosa facesse stasera。", type: 'fill' },
    { q: "“Domani andrò a Roma.” → Ha detto che il giorno dopo ___ a Roma.", options: ["sarebbe andato", "andrà", "andava"], a: 0, explain: "过去主句 + 将来 → 条件式现在时 sarebbe andato。" },
    { q: "“Partirò domani.” → Ha detto che ___ il giorno dopo.", a: [["sarebbe partito","sarebbe partita"]], explain: "Ha detto che sarebbe partito/a il giorno dopo。", type: 'fill' },
    { q: "Mi ha ___ se avevo già mangiato.（他问我是否已经吃过饭。）", a: [["chiesto"]], explain: "完整句子：Mi ha chiesto se avevo già mangiato.", type: 'fill' },
    { q: "选出意大利语「“Non ho tempo oggi.” → Dice che non ha tempo oggi.」的正确中文意思", options: ["他问我是否已经吃过饭。", "他讲述说他前一天见到了马尔科。", "警察问我住在哪里、做什么工作。", "他说他今天没时间。"], a: 3, explain: "“Non ho tempo oggi.” → Dice che non ha tempo oggi. = 他说他今天没时间。" },
    { q: "选出意大利语「“Domani andrò a Roma.” → Ha detto che il giorno dopo sarebbe andato a Roma.」的正确中文意思", options: ["他讲述说他前一天见到了马尔科。", "我告诉他别担心。", "他说他第二天要去罗马。", "他问我是否已经吃过饭。"], a: 2, explain: "“Domani andrò a Roma.” → Ha detto che il giorno dopo sarebbe andato a Roma. = 他说他第二天要去罗马。" },
    { q: "选出与中文「我告诉他别担心。」对应的意大利语", options: ["“Ho visto Marco ieri.” → Ha raccontato che aveva visto Marco il giorno prima.", "Anna dice: “Domani parto per Parigi” → Anna dice che domani parte per Parigi.", "Mi ha chiesto se avevo già mangiato.", "Gli ho detto di non preoccuparsi."], a: 3, explain: "Gli ho detto di non preoccuparsi. = 我告诉他别担心。" },
    { q: "选出与中文「他讲述说他前一天见到了马尔科。」对应的意大利语", options: ["“Ho visto Marco ieri.” → Ha raccontato che aveva visto Marco il giorno prima.", "Mi ha chiesto se avevo già mangiato.", "“Non ho tempo oggi.” → Dice che non ha tempo oggi.", "Gli ho detto di non preoccuparsi."], a: 0, explain: "“Ho visto Marco ieri.” → Ha raccontato che aveva visto Marco il giorno prima. = 他讲述说他前一天见到了马尔科。" },
    { q: "选出意大利语「Il poliziotto mi ha chiesto dove abitavo e che cosa facessi.」的正确中文意思", options: ["他说他第二天要去罗马。", "警察问我住在哪里、做什么工作。", "安娜说她明天出发去巴黎。", "他说他今天没时间。"], a: 1, explain: "Il poliziotto mi ha chiesto dove abitavo e che cosa facessi. = 警察问我住在哪里、做什么工作。" },
    { q: "选出意大利语「“Ho visto Marco ieri.” → Ha raccontato che aveva visto Marco il giorno prima.」的正确中文意思", options: ["安娜说她明天出发去巴黎。", "他说他第二天要去罗马。", "他说他今天没时间。", "他讲述说他前一天见到了马尔科。"], a: 3, explain: "“Ho visto Marco ieri.” → Ha raccontato che aveva visto Marco il giorno prima. = 他讲述说他前一天见到了马尔科。" },
    { q: "选出与中文「他问我是否已经吃过饭。」对应的意大利语", options: ["Anna dice: “Domani parto per Parigi” → Anna dice che domani parte per Parigi.", "Mi ha chiesto se avevo già mangiato.", "“Ho visto Marco ieri.” → Ha raccontato che aveva visto Marco il giorno prima.", "“Non ho tempo oggi.” → Dice che non ha tempo oggi."], a: 1, explain: "Mi ha chiesto se avevo già mangiato. = 他问我是否已经吃过饭。" },
    { q: "“Non ho tempo oggi.” → Dice che non ___ tempo oggi.", a: [["ha"]], explain: "Dice che non ha tempo oggi。", type: 'fill' },
    { q: "选出与中文「安娜说她明天出发去巴黎。」对应的意大利语", options: ["Gli ho detto di non preoccuparsi.", "“Non ho tempo oggi.” → Dice che non ha tempo oggi.", "Il poliziotto mi ha chiesto dove abitavo e che cosa facessi.", "Anna dice: “Domani parto per Parigi” → Anna dice che domani parte per Parigi."], a: 3, explain: "Anna dice: “Domani parto per Parigi” → Anna dice che domani parte per Parigi. = 安娜说她明天出发去巴黎。" },
    { q: "“Dove abiti?” → Mi ha domandato dove ___ .", options: ["abitavo", "abito", "abiterei"], a: 0, explain: "过去主句 + 同时 → 未完成过去时 abitavo。" }
  ]
}
]);
