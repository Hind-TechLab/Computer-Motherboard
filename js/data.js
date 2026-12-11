/* Hind-TechLab · Computer Motherboard
 * Bilingual content model. Every user-facing string is { en, ar }.
 * Hotspot geometry is in the pixel space of assets/img/board-explorer.jpg (504 × 596).
 */
'use strict';

window.MB = window.MB || {};

MB.BOARD = { w: 504, h: 596, src: 'assets/img/board-explorer.jpg' };

/* category → colour token (used for legend + hotspot tint) */
MB.CATEGORIES = {
  power:     { en: 'Power',            ar: 'الطاقة' },
  compute:   { en: 'Processing',       ar: 'المعالجة' },
  memory:    { en: 'Memory',           ar: 'الذاكرة' },
  storage:   { en: 'Storage',          ar: 'التخزين' },
  expansion: { en: 'Expansion',        ar: 'التوسعة' },
  io:        { en: 'Input / Output',   ar: 'الإدخال / الإخراج' },
  cooling:   { en: 'Cooling',          ar: 'التبريد' },
  system:    { en: 'System',           ar: 'النظام' }
};

/* ------------------------------------------------------------------
 * Components. `areas` are [x, y, w, h] rectangles (or {c:[cx,cy], r}).
 * `deck` = the original slide text (preserved); `tech` = engineer's note.
 * ------------------------------------------------------------------ */
