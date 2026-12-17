/* Unità 6–15 · Livello A2 — Comunicare */
window.GRAMMAR_UNITS = (window.GRAMMAR_UNITS || []).concat([
{
  id: 6, level: 'A2', titleIt: 'Presente dei verbi irregolari', titleZh: '不规则动词现在时', tagline: 'potere、volere、dovere、sapere，以及最常见的“不按套路出牌”的动词。',
  minutes: 24,
  objectives: ['掌握 potere / volere / dovere / sapere 的变位与用法', '记住 andare, venire, fare, dire, uscire, bere 等高频不规则动词', '区分 sapere 与 potere 的“能/会”'],
  ruleSections: [
    {
      title: '情态动词：potere, volere, dovere, sapere', it: 'Verbi modali e sapere',
      blocks: [
        { type: 'p', html: '这四个动词后面直接跟<b>动词不定式</b>：<span class="it">posso andare</span>、<span class="it">voglio mangiare</span>、<span class="it">devo studiare</span>、<span class="it">so nuotare</span>。它们各自有“不规则”的第一人称和部分人称，需要整体记忆。' },
        { type: 'table', head: ['人称', 'potere（能）', 'volere（想）', 'dovere（必须）', 'sapere（会/知道）'], rows: [['io', 'posso', 'voglio', 'devo', 'so'], ['tu', 'puoi', 'vuoi', 'devi', 'sai'], ['lui/lei', 'può', 'vuole', 'deve', 'sa'], ['noi', 'possiamo', 'vogliamo', 'dobbiamo', 'sappiamo'], ['voi', 'potete', 'volete', 'dovete', 'sapete'], ['loro', 'possono', 'vogliono', 'devono', 'sanno']] },
        { type: 'ul', items: ['<b>potere</b>：表示能力、可能性或请求许可。 <span class="it">Posso entrare?</span>（我可以进来吗？）', '<b>volere</b>：表示意愿。 <span class="it">Voglio un caffè.</span>（我想要一杯咖啡。）', '<b>dovere</b>：表示义务、必要。 <span class="it">Devi studiare di più.</span>（你必须多学习。）', '<b>sapere</b>：表示“会做某事”（习得的能力）或“知道”。 <span class="it">So parlare italiano.</span> / <span class="it">Non so dove abita.</span>'] },
        { type: 'note', html: '<b>potere 还是 sapere？</b>说“会一门语言/会游泳”用 <span class="it">sapere</span>；说“现在能/可以”用 <span class="it">potere</span>。<span class="it">So nuotare, ma oggi non posso andare in piscina.</span>（我会游泳，但今天不能去泳池。）' }
      ]
    },
    {
      title: '其他高频不规则动词', it: 'Altri verbi irregolari',
      blocks: [
        { type: 'table', head: ['动词', 'io', 'tu', 'lui/lei', 'noi', 'voi', 'loro'], rows: [['andare', 'vado', 'vai', 'va', 'andiamo', 'andate', 'vanno'], ['venire', 'vengo', 'vieni', 'viene', 'veniamo', 'venite', 'vengono'], ['fare', 'faccio', 'fai', 'fa', 'facciamo', 'fate', 'fanno'], ['dire', 'dico', 'dici', 'dice', 'diciamo', 'dite', 'dicono'], ['uscire', 'esco', 'esci', 'esce', 'usciamo', 'uscite', 'escono'], ['bere', 'bevo', 'bevi', 'beve', 'beviamo', 'bevete', 'bevono'], ['dare', 'do', 'dai', 'dà', 'diamo', 'date', 'danno']] },
        { type: 'examples', items: [ { it: 'Vado al mercato con mia madre.', zh: '我和妈妈去市场。' }, { it: 'Vieni a cena da noi stasera?', zh: '今晚来我们家吃晚饭吗？' }, { it: 'Cosa fai questo fine settimana?', zh: '这个周末你做什么？' }, { it: 'Dico sempre la verità.', zh: '我总是说真话。' }, { it: 'Esco di casa alle otto.', zh: '我八点出门。' } ] },
        { type: 'note', html: '<span class="it">andare</span> 常与介词搭配：<span class="it">vado a Roma</span>（去罗马）、<span class="it">vado in Italia</span>（去意大利）、<span class="it">vado al mare</span>（去海边）、<span class="it">vado da Marco</span>（去马尔科家）。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先记“不规则的只有 io、tu、lui、loro”这一规律（noi/voi 往往规则）：vado / vai / va / andiamo / andate / vanno。把情态动词和不定式绑成短语记：posso partire, vuoi venire, devo uscire, so nuotare。' },
  exercises: [
    {
      id: '6-1', type: 'fill', title: '情态动词变位', instruction: '用括号中动词的现在时形式填空。',
      items: [
        { q: 'Scusi, (potere) ___ ripetere?', a: [['può', 'puo']], hint: 'Lei 的客气形式用第三人称单数', explain: 'potere → può。' },
        { q: 'Io non (potere) ___ venire stasera.', a: [['posso']], hint: 'io + potere', explain: 'potere → posso。' },
        { q: 'Noi (volere) ___ due caffè, per favore.', a: [['vogliamo']], hint: 'noi + volere', explain: 'volere → vogliamo。' },
        { q: 'Voi (dovere) ___ studiare di più.', a: [['dovete']], hint: 'voi + dovere', explain: 'dovere → dovete。' },
        { q: 'Loro non (sapere) ___ nuotare.', a: [['sanno']], hint: 'loro + sapere', explain: 'sapere → sanno。' },
        { q: 'Tu (volere) ___ un tè o un caffè?', a: [['vuoi']], hint: 'tu + volere', explain: 'volere → vuoi。' }
      ]
    },
    {
      id: '6-2', type: 'choice', title: '选对形式', instruction: '选择正确的动词形式。',
      items: [
        { q: 'Domani ___ al mare con gli amici.', options: ['vado', 'vai', 'vanno'], a: 0, explain: 'andare → vado（io）。' },
        { q: 'Cosa ___ tu stasera?', options: ['fai', 'fa', 'faccio'], a: 0, explain: 'fare → fai（tu）。' },
        { q: 'Marco ___ sempre la verità.', options: ['dice', 'dici', 'dicono'], a: 0, explain: 'dire → dice（lui）。' },
        { q: 'Noi ___ di casa alle sette e mezza.', options: ['usciamo', 'esciamo', 'uscite'], a: 0, explain: 'uscire → usciamo。' },
        { q: 'Loro ___ dal medico ogni mese.', options: ['vanno', 'andano', 'vai'], a: 0, explain: 'andare → vanno（loro）。' }
      ]
    },
    {
      id: '6-3', type: 'order', title: '组句练习', instruction: '点击单词，组成完整句子。',
      items: [
        { zh: '你会说意大利语吗？', a: 'Sai parlare italiano?', tokens: ['parlare', 'Sai', 'italiano?'], explain: 'sapere + 不定式表示“会做某事”。' },
        { zh: '我们想和你一起去海边。', a: 'Vogliamo andare al mare con te.', tokens: ['andare', 'Vogliamo', 'al', 'mare', 'con', 'te.'], explain: 'volere + andare；al mare 固定搭配。' }
      ]
    }
  ],
  quiz: [
    { q: "Io non ___ dove abita Luca.", options: ["so", "posso", "voglio"], a: 0, explain: "“知道”用 sapere：Non so dove abita。" },
    { q: "Scusi, ___ entrare?", options: ["posso", "so", "faccio"], a: 0, explain: "请求许可用 potere：Posso entrare?。" },
    { q: "Loro ___ al cinema ogni sabato.", options: ["vanno", "vanno al", "andano"], a: 0, explain: "andare → vanno。" },
    { q: "Stasera tu ___ a cena da noi? (venire)", a: [["vieni"]], explain: "venire → vieni（tu）。", type: 'fill' },
    { q: "Marco ___ sempre la verità.", options: ["dice", "dici", "dicono"], a: 0, explain: "dire → dice（lui）。" },
    { q: "Noi (volere) ___ due caffè, per favore.", a: [["vogliamo"]], explain: "volere → vogliamo。", type: 'fill' },
    { q: "选出与中文「今晚来我们家吃晚饭吗？」对应的意大利语", options: ["Vieni a cena da noi stasera?", "Vado al mercato con mia madre.", "Esco di casa alle otto.", "Dico sempre la verità."], a: 0, explain: "Vieni a cena da noi stasera? = 今晚来我们家吃晚饭吗？" },
    { q: "Voi (dovere) ___ studiare di più.", a: [["dovete"]], explain: "dovere → dovete。", type: 'fill' },
    { q: "Scusi, (potere) ___ ripetere?", a: [["può","puo"]], explain: "potere → può。", type: 'fill' },
    { q: "___ andare al mare con te.（我们想和你一起去海边。）", a: [["Vogliamo"]], explain: "完整句子：Vogliamo andare al mare con te.", type: 'fill' },
    { q: "选出意大利语「Vieni a cena da noi stasera?」的正确中文意思", options: ["我和妈妈去市场。", "今晚来我们家吃晚饭吗？", "我八点出门。", "我总是说真话。"], a: 1, explain: "Vieni a cena da noi stasera? = 今晚来我们家吃晚饭吗？" },
    { q: "选出与中文「这个周末你做什么？」对应的意大利语", options: ["Esco di casa alle otto.", "Cosa fai questo fine settimana?", "Vado al mercato con mia madre.", "Dico sempre la verità."], a: 1, explain: "Cosa fai questo fine settimana? = 这个周末你做什么？" },
    { q: "选出意大利语「Dico sempre la verità.」的正确中文意思", options: ["今晚来我们家吃晚饭吗？", "我八点出门。", "我和妈妈去市场。", "我总是说真话。"], a: 3, explain: "Dico sempre la verità. = 我总是说真话。" },
    { q: "Tu (volere) ___ un tè o un caffè?", a: [["vuoi"]], explain: "volere → vuoi。", type: 'fill' },
    { q: "Sai ___ italiano?（你会说意大利语吗？）", a: [["parlare"]], explain: "完整句子：Sai parlare italiano?", type: 'fill' },
    { q: "Cosa ___ tu stasera?", options: ["fai", "fa", "faccio"], a: 0, explain: "fare → fai（tu）。" },
    { q: "选出与中文「我八点出门。」对应的意大利语", options: ["Dico sempre la verità.", "Esco di casa alle otto.", "Vieni a cena da noi stasera?", "Vado al mercato con mia madre."], a: 1, explain: "Esco di casa alle otto. = 我八点出门。" },
    { q: "选出意大利语「Cosa fai questo fine settimana?」的正确中文意思", options: ["我总是说真话。", "今晚来我们家吃晚饭吗？", "我和妈妈去市场。", "这个周末你做什么？"], a: 3, explain: "Cosa fai questo fine settimana? = 这个周末你做什么？" },
    { q: "选出与中文「我总是说真话。」对应的意大利语", options: ["Vado al mercato con mia madre.", "Dico sempre la verità.", "Vieni a cena da noi stasera?", "Cosa fai questo fine settimana?"], a: 1, explain: "Dico sempre la verità. = 我总是说真话。" },
    { q: "Loro ___ dal medico ogni mese.", options: ["vanno", "andano", "vai"], a: 0, explain: "andare → vanno（loro）。" }
  ]
},
{
  id: 7, level: 'A2', titleIt: 'Forma di cortesia', titleZh: '尊称与客气表达', tagline: '对陌生人、长辈和专业人士，用 Lei 把距离变成礼貌。',
  minutes: 18,
  objectives: ['掌握 Lei 尊称的动词与代词配合', '学会使用 La / Le / Suo / Sua', '在真实场景中切换 tu 与 Lei'],
  ruleSections: [
    {
      title: 'Lei：用第三人称单数表示“您”', it: 'Il pronome di cortesia Lei',
      blocks: [
        { type: 'p', html: '对不熟悉的人、长辈、老师、医生或店員表示尊重时，意大利语用 <span class="it">Lei</span>（您），动词用<b>第三人称单数</b>。书写时常大写以示区分。' },
        { type: 'table', head: ['场景', 'tu（朋友/平辈）', 'Lei（尊称）'], rows: [['称呼', 'Come stai?', 'Come sta?'], ['姓名', 'Come ti chiami?', 'Come si chiama?'], ['来自哪里', 'Di dove sei?', 'Di dov’è?'], ['想要', 'Cosa vuoi?', 'Cosa desidera?'], ['能', 'Puoi ripetere?', 'Può ripetere?'], ['代词', 'ti aiuto', 'La aiuto / Le parlo']] },
        { type: 'examples', items: [ { it: 'Buongiorno, professore. Come sta?', zh: '老师早，您好吗？' }, { it: 'Scusi, può ripetere più lentamente?', zh: '劳驾，您能慢一点再说一遍吗？' }, { it: 'Le presento la dottoressa Rossi.', zh: '我向您介绍罗西医生。' } ] }
      ]
    },
    {
      title: '尊称里的代词与物主形容词', it: 'Pronomi e possessivi con Lei',
      blocks: [
        { type: 'ul', items: ['<b>直接宾语代词</b>：<span class="it">La</span>（无论男女）。<span class="it">La aiuto volentieri.</span>（我很乐意帮您。）', '<b>间接宾语代词</b>：<span class="it">Le</span>。<span class="it">Le posso offrire un caffè?</span>（我能请您喝杯咖啡吗？）', '<b>物主形容词</b>：<span class="it">Suo / Sua / Suoi / Sue</span>，跟随被修饰名词的性数。<span class="it">Come sta Sua moglie?</span>（您妻子好吗？）', '<b>命令式</b>：用第三人称虚拟式形式。<span class="it">Scusi!</span>（对不起/劳驾。）<span class="it">Mi dica.</span>（您请说。）<span class="it">Prego, si accomodi.</span>（请便/请坐。）'] },
        { type: 'note', html: '<b>场合判断：</b>对方先提议“<span class="it">Possiamo darci del tu?</span>”（我们可以用“你”相称吗？）之后才改用 tu。不确定时，默认用 Lei 更安全；在年轻人、同学、同事之间则常用 tu。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '把 Lei 想成“跟对方本人无关的第三人称”：问“他/她好吗”的变位就是问“您好吗”的变位。记三句万能客气话：Scusi…、Mi dica…、Le posso…?。' },
  exercises: [
    {
      id: '7-1', type: 'choice', title: '该用 tu 还是 Lei？', instruction: '选择符合尊称（Lei）语境的表达。',
      items: [
        { q: '（对老师）Buongiorno, professore. Come ___?', options: ['sta', 'stai', 'state'], a: 0, explain: '尊称 Lei 对应第三人称单数 sta。' },
        { q: '（对陌生店员）Scusi, ___ ripetere?', options: ['può', 'puoi', 'potete'], a: 0, explain: '尊称用第三人称单数 può。' },
        { q: '（对医生）___ aiuto volentieri, dottoressa.', options: ['La', 'Ti', 'Le'], a: 0, explain: '直接宾语代词“您”用 La。' },
        { q: '（对客人）Le posso offrire qualcosa da bere? — Sì, grazie. ___ un caffè.', options: ['Vorrei', 'Voglio', 'Vuoi'], a: 0, explain: 'Vorrei 是礼貌的“我想要”，比 Voglio 委婉。' },
        { q: '（对教授）Come sta ___ moglie?', options: ['Sua', 'Tua', 'Suo'], a: 0, explain: 'moglie 是阴性单数，尊称物主形容词用 Sua。' }
      ]
    },
    {
      id: '7-2', type: 'fill', title: '补全客气对话', instruction: '用括号中动词的正确形式填空（尊称 Lei）。',
      items: [
        { q: 'Buongiorno, (desiderare) ___ qualcosa?', a: [['desidera']], hint: 'Lei + -are', explain: 'desiderare → desidera。' },
        { q: 'Scusi, (potere) ___ aiutarmi?', a: [['può', 'puo']], hint: 'Lei + potere', explain: 'potere → può。' },
        { q: 'Come (chiamarsi) ___?', a: [['si chiama']], hint: 'chiamarsi 的 Lei 形式', explain: 'chiamarsi → si chiama。' },
        { q: 'Di dove (essere) ___?', a: [['è', 'e']], hint: 'Lei + essere', explain: 'essere → è。' },
        { q: 'Mi (dire) ___ pure.', a: [['dica']], hint: '命令式 Lei 形式', explain: 'dire 的尊称命令式是 dica：Mi dica pure.（您请讲。）' }
      ]
    },
    {
      id: '7-3', type: 'order', title: '客气的请求', instruction: '点击单词，组成礼貌的问句。',
      items: [
        { zh: '劳驾，您能慢一点说吗？', a: 'Scusi, può parlare più lentamente?', tokens: ['può', 'Scusi,', 'parlare', 'più', 'lentamente?'], explain: 'Scusi 是尊称命令式；può + 不定式表示“您能……”。' },
        { zh: '我能请您喝杯咖啡吗？', a: 'Le posso offrire un caffè?', tokens: ['posso', 'Le', 'offrire', 'un', 'caffè?'], explain: 'Le 是间接宾语代词“给您”。' }
      ]
    }
  ],
  quiz: [
    { q: "（对陌生女士）Scusi, ___ parlare inglese?", options: ["parla", "parli", "parlate"], a: 0, explain: "尊称 Lei 用第三人称单数 parla。" },
    { q: "（对教授）___ presento il mio collega.", options: ["Le", "La", "Ti"], a: 0, explain: "presentare a qualcuno：间接宾语“您”用 Le。" },
    { q: "（对客人）Prego, si ___.", options: ["accomodi", "accomoda", "accomodate"], a: 0, explain: "尊称命令式：si accomodi（请坐/请便）。" },
    { q: "（对医生）Come sta ___ padre?", a: [["Suo"]], explain: "padre 是阳性单数，尊称物主形容词用 Suo。", type: 'fill' },
    { q: "选出意大利语「Scusi, può ripetere più lentamente?」的正确中文意思", options: ["劳驾，您能慢一点再说一遍吗？", "我向您介绍罗西医生。", "老师早，您好吗？"], a: 0, explain: "Scusi, può ripetere più lentamente? = 劳驾，您能慢一点再说一遍吗？" },
    { q: "选出与中文「我向您介绍罗西医生。」对应的意大利语", options: ["Scusi, può ripetere più lentamente?", "Buongiorno, professore. Come sta?", "Le presento la dottoressa Rossi."], a: 2, explain: "Le presento la dottoressa Rossi. = 我向您介绍罗西医生。" },
    { q: "选出与中文「劳驾，您能慢一点再说一遍吗？」对应的意大利语", options: ["Le presento la dottoressa Rossi.", "Buongiorno, professore. Come sta?", "Scusi, può ripetere più lentamente?"], a: 2, explain: "Scusi, può ripetere più lentamente? = 劳驾，您能慢一点再说一遍吗？" },
    { q: "（对陌生店员）Scusi, ___ ripetere?", options: ["può", "puoi", "potete"], a: 0, explain: "尊称用第三人称单数 può。" },
    { q: "Di dove (essere) ___?", a: [["è","e"]], explain: "essere → è。", type: 'fill' },
    { q: "Buongiorno, (desiderare) ___ qualcosa?", a: [["desidera"]], explain: "desiderare → desidera。", type: 'fill' },
    { q: "（对老师）Buongiorno, professore. Come ___?", options: ["sta", "stai", "state"], a: 0, explain: "尊称 Lei 对应第三人称单数 sta。" },
    { q: "___, può parlare più lentamente?（劳驾，您能慢一点说吗？）", a: [["Scusi"]], explain: "完整句子：Scusi, può parlare più lentamente?", type: 'fill' },
    { q: "Come (chiamarsi) ___?", a: [["si chiama"]], explain: "chiamarsi → si chiama。", type: 'fill' },
    { q: "Le ___ offrire un caffè?（我能请您喝杯咖啡吗？）", a: [["posso"]], explain: "完整句子：Le posso offrire un caffè?", type: 'fill' },
    { q: "选出与中文「老师早，您好吗？」对应的意大利语", options: ["Le presento la dottoressa Rossi.", "Scusi, può ripetere più lentamente?", "Buongiorno, professore. Come sta?"], a: 2, explain: "Buongiorno, professore. Come sta? = 老师早，您好吗？" },
    { q: "（对客人）Le posso offrire qualcosa da bere? — Sì, grazie. ___ un caffè.", options: ["Vorrei", "Voglio", "Vuoi"], a: 0, explain: "Vorrei 是礼貌的“我想要”，比 Voglio 委婉。" },
    { q: "（对医生）___ aiuto volentieri, dottoressa.", options: ["La", "Ti", "Le"], a: 0, explain: "直接宾语代词“您”用 La。" },
    { q: "选出意大利语「Buongiorno, professore. Come sta?」的正确中文意思", options: ["老师早，您好吗？", "我向您介绍罗西医生。", "劳驾，您能慢一点再说一遍吗？"], a: 0, explain: "Buongiorno, professore. Come sta? = 老师早，您好吗？" },
    { q: "（对教授）Come sta ___ moglie?", options: ["Sua", "Tua", "Suo"], a: 0, explain: "moglie 是阴性单数，尊称物主形容词用 Sua。" },
    { q: "Scusi, (potere) ___ aiutarmi?", a: [["può","puo"]], explain: "potere → può。", type: 'fill' }
  ]
},
{
  id: 8, level: 'A2', titleIt: 'Verbo stare', titleZh: '动词 stare 与进行时', tagline: 'stare + gerundio：把“正在发生”的画面说出来。',
  minutes: 18,
  objectives: ['掌握 stare 的现在时变位', '用 stare + gerundio 描述正在进行的动作', '用 stare per + 不定式表达“即将做某事”'],
  ruleSections: [
    {
      title: 'stare 的变位与用法', it: 'Il verbo stare',
      blocks: [
        { type: 'p', html: '<span class="it">stare</span> 本义是“停留、处于”，变位不规则；它最常见的语法功能是构成<b>现在进行时</b>，相当于英语的 be + -ing。' },
        { type: 'table', head: ['人称', 'stare', '例'], rows: [['io', 'sto', 'Sto studiando.'], ['tu', 'stai', 'Stai dormendo?'], ['lui/lei', 'sta', 'Sta lavorando.'], ['noi', 'stiamo', 'Stiamo uscendo.'], ['voi', 'state', 'State scherzando?'], ['loro', 'stanno', 'Stanno arrivando.']] },
        { type: 'examples', items: [ { it: 'Cosa stai facendo? — Sto leggendo un libro.', zh: '你在做什么？——我在看书。' }, { it: 'A quest’ora i bambini stanno dormendo.', zh: '这个时间孩子们正在睡觉。' }, { it: 'Sto bene, grazie. E tu?', zh: '我很好，谢谢。你呢？' } ] }
      ]
    },
    {
      title: 'stare + gerundio 与 stare per + 不定式', it: 'Presente progressivo e stare per',
      blocks: [
        { type: 'p', html: '现在进行时的结构是：<b>stare 的现在时 + 副动词（gerundio）</b>。副动词的构成：<span class="it">-are → -ando</span>（parlando），<span class="it">-ere / -ire → -endo</span>（leggendo, dormendo）。不规则形式：<span class="it">fare → facendo</span>、<span class="it">dire → dicendo</span>、<span class="it">bere → bevendo</span>。' },
        { type: 'table', head: ['结构', '含义', '例'], rows: [['stare + gerundio', '此刻正在进行（强调过程）', 'Sto mangiando un panino.'], ['stare per + infinito', '马上就要做', 'Sto per uscire.'], ['presente semplice', '习惯、事实或安排', 'Ogni giorno esco alle otto.']] },
        { type: 'examples', items: [ { it: 'Il treno sta per partire.', zh: '火车马上就要开了。' }, { it: 'Stiamo per cominciare la lezione.', zh: '我们马上要开始上课了。' }, { it: 'Marco sta dicendo la verità.', zh: '马尔科正在说实话。' } ] },
        { type: 'note', html: '进行时强调“此刻正在”，普通现在时也可表示正在发生（<span class="it">Cosa fai?</span> = <span class="it">Cosa stai facendo?</span>），但进行时画面感更强。注意：副动词本身不变位。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '把 stare 的变位读成口诀“sto – stai – sta – stiamo – state – stanno”，后面接 -ando / -endo。看到“马上就要……”就用 stare per + 动词原形。' },
  exercises: [
    {
      id: '8-1', type: 'fill', title: '正在做什么？', instruction: '用 stare 的正确形式 + 副动词填空。',
      items: [
        { q: 'Io ___ ___ un libro. (leggere)', a: [['sto'], ['leggendo']], hint: 'stare, io；leggere → leggendo', explain: 'Sto leggendo un libro.' },
        { q: 'Cosa ___ ___ , ragazzi? (fare)', a: [['state'], ['facendo']], hint: 'voi + fare', explain: 'State facendo：fare 的副动词是 facendo。' },
        { q: 'A quest’ora i bambini ___ ___ . (dormire)', a: [['stanno'], ['dormendo']], hint: 'loro；-ire → -endo', explain: 'Stanno dormendo。' },
        { q: 'Noi ___ ___ il tè. (bere)', a: [['stiamo'], ['bevendo']], hint: 'bere → bevendo', explain: 'Stiamo bevendo il tè。' },
        { q: 'Marco ___ ___ la porta. (aprire)', a: [['sta'], ['aprendo']], hint: 'lui；aprire → aprendo', explain: 'Sta aprendo。' }
      ]
    },
    {
      id: '8-2', type: 'choice', title: '进行时还是即将发生？', instruction: '选择最合适的表达。',
      items: [
        { q: 'Il treno ___ partire: sali subito!', options: ['sta per', 'sta', 'stai per'], a: 0, explain: 'stare per + 不定式表示“马上要”。' },
        { q: 'Scusa, ___ mangiando? Ti telefono dopo.', options: ['stai', 'sta', 'stiamo'], a: 0, explain: 'tu + stare → stai；stai mangiando = 你正在吃。' },
        { q: 'Noi ___ per uscire, ci vediamo più tardi.', options: ['stiamo', 'state', 'stanno'], a: 0, explain: 'noi + stare → stiamo；stiamo per uscire = 我们马上出门。' },
        { q: 'I bambini ___ giocando in giardino.', options: ['stanno', 'sta', 'stai'], a: 0, explain: 'loro + stare → stanno；giocando = 正在玩。' }
      ]
    },
    {
      id: '8-3', type: 'order', title: '连词成句', instruction: '点击单词，组成句子。',
      items: [
        { zh: '这个时间孩子们正在睡觉。', a: 'A quest’ora i bambini stanno dormendo.', tokens: ['quest’ora', 'i', 'bambini', 'stanno', 'dormendo.', 'A'], explain: 'stare + gerundio：stanno dormendo。' },
        { zh: '我们马上要开始上课了。', a: 'Stiamo per cominciare la lezione.', tokens: ['per', 'cominciare', 'Stiamo', 'la', 'lezione.'], explain: 'stare per + 不定式：Stiamo per cominciare。' }
      ]
    }
  ],
  quiz: [
    { q: "Cosa ___ facendo, Luca?", options: ["stai", "sta", "stiamo"], a: 0, explain: "tu + stare → stai。" },
    { q: "Il film ___ per cominciare.", options: ["sta", "stai", "stanno"], a: 0, explain: "film 单数 → sta per cominciare。" },
    { q: "Noi ___ ascoltando la radio.", options: ["stiamo", "state", "stanno"], a: 0, explain: "noi + stare → stiamo。" },
    { q: "Marco ___ dicendo la verità. (stare)", a: [["sta"]], explain: "lui + stare → sta；dire → dicendo。", type: 'fill' },
    { q: "选出意大利语「Il treno sta per partire.」的正确中文意思", options: ["我们马上要开始上课了。", "马尔科正在说实话。", "火车马上就要开了。", "我很好，谢谢。你呢？"], a: 2, explain: "Il treno sta per partire. = 火车马上就要开了。" },
    { q: "选出意大利语「Sto bene, grazie. E tu?」的正确中文意思", options: ["我很好，谢谢。你呢？", "我们马上要开始上课了。", "这个时间孩子们正在睡觉。", "马尔科正在说实话。"], a: 0, explain: "Sto bene, grazie. E tu? = 我很好，谢谢。你呢？" },
    { q: "Cosa ___ ___ , ragazzi? (fare)", a: [["state"],["facendo"]], explain: "State facendo：fare 的副动词是 facendo。", type: 'fill' },
    { q: "I bambini ___ giocando in giardino.", options: ["stanno", "sta", "stai"], a: 0, explain: "loro + stare → stanno；giocando = 正在玩。" },
    { q: "Noi ___ ___ il tè. (bere)", a: [["stiamo"],["bevendo"]], explain: "Stiamo bevendo il tè。", type: 'fill' },
    { q: "A quest’ora i bambini ___ ___ . (dormire)", a: [["stanno"],["dormendo"]], explain: "Stanno dormendo。", type: 'fill' },
    { q: "选出意大利语「Stiamo per cominciare la lezione.」的正确中文意思", options: ["这个时间孩子们正在睡觉。", "我很好，谢谢。你呢？", "我们马上要开始上课了。", "你在做什么？——我在看书。"], a: 2, explain: "Stiamo per cominciare la lezione. = 我们马上要开始上课了。" },
    { q: "A ___ i bambini stanno dormendo.（这个时间孩子们正在睡觉。）", a: [["quest’ora"]], explain: "完整句子：A quest’ora i bambini stanno dormendo.", type: 'fill' },
    { q: "Scusa, ___ mangiando? Ti telefono dopo.", options: ["stai", "sta", "stiamo"], a: 0, explain: "tu + stare → stai；stai mangiando = 你正在吃。" },
    { q: "选出意大利语「Marco sta dicendo la verità.」的正确中文意思", options: ["我们马上要开始上课了。", "火车马上就要开了。", "我很好，谢谢。你呢？", "马尔科正在说实话。"], a: 3, explain: "Marco sta dicendo la verità. = 马尔科正在说实话。" },
    { q: "Io ___ ___ un libro. (leggere)", a: [["sto"],["leggendo"]], explain: "Sto leggendo un libro.", type: 'fill' },
    { q: "Noi ___ per uscire, ci vediamo più tardi.", options: ["stiamo", "state", "stanno"], a: 0, explain: "noi + stare → stiamo；stiamo per uscire = 我们马上出门。" },
    { q: "Marco ___ ___ la porta. (aprire)", a: [["sta"],["aprendo"]], explain: "Sta aprendo。", type: 'fill' },
    { q: "___ per cominciare la lezione.（我们马上要开始上课了。）", a: [["Stiamo"]], explain: "完整句子：Stiamo per cominciare la lezione.", type: 'fill' },
    { q: "Il treno ___ partire: sali subito!", options: ["sta per", "sta", "stai per"], a: 0, explain: "stare per + 不定式表示“马上要”。" },
    { q: "选出与中文「火车马上就要开了。」对应的意大利语", options: ["Stiamo per cominciare la lezione.", "A quest’ora i bambini stanno dormendo.", "Il treno sta per partire.", "Cosa stai facendo? — Sto leggendo un libro."], a: 2, explain: "Il treno sta per partire. = 火车马上就要开了。" }
  ]
},
{
  id: 9, level: 'A2', titleIt: 'Possessivi', titleZh: '物主形容词与代词', tagline: '“我的、你的、他的”跟被拥有的事物走，而不是跟主人走。',
  minutes: 20,
  objectives: ['记住物主形容词的六个人称和四种词尾', '理解物主形容词与冠词的搭配规则', '掌握亲属名词前省略冠词的特殊情况'],
  ruleSections: [
    {
      title: '物主形容词的形式', it: 'Aggettivi possessivi',
      blocks: [
        { type: 'p', html: '物主形容词放在被修饰名词前，并与其保持<b>性数一致</b>。注意：第三人称单数有 <span class="it">suo / sua</span>（他的/她的/您的），复数 <span class="it">loro</span> 不变。' },
        { type: 'table', head: ['人称', '阳性单数', '阴性单数', '阳性复数', '阴性复数'], rows: [['io', 'il mio', 'la mia', 'i miei', 'le mie'], ['tu', 'il tuo', 'la tua', 'i tuoi', 'le tue'], ['lui/lei/Lei', 'il suo', 'la sua', 'i suoi', 'le sue'], ['noi', 'il nostro', 'la nostra', 'i nostri', 'le nostre'], ['voi', 'il vostro', 'la vostra', 'i vostri', 'le vostre'], ['loro', 'il loro', 'la loro', 'i loro', 'le loro']] },
        { type: 'examples', items: [ { it: 'Il mio libro è sul tavolo.', zh: '我的书在桌子上。' }, { it: 'Marco ama molto sua madre.', zh: '马尔科很爱他的妈妈。' }, { it: 'I loro figli studiano a Milano.', zh: '他们的孩子在米兰上学。' } ] },
        { type: 'note', html: '<b>关键：</b>物主形容词与被拥有的事物一致，而不是与拥有者一致。<span class="it">Marco ama sua madre</span>（母亲是阴性单数 → sua）；<span class="it">Marco ama i suoi genitori</span>（父母是阳性复数 → i suoi）。' }
      ]
    },
    {
      title: '什么时候用冠词，什么时候不用？', it: 'Possessivi e articoli',
      blocks: [
        { type: 'ul', items: ['<b>一般要加定冠词</b>：<span class="it">il mio libro, la tua casa, i nostri amici</span>。', '<b>家属单数可省略冠词</b>：<span class="it">mia madre, mio padre, tua sorella, suo fratello</span>（但 <span class="it">il mio papà, la mia mamma</span> 等昵称常保留）。', '<b>家属复数要加冠词</b>：<span class="it">i miei fratelli, le tue sorelle</span>。', '<b>loro 永远带冠词</b>：<span class="it">il loro padre, la loro madre</span>。', '名词前有形容词、或名词被限定/指小时，通常保留冠词：<span class="it">il mio caro amico</span>。'] },
        { type: 'examples', items: [ { it: 'Mia sorella abita a Roma.', zh: '我姐姐住在罗马。' }, { it: 'Le mie sorelle abitano a Roma.', zh: '我的姐姐们住在罗马。' }, { it: 'Il loro padre è medico.', zh: '他们的父亲是医生。' }, { it: 'Ho perso la mia borsa nuova.', zh: '我把我的新包弄丢了。' } ] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先记住“冠词 + 物主词 + 名词”的三段式：il mio libro / la nostra casa。遇到单数亲属名词（madre, padre, fratello, sorella）可以先不加冠词；一旦变成复数或换成 loro，就把冠词请回来。' },
  exercises: [
    {
      id: '9-1', type: 'fill', title: '谁的？', instruction: '用括号中物主形容词的正确形式填空（需要冠词时一并写出）。',
      items: [
        { q: '___ libro è sul tavolo. (io)', a: [['il mio']], hint: 'libro 阳性单数', explain: 'libro 阳性单数 → il mio。' },
        { q: '___ casa è vicina al centro. (noi)', a: [['la nostra']], hint: 'casa 阴性单数', explain: 'casa 阴性单数 → la nostra。' },
        { q: 'Marco ama molto ___ madre. (lui)', a: [['sua']], hint: '单数亲属名词前可省略冠词', explain: 'madre 阴性单数，亲属单数前可省略冠词：sua madre。' },
        { q: '___ genitori abitano a Torino. (tu)', a: [['i tuoi']], hint: 'genitori 阳性复数', explain: 'genitori 阳性复数 → i tuoi。' },
        { q: '___ padre è medico. (loro)', a: [['il loro']], hint: 'loro 永远带冠词', explain: 'loro 作物主词时保留冠词：il loro padre。' },
        { q: 'Dove sono ___ occhiali? (io)', a: [['i miei']], hint: 'occhiali 阳性复数', explain: 'occhiali 阳性复数 → i miei。' }
      ]
    },
    {
      id: '9-2', type: 'choice', title: '冠词要不要？', instruction: '选择语法正确的形式。',
      items: [
        { q: '___ studia medicina a Bologna.', options: ['Mia sorella', 'La mia sorella', 'La mia sorella, '], a: 0, explain: '单数亲属名词前可省略冠词：Mia sorella。' },
        { q: '___ sono a casa.', options: ['I miei fratelli', 'Miei fratelli', 'Il miei fratelli'], a: 0, explain: '亲属复数要加冠词：I miei fratelli。' },
        { q: '___ è molto elegante.', options: ['La loro casa', 'Loro casa', 'La loro casa, '], a: 0, explain: 'loro 永远带冠词：La loro casa。' },
        { q: 'Ho incontrato ___ per strada.', options: ['il tuo amico', 'tuo amico', 'il tuo amica'], a: 0, explain: '带形容词或一般名词时保留冠词：il tuo amico。' },
        { q: 'Anna e Luca amano ___ figlia.', options: ['la loro', 'loro', 'il loro'], a: 0, explain: 'figlia 阴性单数，loro 带冠词 → la loro figlia。' }
      ]
    },
    {
      id: '9-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '我的姐姐们住在罗马。', a: 'Le mie sorelle abitano a Roma.', tokens: ['sorelle', 'abitano', 'Le', 'mie', 'a', 'Roma.'], explain: 'sorelle 阴性复数 → Le mie sorelle。' },
        { zh: '他们的父亲是医生。', a: 'Il loro padre è medico.', tokens: ['padre', 'è', 'Il', 'loro', 'medico.'], explain: 'loro 永远带冠词：Il loro padre。' }
      ]
    }
  ],
  quiz: [
    { q: "___ madre è insegnante.", options: ["Mia", "La mia", "Il mio"], a: 0, explain: "单数亲属名词前可省略冠词：Mia madre。" },
    { q: "Dove avete messo ___ libri?", options: ["i vostri", "vostri", "il vostro"], a: 0, explain: "libri 阳性复数 → i vostri。" },
    { q: "Luca telefona spesso a ___ nonna.", options: ["sua", "suo", "il sua"], a: 0, explain: "nonna 阴性单数，亲属单数可省略冠词：sua nonna。" },
    { q: "___ genitori vivono a Napoli. (loro)", a: [["i loro"]], explain: "genitori 阳性复数，loro 带冠词 → i loro。", type: 'fill' },
    { q: "选出意大利语「I loro figli studiano a Milano.」的正确中文意思", options: ["我的书在桌子上。", "他们的孩子在米兰上学。", "他们的父亲是医生。", "我把我的新包弄丢了。"], a: 1, explain: "I loro figli studiano a Milano. = 他们的孩子在米兰上学。" },
    { q: "___ sono a casa.", options: ["I miei fratelli", "Miei fratelli", "Il miei fratelli"], a: 0, explain: "亲属复数要加冠词：I miei fratelli。" },
    { q: "选出意大利语「Il mio libro è sul tavolo.」的正确中文意思", options: ["我姐姐住在罗马。", "他们的孩子在米兰上学。", "我的书在桌子上。", "我的姐姐们住在罗马。"], a: 2, explain: "Il mio libro è sul tavolo. = 我的书在桌子上。" },
    { q: "选出意大利语「Il loro padre è medico.」的正确中文意思", options: ["马尔科很爱他的妈妈。", "我的姐姐们住在罗马。", "他们的孩子在米兰上学。", "他们的父亲是医生。"], a: 3, explain: "Il loro padre è medico. = 他们的父亲是医生。" },
    { q: "Anna e Luca amano ___ figlia.", options: ["la loro", "loro", "il loro"], a: 0, explain: "figlia 阴性单数，loro 带冠词 → la loro figlia。" },
    { q: "Dove sono ___ occhiali? (io)", a: [["i miei"]], explain: "occhiali 阳性复数 → i miei。", type: 'fill' },
    { q: "选出与中文「我姐姐住在罗马。」对应的意大利语", options: ["Mia sorella abita a Roma.", "Il mio libro è sul tavolo.", "Marco ama molto sua madre.", "Le mie sorelle abitano a Roma."], a: 0, explain: "Mia sorella abita a Roma. = 我姐姐住在罗马。" },
    { q: "___ casa è vicina al centro. (noi)", a: [["la nostra"]], explain: "casa 阴性单数 → la nostra。", type: 'fill' },
    { q: "___ libro è sul tavolo. (io)", a: [["il mio"]], explain: "libro 阳性单数 → il mio。", type: 'fill' },
    { q: "选出与中文「我把我的新包弄丢了。」对应的意大利语", options: ["Ho perso la mia borsa nuova.", "Le mie sorelle abitano a Roma.", "Marco ama molto sua madre.", "I loro figli studiano a Milano."], a: 0, explain: "Ho perso la mia borsa nuova. = 我把我的新包弄丢了。" },
    { q: "Marco ama molto ___ madre. (lui)", a: [["sua"]], explain: "madre 阴性单数，亲属单数前可省略冠词：sua madre。", type: 'fill' },
    { q: "___ padre è medico. (loro)", a: [["il loro"]], explain: "loro 作物主词时保留冠词：il loro padre。", type: 'fill' },
    { q: "选出意大利语「Ho perso la mia borsa nuova.」的正确中文意思", options: ["我姐姐住在罗马。", "我的书在桌子上。", "他们的孩子在米兰上学。", "我把我的新包弄丢了。"], a: 3, explain: "Ho perso la mia borsa nuova. = 我把我的新包弄丢了。" },
    { q: "选出与中文「他们的孩子在米兰上学。」对应的意大利语", options: ["Mia sorella abita a Roma.", "I loro figli studiano a Milano.", "Marco ama molto sua madre.", "Il loro padre è medico."], a: 1, explain: "I loro figli studiano a Milano. = 他们的孩子在米兰上学。" },
    { q: "Il ___ padre è medico.（他们的父亲是医生。）", a: [["loro"]], explain: "完整句子：Il loro padre è medico.", type: 'fill' },
    { q: "选出意大利语「Le mie sorelle abitano a Roma.」的正确中文意思", options: ["我的姐姐们住在罗马。", "我的书在桌子上。", "我把我的新包弄丢了。", "他们的孩子在米兰上学。"], a: 0, explain: "Le mie sorelle abitano a Roma. = 我的姐姐们住在罗马。" }
  ]
},
{
  id: 10, level: 'A2', titleIt: 'Verbi riflessivi e reciproci', titleZh: '自反动词与相互动词', tagline: '动作回到自己身上，或在你我之间来回发生。',
  minutes: 22,
  objectives: ['掌握自反代词 mi, ti, si, ci, vi, si', '熟记 chiamarsi, alzarsi, vestirsi 等常用自反动词', '用 ci / vi / si 表达相互动作'],
  ruleSections: [
    {
      title: '自反动词：主语也是宾语', it: 'Verbi riflessivi',
      blocks: [
        { type: 'p', html: '自反动词表示“对自己做某事”。变位时，自反代词放在动词前，且随人称变化：<span class="it">mi, ti, si, ci, vi, si</span>。不定式里的 <span class="it">-si</span> 要改为对应人称。' },
        { type: 'table', head: ['人称', 'svegliarsi', 'mettersi', 'sentirsi'], rows: [['io', 'mi sveglio', 'mi metto', 'mi sento'], ['tu', 'ti svegli', 'ti metti', 'ti senti'], ['lui/lei', 'si sveglia', 'si mette', 'si sente'], ['noi', 'ci svegliamo', 'ci mettiamo', 'ci sentiamo'], ['voi', 'vi svegliate', 'vi mettete', 'vi sentite'], ['loro', 'si svegliano', 'si mettono', 'si sentono']] },
        { type: 'examples', items: [ { it: 'Mi chiamo Anna e mi sveglio presto.', zh: '我叫安娜，起得很早。' }, { it: 'A che ora ti alzi la domenica?', zh: '星期天你几点起床？' }, { it: 'Marco si veste in fretta.', zh: '马尔科很快穿好衣服。' }, { it: 'Ci divertiamo molto in montagna.', zh: '我们在山里玩得很开心。' } ] },
        { type: 'note', html: '<b>身体部位和衣物：</b>用定冠词，不用物主形容词。<span class="it">Mi lavo le mani.</span>（我洗手。）<span class="it">Mi metto il cappotto.</span>（我穿上大衣。）' }
      ]
    },
    {
      title: '相互动词：彼此之间', it: 'Verbi reciproci',
      blocks: [
        { type: 'p', html: '复数人称的 <span class="it">ci, vi, si</span> 还可以表示“互相、彼此”。常见动词：<span class="it">vedersi</span>（见面）、<span class="it">sentirsi</span>（联系/通话）、<span class="it">scambiarsi</span>（交换）、<span class="it">abbracciarsi</span>（拥抱）、<span class="it">volersi bene</span>（相爱/彼此喜欢）。' },
        { type: 'examples', items: [ { it: 'Ci vediamo domani in centro.', zh: '我们明天在市中心见。' }, { it: 'Marco e Luca si sentono ogni giorno.', zh: '马尔科和卢卡每天联系。' }, { it: 'Vi conoscete da molti anni?', zh: '你们认识很多年了吗？' } ] },
        { type: 'note', html: '<b>时间表达：</b><span class="it">Ci vediamo</span> 也常用于告别，意为“回头见”。<span class="it">A domani!</span> / <span class="it">Ci sentiamo!</span>（明天见/再联系！）' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先背自反代词“mi, ti, si, ci, vi, si”，再把它贴到动词前。判断自反还是相互：主语是单数或一个人 → 自反；主语是复数且动作彼此发生 → 相互。' },
  exercises: [
    {
      id: '10-1', type: 'fill', title: '自反动词变位', instruction: '用括号中动词的正确形式填空（包含自反代词）。',
      items: [
        { q: 'Io ___ ___ alle sette. (svegliarsi)', a: [['mi'], ['sveglio']], hint: 'io + svegliarsi', explain: 'mi sveglio。' },
        { q: 'Tu ___ ___ in fretta? (vestirsi)', a: [['ti'], ['vesti']], hint: 'tu + vestirsi', explain: 'ti vesti。' },
        { q: 'Noi ___ ___ molto in montagna. (divertirsi)', a: [['ci'], ['divertiamo']], hint: 'noi + divertirsi', explain: 'ci divertiamo。' },
        { q: 'A che ora ___ ___ i tuoi genitori? (alzarsi)', a: [['si'], ['alzano']], hint: 'loro + alzarsi', explain: 'si alzano。' },
        { q: 'Voi ___ ___ spesso? (sentirsi)', a: [['vi'], ['sentite']], hint: 'voi + sentirsi（相互：保持联系）', explain: 'vi sentite：你们常联系吗？' }
      ]
    },
    {
      id: '10-2', type: 'choice', title: '自反还是相互？', instruction: '选择正确的形式。',
      items: [
        { q: 'Ogni mattina ___ le mani prima di colazione.', options: ['mi lavo', 'mi lavo le', 'lavo mi'], a: 0, explain: 'lavarsi le mani：mi lavo le mani。' },
        { q: 'Marco e Anna ___ domani alle sei.', options: ['si vedono', 'si vede', 'ci vedono'], a: 0, explain: '两人互相见面 → 相互动词 si vedono。' },
        { q: 'Come ___? — Mi chiamo Sara.', options: ['ti chiami', 'si chiami', 'mi chiamo'], a: 0, explain: '问对方名字：Come ti chiami?。' },
        { q: 'Signora, ___ accomodi pure.', options: ['si', 'ti', 'ci'], a: 0, explain: '尊称命令式自反：si accomodi。' },
        { q: 'Noi ___ sempre alle otto per cena.', options: ['ci troviamo', 'si troviamo', 'ci trova'], a: 0, explain: 'noi 的自反/相互代词是 ci：ci troviamo。' }
      ]
    },
    {
      id: '10-3', type: 'order', title: '组句练习', instruction: '点击单词，组成完整句子。',
      items: [
        { zh: '我早上七点起床。', a: 'La mattina mi sveglio alle sette.', tokens: ['mattina', 'mi', 'sveglio', 'alle', 'sette.', 'La'], explain: 'svegliarsi → mi sveglio。' },
        { zh: '我们明天在市中心见。', a: 'Ci vediamo domani in centro.', tokens: ['vediamo', 'domani', 'Ci', 'in', 'centro.'], explain: '相互动词 vedersi → Ci vediamo。' }
      ]
    }
  ],
  quiz: [
    { q: "Loro ___ ogni sera. (incontrarsi)", options: ["si incontrano", "si incontra", "ci incontriamo"], a: 0, explain: "loro + 相互/自反代词 si → si incontrano。" },
    { q: "Io ___ , poi faccio colazione.", options: ["mi alzo", "ti alzi", "si alza"], a: 0, explain: "io → mi alzo。" },
    { q: "Voi ___ spesso al telefono?", options: ["vi sentite", "si sentite", "ci sentite"], a: 0, explain: "voi → vi sentite。" },
    { q: "Prima di uscire, Marco ___ il cappotto. (mettere)", a: [["si mette"]], explain: "mettersi il cappotto → si mette。", type: 'fill' },
    { q: "A che ora ___ ___ i tuoi genitori? (alzarsi)", a: [["si"],["alzano"]], explain: "si alzano。", type: 'fill' },
    { q: "选出意大利语「Vi conoscete da molti anni?」的正确中文意思", options: ["星期天你几点起床？", "我们在山里玩得很开心。", "你们认识很多年了吗？", "马尔科和卢卡每天联系。"], a: 2, explain: "Vi conoscete da molti anni? = 你们认识很多年了吗？" },
    { q: "Ogni mattina ___ le mani prima di colazione.", options: ["mi lavo", "mi lavo le", "lavo mi"], a: 0, explain: "lavarsi le mani：mi lavo le mani。" },
    { q: "Ci ___ domani in centro.（我们明天在市中心见。）", a: [["vediamo"]], explain: "完整句子：Ci vediamo domani in centro.", type: 'fill' },
    { q: "Noi ___ sempre alle otto per cena.", options: ["ci troviamo", "si troviamo", "ci trova"], a: 0, explain: "noi 的自反/相互代词是 ci：ci troviamo。" },
    { q: "选出与中文「我们明天在市中心见。」对应的意大利语", options: ["Ci vediamo domani in centro.", "A che ora ti alzi la domenica?", "Marco si veste in fretta.", "Marco e Luca si sentono ogni giorno."], a: 0, explain: "Ci vediamo domani in centro. = 我们明天在市中心见。" },
    { q: "选出与中文「马尔科很快穿好衣服。」对应的意大利语", options: ["Mi chiamo Anna e mi sveglio presto.", "Marco si veste in fretta.", "Vi conoscete da molti anni?", "Ci vediamo domani in centro."], a: 1, explain: "Marco si veste in fretta. = 马尔科很快穿好衣服。" },
    { q: "选出与中文「你们认识很多年了吗？」对应的意大利语", options: ["Ci vediamo domani in centro.", "A che ora ti alzi la domenica?", "Vi conoscete da molti anni?", "Mi chiamo Anna e mi sveglio presto."], a: 2, explain: "Vi conoscete da molti anni? = 你们认识很多年了吗？" },
    { q: "Voi ___ ___ spesso? (sentirsi)", a: [["vi"],["sentite"]], explain: "vi sentite：你们常联系吗？", type: 'fill' },
    { q: "Io ___ ___ alle sette. (svegliarsi)", a: [["mi"],["sveglio"]], explain: "mi sveglio。", type: 'fill' },
    { q: "选出与中文「我们在山里玩得很开心。」对应的意大利语", options: ["Vi conoscete da molti anni?", "Mi chiamo Anna e mi sveglio presto.", "Ci divertiamo molto in montagna.", "A che ora ti alzi la domenica?"], a: 2, explain: "Ci divertiamo molto in montagna. = 我们在山里玩得很开心。" },
    { q: "选出与中文「马尔科和卢卡每天联系。」对应的意大利语", options: ["Ci divertiamo molto in montagna.", "Marco e Luca si sentono ogni giorno.", "A che ora ti alzi la domenica?", "Marco si veste in fretta."], a: 1, explain: "Marco e Luca si sentono ogni giorno. = 马尔科和卢卡每天联系。" },
    { q: "选出与中文「我叫安娜，起得很早。」对应的意大利语", options: ["Mi chiamo Anna e mi sveglio presto.", "Vi conoscete da molti anni?", "A che ora ti alzi la domenica?", "Marco e Luca si sentono ogni giorno."], a: 0, explain: "Mi chiamo Anna e mi sveglio presto. = 我叫安娜，起得很早。" },
    { q: "选出意大利语「Mi chiamo Anna e mi sveglio presto.」的正确中文意思", options: ["马尔科很快穿好衣服。", "马尔科和卢卡每天联系。", "我们明天在市中心见。", "我叫安娜，起得很早。"], a: 3, explain: "Mi chiamo Anna e mi sveglio presto. = 我叫安娜，起得很早。" },
    { q: "Tu ___ ___ in fretta? (vestirsi)", a: [["ti"],["vesti"]], explain: "ti vesti。", type: 'fill' },
    { q: "选出意大利语「Ci vediamo domani in centro.」的正确中文意思", options: ["我们在山里玩得很开心。", "我们明天在市中心见。", "马尔科和卢卡每天联系。", "我叫安娜，起得很早。"], a: 1, explain: "Ci vediamo domani in centro. = 我们明天在市中心见。" }
  ]
},
{
  id: 11, level: 'A2', titleIt: 'Forma impersonale', titleZh: '无人称 si 结构', tagline: '“人们/大家/一般来说”：不点明谁，也能把话说清楚。',
  minutes: 18,
  objectives: ['理解 si + 第三人称单数的无人称结构', '区分 si impersonale 与 si passivante', '掌握自反动词的无人称形式 ci si + 第三人称单数'],
  ruleSections: [
    {
      title: 'si + 第三人称单数', it: 'La forma impersonale',
      blocks: [
        { type: 'p', html: '当主语是泛指的“人们、大家、一般人”时，意大利语常用 <span class="it">si</span> + 动词<b>第三人称单数</b>。它常见于招牌、规则、谚语和日常建议中。' },
        { type: 'examples', items: [ { it: 'In Italia si mangia bene.', zh: '在意大利吃得很好。' }, { it: 'Qui si parla inglese.', zh: '这里说英语。' }, { it: 'Come si dice “grazie” in cinese?', zh: '“grazie”用中文怎么说？' }, { it: 'Non si fuma in classe.', zh: '教室里不准吸烟。' } ] },
        { type: 'table', head: ['结构', '例', '说明'], rows: [['si + 3ª sing.', 'Si lavora molto qui.', '无明确主语，动词永远单数'], ['si + 情态动词 + 不定式', 'Si deve pagare alla cassa.', '“必须/应该……”，用单数'], ['si + 自反动词', 'Ci si sveglia presto.', '自反 si 前再加 ci'], ['si + 及物动词 + 宾语', 'Si mangia la pasta.', '“人们吃意面”，宾语保留']] },
        { type: 'note', html: '<b>ci si + 自反动词：</b>当自反动词用于无人称时，原本的 <span class="it">si</span> 前要加 <span class="it">ci</span>。<span class="it">ci si alza</span>（人们起床）、<span class="it">ci si diverte</span>（大家玩得开心）、<span class="it">ci si sente</span>（人们感觉）。不能说 <span class="it">si si alza</span>。' }
      ]
    },
    {
      title: 'si 的“被动”用法预览', it: 'Si passivante',
      blocks: [
        { type: 'p', html: '当 <span class="it">si</span> 与及物动词连用、且动作落在事物上时，可构成<b>被动意义</b>：动词与所谈论的事物保持一致。单数用第三人称单数，复数用第三人称复数。' },
        { type: 'table', head: ['句子', '含义', '动词形式'], rows: [['Qui si vende il pane.', '这里卖面包。', '单数宾语 → vende'], ['Qui si vendono i biglietti.', '这里卖票。', '复数宾语 → vendono'], ['In Italia si parlano molte lingue.', '意大利说多种语言。', '复数主语 → parlano']] },
        { type: 'examples', items: [ { it: 'In questo negozio si vendono scarpe italiane.', zh: '这家店卖意大利鞋。' }, { it: 'All’esame si devono portare i documenti.', zh: '考试时必须携带证件。' }, { it: 'A Natale si scambiano i regali.', zh: '圣诞节时人们互赠礼物。' } ] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '遇到“大家/人们/一般来说”先想 si + 第三人称单数；遇到自反动词就把两个 si 合成“ci si”：ci si alza, ci si diverte。看到名词是复数宾语时，再考虑动词变复数（si vendono libri）。' },
  exercises: [
    {
      id: '11-1', type: 'fill', title: '无人称句子', instruction: '用括号中动词的无人称形式（si + 第三人称）填空。',
      items: [
        { q: 'In Italia ___ molto bene. (mangiare)', a: [['si mangia']], hint: 'si + 第三人称单数', explain: 'si mangia：人们吃得很好。' },
        { q: 'Qui non ___ fumare. (potere)', a: [['si può', 'si puo']], hint: 'si + potere + 不定式', explain: 'Non si può fumare：这里禁止吸烟。' },
        { q: 'A che ora ___ in ufficio? (arrivare)', a: [['si arriva']], hint: 'si + arrivare', explain: 'Si arriva：大家几点到办公室？' },
        { q: 'La domenica ___ presto. (alzarsi)', a: [['ci si alza']], hint: '自反动词的无人称：ci si + 3ª sing.', explain: 'ci si alza：星期天大家起得早。' },
        { q: 'In quel negozio ___ scarpe di qualità. (vendere, 复数宾语)', a: [['si vendono']], hint: 'scaffale? 注意宾语 scarpe 是复数', explain: 'si vendono scarpe：卖质量好的鞋。' }
      ]
    },
    {
      id: '11-2', type: 'choice', title: '选对形式', instruction: '选择语法正确的句子。',
      items: [
        { q: 'Come ___ “grazie” in cinese?', options: ['si dice', 'si dicono', 'si dice la'], a: 0, explain: 'Come si dice…? 是固定问法。' },
        { q: 'In biblioteca non ___ parlare ad alta voce.', options: ['si può', 'si possono', 'ci si può'], a: 0, explain: 'si può + 不定式。' },
        { q: 'Durante le feste ___ molti regali.', options: ['si fanno', 'si fa', 'ci si fa'], a: 0, explain: 'regali 是复数宾语，si passivante 用 fanno。' },
        { q: 'In questo ristorante ___ cucina piatti tipici.', options: ['si', 'ci si', 'si sono'], a: 0, explain: 'si cucina：人们做特色菜。' },
        { q: 'A scuola ___ ci si alza quando entra il professore. 下列哪项正确？', options: ['ci si alza', 'si alza', 'si si alza'], a: 0, explain: '自反动词无人称：ci si alza。' }
      ]
    },
    {
      id: '11-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '这里说英语。', a: 'Qui si parla inglese.', tokens: ['si', 'Qui', 'parla', 'inglese.'], explain: 'si + parlare 第三人称单数。' },
        { zh: '星期天大家起得早。', a: 'La domenica ci si alza presto.', tokens: ['domenica', 'ci', 'si', 'alza', 'presto.', 'La'], explain: '自反动词无人称：ci si alza。' }
      ]
    }
  ],
  quiz: [
    { q: "In Italia ___ molto vino.", options: ["si beve", "si bevono", "ci si beve"], a: 0, explain: "si beve：人们喝很多酒。" },
    { q: "Qui ___ i biglietti.", options: ["si vendono", "si vende", "si vende i"], a: 0, explain: "biglietti 复数 → si vendono。" },
    { q: "A teatro ___ stare in silenzio.", options: ["si deve", "si devono", "ci si deve"], a: 0, explain: "si deve + 不定式。" },
    { q: "In palestra ___ ci si diverte. 空格处应填：", options: ["ci si diverte", "si diverte", "si si diverte"], a: 0, explain: "自反动词无人称用 ci si + 第三人称单数。" },
    { q: "A scuola ___ ci si alza quando entra il professore. 下列哪项正确？", options: ["ci si alza", "si alza", "si si alza"], a: 0, explain: "自反动词无人称：ci si alza。" },
    { q: "A che ora ___ in ufficio? (arrivare)", a: [["si arriva"]], explain: "Si arriva：大家几点到办公室？", type: 'fill' },
    { q: "选出意大利语「In questo negozio si vendono scarpe italiane.」的正确中文意思", options: ["圣诞节时人们互赠礼物。", "这家店卖意大利鞋。", "这里说英语。", "在意大利吃得很好。"], a: 1, explain: "In questo negozio si vendono scarpe italiane. = 这家店卖意大利鞋。" },
    { q: "La ___ ci si alza presto.（星期天大家起得早。）", a: [["domenica"]], explain: "完整句子：La domenica ci si alza presto.", type: 'fill' },
    { q: "La domenica ___ presto. (alzarsi)", a: [["ci si alza"]], explain: "ci si alza：星期天大家起得早。", type: 'fill' },
    { q: "选出与中文「这里说英语。」对应的意大利语", options: ["In questo negozio si vendono scarpe italiane.", "Come si dice “grazie” in cinese?", "Qui si parla inglese.", "All’esame si devono portare i documenti."], a: 2, explain: "Qui si parla inglese. = 这里说英语。" },
    { q: "选出与中文「考试时必须携带证件。」对应的意大利语", options: ["All’esame si devono portare i documenti.", "In questo negozio si vendono scarpe italiane.", "Qui si parla inglese.", "In Italia si mangia bene."], a: 0, explain: "All’esame si devono portare i documenti. = 考试时必须携带证件。" },
    { q: "选出意大利语「All’esame si devono portare i documenti.」的正确中文意思", options: ["考试时必须携带证件。", "圣诞节时人们互赠礼物。", "教室里不准吸烟。", "这家店卖意大利鞋。"], a: 0, explain: "All’esame si devono portare i documenti. = 考试时必须携带证件。" },
    { q: "选出意大利语「Non si fuma in classe.」的正确中文意思", options: ["“grazie”用中文怎么说？", "这家店卖意大利鞋。", "这里说英语。", "教室里不准吸烟。"], a: 3, explain: "Non si fuma in classe. = 教室里不准吸烟。" },
    { q: "选出意大利语「In Italia si mangia bene.」的正确中文意思", options: ["在意大利吃得很好。", "“grazie”用中文怎么说？", "圣诞节时人们互赠礼物。", "这家店卖意大利鞋。"], a: 0, explain: "In Italia si mangia bene. = 在意大利吃得很好。" },
    { q: "选出意大利语「A Natale si scambiano i regali.」的正确中文意思", options: ["“grazie”用中文怎么说？", "圣诞节时人们互赠礼物。", "考试时必须携带证件。", "教室里不准吸烟。"], a: 1, explain: "A Natale si scambiano i regali. = 圣诞节时人们互赠礼物。" },
    { q: "In biblioteca non ___ parlare ad alta voce.", options: ["si può", "si possono", "ci si può"], a: 0, explain: "si può + 不定式。" },
    { q: "In Italia ___ molto bene. (mangiare)", a: [["si mangia"]], explain: "si mangia：人们吃得很好。", type: 'fill' },
    { q: "选出与中文「在意大利吃得很好。」对应的意大利语", options: ["In questo negozio si vendono scarpe italiane.", "Come si dice “grazie” in cinese?", "All’esame si devono portare i documenti.", "In Italia si mangia bene."], a: 3, explain: "In Italia si mangia bene. = 在意大利吃得很好。" },
    { q: "Durante le feste ___ molti regali.", options: ["si fanno", "si fa", "ci si fa"], a: 0, explain: "regali 是复数宾语，si passivante 用 fanno。" },
    { q: "Qui non ___ fumare. (potere)", a: [["si può","si puo"]], explain: "Non si può fumare：这里禁止吸烟。", type: 'fill' }
  ]
},
{
  id: 12, level: 'A2', titleIt: 'Passato prossimo', titleZh: '近过去时', tagline: '已经发生的动作： avere 还是 essere？分词跟谁一致？',
  minutes: 26,
  objectives: ['掌握近过去时的构成与规则分词', '记住常用不规则过去分词', '正确选择 avere / essere 并处理分词一致'],
  ruleSections: [
    {
      title: '构成：助动词 + 过去分词', it: 'La formazione del passato prossimo',
      blocks: [
        { type: 'p', html: '近过去时由 <b>avere 或 essere 的现在时 + 过去分词</b>构成。规则分词：<span class="it">-are → -ato</span>（parlato），<span class="it">-ere → -uto</span>（venduto），<span class="it">-ire → -ito</span>（dormito）。' },
        { type: 'table', head: ['人称', 'parlare (avere)', 'andare (essere)', 'prendere (avere)'], rows: [['io', 'ho parlato', 'sono andato/a', 'ho preso'], ['tu', 'hai parlato', 'sei andato/a', 'hai preso'], ['lui/lei', 'ha parlato', 'è andato/a', 'ha preso'], ['noi', 'abbiamo parlato', 'siamo andati/e', 'abbiamo preso'], ['voi', 'avete parlato', 'siete andati/e', 'avete preso'], ['loro', 'hanno parlato', 'sono andati/e', 'hanno preso']] },
        { type: 'examples', items: [ { it: 'Ieri ho mangiato una pizza buonissima.', zh: '昨天我吃了一张特别好吃的披萨。' }, { it: 'Siamo andati al cinema con gli amici.', zh: '我们和朋友去了电影院。' }, { it: 'Marco è arrivato tardi.', zh: '马尔科来晚了。' } ] }
      ]
    },
    {
      title: 'avere 还是 essere？', it: 'Avere o essere?',
      blocks: [
        { type: 'ul', items: ['<b>avere</b>：大多数及物动词（有直接宾语）：<span class="it">ho letto il libro, abbiamo comprato il pane</span>。', '<b>essere</b>：表示移动、来去、变化、生死、状态的<b>不及物动词</b>：<span class="it">andare, venire, arrivare, partire, entrare, uscire, tornare, nascere, morire, diventare, essere, stare, rimanere, restare</span>。', '<b>essere 的分词要跟主语一致</b>：<span class="it">Marco è andato</span>；<span class="it">Anna è andata</span>；<span class="it">i ragazzi sono andati</span>；<span class="it">le ragazze sono andate</span>。', '<b>avere 的分词通常不变</b>：<span class="it">Ho mangiato la pizza.</span> / <span class="it">Abbiamo visto i film.</span>（直接宾语代词前置时才会变，见第 13 单元）。', '部分动词既可用 avere 也可用 essere，意义略有不同，如 <span class="it">ho finito</span> 与 <span class="it">sono finito</span>（口语中后者少用）；先掌握高频规则即可。'] },
        { type: 'examples', items: [ { it: 'Abbiamo comprato il pane.', zh: '我们买了面包。' }, { it: 'Siamo rimasti a casa tutto il giorno.', zh: '我们一整天都待在家里。' }, { it: 'Le ragazze sono uscite insieme.', zh: '女孩们一起出去了。' } ] }
      ]
    },
    {
      title: '常用不规则过去分词', it: 'Participi passati irregolari',
      blocks: [
        { type: 'table', head: ['不定式', '分词', '不定式', '分词'], rows: [['fare', 'fatto', 'dire', 'detto'], ['vedere', 'visto', 'prendere', 'preso'], ['leggere', 'letto', 'scrivere', 'scritto'], ['aprire', 'aperto', 'chiudere', 'chiuso'], ['mettere', 'messo', 'chiedere', 'chiesto'], ['rispondere', 'risposto', 'venire', 'venuto'], ['essere', 'stato', 'nascere', 'nato'], ['morire', 'morto', 'rimanere', 'rimasto'], ['dare', 'dato', 'bere', 'bevuto']] },
        { type: 'examples', items: [ { it: 'Ho fatto la spesa e ho scritto un messaggio a Marta.', zh: '我买了菜，并给玛塔写了条消息。' }, { it: 'Abbiamo visto un film bellissimo.', zh: '我们看了一部非常棒的电影。' }, { it: 'Sono nato a Napoli, ma vivo a Milano.', zh: '我出生在那不勒斯，但住在米兰。' } ] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先判断动词带不带直接宾语：带 → avere；表示“来去生死留变”的不及物动词 → essere。用 essere 时，在分词词尾上“照镜子”：主语是 a → -ata，是 e → -ate，是 i → -ati。' },
  exercises: [
    {
      id: '12-1', type: 'fill', title: '过去分词填空', instruction: '用括号中动词的过去分词填空。',
      items: [
        { q: 'Ieri ho ___ una pizza buonissima. (mangiare)', a: [['mangiato']], hint: '-are → -ato', explain: 'mangiare → mangiato。' },
        { q: 'Abbiamo ___ un film bellissimo. (vedere)', a: [['visto']], hint: '不规则分词', explain: 'vedere → visto。' },
        { q: 'Marco ha ___ la porta. (aprire)', a: [['aperto']], hint: '不规则分词', explain: 'aprire → aperto。' },
        { q: 'Ho ___ tre libri in un mese. (leggere)', a: [['letto']], hint: '不规则分词', explain: 'leggere → letto。' },
        { q: 'Abbiamo ___ una lettera alla zia. (scrivere)', a: [['scritto']], hint: '不规则分词', explain: 'scrivere → scritto。' },
        { q: 'Loro hanno ___ la verità. (dire)', a: [['detto']], hint: '不规则分词', explain: 'dire → detto。' }
      ]
    },
    {
      id: '12-2', type: 'choice', title: '助动词与一致', instruction: '选择正确的近过去时形式。',
      items: [
        { q: 'Ieri Anna ___ al cinema con noi.', options: ['è andata', 'ha andato', 'è andato'], a: 0, explain: 'andare 用 essere；Anna 是阴性单数 → è andata。' },
        { q: 'Noi ___ il pane al mercato.', options: ['abbiamo comprato', 'siamo comprati', 'abbiamo comprati'], a: 0, explain: 'comprare 是及物动词，用 avere，分词不变。' },
        { q: 'I ragazzi ___ a casa tardi.', options: ['sono tornati', 'hanno tornato', 'sono tornato'], a: 0, explain: 'tornare 用 essere；ragazzi 是阳性复数 → sono tornati。' },
        { q: 'Le ragazze ___ insieme.', options: ['sono uscite', 'hanno uscito', 'sono usciti'], a: 0, explain: 'uscire 用 essere；ragazze 阴性复数 → sono uscite。' },
        { q: 'Tu ___ a Firenze l’anno scorso?', options: ['sei andato/a', 'hai andato', 'sei andato'], a: 0, explain: 'andare 用 essere，分词随主语性别变化：sei andato（男）/ sei andata（女）。' }
      ]
    },
    {
      id: '12-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '我们和朋友去了电影院。', a: 'Siamo andati al cinema con gli amici.', tokens: ['andati', 'Siamo', 'al', 'cinema', 'con', 'gli', 'amici.'], explain: 'andare 用 essere，主语 noi 为阳性复数 → andati。' },
        { zh: '我在一个月内读了三本书。', a: 'Ho letto tre libri in un mese.', tokens: ['letto', 'Ho', 'tre', 'libri', 'in', 'un', 'mese.'], explain: 'leggere → letto；avere 分词不变。' }
      ]
    }
  ],
  quiz: [
    { q: "Ieri sera ___ una telefonata lunga. (fare)", a: [["ho fatto"]], explain: "fare → fatto；avere 第一人称 ho。", type: 'fill' },
    { q: "Marta ___ a Roma due giorni fa.", options: ["è arrivata", "ha arrivato", "è arrivato"], a: 0, explain: "arrivare 用 essere；Marta 阴性单数 → è arrivata。" },
    { q: "Avete ___ il biglietto? (prendere)", options: ["preso", "prenduto", "prendato"], a: 0, explain: "prendere → preso。" },
    { q: "I bambini non ___ ancora. (arrivare)", a: [["sono arrivati"]], explain: "arrivare 用 essere；bambini 阳性复数 → sono arrivati。", type: 'fill' },
    { q: "选出意大利语「Abbiamo comprato il pane.」的正确中文意思", options: ["我们买了面包。", "我们一整天都待在家里。", "我买了菜，并给玛塔写了条消息。", "我出生在那不勒斯，但住在米兰。"], a: 0, explain: "Abbiamo comprato il pane. = 我们买了面包。" },
    { q: "选出意大利语「Ieri ho mangiato una pizza buonissima.」的正确中文意思", options: ["我出生在那不勒斯，但住在米兰。", "昨天我吃了一张特别好吃的披萨。", "女孩们一起出去了。", "我们一整天都待在家里。"], a: 1, explain: "Ieri ho mangiato una pizza buonissima. = 昨天我吃了一张特别好吃的披萨。" },
    { q: "选出与中文「我出生在那不勒斯，但住在米兰。」对应的意大利语", options: ["Sono nato a Napoli, ma vivo a Milano.", "Ho fatto la spesa e ho scritto un messaggio a Marta.", "Siamo andati al cinema con gli amici.", "Marco è arrivato tardi."], a: 0, explain: "Sono nato a Napoli, ma vivo a Milano. = 我出生在那不勒斯，但住在米兰。" },
    { q: "选出意大利语「Siamo rimasti a casa tutto il giorno.」的正确中文意思", options: ["我们一整天都待在家里。", "我们买了面包。", "我买了菜，并给玛塔写了条消息。", "女孩们一起出去了。"], a: 0, explain: "Siamo rimasti a casa tutto il giorno. = 我们一整天都待在家里。" },
    { q: "选出意大利语「Ho fatto la spesa e ho scritto un messaggio a Marta.」的正确中文意思", options: ["我出生在那不勒斯，但住在米兰。", "我们买了面包。", "我们和朋友去了电影院。", "我买了菜，并给玛塔写了条消息。"], a: 3, explain: "Ho fatto la spesa e ho scritto un messaggio a Marta. = 我买了菜，并给玛塔写了条消息。" },
    { q: "Abbiamo ___ una lettera alla zia. (scrivere)", a: [["scritto"]], explain: "scrivere → scritto。", type: 'fill' },
    { q: "选出意大利语「Le ragazze sono uscite insieme.」的正确中文意思", options: ["我们买了面包。", "女孩们一起出去了。", "我买了菜，并给玛塔写了条消息。", "我们和朋友去了电影院。"], a: 1, explain: "Le ragazze sono uscite insieme. = 女孩们一起出去了。" },
    { q: "选出与中文「我们和朋友去了电影院。」对应的意大利语", options: ["Sono nato a Napoli, ma vivo a Milano.", "Le ragazze sono uscite insieme.", "Siamo andati al cinema con gli amici.", "Abbiamo comprato il pane."], a: 2, explain: "Siamo andati al cinema con gli amici. = 我们和朋友去了电影院。" },
    { q: "Tu ___ a Firenze l’anno scorso?", options: ["sei andato/a", "hai andato", "sei andato"], a: 0, explain: "andare 用 essere，分词随主语性别变化：sei andato（男）/ sei andata（女）。" },
    { q: "Le ragazze ___ insieme.", options: ["sono uscite", "hanno uscito", "sono usciti"], a: 0, explain: "uscire 用 essere；ragazze 阴性复数 → sono uscite。" },
    { q: "选出意大利语「Sono nato a Napoli, ma vivo a Milano.」的正确中文意思", options: ["我出生在那不勒斯，但住在米兰。", "我们和朋友去了电影院。", "昨天我吃了一张特别好吃的披萨。", "我们买了面包。"], a: 0, explain: "Sono nato a Napoli, ma vivo a Milano. = 我出生在那不勒斯，但住在米兰。" },
    { q: "Abbiamo ___ un film bellissimo. (vedere)", a: [["visto"]], explain: "vedere → visto。", type: 'fill' },
    { q: "I ragazzi ___ a casa tardi.", options: ["sono tornati", "hanno tornato", "sono tornato"], a: 0, explain: "tornare 用 essere；ragazzi 是阳性复数 → sono tornati。" },
    { q: "Ieri ho ___ una pizza buonissima. (mangiare)", a: [["mangiato"]], explain: "mangiare → mangiato。", type: 'fill' },
    { q: "Loro hanno ___ la verità. (dire)", a: [["detto"]], explain: "dire → detto。", type: 'fill' },
    { q: "选出意大利语「Siamo andati al cinema con gli amici.」的正确中文意思", options: ["马尔科来晚了。", "我买了菜，并给玛塔写了条消息。", "我们和朋友去了电影院。", "女孩们一起出去了。"], a: 2, explain: "Siamo andati al cinema con gli amici. = 我们和朋友去了电影院。" }
  ]
},
{
  id: 13, level: 'A2', titleIt: 'Pronomi diretti', titleZh: '直接宾语代词', tagline: 'lo, la, li, le……把重复的宾语收进一个小词里。',
  minutes: 22,
  objectives: ['掌握 mi, ti, lo, la, ci, vi, li, le 的形式', '把直接宾语代词放在正确的位置', '掌握近过去时中直接宾语代词与分词的配合'],
  ruleSections: [
    {
      title: '直接宾语代词的形式与位置', it: 'I pronomi diretti',
      blocks: [
        { type: 'p', html: '直接宾语代词替代动词的直接宾语（回答 <span class="it">chi?</span> 或 <span class="it">che cosa?</span>）。它放在<b>变位动词前</b>；遇到不定式可放在不定式后并连写。' },
        { type: 'table', head: ['人称', '代词', '例'], rows: [['io', 'mi', 'Mi aiuti?（你帮我吗？）'], ['tu', 'ti', 'Ti chiama Luca.（卢卡叫你。）'], ['lui / 阳性物', 'lo', 'Lo compro.（我买它。）'], ['lei / 阴性物', 'la', 'La vedo.（我看见她。）'], ['noi', 'ci', 'Ci invita a cena.（他请我们吃晚饭。）'], ['voi', 'vi', 'Vi aspetto.（我等你们。）'], ['loro (m)', 'li', 'Li conosco.（我认识他们。）'], ['loro (f)', 'le', 'Le saluto.（我向她们问好。）']] },
        { type: 'examples', items: [ { it: 'Il libro? Lo leggo stasera.', zh: '那本书？我今晚读。' }, { it: 'La pizza? La mangio volentieri.', zh: '披萨？我很乐意吃。' }, { it: 'I tuoi amici? Li invito alla festa.', zh: '你的朋友们？我邀请他们来派对。' }, { it: 'Vuoi vedere il film? Sì, voglio vederlo.', zh: '你想看那部电影吗？想，我想看。' } ] },
        { type: 'note', html: '<b>省音：</b><span class="it">lo / la</span> 在元音开头的助动词前常省音为 <span class="it">l’</span>：<span class="it">L’ho comprato.</span>（我买了它。）<span class="it">L’ho vista.</span>（我见过她。）<span class="it">mi, ti, ci, vi, si</span> 在元音前也可省音：<span class="it">M’ha chiamato</span>（较少见，口语常用 <span class="it">Mi ha chiamato</span>）。' }
      ]
    },
    {
      title: '近过去时中的配合', it: 'Pronomi diretti con il participio passato',
      blocks: [
        { type: 'p', html: '当直接宾语代词 <span class="it">lo, la, li, le</span>（以及 <span class="it">mi, ti, ci, vi</span> 作直接宾语时）放在近过去时前面，过去分词要与它<b>性数一致</b>：</p>' },
        { type: 'table', head: ['单数', '配合', '复数', '配合'], rows: [['lo (m)', '— L’ho comprato.', 'li (m)', '— Li ho comprati.'], ['la (f)', '— L’ho comprata.', 'le (f)', '— Le ho comprate.']] },
        { type: 'examples', items: [ { it: 'Hai visto il film? Sì, l’ho visto.', zh: '你看那部电影了吗？看了。' }, { it: 'Hai comprato la pizza? Sì, l’ho comprata.', zh: '你买披萨了吗？买了。' }, { it: 'Le hai invitate? Sì, le ho invitate.', zh: '你邀请她们了吗？邀请了。' } ] },
        { type: 'note', html: '如果宾语是 <span class="it">ne</span>（部分代词，见第 20 单元），分词也可能变成 <span class="it">-i / -e</span>，但先掌握 <span class="it">lo/la/li/le</span> 的配合即可。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '把变位动词看成磁铁：<b>代词永远吸在它前面</b>（Lo compro / Non lo so）。用近过去时，先看 <span class="it">lo/la/li/le</span> 的性数，再决定分词词尾是 -o / -a / -i / -e。' },
  exercises: [
    {
      id: '13-1', type: 'fill', title: '用代词回答', instruction: '用括号中的直接宾语代词填空。',
      items: [
        { q: 'Il libro? ___ leggo stasera. (lo)', a: [['lo']], hint: '阳性单数', explain: 'libro 阳性单数 → lo leggo。' },
        { q: 'La pizza? ___ mangio volentieri. (la)', a: [['la']], hint: '阴性单数', explain: 'pizza 阴性单数 → la mangio。' },
        { q: 'I tuoi amici? ___ invito alla festa. (li)', a: [['li']], hint: '阳性复数', explain: 'amici 阳性复数 → li invito。' },
        { q: 'Le tue sorelle? ___ chiamo stasera. (le)', a: [['le']], hint: '阴性复数', explain: 'sorelle 阴性复数 → le chiamo。' },
        { q: 'Il film? L’___ già visto. (vedere, 阳性单数)', a: [['ho']], hint: '结构是 L’___ visto', explain: 'L’ho già visto：lo 省音为 l’，助动词用 ho。' },
        { q: 'Hai comprato la pizza? Sì, l’___ comprata. (avere)', a: [['ho']], hint: 'la pizza 阴性单数 → 分词 comprata', explain: 'L’ho comprata：分词与 la 一致。' }
      ]
    },
    {
      id: '13-2', type: 'choice', title: '选对代词与配合', instruction: '选择正确的形式。',
      items: [
        { q: 'Il caffè? ___ prendo senza zucchero.', options: ['Lo', 'La', 'Li'], a: 0, explain: 'caffè 阳性单数 → Lo prendo。' },
        { q: 'Hai visto Anna? Sì, ___ vista ieri.', options: ['l’ho', 'la ho', 'l’hai'], a: 0, explain: 'Anna 阴性单数 → l’ho vista。' },
        { q: 'I documenti? ___ porto io.', options: ['Li', 'Le', 'Lo'], a: 0, explain: 'documenti 阳性复数 → Li porto。' },
        { q: 'Le chiavi? Non ___ trovo.', options: ['le', 'li', 'la'], a: 0, explain: 'chiavi 阴性复数 → le trovo。' },
        { q: 'Vuoi vedere questo film? Sì, voglio ___.', options: ['vederlo', 'lo vedere', 'vederla'], a: 0, explain: '不定式 + 代词连写：vederlo。' }
      ]
    },
    {
      id: '13-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '那本书？我今晚读。', a: 'Il libro? Lo leggo stasera.', tokens: ['libro?', 'Lo', 'leggo', 'stasera.', 'Il'], explain: 'libro 阳性单数 → Lo leggo。' },
        { zh: '你买披萨了吗？买了。', a: 'Hai comprato la pizza? Sì, l’ho comprata.', tokens: ['comprato', 'la', 'pizza?', 'Sì,', 'l’ho', 'comprata.', 'Hai'], explain: 'la pizza 前置为 l’，分词 comprata 与阴性单数一致。' }
      ]
    }
  ],
  quiz: [
    { q: "Le riviste? ___ leggo in treno.", options: ["Le", "Li", "La"], a: 0, explain: "riviste 阴性复数 → Le leggo。" },
    { q: "Il regalo? ___ comprato ieri.", options: ["L’ho", "Lo ho", "L’hai"], a: 0, explain: "regalo 阳性单数 → L’ho comprato。" },
    { q: "Hai invitato i ragazzi? Sì, ___ invitati.", options: ["li ho", "le ho", "l’ho"], a: 0, explain: "ragazzi 阳性复数 → li ho invitati。" },
    { q: "Le foto? ___ guardo volentieri. (guardare, 用代词)", a: [["le guardo"]], explain: "foto 阴性复数 → le guardo。", type: 'fill' },
    { q: "选出与中文「你看那部电影了吗？看了。」对应的意大利语", options: ["I tuoi amici? Li invito alla festa.", "Le hai invitate? Sì, le ho invitate.", "Hai visto il film? Sì, l’ho visto.", "Il libro? Lo leggo stasera."], a: 2, explain: "Hai visto il film? Sì, l’ho visto. = 你看那部电影了吗？看了。" },
    { q: "选出与中文「你买披萨了吗？买了。」对应的意大利语", options: ["La pizza? La mangio volentieri.", "Hai comprato la pizza? Sì, l’ho comprata.", "Il libro? Lo leggo stasera.", "I tuoi amici? Li invito alla festa."], a: 1, explain: "Hai comprato la pizza? Sì, l’ho comprata. = 你买披萨了吗？买了。" },
    { q: "Hai visto Anna? Sì, ___ vista ieri.", options: ["l’ho", "la ho", "l’hai"], a: 0, explain: "Anna 阴性单数 → l’ho vista。" },
    { q: "选出与中文「你想看那部电影吗？想，我想看。」对应的意大利语", options: ["Hai visto il film? Sì, l’ho visto.", "Le hai invitate? Sì, le ho invitate.", "Vuoi vedere il film? Sì, voglio vederlo.", "Hai comprato la pizza? Sì, l’ho comprata."], a: 2, explain: "Vuoi vedere il film? Sì, voglio vederlo. = 你想看那部电影吗？想，我想看。" },
    { q: "Il libro? ___ leggo stasera. (lo)", a: [["lo"]], explain: "libro 阳性单数 → lo leggo。", type: 'fill' },
    { q: "选出与中文「你邀请她们了吗？邀请了。」对应的意大利语", options: ["Vuoi vedere il film? Sì, voglio vederlo.", "Hai comprato la pizza? Sì, l’ho comprata.", "Le hai invitate? Sì, le ho invitate.", "Hai visto il film? Sì, l’ho visto."], a: 2, explain: "Le hai invitate? Sì, le ho invitate. = 你邀请她们了吗？邀请了。" },
    { q: "Hai ___ la pizza? Sì, l’ho comprata.（你买披萨了吗？买了。）", a: [["comprato"]], explain: "完整句子：Hai comprato la pizza? Sì, l’ho comprata.", type: 'fill' },
    { q: "Il ___? Lo leggo stasera.（那本书？我今晚读。）", a: [["libro"]], explain: "完整句子：Il libro? Lo leggo stasera.", type: 'fill' },
    { q: "选出意大利语「Le hai invitate? Sì, le ho invitate.」的正确中文意思", options: ["你看那部电影了吗？看了。", "你邀请她们了吗？邀请了。", "你想看那部电影吗？想，我想看。", "那本书？我今晚读。"], a: 1, explain: "Le hai invitate? Sì, le ho invitate. = 你邀请她们了吗？邀请了。" },
    { q: "选出意大利语「La pizza? La mangio volentieri.」的正确中文意思", options: ["那本书？我今晚读。", "披萨？我很乐意吃。", "你想看那部电影吗？想，我想看。", "你看那部电影了吗？看了。"], a: 1, explain: "La pizza? La mangio volentieri. = 披萨？我很乐意吃。" },
    { q: "I documenti? ___ porto io.", options: ["Li", "Le", "Lo"], a: 0, explain: "documenti 阳性复数 → Li porto。" },
    { q: "选出与中文「披萨？我很乐意吃。」对应的意大利语", options: ["La pizza? La mangio volentieri.", "Vuoi vedere il film? Sì, voglio vederlo.", "I tuoi amici? Li invito alla festa.", "Hai visto il film? Sì, l’ho visto."], a: 0, explain: "La pizza? La mangio volentieri. = 披萨？我很乐意吃。" },
    { q: "选出意大利语「Hai visto il film? Sì, l’ho visto.」的正确中文意思", options: ["你看那部电影了吗？看了。", "你买披萨了吗？买了。", "你想看那部电影吗？想，我想看。", "那本书？我今晚读。"], a: 0, explain: "Hai visto il film? Sì, l’ho visto. = 你看那部电影了吗？看了。" },
    { q: "La pizza? ___ mangio volentieri. (la)", a: [["la"]], explain: "pizza 阴性单数 → la mangio。", type: 'fill' },
    { q: "选出意大利语「I tuoi amici? Li invito alla festa.」的正确中文意思", options: ["那本书？我今晚读。", "你想看那部电影吗？想，我想看。", "你的朋友们？我邀请他们来派对。", "你买披萨了吗？买了。"], a: 2, explain: "I tuoi amici? Li invito alla festa. = 你的朋友们？我邀请他们来派对。" },
    { q: "选出意大利语「Vuoi vedere il film? Sì, voglio vederlo.」的正确中文意思", options: ["那本书？我今晚读。", "披萨？我很乐意吃。", "你想看那部电影吗？想，我想看。", "你买披萨了吗？买了。"], a: 2, explain: "Vuoi vedere il film? Sì, voglio vederlo. = 你想看那部电影吗？想，我想看。" }
  ]
},
{
  id: 14, level: 'A2', titleIt: 'Preposizioni', titleZh: '介词与介词短语', tagline: 'a, in, da, di, su……小小介词，决定地点、时间和方向。',
  minutes: 26,
  objectives: ['掌握地点、时间与常用搭配介词', '熟记介词与冠词的缩合形式', '用部分冠词表达“一些”'],
  ruleSections: [
    {
      title: '地点与时间：a, in, da, per, tra/fra', it: 'Preposizioni di luogo e di tempo',
      blocks: [
        { type: 'table', head: ['场景', '常用介词', '例'], rows: [['城市', 'a', 'a Roma, a Milano'], ['国家 / 大区', 'in', 'in Italia, in Toscana'], ['地点内部', 'in', 'in centro, in banca, in classe'], ['去某人的地方', 'da', 'da Marco, dal medico, da lui'], ['海边/山/乡下', 'al / in / in', 'al mare, in montagna, in campagna'], ['时间点（几点）', 'a', 'alle otto, a mezzogiorno'], ['月份 / 季节', 'in / a', 'in maggio, in estate, d’inverno'], ['从……起 / 持续', 'da', 'da lunedì, da due anni'], ['持续一段时间', 'per', 'per due ore, per una settimana'], ['在……之后', 'tra / fra', 'tra due giorni, fra un’ora']] },
        { type: 'examples', items: [ { it: 'Vado a Roma in treno e resto da Marco per tre giorni.', zh: '我坐火车去罗马，在马尔科家住三天。' }, { it: 'In estate andiamo al mare, in inverno in montagna.', zh: '夏天我们去海边，冬天去山里。' }, { it: 'Il corso comincia lunedì e finisce tra due mesi.', zh: '课程周一开始，两个月后结束。' } ] }
      ]
    },
    {
      title: '其他常用介词与搭配', it: 'Altre preposizioni',
      blocks: [
        { type: 'ul', items: ['<b>di</b>：所属、材料、主题、来源。<span class="it">Il libro di Marco</span>；<span class="it">un tavolo di legno</span>；<span class="it">un film di guerra</span>。', '<b>a</b>：间接宾语、地点、方式。<span class="it">Telefono a mia madre</span>；<span class="it">a piedi</span>。', '<b>da</b>：来源、施动者、目的、在某人家。<span class="it">Vengo da Torino</span>；<span class="it">un libro scritto da Eco</span>；<span class="it">da bere</span>。', '<b>in</b>：交通方式、语言、材料。<span class="it">in autobus</span>；<span class="it">in italiano</span>；<span class="it">in oro</span>。', '<b>con</b>：同伴、工具。<span class="it">con gli amici</span>；<span class="it">con la penna</span>。', '<b>su</b>：在……上、关于。<span class="it">sul tavolo</span>；<span class="it">un libro sulla storia italiana</span>。', '<b>per</b>：目的、对象、经过。<span class="it">per te</span>；<span class="it">passare per Roma</span>。'] },
        { type: 'examples', items: [ { it: 'Questo è un regalo per mia sorella.', zh: '这是给我姐姐的礼物。' }, { it: 'Vengo a scuola in autobus.', zh: '我坐公交车来学校。' }, { it: 'Parliamo di un film italiano.', zh: '我们在谈一部意大利电影。' } ] }
      ]
    },
    {
      title: '介词与冠词的缩合（preposizioni articolate）', it: 'Preposizioni articolate',
      blocks: [
        { type: 'table', head: ['', 'il', 'lo', 'l’', 'la', 'i', 'gli', 'le'], rows: [['di', 'del', 'dello', 'dell’', 'della', 'dei', 'degli', 'delle'], ['a', 'al', 'allo', 'all’', 'alla', 'ai', 'agli', 'alle'], ['da', 'dal', 'dallo', 'dall’', 'dalla', 'dai', 'dagli', 'dalle'], ['in', 'nel', 'nello', 'nell’', 'nella', 'nei', 'negli', 'nelle'], ['su', 'sul', 'sullo', 'sull’', 'sulla', 'sui', 'sugli', 'sulle']] },
        { type: 'p', html: '<b>部分冠词（di + 定冠词）</b>表示“一些、一点儿”，用于不可数名词或不确定的复数：<span class="it">del pane</span>（一些面包）、<span class="it">dell’acqua</span>（一些水）、<span class="it">dei libri</span>（一些书）、<span class="it">delle mele</span>（一些苹果）。否定句中通常改为 <span class="it">non … di …</span> 或直接用 <span class="it">niente / nessuno</span>。' },
        { type: 'examples', items: [ { it: 'Vorrei del pane e dell’acqua, per favore.', zh: '请给我一些面包和水。' }, { it: 'Ho comprato dei libri interessanti.', zh: '我买了一些有趣的书。' }, { it: 'Vado al mare con gli amici degli anni ’90. ', zh: '我和 90 年代的朋友们去海边。' } ] }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '先记大规则：城市用 a，国家/大区/室内用 in，去某人家/某店用 da，时间段用 per，多久之后用 tra/fra。缩合介词先背 di 和 a 两行，其余按“辅音开头用 del/al…，s+辅音用 dello/allo…，元音用 dell’/all’…”类推。' },
  exercises: [
    {
      id: '14-1', type: 'fill', title: '介词填空', instruction: '填入合适的简单介词（必要时与冠词缩合，如 al, nel, del）。',
      items: [
        { q: 'Vado ___ Roma in treno.', a: [['a']], hint: '城市前用哪个介词？', explain: '城市用 a：a Roma。' },
        { q: 'In estate andiamo ___ mare.', a: [['al']], hint: 'mare 是阳性单数', explain: 'al mare：去海边。' },
        { q: 'Domani vado ___ medico.', a: [['dal']], hint: '去某人的地方：da + 冠词', explain: 'dal medico：去看医生。' },
        { q: 'Il corso finisce ___ due settimane.', a: [['tra', 'fra']], hint: '“在……之后”', explain: 'tra/fra due settimane：两周后。' },
        { q: 'Questo regalo è ___ mia sorella.', a: [['per']], hint: '目的/对象', explain: 'per mia sorella：给我姐姐的。' },
        { q: 'Vorrei ___ pane, per favore.', a: [['del']], hint: '部分冠词', explain: 'del pane：一些面包。' }
      ]
    },
    {
      id: '14-2', type: 'choice', title: '缩合介词', instruction: '选择正确的缩合形式。',
      items: [
        { q: 'Il libro è ___ tavolo.', options: ['sul', 'su il', 'sullo'], a: 0, explain: 'su + il = sul。' },
        { q: 'Andiamo ___ amici stasera.', options: ['dagli', 'dai', 'degli'], a: 0, explain: 'da + gli = dagli（amici 以元音开头，用 gli）。' },
        { q: 'Parliamo ___ film che abbiamo visto.', options: ['del', 'di il', 'dello'], a: 0, explain: 'di + il = del。' },
        { q: 'Ho comprato ___ mele.', options: ['delle', 'dei', 'delle, '], a: 0, explain: '部分冠词：di + le = delle（mele 阴性复数）。' },
        { q: 'Vado ___ ufficio postale.', options: ['all’', 'al', 'alla'], a: 0, explain: 'a + l’ = all’（ufficio 元音开头）。' },
        { q: 'Questo è il libro ___ studente.', options: ['dello', 'del', 'dello, '], a: 0, explain: 'di + lo = dello（studente 以 st 开头）。' }
      ]
    },
    {
      id: '14-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '我坐公交车去学校。', a: 'Vengo a scuola in autobus.', tokens: ['a', 'scuola', 'Vengo', 'in', 'autobus.'], explain: 'in autobus 表示交通方式。' },
        { zh: '夏天我们去海边，冬天去山里。', a: 'In estate andiamo al mare, in inverno in montagna.', tokens: ['estate', 'andiamo', 'al', 'mare,', 'in', 'inverno', 'in', 'montagna.', 'In'], explain: 'in estate, al mare, in inverno, in montagna 都是固定搭配。' }
      ]
    }
  ],
  quiz: [
    { q: "Domani vado ___ Firenze.", options: ["a", "in", "da"], a: 0, explain: "城市用 a：a Firenze。" },
    { q: "Il concerto comincia ___ otto.", options: ["alle", "al", "in"], a: 0, explain: "几点用 a + 定冠词：alle otto。" },
    { q: "Ho visited ___ musei di Roma. 选择正确形式：", options: ["dei", "dei, ", "degli"], a: 0, explain: "di + i = dei（musei 阳性复数）。" },
    { q: "Studio italiano ___ tre anni.", a: [["da"]], explain: "da tre anni 表示持续三年。", type: 'fill' },
    { q: "选出意大利语「Il corso comincia lunedì e finisce tra due mesi.」的正确中文意思", options: ["这是给我姐姐的礼物。", "我买了一些有趣的书。", "课程周一开始，两个月后结束。", "夏天我们去海边，冬天去山里。"], a: 2, explain: "Il corso comincia lunedì e finisce tra due mesi. = 课程周一开始，两个月后结束。" },
    { q: "选出与中文「我坐火车去罗马，在马尔科家住三天。」对应的意大利语", options: ["Vado al mare con gli amici degli anni ’90.", "Ho comprato dei libri interessanti.", "Vado a Roma in treno e resto da Marco per tre giorni.", "Parliamo di un film italiano."], a: 2, explain: "Vado a Roma in treno e resto da Marco per tre giorni. = 我坐火车去罗马，在马尔科家住三天。" },
    { q: "Questo è il libro ___ studente.", options: ["dello", "del", "dello, "], a: 0, explain: "di + lo = dello（studente 以 st 开头）。" },
    { q: "选出意大利语「In estate andiamo al mare, in inverno in montagna.」的正确中文意思", options: ["请给我一些面包和水。", "夏天我们去海边，冬天去山里。", "我坐火车去罗马，在马尔科家住三天。", "我们在谈一部意大利电影。"], a: 1, explain: "In estate andiamo al mare, in inverno in montagna. = 夏天我们去海边，冬天去山里。" },
    { q: "选出与中文「夏天我们去海边，冬天去山里。」对应的意大利语", options: ["In estate andiamo al mare, in inverno in montagna.", "Vado al mare con gli amici degli anni ’90.", "Questo è un regalo per mia sorella.", "Vorrei del pane e dell’acqua, per favore."], a: 0, explain: "In estate andiamo al mare, in inverno in montagna. = 夏天我们去海边，冬天去山里。" },
    { q: "Andiamo ___ amici stasera.", options: ["dagli", "dai", "degli"], a: 0, explain: "da + gli = dagli（amici 以元音开头，用 gli）。" },
    { q: "Il libro è ___ tavolo.", options: ["sul", "su il", "sullo"], a: 0, explain: "su + il = sul。" },
    { q: "选出与中文「我买了一些有趣的书。」对应的意大利语", options: ["Parliamo di un film italiano.", "Vorrei del pane e dell’acqua, per favore.", "Ho comprato dei libri interessanti.", "Il corso comincia lunedì e finisce tra due mesi."], a: 2, explain: "Ho comprato dei libri interessanti. = 我买了一些有趣的书。" },
    { q: "选出与中文「我和 90 年代的朋友们去海边。」对应的意大利语", options: ["Vado al mare con gli amici degli anni ’90.", "Vorrei del pane e dell’acqua, per favore.", "Questo è un regalo per mia sorella.", "Vengo a scuola in autobus."], a: 0, explain: "Vado al mare con gli amici degli anni ’90. = 我和 90 年代的朋友们去海边。" },
    { q: "选出与中文「课程周一开始，两个月后结束。」对应的意大利语", options: ["Il corso comincia lunedì e finisce tra due mesi.", "Vado a Roma in treno e resto da Marco per tre giorni.", "Vorrei del pane e dell’acqua, per favore.", "Parliamo di un film italiano."], a: 0, explain: "Il corso comincia lunedì e finisce tra due mesi. = 课程周一开始，两个月后结束。" },
    { q: "Domani vado ___ medico.", a: [["dal"]], explain: "dal medico：去看医生。", type: 'fill' },
    { q: "Il corso finisce ___ due settimane.", a: [["tra","fra"]], explain: "tra/fra due settimane：两周后。", type: 'fill' },
    { q: "选出意大利语「Vado a Roma in treno e resto da Marco per tre giorni.」的正确中文意思", options: ["我坐火车去罗马，在马尔科家住三天。", "这是给我姐姐的礼物。", "我买了一些有趣的书。", "我们在谈一部意大利电影。"], a: 0, explain: "Vado a Roma in treno e resto da Marco per tre giorni. = 我坐火车去罗马，在马尔科家住三天。" },
    { q: "Vado ___ ufficio postale.", options: ["all’", "al", "alla"], a: 0, explain: "a + l’ = all’（ufficio 元音开头）。" },
    { q: "In estate andiamo ___ mare.", a: [["al"]], explain: "al mare：去海边。", type: 'fill' },
    { q: "___ a scuola in autobus.（我坐公交车去学校。）", a: [["Vengo"]], explain: "完整句子：Vengo a scuola in autobus.", type: 'fill' }
  ]
},
{
  id: 15, level: 'A2', titleIt: 'Pronomi indiretti', titleZh: '间接宾语代词', tagline: 'mi, ti, gli, le, ci, vi, gli：把“给谁/对谁”说清楚。',
  minutes: 22,
  objectives: ['掌握间接宾语代词的形式与位置', '理解 mi piace / mi piacciono 的主语一致', '区分直接宾语代词与间接宾语代词'],
  ruleSections: [
    {
      title: '间接宾语代词：a chi?', it: 'I pronomi indiretti',
      blocks: [
        { type: 'p', html: '间接宾语代词替代以 <span class="it">a</span> 引导的宾语（回答 <span class="it">a chi?</span>“给谁/对谁”）。它放在变位动词前；近过去时中用 avere，分词<b>不</b>与代词配合。' },
        { type: 'table', head: ['人称', '代词', '例'], rows: [['io', 'mi', 'Mi dai una mano?（你能帮我一下吗？）'], ['tu', 'ti', 'Ti scrivo domani.（我明天给你写信。）'], ['lui', 'gli', 'Gli telefono stasera.（我今晚给他打电话。）'], ['lei / Lei', 'le', 'Le offro un caffè.（我请您/给她一杯咖啡。）'], ['noi', 'ci', 'Ci hanno invitato a cena.（他们请我们吃晚饭。）'], ['voi', 'vi', 'Vi mando un messaggio.（我给你们发消息。）'], ['loro', 'gli', 'Gli ho risposto subito.（我马上回复了他们。）']] },
        { type: 'examples', items: [ { it: 'Scrivo a mia madre → Le scrivo ogni giorno.', zh: '我给妈妈写信 → 我每天给她写。' }, { it: 'Telefono a Marco → Gli telefono stasera.', zh: '我给马尔科打电话 → 我今晚给他打。' }, { it: 'Offro un caffè a voi → Vi offro un caffè.', zh: '我请你们喝咖啡。' } ] },
        { type: 'note', html: '<b>gli 的两个身份：</b>单数阳性“给他”和复数“给他们”都是 <span class="it">gli</span>；阴性单数“给她/您”是 <span class="it">le</span>；阴性复数也用 <span class="it">gli</span>（现代标准意大利语中，正式书写偏用 <span class="it">a loro</span> 或 <span class="it">gli</span>，口语几乎都用 <span class="it">gli</span>）。' }
      ]
    },
    {
      title: 'mi piace / mi piacciono：主语是“被喜欢的东西”', it: 'Il verbo piacere',
      blocks: [
        { type: 'p', html: '<span class="it">piacere</span> 的用法和中文“喜欢”方向相反：<b>某物“使某人喜欢”</b>。间接宾语代词表示“谁”，真正的主语是“被喜欢的东西”，所以动词要与它保持一致。' },
        { type: 'table', head: ['结构', '例', '含义'], rows: [['mi / ti / gli / le + piace + 单数名词 / 动词', 'Mi piace il caffè.', '我喜欢咖啡。'], ['mi / ti / gli / le + piacciono + 复数名词', 'Mi piacciono i libri.', '我喜欢书。'], ['mi piace + 动词不定式', 'Mi piace leggere.', '我喜欢阅读。'], ['否定', 'Non mi piace il tè.', '我不喜欢茶。']] },
        { type: 'examples', items: [ { it: 'Ti piace la cucina italiana?', zh: '你喜欢意大利菜吗？' }, { it: 'Gli piacciono molto i film di Fantozzi.', zh: '他非常喜欢 Fantozzi 的电影。' }, { it: 'Ci piace andare in montagna.', zh: '我们喜欢去山里。' } ] },
        { type: 'note', html: '类似用法的动词还有 <span class="it">sembrare</span>（似乎）、<span class="it">mancare</span>（想念）、<span class="it">fare male</span>（疼）：<span class="it">Mi manca mia madre</span>（我想妈妈）；<span class="it">Mi fa male la testa</span>（我头疼）。' }
      ]
    }
  ],
  tip: { title: '记忆窍门', text: '把间接宾语代词想成“给谁”的小标签：mi（给我）、ti（给你）、gli（给他/他们）、le（给她/您）、ci（给我们）、vi（给你们）。说“喜欢”时，先问自己：喜欢的东西是单数还是复数？单数 piace，复数 piacciono。' },
  exercises: [
    {
      id: '15-1', type: 'fill', title: '给谁？', instruction: '用括号中的间接宾语代词填空。',
      items: [
        { q: '___ scrivo ogni giorno. (a mia madre)', a: [['le']], hint: '阴性单数', explain: 'a mia madre → le scrivo。' },
        { q: '___ telefono stasera. (a Marco)', a: [['gli']], hint: '阳性单数', explain: 'a Marco → gli telefono。' },
        { q: '___ offro un caffè. (a voi)', a: [['vi']], hint: 'voi', explain: 'a voi → vi offro。' },
        { q: '___ mando un messaggio. (a loro)', a: [['gli']], hint: 'loro', explain: 'a loro → gli mando。' },
        { q: '___ dai una mano? (a me)', a: [['mi']], hint: 'io', explain: 'a me → mi dai una mano。' },
        { q: '___ rispondo subito. (a te)', a: [['ti']], hint: 'tu', explain: 'a te → ti rispondo。' }
      ]
    },
    {
      id: '15-2', type: 'choice', title: 'piace 还是 piacciono？', instruction: '选择正确的形式。',
      items: [
        { q: 'Mi ___ il caffè senza zucchero.', options: ['piace', 'piacciono', 'piaci'], a: 0, explain: 'caffè 单数 → piace。' },
        { q: 'Ti ___ i film italiani?', options: ['piacciono', 'piace', 'piaci'], a: 0, explain: 'film 是复数 → piacciono。' },
        { q: 'Gli ___ molto andare in montagna.', options: ['piace', 'piacciono', 'piacciono, '], a: 0, explain: 'andare 是不定式，用 piace。' },
        { q: 'Le ___ la cucina cinese?', options: ['piace', 'piacciono', 'piaci'], a: 0, explain: 'cucina 单数 → piace。' },
        { q: 'A loro ___ le lasagne.', options: ['piacciono', 'piace', 'gli piace'], a: 0, explain: 'lasagne 复数 → piacciono；loro 与 piacciono 搭配。' }
      ]
    },
    {
      id: '15-3', type: 'order', title: '组句练习', instruction: '点击单词，组成句子。',
      items: [
        { zh: '我今晚给他打电话。', a: 'Gli telefono stasera.', tokens: ['telefono', 'Gli', 'stasera.'], explain: 'a lui → gli telefono。' },
        { zh: '我喜欢阅读。', a: 'Mi piace leggere.', tokens: ['piace', 'Mi', 'leggere.'], explain: 'mi piace + 不定式。' }
      ]
    }
  ],
  quiz: [
    { q: "Hai scritto a Luca? Sì, ___ scritto ieri.", options: ["gli ho", "le ho", "l’ho"], a: 0, explain: "a Luca → gli；近过去时分词不配合：gli ho scritto。" },
    { q: "A voi ___ la pizza?", options: ["piace", "piacciono", "vi piace"], a: 2, explain: "pizza 单数，piace；a voi → vi piace。" },
    { q: "Mi ___ molto i gatti.", options: ["piacciono", "piace", "piaci"], a: 0, explain: "gatti 复数 → piacciono。" },
    { q: "Puoi dare ___ il libro? (a lei)", a: [["le"]], explain: "a lei → le（间接宾语代词）。", type: 'fill' },
    { q: "Ti ___ i film italiani?", options: ["piacciono", "piace", "piaci"], a: 0, explain: "film 是复数 → piacciono。" },
    { q: "Gli ___ stasera.（我今晚给他打电话。）", a: [["telefono"]], explain: "完整句子：Gli telefono stasera.", type: 'fill' },
    { q: "Gli ___ molto andare in montagna.", options: ["piace", "piacciono", "piacciono, "], a: 0, explain: "andare 是不定式，用 piace。" },
    { q: "___ rispondo subito. (a te)", a: [["ti"]], explain: "a te → ti rispondo。", type: 'fill' },
    { q: "选出意大利语「Offro un caffè a voi → Vi offro un caffè.」的正确中文意思", options: ["你喜欢意大利菜吗？", "我请你们喝咖啡。", "我给马尔科打电话 → 我今晚给他打。", "他非常喜欢 Fantozzi 的电影。"], a: 1, explain: "Offro un caffè a voi → Vi offro un caffè. = 我请你们喝咖啡。" },
    { q: "Mi ___ leggere.（我喜欢阅读。）", a: [["piace"]], explain: "完整句子：Mi piace leggere.", type: 'fill' },
    { q: "选出与中文「我们喜欢去山里。」对应的意大利语", options: ["Telefono a Marco → Gli telefono stasera.", "Ci piace andare in montagna.", "Gli piacciono molto i film di Fantozzi.", "Ti piace la cucina italiana?"], a: 1, explain: "Ci piace andare in montagna. = 我们喜欢去山里。" },
    { q: "选出与中文「你喜欢意大利菜吗？」对应的意大利语", options: ["Gli piacciono molto i film di Fantozzi.", "Offro un caffè a voi → Vi offro un caffè.", "Ci piace andare in montagna.", "Ti piace la cucina italiana?"], a: 3, explain: "Ti piace la cucina italiana? = 你喜欢意大利菜吗？" },
    { q: "选出意大利语「Telefono a Marco → Gli telefono stasera.」的正确中文意思", options: ["我们喜欢去山里。", "我给妈妈写信 → 我每天给她写。", "我请你们喝咖啡。", "我给马尔科打电话 → 我今晚给他打。"], a: 3, explain: "Telefono a Marco → Gli telefono stasera. = 我给马尔科打电话 → 我今晚给他打。" },
    { q: "选出与中文「我给妈妈写信 → 我每天给她写。」对应的意大利语", options: ["Ci piace andare in montagna.", "Scrivo a mia madre → Le scrivo ogni giorno.", "Offro un caffè a voi → Vi offro un caffè.", "Ti piace la cucina italiana?"], a: 1, explain: "Scrivo a mia madre → Le scrivo ogni giorno. = 我给妈妈写信 → 我每天给她写。" },
    { q: "___ dai una mano? (a me)", a: [["mi"]], explain: "a me → mi dai una mano。", type: 'fill' },
    { q: "选出与中文「我给马尔科打电话 → 我今晚给他打。」对应的意大利语", options: ["Ci piace andare in montagna.", "Gli piacciono molto i film di Fantozzi.", "Scrivo a mia madre → Le scrivo ogni giorno.", "Telefono a Marco → Gli telefono stasera."], a: 3, explain: "Telefono a Marco → Gli telefono stasera. = 我给马尔科打电话 → 我今晚给他打。" },
    { q: "选出与中文「我请你们喝咖啡。」对应的意大利语", options: ["Gli piacciono molto i film di Fantozzi.", "Scrivo a mia madre → Le scrivo ogni giorno.", "Ti piace la cucina italiana?", "Offro un caffè a voi → Vi offro un caffè."], a: 3, explain: "Offro un caffè a voi → Vi offro un caffè. = 我请你们喝咖啡。" },
    { q: "___ scrivo ogni giorno. (a mia madre)", a: [["le"]], explain: "a mia madre → le scrivo。", type: 'fill' },
    { q: "A loro ___ le lasagne.", options: ["piacciono", "piace", "gli piace"], a: 0, explain: "lasagne 复数 → piacciono；loro 与 piacciono 搭配。" },
    { q: "选出意大利语「Ti piace la cucina italiana?」的正确中文意思", options: ["他非常喜欢 Fantozzi 的电影。", "你喜欢意大利菜吗？", "我给妈妈写信 → 我每天给她写。", "我请你们喝咖啡。"], a: 1, explain: "Ti piace la cucina italiana? = 你喜欢意大利菜吗？" }
  ]
}
]);
