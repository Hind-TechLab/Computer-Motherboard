/* Hind-TechLab · Computer Motherboard — bilingual content model.
 * Every user-facing string is { en, ar }. Technical values follow the public
 * specifications listed in MB.REFS (ATX, PCI-SIG, SATA-IO, USB-IF, JEDEC, UEFI, Intel fan spec).
 */
'use strict';
window.MB = window.MB || {};

/* ------------------------------------------------------------------ */
MB.CATEGORIES = {
  compute:   { en: 'Processing', ar: 'المعالجة' },
  power:     { en: 'Power', ar: 'الطاقة' },
  memory:    { en: 'Memory', ar: 'الذاكرة' },
  expansion: { en: 'Expansion', ar: 'التوسعة' },
  storage:   { en: 'Storage', ar: 'التخزين' },
  system:    { en: 'System', ar: 'النظام' },
  io:        { en: 'Connectivity', ar: 'الاتصال' },
  cooling:   { en: 'Cooling', ar: 'التبريد' }
};

/* ------------------------------------------------------------------
 * TOPICS — one presentation slide each
 * fn: one-line summary · easy: everyday comparison · key: 3 bullet points
 * how: numbered steps · terms: words to know · tips: workshop tips (w = warning)
 * ------------------------------------------------------------------ */