MB.COMPONENTS = [
  {
    id: 'cpu', cat: 'compute', short: 'CPU',
    areas: [[220, 81, 116, 180]],
    name: { en: 'CPU Socket', ar: 'مقبس المعالج (CPU Socket)' },
    fn: {
      en: 'Holds the processor and connects it electrically to the motherboard.',
      ar: 'يثبّت المعالج ويوصله كهربائيًا باللوحة الأم.'
    },
    deck: {
      en: 'Typically, at the center of the motherboard is the CPU socket. This is where the processor is installed.',
      ar: 'يقع مقبس المعالج عادةً في منتصف اللوحة الأم، وهو المكان الذي يُركَّب فيه المعالج.'
    },
    tech: {
      en: 'Intel desktop boards use LGA (Land Grid Array) sockets: the contact pins are in the socket and the CPU has flat pads. AMD AM4 used PGA (Pin Grid Array), with pins on the CPU; AM5 moved to LGA 1718. The socket type must match the CPU generation, and a retention lever/load plate presses the CPU evenly onto the contacts.',
      ar: 'تستخدم لوحات Intel المكتبية مقابس LGA (مصفوفة أسطح التلامس): الأطراف المعدنية داخل المقبس والمعالج يحمل أسطح تلامس مسطّحة. أمّا AMD AM4 فاستخدم PGA (مصفوفة الأرجل) حيث الأرجل على المعالج، ثم انتقل AM5 إلى LGA 1718. يجب أن يتوافق نوع المقبس مع جيل المعالج، ويضغط ذراع التثبيت ولوح التحميل المعالج بالتساوي على نقاط التلامس.'
    },
    spec: { en: 'This board: Intel LGA 1200', ar: 'هذه اللوحة: Intel LGA 1200' },
    images: ['cpu-socket.jpg', 'cpu-socket-amd-intel.jpg']
  },
  {
    id: 'cpupwr', cat: 'power', short: 'EPS 12V',
    areas: [[103, 6, 46, 30]],
    name: { en: 'CPU Power Connector', ar: 'موصل طاقة المعالج' },
    fn: {
      en: 'Delivers dedicated +12 V power from the PSU to the CPU voltage regulators.',
      ar: 'ينقل طاقة ‎+12 V مخصّصة من مزوّد الطاقة إلى منظّمات جهد المعالج.'
    },
    deck: {
      en: 'The CPU power connector, or ATX 12V connector, supplies power from the PSU to the CPU.',
      ar: 'موصل طاقة المعالج، أو موصل ATX 12V، يزوّد المعالج بالطاقة القادمة من مزوّد الطاقة (PSU).'
    },
    tech: {
      en: 'Usually a 4-pin (ATX12V/P4) or 8-pin (EPS12V, 4+4) header near the top-left of the board. Half the pins are +12 V (yellow wires) and half are ground (black). It feeds the VRM, which steps 12 V down to the CPU core voltage. High-power boards may add a second 4/8-pin connector.',
      ar: 'يكون عادةً بأربعة أطراف (ATX12V/P4) أو ثمانية أطراف (EPS12V بصيغة 4+4) قرب أعلى يسار اللوحة. نصف الأطراف ‎+12 V (أسلاك صفراء) والنصف الآخر أرضي (أسلاك سوداء). يغذّي هذا الموصل دائرة VRM التي تخفض 12 V إلى جهد نواة المعالج. قد تضيف اللوحات عالية القدرة موصلًا ثانيًا بأربعة أو ثمانية أطراف.'
    },
    spec: { en: '8-pin EPS · 4 × +12 V / 4 × GND', ar: '8 أطراف EPS · ‏4 × ‎+12 V / ‏4 × أرضي' },
    images: ['cpu-power-location.jpg', 'cpu-power-cable.jpg']
  },
  {
    id: 'atx24', cat: 'power', short: 'ATX 24',
    areas: [[469, 104, 34, 134]],
    name: { en: 'Motherboard Power Connector', ar: 'موصل طاقة اللوحة الأم' },
    fn: {
      en: 'Main power input: brings +3.3 V, +5 V, +12 V and standby power from the PSU to the board.',
      ar: 'مدخل الطاقة الرئيسي: ينقل جهود ‎+3.3 V و‎+5 V و‎+12 V وطاقة الاستعداد من مزوّد الطاقة إلى اللوحة.'
    },
    deck: {
      en: 'Without the motherboard power connector, the PSU cannot supply power to this vital component. It is typically a 24-pin connector.',
      ar: 'من دون موصل طاقة اللوحة الأم لا يستطيع مزوّد الطاقة تغذية هذا المكوّن الحيوي. وهو عادةً موصل بـ 24 طرفًا.'
    },
    tech: {
      en: 'The ATX 24-pin connector carries several rails: +3.3 V (orange), +5 V (red), +12 V (yellow), −12 V (blue), +5 VSB standby (purple), and ground (black). Two signal pins control the PSU: PS_ON# (green) turns the supply on when pulled to ground, and PWR_OK (grey) tells the board the voltages are stable. Older boards used a 20-pin version.',
      ar: 'يحمل موصل ATX ذو الـ 24 طرفًا عدة خطوط جهد: ‎+3.3 V (برتقالي)، ‎+5 V (أحمر)، ‎+12 V (أصفر)، ‎−12 V (أزرق)، ‎+5 VSB للاستعداد (بنفسجي)، والأرضي (أسود). ويتحكّم طرفان إشاريّان بالمزوّد: PS_ON#‏ (أخضر) يشغّل المزوّد عند توصيله بالأرضي، وPWR_OK (رمادي) يُعلم اللوحة بأن الجهود مستقرة. استخدمت اللوحات القديمة نسخة بـ 20 طرفًا.'
    },
    spec: { en: '24-pin ATX · 3.3 / 5 / 12 V rails', ar: 'ATX بـ 24 طرفًا · خطوط 3.3 / 5 / 12 V' },
    images: ['atx24-connector.jpg', 'atx24-cable.jpg']
  },
  {
    id: 'vrm', cat: 'power', short: 'VRM',
    areas: [[178, 21, 138, 57], [143, 88, 65, 166]],
    name: { en: 'VRMs (Voltage Regulator Modules)', ar: 'منظّمات الجهد (VRM)' },
    fn: {
      en: 'Convert the 12 V input into the low, precise, clean voltage the CPU needs.',
      ar: 'تحوّل جهد الدخل 12 V إلى الجهد المنخفض والدقيق والنظيف الذي يحتاجه المعالج.'
    },
    deck: {
      en: 'VRMs are dedicated Voltage Regulator Modules that transfer and regulate the flow of power to all of the components.',
      ar: 'منظّمات الجهد (VRM) وحدات مخصّصة تنقل تدفّق الطاقة إلى المكوّنات وتنظّمه.'
    },
    tech: {
      en: 'A VRM is a multi-phase synchronous buck converter. Each phase uses MOSFETs (high-side and low-side switches), a choke (inductor) and capacitors, driven by a PWM controller. It steps +12 V down to about 0.8–1.5 V (Vcore) at very high current, and the phases switch in turn to share the load, reduce ripple and spread heat. More / better phases = more stable power for overclocking.',
      ar: 'دائرة VRM هي محوّل خافض (Buck) متزامن متعدد الأطوار. يستخدم كل طور ترانزستورات MOSFET (مفتاح علوي وسفلي) وملفًّا خانقًا (Choke) ومكثّفات، وتُقاد بمتحكّم PWM. تخفض الدائرة ‎+12 V إلى نحو 0.8–1.5 V (جهد النواة Vcore) بتيار مرتفع جدًا، وتعمل الأطوار بالتناوب لتوزيع الحمل وتقليل التموّج وتوزيع الحرارة. كلما زادت الأطوار وتحسّنت جودتها كانت الطاقة أكثر استقرارًا، خصوصًا عند كسر السرعة.'
    },
    spec: { en: '12 V → ≈1.2 V Vcore · multi-phase buck', ar: '12 V ← نحو 1.2 V · محوّل خافض متعدد الأطوار' },
    images: ['vrm-closeup.jpg', 'vrm-capacitors.jpg']
  },
  {
    id: 'fan', cat: 'cooling', short: 'FAN',
    areas: [[341, 5, 36, 20], [454, 5, 32, 20]],
    name: { en: 'Fan Headers', ar: 'رؤوس توصيل المراوح (Fan Headers)' },
    fn: {
      en: 'Power and control the CPU cooler and case fans.',
      ar: 'تغذّي مروحة مبرّد المعالج ومراوح الصندوق وتتحكّم بها.'
    },
    deck: {
      en: 'Fan headers supply power to any case fans. The majority of motherboards will have three or more of these headers. These can either be 3- or 4-pin headers. Typically, PWM fans will need a 4-pin header, whilst DC fans will utilize the 3-pin header.',
      ar: 'تزوّد رؤوس المراوح أي مروحة في الصندوق بالطاقة. تحتوي معظم اللوحات الأم على ثلاثة رؤوس أو أكثر، وتكون إمّا بثلاثة أطراف أو بأربعة. عادةً تحتاج مراوح PWM إلى رأس بأربعة أطراف، بينما تستخدم مراوح DC الرأس ذا الثلاثة أطراف.'
    },
    tech: {
      en: '3-pin (DC): GND, +12 V, Tach — speed is changed by varying the supply voltage. 4-pin (PWM): GND, +12 V, Tach, PWM — the fan gets a constant 12 V and a ~25 kHz pulse signal whose duty cycle sets the speed. The Tach pin sends 2 pulses per revolution so the BIOS can read RPM. The header labelled CPU_FAN must be used for the CPU cooler.',
      ar: 'ثلاثة أطراف (DC): أرضي، ‎+12 V، إشارة السرعة Tach — وتتغيّر السرعة بتغيير جهد التغذية. أربعة أطراف (PWM): أرضي، ‎+12 V، Tach، PWM — تحصل المروحة على 12 V ثابتة وإشارة نبضية بتردد نحو 25 kHz تحدّد نسبةُ تشغيلها (Duty Cycle) السرعة. يرسل طرف Tach نبضتين في كل دورة ليقرأ BIOS عدد الدورات RPM. يجب توصيل مبرّد المعالج بالرأس المسمّى CPU_FAN.'
    },
    spec: { en: '3-pin DC · 4-pin PWM (25 kHz)', ar: '3 أطراف DC · ‏4 أطراف PWM (25 kHz)' },
    images: ['cpu-cooler-fan.jpg', 'case-fan.jpg']
  },
  {
    id: 'dimm', cat: 'memory', short: 'DIMM',
    areas: [[400, 22, 54, 364]],
    name: { en: 'DIMM Slots (RAM)', ar: 'فتحات الذاكرة DIMM (RAM)' },
    fn: {
      en: 'Hold the RAM modules — the fast, temporary working memory of the CPU.',
      ar: 'تحمل وحدات الذاكرة RAM، وهي ذاكرة العمل السريعة والمؤقتة للمعالج.'
    },
    deck: {
      en: 'DIMM is an acronym for Dual In-Line Memory Module. These are often also called the RAM or memory slots. DIMM slots are where your RAM is installed. Most motherboards will have either two or four DIMM slots.',
      ar: 'DIMM اختصار لـ Dual In-Line Memory Module (وحدة ذاكرة ثنائية الصف). وتُسمّى غالبًا فتحات RAM أو فتحات الذاكرة، وفيها تُركَّب الذاكرة. تحتوي معظم اللوحات الأم على فتحتين أو أربع فتحات DIMM.'
    },
    tech: {
      en: 'Each slot is keyed by a notch so only the correct generation fits (DDR4 and DDR5 notches are in different positions). Slots are wired to the CPU’s integrated memory controller in channels; installing matched modules in both channels (e.g. A2 + B2) enables dual-channel mode, doubling the data-bus width from 64 to 128 bits. RAM is volatile: data is lost when power is removed.',
      ar: 'لكل فتحة حزّ (Notch) يمنع تركيب جيل خاطئ من الذاكرة (موضع الحزّ في DDR4 يختلف عن DDR5). تتصل الفتحات بوحدة التحكم بالذاكرة المدمجة في المعالج عبر قنوات؛ وتركيب وحدتين متماثلتين في القناتين (مثل A2 وB2) يفعّل وضع القناة المزدوجة فيتضاعف عرض ناقل البيانات من 64 إلى 128 بت. الذاكرة RAM متطايرة: تُفقد بياناتها عند فصل الطاقة.'
    },
    spec: { en: 'This board: 2 × DDR4 DIMM', ar: 'هذه اللوحة: ‏2 × DDR4 DIMM' },
    images: ['dimm-slots.jpg', 'dimm-install.jpg']
  },
  {
    id: 'usb3', cat: 'io', short: 'USB 3',
    areas: [[473, 248, 24, 56]],
    name: { en: 'USB 3.0 Header', ar: 'رأس USB 3.0 الداخلي' },
    fn: {
      en: 'Internal connector for the case’s front-panel USB 3.0 ports.',
      ar: 'موصل داخلي لمنافذ USB 3.0 في الواجهة الأمامية للصندوق.'
    },
    deck: {
      en: 'Just as the name suggests, any USB devices that you wish to install in your case will need to be connected to the USB headers. This includes any that are integrated into your case. These headers are typically either USB 2.0 or USB 3.0.',
      ar: 'كما يوحي الاسم، أي أجهزة USB تريد تركيبها داخل الصندوق يجب توصيلها برؤوس USB، ومنها المنافذ المدمجة في الصندوق نفسه. تكون هذه الرؤوس عادةً USB 2.0 أو USB 3.0.'
    },
    tech: {
      en: 'The USB 3.0 (USB 3.2 Gen 1, 5 Gb/s) header is a larger 19/20-pin, two-row keyed connector (one pin blocked). It carries both the SuperSpeed differential pairs and the USB 2.0 pair, so one cable can serve two front ports.',
      ar: 'رأس USB 3.0 ‏(USB 3.2 Gen 1، بسرعة 5 Gb/s) موصل أكبر بـ 19/20 طرفًا على صفّين مع مفتاح توجيه (طرف مسدود). يحمل أزواج الإشارات التفاضلية للسرعة الفائقة SuperSpeed إضافةً إلى زوج USB 2.0، فيخدم كابل واحد منفذين أماميين.'
    },
    spec: { en: '19/20-pin · 5 Gb/s', ar: '19/20 طرفًا · 5 Gb/s' },
    images: ['usb-headers.jpg', 'usb-bracket.jpg']
  },
  {
    id: 'usb2', cat: 'io', short: 'USB 2',
    areas: [[268, 566, 78, 24]],
    name: { en: 'USB 2.0 Headers', ar: 'رؤوس USB 2.0 الداخلية' },
    fn: {
      en: 'Internal 9-pin headers for extra USB 2.0 ports (front panel or bracket).',
      ar: 'رؤوس داخلية بتسعة أطراف لمنافذ USB 2.0 إضافية (في الواجهة الأمامية أو على لوح خلفي).'
    },
    deck: {
      en: 'Any USB devices that you wish to install in your case will need to be connected to the USB headers. These headers are typically either USB 2.0 or USB 3.0.',
      ar: 'أي أجهزة USB تريد تركيبها داخل الصندوق يجب توصيلها برؤوس USB، وهي عادةً USB 2.0 أو USB 3.0.'
    },
    tech: {
      en: 'A USB 2.0 header has 2 rows of 5 pins with one missing (9 pins + key) and provides two ports at up to 480 Mb/s: each port uses +5 V, D−, D+ and GND.',
      ar: 'رأس USB 2.0 له صفّان من خمسة أطراف مع طرف مفقود (9 أطراف + مفتاح)، ويوفّر منفذين بسرعة تصل إلى 480 Mb/s؛ ويستخدم كل منفذ الأطراف ‎+5 V و‎D−‎ و‎D+‎ والأرضي.'
    },
    spec: { en: '9-pin · 480 Mb/s · 2 ports each', ar: '9 أطراف · 480 Mb/s · منفذان لكل رأس' },
    images: ['usb-headers.jpg', 'usb-bracket.jpg']
  },
  {
    id: 'sata', cat: 'storage', short: 'SATA',
    areas: [[458, 334, 44, 46]],
    name: { en: 'SATA Ports', ar: 'منافذ SATA' },
    fn: {
      en: 'Connect SATA SSDs, hard drives and optical drives.',
      ar: 'لتوصيل أقراص SSD وأقراص HDD ومشغّلات الأقراص الضوئية بواجهة SATA.'
    },
    deck: {
      en: 'The SATA ports are used to connect any SATA SSDs or Hard Drives.',
      ar: 'تُستخدم منافذ SATA لتوصيل أقراص SATA SSD أو الأقراص الصلبة.'
    },
    tech: {
      en: 'SATA (Serial ATA) is a 7-pin L-shaped serial data connector; drive power comes separately from the PSU’s 15-pin SATA power cable. SATA III runs at 6 Gb/s (≈600 MB/s usable). It replaced the wide 40-pin parallel IDE/PATA ribbon connector used on older boards.',
      ar: 'SATA ‏(Serial ATA) موصل بيانات تسلسلي بسبعة أطراف على شكل حرف L، أمّا طاقة القرص فتأتي منفصلة من كابل طاقة SATA ذي الـ 15 طرفًا في مزوّد الطاقة. يعمل SATA III بسرعة 6 Gb/s (نحو 600 MB/s فعليًا). وقد حلّ محل موصل IDE/PATA المتوازي العريض ذي الـ 40 طرفًا في اللوحات القديمة.'
    },
    spec: { en: 'SATA III · 6 Gb/s · 7-pin', ar: 'SATA III · ‏6 Gb/s · ‏7 أطراف' },
    images: ['sata-ports.jpg', 'sata-ide-ports.jpg']
  },
  {
    id: 'm2', cat: 'storage', short: 'M.2',
    areas: [[140, 316, 30, 56], [380, 494, 24, 58]],
    name: { en: 'M.2 Slots', ar: 'فتحات M.2' },
    fn: {
      en: 'Compact slots for NVMe SSDs (and some Wi-Fi cards), mounted flat on the board.',
      ar: 'فتحات صغيرة لأقراص NVMe SSD (وبعض بطاقات Wi-Fi) تُركَّب مسطّحة على اللوحة.'
    },
    deck: {
      en: 'Labelled on the anatomy diagram: M.2 slots.',
      ar: 'مذكورة في مخطط تشريح اللوحة: فتحات M.2.'
    },
    tech: {
      en: 'M.2 is a form factor, not a protocol. An M.2 NVMe SSD talks directly over PCIe lanes (typically x4), so it is much faster than SATA; some M.2 slots also accept M.2 SATA drives. Module length is coded as e.g. 2280 (22 mm wide, 80 mm long).',
      ar: 'M.2 شكل فيزيائي (Form Factor) وليس بروتوكولًا. يتصل قرص M.2 NVMe مباشرة عبر مسارات PCIe (عادةً x4) لذا فهو أسرع بكثير من SATA، وبعض فتحات M.2 تقبل أيضًا أقراص M.2 SATA. يُرمز لطول الوحدة مثلًا بـ 2280 (عرض 22 مم وطول 80 مم).'
    },
    spec: { en: 'NVMe over PCIe x4', ar: 'NVMe عبر PCIe x4' },
    images: []
  },
  {
    id: 'pcie16', cat: 'expansion', short: 'PCIe x16',
    areas: [[100, 384, 282, 20]],
    name: { en: 'PCIe x16 Slot', ar: 'فتحة PCIe x16' },
    fn: {
      en: 'The full-length expansion slot used primarily for graphics cards.',
      ar: 'فتحة التوسعة كاملة الطول، تُستخدم أساسًا لبطاقات الرسوميات.'
    },
    deck: {
      en: 'PCIe lanes are used to connect any graphics or expansion cards to the motherboard. PCIe lanes can come in a variety of different sizes.',
      ar: 'تُستخدم مسارات PCIe لتوصيل بطاقات الرسوميات أو بطاقات التوسعة باللوحة الأم، وتأتي بأحجام مختلفة.'
    },
    tech: {
      en: 'PCI Express is a point-to-point serial link built from lanes; each lane is two differential pairs (transmit + receive), so it is full-duplex. An x16 slot wired directly to the CPU gives the GPU the most bandwidth (≈31.5 GB/s each way at PCIe 4.0). A card fits in any slot at least as long as itself and negotiates the highest common lane count and generation.',
      ar: 'PCI Express وصلة تسلسلية من نقطة إلى نقطة مكوّنة من مسارات (Lanes)؛ كل مسار زوجان تفاضليان (إرسال + استقبال) لذا فهو ثنائي الاتجاه في الوقت نفسه. فتحة x16 المتصلة مباشرة بالمعالج تمنح بطاقة الرسوميات أعلى نطاق ترددي (نحو 31.5 GB/s لكل اتجاه في PCIe 4.0). تُركَّب البطاقة في أي فتحة طولها مساوٍ لها أو أطول، ويتّفق الطرفان على أعلى عدد مسارات وجيل مشترك.'
    },
    spec: { en: '16 lanes · to CPU', ar: '16 مسارًا · متصلة بالمعالج' },
    images: ['pcie-slot-types.png']
  },
  {
    id: 'pciex1', cat: 'expansion', short: 'PCIe x1',
    areas: [[106, 478, 74, 80]],
    name: { en: 'PCIe x1 Slots', ar: 'فتحات PCIe x1' },
    fn: {
      en: 'Short expansion slots for small cards such as Wi-Fi, sound or network cards.',
      ar: 'فتحات توسعة قصيرة للبطاقات الصغيرة مثل Wi-Fi أو الصوت أو الشبكة.'
    },
    deck: {
      en: 'PCIe x1 (often used for Wi-Fi or sound cards).',
      ar: 'PCIe x1 (تُستخدم غالبًا لبطاقات Wi-Fi أو بطاقات الصوت).'
    },
    tech: {
      en: 'One lane (≈1 GB/s per direction at PCIe 3.0, ≈2 GB/s at 4.0). On most boards these slots are wired to the chipset (PCH), which shares its uplink to the CPU (DMI) among many devices.',
      ar: 'مسار واحد (نحو 1 GB/s لكل اتجاه في PCIe 3.0، ونحو 2 GB/s في 4.0). في معظم اللوحات تتصل هذه الفتحات بالشريحة (PCH) التي تتقاسم وصلتها إلى المعالج (DMI) بين أجهزة كثيرة.'
    },
    spec: { en: '1 lane · via chipset', ar: 'مسار واحد · عبر الشريحة' },
    images: ['pcie-slot-types.png']
  },
  {
    id: 'cmos', cat: 'system', short: 'CMOS',
    areas: [{ c: [78, 425], r: 27 }],
    name: { en: 'CMOS Battery', ar: 'بطارية CMOS' },
    fn: {
      en: 'Keeps the real-time clock running and BIOS/UEFI settings saved while the PC is unplugged.',
      ar: 'تُبقي ساعة الوقت الحقيقي تعمل وتحفظ إعدادات BIOS/UEFI عند فصل الحاسوب عن الكهرباء.'
    },
    deck: {
      en: 'Labelled on the anatomy diagram: CMOS battery.',
      ar: 'مذكورة في مخطط تشريح اللوحة: بطارية CMOS.'
    },
    tech: {
      en: 'Usually a 3 V CR2032 lithium coin cell. It powers the RTC and the small battery-backed memory that stores firmware settings. Removing it (or using the CLR_CMOS jumper) resets the BIOS to defaults; a dead battery causes the clock to reset at every boot.',
      ar: 'عادةً بطارية ليثيوم زرّية CR2032 بجهد 3 V. تغذّي ساعة الوقت الحقيقي (RTC) والذاكرة الصغيرة المدعومة بالبطارية التي تخزّن الإعدادات. نزعها (أو استخدام وصلة CLR_CMOS) يعيد إعدادات BIOS إلى الافتراضية، والبطارية الفارغة تجعل الساعة تُعاد ضبطها عند كل تشغيل.'
    },
    spec: { en: '3 V CR2032 coin cell', ar: 'بطارية زرّية CR2032 بجهد 3 V' },
    images: []
  },
  {
    id: 'chipset', cat: 'system', short: 'PCH',
    areas: [[325, 415, 78, 78]],
    name: { en: 'Chipset (PCH) under heatsink', ar: 'الشريحة (PCH) تحت المشتّت الحراري' },
    fn: {
      en: 'The hub that links the CPU to SATA, USB, audio, LAN and extra PCIe lanes.',
      ar: 'المحور الذي يربط المعالج بمنافذ SATA وUSB والصوت والشبكة ومسارات PCIe الإضافية.'
    },
    deck: {
      en: 'Shown on the legacy diagram as the Northbridge / Southbridge pair.',
      ar: 'يظهر في المخطط القديم على شكل الجسر الشمالي / الجسر الجنوبي.'
    },
    tech: {
      en: 'Older boards split the chipset into a Northbridge (memory + graphics) and a Southbridge (I/O). Modern CPUs absorbed the Northbridge, so one Platform Controller Hub (PCH) remains, connected to the CPU over DMI (Intel) or a PCIe link (AMD). The chipset model (e.g. B560) determines features such as lane count, USB ports and overclocking support.',
      ar: 'قسّمت اللوحات القديمة الشريحة إلى جسر شمالي (الذاكرة والرسوميات) وجسر جنوبي (الإدخال/الإخراج). ثم دمجت المعالجات الحديثة الجسر الشمالي داخلها، فبقي محور تحكّم منصّة واحد (PCH) يتصل بالمعالج عبر DMI (في Intel) أو وصلة PCIe (في AMD). ويحدّد طراز الشريحة (مثل B560) الميزات كعدد المسارات ومنافذ USB ودعم كسر السرعة.'
    },
    spec: { en: 'Intel B560 · DMI 3.0 x4', ar: 'Intel B560 · ‏DMI 3.0 x4' },
    images: ['legacy-board-labeled.jpg']
  },
  {
    id: 'audio', cat: 'io', short: 'HD AUD',
    areas: [[48, 568, 46, 22]],
    name: { en: 'HD Audio Header', ar: 'رأس الصوت HD Audio' },
    fn: {
      en: 'Connects the case’s front-panel headphone and microphone jacks.',
      ar: 'يوصل مقبسي السمّاعة والميكروفون في الواجهة الأمامية للصندوق.'
    },
    deck: {
      en: 'Labelled on the anatomy diagram: HD Audio header.',
      ar: 'مذكور في مخطط تشريح اللوحة: رأس الصوت HD Audio.'
    },
    tech: {
      en: 'A 9-pin (2×5, one key) header wired to the onboard audio codec. It also includes jack-detect lines so the system can switch output automatically when headphones are plugged in.',
      ar: 'رأس بتسعة أطراف (2×5 مع مفتاح) متصل بشريحة ترميز الصوت (Codec) على اللوحة، ويتضمن خطوط كشف المقبس ليتحوّل الإخراج تلقائيًا عند توصيل السمّاعة.'
    },
    spec: { en: '9-pin · front audio', ar: '9 أطراف · صوت أمامي' },
    images: []
  },
  {
    id: 'panel', cat: 'system', short: 'F_PANEL',
    areas: [[460, 567, 34, 22]],
    name: { en: 'System Panel Header', ar: 'رأس لوحة النظام (F_PANEL)' },
    fn: {
      en: 'Connects the case power button, reset button and status LEDs.',
      ar: 'يوصل زر التشغيل وزر إعادة التشغيل ومصابيح الحالة في الصندوق.'
    },
    deck: {
      en: 'Labelled on the anatomy diagram: System panel header.',
      ar: 'مذكور في مخطط تشريح اللوحة: رأس لوحة النظام.'
    },
    tech: {
      en: 'Pins for PWR_SW, RESET, power LED (+/−) and HDD activity LED. Pressing the power button momentarily shorts PWR_SW to ground; the board then asserts PS_ON# on the 24-pin connector to start the PSU. LED pins are polarity-sensitive.',
      ar: 'أطراف لزر التشغيل PWR_SW وزر RESET ومصباح الطاقة (+/−) ومصباح نشاط القرص. الضغط على زر التشغيل يوصل PWR_SW بالأرضي لحظيًا، فتفعّل اللوحة إشارة PS_ON#‏ في موصل الـ 24 طرفًا لتشغيل المزوّد. أطراف المصابيح حسّاسة للقطبية.'
    },
    spec: { en: 'PWR · RST · PLED · HDLED', ar: 'PWR · RST · PLED · HDLED' },
    images: ['case-front.jpg']
  },
  {
    id: 'io', cat: 'io', short: 'I/O',
    areas: [[0, 0, 70, 388]],
    name: { en: 'Rear I/O Ports', ar: 'منافذ الإدخال/الإخراج الخلفية' },
    fn: {
      en: 'External connectors on the back of the PC for peripherals, displays, network and audio.',
      ar: 'موصلات خارجية في الجهة الخلفية للحاسوب للملحقات والشاشات والشبكة والصوت.'
    },
    deck: {
      en: 'The I/O ports are built into the side of the motherboard. Here, you can connect a multitude of different peripherals and accessories to your motherboard. The I/O port usually features: USB ports, Ethernet port, audio jacks, display ports.',
      ar: 'منافذ الإدخال/الإخراج مدمجة في جانب اللوحة الأم، ويمكن من خلالها توصيل العديد من الملحقات والأجهزة المختلفة. وتشمل عادةً: منافذ USB، ومنفذ Ethernet، ومقابس الصوت، ومنافذ العرض.'
    },
    tech: {
      en: 'Display outputs (HDMI, DisplayPort, VGA/DVI) only work with a CPU that has integrated graphics; with a graphics card, use the card’s outputs. Ethernet (RJ-45) is driven by the onboard LAN controller; audio jacks follow a colour code (green = line out, pink = mic, blue = line in).',
      ar: 'مخارج العرض (HDMI وDisplayPort وVGA/DVI) تعمل فقط مع معالج يحتوي على رسوميات مدمجة، أمّا مع بطاقة رسوميات فتُستخدم مخارج البطاقة. يُدار منفذ Ethernet ‏(RJ-45) بواسطة متحكّم الشبكة على اللوحة، وتتبع مقابس الصوت ترميزًا لونيًا (أخضر = خرج، وردي = ميكروفون، أزرق = دخل).'
    },
    spec: { en: 'USB · LAN · Audio · Display', ar: 'USB · شبكة · صوت · عرض' },
    images: ['io-ports.jpg']
  }
];

