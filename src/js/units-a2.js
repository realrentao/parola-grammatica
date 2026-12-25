const U10_CROSS = 'assets/img/u10_cross.jpg';
const U9_LUGGAGE = 'assets/img/u9_luggage.jpg';
const U9_TREE = 'assets/img/u9_tree.jpg';
const U9_PHONE_A = 'assets/img/u9_phone_a.jpg';
const U9_PHONE_B = 'assets/img/u9_phone_b.jpg';

/* Unità 6–15 · Livello A2 — Comunicare */
const U7_DIALOG_PIC_1 = 'assets/img/u7_dialog_pic_1.jpg';
const U7_DIALOG_PIC_2 = 'assets/img/u7_dialog_pic_2.jpg';
const U7_DIALOG_PIC_3 = 'assets/img/u7_dialog_pic_3.jpg';
const U8_G1 = 'assets/img/u8_g1.jpg';
const U8_G2 = 'assets/img/u8_g2.jpg';
const U8_G3 = 'assets/img/u8_g3.jpg';
const U8_G4 = 'assets/img/u8_g4.jpg';
const U8_G5 = 'assets/img/u8_g5.jpg';
const U8_G6 = 'assets/img/u8_g6.jpg';
const U8_G7 = 'assets/img/u8_g7.jpg';
const U8_G8 = 'assets/img/u8_g8.jpg';
const U8_P1 = 'assets/img/u8_p1.jpg';
const U8_P2 = 'assets/img/u8_p2.jpg';
const U8_P3 = 'assets/img/u8_p3.jpg';
const U8_P4 = 'assets/img/u8_p4.jpg';
const U8_P5 = 'assets/img/u8_p5.jpg';
const U8_P6 = 'assets/img/u8_p6.jpg';
const U8_P7 = 'assets/img/u8_p7.jpg';
const U8_P8 = 'assets/img/u8_p8.jpg';
/* Unità 6 · 教材配图（base64 内联） */
const U6_P1 = 'assets/img/u6_p1.jpg';
const U6_P2 = 'assets/img/u6_p2.jpg';
const U6_P3 = 'assets/img/u6_p3.jpg';
const U6_P4 = 'assets/img/u6_p4.jpg';
const U6_P5 = 'assets/img/u6_p5.jpg';
const U6_P6 = 'assets/img/u6_p6.jpg';
const U6_P7 = 'assets/img/u6_p7.jpg';
const U6_P8 = 'assets/img/u6_p8.jpg';
const U6_GIRLS = 'assets/img/u6_girls.jpg';
const U6_OPT = 'assets/img/u6_opt.jpg';
const U6_PESS = 'assets/img/u6_pess.jpg';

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
    },
    {
      id: '6-4', type: 'fill', title: '不规则动词变位表', instruction: '补全 dire、rimanere、scegliere、sedere、tenere、tradurre 的现在时变位。',
      items: [
        { q: 'dire：io ___ / tu dici / lui ___ / noi ___ / voi ___ / loro dicono', a: [['dico'], ['dice'], ['diciamo'], ['dite']], hint: 'dico, dice, diciamo, dite', explain: 'dire：dico / dici / dice / diciamo / dite / dicono。' },
        { q: 'rimanere：io ___ / tu ___ / lui rimane / noi ___ / voi rimanete / loro ___', a: [['rimango'], ['rimani'], ['rimaniamo'], ['rimangono']], hint: '词干 riman-，io/loro 加 -go/-gono', explain: 'rimanere：rimango / rimani / rimane / rimaniamo / rimanete / rimangono。' },
        { q: 'scegliere：io ___ / tu ___ / lui sceglie / noi scegliamo / voi ___ / loro ___', a: [['scelgo'], ['scegli'], ['scegliete'], ['scelgono']], hint: 'io/loro 词干变 scelg-', explain: 'scegliere：scelgo / scegli / sceglie / scegliamo / scegliete / scelgono。' },
        { q: 'sedere：io siedo / tu ___ / lui ___ / noi sediamo / voi ___ / loro ___', a: [['siedi'], ['siede'], ['sedete'], ['siedono']], hint: 'io/tu/lui/loro 词干 sied-，noi/voi 词干 sed-', explain: 'sedere：siedo / siedi / siede / sediamo / sedete / siedono。' },
        { q: 'tenere：io ___ / tu ___ / lui tiene / noi ___ / voi tenete / loro ___', a: [['tengo'], ['tieni'], ['teniamo'], ['tengono']], hint: 'io/loro 加 -go/-gono，tu 双元音 ieni', explain: 'tenere：tengo / tieni / tiene / teniamo / tenete / tengono。' },
        { q: 'tradurre：io traduco / tu ___ / lui ___ / noi ___ / voi traducete / loro ___', a: [['traduci'], ['traduce'], ['traduciamo'], ['traducono']], hint: '词干 traduc-，tu/lui/loro 加 -i/-e/-ono', explain: 'tradurre：traduco / traduci / traduce / traduciamo / traducete / traducono。' }
      ]
    },
    {
      id: '6-5', type: 'order', title: '连词成句', instruction: '点击单词，按正确顺序组成句子。',
      items: [
        { zh: '我们想去度假。', a: 'Vogliamo andare in vacanza.', tokens: ['in', 'Vogliamo', 'vacanza.', 'andare'] },
        { zh: 'Marco 会德语。', a: 'Marco sa il tedesco.', tokens: ['tedesco.', 'il', 'sa', 'Marco'] },
        { zh: '为什么 Serena 今晚不出去？', a: 'Perché non usciamo con Serena stasera?', tokens: ['con', 'Perché', 'stasera?', 'non', 'Serena', 'usciamo'] },
        { zh: '我不能来跳舞。', a: 'Non posso venire a ballare.', tokens: ['ballare.', 'a', 'Non', 'venire', 'posso'] },
        { zh: '意大利政治对外国人来说难以理解。', a: 'La politica italiana è incomprensibile per gli stranieri.', tokens: ['per', 'La', 'incomprensibile', 'politica', 'gli', 'è', 'italiana', 'stranieri.'] },
        { zh: '明天你几点出发？', a: 'A che ora parti domani?', tokens: ['domani?', 'parti', 'A', 'ora', 'che'] }
      ]
    },
    {
      id: '6-6', type: 'fill', title: 'Paola 的邮件', instruction: '从词库中选用动词的现在时形式填空（andiamo / facciamo / state / stiamo / usciamo / vengono / preferiscono）。',
      items: [
        { q: 'Ciao a tutti! Come ___? Noi qui a Sorrento ___ benissimo!', a: [['state'], ['stiamo']], hint: '第一空对 tu/voi 打招呼，第二空 noi + stare', explain: 'Come state?（你们好吗）Noi... stiamo benissimo!（我们好极了）。' },
        { q: 'Ogni mattina ___ al mare, dove ___ una bella nuotata.', a: [['andiamo'], ['facciamo']], hint: 'noi + andare / noi + fare', explain: 'andiamo al mare（去海边），facciamo una nuotata（游个泳）。' },
        { q: 'Quando io e Serena ___ a ballare, Sergio e Giorgio qualche volta non ___: ___ restare in pensione.', a: [['usciamo'], ['vengono'], ['preferiscono']], hint: 'io e Serena = noi；Sergio e Giorgio = loro', explain: 'usciamo a ballare（出去跳舞），non vengono（不来），preferiscono（他们更喜欢）。' }
      ]
    },
    {
      id: '6-7', type: 'choice', title: '情态动词二选一', instruction: '选出括号中情态动词的正确形式。',
      items: [
        { q: 'Oggi (io) ___ telefonare a Massimo.', options: ['deve', 'devo'], a: 1, explain: 'io + dovere → devo。' },
        { q: 'Aldo e Giacomo ___ studiare lo spagnolo.', options: ['vogliono', 'vogliamo'], a: 0, explain: 'Aldo e Giacomo = loro → vogliono。' },
        { q: 'Noi bambini non ___ giocare in giardino.', options: ['possono', 'possiamo'], a: 1, explain: 'noi + potere → possiamo。' },
        { q: 'Se (tu) ___ superare l\'esame, devi studiare con impegno.', options: ['voglio', 'vuoi'], a: 1, explain: 'tu + volere → vuoi。' },
        { q: 'Scusi, (Lei) ___ mangiare la torta? Ha mal di stomaco.', options: ['puoi', 'può'], a: 1, explain: 'Lei 尊称用第三人称单数 → può。' },
        { q: 'Gli studenti ___ fare molti compiti.', options: ['devono', 'dovette'], a: 0, explain: 'loro + dovere → devono。' },
        { q: 'Scusi, (Lei) ___ spegnere la sigaretta?', options: ['può', 'puoi'], a: 0, explain: 'Lei 尊称 → può。' },
        { q: 'A che ora (voi) ___ partire?', options: ['dovete', 'devo'], a: 0, explain: 'voi + dovere → dovete。' },
        { q: 'Perché le ragazze non ___ venire al cinema?', options: ['volete', 'vogliono'], a: 1, explain: 'le ragazze = loro → vogliono。' },
        { q: 'Non (tu) ___ stare in casa ogni domenica!', options: ['potete', 'puoi'], a: 1, explain: 'tu + potere → puoi。' }
      ]
    },
    {
      id: '6-8', type: 'choice', title: '看图选句：potere 还是 sapere？', instruction: `看下面的图，选出与图意相符的句子（potere 客观“不能”，sapere 不会“没学会”）。<div class="ex-pics"><span class="pic-cell"><b>图 1</b><div class="dialog-pic"><img src="${U6_P1}" alt="婴儿"></div></span><span class="pic-cell"><b>图 2</b><div class="dialog-pic"><img src="${U6_P2}" alt="嘴被围巾蒙住的人"></div></span><span class="pic-cell"><b>图 3</b><div class="dialog-pic"><img src="${U6_P3}" alt="拄拐、腿打石膏的人"></div></span><span class="pic-cell"><b>图 4</b><div class="dialog-pic"><img src="${U6_P4}" alt="滑雪的人"></div></span><span class="pic-cell"><b>图 5</b><div class="dialog-pic"><img src="${U6_P5}" alt="把书拿倒的小孩"></div></span><span class="pic-cell"><b>图 6</b><div class="dialog-pic"><img src="${U6_P6}" alt="戴眼镜看不清报纸的老人"></div></span><span class="pic-cell"><b>图 7</b><div class="dialog-pic"><img src="${U6_P7}" alt="对着蛋糕发愁的人"></div></span><span class="pic-cell"><b>图 8</b><div class="dialog-pic"><img src="${U6_P8}" alt="用筷子手忙脚乱的人"></div></span></div>`,
      items: [
        { q: `图 1 对应哪一句？`, options: ['non sa parlare', 'non può parlare', 'non sa leggere'], a: 0, explain: '婴儿还没学会说话 → non sa parlare（不会说）。' },
        { q: `图 2 对应哪一句？`, options: ['non sa parlare', 'non può leggere', 'non può parlare'], a: 2, explain: '嘴被蒙住，客观不能说 → non può parlare（不能说）。' },
        { q: `图 3 对应哪一句？`, options: ['non può sciare', 'non sa sciare', 'non può parlare'], a: 0, explain: '腿受伤，客观不能滑雪 → non può sciare。' },
        { q: `图 4 对应哪一句？`, options: ['non può sciare', 'non sa sciare', 'non sa leggere'], a: 1, explain: '姿势生疏、还没学会 → non sa sciare（不会滑雪）。' },
        { q: `图 5 对应哪一句？`, options: ['non sa leggere', 'non può leggere', 'non sa parlare'], a: 0, explain: '把书拿倒，还不识字 → non sa leggere（不会读）。' },
        { q: `图 6 对应哪一句？`, options: ['non sa leggere', 'non può leggere', 'non può mangiare la torta'], a: 1, explain: '视力所限看不了 → non può leggere（不能读）。' },
        { q: `图 7 对应哪一句？`, options: ['non sa mangiare con le bacchette', 'non può mangiare la torta', 'non può sciare'], a: 1, explain: '牙疼或忌口，客观不能吃 → non può mangiare la torta。' },
        { q: `图 8 对应哪一句？`, options: ['non sa mangiare con le bacchette', 'non può mangiare la torta', 'non sa leggere'], a: 0, explain: '没学会用筷子 → non sa mangiare con le bacchette。' }
      ]
    },
    {
      id: '6-9', type: 'choice', title: 'potere 与 sapere 辨析', instruction: '根据句意选出 potere（能/可以）或 sapere（会/知道）的正确形式。',
      items: [
        { q: '___ suonare la chitarra?（问对方会不会弹吉他）', options: ['Puoi', 'Sai'], a: 1, explain: '问是否“会”某项技能，用 sapere → Sai。' },
        { q: 'Oggi non ___ venire al cinema perché ho da fare.', options: ['so', 'posso'], a: 1, explain: '“今天不能来”是客观没空 → posso。' },
        { q: 'Scusi, ___ che ore sono?', options: ['sa', 'può'], a: 0, explain: '询问“知道几点吗”，用 sapere → sa。' },
        { q: 'Luigi lavora in Francia, ma non ___ una parola di francese.', options: ['sa', 'può'], a: 0, explain: '“一个词都不会”是没学会 → sa。' },
        { q: '___ chiamare la polizia? Non ho il telefono.（请求帮忙）', options: ['Sapete', 'Potete'], a: 1, explain: '请求“能不能帮忙”用 potere → Potete。' },
        { q: 'No, mia figlia non ___ venire in piscina.', options: ['può', 'sa'], a: 0, explain: '客观不能来 → può。' },
        { q: 'Non ___ nuotare.（她不会游泳）', options: ['può', 'sa'], a: 1, explain: '没学会游泳 → sa。' },
        { q: 'Se non vanno in macchina, ___ prendere il treno.', options: ['sanno', 'possono'], a: 1, explain: '“能坐火车”是客观可行 → possono。' },
        { q: 'Non ___ dove abita Piera.（不知道住址）', options: ['sappiamo', 'possiamo'], a: 0, explain: '“不知道”用 sapere → sappiamo。' },
        { q: '___ venire a casa tua oggi?（问今天能不能来）', options: ['Sappiamo', 'Possiamo'], a: 1, explain: '询问许可/可能性 → Possiamo。' }
      ]
    },
    {
      id: '6-10', type: 'choice', title: 'Marta 和 Alice 短文选词', instruction: `阅读短文并选出划线处正确的动词形式。<div class="ex-pics"><span class="pic-cell"><b>Marta 和 Alice</b><div class="dialog-pic"><img src="${U6_GIRLS}" alt="Marta 和 Alice"></div></span></div>`,
      items: [
        { q: `Marta non ___ andare a scuola perché ha paura di prendere un brutto voto.`, options: ['sa', 'vuole'], a: 1, explain: '害怕考砸所以“不想”去 → vuole。' },
        { q: 'Chiede ad Alice se ___ prendere il suo posto e fare il compito per lei.', options: ['può', 'deve'], a: 0, explain: '问“能不能”替她 → può。' },
        { q: 'Alice è più brava in italiano e filosofia e ___ i libri allo sport.', options: ['preferisce', 'può'], a: 0, explain: 'preferire 直接作谓语 → preferisce（她更喜欢书）。' },
        { q: 'I genitori naturalmente non ___ niente di tutto questo.', options: ['sanno', 'vogliono'], a: 0, explain: '“什么都不知道”用 sapere → sanno。' },
        { q: 'Marta è un tipo attivo ed è molto brava ___ tutti gli sport.', options: ['in', 'a'], a: 0, explain: 'bravo in + 学科/领域 → brava in tutti gli sport。' }
      ]
    },
    {
      id: '6-11', type: 'order', title: '但丁与《神曲》组句', instruction: '点击单词，按正确顺序组成句子（注意冠词与动词配合）。',
      items: [
        { zh: '所有意大利人都知道但丁是谁。', a: 'Tutti gli italiani sanno chi è Dante Alighieri.', tokens: ['sanno', 'Tutti', 'Dante', 'chi', 'gli', 'è', 'italiani', 'Alighieri.'] },
        { zh: '《神曲》可追溯到十四世纪。', a: 'La Divina Commedia risale al XIV secolo.', tokens: ['al', 'La', 'risale', 'Commedia', 'XIV', 'Divina', 'secolo.'] },
        { zh: '诗人必须穿越这三个世界才能获得救赎。', a: 'Il poeta deve attraversare questi tre mondi per ottenere la salvezza.', tokens: ['questi', 'Il', 'la', 'deve', 'per', 'mondi', 'poeta', 'attraversare', 'salvezza.', 'tre', 'ottenere'] },
        { zh: '谁至少不知道《地狱篇》的开头呢？', a: 'Chi non sa almeno l\'inizio dell\'Inferno?', tokens: ['dell\'Inferno?', 'Chi', 'l\'inizio', 'non', 'almeno', 'sa'] },
        { zh: '我们现代意大利读者能读懂这部作品的语言。', a: 'Noi lettori italiani moderni riusciamo a capire la lingua di quest\'opera.', tokens: ['la', 'Noi', 'riusciamo', 'moderni', 'di', 'capire', 'italiani', 'lingua', 'lettori', 'quest\'opera.'] }
      ]
    },
    {
      id: '6-12', type: 'fill', title: '心理测试：乐观还是悲观？', instruction: `用括号中动词的现在时形式填空，看看你更接近哪一边。<div class="ex-pics"><span class="pic-cell"><b>乐观的人</b><div class="dialog-pic"><img src="${U6_OPT}" alt="乐观的人"></div></span><span class="pic-cell"><b>悲观的人</b><div class="dialog-pic"><img src="${U6_PESS}" alt="悲观的人"></div></span></div>`,
      items: [
        { q: `Quando (tu) (essere) ___ invitato/a a una festa?`, a: [['sei']], hint: 'tu + essere', explain: 'essere → sei（你被邀请参加聚会时）。' },
        { q: '(Tu) (essere) ___ molto contento/a.', a: [['sei']], hint: 'tu + essere', explain: 'essere → sei。' },
        { q: 'Tu trovi una scusa e non (tu) (volere) ___ andare.', a: [['vuoi']], hint: 'tu + volere', explain: 'volere → vuoi。' },
        { q: 'Cosa pensi del tuo aspetto? (Io) (stare) ___ molto bene.', a: [['sto']], hint: 'io + stare', explain: 'stare → sto（我感觉很好）。' },
        { q: '(Io) (volere) ___ migliorare.', a: [['voglio']], hint: 'io + volere', explain: 'volere → voglio（我想变得更好）。' }
      ]
    },
    {
      id: '6-13', type: 'choice', title: '意大利习俗：选出正确动词', instruction: '选出括号中正确的动词形式，并留意句子说的是真是假。',
      items: [
        { q: 'Gli attori italiani ___ che il colore viola porta sfortuna.', options: ['dicono', 'danno'], a: 0, explain: '“说、认为”用 dire → dicono（其实紫色在意大利是忌讳，这句为假）。' },
        { q: 'Se prendi l\'autobus ___ comprare il biglietto.', options: ['vuoi', 'devi'], a: 1, explain: '坐公交“必须”买票 → devi。' },
        { q: 'Quando compri qualcosa ___ tenere sempre lo scontrino.', options: ['devi', 'puoi'], a: 0, explain: '购物“应当”留小票 → devi。' },
        { q: 'Il Primo Maggio gli italiani ___ al lavoro.', options: ['salgono', 'vanno'], a: 1, explain: 'vanno al lavoro（去上班）；但五月一日是劳动节放假，所以这句为假。' },
        { q: 'Nei dialetti meridionali ___ possibile dire "pure" al posto di "anche".', options: ['è', 'sono'], a: 0, explain: 'possibile 是单数，主语用 è。' },
        { q: 'I giovani italiani ___ a vivere da soli molto presto.', options: ['rimangono', 'vanno'], a: 1, explain: 'vanno a vivere da soli（独立生活）；意大利人其实较晚离家，这句为假。' },
        { q: 'Quasi tutti in Italia ___ in vacanza ad agosto.', options: ['fanno', 'vanno'], a: 1, explain: 'andare in vacanza（去度假）→ vanno。' },
        { q: 'Per viaggiare nell\'Unione Europea gli italiani ___ usare il passaporto.', options: ['devono', 'vogliono'], a: 0, explain: 'devono（必须）；但欧盟内通常凭身份证即可，这句为假。' },
        { q: 'Se un\'amica ___ un esame, ___ "in bocca al lupo".', options: ['dà / diciamo', 'tiene / diamo'], a: 0, explain: 'dare un esame（参加考试）；dire "in bocca al lupo"（祝好运）。' },
        { q: 'Se vuoi essere formale ___ del Lei.', options: ['dici', 'dai'], a: 0, explain: 'dare del Lei 是固定说法，但此处主语为 tu，规范形式为 dici del Lei（用 Lei 尊称）。' }
      ]
    },
    {
      id: '6-14', type: 'fill', title: '选动词并变位', instruction: '根据语境选出合适的动词，并写出其现在时变位。',
      items: [
        { q: 'Piero (volere) ___ diventare architetto.', a: [['vuole']], hint: 'lui + volere', explain: 'volere → vuole。' },
        { q: 'Non (io) (potere) ___ comprare quella macchina: è troppo cara!', a: [['posso']], hint: 'io + potere', explain: 'potere → posso。' },
        { q: 'Prima di mangiare (tu) (volere) ___ bere un aperitivo?', a: [['vuoi']], hint: 'tu + volere', explain: 'volere → vuoi。' },
        { q: 'Scusi, (sapere) ___ dov\'è l\'ufficio postale più vicino?', a: [['sa']], hint: 'Lei + sapere', explain: 'sapere → sa（尊称问路）。' },
        { q: 'Noi (dire) ___ sempre la verità.', a: [['diciamo']], hint: 'noi + dire', explain: 'dire → diciamo。' },
        { q: 'Il fine settimana voi (fare) ___ spesso una gita fuori città.', a: [['fate']], hint: 'voi + fare', explain: 'fare → fate（fare una gita 去短途旅行）。' },
        { q: 'Silvia (stare) ___ bene.', a: [['sta']], hint: 'lui/lei + stare', explain: 'stare → sta。' },
        { q: 'Gli italiani (fare) ___ colazione con un cappuccino e un cornetto.', a: [['fanno']], hint: 'loro + fare', explain: 'fare → fanno（fare colazione 吃早餐）。' },
        { q: 'D\'estate in Italia (venire) ___ molti turisti.', a: [['vengono']], hint: 'loro + venire', explain: 'venire → vengono。' },
        { q: 'Non (io) (riuscire) ___ a dormire.', a: [['riesco']], hint: 'io + riuscire', explain: 'riuscire → riesco（riuscire a + 不定式，设法做成）。' }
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
    },
    {
      id: '7-4', type: 'choice', title: '对话配图（上）', instruction: `看下面的图判断：图中两人正在做什么？选出对应的对话开头。<div class="ex-pics"><span class="pic-cell"><b>图 1</b><div class="dialog-pic"><img src="${U7_DIALOG_PIC_1}" alt="图1"></div></span><span class="pic-cell"><b>图 2</b><div class="dialog-pic"><img src="${U7_DIALOG_PIC_2}" alt="图2"></div></span><span class="pic-cell"><b>图 3</b><div class="dialog-pic"><img src="${U7_DIALOG_PIC_3}" alt="图3"></div></span></div>`,
      items: [
        { q: `<b>图 1</b> 这对年轻人正在打招呼。他们说的是哪一段？`, options: ['Buongiorno Signora Sodini, come va?', 'Franco, come va?', 'Buona sera Professor Nucci.'], a: 1, explain: '图 1 是两位年轻人，正是对话 c「Franco, come va? … Vado in palestra qui vicino」里 Franco 与 Lucia 的见面。' },
        { q: `<b>图 2</b> 两人在正式握手问候。哪一段最符合？`, options: ['Buongiorno Signora Sodini, come va?', 'Buona sera Professor Nucci.', 'Ciao Andrea!'], a: 0, explain: '图 2 是 Loppi 先生与 Sodini 女士的正式问候，对应对话 a「Buongiorno Signora Sodini, come va?」。' },
        { q: `<b>图 3</b> 一位拿着书本的人正与另一位交谈。哪一段最符合？`, options: ['Franco, come va?', 'Buona sera Professor Nucci.', 'Ciao Federica, come stai?'], a: 1, explain: '图 3 是 Roberto 与 Nucci 教授，对应对话 b「Buona sera Professor Nucci … Ho qualche problema con la tesi」。' }
      ]
    },
    {
      id: '7-5', type: 'order', title: '对话排序', instruction: 'Andrea Felici 与 Federica Giusti 相遇。按正确顺序点击句子，还原完整对话（开头已给出 f / e）。',
      items: [
        { zh: '还原 Andrea 与 Federica 的问候对话（f / e 开头）', a: 'f. Ciao Andrea! e. Ciao Federica, come stai? c. Abbastanza bene e tu? b. Bene, grazie! Hai 5 minuti? a. Sì, perché? d. Prendi un caffè con me? g. Ottima idea, Andrea!', tokens: ['f. Ciao Andrea!', 'e. Ciao Federica, come stai?', 'c. Abbastanza bene e tu?', 'b. Bene, grazie! Hai 5 minuti?', 'a. Sì, perché?', 'd. Prendi un caffè con me?', 'g. Ottima idea, Andrea!'], explain: '先问候（f/e），接着问近况（c），再问有没有五分钟（b），追问原因（a），邀请喝咖啡（d），最后称赞好主意（g）。' }
      ]
    },
    {
      id: '7-6', type: 'choice', title: 'tu 改 Lei · 尊称变换', instruction: '把第 2 组里朋友之间的 tu 说法，改成对长辈／陌生人的 Lei 尊称形式。',
      items: [
        { q: 'Ciao Andrea!（对 Felici 先生说）', options: ['Buongiorno, signor Felici!', 'Ciao Andrea!', 'Buongiorno, Andrea!'], a: 0, explain: '对长辈要用尊称：Buongiorno + signor + 姓氏。' },
        { q: 'Ciao Federica, come stai?（对 Giusti 女士说）', options: ['Buongiorno, signora Giusti, come sta?', 'Ciao Federica, come stai?', 'Buongiorno, signora Giusti, come stai?'], a: 0, explain: 'come stai 的 Lei 形式是 come sta。' },
        { q: 'Hai 5 minuti?（对教授说）', options: ['Ha 5 minuti?', 'Hai 5 minuti?', 'Hai 5 minuti, Andrea?'], a: 0, explain: 'hai 的 Lei 形式是 ha。' },
        { q: 'Prendi un caffè con me?（对教授说）', options: ['Prenda un caffè con me?', 'Prendi un caffè con me?', 'Prendete un caffè con me?'], a: 0, explain: 'prendi 的 Lei 形式是 prenda（尊称命令式用虚拟式）。' },
        { q: 'Ottima idea, Andrea!（对 Felici 先生说）', options: ['Ottima idea, signor Felici!', 'Ottima idea, Andrea!', 'Ottima idea, Federica!'], a: 0, explain: '尊敬称呼用 signor + 姓氏，而不是直呼其名。' }
      ]
    },
    {
      id: '7-7', type: 'fill', title: '采访填空 · Sandro', instruction: '把括号里的动词变成现在时，完成记者对 Sandro 的采访（tu 形式）。',
      items: [
        { q: 'Da quanto tempo (lavorare) ___ qui?', a: [['lavori']], hint: 'tu + lavorare', explain: 'Da quanto tempo lavori qui?（你在这里工作多久了？）' },
        { q: 'E quante ore (dovere) ___ fare al giorno?', a: [['devi']], hint: 'tu + dovere', explain: 'Quante ore devi fare al giorno?（你一天要工作几小时？）' },
        { q: 'Quanto (prendere) ___ all’ora?', a: [['prendi']], hint: 'tu + prendere', explain: 'Quanto prendi all’ora?（你每小时挣多少钱？）' },
        { q: 'Allora perché (volere) ___ lavorare?', a: [['vuoi']], hint: 'tu + volere', explain: 'Perché vuoi lavorare?（你为什么想工作？）' },
        { q: 'Non (potere) ___ rimanere a casa a studiare?', a: [['puoi']], hint: 'tu + potere', explain: 'Non puoi rimanere a casa?（你不能待在家里吗？）' }
      ]
    },
    {
      id: '7-8', type: 'fill', title: '采访填空 · Pistola 先生', instruction: '把括号里的动词变成现在时，完成采访。注意这里全程使用 Lei 尊称！',
      items: [
        { q: 'Cosa (pensare) ___ del lavoro di Sandro?', a: [['pensa']], hint: 'Lei + pensare', explain: 'Cosa pensa del lavoro di Sandro?（您怎么看 Sandro 的工作？）Lei 用第三人称单数。' },
        { q: 'Ma non (credere) ___ che un piccolo lavoro può essere importante?', a: [['crede']], hint: 'Lei + credere', explain: 'Non crede che…（您不相信……吗？）尊称用 crede。' },
        { q: '(Andare) ___ mai a trovare Sandro al lavoro?', a: [['Va']], hint: 'Lei + andare，句首', explain: 'Va mai a trovare Sandro al lavoro?（您从不去看 Sandro 工作吗？）' },
        { q: '(Scherzare) ___?', a: [['Scherza']], hint: 'Lei + scherzare，句首', explain: 'Scherza?（您开玩笑吗？）' },
        { q: 'Lei non (mangiare) ___ mai in un fast food?', a: [['mangia']], hint: 'Lei + mangiare', explain: 'Lei non mangia mai…（您从不在……吃）尊称用 mangia。' },
        { q: 'Ma perché (essere) ___ così rigido?', a: [['è']], hint: 'Lei + essere', explain: 'Perché è così rigido?（您为什么这么死板？）essere 的 Lei 形式是 è。' }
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
    },
    {
      id: '8-4', type: 'choice', title: '看图说“正在做”', instruction: `看下面的图：每幅图中的人正在做什么？选出正确的进行时表达（stare + gerundio）。<div class="ex-pics"><span class="pic-cell"><b>图 1</b><div class="dialog-pic"><img src="${U8_G1}" alt="图1"></div></span><span class="pic-cell"><b>图 2</b><div class="dialog-pic"><img src="${U8_G2}" alt="图2"></div></span><span class="pic-cell"><b>图 3</b><div class="dialog-pic"><img src="${U8_G3}" alt="图3"></div></span><span class="pic-cell"><b>图 4</b><div class="dialog-pic"><img src="${U8_G4}" alt="图4"></div></span><span class="pic-cell"><b>图 5</b><div class="dialog-pic"><img src="${U8_G5}" alt="图5"></div></span><span class="pic-cell"><b>图 6</b><div class="dialog-pic"><img src="${U8_G6}" alt="图6"></div></span><span class="pic-cell"><b>图 7</b><div class="dialog-pic"><img src="${U8_G7}" alt="图7"></div></span><span class="pic-cell"><b>图 8</b><div class="dialog-pic"><img src="${U8_G8}" alt="图8"></div></span></div>`,
      items: [
        { q: `图 1 这个人正在做什么？`, options: ['sta mangiando', 'sta leggendo un libro', 'sta telefonando'], a: 0, explain: '他坐在餐桌前吃东西：sta mangiando（他正在吃）。' },
        { q: `图 2 两个孩子正在做什么？`, options: ['stanno dormendo', 'stanno cantando', 'stanno piangendo'], a: 1, explain: '两个孩子张嘴大声唱：stanno cantando（他们正在唱歌）。旁边图 8 才是 stanno piangendo（哭）。' },
        { q: `图 3 两个人正在做什么？`, options: ['stanno dormendo', 'stanno mangiando', 'stanno cantando'], a: 0, explain: '两人在床上睡觉：stanno dormendo。' },
        { q: `图 4 这位先生正在做什么？`, options: ['sta aprendo la porta', 'sta telefonando', 'sta facendo il caffè'], a: 1, explain: '他在打电话：sta telefonando。' },
        { q: `图 5 这位先生正在做什么？`, options: ['sta aprendo la porta', 'sta leggendo un libro', 'sta mangiando'], a: 0, explain: '他正在开门：sta aprendo la porta。' },
        { q: `图 6 这位女士正在做什么？`, options: ['sta facendo il caffè', 'sta dormendo', 'sta piangendo'], a: 0, explain: '她在炉子上煮咖啡：sta facendo il caffè。' },
        { q: `图 7 这个人正在做什么？`, options: ['sta mangiando', 'sta leggendo un libro', 'sta telefonando'], a: 1, explain: '他在看书：sta leggendo un libro（leggere → leggendo）。' },
        { q: `图 8 这三个人正在做什么？`, options: ['stanno cantando', 'stanno dormendo', 'stanno piangendo'], a: 2, explain: '三人张大嘴流泪：stanno piangendo（他们正在哭）。' }
      ]
    },
    {
      id: '8-5', type: 'fill', title: '公园短文填空', instruction: '读短文，用 stare 的现在时形式填空（例子已给出 stanno）。',
      items: [
        { q: 'Due guardie di un parco stanno facendo il solito giro e vedono un uomo nel laghetto. L’uomo (stare) ___ muovendo le braccia.', a: [['sta']], hint: 'l’uomo = lui', explain: 'L’uomo sta muovendo le braccia.（那个人正在挥动手臂。）' },
        { q: '…mentre alcune persone intorno al laghetto (stare) ___ guardando.', a: [['stanno']], hint: 'persone = loro', explain: 'Le persone stanno guardando.（周围的人正在看。）' },
        { q: 'Una guardia dice all’altra: “Ehi! Quell’uomo (stare) ___ facendo il bagno!”', a: [['sta']], hint: 'quell’uomo = lui', explain: 'Quell’uomo sta facendo il bagno!（那个人在洗澡！）' },
        { q: 'L’uomo risponde: “No, (stare) ___ facendo il bagno, (stare) ___ affogando!”', a: [['sto'], ['sto']], hint: 'io + stare = sto，两空相同', explain: 'No, sto facendo il bagno, sto affogando!（不，我不是在洗澡，我快淹死了！）' }
      ]
    },
    {
      id: '8-6', type: 'fill', title: '这些人正在做什么？', instruction: '从词库里选动词，变成副动词（gerundio）填空。词库：seguire una partita / tagliare la carne / preparare il pane / dire la messa / intervistare una persona / fare una firma / scrivere alla lavagna / vendere di fiori / ballare / pettinare una cliente。',
      items: [
        { q: 'Es. Il sacerdote sta ___ la messa.', a: [['dicendo']], hint: 'dire → dicendo', explain: 'Il sacerdote sta dicendo la messa.（神父正在做弥撒。）' },
        { q: '1. La giornalista sta ___ una persona.', a: [['intervistando']], hint: 'intervistare → intervistando', explain: 'La giornalista sta intervistando una persona.（记者正在采访一个人。）' },
        { q: '2. Il fornaio sta ___ il pane.', a: [['preparando']], hint: 'preparare → preparando', explain: 'Il fornaio sta preparando il pane.（面包师正在做面包。）' },
        { q: '3. La parrucchiera sta ___ una cliente.', a: [['pettinando']], hint: 'pettinare → pettinando', explain: 'La parrucchiera sta pettinando una cliente.（理发师正在给顾客梳头。）' },
        { q: '4. L’insegnante sta ___ alla lavagna.', a: [['scrivendo']], hint: 'scrivere → scrivendo', explain: 'L’insegnante sta scrivendo alla lavagna.（老师正在黑板上写字。）' },
        { q: '5. Il vigile sta ___ una firma.', a: [['facendo']], hint: 'fare → facendo', explain: 'Il vigile sta facendo una firma.（交警正在开罚单。）' },
        { q: '6. La ballerina sta ___.', a: [['ballando']], hint: 'ballare → ballando', explain: 'La ballerina sta ballando.（舞者正在跳舞。）' },
        { q: '7. Il tifoso sta ___ una partita.', a: [['seguendo']], hint: 'seguire → seguendo', explain: 'Il tifoso sta seguendo una partita.（球迷正在看比赛。）' },
        { q: '8. La fioraia sta ___ di fiori.', a: [['vendendo']], hint: 'vendere → vendendo', explain: 'La fioraia sta vendendo di fiori.（花店老板正在卖花。）' },
        { q: '9. Il macellaio sta ___ la carne.', a: [['tagliando']], hint: 'tagliare → tagliando', explain: 'Il macellaio sta tagliando la carne.（屠夫正在切肉。）' }
      ]
    },
    {
      id: '8-7', type: 'match', title: 'stare per · 连线', instruction: '先点左边的半句，再点右边能连成完整句子的半句。',
      pairs: [
        { l: 'Metti l’impermeabile perché…（穿上雨衣，因为……）', r: 'sta per piovere. 要下雨了' },
        { l: 'Corri! L’autobus…（快跑！公交车……）', r: 'sta per partire. 要开了' },
        { l: 'Devo entrare subito a teatro perché…（我得赶紧进剧院，因为……）', r: 'sta per cominciare lo spettacolo. 演出要开始了' },
        { l: 'Dobbiamo comprare i biglietti aerei al più presto perché…（得赶紧买机票，因为……）', r: 'stanno per finire. 票快卖完了' },
        { l: 'Se vuoi parlare con Paolo, telefonale subito perché…（想找Paolo就马上打电话，因为……）', r: 'sta per uscire di casa. 他马上要出门了' }
      ]
    },
    {
      id: '8-8', type: 'fill', title: ' Fra poco → stare per', instruction: '用 stare per + 不定式改写句子（例子已给出）。',
      items: [
        { q: 'Es. Luisa esce di casa fra pochi secondi. → Luisa ___ .', a: [['sta per uscire di casa']], hint: '照例子仿写：stare per + 动词原形', explain: 'Luisa sta per uscire di casa.（Luisa 马上要出门。）' },
        { q: '1. Il treno parte fra pochi minuti. → Il treno ___ .', a: [['sta per partire']], hint: 'lui/它 + stare per + partire', explain: 'Il treno sta per partire.（火车马上要开了。）' },
        { q: '2. Il film comincia fra pochi minuti. → Il film ___ .', a: [['sta per cominciare']], hint: 'stare per + cominciare', explain: 'Il film sta per cominciare.（电影马上开始。）' },
        { q: '3. L’anno finisce fra pochi giorni. → L’anno ___ .', a: [['sta per finire']], hint: 'stare per + finire', explain: 'L’anno sta per finire.（这一年马上结束。）' },
        { q: '4. I miei genitori arrivano fra pochi minuti. → I miei genitori ___ .', a: [['stanno per arrivare']], hint: 'loro + stare per', explain: 'I miei genitori stanno per arrivare.（我父母马上到。）' },
        { q: '5. Fra poco svenisco. → ___ .', a: [['sto per svenire']], hint: 'io + stare per + svenire', explain: 'Sto per svenire.（我快晕倒了。）' },
        { q: '6. Fra poco arriviamo. (noi) → ___ .', a: [['stiamo per arrivare']], hint: 'noi + stare per', explain: 'Stiamo per arrivare.（我们快到了。）' },
        { q: '7. Fra pochi secondi piove. → ___ .', a: [['sta per piovere']], hint: '天气用 sta', explain: 'Sta per piovere.（马上要下雨了。）' },
        { q: '8. Fra pochissimo nevica. → ___ .', a: [['sta per nevicare']], hint: '天气用 sta', explain: 'Sta per nevicare.（马上要下雪了。）' },
        { q: '9. Fra poco vado a letto. (io) → ___ .', a: [['sto per andare a letto']], hint: 'io + stare per + andare', explain: 'Sto per andare a letto.（我马上去睡觉。）' },
        { q: '10. Il sole tramonta fra pochissimo. → Il sole ___ .', a: [['sta per tramontare']], hint: 'stare per + tramontare', explain: 'Il sole sta per tramontare.（太阳马上落山。）' }
      ]
    },
    {
      id: '8-9', type: 'choice', title: '看图说“马上要做”', instruction: `看下面的图：每幅图中的人马上要做什么？选出正确的 stare per + 不定式表达。<div class="ex-pics"><span class="pic-cell"><b>图 1</b><div class="dialog-pic"><img src="${U8_P1}" alt="图1"></div></span><span class="pic-cell"><b>图 2</b><div class="dialog-pic"><img src="${U8_P2}" alt="图2"></div></span><span class="pic-cell"><b>图 3</b><div class="dialog-pic"><img src="${U8_P3}" alt="图3"></div></span><span class="pic-cell"><b>图 4</b><div class="dialog-pic"><img src="${U8_P4}" alt="图4"></div></span><span class="pic-cell"><b>图 5</b><div class="dialog-pic"><img src="${U8_P5}" alt="图5"></div></span><span class="pic-cell"><b>图 6</b><div class="dialog-pic"><img src="${U8_P6}" alt="图6"></div></span><span class="pic-cell"><b>图 7</b><div class="dialog-pic"><img src="${U8_P7}" alt="图7"></div></span><span class="pic-cell"><b>图 8</b><div class="dialog-pic"><img src="${U8_P8}" alt="图8"></div></span></div>`,
      items: [
        { q: `图 1 这个人马上要做什么？（例子：Sta per leggere un libro.）`, options: ['Sta per aprire la finestra', 'Sta per leggere un libro', 'Sta per uscire di casa'], a: 1, explain: '他拿着书：Sta per leggere un libro.（他马上要看书。）' },
        { q: `图 2 这个人马上要做什么？`, options: ['Sta per aprire la finestra', 'Sta per entrare in casa', 'Sta per leggere un libro'], a: 0, explain: '他站在窗边：Sta per aprire la finestra.（他马上要开窗。）' },
        { q: `图 3 这个人马上要做什么？`, options: ['Sta per uscire di casa', 'Sta per mettere lo zucchero', 'Sta per mangiare'], a: 0, explain: '他正穿外套准备出门：Sta per uscire di casa.（他马上要出门。）' },
        { q: `图 4 这两个人马上要做什么？`, options: ['Stanno per mangiare', 'Stanno per bere', 'Stanno per fare una doccia'], a: 0, explain: '两人在餐桌旁摆好食物：Stanno per mangiare.（他们马上要吃饭。）' },
        { q: `图 5 这两个人马上要做什么？`, options: ['Stanno per mangiare', 'Stanno per bere', 'Stanno per entrare in casa'], a: 1, explain: '两人举着杯子：Stanno per bere.（他们马上要喝东西。）' },
        { q: `图 6 这位女士马上要做什么？`, options: ['Sta per fare una doccia', 'Sta per bere', 'Sta per uscire di casa'], a: 0, explain: '她在淋浴间：Sta per fare una doccia.（她马上要洗澡。）' },
        { q: `图 7 这个人马上要做什么？`, options: ['Sta per mettere lo zucchero nel caffè', 'Sta per leggere un libro', 'Sta per aprire la finestra'], a: 0, explain: '他拿着糖罐对着咖啡杯：Sta per mettere lo zucchero nel caffè.（他马上要往咖啡里加糖。）' },
        { q: `图 8 这个人马上要做什么？`, options: ['Sta per uscire di casa', 'Sta per entrare in casa', 'Sta per bere'], a: 1, explain: '他正把钥匙插进门锁进屋：Sta per entrare in casa.（他马上要进门。）' }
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
    },
    {
      id: '9-4', type: 'choice', title: 'Sonia 的短文', instruction: '读短文，为划掉处选出正确的物主形容词。',
      items: [
        { q: 'Mi chiamo Sonia. ___ città mi piace molto, ma ___ sogno è di vivere al mare.', options: ['Le mie / il mio', 'La mia / il mio', 'La mia / la mia'], a: 1, explain: 'città 阴性单数 → la mia；sogno 阳性单数 → il mio。' },
        { q: 'Ho una cara amica a Rimini, Alice. ___ casa non è molto vicina al centro.', options: ['Il mio', 'La sua', 'Le sue'], a: 1, explain: 'casa 阴性单数，指 Alice 的家 → la sua。' },
        { q: 'Quando andiamo a fare spese prendiamo ___ macchina e arriviamo in città.', options: ['il suo', 'le mie', 'la sua'], a: 2, explain: 'macchina 阴性单数，指 Alice 的车 → la sua。' },
        { q: 'Qualche volta porto anche Titto, ___ cane.', options: ['la mia', 'i miei', 'il mio'], a: 2, explain: 'cane 阳性单数 → il mio。' },
        { q: 'Perché ___ vicini di casa non sono contenti quando Titto rimane solo.', options: ['il loro', 'i miei', 'le mie'], a: 1, explain: 'vicini 阳性复数，指“我的邻居们” → i miei。' },
        { q: 'Sono sicura che ___ gatto odia Titto e che ___ vicini fanno di tutto per creare problemi.', options: ['il loro / i miei', 'i loro / le mie', 'il suo / i miei'], a: 0, explain: 'gatto 阳性单数（邻居们的猫）→ il loro；vicini 阳性复数 → i miei。' },
        { q: 'Vado a vivere con ___ amica Alice.', options: ['il mio', 'la mia', 'le mie'], a: 1, explain: 'amica 阴性单数 → la mia。' },
        { q: 'Finalmente io e ___ Titto possiamo vivere tranquilli.', options: ['la mia', 'il mio', 'i miei'], a: 1, explain: 'Titto 是狗，阳性单数 → il mio。' }
      ]
    },
    {
      id: '9-5', type: 'match', title: '补全职业', instruction: '先补全物主形容词，再把句子与对应的职业连起来。',
      pairs: [
        { l: 'Insegno ai vostri figli.', r: 'il maestro' },
        { l: 'Le mie opere sono nei musei.', r: "l'artista" },
        { l: 'Curo il tuo giardino.', r: 'il giardiniere' },
        { l: 'Riparo il motore della vostra macchina.', r: 'il meccanico' },
        { l: 'I nostri pazienti hanno paura di noi.', r: 'i dentisti' },
        { l: 'Preparo le tue medicine.', r: 'la farmacista' },
        { l: 'Le mie mani sono agili.', r: 'la pianista' },
        { l: 'Pubblico i miei libri.', r: 'la scrittrice' }
      ]
    },
    {
      id: '9-6', type: 'choice', title: '城市与地区', instruction: '选出正确的物主形容词，并选出对应的正确答案。',
      items: [
        { q: '___ monumento più famoso è la torre pendente.', options: ['Il suo · Pisa', 'La sua · Pisa', 'Il suo · Roma'], a: 0, explain: 'monumento 阳性单数 → il suo；比萨斜塔在 Pisa。' },
        { q: '___ lingua è il tedesco.', options: ['La loro · austriaci', 'Le loro · austriaci', 'La loro · polacchi'], a: 0, explain: 'lingua 阴性单数 → la loro；说德语的是奥地利人 austriaci。' },
        { q: 'Hai ___ foto sopra.', options: ['il tuo · bancomat', 'la tua · passaporto', 'la tua · codice fiscale'], a: 1, explain: 'foto 阴性单数 → la tua；照片印在护照 passaporto 上。' },
        { q: 'Tiene ___ soldi.', options: ['il nostro · banca', 'i nostri · banca', 'i nostri · scuola'], a: 1, explain: 'soldi 阳性复数 → i nostri；存钱在银行 banca。' },
        { q: '___ università è la più antica del mondo.', options: ['La sua · Bologna', 'Le sue · Bologna', 'La sua · Firenze'], a: 0, explain: 'università 阴性单数 → la sua；博洛尼亚大学最古老。' },
        { q: '___ abitanti parlano italiano e tedesco.', options: ['Le sue · Bolzano', 'I suoi · Bolzano', 'I suoi · Genova'], a: 1, explain: 'abitanti 阳性复数 → i suoi；博尔扎诺 Bolzano 双语。' },
        { q: 'Contiene ___ vestiti.', options: ['le tue · armadio', 'i tuoi · armadio', 'i tuoi · frigorifero'], a: 1, explain: 'vestiti 阳性复数 → i tuoi；装衣服的是衣柜 armadio。' }
      ]
    },
    {
      id: '9-7', type: 'fill', title: 'Lucia 的行李清单', instruction: `Lucia 和丈夫 Lico 去西西里海边度假。按括号里的人称，用正确的物主形容词补全清单。<div class="ex-pics"><span class="pic-cell"><b>Lucia 的行李</b><div class="dialog-pic"><img src="${U9_LUGGAGE}" alt="Lucia 的行李"></div></span></div>`,
      items: [
        { q: `i documenti (di Lucia e Lico) → ___ documenti`, a: [['nostri']], hint: 'di Lucia e Lico = 我们', explain: '两人共有 → i nostri documenti。' },
        { q: 'la prenotazione dell’albergo (di Lucia e Lico) → ___ prenotazione', a: [['nostra']], hint: '阴性单数', explain: 'prenotazione 阴性单数 → la nostra。' },
        { q: 'i biglietti aerei (di Lucia e Lico) → ___ biglietti aerei', a: [['nostri']], hint: '阳性复数', explain: 'biglietti 阳性复数 → i nostri。' },
        { q: 'le valigie (di Lucia e Lico) → ___ valigie', a: [['nostre']], hint: '阴性复数', explain: 'valigie 阴性复数 → le nostre。' },
        { q: 'il costume da bagno (di Lucia) → ___ costume da bagno', a: [['mio']], hint: 'Lucia 自己', explain: 'Lucia 自己 → il mio。' },
        { q: 'il costume da bagno (di Lico) → ___ costume da bagno', a: [['suo']], hint: '丈夫 Lico', explain: 'Lico 的 → il suo。' },
        { q: 'i vestiti (di Lucia) → ___ vestiti', a: [['miei']], hint: '阳性复数', explain: 'i miei vestiti。' },
        { q: 'i vestiti (di Lico) → ___ vestiti', a: [['suoi']], hint: '阳性复数', explain: 'i suoi vestiti。' },
        { q: 'i cosmetici (di Lucia) → ___ cosmetici', a: [['miei']], hint: '阳性复数', explain: 'i miei cosmetici。' },
        { q: 'i sandali nuovi (di Lucia) → ___ sandali nuovi', a: [['miei']], hint: '阳性复数', explain: 'i miei sandali nuovi。' },
        { q: 'le pillole contro il mal di mare (di Lucia) → ___ pillole', a: [['mie']], hint: '阴性复数', explain: 'le mie pillole。' },
        { q: 'l’attrezzatura da sub (di Lico) → ___ attrezzatura da sub', a: [['sua']], hint: '阴性单数', explain: 'attrezzatura 阴性单数 → la sua。' },
        { q: 'i medicinali (di Lico) → ___ medicinali', a: [['suoi']], hint: '阳性复数', explain: 'i suoi medicinali。' },
        { q: 'l’abbronzante (di Lucia e Lico) → ___ abbronzante', a: [['nostro']], hint: '阳性单数', explain: 'il nostro abbronzante。' },
        { q: 'le riviste (di Lucia e Lico) → ___ riviste', a: [['nostre']], hint: '阴性复数', explain: 'le nostre riviste。' }
      ]
    },
    {
      id: '9-8', type: 'choice', title: '一大家庭', instruction: '读短文，回答三个问题。',
      items: [
        { q: 'Paolo 的父亲来自哪里？', options: ['博尔扎诺', '美国', '罗马'], a: 1, explain: 'Nostro padre è americano → 父亲是美国人。' },
        { q: 'Christian 几岁？', options: ['17 岁', '13 岁', '9 岁'], a: 0, explain: '孪生哥哥 Massimo 17 岁，Christian 和他同岁 → 17 岁。' },
        { q: 'Anna 几岁？', options: ['1 岁', '4 岁', '7 岁'], a: 1, explain: 'la prima (Anna) ha 4 anni → Anna 4 岁。' }
      ]
    },
    {
      id: '9-9', type: 'fill', title: 'Mario 的家谱', instruction: `看家谱图，用正确的物主形容词与人名补全句子。<div class="ex-pics"><span class="pic-cell"><b>Mario 的家谱</b><div class="dialog-pic"><img src="${U9_TREE}" alt="Mario 的家谱"></div></span></div>`,
      items: [
        { q: `___ nonna materna si chiama ___ .`, a: [['Sua'], ['Anna']], hint: '外祖母', explain: 'Mario 的外祖母是 Anna（母亲 Milena 的母亲）。' },
        { q: '___ moglie si chiama ___ .', a: [['Sua'], ['Vincenza']], hint: '妻子', explain: 'Mario 的妻子是 Vincenza。' },
        { q: '___ fratello si chiama Sandro.', a: [['Suo']], hint: '兄弟', explain: 'Mario 的兄弟是 Sandro。' },
        { q: '___ nipoti si chiamano ___ , ___ e ___ .', a: [['Suoi'], ['Alberto'], ['Serena'], ['Pietro']], hint: '侄子侄女', explain: 'Sandro 的孩子：Alberto、Serena、Pietro。' },
        { q: '___ genitori si chiamano ___ e ___ .', a: [['Suoi'], ['Oreste'], ['Milena']], hint: '父母', explain: 'Mario 的父母是 Oreste 和 Milena。' },
        { q: '___ figlia si chiama ___ .', a: [['Sua'], ['Cristina']], hint: '女儿', explain: 'Mario 的女儿是 Cristina。' },
        { q: '___ zie si chiamano ___ e ___ .', a: [['Sue'], ['Franca'], ['Giovanna']], hint: '姑姑', explain: 'Oreste 的姐妹 Franca 和 Giovanna。' },
        { q: '___ zio si chiama ___ .', a: [['Suo'], ['Domenico']], hint: '舅舅', explain: 'Milena 的兄弟 Domenico。' },
        { q: '___ cugino si chiama ___ .', a: [['Suo'], ['Gennaro']], hint: '表兄弟', explain: 'Domenico 的儿子 Gennaro。' }
      ]
    },
    {
      id: '9-10', type: 'fill', title: '电话对话', instruction: `看人物图，在对话空格填入正确的物主形容词（单数亲属前可不加冠词）。<div class="person-compare"><div class="person-item"><img class="person-pic" src="${U9_PHONE_A}" alt="电话对话一"><span class="person-name">对话一 · Teresa</span></div><div class="person-item"><img class="person-pic" src="${U9_PHONE_B}" alt="电话对话二"><span class="person-name">对话二 · Bianchi 先生</span></div></div>`,
      items: [
        { q: `对话一：Ciao Teresa, posso parlare con ___ madre? — Mi dispiace, non c’è. È fuori con ___ papà.`, a: [['tua'], ['suo']], hint: '单数亲属前可不加冠词', explain: 'tua madre / suo papà：单数亲属名词前省略冠词。' },
        { q: '对话二：Buongiorno, Giovanni Bianchi è ___ padre? — Sì, vuole parlare con lui?', a: [['tuo']], hint: '尊称 Lei 的语境', explain: 'tuo padre：单数亲属名词前省略冠词。' }
      ]
    },
    {
      id: '9-11', type: 'fill', title: '一位名人（卢克雷齐娅）', instruction: '用正确的物主形容词补全短文（该加冠词时要加，该省略时省略）。',
      items: [
        { q: 'È una donna che vive nel XV secolo, ___ padre è un papa: si chiama Alessandro VI.', a: [['suo']], hint: '单数亲属', explain: 'suo padre：单数亲属前省略冠词。' },
        { q: '___ vita è molto avventurosa.', a: [['La sua']], hint: '阴性单数名词', explain: 'vita 阴性单数 → la sua vita。' },
        { q: 'Ma ___ padre, sempre per ragioni politiche, annulla ___ primo matrimonio.', a: [['suo'], ['il suo']], hint: '亲属 + 一般名词', explain: 'suo padre（省略冠词）；primo matrimonio 一般名词 → il suo。' },
        { q: 'Quando ___ secondo marito muore, assassinato da ___ fratello, si sposa per la terza volta.', a: [['il suo'], ['suo']], hint: 'marito 一般名词；fratello 亲属', explain: 'il suo secondo marito；suo fratello（亲属省略冠词）。' },
        { q: 'Ci sono molti libri che raccontano ___ uso dei veleni e ___ crudeltà, ma sono solo leggende.', a: [["l'uso"], ['la sua']], hint: 'uso 前用定冠词', explain: "l'uso dei veleni（固定搭配，定冠词）；la sua crudeltà。" },
        { q: 'È famosa anche per ___ bellezza e ___ cultura.', a: [['la sua'], ['la sua']], hint: '两个阴性单数', explain: 'la sua bellezza e la sua cultura。' },
        { q: '___ nome è Lucrezia. Conosci ___ cognome?', a: [['Il suo'], ['il suo']], hint: 'nome / cognome 阳性单数', explain: 'Il suo nome… il suo cognome?。' }
      ]
    },
    {
      id: '9-12', type: 'choice', title: '猜出她的姓氏', instruction: '下面 11 句话里只有 6 句物主形容词用法正确。找出这 6 句，把句末的字母按顺序排好，就能拼出上一位名人的姓氏。',
      items: [
        { q: 'I loro figli sono in campeggio.', options: ['B · 正确', 'B · 错误'], a: 0, explain: '正确：i loro figli（loro 带冠词）→ 字母 B。' },
        { q: 'Mio sport preferito è la pallavolo.', options: ['A · 正确', 'A · 错误'], a: 1, explain: '错误：应为 Il mio sport（带形容词时保留冠词）。' },
        { q: 'Anche miei nonni sono in pensione.', options: ['F · 正确', 'F · 错误'], a: 1, explain: '错误：应为 I miei nonni（复数亲属要加冠词）。' },
        { q: 'Il nostro gatto si chiama Mizzi.', options: ['O · 正确', 'O · 错误'], a: 0, explain: '正确：il nostro gatto → 字母 O。' },
        { q: 'Tuoi libri sono sul tavolo.', options: ['N · 正确', 'N · 错误'], a: 1, explain: '错误：应为 I tuoi libri（复数要加冠词）。' },
        { q: 'Mia moglie è bionda.', options: ['R · 正确', 'R · 错误'], a: 0, explain: '正确：单数亲属省略冠词 → 字母 R。' },
        { q: 'Signor Bianchi, Suo figlio dov’è?', options: ['G · 正确', 'G · 错误'], a: 0, explain: '正确：尊称 Suo + 单数亲属省略冠词 → 字母 G。' },
        { q: 'Vostro lavoro è molto interessante.', options: ['E · 正确', 'E · 错误'], a: 1, explain: '错误：应为 Il vostro lavoro（一般名词保留冠词）。' },
        { q: 'Il mio bambino ha 3 anni.', options: ['I · 正确', 'I · 错误'], a: 0, explain: '正确：il mio bambino → 字母 I。' },
        { q: 'Quanto costa tua auto?', options: ['V · 正确', 'V · 错误'], a: 1, explain: '错误：auto 是普通名词，应为 Quanto costa la tua auto?（要加冠词）。' },
        { q: 'I tuoi genitori lavorano in centro?', options: ['A · 正确', 'A · 错误'], a: 0, explain: '正确：i tuoi genitori（复数亲属加冠词）→ 字母 A。' }
      ]
    },
    {
      id: '9-13', type: 'fill', title: '一位特别的人物（加里波第）', instruction: '用正确的物主形容词补全短文（该加冠词时要加，该省略时省略）。',
      items: [
        { q: 'Si chiama Giuseppe Garibaldi e tutti noi italiani conosciamo ___ nome.', a: [['il suo']], hint: 'nome 阳性单数', explain: 'il suo nome。' },
        { q: 'È importante per ___ storia.', a: [['la nostra']], hint: 'noi italiani', explain: 'la nostra storia（我们的历史）。' },
        { q: 'Nasce nel 1807 a Nizza, ma ___ famiglia è italiana.', a: [['la sua']], hint: '阴性单数', explain: 'la sua famiglia。' },
        { q: '___ padre è un capitano navale e lui è il secondo di 6 figli.', a: [['Suo']], hint: '单数亲属', explain: 'Suo padre（省略冠词）。' },
        { q: '___ fratello Angelo diventa console negli Stati Uniti e ___ fratelli lavorano in mare.', a: [['Suo'], ['i suoi']], hint: '单数亲属 / 复数亲属', explain: 'Suo fratello（省略）；i suoi fratelli（复数加冠词）。' },
        { q: 'Noi italiani lo consideriamo ___ padre della patria.', a: [['nostro']], hint: '单数亲属', explain: 'nostro padre della patria（省略冠词）。' },
        { q: 'Dopo ___ partecipazione all’unità d’Italia, offre anche ___ collaborazione.', a: [['la sua'], ['la sua']], hint: '两个阴性单数', explain: 'la sua partecipazione / la sua collaborazione。' },
        { q: 'Ma ___ offerta non è accettata dal governo nordista americano.', a: [['la sua']], hint: '阴性单数', explain: 'la sua offerta。' }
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
    },
    {id:"10-4",type:"choice",title:"选出正确形式与答案",instruction:"选出每句正确的自反动词形式与答案词。把 8 个正确答案的首字母依次连起来，会拼出一个自反动词（谜底见本组最后一题）。",items:[{q:"La gente che <b>si mettono / si mette</b> questo colore può essere sfortunata.",options:["si mette … viola","si mettono … nero","si mette … rosso"],a:0,explain:"La gente 是单数集合名词 → si mette；意大利迷信认为紫色 (viola) 不吉利 → viola。"},{q:"In questa stagione molti italiani vanno al mare e <b>si riposano / ci riposano</b>.",options:["ci riposano … inverno","si riposano … estate","si riposano … autunno"],a:1,explain:"molti italiani 第三人称复数 → si riposano；去海边度假是夏天 → estate。"},{q:"Se (tu) <b>mi sveglio / ti svegli</b> presto la mattina devi usare questo oggetto.",options:["ti svegli … sveglia","mi sveglio … mamma","ti svegli … caffè"],a:0,explain:"tu → ti svegli；早起要用的物品是闹钟 → sveglia。"},{q:"A Natale molti italiani <b>ci divertiamo / si divertono</b> a giocare a questo gioco.",options:["ci divertiamo … scacchi","si divertono … tombola","si divertono … nascondino"],a:1,explain:"molti italiani → si divertono；圣诞节玩的抽签游戏 → tombola。"},{q:"I tifosi di questa squadra <b>ci scontriamo / si scontrano</b> spesso con i tifosi del Milan.",options:["si scontrano … Inter","ci scontriamo … Parma","si scontrano … Roma"],a:0,explain:"i tifosi 第三人称复数 → si scontrano；与米兰有德比之争的是国际米兰 → Inter。"},{q:"Sono buone da mangiare fritte, di solito <b>si trovano / si trova</b> vicino ai laghi.",options:["si trovano … rane","si trova … serpenti","si trovano … galline"],a:0,explain:"主语为复数 → si trovano；油炸且生活在湖边的是青蛙 → rane。"},{q:"Se (noi) <b>vi sentite / ci sentiamo</b> molto male all'improvviso, chiamiamo il Pronto…",options:["vi sentite … Dottore","ci sentiamo … Soccorso","ci sentiamo … Emergenza"],a:1,explain:"noi → ci sentiamo；Pronto Soccorso 是急救电话 → Soccorso。"},{q:"Questa isola <b>si trova / mi trovo</b> davanti a Napoli e vicina a Capri.",options:["mi trovo … Vulcano","si trova … Elba","si trova … Ischia"],a:2,explain:"questa isola 单数第三人称 → si trova；那不勒斯湾、卡普里附近的岛 → Ischia。"},{q:"8 个答案的首字母 v-e-s-t-i-r-s-i 连起来，组成哪个自反动词？",options:["vestirsi（穿衣）","divertirsi（玩乐）","sentirsi（感觉）"],a:0,explain:"viola · estate · sveglia · tombola · Inter · rane · Soccorso · Ischia → vestirsi（给自己穿衣服）。"}]},
    {id:"10-5",type:"fill",title:"《I vitelloni》短文填空",instruction:"把括号里的自反动词变成现在时（注意主语人称）。填完后再猜猜这是费里尼 1953 年的哪部电影（见「猜电影与地点」组）。",items:[{q:"Il film descrive la vita di un gruppo di cinque amici che vivono in una piccola città che ___ sul mare Adriatico: Rimini. (trovarsi)",a:[["si trova"]],hint:"una piccola città → 单数第三人称",explain:"città 单数 → si trova（位于）。"},{q:"La loro vita ___ in un modo tipico per alcuni uomini italiani di quel periodo. (svolgersi)",a:[["si svolge"]],hint:"La loro vita → 单数第三人称",explain:"vita 单数 → si svolge（展开、进行）。"},{q:"Sono tutti coccolati dalla mamma, non ___ a niente. (interessarsi)",a:[["si interessano"]],hint:"Sono tutti → 第三人称复数",explain:"主语 tutti → si interessano（对……感兴趣）。"},{q:"___ tardi la mattina, passano tutto il giorno senza fare nulla. (alzarsi)",a:[["si alzano"]],hint:"主语 loro（五人）→ 复数",explain:"loro → si alzano（起床）。"},{q:"Quindi stanno in gruppo e ___ molto. (divertirsi)",a:[["si divertono"]],hint:"主语 loro → 复数",explain:"loro → si divertono（玩得开心）。"},{q:"___ molti scherzi e giocano come dei bambini. (farsi)",a:[["si fanno"]],hint:"主语 loro → 复数",explain:"loro → si fanno（互相开许多玩笑，farsi scherzi）。"},{q:"Ma quando sono soli ___ e ___. (annoiarsi / intristirsi)",a:[["si annoiano"],["si intristiscono"]],hint:"主语 loro → 复数，两空",explain:"si annoiano（感到无聊）e si intristiscono（变得忧郁）。"},{q:"Nessuno di loro ___ di questo tipo di vita. (vergognarsi)",a:[["si vergogna"]],hint:"Nessuno → 单数第三人称",explain:"nessuno 单数 → si vergogna（感到羞愧）。"},{q:"Anzi, ___ tutti dare i soldi dai genitori. (farsi)",a:[["si fanno"]],hint:"farsi dare = 让人给自己；主语 loro 复数",explain:"si fanno tutti dare i soldi：他们都让父母给钱（farsi + 不定式，使动）。"},{q:"…e quando alla fine uno di loro ___, loro si sentono quasi traditi dall'amico. (sposarsi)",a:[["si sposa"]],hint:"uno di loro → 单数第三人称",explain:"uno → si sposa（结婚）。"},{q:"…loro ___ quasi traditi dall'amico. (sentirsi)",a:[["si sentono"]],hint:"loro → 复数",explain:"loro → si sentono（感到被背叛）。"},{q:"Il regista di questo film ___ Federico Fellini. (chiamarsi)",a:[["si chiama"]],hint:"Il regista → 单数第三人称",explain:"regista 单数 → si chiama（名叫）。"}]},
    {id:"10-6",type:"fill",title:"三封度假邮件",instruction:"用所给自反/相互动词补全三封邮件，再猜猜 Valeria、Anna、Claudia 各自在哪里度假（见「猜电影与地点」组）。",items:[{q:"a) Valeria e Giacomo：Noi ___ moltissimo!（词库：ci divertiamo / ci troviamo / si divertono / si conoscono / si salutano / si travestono）",a:[["ci divertiamo"]],hint:"Noi → ci",explain:"Noi → ci divertiamo（我们玩得很开心）。"},{q:"a) …e la pensione dove ___ è proprio centrale.",a:[["ci troviamo"]],hint:"Noi → ci",explain:"ci troviamo（我们所在的旅馆）。"},{q:"a) Fa freddo ma tutti ___ lo stesso e girano per la città con dei costumi incredibili!",a:[["si divertono"]],hint:"tutti → 复数第三人称",explain:"tutti → si divertono（大家照样玩得开心）。"},{q:"a) Anche se non ___, tutti ___ e ___ insieme!（三空，按顺序填）",a:[["si conoscono"],["si salutano"],["si travestono"]],hint:"「互不认识，但互相打招呼、一起乔装打扮」",explain:"si conoscono（互相认识）→ si salutano（互相问候）→ si travestono（乔装打扮）。"},{q:"b) Anna：La famiglia di Concettà è molto simpatica, tutti ___ sempre di fare i cicceroni!（词库：si offrono / si trova / ti preoccupi / mi innamoro）",a:[["si offrono"]],hint:"tutti → 复数",explain:"si offrono（主动提出），offrirsi di fare qcs。"},{q:"b) …nella bellissima Valle dei Templi che ___ a ovest dell'isola.",a:[["si trova"]],hint:"Valle dei Templi → 单数",explain:"si trova（位于）。"},{q:"b) (tu) Non ___, vero?",a:[["ti preoccupi"]],hint:"tu → ti",explain:"tu → ti preoccupi（别担心）。"},{q:"b) …come sai, io ___ solo di tipi particolari.",a:[["mi innamoro"]],hint:"io → mi",explain:"io → mi innamoro（我只钟情于特别的人）。"},{q:"c) Claudia 的英语老师：Claudia ___ presso una famiglia che abita un po' fuori città.（词库：si trova / si impegna / si sforza / si diverte / vi sentite）",a:[["si trova"]],hint:"Claudia → 单数第三人称",explain:"si trova（住在、待在）。"},{q:"c) …e dice che ___ molto e che è molto contenta della famiglia.",a:[["si impegna"]],hint:"Claudia → 单数",explain:"si impegna（很用功、很投入）。"},{q:"c) So che Claudia ___ di parlare inglese con tutti…",a:[["si sforza"]],hint:"sforzarsi di + 不定式",explain:"si sforza（努力），sforzarsi di fare qcs。"},{q:"c) …e vedo che ___ molto nel corso di lingua.",a:[["si diverte"]],hint:"Claudia → 单数",explain:"si diverte（学得很开心）。"},{q:"c) …visto che Claudia dice che voi ___ quasi ogni giorno.",a:[["vi sentite"]],hint:"voi → vi",explain:"voi → vi sentite（你们几乎每天联系，sentirsi = 互相联络）。"}]},
    {id:"10-7",type:"fill",title:"改写自反形式",instruction:"按示例改写自反代词的位置：<i>Mi voglio lavare</i> → <i>Voglio lavarmi</i>；<i>Sto per incontrarmi con Anna</i> → <i>Mi sto per incontrare con Anna</i>。把代词从动词前移到不定式后（或反过来）。",items:[{q:"Ciao Silvio, scusa ma devo sfogarmi. → Ciao Silvio, scusa ma ___",a:[["mi devo sfogare"]],hint:"后附 → 前附（移到 devo 前）",explain:"devo sfogarmi → mi devo sfogare（我得发泄一下）。"},{q:"Or dice che devo trasferirmi in un altro appartamento. → Or dice che ___",a:[["mi devo trasferire"]],hint:"后附 → 前附",explain:"devo trasferirmi → mi devo trasferire（我得搬去别的公寓）。"},{q:"Perché devo organizzarmi una nuova vita? → Perché ___",a:[["mi devo organizzare"]],hint:"后附 → 前附",explain:"devo organizzarmi → mi devo organizzare（我得安排新生活）。"},{q:"Ma perché non cominci ad abituarti a vivere da solo? → Ma perché non ___",a:[["ti cominci ad abituare"]],hint:"后附 → 前附（移到 cominci 前）",explain:"cominci ad abituarti → ti cominci ad abituare（你开始习惯独居）。"},{q:"Mi devo sfogare con te. → Devo ___",a:[["sfogarmi"]],hint:"前附 → 后附",explain:"mi devo sfogare → devo sfogarmi。"},{q:"Ti vuoi lavare prima di cena? → Vuoi ___",a:[["lavarti"]],hint:"前附 → 后附",explain:"ti vuoi lavare → vuoi lavarti。"}]},
    {id:"10-8",type:"choice",title:"Riflessivo o no?",instruction:"判断该用自反/相互形式，还是普通及物形式（后面有直接宾语时通常不用自反）。",items:[{q:"I ragazzi ___ sempre al bar.",options:["si vedono","vedono"],a:0,explain:"两人在酒吧互相碰面 → 相互动词 si vedono。"},{q:"Quando vanno al bar, ___ sempre molta gente.",options:["si vedono","vedono"],a:1,explain:"vedono molta gente：molta gente 是直接宾语 → 普通及物 vedono（看见很多人）。"},{q:"Il cane ___ la gamba e fa la pipì.",options:["si alza","alza"],a:1,explain:"alza la gamba：la gamba 是宾语 → 普通及物 alza（抬起腿）。"},{q:"Mio zio ___ sempre alle 6:00 per portare il cane fuori.",options:["si alza","alza"],a:0,explain:"没有宾语，动作回到自己身上 → si alza（起床）。"},{q:"Quando parla, Franco riesce ad ___ tutti.",options:["annoiarsi","annoiare"],a:1,explain:"annoiare tutti：tutti 是宾语 → 普通及物 annoiare（让所有人无聊）。"},{q:"Quando vado all'opera ___ da morire.",options:["mi annoio","annoio"],a:0,explain:"没有宾语，自己感到无聊 → mi annoio。"},{q:"Sandra e Amelia domani ___ da fratelli.",options:["incontrano","si incontrano"],a:1,explain:"两人互相见面 → si incontrano。"},{q:"Andrea e Maria ___ ogni martedì in piscina.",options:["incontrano","si incontrano"],a:1,explain:"两人相约碰面 → si incontrano。"},{q:"La mamma ___ i figli per il pranzo.",options:["si chiama","chiama"],a:1,explain:"chiama i figli：i figli 是宾语 → 普通及物 chiama（叫孩子们吃饭）。"},{q:"Mia madre ___ Milena.",options:["si chiama","chiama"],a:0,explain:"没有宾语，主语自己叫这个名字 → si chiama（名叫）。"}]},
    {id:"10-9",type:"fill",title:"作息错位的一对",instruction:"Stefania 是市中心中学的体育老师，Jacopo 是大学图书馆职员。按示例把动词改写成第三人称单数现在时（自反动词带 si，普通动词直接变位）：<i>svegliarsi → si sveglia</i>，<i>prendere → prende</i>。",items:[{q:"Stefania · (alzarsi) ___",a:[["si alza"]],explain:"alzarsi → si alza。"},{q:"Stefania · (prepararsi per uscire e andare a correre nel parco) ___",a:[["si prepara per uscire e andare a correre nel parco"]],explain:"prepararsi → si prepara。"},{q:"Stefania · (tornare a casa) ___",a:[["torna a casa"]],explain:"tornare 非自反 → torna。"},{q:"Stefania · (farsi la doccia) ___",a:[["si fa la doccia"]],explain:"farsi → si fa。"},{q:"Stefania · (vestirsi) ___",a:[["si veste"]],explain:"vestirsi → si veste。"},{q:"Stefania · (truccarsi) ___",a:[["si trucca"]],explain:"truccarsi → si trucca。"},{q:"Stefania · (pettinarsi) ___",a:[["si pettina"]],explain:"pettinarsi → si pettina。"},{q:"Stefania · (prendere la bici) ___",a:[["prende la bici"]],explain:"prendere 非自反 → prende。"},{q:"Stefania · (arrivare a scuola) ___",a:[["arriva a scuola"]],explain:"arrivare → arriva。"},{q:"Stefania · (ritornare a casa nel pomeriggio) ___",a:[["ritorna a casa nel pomeriggio"]],explain:"ritornare → ritorna。"},{q:"Stefania · (fare un po' di pulizie) ___",a:[["fa un po' di pulizie"]],explain:"fare → fa。"},{q:"Stefania · (incontrarsi con le amiche del pilates) ___",a:[["si incontra con le amiche del pilates"]],explain:"incontrarsi → si incontra。"},{q:"Stefania · (tornare a casa per cena) ___",a:[["torna a casa per cena"]],explain:"tornare → torna。"},{q:"Stefania · (cenare con Jacopo) ___",a:[["cena con Jacopo"]],explain:"cenare → cena。"},{q:"Stefania · (andare a letto presto e addormentarsi quasi subito) ___",a:[["va a letto presto e si addormenta quasi subito"]],explain:"andare → va；addormentarsi → si addormenta。"},{q:"Jacopo · (innervosirsi un po' perché è presto) ___",a:[["si innervosisce un po' perché è presto"]],explain:"innervosirsi → si innervosisce。"},{q:"Jacopo · (riaddormentarsi) ___",a:[["si riaddormenta"]],explain:"riaddormentarsi → si riaddormenta。"},{q:"Jacopo · (alzarsi alle 7) ___",a:[["si alza alle 7"]],explain:"alzarsi → si alza。"},{q:"Jacopo · (farsi un caffè e fumarsi una sigaretta) ___",a:[["si fa un caffè e si fuma una sigaretta"]],explain:"farsi → si fa；fumarsi → si fuma。"},{q:"Jacopo · (lavarsi e prepararsi per uscire) ___",a:[["si lava e si prepara per uscire"]],explain:"lavarsi → si lava；prepararsi → si prepara。"},{q:"Jacopo · (prendere il motorino per andare al lavoro) ___",a:[["prende il motorino per andare al lavoro"]],explain:"prendere → prende。"},{q:"Jacopo · (lavorare fino alle 18) ___",a:[["lavora fino alle 18"]],explain:"lavorare → lavora。"},{q:"Jacopo · (andare a casa) ___",a:[["va a casa"]],explain:"andare → va。"},{q:"Jacopo · (rilassarsi davanti alla tv) ___",a:[["si rilassa davanti alla tv"]],explain:"rilassarsi → si rilassa。"},{q:"Jacopo · (preparare la cena per sé e Stefania) ___",a:[["prepara la cena per sé e Stefania"]],explain:"preparare → prepara。"},{q:"Jacopo · (cenare con Stefania) ___",a:[["cena con Stefania"]],explain:"cenare → cena。"},{q:"Jacopo · (uscire con amici) ___",a:[["esce con amici"]],explain:"uscire → esce。"},{q:"Jacopo · (tornare a casa tardi) ___",a:[["torna a casa tardi"]],explain:"tornare → torna。"},{q:"Jacopo · (fare attenzione a non svegliare Stefania) ___",a:[["fa attenzione a non svegliare Stefania"]],explain:"fare → fa。"},{q:"Jacopo · (addormentarsi verso l'una di notte) ___",a:[["si addormenta verso l'una di notte"]],explain:"addormentarsi → si addormenta。"}]},
    {id:"10-10",type:"choice",title:"猜电影与度假地点",instruction:"根据前面短文与邮件的线索，猜出电影名和三位度假者的所在地。",items:[{q:"题2 中费里尼（Federico Fellini）1953 年执导、讲五个年轻人生活的电影是？",options:["La dolce vita","I vitelloni","Amarcord"],a:1,explain:"I vitelloni《浪荡儿》（1953），讲里米尼五个无所事事的青年；另两部是《甜蜜的生活》(1960) 与《我记得》(1973)。"},{q:"题3 a 中 Valeria 和 Giacomo 提到面具、贡多拉、狂欢节，他们在哪？",options:["Venezia（威尼斯）","Firenze（佛罗伦萨）","Roma（罗马）"],a:0,explain:"maschere、gondole、battelli、costumi → 威尼斯狂欢节。"},{q:"题3 b 中 Anna 提到 Valle dei Templi、Taormina 和 Etna，她在哪？",options:["Sicilia（西西里）","Toscana（托斯卡纳）","Puglia（普利亚）"],a:0,explain:"神殿谷（阿格里真托）、陶尔米纳、埃特纳火山都在西西里岛。"},{q:"题3 c 中 Claudia 去 Hyde Park、Portobello Road 上英语课，她在哪？",options:["Londra（伦敦）","Parigi（巴黎）","Dublino（都柏林）"],a:0,explain:"Hyde Park、Portobello Road、college → 伦敦。"}]},
    {id:"10-11",type:"fill",title:"Risolvi il cruciverba（填字游戏）",instruction:`<div class="crossword-pic"><img src="${U10_CROSS}" alt="填字游戏网格"></div>根据下面的横排（Orizzontali）与竖排（Verticali）线索填字，边填边对照网格。`,items:[{q:"横向 1. Che barba! Durante le lezioni di latino noi ___ sempre moltissimo!",a:[["ci annoiamo"]],explain:"noi → ci annoiamo（我们无聊得要命）。"},{q:"横向 5. La sigla della città di Asti.（阿斯蒂车牌缩写） ___",a:[["AT"]],explain:"Asti 的缩写是 AT。"},{q:"横向 8. La città toscana del famoso Palio. ___",a:[["SIENA"]],explain:"锡耶纳 (Siena) 的派力奥赛马节。"},{q:"横向 9. Il matrimonio di Lucia è domani. ___ con Carlo nella chiesa del paese.",a:[["Si sposa"]],explain:"Lucia 单数 → si sposa（结婚）。"},{q:"横向 13. L'opposto dell'est. ___",a:[["OVEST"]],explain:"est（东）的反义词 → ovest（西）。"},{q:"横向 15. Oggi studio ___ biblioteca.",a:[["IN"]],explain:"studio in biblioteca（在图书馆学习）。"},{q:"横向 17. L'articolo determinativo per \"stazione\". ___",a:[["LA"]],explain:"stazione 阴性单数 → la。"},{q:"横向 19. Serena ___ sempre di artisti. Ora è innamorata di un pittore.",a:[["si innamora"]],explain:"Serena 单数 → si innamora（爱上）。"},{q:"横向 21. L'abbreviazione di \"eccetera\". ___",a:[["ECC"]],explain:"eccetera 缩写为 ecc.。"},{q:"横向 22. Roberto va a lavorare oggi, perché ___ molto meglio di ieri. Il mal di stomaco è passato.",a:[["si sente"]],explain:"Roberto 单数 → si sente（感觉）。"},{q:"横向 24. Dopo la cena tutti ___ da tavola e vanno a guardare la TV.",a:[["si alzano"]],explain:"tutti → si alzano（起身离席）。"},{q:"横向 25. Il nome del poeta Alighieri. ___",a:[["DANTE"]],explain:"Dante Alighieri（但丁）。"},{q:"横向 26. Giovanna ___ i capelli tutte le sere prima di andare a dormire.",a:[["si pettina"]],explain:"Giovanna → si pettina（梳头）。"},{q:"竖向 1. Il posto dove abito. ___",a:[["CASA"]],explain:"casa（家）。"},{q:"竖向 2. I genitori dei miei genitori. ___",a:[["NONNI"]],explain:"nonni（祖父母）。"},{q:"竖向 4. Durante la settimana io ___ sempre prestissimo, alle 5:30 di mattina!",a:[["mi sveglio"]],explain:"io → mi sveglio（醒来）。"},{q:"竖向 6. Oggi sei nervosissimo! (Arrabbiarsi) ___ sempre!",a:[["Ti arrabbi"]],explain:"tu → ti arrabbi（发火）。"},{q:"竖向 7. Il contrario di \"sì\". ___",a:[["NO"]],explain:"sì 的反义词 → no。"},{q:"竖向 10. La sigla della città di Pisa. ___",a:[["PI"]],explain:"Pisa 的缩写是 PI。"},{q:"竖向 12. Il maschile di \"lei\". ___",a:[["LUI"]],explain:"lei（她）的阳性 → lui（他）。"},{q:"竖向 14. Manuela e Laura ___ con ombrello, rossetto e maschera.",a:[["si truccano"]],explain:"两人复数 → si truccano（化妆打扮）。"},{q:"竖向 15. L'articolo determinativo per \"cuore\". ___",a:[["IL"]],explain:"cuore 阳性单数 → il。"},{q:"竖向 16. L'articolo indeterminativo per \"regola\". ___",a:[["UNA"]],explain:"regola 阴性单数 → una。"},{q:"竖向 18. Oggi ho la febbre. Non ___ bene.",a:[["mi sento"]],explain:"io → mi sento（感觉）。"},{q:"竖向 19. L'Italia ha la forma di uno ___.",a:[["STIVALE"]],explain:"意大利形似一只靴子 (stivale)。"},{q:"竖向 20. La capitale d'Italia. ___",a:[["ROMA"]],explain:"意大利首都罗马。"},{q:"竖向 26. Il contrario di \"giù\". ___",a:[["SU"]],explain:"giù（下）的反义词 → su（上）。"},{q:"竖向 27. Il fiume più lungo d'Italia. ___",a:[["PO"]],explain:"意大利最长的河是波河 (Po)。"}]}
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
    },
    {id:"11-4",type:"choice",title:"选出正确的动词形式",instruction:"判断该用无人称 <i>si</i> 形式，还是与明确主语一致的人称形式。",items:[{q:"In Italia ___ in vacanza ad agosto.",options:["va","si va"],a:1,explain:"泛指「人们」八月去度假，无明确主语 → 无人称 si va。"},{q:"Quando usciamo con la macchina, non ___ mai alcolici.",options:["beviamo","si beve"],a:0,explain:"主语是我们（usciamo）→ beviamo，不是无人称。"},{q:"Con gli occhiali ___ meglio.",options:["si vede","vede"],a:0,explain:"泛指「戴眼镜看得更清楚」→ 无人称 si vede。"},{q:"La mia famiglia di solito ___ a mezzogiorno.",options:["si mangia","mangia"],a:1,explain:"la mia famiglia 是明确主语（家人吃午饭），非「互相吃」→ mangia。"},{q:"Quando piove ___ bene in casa.",options:["stanno","si sta"],a:1,explain:"泛指「下雨时待在家里舒服」→ 无人称 si sta。"},{q:"Quando fa troppo caldo ___ male.",options:["si lavora","lavora"],a:0,explain:"泛指「太热时工作难受」→ 无人称 si lavora。"},{q:"Aldo e Claudia oggi ___ a ballare.",options:["si va","vanno"],a:1,explain:"明确主语 Aldo e Claudia（复数）→ vanno。"},{q:"Se si fa sport ___ meglio.",options:["vive","si vive"],a:1,explain:"与前半句 si fa 呼应，泛指「运动活得更好」→ si vive。"},{q:"Quando si va in chiesa normalmente ___.",options:["si prega","prego"],a:0,explain:"泛指「去教堂通常祈祷」→ 无人称 si prega。"}]},
    {id:"11-5",type:"choice",title:"做这些动作时我们在哪里？",instruction:"把动词改成无人称形式，并猜出在哪儿做这些事。示例：leggere, parlare a voce bassa, studiare → <i>Si legge, si parla a voce bassa, si studia: in biblioteca.</i>",items:[{q:"parlare a voce alta, ballare, bere → <i>Si parla, si balla, si beve</i>：在哪儿？",options:["in discoteca","in biblioteca","in montagna","a letto"],a:0,explain:"大声说话、跳舞、喝酒 → 迪斯科舞厅 in discoteca。"},{q:"faticare, diventare forti, sudare → <i>Si fatica, si diventa forti, si suda</i>：在哪儿？",options:["al parco","in palestra","allo stadio","a scuola"],a:1,explain:"出力、变强壮、出汗 → 健身房 in palestra。"},{q:"dormire, riposare, sognare → <i>Si dorme, si riposa, si sogna</i>：在哪儿？",options:["a letto","in discoteca","all'ippodromo","al parco"],a:0,explain:"睡觉、休息、做梦 → 床上 a letto。"},{q:"giocare, scommettere, vincere, perdere → <i>Si gioca, si scommette, si vince, si perde</i>：在哪儿？",options:["in palestra","a scuola","all'ippodromo","in biblioteca"],a:2,explain:"下注、输赢 → 赛马场 all'ippodromo。"},{q:"camminare, passeggiare, portare il cane → <i>Si cammina, si passeggia, si porta il cane</i>：在哪儿？",options:["al parco","a letto","in discoteca","allo stadio"],a:0,explain:"散步、遛狗 → 公园 al parco。"},{q:"sciare, camminare, giocare con la neve → <i>Si scia, si cammina, si gioca con la neve</i>：在哪儿？",options:["al mare","in montagna","in biblioteca","in palestra"],a:1,explain:"滑雪、玩雪 → 山里 in montagna。"},{q:"studiare, imparare, leggere → <i>Si studia, si impara, si legge</i>：在哪儿？",options:["all'ippodromo","in discoteca","a scuola","a letto"],a:2,explain:"学习、读书（有老师授课）→ 学校 a scuola；示例的 in biblioteca 是自习阅读。"},{q:"tifare per la squadra preferita, urlare, andare con gli amici → <i>Si tifa, si urla, si va con gli amici</i>：在哪儿？",options:["in biblioteca","allo stadio","a letto","in palestra"],a:1,explain:"为球队加油、欢呼 → 体育场 allo stadio。"}]},
    {id:"11-6",type:"choice",title:"意大利的四季（Le quattro stagioni）",instruction:"把动作改成无人称形式，并归入对应的季节。示例（primavera）：<i>Si comincia a uscire per fare delle passeggiate.</i>",items:[{q:"andare al mare → <i>Si va al mare</i>：属于哪个季节？",options:["primavera","estate","autunno","inverno"],a:1,explain:"去海边 → 夏天 estate。"},{q:"fuggire dal caldo della città → <i>Si fugge dal caldo della città</i>：属于哪个季节？",options:["estate","autunno","inverno","primavera"],a:0,explain:"躲避城市酷暑 → 夏天 estate。"},{q:"finire di andare a scuola → <i>Si finisce di andare a scuola</i>：属于哪个季节？",options:["inverno","primavera","estate","autunno"],a:2,explain:"学期结束放暑假 → 夏初 estate。"},{q:"cucinare con i funghi → <i>Si cucina con i funghi</i>：属于哪个季节？",options:["autunno","estate","inverno","primavera"],a:0,explain:"采蘑菇、做蘑菇料理 → 秋天 autunno。"},{q:"cominciare ad andare a scuola → <i>Si comincia ad andare a scuola</i>：属于哪个季节？",options:["estate","primavera","inverno","autunno"],a:3,explain:"九月开学 → 秋天 autunno。"},{q:"andare a sciare → <i>Si va a sciare</i>：属于哪个季节？",options:["inverno","autunno","estate","primavera"],a:0,explain:"滑雪 → 冬天 inverno。"},{q:"stare in casa con il riscaldamento acceso → <i>Si sta in casa con il riscaldamento acceso</i>：属于哪个季节？",options:["primavera","estate","inverno","autunno"],a:2,explain:"开暖气待在家 → 冬天 inverno。"},{q:"andare alle feste di Carnevale → <i>Si va alle feste di Carnevale</i>：属于哪个季节？",options:["inverno","estate","primavera","autunno"],a:0,explain:"狂欢节在二三月 → 冬天 inverno。"},{q:"stare insieme per festeggiare il Natale → <i>Si sta insieme per festeggiare il Natale</i>：属于哪个季节？",options:["autunno","inverno","primavera","estate"],a:1,explain:"圣诞节在十二月 → 冬天 inverno。"},{q:"andare alle feste di Capodanno → <i>Si va alle feste di Capodanno</i>：属于哪个季节？",options:["inverno","primavera","estate","autunno"],a:0,explain:"跨年夜十二月三十一日 → 冬天 inverno。"},{q:"cucinare per il pranzo di Pasqua → <i>Si cucina per il pranzo di Pasqua</i>：属于哪个季节？",options:["autunno","inverno","primavera","estate"],a:2,explain:"复活节在三四月 → 春天 primavera。"},{q:"andare in campagna a fare un picnic → <i>Si va in campagna a fare un picnic</i>：属于哪个季节？",options:["inverno","autunno","primavera","estate"],a:2,explain:"春游野餐 → 春天 primavera（天气转暖、草木发芽）。"}]},
    {id:"11-7",type:"choice",title:"如果……该怎么办？（Che si fa se...?）",instruction:"选出符合情境的自反动词，注意无人称自反 <i>si</i> + 变位 + <i>ci si</i> 结构。示例：avere mal di denti → <i>lamentarsi</i> → Se si ha mal di denti, ci si lamenta.",items:[{q:"guardare un film comico → 该怎么选？",options:["divertirsi","lamentarsi","allenarsi molto"],a:0,explain:"看喜剧片 → 开心 Si guarda un film comico, ci si diverte.。"},{q:"bere troppo → 该怎么选？",options:["vestirsi eleganti","sentirsi male","lavarsi"],a:1,explain:"喝太多 → 难受 Se si beve troppo, ci si sente male.。"},{q:"essere invitato a una festa formale → 该怎么选？",options:["vestirsi eleganti","divertirsi","lamentarsi"],a:0,explain:"受邀参加正式聚会 → 穿得讲究 Se si è invitati a una festa formale, ci si veste eleganti.。"},{q:"volere vincere in uno sport → 该怎么选？",options:["sentirsi male","lavarsi","allenarsi molto"],a:2,explain:"想赢比赛 → 刻苦训练 Se si vuole vincere in uno sport, ci si allena molto.。"},{q:"essere sporco → 该怎么选？",options:["lavarsi","allenarsi molto","vestirsi eleganti"],a:0,explain:"脏了 → 洗澡 Se si è sporchi, ci si lava.。"}]},
    {id:"11-8",type:"fill",title:"用这些物品做什么？（Cosa si fa con questi oggetti?）",instruction:"看每题的物品小图，用所给动词的无人称形式（si / ci si + 变位）写出动作。示例：Con il coltello（刀）→ <i>Si taglia il pane.</i>　词库：scrivere · viaggiare · tenersi aggiornati · tenersi svelti · tagliare il pane · entrare a teatro · mangiare · tagliare la carta · comunicare · vedere meglio · ripararsi dalla pioggia",items:[{q:"<img class=\"obj-pic\" src=\"assets/img/u11_obj1.png\" alt=\"剪刀\">Con le forbici：___",a:[["Si taglia la carta"]],hint:"tagliare la carta（剪纸）",explain:"剪刀剪纸 → Si taglia la carta.。"},{q:"<img class=\"obj-pic\" src=\"assets/img/u11_obj2.png\" alt=\"叉子\">Con la forchetta：___",a:[["Si mangia"]],hint:"mangiare（吃）",explain:"叉子吃东西 → Si mangia.。"},{q:"<img class=\"obj-pic\" src=\"assets/img/u11_obj3.png\" alt=\"钢笔\">Con la penna：___",a:[["Si scrive"]],hint:"scrivere（写）",explain:"钢笔写字 → Si scrive.。"},{q:"<img class=\"obj-pic\" src=\"assets/img/u11_obj4.png\" alt=\"雨伞\">Con l'ombrello：___",a:[["Ci si ripara dalla pioggia"]],hint:"ripararsi dalla pioggia（避雨，自反）",explain:"雨伞避雨 → Ci si ripara dalla pioggia.。"},{q:"<img class=\"obj-pic\" src=\"assets/img/u11_obj5.png\" alt=\"电话\">Con il telefono：___",a:[["Si comunica"]],hint:"comunicare（联络）",explain:"电话联络 → Si comunica.。"},{q:"<img class=\"obj-pic\" src=\"assets/img/u11_obj6.png\" alt=\"眼镜\">Con gli occhiali：___",a:[["Si vede meglio"]],hint:"vedere meglio（看得更清）",explain:"眼镜看得更清 → Si vede meglio.。"},{q:"<img class=\"obj-pic\" src=\"assets/img/u11_obj7.png\" alt=\"报纸\">Con il giornale：___",a:[["Ci si tiene aggiornati"]],hint:"tenersi aggiornati（了解时事，自反）",explain:"报纸了解时事 → Ci si tiene aggiornati.。"},{q:"<img class=\"obj-pic\" src=\"assets/img/u11_obj8.png\" alt=\"车票\">Con il biglietto：___",a:[["Si entra a teatro"]],hint:"entrare a teatro（进剧院）",explain:"凭票进剧院 → Si entra a teatro.。"},{q:"<img class=\"obj-pic\" src=\"assets/img/u11_obj9.png\" alt=\"汽车\">Con la macchina：___",a:[["Si viaggia"]],hint:"viaggiare（出行）",explain:"开车出行 → Si viaggia.。"},{q:"<img class=\"obj-pic\" src=\"assets/img/u11_obj10.png\" alt=\"咖啡\">Con il caffè：___",a:[["Ci si tiene svelti"]],hint:"tenersi svelti（提神，自反）",explain:"咖啡提神 → Ci si tiene svelti.。"}]},
    {id:"11-9",type:"fill",title:"无人称还是人称？（Impersonale o non impersonale）",instruction:"有明确主语用人称变位，泛指「人们」用无人称 si（自反动词无人称为 ci si）。示例：Oggi Paolo (andare) <i>va</i> al mare.／D'estate (andare) <i>si va</i> al mare.",items:[{q:"Oggi Paolo (andare) ___ al mare.",a:[["va"]],hint:"Oggi Paolo → 明确单数主语",explain:"Paolo 今天去海边 → va。"},{q:"D'estate (andare) ___ al mare.",a:[["si va"]],hint:"D'estate 泛指夏天人们 → 无人称",explain:"夏天（人们）去海边 → si va。"},{q:"Anna la sera (uscire) ___ spesso con gli amici.",a:[["esce"]],hint:"Anna → 明确单数主语",explain:"Anna 晚上常和朋友出去 → esce。"},{q:"D'estate nei posti di vacanza (uscire) ___ tutte le sere e (andare) ___ a dormire tardi.",a:[["si esce"],["si va"]],hint:"泛指度假地的人们，两空均无人称",explain:"夏天在度假地每晚（人们）出门、晚睡 → si esce / si va。"},{q:"I Rossi (andare) ___ a dormire verso le 10.",a:[["vanno"]],hint:"I Rossi → 明确复数主语",explain:"罗西一家十点左右睡觉 → vanno。"},{q:"Quando vado a sciare (alzarsi) ___ presto.",a:[["mi alzo"]],hint:"主语是「我」（vado）→ 第一人称自反",explain:"我去滑雪时起得早 → mi alzo。"},{q:"Quando si va a sciare, (alzarsi) ___ presto.",a:[["ci si alza"]],hint:"前半句 si va 是无称 → 无人称自反 ci si",explain:"（人们）去滑雪时起得早 → ci si alza。"},{q:"Quando io e mia moglie andiamo da Paolo (annoiarsi) ___ sempre a morte.",a:[["ci annoiamo"]],hint:"io e mia moglie → 第一人称复数",explain:"我和妻子去 Paolo 家总无聊得要死 → ci annoiamo。"},{q:"Ad andare in vacanza da soli (annoiarsi) ___.",a:[["ci si annoia"]],hint:"泛指「独自度假（的人）」→ 无人称自反",explain:"独自度假会觉得无聊 → ci si annoia。"},{q:"Quando si lavora con il caldo (stancarsi) ___ di più.",a:[["ci si stanca"]],hint:"前半句 si lavora 无人称 → ci si",explain:"天热工作时（人们）更累 → ci si stanca。"},{q:"Con il suo lavoro Carlo (stancarsi) ___ molto.",a:[["si stanca"]],hint:"Carlo → 明确单数主语，非互相 → si",explain:"Carlo 因工作很累 → si stanca。"}]}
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
,
    {"id":"12-4","type":"choice","title":"情绪与原因","instruction":"看人物表情，选出每个人情绪状态的原因（如示例：Giulia è stanca → c）。选项 a–f 为六个原因。","items":[{"q":"<img class=\"expr-face\" src=\"assets/img/u12_p1.png\" alt=\"Giulia\">Giulia è stanca perché…（示例）","options":["a. ha dimenticato le chiavi di casa e ha dovuto chiamare i pompieri per entrare.","b. hanno appena saputo che le loro amiche tedesche sono tornate in Germania.","c. ha lavorato troppo e non è ancora andata a casa.","d. ha passato l'esame ed è finalmente diventata avvocata.","e. si sono sposati oggi e la festa del matrimonio è durata tanto.","f. sono partite per le vacanze e hanno dimenticato di spegnere il gas."],"a":2,"explain":"Giulia 累是因为工作太多还没回家 → c. ha lavorato troppo e non è ancora andata a casa."},{"q":"<img class=\"expr-face\" src=\"assets/img/u12_p2.png\" alt=\"Carlo e Gianni\">Carlo e Gianni sono tristi perché…","options":["a. ha dimenticato le chiavi di casa e ha dovuto chiamare i pompieri per entrare.","b. hanno appena saputo che le loro amiche tedesche sono tornate in Germania.","c. ha lavorato troppo e non è ancora andata a casa.","d. ha passato l'esame ed è finalmente diventata avvocata.","e. si sono sposati oggi e la festa del matrimonio è durata tanto.","f. sono partite per le vacanze e hanno dimenticato di spegnere il gas."],"a":1,"explain":"两人难过是因为德国女友回德国了 → b. hanno appena saputo che le loro amiche tedesche sono tornate in Germania."},{"q":"<img class=\"expr-face\" src=\"assets/img/u12_p3.png\" alt=\"Paola e Gigi\">Paola e Gigi sono stanchi perché…","options":["a. ha dimenticato le chiavi di casa e ha dovuto chiamare i pompieri per entrare.","b. hanno appena saputo che le loro amiche tedesche sono tornate in Germania.","c. ha lavorato troppo e non è ancora andata a casa.","d. ha passato l'esame ed è finalmente diventata avvocata.","e. si sono sposati oggi e la festa del matrimonio è durata tanto.","f. sono partite per le vacanze e hanno dimenticato di spegnere il gas."],"a":4,"explain":"两人累是因为今天结婚、婚宴太久 → e. si sono sposati oggi e la festa del matrimonio è durata tanto."},{"q":"<img class=\"expr-face\" src=\"assets/img/u12_p4.png\" alt=\"Serena e Marta\">Serena e Marta sono nervose perché…","options":["a. ha dimenticato le chiavi di casa e ha dovuto chiamare i pompieri per entrare.","b. hanno appena saputo che le loro amiche tedesche sono tornate in Germania.","c. ha lavorato troppo e non è ancora andata a casa.","d. ha passato l'esame ed è finalmente diventata avvocata.","e. si sono sposati oggi e la festa del matrimonio è durata tanto.","f. sono partite per le vacanze e hanno dimenticato di spegnere il gas."],"a":5,"explain":"两人紧张是因为度假忘了关煤气 → f. sono partite per le vacanze e hanno dimenticato di spegnere il gas."},{"q":"<img class=\"expr-face\" src=\"assets/img/u12_p5.png\" alt=\"Sergio\">Sergio è arrabbiato perché…","options":["a. ha dimenticato le chiavi di casa e ha dovuto chiamare i pompieri per entrare.","b. hanno appena saputo che le loro amiche tedesche sono tornate in Germania.","c. ha lavorato troppo e non è ancora andata a casa.","d. ha passato l'esame ed è finalmente diventata avvocata.","e. si sono sposati oggi e la festa del matrimonio è durata tanto.","f. sono partite per le vacanze e hanno dimenticato di spegnere il gas."],"a":0,"explain":"他生气是因为忘了带家门钥匙、不得不叫消防员 → a. ha dimenticato le chiavi di casa e ha dovuto chiamare i pompieri per entrare."},{"q":"<img class=\"expr-face\" src=\"assets/img/u12_p6.png\" alt=\"Anna\">Anna è felice perché…","options":["a. ha dimenticato le chiavi di casa e ha dovuto chiamare i pompieri per entrare.","b. hanno appena saputo che le loro amiche tedesche sono tornate in Germania.","c. ha lavorato troppo e non è ancora andata a casa.","d. ha passato l'esame ed è finalmente diventata avvocata.","e. si sono sposati oggi e la festa del matrimonio è durata tanto.","f. sono partite per le vacanze e hanno dimenticato di spegnere il gas."],"a":3,"explain":"她开心是因为通过考试、终于成了律师 → d. ha passato l'esame ed è finalmente diventata avvocata."}]},
    {"id":"12-5","type":"fill","title":"补全助动词","instruction":"按括号中给出的主语，用 avere 或 essere 的正确变位补全近过去时（主语多为 io，注意最后一轮是 io e Amelia → noi）。","items":[{"q":"Ieri (io / avere) ___ comprato una nuova auto.","a":[["ho"]],"hint":"io + avere","explain":"ho comprato（我买了一辆新车）。"},{"q":"Appena (avere) ___ ritirato la macchina, (essere) ___ partito subito e (essere) ___ andato a fare un giro in campagna.","a":[["ho"],["sono"],["sono"]],"hint":"主语仍是 io；andare/partire 用 essere","explain":"ho ritirato · sono partito · sono andato。"},{"q":"Purtroppo, la benzina (essere) ___ finita quando (io / essere) ___ arrivato in aperta campagna.","a":[["è"],["sono"]],"hint":"la benzina 单数第三人称；io","explain":"la benzina è finita（油用完了）· sono arrivato。"},{"q":"Così, (avere) ___ dovuto lasciare la macchina e fare l'autostop.","a":[["ho"]],"hint":"io + avere","explain":"ho dovuto（我不得不）后接不定式 lasciare。"},{"q":"(Essere) ___ passati tre ragazzi che mi (avere) ___ portato fino in città.","a":[["sono"],["hanno"]],"hint":"tre ragazzi 复数第三人称","explain":"sono passati tre ragazzi（三个小伙子路过）· hanno portato（他们把我带到城里）。"},{"q":"Quando (essere) ___ arrivato a casa, (avere) ___ telefonato alla mia ragazza, Amelia, che (essere) ___ venuta a prendermi con la sua macchina.","a":[["sono"],["ho"],["è"]],"hint":"io / io / Amelia","explain":"sono arrivato · ho telefonato · è venuta（Amelia 阴性单数 → è venuta）。"},{"q":"Poi (essere) ___ andati insieme a comprare la benzina e (essere) ___ andati a prendere la mia macchina. Che brutto inizio!","a":[["siamo"],["siamo"]],"hint":"io e Amelia → noi","explain":"siamo andati（我们一起去）· siamo andati（andati 阳性复数，男女混合）。"}]},
    {"id":"12-6","type":"fill","title":"过去分词填空","instruction":"把括号中动词的过去分词填入（助动词已给出）。填完后猜猜这位著名科学家是谁——他的姓氏可由下一组字母谜拼出。","items":[{"q":"Si chiama Guglielmo, è (diventare) ___ famoso come scienziato e inventore. Fra il 1800 e il 1900 ha (studiare) ___ l'elettromagnetismo e ha (inventare) ___ la radio.","a":[["diventato"],["studiato"],["inventato"]],"hint":"规则动词 -are → -ato","explain":"diventato · studiato · inventato。"},{"q":"È (andare) ___ in Inghilterra a fare le sue ricerche e ha (sposare) ___ un'irlandese, poi è (andare) ___ per l'America dove ha (continuare) ___ a fare esperimenti.","a":[["andato"],["sposato"],["andato"],["continuato"]],"hint":"andare → andato（不规则）","explain":"andato · sposato · andato · continuato。"},{"q":"Nel 1909 ha (ricevere) ___ il Premio Nobel per la fisica. L'Inghilterra lo ha (nominare) ___ baroneto e l'Italia senatore a vita e marchese. Sai chi è?","a":[["ricevuto"],["nominato"]],"hint":"ricevere → ricevuto（-ere → -uto）","explain":"ricevuto · nominato。"}]},
    {"id":"12-7","type":"choice","title":"选出正确形式，拼出姓氏","instruction":"选出每句正确的近过去时形式，把正确形式后标注的字母按题号顺序连起来，就得到上一组那位科学家的姓氏。","items":[{"q":"1. Ieri le ragazze ___ al mare.","options":["sono andate (M)","sono andati (F)"],"a":0,"explain":"le ragazze 阴性复数 → sono andate（与主语一致）→ M。"},{"q":"2. L'Italia ___ una Repubblica nel 1946.","options":["è diventato (L)","è diventata (A)"],"a":1,"explain":"L'Italia 阴性单数 → è diventata → A。"},{"q":"3. Giulia ___ un libro a sua sorella.","options":["ha comprata (B)","ha comprato (R)"],"a":1,"explain":"avere 且无前置宾语代词，过去分词不变位 → ha comprato → R。"},{"q":"4. I miei ___ questa mattina.","options":["sono partito (I)","sono partiti (C)"],"a":1,"explain":"I miei（我的父母）阳性复数 → sono partiti → C。"},{"q":"5. La mia amica ___ l'esame.","options":["ha passato (O)","ha passata (N)"],"a":0,"explain":"avere 无前置宾语代词，不配合 → ha passato → O。"},{"q":"6. Pierino ___ dalla bicicletta.","options":["è caduta (C)","è caduto (N)"],"a":1,"explain":"Pierino 阳性单数 → è caduto → N。"},{"q":"7. Ieri ___ il tuo regalo.","options":["ho ricevuto (I)","ho ricevuta (S)"],"a":0,"explain":"ho + 无前置宾语代词 → ho ricevuto → I。"},{"q":"8. 把上面 7 个字母按顺序连起来，拼出的是哪位科学家的姓氏？","options":["Guglielmo Marconi","Federico Fellini","Giuseppe Verdi"],"a":0,"explain":"M-A-R-C-O-N-I → Marconi（马可尼，无线电发明者，1909 年诺贝尔物理学奖）。"}]},
    {"id":"12-8","type":"fill","title":"La festa del papà","instruction":"从词库中选出正确的近过去时动词填入空格（每个词用一次）：ha voluto · ha cucinato · è diventato · ha infilato · è stato · ha avuto · hanno mangiato · è diminuita · ha scritto · è andato · è arrivata · hanno dato · è tornata · si sono seduti · è arrivato","items":[{"q":"In Italia la festa del papà è il 19 marzo, giorno di San Giuseppe. Una volta questo giorno era una festa nazionale, ma nel 1977 ___ un giorno feriale, per questo l'importanza di questa festa ___.","a":[["è diventato"],["è diminuita"]],"hint":"questo giorno / l'importanza（均阴性或单数，注意主语）","explain":"è diventato（变成工作日）· è diminuita（重要性下降了，importanza 阴性）。"},{"q":"La storia dice che la festa del papà ___ origine nel 1908 negli Stati Uniti, perché una signora ___ festeggiare suo padre; poi questa festa ___ anche in Europa.","a":[["ha avuto"],["ha voluto"],["è arrivata"]],"hint":"avere origine / volere + 不定式 / arrivare","explain":"ha avuto origine（起源于）· ha voluto festeggiare（想庆祝）· è arrivata（传到，festa 阴性）。"},{"q":"Oggi Daniele, che ha 7 anni, ___ a scuola e ___ una letterina di auguri per il babbo.","a":[["è andato"],["ha scritto"]],"hint":"Daniele 单数；andare 用 essere，scrivere 用 avere","explain":"è andato a scuola（去上学）· ha scritto（写了贺卡）。"},{"q":"La mamma quando ___ a casa dal lavoro ___ le frittelle di riso, un dolce tipico per la festa del papà.","a":[["è tornata"],["ha cucinato"]],"hint":"La mamma 阴性单数","explain":"è tornata（下班回家）· ha cucinato（做了米饼）。"},{"q":"Quando Daniele ___ a casa ___ il biglietto di auguri sotto il piatto del babbo e, quando tutti ___ a tavola per cenare, il babbo ha trovato il biglietto ed ___ molto contento. Poi ___ insieme e dopo cena Daniela e la mamma ___ il loro regalo al papà.","a":[["è arrivato"],["ha infilato"],["si sono seduti"],["è stato"],["hanno mangiato"],["hanno dato"]],"hint":"依次：Daniele / Daniele / tutti / il babbo / tutti / Daniela e la mamma","explain":"è arrivato · ha infilato（塞到盘子下）· si sono seduti（坐下）· è stato（很高兴）· hanno mangiato（一起吃）· hanno dato（送礼物）。"}]},
    {"id":"12-9","type":"choice","title":"邮件里的近过去时","instruction":"阅读 Carolina 写给 Marcella 的邮件：把加粗的近过去时动词按助动词 avere / essere 分类，并选出它对应的不定式（如 ho avuto → avere · avere；ho trovato → avere · trovare）。","items":[{"q":"ho avuto","options":["avere · avere","essere · avere","avere · avuto"],"a":0,"explain":"ho = avere，avuto 的不定式是 avere。"},{"q":"ho trovato","options":["essere · trovare","avere · trovare","avere · trovato"],"a":1,"explain":"ho = avere，trovare（找到）。"},{"q":"sono laureata","options":["essere · laurearsi","avere · laurearsi","essere · laureata"],"a":0,"explain":"sono = essere，自反动词 laurearsi（毕业）。"},{"q":"sono partita","options":["avere · partire","essere · partita","essere · partire"],"a":2,"explain":"partire 用 essere，不定式 partire。"},{"q":"siamo andate","options":["essere · andare","avere · andare","essere · andate"],"a":0,"explain":"andare 用 essere，不定式 andare。"},{"q":"siamo arrivate","options":["essere · arrivare","essere · arrivate","avere · arrivare"],"a":0,"explain":"arrivare 用 essere，不定式 arrivare。"},{"q":"ci siamo divertite","options":["avere · divertirsi","essere · divertirsi","essere · divertite"],"a":1,"explain":"自反动词 divertirsi 用 essere，不定式 divertirsi。"},{"q":"abbiamo incontrato","options":["essere · incontrare","avere · incontrato","avere · incontrare"],"a":2,"explain":"abbiamo = avere，incontrare（遇见）。"},{"q":"è successa","options":["essere · succedere","avere · succedere","essere · successa"],"a":0,"explain":"succedere（发生）用 essere，不定式 succedere。"},{"q":"abbiamo dormito","options":["avere · dormire","essere · dormire","avere · dormito"],"a":0,"explain":"dormire 用 avere，不定式 dormire。"},{"q":"mi sono innamorata","options":["essere · innamorarsi","avere · innamorarsi","essere · innamorata"],"a":0,"explain":"自反动词 innamorarsi 用 essere，不定式 innamorarsi。"},{"q":"mi sono trasferita","options":["avere · trasferirsi","essere · trasferirsi","essere · trasferita"],"a":1,"explain":"自反动词 trasferirsi（搬家）用 essere，不定式 trasferirsi。"}]},
    {"id":"12-10","type":"choice","title":"Avere o essere?","instruction":"选出正确的近过去时形式（注意自反动词、divorziare/durare 等动词的助动词选择）。","items":[{"q":"Silvia e Ennio ___ poche settimane fa.","options":["hanno divorziato","sono divorziati"],"a":0,"explain":"divorziare 用 avere → hanno divorziato。"},{"q":"…quindi ___ d'accordo per non vivere più insieme.","options":["si hanno messo","si sono messi"],"a":1,"explain":"mettersi d'accordo 是自反动词，用 essere → si sono messi。"},{"q":"Noi amici ___ tutti alla festa.","options":["abbiamo andato","siamo andati"],"a":1,"explain":"andare 用 essere → siamo andati。"},{"q":"Paul e la moglie, che ___ dalla Germania.","options":["sono arrivati","hanno arrivato"],"a":0,"explain":"arrivare 用 essere → sono arrivati。"},{"q":"La festa ___ fino alla mattina.","options":["ha durato","è durata"],"a":1,"explain":"durare 用 essere → è durata（La festa 阴性单数）。"},{"q":"Gli invitati ___, ___, e si sono divertiti come matti.","options":["sono ballati · sono mangiati","hanno ballato · hanno mangiato"],"a":1,"explain":"ballare / mangiare 用 avere → hanno ballato · hanno mangiato。"},{"q":"…e ___ come matti.","options":["si sono divertiti","hanno divertito"],"a":0,"explain":"divertirsi 是自反动词 → si sono divertiti。"},{"q":"Alla fine della festa Silvia e Ennio ___ a casa con i loro nuovi partner.","options":["hanno tornato","sono tornati"],"a":1,"explain":"tornare 用 essere → sono tornati。"}]},
    {"id":"12-11","type":"fill","title":"Tangentopoli 改写","instruction":"示例：Durante i primi anni '90 è scoppiato un grave scandalo…。把下面这段现在时报道改写成近过去时（按括号动词填空）。","items":[{"q":"La polizia e i magistrati ___ (cominciare) a controllare gli affari di molti politici e di famosi imprenditori e ___ (trovare) le prove delle relazioni illecita tra politica, mondo degli affari e mafia.","a":[["hanno cominciato"],["hanno trovato"]],"hint":"La polizia e i magistrati 复数","explain":"hanno cominciato · hanno trovato（均用 avere）。"},{"q":"Molti uomini di governo corrotti ___ (diventare) ricchissimi grazie ai soldi della mafia. Dopo questo periodo di continui scandali i maggiori partiti ___ (sparire).","a":[["sono diventati"],["sono spariti"]],"hint":"diventare / sparire 用 essere","explain":"sono diventati · sono spariti（阳性复数配合）。"},{"q":"Alcuni ___ (fondare) nuove organizzazioni politiche e altri ___ (cercare) di rifondare i vecchi partiti con nuovi nomi. Da allora ___ (iniziare) quella che molti chiamano la Seconda Repubblica.","a":[["hanno fondato"],["hanno cercato"],["è iniziata"]],"hint":"fondare/cercare 用 avere；iniziare 用 essere，主语 quella","explain":"hanno fondato · hanno cercato · è iniziata（quella 阴性单数）。"}]},
    {"id":"12-12","type":"fill","title":"Ah L'amore!","instruction":"把括号中动词变成近过去时（注意 avere / essere 与主语一致；最后三句有前置直接宾语代词 lo，过去分词与 lo 一致，仍为阳性单数 -o）。","items":[{"q":"Questa è la storia di un uomo innamorato e un po' ingenuo. Un uomo di 34 anni, che (passare) ___ diversi anni in carcere, (ottenere) ___ a ottobre il permesso di uscire per sette giorni,","a":[["ha passato"],["ha ottenuto"]],"hint":"un uomo 单数；passare/ottenere 用 avere","explain":"ha passato（度过）· ha ottenuto（获得）。"},{"q":"ma quando (uscire) ___ non (ritornare) ___ più.","a":[["è uscito"],["è ritornato"]],"hint":"uscire / ritornare 用 essere","explain":"è uscito · è ritornato（出来后就没再回去）。"},{"q":"La polizia lo (cercare) ___ per mesi, ma non (trovare) ___ nessuna traccia.","a":[["ha cercato"],["ha trovato"]],"hint":"La polizia 单数，用 avere","explain":"ha cercato · ha trovato（lo 前置不影响 avere 的变位）。"},{"q":"L'uomo però, innamorato di una donna detenuta nel carcere femminile, non (sapere) ___ resistere alla tentazione e (andare) ___ a trovarla.","a":[["ha saputo"],["è andato"]],"hint":"sapere 用 avere；andare 用 essere","explain":"ha saputo（没能忍住 = non ha saputo resistere）· è andato。"},{"q":"Naturalmente i poliziotti del carcere femminile (controllare) ___ i suoi documenti quando (entrare) ___, lo (riconoscere) ___, lo (arrestare) ___ e lo (riportare) ___ dentro. Vero amore o…?","a":[["hanno controllato"],["è entrato"],["lo ha riconosciuto"],["lo ha arrestato"],["lo ha riportato"]],"hint":"i poliziotti 复数；l'uomo 单数；lo 前置 → 分词仍为 -o","explain":"hanno controllato · è entrato · lo ha riconosciuto · lo ha arrestato · lo ha riportato（把他带回牢里）。"}]}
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