MB.TOPICS = [
  {
    id: 'cpu', cat: 'compute', widget: 'socket', parts: ['cpu'],
    name: { en: 'CPU Socket', ar: 'مقبس المعالج' },
    fn: { en: 'The socket is the “seat” of the processor. It holds the CPU firmly and connects each of its contacts to the board.',
          ar: 'المقبس هو «مقعد» المعالج: يثبّته بإحكام ويوصل كل نقطة تلامس فيه باللوحة.' },
    easy: { en: 'Like a wall socket at home — but with about 1,700 tiny contacts instead of two or three. A CPU fits only the socket made for it.',
            ar: 'مثل المقبس الكهربائي في البيت، لكن فيه نحو 1700 نقطة تلامس صغيرة بدلًا من نقطتين أو ثلاث. ولا يدخل المعالج إلا في المقبس المصمَّم له.' },
    key: [
      { en: 'Each CPU family needs its own socket, e.g. Intel LGA 1700 or AMD AM5. The wrong one will not fit.', ar: 'لكل عائلة معالجات مقبس خاص بها، مثل Intel LGA 1700 أو AMD AM5. والمقبس الخطأ لا يناسب المعالج.' },
      { en: 'Most contacts carry power and ground (0 V). The rest carry signals for memory, PCIe slots and control.', ar: 'معظم نقاط التلامس للطاقة والأرضي (0 V)، والباقي لإشارات الذاكرة وفتحات PCIe والتحكم.' },
      { en: 'A metal load plate and a lever press the CPU down evenly, so every contact touches.', ar: 'يضغط لوح معدني وذراع على المعالج بالتساوي، حتى تلمس كل نقطة تلامس مكانها.' }
    ],
    how: [
      { en: 'There are two main socket types. The difference is where the pins are.', ar: 'يوجد نوعان رئيسيان من المقابس، والفرق هو مكان الأرجل.' },
      { en: '<b>LGA</b> (Land Grid Array): springy pins are in the socket; the CPU has flat gold pads. Used by Intel desktop CPUs and AMD AM5.', ar: '<b>LGA</b> (مصفوفة أسطح التلامس): الأطراف النابضية في المقبس، والمعالج فيه أسطح ذهبية مسطّحة. تستخدمه معالجات Intel المكتبية وAMD AM5.' },
      { en: '<b>PGA</b> (Pin Grid Array): the pins are on the CPU and drop into holes in a ZIF socket. Used by AMD AM4.', ar: '<b>PGA</b> (مصفوفة الأرجل): الأرجل على المعالج وتدخل في ثقوب مقبس ZIF. تستخدمه AMD AM4.' },
      { en: 'The number in the name is the number of contacts: LGA 1700 has 1,700 contacts.', ar: 'الرقم في الاسم هو عدد نقاط التلامس: LGA 1700 فيه 1700 نقطة.' }
    ],
    terms: [
      { t: 'Socket', en: 'The holder on the board that the CPU sits in.', ar: 'الحامل على اللوحة الذي يجلس فيه المعالج.' },
      { t: 'LGA', en: 'Pins in the socket, flat pads on the CPU.', ar: 'الأرجل في المقبس، وأسطح مسطّحة على المعالج.' },
      { t: 'PGA', en: 'Pins on the CPU, holes in the socket.', ar: 'الأرجل على المعالج، والثقوب في المقبس.' },
      { t: 'ZIF', en: 'Zero Insertion Force: lift the lever and the CPU drops in with no pushing.', ar: 'قوة إدخال صفرية: ارفع الذراع فينزل المعالج دون أي ضغط.' },
      { t: 'Ground (GND)', en: 'The 0 V reference wire — the return path for current.', ar: 'الأرضي: مرجع 0 V، وهو مسار عودة التيار.' }
    ],
    tips: [
      { en: 'Line up the small triangle on the CPU corner with the mark on the socket.', ar: 'طابِق المثلث الصغير في زاوية المعالج مع العلامة على المقبس.' },
      { en: 'Lower the CPU straight down. Never push or force it.', ar: 'أنزل المعالج عموديًا، ولا تضغط عليه بالقوة أبدًا.' },
      { w: 1, en: 'Keep the plastic cover on an empty LGA socket. One bent pin can disable a memory channel or the whole board.', ar: 'أبقِ الغطاء البلاستيكي على مقبس LGA الفارغ. طرف واحد منحنٍ قد يعطّل قناة ذاكرة أو اللوحة كلها.' }
    ],
    spec: ['LGA 1700', 'AM5 · LGA 1718', 'AM4 · PGA 1331']
  },
  {
    id: 'vrm', cat: 'power', widget: 'vrm', parts: ['vrm'],
    name: { en: 'VRM — Voltage Regulator Module', ar: 'منظّم الجهد VRM' },
    fn: { en: 'The CPU needs a very low voltage (about 1 V) but a very large current. The VRM turns 12 V into this exact voltage, called Vcore.',
          ar: 'يحتاج المعالج إلى جهد منخفض جدًا (نحو 1 V) لكن بتيار كبير جدًا. يحوّل VRM جهد 12 V إلى هذا الجهد الدقيق، ويسمّى Vcore.' },
    easy: { en: 'Like a tap that opens and closes very fast: the longer it stays open each time, the more water flows on average. The VRM does this with electricity, hundreds of thousands of times per second.',
            ar: 'مثل صنبور يُفتح ويُغلق بسرعة كبيرة: كلما بقي مفتوحًا مدة أطول في كل مرة، زاد متوسط تدفق الماء. يفعل VRM ذلك بالكهرباء مئات آلاف المرات في الثانية.' },
    key: [
      { en: 'Input: +12 V from the EPS cable. Output: about 0.8 – 1.5 V for the CPU core.', ar: 'المدخل: ‎+12 V من كابل EPS. المخرج: نحو 0.8 – 1.5 V لنواة المعالج.' },
      { en: 'It is built from “phases”. Each phase = MOSFETs (fast switches) + a choke (coil) + capacitors.', ar: 'يتكوّن من «أطوار». كل طور = ترانزستورات MOSFET (مفاتيح سريعة) + ملف خانق + مكثّفات.' },
      { en: 'The CPU asks for its voltage with a digital code (VID), and the PWM controller follows it.', ar: 'يطلب المعالج جهده برمز رقمي (VID)، ويتبعه متحكّم PWM.' }
    ],
    how: [
      { en: 'Each phase is a <b>buck converter</b> — a circuit that steps voltage down.', ar: 'كل طور هو <b>محوّل خافض (Buck)</b>، أي دائرة تخفض الجهد.' },
      { en: '<b>ON:</b> the high-side MOSFET connects 12 V to the coil. <b>OFF:</b> the low-side MOSFET connects the coil to ground.', ar: '<b>تشغيل:</b> يوصل الترانزستور العلوي 12 V بالملف. <b>إيقاف:</b> يوصل الترانزستور السفلي الملف بالأرضي.' },
      { en: 'The coil and capacitors smooth these fast pulses into a steady DC voltage.', ar: 'ينعّم الملف والمكثّفات هذه النبضات السريعة إلى جهد مستمر ثابت.' },
      { en: 'Rule: Vout ≈ D × Vin. 1.2 V from 12 V needs D ≈ 10 % (ON one-tenth of the time).', ar: 'القاعدة: Vout ≈ D × Vin. للحصول على 1.2 V من 12 V نحتاج D ≈ 10 % (تشغيل عُشر الوقت).' },
      { en: 'Phases take turns (interleaved) to share the current and reduce ripple.', ar: 'تعمل الأطوار بالتناوب لتتقاسم التيار وتقلّل التموّج.' }
    ],
    terms: [
      { t: 'MOSFET', en: 'A transistor used as a very fast on/off switch.', ar: 'ترانزستور يُستخدم مفتاحًا سريعًا جدًا للتشغيل والإيقاف.' },
      { t: 'Choke', en: 'A coil (inductor) that resists sudden changes in current, so it smooths the pulses.', ar: 'ملف (محاثة) يقاوم التغيّر المفاجئ في التيار، فينعّم النبضات.' },
      { t: 'Duty cycle (D)', en: 'The percentage of time the switch is ON.', ar: 'نسبة التشغيل: النسبة المئوية من الوقت يكون فيها المفتاح مشغّلًا.' },
      { t: 'Ripple', en: 'The small up-and-down wobble left on a DC voltage.', ar: 'التموّج: الاهتزاز الصغير المتبقي على الجهد المستمر.' },
      { t: 'Vcore · VID', en: 'Vcore = the CPU core voltage. VID = the code the CPU sends to request it.', ar: 'Vcore جهد نواة المعالج، وVID الرمز الذي يرسله المعالج لطلبه.' }
    ],
    tips: [
      { en: 'MOSFETs get hot under load, so VRMs have heatsinks on top.', ar: 'تسخن ترانزستورات MOSFET تحت الحمل، لذلك توضع مشتّتات حرارية فوق VRM.' },
      { w: 1, en: 'A weak VRM on a budget board can overheat and slow down (throttle) a high-end CPU.', ar: 'قد ترتفع حرارة VRM ضعيف في لوحة اقتصادية فيُبطئ معالجًا قويًا.' },
      { en: 'Building with a powerful CPU? Check the VRM quality and its cooling first.', ar: 'تجمّع جهازًا بمعالج قوي؟ افحص جودة VRM وتبريده أولًا.' }
    ],
    spec: ['12 V → ≈1.2 V', 'D ≈ 10 %', 'Multi-phase']
  },
  {
    id: 'power', cat: 'power', widget: 'power', parts: ['atx24', 'eps'],
    name: { en: 'Power Connectors: ATX 24-pin & EPS 12V', ar: 'موصلات الطاقة: ATX ذو 24 طرفًا وEPS 12V' },
    fn: { en: 'Two cables from the power supply (PSU): the 24-pin powers the whole board, and the EPS cable powers the CPU separately.',
          ar: 'كابلان من مزوّد الطاقة (PSU): كابل 24 طرفًا يغذّي اللوحة كلها، وكابل EPS يغذّي المعالج وحده.' },
    easy: { en: 'The 24-pin is the main water pipe into a house. The EPS 12V is a separate thick pipe straight to the room that uses the most water — the CPU.',
            ar: 'كابل 24 طرفًا مثل أنبوب الماء الرئيسي للبيت، وكابل EPS 12V أنبوب سميك منفصل يذهب مباشرة إلى الغرفة الأكثر استهلاكًا: المعالج.' },
    key: [
      { en: 'ATX 24-pin: the main input. It brings +3.3 V, +5 V, +12 V, −12 V, +5 V standby (VSB) and control signals.', ar: 'ATX ذو 24 طرفًا: المدخل الرئيسي. يجلب ‎+3.3 V و‎+5 V و‎+12 V و‎−12 V وطاقة الاستعداد ‎+5 VSB وإشارات تحكّم.' },
      { en: 'EPS 12V (8 pins, splits 4+4): +12 V only for the CPU VRM. Pins 1–4 = ground, pins 5–8 = +12 V.', ar: 'EPS 12V (ثمانية أطراف تنقسم 4+4): ‎+12 V لـ VRM المعالج فقط. الأطراف 1–4 أرضي، و5–8 ‎+12 V.' },
      { en: 'Both have a shaped key and a latch (clip), so they fit only one way.', ar: 'لكلٍّ منهما شكل توجيه ومزلاج (مشبك)، فلا يدخلان إلا باتجاه واحد.' }
    ],
    how: [
      { en: 'You press the power button. The board connects PS_ON# (green wire) to ground: “PSU, switch on”.', ar: 'تضغط زر التشغيل، فتوصل اللوحة PS_ON#‏ (السلك الأخضر) بالأرضي، وهذا يقول للمزوّد «اعمل».' },
      { en: 'The PSU starts. When all its voltages are stable, it raises PWR_OK (grey wire): “power is good”.', ar: 'يبدأ المزوّد بالعمل، وعند استقرار كل جهوده يرفع إشارة PWR_OK (السلك الرمادي): «الطاقة سليمة».' },
      { en: 'Only then does the board release the CPU from reset, and the CPU starts working.', ar: 'عندها فقط تُخرج اللوحة المعالج من حالة إعادة الضبط، فيبدأ العمل.' },
      { en: '+5 VSB (purple) stays on whenever the PSU is plugged in, to power the power button and wake features.', ar: 'تبقى ‎+5 VSB (البنفسجي) موجودة ما دام المزوّد موصولًا بالكهرباء، وتغذّي دائرة زر التشغيل وميزات الإيقاظ.' }
    ],
    terms: [
      { t: 'PSU', en: 'Power Supply Unit: changes mains AC into the DC voltages the PC uses.', ar: 'مزوّد الطاقة: يحوّل كهرباء الشبكة المتناوبة إلى الجهود المستمرة التي يستخدمها الحاسوب.' },
      { t: 'Active-low (#)', en: 'The # means the signal works when it is pulled LOW (to 0 V).', ar: 'الرمز # يعني أن الإشارة تعمل عندما تُخفض إلى 0 V.' },
      { t: 'Standby (VSB)', en: 'Small power that stays on even when the PC is “off”.', ar: 'طاقة صغيرة تبقى موجودة حتى عندما يكون الحاسوب «مطفأً».' },
      { t: 'Reset', en: 'A held state where the CPU waits and does nothing until it is released.', ar: 'حالة انتظار يبقى فيها المعالج متوقفًا حتى يُطلق.' },
      { t: 'Latch', en: 'The plastic clip that locks the connector in place.', ar: 'المزلاج: المشبك البلاستيكي الذي يقفل الموصل في مكانه.' }
    ],
    tips: [
      { en: 'PC shows no sign of life? First check that the 24-pin and EPS connectors are fully clicked in.', ar: 'الحاسوب لا يستجيب أبدًا؟ تأكّد أولًا من أن موصلَي 24 طرفًا وEPS مثبّتان بالكامل.' },
      { w: 1, en: 'Never plug the 8-pin PCIe (6+2) graphics cable into the CPU EPS socket. They look similar but are wired differently.', ar: 'لا توصل أبدًا كابل PCIe لبطاقة الرسوميات (6+2) بمقبس EPS للمعالج. يتشابهان شكلًا لكن توصيلهما مختلف.' }
    ],
    spec: ['ATX 24-pin', 'EPS 8-pin (4+4)', 'PS_ON# · PWR_OK']
  },
  {
    id: 'chipset', cat: 'system', widget: 'chipset', parts: ['chipset'],
    name: { en: 'Chipset (PCH)', ar: 'الشريحة (PCH)' },
    fn: { en: 'The traffic centre of the board. It connects the CPU to the slower devices: SATA, USB, audio, network and extra PCIe lanes.',
          ar: 'مركز حركة المرور في اللوحة: يربط المعالج بالأجهزة الأبطأ مثل SATA وUSB والصوت والشبكة ومسارات PCIe الإضافية.' },
    easy: { en: 'Think of a roundabout. Local roads from USB, SATA, audio and network meet there, then share one road to the motorway — the CPU.',
            ar: 'تخيّل دوّارًا تلتقي عنده طرق فرعية من USB وSATA والصوت والشبكة، ثم تتقاسم طريقًا واحدًا إلى الطريق السريع: المعالج.' },
    key: [
      { en: 'Modern boards have one chip called the PCH (Platform Controller Hub), linked to the CPU.', ar: 'في اللوحات الحديثة شريحة واحدة اسمها PCH (محور تحكّم المنصّة) متصلة بالمعالج.' },
      { en: 'Intel uses a link called DMI; AMD uses a PCIe link.', ar: 'تستخدم Intel وصلة اسمها DMI، وتستخدم AMD وصلة PCIe.' },
      { en: 'The chipset model decides the features: USB/SATA ports, extra lanes and overclocking.', ar: 'طراز الشريحة يحدّد الميزات: منافذ USB وSATA والمسارات الإضافية وكسر السرعة.' }
    ],
    how: [
      { en: 'Older boards had two chips: the <b>Northbridge</b> (next to the CPU: memory controller and graphics link) and the <b>Southbridge</b> (input/output).', ar: 'كان في اللوحات القديمة شريحتان: <b>الجسر الشمالي</b> (بجانب المعالج: التحكم بالذاكرة ووصلة الرسوميات) و<b>الجسر الجنوبي</b> (الإدخال/الإخراج).' },
      { en: 'Then the memory controller and main PCIe lanes moved inside the CPU, so the Northbridge disappeared.', ar: 'ثم انتقلت وحدة التحكم بالذاكرة ومسارات PCIe الرئيسية إلى داخل المعالج، فاختفى الجسر الشمالي.' },
      { en: 'Today everything behind the chipset shares one uplink to the CPU.', ar: 'اليوم كل ما يتصل بالشريحة يتقاسم وصلة واحدة إلى المعالج.' },
      { en: 'That is why the fastest parts — the graphics card and the first M.2 SSD — connect directly to the CPU.', ar: 'لهذا تتصل أسرع القطع — بطاقة الرسوميات وأول قرص M.2 — بالمعالج مباشرة.' }
    ],
    terms: [
      { t: 'PCH', en: 'Platform Controller Hub — the modern chipset.', ar: 'محور تحكّم المنصّة — الشريحة الحديثة.' },
      { t: 'DMI', en: 'Direct Media Interface: Intel’s link between the CPU and the chipset.', ar: 'واجهة الوسائط المباشرة: وصلة Intel بين المعالج والشريحة.' },
      { t: 'Uplink', en: 'The one connection that carries all chipset traffic to the CPU.', ar: 'الوصلة الواحدة التي تنقل كل حركة الشريحة إلى المعالج.' },
      { t: 'Overclocking', en: 'Running the CPU faster than its standard speed.', ar: 'كسر السرعة: تشغيل المعالج أسرع من سرعته القياسية.' }
    ],
    tips: [
      { en: 'Example: copying a big file between two SSDs that are both on the chipset shares the one uplink, so it can be slower than copying from a CPU-connected M.2.', ar: 'مثال: نسخ ملف كبير بين قرصين متصلين كلاهما بالشريحة يتقاسم الوصلة الواحدة، فقد يكون أبطأ من النسخ من قرص M.2 متصل بالمعالج.' },
      { en: 'Intel names: Z-series chipsets allow CPU overclocking; B- and H-series are for mainstream boards.', ar: 'أسماء Intel: شرائح سلسلة Z تسمح بكسر سرعة المعالج، وسلسلتا B وH للّوحات المتوسطة.' }
    ],
    spec: ['Intel · DMI', 'AMD · PCIe uplink', 'Z · B · H']
  },
  {
    id: 'memory', cat: 'memory', widget: 'dimm', parts: ['dimm'],
    name: { en: 'Memory Slots (DIMM)', ar: 'فتحات الذاكرة (DIMM)' },
    fn: { en: 'These slots hold the RAM modules. RAM is the CPU’s fast, temporary working memory.',
          ar: 'تحمل هذه الفتحات وحدات الذاكرة RAM، وهي ذاكرة العمل السريعة والمؤقتة للمعالج.' },
    easy: { en: 'RAM is your desk; the SSD is your bookshelf. You work on the desk because it is quick to reach — but when the power goes off, the desk is cleared.',
            ar: 'الذاكرة RAM هي مكتبك، والقرص SSD هو رفّ الكتب. تعمل على المكتب لأنه أسرع وصولًا، لكن عند انقطاع الكهرباء يُمسح المكتب.' },
    key: [
      { en: 'DIMM = Dual In-line Memory Module: the contacts on its two sides are separate.', ar: 'DIMM تعني وحدة ذاكرة ثنائية الصف: نقاط التلامس على وجهيها منفصلة.' },
      { en: 'A notch (key) stops the wrong type fitting: DDR4 and DDR5 cannot be swapped.', ar: 'يمنع الحزّ (المفتاح) تركيب النوع الخطأ: لا يمكن تبديل DDR4 وDDR5.' },
      { en: 'RAM is volatile: it forgets everything when the power is removed.', ar: 'الذاكرة RAM متطايرة: تنسى كل شيء عند فصل الطاقة.' }
    ],
    how: [
      { en: 'Desktop DDR4 and DDR5 modules both have 288 pins — only the notch position differs.', ar: 'لوحدات DDR4 وDDR5 المكتبية 288 طرفًا، والاختلاف في موضع الحزّ فقط.' },
      { en: 'Voltage: DDR4 runs at 1.2 V; DDR5 at 1.1 V.', ar: 'الجهد: تعمل DDR4 بـ 1.2 V، وDDR5 بـ 1.1 V.' },
      { en: 'DDR5 has its own power chip (PMIC) and splits each module into two independent 32-bit sub-channels.', ar: 'تحمل DDR5 شريحة طاقة خاصة (PMIC)، وتقسم كل وحدة إلى قناتين فرعيتين مستقلتين بعرض 32 بت.' },
      { en: 'The slots connect in channels to the memory controller inside the CPU.', ar: 'تتصل الفتحات على شكل قنوات بوحدة التحكم بالذاكرة داخل المعالج.' },
      { en: 'Two matched modules in the right slots = dual channel: a 128-bit path, like a two-lane road instead of one.', ar: 'وحدتان متماثلتان في الفتحتين الصحيحتين = قناة مزدوجة: مسار بعرض 128 بت، مثل طريق بحارتين بدل حارة واحدة.' }
    ],
    terms: [
      { t: 'RAM', en: 'Random Access Memory — the working memory.', ar: 'ذاكرة الوصول العشوائي — ذاكرة العمل.' },
      { t: 'Volatile', en: 'Loses its data when the power is off.', ar: 'متطايرة: تفقد بياناتها عند انقطاع الطاقة.' },
      { t: 'DDR', en: 'Double Data Rate: data is sent twice in every clock cycle.', ar: 'معدّل بيانات مضاعف: تُرسل البيانات مرتين في كل دورة ساعة.' },
      { t: 'Channel', en: 'An independent data path between the RAM and the CPU.', ar: 'القناة: مسار بيانات مستقل بين الذاكرة والمعالج.' },
      { t: 'PMIC', en: 'Power Management IC: makes the voltages the module needs.', ar: 'شريحة إدارة الطاقة: تنتج الجهود التي تحتاجها الوحدة.' }
    ],
    tips: [
      { en: 'With two modules, use the slots the manual recommends — usually A2 and B2 (2nd and 4th from the CPU).', ar: 'مع وحدتين استخدم الفتحتين اللتين يوصي بهما الدليل — غالبًا A2 وB2 (الثانية والرابعة من جهة المعالج).' },
      { w: 1, en: 'Press until both latches click. A half-inserted module is a classic “no display” fault.', ar: 'اضغط حتى يُسمع صوت المزلاجين. الوحدة غير المثبّتة بالكامل سبب شائع لعدم ظهور الصورة.' }
    ],
    spec: ['288-pin', 'DDR4 1.2 V · DDR5 1.1 V', 'Dual channel 128-bit']
  },
  {
    id: 'pcie', cat: 'expansion', widget: 'pcie', parts: ['pcie16', 'pcie4', 'pciex1'],
    name: { en: 'PCI Express Slots', ar: 'فتحات PCI Express' },
    fn: { en: 'Fast slots for expansion cards: graphics, network, capture and storage cards.',
          ar: 'فتحات سريعة لبطاقات التوسعة: الرسوميات والشبكة والالتقاط والتخزين.' },
    easy: { en: 'Lanes are like lanes on a road: x1 is a one-lane road, x16 is a sixteen-lane motorway. More lanes = more data at the same time.',
            ar: 'المسارات مثل حارات الطريق: x1 طريق بحارة واحدة، وx16 طريق سريع بست عشرة حارة. حارات أكثر = بيانات أكثر في الوقت نفسه.' },
    key: [
      { en: 'PCIe is serial and point-to-point: each card has its own link. One lane = one wire pair to send + one pair to receive.', ar: 'PCIe وصلة تسلسلية من نقطة إلى نقطة: لكل بطاقة وصلتها الخاصة. المسار الواحد = زوج أسلاك للإرسال + زوج للاستقبال.' },
      { en: 'Slots come in x1, x4, x8 and x16 (number of lanes). A card fits any slot of the same length or longer.', ar: 'تأتي الفتحات بمقاسات x1 وx4 وx8 وx16 (عدد المسارات). وتناسب البطاقةُ أي فتحة بطولها أو أطول.' },
      { en: 'Each new generation doubles the speed of every lane.', ar: 'كل جيل جديد يضاعف سرعة كل مسار.' }
    ],
    how: [
      { en: 'Speed per lane, each direction: <b>3.0</b> = 8 GT/s (≈1 GB/s) · <b>4.0</b> = 16 GT/s (≈2 GB/s) · <b>5.0</b> = 32 GT/s (≈4 GB/s).', ar: 'السرعة لكل مسار في كل اتجاه: <b>3.0</b> = ‏8 GT/s (نحو 1 GB/s) · <b>4.0</b> = ‏16 GT/s (نحو 2 GB/s) · <b>5.0</b> = ‏32 GT/s (نحو 4 GB/s).' },
      { en: '128b/130b encoding: every 130 bits sent carry 128 bits of data, so very little speed is lost.', ar: 'ترميز 128b/130b: كل 130 بت مُرسلة تحمل 128 بت بيانات، فلا يضيع إلا القليل من السرعة.' },
      { en: 'The top x16 slot is normally wired to the CPU.', ar: 'تتصل فتحة x16 العليا عادةً بالمعالج.' },
      { en: 'Careful: a lower slot can be full length (x16 physical) but have only 4 lanes wired (x4 electrical), through the chipset. The manual lists the electrical lanes.', ar: 'انتبه: قد تكون الفتحة السفلية كاملة الطول (x16 فيزيائيًا) لكن فيها 4 مسارات موصولة فقط (x4 كهربائيًا) عبر الشريحة. يذكر الدليل عدد المسارات الكهربائية.' }
    ],
    terms: [
      { t: 'Lane', en: 'One send pair + one receive pair of wires.', ar: 'المسار: زوج أسلاك للإرسال + زوج للاستقبال.' },
      { t: 'Serial', en: 'Bits travel one after another on each wire pair.', ar: 'تسلسلي: تنتقل البتات واحدًا تلو الآخر على كل زوج أسلاك.' },
      { t: 'GT/s', en: 'Giga-transfers per second: raw bits on the wire, before encoding.', ar: 'مليار نقلة في الثانية: البتات الخام على السلك قبل الترميز.' },
      { t: 'Physical / electrical', en: 'Physical = slot length. Electrical = lanes really connected.', ar: 'الفيزيائي = طول الفتحة، والكهربائي = المسارات الموصولة فعلًا.' }
    ],
    tips: [
      { en: 'Put the graphics card in the top x16 slot (closest to the CPU).', ar: 'ركّب بطاقة الرسوميات في فتحة x16 العليا (الأقرب للمعالج).' },
      { w: 1, en: 'Screw the card’s bracket to the case — the slot should not carry the card’s weight.', ar: 'اربط حامل البطاقة بالصندوق بالبرغي، فلا يجب أن تحمل الفتحة وزن البطاقة.' },
      { en: 'PCIe works across generations: a 4.0 card works in a 3.0 slot, at 3.0 speed.', ar: 'PCIe متوافق بين الأجيال: بطاقة 4.0 تعمل في فتحة 3.0 بسرعة 3.0.' }
    ],
    spec: ['x1 · x4 · x8 · x16', 'Gen 3 · 4 · 5', '128b/130b']
  },
  {
    id: 'm2', cat: 'storage', widget: 'm2', parts: ['m2a', 'm2b'],
    name: { en: 'M.2 Slots & NVMe SSDs', ar: 'فتحات M.2 وأقراص NVMe' },
    fn: { en: 'Small slots that hold SSD cards flat on the board — no cables needed.',
          ar: 'فتحات صغيرة تحمل أقراص SSD مسطّحة على اللوحة — دون أي كابلات.' },
    easy: { en: '“M.2” is the shape, like “A4” is a paper size. The language the drive speaks on it — NVMe or SATA — is a separate thing.',
            ar: '«M.2» هو الشكل، كما أن «A4» مقاس ورق. أمّا اللغة التي يتكلم بها القرص — NVMe أو SATA — فشيء آخر.' },
    key: [
      { en: 'M.2 is a form factor (shape). The protocol (language) is NVMe over PCIe, or SATA.', ar: 'M.2 شكل فيزيائي، أمّا البروتوكول (اللغة) فهو NVMe عبر PCIe أو SATA.' },
      { en: 'Size code 2280 = 22 mm wide × 80 mm long. 2230, 2242 and 2260 also exist.', ar: 'رمز المقاس 2280 = عرض 22 مم × طول 80 مم. وتوجد أيضًا 2230 و2242 و2260.' },
      { en: 'The key notch shows the type: M key = PCIe x4 NVMe; B+M key = SATA or PCIe x2.', ar: 'يدلّ حزّ المفتاح على النوع: M = ‏NVMe بواجهة PCIe x4، وB+M = ‏SATA أو PCIe x2.' }
    ],
    how: [
      { en: 'An NVMe SSD talks to the CPU directly over PCIe lanes (usually 4).', ar: 'يتواصل قرص NVMe مع المعالج مباشرة عبر مسارات PCIe (عادةً أربعة).' },
      { en: 'NVMe was designed for flash memory. It handles many command queues in parallel (at the same time).', ar: 'صُمّم NVMe لذاكرة الفلاش، ويعالج طوابير أوامر كثيرة بالتوازي (في الوقت نفسه).' },
      { en: 'Result: a PCIe 4.0 NVMe drive reads at about 7,000 MB/s.', ar: 'النتيجة: يقرأ قرص NVMe بواجهة PCIe 4.0 بسرعة تقارب 7000 MB/s.' },
      { en: 'Any SATA SSD is limited by the SATA link to about 550 MB/s — more than 12 times slower.', ar: 'أمّا أي قرص SATA SSD فتحدّه وصلة SATA عند نحو 550 MB/s — أبطأ بأكثر من 12 مرة.' }
    ],
    terms: [
      { t: 'Form factor', en: 'The physical size and shape of a part.', ar: 'الشكل الفيزيائي: مقاس القطعة وشكلها.' },
      { t: 'Protocol', en: 'The “language” — the rules two devices use to talk.', ar: 'البروتوكول: «اللغة» أو القواعد التي يتخاطب بها جهازان.' },
      { t: 'NVMe', en: 'Non-Volatile Memory Express: a fast protocol for SSDs over PCIe.', ar: 'بروتوكول سريع لأقراص SSD عبر PCIe.' },
      { t: 'Flash memory', en: 'Memory that keeps its data without power.', ar: 'ذاكرة الفلاش: تحفظ بياناتها دون طاقة.' },
      { t: 'Thermal pad', en: 'A soft pad that moves heat from the SSD to the heatsink.', ar: 'الوسادة الحرارية: وسادة لينة تنقل الحرارة من القرص إلى المشتّت.' }
    ],
    tips: [
      { en: 'Read the manual: some M.2 slots accept only NVMe drives.', ar: 'اقرأ الدليل: بعض فتحات M.2 تقبل أقراص NVMe فقط.' },
      { w: 1, en: 'On some boards, using an M.2 slot disables one or two SATA ports, because they share lanes.', ar: 'في بعض اللوحات يؤدي استخدام فتحة M.2 إلى تعطيل منفذ أو منفذَي SATA لأنها تتقاسم المسارات.' },
      { en: 'Peel the plastic film off the thermal pad before fitting the M.2 heatsink.', ar: 'انزع الغشاء البلاستيكي عن الوسادة الحرارية قبل تركيب مشتّت M.2.' }
    ],
    spec: ['2280', 'NVMe · PCIe x4', '≈7 GB/s (Gen 4)']
  },
  {
    id: 'sata', cat: 'storage', widget: 'sata', parts: ['sata'],
    name: { en: 'SATA Ports', ar: 'منافذ SATA' },
    fn: { en: 'Cable connectors for 2.5″ and 3.5″ SSDs, hard drives (HDD) and optical (DVD) drives.',
          ar: 'موصلات كابلات لأقراص SSD والأقراص الصلبة (HDD) بمقاسَي 2.5″ و3.5″ ومشغّلات الأقراص الضوئية (DVD).' },
    easy: { en: 'Old IDE was like 16 people trying to walk through a door side by side. SATA is one fast runner through a narrow door — simpler, and quicker.',
            ar: 'كان IDE القديم مثل 16 شخصًا يحاولون عبور باب معًا جنبًا إلى جنب، أمّا SATA فعدّاء سريع واحد يعبر بابًا ضيقًا — أبسط وأسرع.' },
    key: [
      { en: 'Data: a thin 7-pin L-shaped cable. Power: a separate 15-pin SATA cable from the PSU.', ar: 'البيانات: كابل رفيع بسبعة أطراف على شكل L. الطاقة: كابل SATA منفصل بـ 15 طرفًا من المزوّد.' },
      { en: 'SATA III: 6 Gb/s line rate ≈ 600 MB/s of real data (8b/10b: 10 bits sent for every 8 data bits).', ar: 'SATA III: معدّل خط 6 Gb/s ≈ ‏600 MB/s بيانات فعلية (ترميز 8b/10b: تُرسل 10 بتات لكل 8 بتات بيانات).' },
      { en: 'One drive per port. In AHCI mode drives can be hot-plugged (connected while the PC is on).', ar: 'قرص واحد لكل منفذ. وفي وضع AHCI يمكن توصيل الأقراص أثناء تشغيل الحاسوب.' }
    ],
    how: [
      { en: 'SATA replaced the older parallel IDE (PATA).', ar: 'حلّ SATA محل IDE المتوازي القديم (PATA).' },
      { en: 'IDE used a wide 40-pin, 80-wire ribbon cable, sent 16 bits at once, and two drives shared it (master/slave).', ar: 'استخدم IDE كابلًا شريطيًا عريضًا بـ 40 طرفًا و80 سلكًا، ينقل 16 بت في وقت واحد، ويتقاسمه قرصان (رئيسي/تابع).' },
      { en: 'SATA is serial and differential (each signal on a wire pair), so it is faster on a thin cable that also helps airflow.', ar: 'SATA تسلسلي وتفاضلي (كل إشارة على زوج أسلاك)، فهو أسرع بكابل رفيع يحسّن تدفق الهواء أيضًا.' },
      { en: 'A hard drive (≈150–250 MB/s) cannot fill SATA III. A SATA SSD reaches about 550 MB/s.', ar: 'لا يستطيع القرص الصلب (نحو 150–250 MB/s) ملء SATA III، بينما يصل قرص SATA SSD إلى نحو 550 MB/s.' }
    ],
    terms: [
      { t: 'HDD / SSD', en: 'HDD = spinning magnetic disk. SSD = flash chips, no moving parts.', ar: 'HDD قرص مغناطيسي دوّار، وSSD شرائح فلاش بلا أجزاء متحركة.' },
      { t: 'Parallel / serial', en: 'Parallel = many bits side by side. Serial = one after another.', ar: 'المتوازي: بتات كثيرة جنبًا إلى جنب. التسلسلي: واحد تلو الآخر.' },
      { t: 'Differential', en: 'A signal sent on two wires as opposites — it resists noise.', ar: 'التفاضلي: إشارة تُرسل على سلكين بشكل متعاكس، فتقاوم التشويش.' },
      { t: 'Hot-plug · AHCI', en: 'Hot-plug = connect while running. AHCI = the standard SATA mode that allows it.', ar: 'التوصيل أثناء التشغيل، وAHCI هو وضع SATA القياسي الذي يسمح بذلك.' }
    ],
    tips: [
      { en: 'Hard drives are still the cheapest storage per terabyte — ideal for backups and video archives.', ar: 'لا تزال الأقراص الصلبة أرخص تخزين لكل تيرابايت — مثالية للنسخ الاحتياطي وأرشيف الفيديو.' },
      { en: 'The L-shape stops you plugging the cable in upside down.', ar: 'يمنعك شكل L من توصيل الكابل مقلوبًا.' },
      { en: 'Connect the boot drive to the lowest-numbered port to keep the setup clear.', ar: 'صِل قرص الإقلاع بالمنفذ ذي الرقم الأصغر لتبقى الإعدادات واضحة.' }
    ],
    spec: ['SATA III · 6 Gb/s', '≈600 MB/s', '7-pin · 15-pin']
  },
  {
    id: 'firmware', cat: 'system', widget: 'firmware', parts: ['bios', 'cmos'],
    name: { en: 'BIOS / UEFI Firmware & CMOS Battery', ar: 'البرنامج الثابت BIOS / UEFI وبطارية CMOS' },
    fn: { en: 'Firmware is the first program that runs: it checks and starts the hardware. A coin battery keeps the clock and settings.',
          ar: 'البرنامج الثابت هو أول برنامج يعمل: يفحص العتاد ويشغّله. وتحفظ بطارية زرّية الساعة والإعدادات.' },
    easy: { en: 'Like a pilot’s pre-flight checklist: check the engine (CPU), the fuel (memory) and the instruments (graphics) — then take off (load the operating system).',
            ar: 'مثل قائمة فحص الطيّار قبل الإقلاع: يفحص المحرّك (المعالج) والوقود (الذاكرة) والعدّادات (الرسوميات)، ثم يُقلع (يحمّل نظام التشغيل).' },
    key: [
      { en: 'The firmware lives in a small SPI flash chip on the board.', ar: 'يُخزَّن البرنامج الثابت في شريحة فلاش SPI صغيرة على اللوحة.' },
      { en: 'At power-on it runs POST (Power-On Self-Test): checks CPU, memory and graphics, then loads a boot loader.', ar: 'عند التشغيل يجري الفحص الذاتي POST: يفحص المعالج والذاكرة والرسوميات، ثم يحمّل مُحمِّل الإقلاع.' },
      { en: 'A 3 V CR2032 coin cell powers the real-time clock (RTC) while the PC is unplugged.', ar: 'تغذّي بطارية CR2032 بجهد 3 V ساعة الوقت الحقيقي (RTC) عندما يكون الحاسوب مفصولًا.' }
    ],
    how: [
      { en: 'UEFI is the modern replacement for the old (legacy) BIOS.', ar: 'UEFI هو البديل الحديث لـ BIOS القديم (التقليدي).' },
      { en: 'UEFI boots from GPT disks larger than 2 TiB and supports Secure Boot (only trusted software may start).', ar: 'يُقلع UEFI من أقراص GPT الأكبر من 2 TiB، ويدعم الإقلاع الآمن Secure Boot (لا يبدأ إلا البرنامج الموثوق).' },
      { en: 'It also has a graphical setup you use with a mouse, and it boots faster.', ar: 'وفيه أيضًا واجهة إعداد رسومية تُستخدم بالفأرة، ويُقلع أسرع.' },
      { en: 'Legacy BIOS used MBR: at most 2 TiB per disk and four primary partitions.', ar: 'استخدم BIOS التقليدي تقسيم MBR: حدّ أقصى 2 TiB لكل قرص وأربعة أقسام أساسية.' },
      { en: 'A firmware update rewrites the SPI flash chip.', ar: 'تحديث البرنامج الثابت يعيد كتابة شريحة SPI.' }
    ],
    terms: [
      { t: 'Firmware', en: 'Software stored in a chip; it stays when the power is off.', ar: 'البرنامج الثابت: برنامج مخزّن في شريحة يبقى عند انقطاع الطاقة.' },
      { t: 'POST', en: 'Power-On Self-Test: the hardware check at start-up.', ar: 'الفحص الذاتي عند التشغيل: فحص العتاد عند البدء.' },
      { t: 'Boot loader', en: 'A small program that starts the operating system.', ar: 'مُحمِّل الإقلاع: برنامج صغير يشغّل نظام التشغيل.' },
      { t: 'GPT / MBR', en: 'Two ways of dividing a disk into partitions. GPT is newer.', ar: 'طريقتان لتقسيم القرص إلى أقسام، وGPT هي الأحدث.' },
      { t: 'RTC', en: 'Real-Time Clock: keeps the date and time.', ar: 'ساعة الوقت الحقيقي: تحفظ التاريخ والوقت.' }
    ],
    tips: [
      { en: 'Bad settings? Clear CMOS: use the jumper or button, or remove the battery for a few minutes.', ar: 'إعدادات خاطئة؟ امسح CMOS بالوصلة أو الزر، أو انزع البطارية بضع دقائق.' },
      { en: 'Clock resets every time the PC is unplugged? Replace the CR2032 battery.', ar: 'الساعة تُعاد ضبطها كلما فُصل الحاسوب؟ استبدل بطارية CR2032.' },
      { w: 1, en: 'Never cut the power during a firmware update.', ar: 'لا تقطع الكهرباء أبدًا أثناء تحديث البرنامج الثابت.' }
    ],
    spec: ['SPI flash', 'POST → boot', 'CR2032 · 3 V']
  },
  {
    id: 'fans', cat: 'cooling', widget: 'fan', parts: ['fan'],
    name: { en: 'Fan Headers', ar: 'رؤوس توصيل المراوح' },
    fn: { en: 'Fan headers power the CPU cooler and case fans, and let the board measure and control their speed.',
          ar: 'تغذّي رؤوس المراوح مبرّد المعالج ومراوح الصندوق، وتتيح للوحة قياس سرعتها والتحكم بها.' },
    easy: { en: 'PWM is like flicking a switch on and off very fast: the longer it stays on in each flick, the faster the fan spins.',
            ar: 'نظام PWM مثل تشغيل مفتاح وإطفائه بسرعة كبيرة: كلما بقي مشغّلًا مدة أطول في كل مرة، دارت المروحة أسرع.' },
    key: [
      { en: '3-pin (DC): speed is changed by changing the supply voltage.', ar: 'ثلاثة أطراف (DC): تتغيّر السرعة بتغيير جهد التغذية.' },
      { en: '4-pin (PWM): a constant 12 V plus a 25 kHz PWM control signal.', ar: 'أربعة أطراف (PWM): ‏12 V ثابتة مع إشارة تحكّم PWM بتردد 25 kHz.' },
      { en: 'Tach pin: 2 pulses per turn, so the firmware can count the RPM.', ar: 'طرف Tach: نبضتان لكل دورة، ليحسب البرنامج الثابت عدد الدورات RPM.' }
    ],
    how: [
      { en: 'With PWM the board changes the <b>duty cycle</b> — the % of each period the signal is high (ON).', ar: 'في PWM تغيّر اللوحة <b>نسبة التشغيل</b>: النسبة المئوية من كل دورة تكون فيها الإشارة مرتفعة.' },
      { en: 'Electronics inside the fan switch the motor to match. This allows very slow, quiet speeds.', ar: 'تشغّل الدائرة داخل المروحة المحرّك وفقها، وهذا يتيح سرعات منخفضة جدًا وهادئة.' },
      { en: 'A 3-pin fan on a 4-pin header still works, in DC mode.', ar: 'المروحة ذات الأطراف الثلاثة تعمل على رأس رباعي في وضع DC.' },
      { en: 'A fan curve links temperature to speed: hotter → faster.', ar: 'منحنى المروحة يربط الحرارة بالسرعة: أسخن ← أسرع.' },
      { en: 'Example: 1,200 RPM × 2 pulses ÷ 60 s = 40 pulses per second (40 Hz) on the Tach pin.', ar: 'مثال: 1200 RPM × نبضتان ÷ 60 ثانية = 40 نبضة في الثانية (40 Hz) على طرف Tach.' }
    ],
    terms: [
      { t: 'PWM', en: 'Pulse Width Modulation: control by changing how long a pulse is ON.', ar: 'تعديل عرض النبضة: التحكم بتغيير مدة تشغيل النبضة.' },
      { t: 'Duty cycle', en: 'The percentage of time the signal is ON.', ar: 'نسبة التشغيل: النسبة المئوية من الوقت تكون فيها الإشارة مشغّلة.' },
      { t: 'Tach', en: 'Tachometer: the wire that reports the fan speed.', ar: 'مقياس السرعة: السلك الذي يُبلغ عن سرعة المروحة.' },
      { t: 'RPM', en: 'Revolutions per minute: how many turns in one minute.', ar: 'دورة في الدقيقة: عدد اللفات في دقيقة واحدة.' },
      { t: 'Fan curve', en: 'A setting that links temperature to fan speed.', ar: 'منحنى المروحة: إعداد يربط الحرارة بسرعة المروحة.' }
    ],
    tips: [
      { w: 1, en: 'Always connect the CPU cooler to CPU_FAN — many boards warn or refuse to boot if they see no speed there.', ar: 'صِل مبرّد المعالج دائمًا برأس CPU_FAN — كثير من اللوحات تحذّر أو ترفض الإقلاع إذا لم ترصد سرعة عليه.' },
      { en: 'One header usually supplies about 1 A (12 W). For many fans, use a powered hub.', ar: 'يوفّر الرأس الواحد عادةً نحو 1 A ‏(12 W). وللمراوح الكثيرة استخدم موزّعًا مغذّى.' }
    ],
    spec: ['3-pin DC', '4-pin PWM · 25 kHz', 'Tach: 2 pulses/rev']
  },
  {
    id: 'headers', cat: 'io', widget: 'headers', parts: ['fpanel', 'usb2', 'usb3'],
    name: { en: 'Front-Panel & USB Headers', ar: 'رؤوس اللوحة الأمامية وUSB' },
    fn: { en: 'Small groups of pins inside the PC for the case’s power button, LEDs and front USB ports.',
          ar: 'مجموعات أطراف صغيرة داخل الحاسوب لزر التشغيل والمصابيح ومنافذ USB الأمامية في الصندوق.' },
    easy: { en: 'The power button works like a doorbell: it connects only while you press it. The board “hears the ring” and switches the PC on.',
            ar: 'يعمل زر التشغيل مثل جرس الباب: يوصل فقط أثناء الضغط عليه، فـ«تسمع» اللوحة الرنين وتشغّل الحاسوب.' },
    key: [
      { en: 'F_PANEL: power switch, reset switch, power LED and drive-activity LED.', ar: 'F_PANEL: زر التشغيل وزر إعادة التشغيل ومصباح الطاقة ومصباح نشاط القرص.' },
      { en: 'USB 2.0 header: 9 pins, two ports, 480 Mb/s.', ar: 'رأس USB 2.0: تسعة أطراف، منفذان، 480 Mb/s.' },
      { en: 'USB 3 header: 19-pin blue connector, two ports, 5 Gb/s.', ar: 'رأس USB 3: موصل أزرق بـ 19 طرفًا، منفذان، 5 Gb/s.' }
    ],
    how: [
      { en: 'The power button is a momentary switch: it connects only while pressed.', ar: 'زر التشغيل مفتاح لحظي: يوصل فقط أثناء الضغط.' },
      { en: 'Pressing it shorts PWR_SW to ground for a moment.', ar: 'الضغط عليه يوصل PWR_SW بالأرضي لحظة.' },
      { en: 'The board answers by pulling PS_ON# low, which starts the PSU.', ar: 'تستجيب اللوحة بخفض PS_ON#‏، فيعمل المزوّد.' },
      { en: 'Switch pins have no polarity (either way works). LED pins do (+ / −).', ar: 'أطراف المفاتيح بلا قطبية (أي اتجاه يعمل)، أمّا أطراف المصابيح فلها قطبية (+ / −).' },
      { en: 'The missing pin in every header is a key that stops reversed connection.', ar: 'الطرف المفقود في كل رأس مفتاح يمنع التوصيل المعكوس.' }
    ],
    terms: [
      { t: 'Header', en: 'A group of pins on the board for an internal cable.', ar: 'الرأس: مجموعة أطراف على اللوحة لكابل داخلي.' },
      { t: 'Momentary switch', en: 'A switch that connects only while pressed.', ar: 'المفتاح اللحظي: يوصل فقط أثناء الضغط.' },
      { t: 'Short (to ground)', en: 'Connect a pin directly to 0 V.', ar: 'التوصيل بالأرضي: وصل الطرف مباشرة بـ 0 V.' },
      { t: 'Polarity', en: 'Which side is + and which is −. LEDs need it right.', ar: 'القطبية: أي طرف موجب وأيّها سالب، والمصابيح تحتاجها صحيحة.' }
    ],
    tips: [
      { en: 'Follow the labels printed next to F_PANEL, or the manual diagram — it is the trickiest step of a build.', ar: 'اتبع الكتابات المطبوعة بجانب F_PANEL أو مخطط الدليل — فهي أدق خطوة في التجميع.' },
      { en: 'LED wires reversed? The LED just stays off — no damage.', ar: 'أسلاك المصباح معكوسة؟ لن يضيء فقط، ولا ضرر.' },
      { w: 1, en: 'Power-switch wire on the wrong pins? The PC will not start.', ar: 'سلك زر التشغيل على أطراف خاطئة؟ لن يعمل الحاسوب.' }
    ],
    spec: ['F_PANEL 2×5', 'USB 2.0 · 9-pin', 'USB 3 · 19-pin']
  },
  {
    id: 'io', cat: 'io', widget: 'io', parts: ['io', 'audio'],
    name: { en: 'Rear I/O Panel', ar: 'لوحة المنافذ الخلفية' },
    fn: { en: 'The connectors on the back of the PC for devices, monitors, network and sound.',
          ar: 'الموصلات في الجهة الخلفية للحاسوب للأجهزة والشاشات والشبكة والصوت.' },
    easy: { en: 'The I/O panel is the PC’s reception desk: every outside device — keyboard, monitor, network cable, speakers — checks in here.',
            ar: 'لوحة المنافذ هي «مكتب الاستقبال» للحاسوب: كل جهاز خارجي — لوحة المفاتيح والشاشة وكابل الشبكة والسمّاعات — يدخل من هنا.' },
    key: [
      { en: 'USB-A and USB-C ports for devices and external storage.', ar: 'منافذ USB-A وUSB-C للأجهزة ووحدات التخزين الخارجية.' },
      { en: 'RJ-45 Ethernet for wired network; antenna connectors on Wi-Fi boards.', ar: 'منفذ Ethernet ‏RJ-45 للشبكة السلكية، وموصلات هوائي في لوحات Wi-Fi.' },
      { en: 'Display outputs (HDMI, DisplayPort) and colour-coded audio jacks.', ar: 'مخارج العرض (HDMI وDisplayPort) ومقابس صوت ملوّنة حسب وظيفتها.' }
    ],
    how: [
      { en: 'Display outputs on the board work only if the CPU has integrated (built-in) graphics.', ar: 'تعمل مخارج العرض في اللوحة فقط إذا كان في المعالج رسوميات مدمجة.' },
      { en: 'With a graphics card installed, connect the monitor to the card, not the board.', ar: 'عند تركيب بطاقة رسوميات، صِل الشاشة بالبطاقة لا باللوحة.' },
      { en: 'Audio jacks use the PC 99 colour code: <b>green</b> = line out (speakers), <b>pink</b> = microphone, <b>light blue</b> = line in.', ar: 'تتبع مقابس الصوت ترميز PC 99: <b>الأخضر</b> = خرج الصوت (السمّاعات)، <b>الوردي</b> = الميكروفون، <b>الأزرق الفاتح</b> = دخل الصوت.' },
      { en: 'The audio codec chip converts digital data into analogue sound, and back.', ar: 'تحوّل شريحة ترميز الصوت (Codec) البيانات الرقمية إلى صوت تناظري، والعكس.' }
    ],
    terms: [
      { t: 'I/O', en: 'Input / Output: data coming in and going out.', ar: 'الإدخال/الإخراج: بيانات تدخل وبيانات تخرج.' },
      { t: 'Integrated graphics', en: 'A graphics processor built into the CPU.', ar: 'الرسوميات المدمجة: معالج رسوميات داخل المعالج.' },
      { t: 'Codec', en: 'Coder–decoder: the chip that turns data into sound and back.', ar: 'المرمّز/فاكّ الترميز: شريحة تحوّل البيانات إلى صوت والعكس.' },
      { t: 'Analogue / digital', en: 'Analogue = a smooth wave (sound). Digital = 1s and 0s.', ar: 'التناظري موجة متصلة (الصوت)، والرقمي أصفار وآحاد.' }
    ],
    tips: [
      { w: 1, en: 'Workshop classic: a new PC shows a black screen because the monitor is plugged into the motherboard HDMI while a graphics card is installed.', ar: 'حالة متكرّرة في الورشة: حاسوب جديد بشاشة سوداء لأن الشاشة موصولة بمنفذ HDMI في اللوحة رغم تركيب بطاقة رسوميات.' },
      { en: 'Fix: move the monitor cable to the graphics card.', ar: 'الحل: انقل كابل الشاشة إلى بطاقة الرسوميات.' }
    ],
    spec: ['USB-A · USB-C', 'RJ-45', 'HDMI · DP · Audio']
  }
];
MB.topic = function (id) { return MB.TOPICS.filter(function (t) { return t.id === id; })[0]; };