MB.byId = function (id) { return MB.COMPONENTS.find(function (c) { return c.id === id; }); };

/* ------------------------------------------------------------------
 * PCIe slot sizes (original slide 15) + bandwidth model
 * GB/s per lane per direction (after encoding overhead)
 * ------------------------------------------------------------------ */
MB.PCIE_GEN = { 3: 0.985, 4: 1.969, 5: 3.938 };
MB.PCIE = [
  { lanes: 1,  use: { en: 'Often used for Wi-Fi or sound cards', ar: 'تُستخدم غالبًا لبطاقات Wi-Fi أو بطاقات الصوت' } },
  { lanes: 2,  use: { en: 'Similar to PCIe x1; commonly used for Wi-Fi or sound cards', ar: 'مشابهة لـ PCIe x1، وتُستخدم عادةً لبطاقات Wi-Fi أو الصوت' } },
  { lanes: 4,  use: { en: 'Some NVMe PCIe storage drives, Wi-Fi and sound cards', ar: 'بعض أقراص التخزين NVMe بواجهة PCIe، وبطاقات Wi-Fi والصوت' } },
  { lanes: 8,  use: { en: 'Small form factor GPUs and some NVMe PCIe storage drives', ar: 'بطاقات رسوميات صغيرة الحجم وبعض أقراص NVMe بواجهة PCIe' } },
  { lanes: 16, use: { en: 'Used primarily for graphics cards', ar: 'تُستخدم أساسًا لبطاقات الرسوميات' } }
];