/* ------------------------------------------------------------------
 * PARTS — clickable regions of the SVG board (viewBox 1220 × 976)
 * ------------------------------------------------------------------ */
MB.PARTS = [
  { id: 'cpu', topic: 'cpu', cat: 'compute', short: 'CPU',
    name: { en: 'CPU Socket', ar: 'مقبس المعالج' },
    info: { en: 'Holds the processor. Its pins connect the CPU to power, memory channels and PCIe lanes.', ar: 'يثبّت المعالج، وتوصله أطرافه بالطاقة وقنوات الذاكرة ومسارات PCIe.' },
    spec: 'LGA', areas: [[292, 182, 338, 316]] },
  { id: 'vrm', topic: 'vrm', cat: 'power', short: 'VRM',
    name: { en: 'VRM (under heatsinks)', ar: 'منظّم الجهد VRM (تحت المشتّتات)' },
    info: { en: 'Turns 12 V into the low CPU core voltage (Vcore). The heatsinks on top carry away the heat from its MOSFET switches.', ar: 'يحوّل 12 V إلى جهد نواة المعالج المنخفض (Vcore). وتسحب المشتّتات فوقه حرارة مفاتيح MOSFET.' },
    spec: '12 V → Vcore', areas: [[244, 20, 400, 150], [114, 150, 150, 376]] },
  { id: 'eps', topic: 'power', cat: 'power', short: 'EPS',
    name: { en: 'CPU Power (EPS 12V)', ar: 'طاقة المعالج (EPS 12V)' },
    info: { en: '8-pin +12 V input only for the CPU’s VRM — the CPU’s own power cable.', ar: 'مدخل ‎+12 V بثمانية أطراف لـ VRM المعالج فقط — كابل الطاقة الخاص بالمعالج.' },
    spec: '8-pin', areas: [[132, 12, 104, 60]] },
  { id: 'atx24', topic: 'power', cat: 'power', short: 'ATX 24',
    name: { en: 'ATX 24-pin Power', ar: 'طاقة ATX ذات 24 طرفًا' },
    info: { en: 'Main power input from the PSU: 3.3 V, 5 V, 12 V, standby power (on even when the PC is off) and control signals.', ar: 'مدخل الطاقة الرئيسي من المزوّد: 3.3 V و5 V و12 V وطاقة الاستعداد (موجودة حتى والحاسوب مطفأ) وإشارات التحكم.' },
    spec: '24-pin', areas: [[1130, 246, 82, 300]] },
  { id: 'dimm', topic: 'memory', cat: 'memory', short: 'DIMM',
    name: { en: 'DIMM Memory Slots', ar: 'فتحات الذاكرة DIMM' },
    info: { en: 'Four slots in two channels (A and B) — two separate data paths to the CPU. Use A2 + B2 for two modules.', ar: 'أربع فتحات في قناتين (A وB)، أي مساران منفصلان للبيانات إلى المعالج. استخدم A2 + B2 عند تركيب وحدتين.' },
    spec: 'DDR5 · 4 slots', areas: [[686, 36, 194, 590]] },
  { id: 'chipset', topic: 'chipset', cat: 'system', short: 'PCH',
    name: { en: 'Chipset (PCH)', ar: 'الشريحة (PCH)' },
    info: { en: 'Traffic centre for SATA, USB, audio, network (LAN) and extra PCIe lanes. It talks to the CPU over a link called DMI.', ar: 'مركز حركة لـ SATA وUSB والصوت والشبكة ومسارات PCIe الإضافية، ويتواصل مع المعالج عبر وصلة اسمها DMI.' },
    spec: 'DMI', areas: [[852, 652, 216, 186]] },
  { id: 'pcie16', topic: 'pcie', cat: 'expansion', short: 'PCIe x16',
    name: { en: 'PCIe x16 Slot (CPU)', ar: 'فتحة PCIe x16 (المعالج)' },
    info: { en: 'Reinforced primary slot wired to the CPU — the place for the graphics card.', ar: 'الفتحة الرئيسية المدعّمة المتصلة بالمعالج — مكان بطاقة الرسوميات.' },
    spec: 'x16 · CPU', areas: [[218, 590, 412, 52]] },
  { id: 'pciex1', topic: 'pcie', cat: 'expansion', short: 'PCIe x1',
    name: { en: 'PCIe x1 Slot', ar: 'فتحة PCIe x1' },
    info: { en: 'One-lane slot for Wi-Fi, sound or network cards, usually via the chipset.', ar: 'فتحة بمسار واحد لبطاقات Wi-Fi أو الصوت أو الشبكة، غالبًا عبر الشريحة.' },
    spec: 'x1 · PCH', areas: [[218, 680, 128, 46]] },
  { id: 'pcie4', topic: 'pcie', cat: 'expansion', short: 'PCIe x4',
    name: { en: 'PCIe x16 Slot (x4 electrical)', ar: 'فتحة PCIe x16 (‏x4 كهربائيًا)' },
    info: { en: 'Looks like an x16 slot, but only four lanes are wired — through the chipset.', ar: 'تبدو مثل فتحة x16، لكن أربعة مسارات فقط موصولة — عبر الشريحة.' },
    spec: 'x16 phys · x4', areas: [[218, 760, 412, 48]] },
  { id: 'm2a', topic: 'm2', cat: 'storage', short: 'M.2_1',
    name: { en: 'M.2 Slot 1 (with heatsink)', ar: 'فتحة M.2 الأولى (مع مشتّت)' },
    info: { en: 'NVMe slot wired to CPU PCIe lanes — the fastest place for the system SSD.', ar: 'فتحة NVMe متصلة بمسارات PCIe للمعالج — أسرع مكان لقرص النظام.' },
    spec: 'PCIe x4 · CPU', areas: [[258, 508, 392, 74]] },
  { id: 'm2b', topic: 'm2', cat: 'storage', short: 'M.2_2',
    name: { en: 'M.2 Slot 2', ar: 'فتحة M.2 الثانية' },
    info: { en: 'Second M.2 slot through the chipset; standoff holes for 2242 / 2260 / 2280.', ar: 'فتحة M.2 ثانية عبر الشريحة مع ثقوب تثبيت لمقاسات 2242 / 2260 / 2280.' },
    spec: 'PCIe x4 · PCH', areas: [[362, 672, 360, 58]] },
  { id: 'sata', topic: 'sata', cat: 'storage', short: 'SATA',
    name: { en: 'SATA Ports', ar: 'منافذ SATA' },
    info: { en: 'Four right-angled SATA III ports for 2.5″/3.5″ drives.', ar: 'أربعة منافذ SATA III بزاوية قائمة للأقراص 2.5″/3.5″.' },
    spec: '6 Gb/s', areas: [[1108, 670, 108, 200]] },
  { id: 'bios', topic: 'firmware', cat: 'system', short: 'BIOS',
    name: { en: 'UEFI Firmware Chip (SPI flash)', ar: 'شريحة البرنامج الثابت UEFI (SPI)' },
    info: { en: 'A small 8-pin memory chip (SPI flash) that stores the UEFI firmware — the first program the CPU runs.', ar: 'شريحة ذاكرة صغيرة بثمانية أطراف (SPI) تخزّن البرنامج الثابت UEFI — أول برنامج ينفّذه المعالج.' },
    spec: 'SPI', areas: [[984, 856, 70, 52]] },
  { id: 'cmos', topic: 'firmware', cat: 'system', short: 'CMOS',
    name: { en: 'CMOS Battery', ar: 'بطارية CMOS' },
    info: { en: 'CR2032 coin cell that keeps the real-time clock running when the PC is unplugged.', ar: 'بطارية زرّية CR2032 تُبقي ساعة الوقت الحقيقي تعمل عند فصل الحاسوب.' },
    spec: 'CR2032 · 3 V', areas: [{ c: [770, 858], r: 44 }] },
  { id: 'fan', topic: 'fans', cat: 'cooling', short: 'FAN',
    name: { en: 'Fan Headers', ar: 'رؤوس المراوح' },
    info: { en: 'CPU_FAN next to the socket plus system fan headers around the board.', ar: 'رأس CPU_FAN بجانب المقبس بالإضافة إلى رؤوس مراوح النظام حول اللوحة.' },
    spec: '4-pin PWM', areas: [[648, 22, 58, 34], [934, 18, 58, 34], [890, 922, 58, 38]] },
  { id: 'fpanel', topic: 'headers', cat: 'io', short: 'F_PANEL',
    name: { en: 'Front-Panel Header', ar: 'رأس اللوحة الأمامية' },
    info: { en: 'Power switch, reset switch and LEDs of the case.', ar: 'زر التشغيل وزر إعادة التشغيل ومصابيح الصندوق.' },
    spec: '2×5', areas: [[1074, 918, 90, 46]] },
  { id: 'usb2', topic: 'headers', cat: 'io', short: 'USB 2',
    name: { en: 'USB 2.0 Headers', ar: 'رؤوس USB 2.0' },
    info: { en: 'Two 9-pin headers, each serving two front USB 2.0 ports.', ar: 'رأسان بتسعة أطراف، يخدم كل منهما منفذَي USB 2.0 أماميين.' },
    spec: '9-pin', areas: [[506, 918, 172, 46]] },
  { id: 'usb3', topic: 'headers', cat: 'io', short: 'USB 3',
    name: { en: 'USB 3 Header', ar: 'رأس USB 3' },
    info: { en: '19-pin connector for two front USB 3 (5 Gb/s) ports.', ar: 'موصل بـ 19 طرفًا لمنفذَي USB 3 أماميين (5 Gb/s).' },
    spec: '19-pin', areas: [[1136, 556, 74, 100]] },
  { id: 'audio', topic: 'io', cat: 'io', short: 'AUDIO',
    name: { en: 'Audio Codec & HD Audio Header', ar: 'شريحة الصوت ورأس HD Audio' },
    info: { en: 'The audio codec chip (turns data into sound), audio capacitors on a separated area of the board to keep out noise, and the front audio header.', ar: 'شريحة ترميز الصوت (تحوّل البيانات إلى صوت)، ومكثّفات صوتية في منطقة مفصولة من اللوحة لإبعاد التشويش، ورأس الصوت الأمامي.' },
    spec: 'HDA', areas: [[24, 640, 168, 326]] },
  { id: 'io', topic: 'io', cat: 'io', short: 'I/O',
    name: { en: 'Rear I/O Ports', ar: 'المنافذ الخلفية' },
    info: { en: 'USB, Ethernet, display and audio connectors that face the back of the case.', ar: 'موصلات USB والشبكة والعرض والصوت المواجهة لخلف الصندوق.' },
    spec: 'USB · LAN · HDMI', areas: [[-18, 24, 116, 586]] }
];
MB.part = function (id) { return MB.PARTS.filter(function (p) { return p.id === id; })[0]; };