/* ------------------------------------------------------------------
 * Form factors (dimensions in mm, from the ATX family specifications)
 * ------------------------------------------------------------------ */
MB.FORM_FACTORS = [
  { id: 'itx',   name: 'Mini-ITX',  w: 170, h: 170, ram: { en: '2', ar: '2' },     slots: { en: '1', ar: '1' },
    use: { en: 'Compact / small form factor builds', ar: 'الأجهزة المدمجة صغيرة الحجم' } },
  { id: 'matx',  name: 'Micro-ATX', w: 244, h: 244, ram: { en: '2 – 4', ar: '2 – 4' }, slots: { en: 'up to 4', ar: 'حتى 4' },
    use: { en: 'Budget & mainstream PCs, fits most cases', ar: 'الأجهزة الاقتصادية والمتوسطة، تناسب معظم الصناديق' } },
  { id: 'atx',   name: 'ATX',       w: 305, h: 244, ram: { en: '4', ar: '4' },     slots: { en: 'up to 7', ar: 'حتى 7' },
    use: { en: 'Standard desktops, gaming, multiple GPUs/cards', ar: 'الحواسيب المكتبية القياسية والألعاب وبطاقات متعددة' } },
  { id: 'eatx',  name: 'E-ATX',     w: 305, h: 330, ram: { en: '4 – 8', ar: '4 – 8' }, slots: { en: '7+', ar: '7+' },
    use: { en: 'Workstations & enthusiast / server builds', ar: 'محطات العمل والأجهزة الاحترافية والخوادم' } }
];