/* Board zones (anatomy overview slide) */
MB.ZONES = [
  { id: 'proc', parts: ['cpu', 'vrm'], name: { en: 'Processing core', ar: 'قلب المعالجة' },
    text: { en: 'CPU socket surrounded by the VRM power stages that feed it.', ar: 'مقبس المعالج محاطًا بمراحل طاقة VRM التي تغذّيه.' } },
  { id: 'mem', parts: ['dimm'], name: { en: 'Memory', ar: 'الذاكرة' },
    text: { en: 'DIMM slots placed right next to the CPU to keep memory traces short.', ar: 'فتحات DIMM بجوار المعالج مباشرة لتقصير مسارات الذاكرة.' } },
  { id: 'pwr', parts: ['atx24', 'eps'], name: { en: 'Power input', ar: 'مداخل الطاقة' },
    text: { en: 'ATX 24-pin at the edge for the board, EPS 12V at the top for the CPU.', ar: 'موصل ATX ذو 24 طرفًا على الحافة للوحة، وEPS 12V في الأعلى للمعالج.' } },
  { id: 'exp', parts: ['pcie16', 'pciex1', 'pcie4', 'm2a', 'm2b'], name: { en: 'Expansion & fast storage', ar: 'التوسعة والتخزين السريع' },
    text: { en: 'PCIe slots and M.2 sockets in the lower half of the board.', ar: 'فتحات PCIe ومقابس M.2 في النصف السفلي من اللوحة.' } },
  { id: 'hub', parts: ['chipset', 'sata', 'bios', 'cmos'], name: { en: 'Chipset, storage & firmware', ar: 'الشريحة والتخزين والبرنامج الثابت' },
    text: { en: 'The PCH with its SATA ports, the UEFI chip and the CMOS battery.', ar: 'الشريحة PCH مع منافذ SATA وشريحة UEFI وبطارية CMOS.' } },
  { id: 'con', parts: ['io', 'audio', 'usb2', 'usb3', 'fpanel', 'fan'], name: { en: 'Connectivity & headers', ar: 'الاتصال ورؤوس التوصيل' },
    text: { en: 'Rear I/O on the left edge; internal headers along the bottom and right edges.', ar: 'المنافذ الخلفية على الحافة اليسرى، ورؤوس التوصيل الداخلية على الحافتين السفلية واليمنى.' } }
];

/* PCB stack-up (what-is slide) — a typical 4-layer stack; desktop boards commonly use 6–8 layers */
MB.LAYERS = [
  { c: '#e8eef8', t: 6,  name: { en: 'Silkscreen', ar: 'طبقة الطباعة' }, d: { en: 'White printed labels: part names, pin 1 marks, connector names.', ar: 'كتابات مطبوعة بيضاء: أسماء القطع وعلامة الطرف 1 وأسماء الموصلات.' } },
  { c: '#14306a', t: 10, name: { en: 'Solder mask', ar: 'القناع العازل' }, d: { en: 'The coloured protective coat over the copper. It insulates the copper and stops solder joining two pins by mistake (a solder bridge).', ar: 'الطلاء الملوّن الواقي فوق النحاس. يعزل النحاس ويمنع اللحام من وصل طرفين بالخطأ (جسر لحام).' } },
  { c: '#d98b3a', t: 10, name: { en: 'Copper L1 · signal', ar: 'نحاس L1 · إشارات' }, d: { en: 'Top copper layer: traces carrying data signals between chips.', ar: 'طبقة النحاس العليا: مسارات تنقل إشارات البيانات بين الشرائح.' } },
  { c: '#3f5a3a', t: 22, name: { en: 'Prepreg (FR-4)', ar: 'طبقة عازلة (FR-4)' }, d: { en: 'Glass-fibre sheets soaked in epoxy glue. They insulate and stick the layers together.', ar: 'صفائح من الألياف الزجاجية مشبعة بغراء الإيبوكسي، تعزل الطبقات وتلصقها ببعضها.' } },
  { c: '#c9772c', t: 10, name: { en: 'Copper L2 · ground plane', ar: 'نحاس L2 · مستوى أرضي' }, d: { en: 'A full sheet of copper at 0 V. It gives fast signals a clean return path and shields them from noise.', ar: 'صفيحة نحاس كاملة عند 0 V، تمنح الإشارات السريعة مسار عودة نظيفًا وتحميها من التشويش.' } },
  { c: '#556b4a', t: 34, name: { en: 'Core (FR-4)', ar: 'القلب (FR-4)' }, d: { en: 'Rigid fibreglass core that gives the board its strength.', ar: 'قلب صلب من الألياف الزجاجية يمنح اللوحة متانتها.' } },
  { c: '#c9772c', t: 10, name: { en: 'Copper L3 · power plane', ar: 'نحاس L3 · مستوى الطاقة' }, d: { en: 'Wide copper areas distributing supply voltages.', ar: 'مساحات نحاسية عريضة لتوزيع جهود التغذية.' } },
  { c: '#3f5a3a', t: 22, name: { en: 'Prepreg (FR-4)', ar: 'طبقة عازلة (FR-4)' }, d: { en: 'Insulating bonding layer.', ar: 'طبقة لاصقة عازلة.' } },
  { c: '#d98b3a', t: 10, name: { en: 'Copper L4 · signal', ar: 'نحاس L4 · إشارات' }, d: { en: 'Bottom signal layer for more routing space.', ar: 'طبقة إشارات سفلية لمساحة توجيه إضافية.' } },
  { c: '#14306a', t: 10, name: { en: 'Solder mask', ar: 'القناع العازل' }, d: { en: 'Protective coating on the underside.', ar: 'طلاء واقٍ على الوجه السفلي.' } }
];