/* Case-size chart (original slide 21 table) */
MB.CASES = [
  { id: 'sff',  name: { en: 'Smaller FF',  ar: 'صغير الحجم' }, boards: ['itx'],                       gpu: '1',   fans: '1-3',  slots: '2',    b25: '0-2',  b35: '0-3',  b525: '0-1' },
  { id: 'mini', name: { en: 'Mini Tower',  ar: 'برج صغير' },   boards: ['matx', 'itx'],               gpu: '1-2', fans: '2-5',  slots: '4',    b25: '0-4',  b35: '2-6',  b525: '0-3' },
  { id: 'mid',  name: { en: 'Mid Tower',   ar: 'برج متوسط' },  boards: ['atx', 'matx', 'itx'],        gpu: '2-3', fans: '3-9',  slots: '5-8',  b25: '0-8',  b35: '5-8',  b525: '1-4' },
  { id: 'full', name: { en: 'Full Tower',  ar: 'برج كامل' },   boards: ['eatx', 'atx', 'matx', 'itx'], gpu: '3-4', fans: '6-12', slots: '7-12', b25: '0-12', b35: '5-14', b525: '2-6' }
];

/* ------------------------------------------------------------------
 * Data-flow demo: nodes (SVG coordinates, viewBox 0 0 1000 560)
 * ------------------------------------------------------------------ */