/* PCIe */
MB.PCIE_GEN = { 3: 0.985, 4: 1.969, 5: 3.938 };
MB.PCIE_GT = { 3: 8, 4: 16, 5: 32 };
MB.PCIE = [
  { lanes: 1,  use: { en: 'Wi-Fi, sound and network cards', ar: 'بطاقات Wi-Fi والصوت والشبكة' } },
  { lanes: 4,  use: { en: 'NVMe adapters, 10 GbE network, capture cards', ar: 'محوّلات NVMe وبطاقات شبكة 10 GbE وبطاقات الالتقاط' } },
  { lanes: 8,  use: { en: 'RAID / server cards; a GPU when two cards share the x16 lanes', ar: 'بطاقات RAID والخوادم، وبطاقة رسوميات عند تقاسم مسارات x16 بين بطاقتين' } },
  { lanes: 16, use: { en: 'Graphics cards — the most bandwidth', ar: 'بطاقات الرسوميات — أعلى نطاق ترددي' } }
];

/* Form factors (mm) */
MB.FORM_FACTORS = [
  { id: 'itx',  name: 'Mini-ITX',  w: 170, h: 170, ram: { en: '2', ar: '2' }, slots: { en: '1', ar: '1' },
    use: { en: 'Compact, small-form-factor PCs', ar: 'الحواسيب المدمجة صغيرة الحجم' } },
  { id: 'matx', name: 'Micro-ATX', w: 244, h: 244, ram: { en: '2 – 4', ar: '2 – 4' }, slots: { en: 'up to 4', ar: 'حتى 4' },
    use: { en: 'Budget & mainstream builds', ar: 'الأجهزة الاقتصادية والمتوسطة' } },
  { id: 'atx',  name: 'ATX',       w: 305, h: 244, ram: { en: '4', ar: '4' }, slots: { en: 'up to 7', ar: 'حتى 7' },
    use: { en: 'Standard desktops & gaming', ar: 'الحواسيب المكتبية القياسية والألعاب' } },
  { id: 'eatx', name: 'E-ATX',     w: 305, h: 330, ram: { en: '4 – 8', ar: '4 – 8' }, slots: { en: '7+', ar: '7+' },
    use: { en: 'Workstations & high-end builds', ar: 'محطات العمل والأجهزة الاحترافية' } }
];
MB.CASES = [
  { id: 'sff',  name: { en: 'Small form factor', ar: 'صغير الحجم' }, boards: ['itx'], gpu: '1', fans: '1–3', slots: '2', b25: '0–2', b35: '0–3' },
  { id: 'mini', name: { en: 'Mini tower', ar: 'برج صغير' }, boards: ['matx', 'itx'], gpu: '1–2', fans: '2–5', slots: '4', b25: '0–4', b35: '2–6' },
  { id: 'mid',  name: { en: 'Mid tower', ar: 'برج متوسط' }, boards: ['atx', 'matx', 'itx'], gpu: '2–3', fans: '3–9', slots: '5–8', b25: '0–8', b35: '5–8' },
  { id: 'full', name: { en: 'Full tower', ar: 'برج كامل' }, boards: ['eatx', 'atx', 'matx', 'itx'], gpu: '3–4', fans: '6–12', slots: '7–12', b25: '0–12', b35: '5–14' }
];

/* ------------------------------------------------------------------
 * Data-flow block diagram (viewBox 1000 × 560)
 * ------------------------------------------------------------------ */