MB.FLOW_NODES = {
  panel:   { x: 40,  y: 30,  w: 130, h: 56,  label: { en: 'Power button', ar: 'زر التشغيل' }, kind: 'sys' },
  psu:     { x: 40,  y: 130, w: 130, h: 60,  label: { en: 'PSU', ar: 'مزوّد الطاقة' }, kind: 'power' },
  sata:    { x: 40,  y: 300, w: 130, h: 60,  label: { en: 'SATA SSD', ar: 'قرص SATA' }, kind: 'stor' },
  usb:     { x: 40,  y: 440, w: 130, h: 60,  label: { en: 'USB', ar: 'USB' }, kind: 'io' },
  vrm:     { x: 230, y: 130, w: 130, h: 60,  label: { en: 'VRM', ar: 'VRM' }, kind: 'power' },
  nvme:    { x: 230, y: 250, w: 130, h: 60,  label: { en: 'M.2 NVMe', ar: 'M.2 NVMe' }, kind: 'stor' },
  bios:    { x: 230, y: 400, w: 130, h: 60,  label: { en: 'BIOS / UEFI', ar: 'BIOS / UEFI' }, kind: 'sys' },
  cpu:     { x: 430, y: 140, w: 170, h: 140, label: { en: 'CPU', ar: 'المعالج CPU' }, kind: 'core' },
  pch:     { x: 430, y: 400, w: 170, h: 70,  label: { en: 'Chipset (PCH)', ar: 'الشريحة PCH' }, kind: 'hub' },
  ram:     { x: 680, y: 50,  w: 140, h: 60,  label: { en: 'RAM (DIMM)', ar: 'الذاكرة RAM' }, kind: 'mem' },
  gpu:     { x: 680, y: 240, w: 140, h: 60,  label: { en: 'GPU (PCIe x16)', ar: 'بطاقة الرسوميات' }, kind: 'exp' },
  display: { x: 870, y: 240, w: 110, h: 60,  label: { en: 'Monitor', ar: 'الشاشة' }, kind: 'ext' },
  lan:     { x: 680, y: 390, w: 140, h: 56,  label: { en: 'Ethernet LAN', ar: 'الشبكة LAN' }, kind: 'io' },
  audio:   { x: 680, y: 480, w: 140, h: 56,  label: { en: 'Audio', ar: 'الصوت' }, kind: 'io' }
};
/* links: [from, to, bus label, type, svg path (routed around boxes), label x, label y] */
MB.FLOW_LINKS = [
  ['panel', 'psu',  '',           'sig',   'M105 58V160'],
  ['psu',   'vrm',  'EPS 12V',    'power', 'M105 160H295', 200, 146],
  ['vrm',   'cpu',  'Vcore',      'power', 'M295 160H400V190H515', 380, 146],
  ['cpu',   'ram',  'DDR4',       'data',  'M515 170H640V80H750', 668, 140],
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
  {
    id: 'boot', name: { en: 'Power-on & boot', ar: 'التشغيل والإقلاع' },
    steps: [
      { path: ['panel', 'psu'], kind: 'sig', text: { en: 'Power button shorts PWR_SW → board pulls PS_ON# low → PSU switches on.', ar: 'زر التشغيل يوصل PWR_SW ← تخفض اللوحة إشارة PS_ON#‏ ← يعمل مزوّد الطاقة.' } },
      { path: ['psu', 'pch'], kind: 'power', text: { en: '24-pin ATX delivers 3.3 V / 5 V / 12 V; PSU asserts PWR_OK when rails are stable.', ar: 'موصل ATX ذو الـ 24 طرفًا يوصل 3.3 / 5 / 12 V، ثم يرسل المزوّد إشارة PWR_OK عند استقرار الجهود.' } },
      { path: ['psu', 'vrm', 'cpu'], kind: 'power', text: { en: 'EPS 12 V feeds the VRM, which produces the low Vcore for the CPU.', ar: 'يغذّي موصل EPS 12 V دائرةَ VRM التي تنتج جهد النواة المنخفض للمعالج.' } },
      { path: ['cpu', 'pch', 'bios'], kind: 'data', text: { en: 'CPU leaves reset and fetches firmware code from the BIOS/UEFI SPI flash via the chipset.', ar: 'يخرج المعالج من حالة إعادة الضبط ويجلب شيفرة البرنامج الثابت من ذاكرة SPI الخاصة بـ BIOS/UEFI عبر الشريحة.' } },
      { path: ['cpu', 'ram'], kind: 'data', text: { en: 'POST: memory is detected and trained over the DDR bus.', ar: 'الفحص الذاتي POST: يتم اكتشاف الذاكرة ومعايرتها عبر ناقل DDR.' } },
      { path: ['cpu', 'gpu', 'display'], kind: 'data', text: { en: 'Graphics initialised over PCIe x16 — first image on the monitor.', ar: 'تهيئة الرسوميات عبر PCIe x16 — تظهر أول صورة على الشاشة.' } },
      { path: ['nvme', 'cpu', 'ram'], kind: 'data', text: { en: 'Boot loader read from the NVMe SSD and loaded into RAM — the OS starts.', ar: 'يُقرأ مُحمِّل الإقلاع من قرص NVMe ويُحمَّل في الذاكرة — يبدأ نظام التشغيل.' } }
    ]
  },
  {
    id: 'game', name: { en: 'Launch a game', ar: 'تشغيل لعبة' },
    steps: [
      { path: ['usb', 'pch', 'cpu'], kind: 'data', text: { en: 'Mouse click (USB) travels through the chipset over DMI to the CPU.', ar: 'نقرة الفأرة (USB) تمر عبر الشريحة ثم عبر DMI إلى المعالج.' } },
      { path: ['nvme', 'cpu', 'ram'], kind: 'data', text: { en: 'Game files stream from the NVMe SSD (PCIe x4) into RAM.', ar: 'تتدفّق ملفات اللعبة من قرص NVMe ‏(PCIe x4) إلى الذاكرة.' } },
      { path: ['ram', 'cpu'], kind: 'data', text: { en: 'The CPU executes game logic using data in RAM.', ar: 'ينفّذ المعالج منطق اللعبة مستخدمًا البيانات الموجودة في الذاكرة.' } },
      { path: ['cpu', 'gpu', 'display'], kind: 'data', text: { en: 'Textures and draw commands go to the GPU over PCIe x16; frames go to the monitor.', ar: 'تُرسل الخامات وأوامر الرسم إلى بطاقة الرسوميات عبر PCIe x16، ثم تُرسل الإطارات إلى الشاشة.' } },
      { path: ['cpu', 'pch', 'audio'], kind: 'data', text: { en: 'Sound is sent through the chipset to the audio codec.', ar: 'يُرسل الصوت عبر الشريحة إلى شريحة ترميز الصوت.' } }
    ]
  },
  {
    id: 'save', name: { en: 'Save a file', ar: 'حفظ ملف' },
    steps: [
      { path: ['usb', 'pch', 'cpu'], kind: 'data', text: { en: 'Ctrl + S from the USB keyboard reaches the CPU through the chipset.', ar: 'يصل أمر Ctrl + S من لوحة المفاتيح USB إلى المعالج عبر الشريحة.' } },
      { path: ['ram', 'cpu'], kind: 'data', text: { en: 'The document is currently held in RAM; the CPU prepares the write.', ar: 'المستند موجود حاليًا في الذاكرة RAM، ويجهّز المعالج عملية الكتابة.' } },
      { path: ['cpu', 'pch', 'sata'], kind: 'data', text: { en: 'Data travels over DMI to the chipset and out of a SATA port to the SSD — stored permanently.', ar: 'تنتقل البيانات عبر DMI إلى الشريحة ثم من منفذ SATA إلى القرص — تُخزَّن بشكل دائم.' } }
    ]
  },
  {
    id: 'stream', name: { en: 'Stream a video', ar: 'بثّ فيديو' },
    steps: [
      { path: ['lan', 'pch', 'cpu'], kind: 'data', text: { en: 'Video packets arrive at the Ethernet controller and pass through the chipset to the CPU.', ar: 'تصل حزم الفيديو إلى متحكّم الشبكة وتمر عبر الشريحة إلى المعالج.' } },
      { path: ['cpu', 'ram'], kind: 'data', text: { en: 'Packets are buffered in RAM.', ar: 'تُخزَّن الحزم مؤقتًا في الذاكرة.' } },
      { path: ['cpu', 'gpu', 'display'], kind: 'data', text: { en: 'The GPU decodes the video and drives the display.', ar: 'تفكّ بطاقة الرسوميات ترميز الفيديو وتعرضه على الشاشة.' } },
      { path: ['cpu', 'pch', 'audio'], kind: 'data', text: { en: 'The soundtrack goes to the audio jacks.', ar: 'يُرسل الصوت المصاحب إلى مقابس الصوت.' } }
    ]
  }
];

/* ------------------------------------------------------------------
 * Matching activity
 * ------------------------------------------------------------------ */
MB.MATCH = [
  { term: { en: 'CPU Socket', ar: 'مقبس المعالج' }, def: { en: 'Where the processor is installed', ar: 'المكان الذي يُركَّب فيه المعالج' } },
  { term: { en: 'DIMM Slots', ar: 'فتحات DIMM' }, def: { en: 'Where RAM modules are installed', ar: 'المكان الذي تُركَّب فيه وحدات الذاكرة' } },
  { term: { en: 'VRM', ar: 'VRM' }, def: { en: 'Regulates and steps down power for the CPU', ar: 'ينظّم الطاقة ويخفض جهدها للمعالج' } },
  { term: { en: '24-pin Connector', ar: 'موصل 24 طرفًا' }, def: { en: 'Main power input from the PSU to the motherboard', ar: 'مدخل الطاقة الرئيسي من المزوّد إلى اللوحة' } },
  { term: { en: 'SATA Port', ar: 'منفذ SATA' }, def: { en: 'Connects SSDs and hard drives', ar: 'يوصل أقراص SSD والأقراص الصلبة' } },
  { term: { en: 'PCIe x16', ar: 'PCIe x16' }, def: { en: 'Slot used primarily for graphics cards', ar: 'فتحة تُستخدم أساسًا لبطاقات الرسوميات' } },
  { term: { en: '4-pin Fan Header', ar: 'رأس مروحة 4 أطراف' }, def: { en: 'Powers PWM-controlled fans', ar: 'يغذّي المراوح المتحكَّم بها بنظام PWM' } },
  { term: { en: 'CMOS Battery', ar: 'بطارية CMOS' }, def: { en: 'Keeps the clock and BIOS settings when unplugged', ar: 'تحفظ الساعة وإعدادات BIOS عند فصل الكهرباء' } }
];

/* Identification challenge pool (component ids) */
MB.FIND_POOL = ['cpu', 'cpupwr', 'atx24', 'vrm', 'fan', 'dimm', 'usb3', 'usb2', 'sata', 'm2', 'pcie16', 'pciex1', 'cmos', 'io', 'panel', 'audio', 'chipset'];

/* ------------------------------------------------------------------
 * Quiz — answer index `a`, explanation `x`
 * ------------------------------------------------------------------ */