MB.FLOW_NODES = {
  panel:   { x: 40,  y: 30,  w: 130, h: 56,  label: { en: 'Power button', ar: 'زر التشغيل' }, kind: 'sys' },
  psu:     { x: 40,  y: 130, w: 130, h: 60,  label: { en: 'PSU', ar: 'مزوّد الطاقة' }, kind: 'power' },
  sata:    { x: 40,  y: 300, w: 130, h: 60,  label: { en: 'SATA SSD', ar: 'قرص SATA' }, kind: 'stor' },
  usb:     { x: 40,  y: 440, w: 130, h: 60,  label: { en: 'USB', ar: 'USB' }, kind: 'io' },
  vrm:     { x: 230, y: 130, w: 130, h: 60,  label: { en: 'VRM', ar: 'VRM' }, kind: 'power' },
  nvme:    { x: 230, y: 250, w: 130, h: 60,  label: { en: 'M.2 NVMe', ar: 'M.2 NVMe' }, kind: 'stor' },
  bios:    { x: 230, y: 400, w: 130, h: 60,  label: { en: 'UEFI flash', ar: 'ذاكرة UEFI' }, kind: 'sys' },
  cpu:     { x: 430, y: 140, w: 170, h: 140, label: { en: 'CPU', ar: 'المعالج' }, kind: 'core' },
  pch:     { x: 430, y: 400, w: 170, h: 70,  label: { en: 'Chipset (PCH)', ar: 'الشريحة PCH' }, kind: 'hub' },
  ram:     { x: 680, y: 50,  w: 140, h: 60,  label: { en: 'RAM (DIMM)', ar: 'الذاكرة RAM' }, kind: 'mem' },
  gpu:     { x: 680, y: 240, w: 140, h: 60,  label: { en: 'GPU', ar: 'بطاقة الرسوميات' }, kind: 'exp' },
  display: { x: 870, y: 240, w: 110, h: 60,  label: { en: 'Monitor', ar: 'الشاشة' }, kind: 'ext' },
  lan:     { x: 680, y: 390, w: 140, h: 56,  label: { en: 'Ethernet', ar: 'الشبكة' }, kind: 'io' },
  audio:   { x: 680, y: 480, w: 140, h: 56,  label: { en: 'Audio', ar: 'الصوت' }, kind: 'io' }
};
MB.FLOW_LINKS = [
  ['panel', 'psu',  '',           'sig',   'M105 58V160'],
  ['psu',   'vrm',  'EPS 12V',    'power', 'M105 160H295', 200, 146],
  ['vrm',   'cpu',  'Vcore',      'power', 'M295 160H400V190H515', 380, 146],
  ['cpu',   'ram',  'DDR',        'data',  'M515 170H640V80H750', 668, 140],
  ['cpu',   'gpu',  'PCIe x16',   'data',  'M515 250H640V270H750', 640, 236],
  ['gpu',   'display', 'HDMI/DP', 'data',  'M750 270H925', 845, 228],
  ['cpu',   'nvme', 'PCIe x4',    'data',  'M515 240H400V280H295', 395, 300],
  ['cpu',   'pch',  'DMI',        'data',  'M515 210V435', 540, 340],
  ['pch',   'bios', 'SPI',        'data',  'M515 430H295', 395, 422],
  ['pch',   'sata', 'SATA',       'data',  'M480 435V355H105', 300, 347],
  ['pch',   'usb',  'USB',        'data',  'M500 435V485H105', 300, 477],
  ['pch',   'lan',  'PCIe x1',    'data',  'M515 418H750', 640, 410],
  ['pch',   'audio','HDA',        'data',  'M560 435V508H750', 640, 500],
  ['psu',   'pch',  'ATX 24-pin', 'power', 'M105 160H200V528H530V470', 330, 548]
];
MB.FLOW_SCENARIOS = [
  { id: 'boot', name: { en: 'Power-on & boot', ar: 'التشغيل والإقلاع' }, steps: [
    { path: ['panel', 'psu'], kind: 'sig', text: { en: 'Power button shorts PWR_SW → the board pulls PS_ON# low → the PSU starts.', ar: 'زر التشغيل يوصل PWR_SW ← تخفض اللوحة PS_ON#‏ ← يعمل المزوّد.' } },
    { path: ['psu', 'pch'], kind: 'power', text: { en: 'The 24-pin delivers 3.3 / 5 / 12 V; PWR_OK rises when they are stable.', ar: 'يوصل موصل 24 طرفًا جهود 3.3 / 5 / 12 V، وترتفع PWR_OK عند استقرارها.' } },
    { path: ['psu', 'vrm', 'cpu'], kind: 'power', text: { en: 'EPS 12 V feeds the VRM, which produces Vcore for the CPU.', ar: 'يغذّي EPS 12 V دائرة VRM التي تنتج جهد النواة للمعالج.' } },
    { path: ['cpu', 'pch', 'bios'], kind: 'data', text: { en: 'The CPU leaves reset and runs its first program: the firmware in the SPI flash chip.', ar: 'يخرج المعالج من إعادة الضبط وينفّذ أول برنامج: البرنامج الثابت في شريحة SPI.' } },
    { path: ['cpu', 'ram'], kind: 'data', text: { en: 'POST (self-test): the firmware finds the RAM and tunes its timing (memory training).', ar: 'الفحص الذاتي POST: يكتشف البرنامج الثابت الذاكرة ويضبط توقيتها (معايرة الذاكرة).' } },
    { path: ['cpu', 'gpu', 'display'], kind: 'data', text: { en: 'The graphics card is started over PCIe — the first image appears on screen.', ar: 'تبدأ بطاقة الرسوميات العمل عبر PCIe — تظهر أول صورة على الشاشة.' } },
    { path: ['nvme', 'cpu', 'ram'], kind: 'data', text: { en: 'The boot loader is read from the NVMe SSD into RAM — the OS starts.', ar: 'يُقرأ مُحمِّل الإقلاع من قرص NVMe إلى الذاكرة — يبدأ نظام التشغيل.' } }
  ] },
  { id: 'game', name: { en: 'Launch a game', ar: 'تشغيل لعبة' }, steps: [
    { path: ['usb', 'pch', 'cpu'], kind: 'data', text: { en: 'A mouse click (USB) passes through the chipset and DMI to the CPU.', ar: 'نقرة الفأرة (USB) تمر عبر الشريحة ثم DMI إلى المعالج.' } },
    { path: ['nvme', 'cpu', 'ram'], kind: 'data', text: { en: 'Game files stream from the NVMe SSD into RAM.', ar: 'تتدفق ملفات اللعبة من قرص NVMe إلى الذاكرة.' } },
    { path: ['ram', 'cpu'], kind: 'data', text: { en: 'The CPU runs the game logic using data in RAM.', ar: 'ينفّذ المعالج منطق اللعبة بالبيانات الموجودة في الذاكرة.' } },
    { path: ['cpu', 'gpu', 'display'], kind: 'data', text: { en: 'Draw commands go to the GPU over PCIe x16; frames go to the monitor.', ar: 'تذهب أوامر الرسم إلى بطاقة الرسوميات عبر PCIe x16، ثم الإطارات إلى الشاشة.' } },
    { path: ['cpu', 'pch', 'audio'], kind: 'data', text: { en: 'Sound goes through the chipset to the audio codec.', ar: 'يذهب الصوت عبر الشريحة إلى شريحة الصوت.' } }
  ] },
  { id: 'save', name: { en: 'Save a file', ar: 'حفظ ملف' }, steps: [
    { path: ['usb', 'pch', 'cpu'], kind: 'data', text: { en: 'Ctrl + S from the USB keyboard reaches the CPU via the chipset.', ar: 'يصل أمر Ctrl + S من لوحة المفاتيح USB إلى المعالج عبر الشريحة.' } },
    { path: ['ram', 'cpu'], kind: 'data', text: { en: 'The document is in RAM; the CPU prepares the write.', ar: 'المستند في الذاكرة، ويجهّز المعالج عملية الكتابة.' } },
    { path: ['cpu', 'pch', 'sata'], kind: 'data', text: { en: 'Data crosses DMI to the chipset and a SATA port — stored permanently.', ar: 'تعبر البيانات وصلة DMI إلى الشريحة ثم منفذ SATA — تُخزَّن بشكل دائم.' } }
  ] },
  { id: 'stream', name: { en: 'Stream a video', ar: 'بثّ فيديو' }, steps: [
    { path: ['lan', 'pch', 'cpu'], kind: 'data', text: { en: 'Video packets arrive at the Ethernet controller and travel to the CPU.', ar: 'تصل حزم الفيديو إلى متحكّم الشبكة وتنتقل إلى المعالج.' } },
    { path: ['cpu', 'ram'], kind: 'data', text: { en: 'Packets wait in RAM (a buffer) so the video plays smoothly.', ar: 'تنتظر الحزم في الذاكرة (مخزن مؤقت) ليُعرض الفيديو بسلاسة.' } },
    { path: ['cpu', 'gpu', 'display'], kind: 'data', text: { en: 'The GPU decodes the video and drives the display.', ar: 'تفكّ بطاقة الرسوميات ترميز الفيديو وتعرضه.' } },
    { path: ['cpu', 'pch', 'audio'], kind: 'data', text: { en: 'The soundtrack goes to the audio jacks.', ar: 'يذهب الصوت المصاحب إلى مقابس الصوت.' } }
  ] }
];

/* ------------------------------------------------------------------
 * Activities
 * ------------------------------------------------------------------ */
MB.MATCH = [
  { term: { en: 'CPU socket', ar: 'مقبس المعالج' }, def: { en: 'Holds the processor and connects its contacts', ar: 'يثبّت المعالج ويوصل نقاط تلامسه' } },
  { term: { en: 'VRM', ar: 'VRM' }, def: { en: 'Steps 12 V down to the CPU core voltage', ar: 'يخفض 12 V إلى جهد نواة المعالج' } },
  { term: { en: 'Chipset (PCH)', ar: 'الشريحة (PCH)' }, def: { en: 'Hub for SATA, USB, audio and network', ar: 'محور لـ SATA وUSB والصوت والشبكة' } },
  { term: { en: 'DIMM slot', ar: 'فتحة DIMM' }, def: { en: 'Holds a RAM module', ar: 'تحمل وحدة ذاكرة' } },
  { term: { en: 'M.2 slot', ar: 'فتحة M.2' }, def: { en: 'Holds an NVMe SSD flat on the board', ar: 'تحمل قرص NVMe مسطّحًا على اللوحة' } },
  { term: { en: 'PCIe x16', ar: 'PCIe x16' }, def: { en: 'Slot for the graphics card', ar: 'فتحة بطاقة الرسوميات' } },
  { term: { en: 'CMOS battery', ar: 'بطارية CMOS' }, def: { en: 'Keeps the clock running when unplugged', ar: 'تُبقي الساعة تعمل عند فصل الكهرباء' } },
  { term: { en: 'EPS 12V', ar: 'EPS 12V' }, def: { en: 'Dedicated 8-pin power input for the CPU', ar: 'مدخل طاقة بثمانية أطراف مخصّص للمعالج' } }
];

MB.FIND_POOL = ['cpu', 'vrm', 'eps', 'atx24', 'dimm', 'chipset', 'pcie16', 'pciex1', 'm2a', 'sata', 'bios', 'cmos', 'fan', 'fpanel', 'usb2', 'usb3', 'audio', 'io'];

MB.BOOT_ORDER = [
  { en: 'Power button pressed — PWR_SW is shorted to ground', ar: 'الضغط على زر التشغيل — يتصل PWR_SW بالأرضي' },
  { en: 'The board pulls PS_ON# low and the PSU starts', ar: 'تخفض اللوحة إشارة PS_ON#‏ ويعمل المزوّد' },
  { en: 'Voltages stabilise and PWR_OK goes high', ar: 'تستقر الجهود وترتفع إشارة PWR_OK' },
  { en: 'The VRM delivers Vcore and the CPU leaves reset', ar: 'يوفّر VRM جهد النواة ويخرج المعالج من إعادة الضبط' },
  { en: 'The CPU runs UEFI code from the SPI flash chip', ar: 'ينفّذ المعالج شيفرة UEFI من شريحة SPI' },
  { en: 'POST tests and initialises memory and graphics', ar: 'يفحص POST الذاكرة والرسوميات ويهيّئها' },
  { en: 'The boot loader is read from the SSD — the OS starts', ar: 'يُقرأ مُحمِّل الإقلاع من القرص — يبدأ نظام التشغيل' }
];