MB.QUIZ = [
  { q: { en: 'What is a motherboard?', ar: 'ما هي اللوحة الأم؟' },
    o: [{ en: 'A printed circuit board holding the principal components, with connectors for other boards', ar: 'لوحة دوائر مطبوعة تحمل المكوّنات الرئيسية وفيها موصلات للوحات أخرى' },
        { en: 'The main storage drive of the computer', ar: 'قرص التخزين الرئيسي في الحاسوب' },
        { en: 'The power supply unit', ar: 'وحدة مزوّد الطاقة' },
        { en: 'The computer’s operating system', ar: 'نظام تشغيل الحاسوب' }], a: 0,
    x: { en: 'It connects components, distributes power and houses connectors and ports.', ar: 'تربط المكوّنات وتوزّع الطاقة وتحتوي على الموصلات والمنافذ.' } },
  { q: { en: 'How many pins does the main motherboard power connector typically have?', ar: 'كم طرفًا يحتوي عادةً موصل الطاقة الرئيسي للوحة الأم؟' },
    o: [{ en: '8', ar: '8' }, { en: '4', ar: '4' }, { en: '24', ar: '24' }, { en: '19', ar: '19' }], a: 2,
    x: { en: 'The ATX main connector has 24 pins (20 on older boards).', ar: 'موصل ATX الرئيسي له 24 طرفًا (20 في اللوحات القديمة).' } },
  { q: { en: 'The ATX 12V (EPS) connector supplies power to…', ar: 'موصل ATX 12V ‏(EPS) يزوّد بالطاقة…' },
    o: [{ en: 'The hard drives', ar: 'الأقراص الصلبة' }, { en: 'The CPU (through the VRM)', ar: 'المعالج (عبر VRM)' }, { en: 'The case fans', ar: 'مراوح الصندوق' }, { en: 'The USB ports', ar: 'منافذ USB' }], a: 1,
    x: { en: 'It carries dedicated +12 V to the CPU voltage regulators.', ar: 'ينقل ‎+12 V مخصّصة إلى منظّمات جهد المعالج.' } },
  { q: { en: 'What is the main job of the VRMs?', ar: 'ما الوظيفة الرئيسية لمنظّمات الجهد VRM؟' },
    o: [{ en: 'Store the BIOS settings', ar: 'تخزين إعدادات BIOS' }, { en: 'Cool the processor', ar: 'تبريد المعالج' }, { en: 'Regulate power and step 12 V down to the CPU core voltage', ar: 'تنظيم الطاقة وخفض 12 V إلى جهد نواة المعالج' }, { en: 'Connect the graphics card', ar: 'توصيل بطاقة الرسوميات' }], a: 2,
    x: { en: 'VRMs are multi-phase buck converters built from MOSFETs, chokes and capacitors.', ar: 'VRM محوّلات خافضة متعددة الأطوار مكوّنة من MOSFET وملفات خانقة ومكثّفات.' } },
  { q: { en: 'A PWM-controlled fan needs a…', ar: 'المروحة التي يُتحكَّم بها بنظام PWM تحتاج إلى…' },
    o: [{ en: '3-pin header', ar: 'رأس بثلاثة أطراف' }, { en: '4-pin header', ar: 'رأس بأربعة أطراف' }, { en: 'SATA port', ar: 'منفذ SATA' }, { en: '24-pin connector', ar: 'موصل 24 طرفًا' }], a: 1,
    x: { en: 'The 4th pin carries the PWM speed-control signal; 3-pin headers are for DC fans.', ar: 'الطرف الرابع يحمل إشارة التحكم بالسرعة PWM، أمّا رؤوس الثلاثة أطراف فلمراوح DC.' } },
  { q: { en: 'DIMM stands for…', ar: 'ماذا يعني الاختصار DIMM؟' },
    o: [{ en: 'Digital Integrated Memory Module', ar: 'Digital Integrated Memory Module' }, { en: 'Dual In-Line Memory Module', ar: 'Dual In-Line Memory Module (وحدة ذاكرة ثنائية الصف)' }, { en: 'Direct Input Memory Mode', ar: 'Direct Input Memory Mode' }, { en: 'Dynamic Internal Memory Map', ar: 'Dynamic Internal Memory Map' }], a: 1,
    x: { en: 'Most motherboards have two or four DIMM slots.', ar: 'تحتوي معظم اللوحات الأم على فتحتين أو أربع فتحات DIMM.' } },
  { q: { en: 'SATA ports are used to connect…', ar: 'تُستخدم منافذ SATA لتوصيل…' },
    o: [{ en: 'Graphics cards', ar: 'بطاقات الرسوميات' }, { en: 'RAM', ar: 'الذاكرة RAM' }, { en: 'SATA SSDs and hard drives', ar: 'أقراص SATA SSD والأقراص الصلبة' }, { en: 'Front-panel audio', ar: 'الصوت الأمامي' }], a: 2,
    x: { en: 'SATA III transfers data at up to 6 Gb/s.', ar: 'ينقل SATA III البيانات بسرعة تصل إلى 6 Gb/s.' } },
  { q: { en: 'Which PCIe slot is used primarily for graphics cards?', ar: 'أيّ فتحة PCIe تُستخدم أساسًا لبطاقات الرسوميات؟' },
    o: [{ en: 'PCIe x1', ar: 'PCIe x1' }, { en: 'PCIe x4', ar: 'PCIe x4' }, { en: 'PCIe x8', ar: 'PCIe x8' }, { en: 'PCIe x16', ar: 'PCIe x16' }], a: 3,
    x: { en: 'x16 provides the most lanes and therefore the highest bandwidth.', ar: 'توفّر x16 أكبر عدد من المسارات وبالتالي أعلى نطاق ترددي.' } },
  { q: { en: 'A PCIe x1 slot is often used for…', ar: 'تُستخدم فتحة PCIe x1 غالبًا لـ…' },
    o: [{ en: 'Wi-Fi or sound cards', ar: 'بطاقات Wi-Fi أو الصوت' }, { en: 'High-end graphics cards', ar: 'بطاقات الرسوميات القوية' }, { en: 'The CPU', ar: 'المعالج' }, { en: 'RAM modules', ar: 'وحدات الذاكرة' }], a: 0,
    x: { en: 'Low-bandwidth cards only need a single lane.', ar: 'البطاقات منخفضة النطاق الترددي تحتاج إلى مسار واحد فقط.' } },
  { q: { en: 'Which of these is NOT usually found on the rear I/O panel?', ar: 'أيّ مما يلي لا يوجد عادةً في لوحة المنافذ الخلفية؟' },
    o: [{ en: 'USB ports', ar: 'منافذ USB' }, { en: 'Ethernet port', ar: 'منفذ Ethernet' }, { en: 'DIMM slot', ar: 'فتحة DIMM' }, { en: 'Audio jacks', ar: 'مقابس الصوت' }], a: 2,
    x: { en: 'DIMM slots are internal, next to the CPU socket.', ar: 'فتحات DIMM داخلية بجانب مقبس المعالج.' } },
  { q: { en: 'Which is the smallest of the four primary form factors?', ar: 'ما أصغر الأشكال الأربعة الرئيسية للوحات الأم؟' },
    o: [{ en: 'E-ATX', ar: 'E-ATX' }, { en: 'ATX', ar: 'ATX' }, { en: 'Micro-ATX', ar: 'Micro-ATX' }, { en: 'Mini-ITX', ar: 'Mini-ITX' }], a: 3,
    x: { en: 'Mini-ITX is 170 × 170 mm with one expansion slot.', ar: 'Mini-ITX مقاسها 170 × 170 مم مع فتحة توسعة واحدة.' } },
  { q: { en: 'Standard ATX motherboard dimensions are…', ar: 'أبعاد اللوحة الأم القياسية ATX هي…' },
    o: [{ en: '170 × 170 mm', ar: '170 × 170 مم' }, { en: '244 × 244 mm', ar: '244 × 244 مم' }, { en: '305 × 244 mm (12 × 9.6 in)', ar: '305 × 244 مم (12 × 9.6 بوصة)' }, { en: '305 × 330 mm', ar: '305 × 330 مم' }], a: 2,
    x: { en: '244 × 244 is Micro-ATX; 305 × 330 is E-ATX.', ar: '244 × 244 هي Micro-ATX، و305 × 330 هي E-ATX.' } },
  { q: { en: 'Which case size can hold an E-ATX motherboard?', ar: 'أيّ حجم صندوق يتسع للوحة E-ATX؟' },
    o: [{ en: 'Smaller form factor', ar: 'الصندوق صغير الحجم' }, { en: 'Mini tower', ar: 'البرج الصغير' }, { en: 'Mid tower', ar: 'البرج المتوسط' }, { en: 'Full tower', ar: 'البرج الكامل' }], a: 3,
    x: { en: 'Only the full tower in the chart lists E-ATX support.', ar: 'البرج الكامل فقط في الجدول يدعم E-ATX.' } },
  { q: { en: 'What does the CMOS battery do?', ar: 'ما وظيفة بطارية CMOS؟' },
    o: [{ en: 'Powers the CPU during boot', ar: 'تغذّي المعالج أثناء الإقلاع' }, { en: 'Keeps the clock and BIOS settings while the PC is unplugged', ar: 'تحفظ الساعة وإعدادات BIOS عند فصل الحاسوب' }, { en: 'Backs up the hard drive', ar: 'تنسخ القرص الصلب احتياطيًا' }, { en: 'Powers the fans', ar: 'تغذّي المراوح' }], a: 1,
    x: { en: 'It is usually a 3 V CR2032 coin cell.', ar: 'عادةً بطارية زرّية CR2032 بجهد 3 V.' } }
];