MB.QUIZ = [
  { q: { en: 'What is the main job of the VRM?', ar: 'ما الوظيفة الرئيسية لـ VRM؟' },
    o: [{ en: 'Convert 12 V into the CPU core voltage', ar: 'تحويل 12 V إلى جهد نواة المعالج' }, { en: 'Store the firmware', ar: 'تخزين البرنامج الثابت' }, { en: 'Connect SATA drives', ar: 'توصيل أقراص SATA' }, { en: 'Cool the chipset', ar: 'تبريد الشريحة' }], a: 0,
    x: { en: 'Each VRM phase is a buck converter: 12 V in, about 1.2 V out.', ar: 'كل طور في VRM محوّل خافض: 12 V دخلًا ونحو 1.2 V خرجًا.' } },
  { q: { en: 'On an EPS 12V 8-pin connector, pins 5–8 carry…', ar: 'في موصل EPS 12V ذي الثمانية أطراف، تحمل الأطراف 5–8…' },
    o: [{ en: 'Ground', ar: 'الأرضي' }, { en: '+12 V', ar: '‎+12 V' }, { en: '+3.3 V', ar: '‎+3.3 V' }, { en: 'Data signals', ar: 'إشارات بيانات' }], a: 1,
    x: { en: 'Pins 1–4 are ground and 5–8 are +12 V.', ar: 'الأطراف 1–4 أرضي و5–8 ‎+12 V.' } },
  { q: { en: 'Which ATX signal does the board pull low to switch the PSU on?', ar: 'أي إشارة ATX تخفضها اللوحة لتشغيل المزوّد؟' },
    o: [{ en: 'PWR_OK', ar: 'PWR_OK' }, { en: '+5 VSB', ar: '‎+5 VSB' }, { en: 'PS_ON#', ar: 'PS_ON#' }, { en: '−12 V', ar: '‎−12 V' }], a: 2,
    x: { en: 'PS_ON# (green wire) works when pulled low — that is what # means. PWR_OK is the PSU’s reply: “power is good”.', ar: 'PS_ON#‏ (السلك الأخضر) تعمل عند خفضها — وهذا معنى #. وPWR_OK ردّ المزوّد: «الطاقة سليمة».' } },
  { q: { en: 'Why can DDR4 not be installed in a DDR5 slot?', ar: 'لماذا لا يمكن تركيب DDR4 في فتحة DDR5؟' },
    o: [{ en: 'DDR4 has fewer pins', ar: 'لأن DDR4 أطرافها أقل' }, { en: 'The key notch is in a different position', ar: 'لأن موضع حزّ المفتاح مختلف' }, { en: 'DDR4 modules are longer', ar: 'لأن وحدات DDR4 أطول' }, { en: 'It can — they are compatible', ar: 'يمكن ذلك — فهما متوافقتان' }], a: 1,
    x: { en: 'Both have 288 pins; the notch prevents the wrong generation.', ar: 'لكل منهما 288 طرفًا، والحزّ يمنع تركيب الجيل الخاطئ.' } },
  { q: { en: 'Two RAM modules for dual-channel should usually go in…', ar: 'لتفعيل القناة المزدوجة بوحدتين، تُركَّبان عادةً في…' },
    o: [{ en: 'A1 + A2', ar: 'A1 + A2' }, { en: 'B1 + B2', ar: 'B1 + B2' }, { en: 'A2 + B2', ar: 'A2 + B2' }, { en: 'Any two slots', ar: 'أي فتحتين' }], a: 2,
    x: { en: 'One module per channel; most manuals recommend A2 + B2.', ar: 'وحدة في كل قناة، ومعظم الأدلة توصي بـ A2 + B2.' } },
  { q: { en: 'Approximate speed of one PCIe 4.0 lane in each direction?', ar: 'السرعة التقريبية لمسار PCIe 4.0 واحد في كل اتجاه؟' },
    o: [{ en: '250 MB/s', ar: '250 MB/s' }, { en: '1 GB/s', ar: '1 GB/s' }, { en: '2 GB/s', ar: '2 GB/s' }, { en: '8 GB/s', ar: '8 GB/s' }], a: 2,
    x: { en: 'PCIe 4.0 = 16 GT/s per lane. After 128b/130b encoding that is ≈ 1.97 GB/s — about 2 GB/s.', ar: 'PCIe 4.0 = ‏16 GT/s لكل مسار، وبعد ترميز 128b/130b تصبح ≈ ‏1.97 GB/s، أي نحو 2 GB/s.' } },
  { q: { en: 'Which slot should hold the graphics card?', ar: 'أي فتحة تُركَّب فيها بطاقة الرسوميات؟' },
    o: [{ en: 'The top PCIe x16 slot wired to the CPU', ar: 'فتحة PCIe x16 العليا المتصلة بالمعالج' }, { en: 'The bottom x16 slot (x4 electrical)', ar: 'فتحة x16 السفلية (x4 كهربائيًا)' }, { en: 'A PCIe x1 slot', ar: 'فتحة PCIe x1' }, { en: 'An M.2 slot', ar: 'فتحة M.2' }], a: 0,
    x: { en: 'The CPU-connected x16 slot gives the full 16 lanes.', ar: 'فتحة x16 المتصلة بالمعالج توفّر المسارات الستة عشر كاملة.' } },
  { q: { en: 'What does the M.2 size code 2280 mean?', ar: 'ماذا يعني رمز المقاس M.2 ‏2280؟' },
    o: [{ en: '22 mm wide, 80 mm long', ar: 'عرض 22 مم وطول 80 مم' }, { en: '2280 MB/s', ar: '2280 MB/s' }, { en: 'PCIe 2.2, 80 lanes', ar: 'PCIe 2.2 و80 مسارًا' }, { en: '22 GB capacity', ar: 'سعة 22 GB' }], a: 0,
    x: { en: 'Width and length in millimetres.', ar: 'العرض والطول بالمليمترات.' } },
  { q: { en: 'Why is an NVMe SSD much faster than a SATA SSD?', ar: 'لماذا قرص NVMe أسرع بكثير من قرص SATA؟' },
    o: [{ en: 'It uses PCIe lanes directly', ar: 'لأنه يستخدم مسارات PCIe مباشرة' }, { en: 'It spins faster', ar: 'لأنه يدور أسرع' }, { en: 'It uses a thicker cable', ar: 'لأنه يستخدم كابلًا أسمك' }, { en: 'It has a bigger cache only', ar: 'لأن ذاكرته المؤقتة أكبر فقط' }], a: 0,
    x: { en: 'NVMe uses PCIe lanes directly: PCIe 4.0 x4 ≈ 7 GB/s, while SATA III stops at ≈ 0.55 GB/s.', ar: 'يستخدم NVMe مسارات PCIe مباشرة: PCIe 4.0 x4 ≈ ‏7 GB/s، بينما يتوقف SATA III عند نحو 0.55 GB/s.' } },
  { q: { en: 'SATA III line rate is…', ar: 'معدّل خط SATA III هو…' },
    o: [{ en: '1.5 Gb/s', ar: '1.5 Gb/s' }, { en: '3 Gb/s', ar: '3 Gb/s' }, { en: '6 Gb/s', ar: '6 Gb/s' }, { en: '16 GT/s', ar: '16 GT/s' }], a: 2,
    x: { en: '6 Gb/s on the wire. 8b/10b sends 10 bits for every 8 data bits → ≈ 600 MB/s of data.', ar: '6 Gb/s على السلك، وترميز 8b/10b يرسل 10 بتات لكل 8 بتات بيانات ← نحو 600 MB/s بيانات.' } },
  { q: { en: 'The PC clock resets every time it is unplugged. What should you replace?', ar: 'تُعاد ضبط ساعة الحاسوب كلما فُصل عن الكهرباء. ماذا تستبدل؟' },
    o: [{ en: 'The PSU', ar: 'مزوّد الطاقة' }, { en: 'The CMOS battery (CR2032)', ar: 'بطارية CMOS ‏(CR2032)' }, { en: 'The RAM', ar: 'الذاكرة' }, { en: 'The SPI flash chip', ar: 'شريحة SPI' }], a: 1,
    x: { en: 'The coin cell keeps the real-time clock (RTC) running while there is no mains power.', ar: 'تُبقي البطارية الزرّية ساعة الوقت الحقيقي (RTC) تعمل عند انقطاع الكهرباء.' } },
  { q: { en: 'What is a key advantage of UEFI over legacy BIOS?', ar: 'ما الميزة الأساسية لـ UEFI على BIOS التقليدي؟' },
    o: [{ en: 'It boots from GPT disks larger than 2 TiB', ar: 'يُقلع من أقراص GPT أكبر من 2 TiB' }, { en: 'It needs no flash chip', ar: 'لا يحتاج إلى شريحة فلاش' }, { en: 'It removes the need for RAM', ar: 'يلغي الحاجة إلى الذاكرة' }, { en: 'It only works with SATA', ar: 'يعمل مع SATA فقط' }], a: 0,
    x: { en: 'Old BIOS uses MBR disks, which stop at 2 TiB. UEFI uses GPT, which supports much larger disks.', ar: 'يستخدم BIOS القديم أقراص MBR التي تتوقف عند 2 TiB، أمّا UEFI فيستخدم GPT الذي يدعم أقراصًا أكبر بكثير.' } },
  { q: { en: 'A 4-pin fan header controls speed using…', ar: 'يتحكم رأس المروحة ذو الأطراف الأربعة بالسرعة باستخدام…' },
    o: [{ en: 'A 25 kHz PWM signal', ar: 'إشارة PWM بتردد 25 kHz' }, { en: 'A variable 5–12 V supply only', ar: 'تغذية متغيرة 5–12 V فقط' }, { en: 'The SATA cable', ar: 'كابل SATA' }, { en: 'The USB header', ar: 'رأس USB' }], a: 0,
    x: { en: 'Pin 4 carries the PWM signal (ON/OFF pulses that set the speed); pin 3 (Tach) reports the speed back.', ar: 'الطرف 4 يحمل إشارة PWM (نبضات تشغيل/إيقاف تحدّد السرعة)، والطرف 3 ‏(Tach) يُبلغ عن السرعة.' } },
  { q: { en: 'A new PC shows a black screen; a graphics card is installed. First check?', ar: 'حاسوب جديد بشاشة سوداء مع وجود بطاقة رسوميات. ما أول ما تفحصه؟' },
    o: [{ en: 'Is the monitor connected to the graphics card, not the motherboard?', ar: 'هل الشاشة موصولة ببطاقة الرسوميات لا باللوحة؟' }, { en: 'Replace the CMOS battery', ar: 'استبدال بطارية CMOS' }, { en: 'Update the SATA driver', ar: 'تحديث تعريف SATA' }, { en: 'Remove the fan', ar: 'نزع المروحة' }], a: 0,
    x: { en: 'The board’s video ports work only with the CPU’s built-in graphics. With a graphics card, use the card’s ports.', ar: 'منافذ الفيديو في اللوحة تعمل فقط مع رسوميات المعالج المدمجة. ومع بطاقة رسوميات استخدم منافذ البطاقة.' } },
  { q: { en: 'Which hub links SATA, USB and audio to the CPU on modern boards?', ar: 'أي محور يربط SATA وUSB والصوت بالمعالج في اللوحات الحديثة؟' },
    o: [{ en: 'Northbridge', ar: 'الجسر الشمالي' }, { en: 'The chipset (PCH)', ar: 'الشريحة (PCH)' }, { en: 'The VRM', ar: 'VRM' }, { en: 'The CMOS', ar: 'CMOS' }], a: 1,
    x: { en: 'The Northbridge disappeared when its functions moved into the CPU.', ar: 'اختفى الجسر الشمالي بعد انتقال وظائفه إلى المعالج.' } },
  { q: { en: 'Standard ATX motherboard size?', ar: 'مقاس لوحة ATX القياسية؟' },
    o: [{ en: '170 × 170 mm', ar: '170 × 170 مم' }, { en: '244 × 244 mm', ar: '244 × 244 مم' }, { en: '305 × 244 mm', ar: '305 × 244 مم' }, { en: '305 × 330 mm', ar: '305 × 330 مم' }], a: 2,
    x: { en: '12 × 9.6 in. 244 × 244 is Micro-ATX, 170 × 170 is Mini-ITX.', ar: '12 × 9.6 بوصة. ‏244 × 244 هي Micro-ATX، و170 × 170 هي Mini-ITX.' } }
];

/* ------------------------------------------------------------------
 * References (standards & official documentation)
 * ------------------------------------------------------------------ */
MB.REFS = [
  { org: 'Intel', doc: 'ATX Specification v2.2 · ATX12V Power Supply Design Guide', use: { en: 'Form factors, 24-pin & EPS pinouts, PS_ON# / PWR_OK', ar: 'الأشكال القياسية وتوزيع أطراف 24 وEPS وإشارتا PS_ON#‏ وPWR_OK' } },
  { org: 'PCI-SIG', doc: 'PCI Express Base Specification 3.0 – 5.0', use: { en: 'Lane rates (8/16/32 GT/s), 128b/130b encoding', ar: 'معدّلات المسارات (8/16/32 GT/s) وترميز 128b/130b' } },
  { org: 'PCI-SIG', doc: 'PCI Express M.2 Specification', use: { en: 'M.2 module sizes and keying', ar: 'مقاسات وحدات M.2 ومفاتيحها' } },
  { org: 'SATA-IO', doc: 'Serial ATA Revision 3.x', use: { en: '6 Gb/s link, 8b/10b, connectors', ar: 'وصلة 6 Gb/s وترميز 8b/10b والموصلات' } },
  { org: 'JEDEC', doc: 'JESD79-4 (DDR4) · JESD79-5 (DDR5)', use: { en: 'Memory voltages, sub-channels', ar: 'جهود الذاكرة والقنوات الفرعية' } },
  { org: 'USB-IF · Intel', doc: 'USB 2.0 / USB 3.2 · Front Panel I/O Connectivity Design Guide', use: { en: 'USB speeds, internal header & F_PANEL pinouts', ar: 'سرعات USB وتوزيع أطراف الرؤوس الداخلية وF_PANEL' } },
  { org: 'UEFI Forum', doc: 'UEFI Specification', use: { en: 'UEFI, GPT, Secure Boot', ar: 'UEFI وGPT والإقلاع الآمن' } },
  { org: 'Intel', doc: '4-Wire PWM Controlled Fans Specification', use: { en: '25 kHz PWM, tachometer 2 pulses / rev', ar: 'PWM بتردد 25 kHz، ومقياس السرعة نبضتان لكل دورة' } },
  { org: 'Microsoft · Intel', doc: 'PC 99 System Design Guide', use: { en: 'Audio jack colour code', ar: 'ترميز ألوان مقابس الصوت' } }
];
