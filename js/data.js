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
 * key: 3 bullet points · how: technical explanation · practice: workshop note
 * ------------------------------------------------------------------ */
MB.TOPICS = [
  {
    id: 'cpu', cat: 'compute', widget: 'socket', parts: ['cpu'],
    name: { en: 'CPU Socket', ar: 'مقبس المعالج' },
    fn: { en: 'The mechanical and electrical interface that holds the processor and connects its contacts to the board.',
          ar: 'الواجهة الميكانيكية والكهربائية التي تثبّت المعالج وتوصل نقاط تلامسه باللوحة.' },
    key: [
      { en: 'The socket must match the CPU family — e.g. Intel LGA 1700 or AMD AM5.', ar: 'يجب أن يطابق المقبس عائلة المعالج — مثل Intel LGA 1700 أو AMD AM5.' },
      { en: 'Most contacts carry power and ground; the rest carry memory, PCIe and control signals.', ar: 'معظم نقاط التلامس للطاقة والأرضي، والباقي لإشارات الذاكرة وPCIe والتحكم.' },
      { en: 'A load plate and lever press the CPU evenly onto every contact.', ar: 'يضغط لوح التحميل والذراع المعالجَ بالتساوي على جميع نقاط التلامس.' }
    ],
    how: { en: 'LGA (Land Grid Array): springy pins sit in the socket and the CPU has flat gold pads — used by Intel desktop CPUs and AMD AM5. PGA (Pin Grid Array): the pins are on the CPU and drop into holes of a ZIF socket — used by AMD AM4. The number in the name is the contact count: LGA 1700 has 1,700 contacts.',
           ar: 'LGA (مصفوفة أسطح التلامس): الأطراف النابضية في المقبس والمعالج يحمل أسطحًا ذهبية مسطّحة — تستخدمها معالجات Intel المكتبية وAMD AM5. ‏PGA (مصفوفة الأرجل): الأرجل على المعالج وتدخل في ثقوب مقبس ZIF — تستخدمها AMD AM4. الرقم في الاسم هو عدد نقاط التلامس: LGA 1700 فيه 1700 نقطة.' },
    practice: { en: 'Line up the triangle on the CPU corner with the mark on the socket and lower it straight down — never force it. Keep the protective cover on an empty LGA socket: one bent pin can disable a memory channel or the whole board.',
                ar: 'طابِق المثلث في زاوية المعالج مع العلامة على المقبس وأنزله عموديًا — لا تضغط عليه بالقوة أبدًا. أبقِ الغطاء الواقي على مقبس LGA الفارغ: طرف واحد منحنٍ قد يعطّل قناة ذاكرة أو اللوحة كلها.' },
    spec: ['LGA 1700', 'AM5 · LGA 1718', 'AM4 · PGA 1331']
  },
  {
    id: 'vrm', cat: 'power', widget: 'vrm', parts: ['vrm'],
    name: { en: 'VRM — Voltage Regulator Module', ar: 'منظّم الجهد VRM' },
    fn: { en: 'Converts the 12 V supply into the low, precise, very high-current core voltage (Vcore) of the CPU.',
          ar: 'يحوّل جهد 12 V إلى جهد النواة (Vcore) المنخفض والدقيق ذي التيار المرتفع جدًا للمعالج.' },
    key: [
      { en: 'Input: +12 V from the EPS connector. Output: about 0.8 – 1.5 V.', ar: 'المدخل: ‎+12 V من موصل EPS. المخرج: نحو 0.8 – 1.5 V.' },
      { en: 'Built from phases: each phase = MOSFETs + a choke (inductor) + capacitors.', ar: 'يتكوّن من أطوار: كل طور = ترانزستورات MOSFET + ملف خانق + مكثّفات.' },
      { en: 'The CPU requests its voltage digitally (VID) and the PWM controller follows it.', ar: 'يطلب المعالج جهده رقميًا (VID) ويتبعه متحكّم PWM.' }
    ],
    how: { en: 'Each phase is a synchronous buck converter. The high-side MOSFET connects 12 V to the inductor, then the low-side MOSFET connects it to ground. The inductor and capacitors smooth these pulses into steady DC: Vout ≈ D × Vin, so 1.2 V from 12 V needs a duty cycle of about 10 %. Phases switch in turn (interleaved) to share the current and reduce ripple.',
           ar: 'كل طور هو محوّل خافض (Buck) متزامن. يوصل الترانزستور العلوي 12 V بالملف، ثم يوصله الترانزستور السفلي بالأرضي. ينعّم الملف والمكثّفات هذه النبضات إلى تيار مستمر ثابت: Vout ≈ D × Vin، لذا يحتاج الحصول على 1.2 V من 12 V إلى نسبة تشغيل نحو 10 %. تعمل الأطوار بالتناوب لتقاسم التيار وتقليل التموّج.' },
    practice: { en: 'MOSFETs heat up under load, which is why VRMs wear heatsinks. A weak VRM on a budget board can overheat and throttle a high-end CPU — check VRM quality and cooling when choosing a board for a powerful processor.',
                ar: 'تسخن ترانزستورات MOSFET تحت الحمل، ولذلك تُغطّى VRM بمشتّتات حرارية. قد ترتفع حرارة VRM الضعيف في لوحة اقتصادية فيُبطئ معالجًا قويًا — افحص جودة VRM وتبريده عند اختيار لوحة لمعالج قوي.' },
    spec: ['12 V → ≈1.2 V', 'D ≈ 10 %', 'Multi-phase']
  },
  {
    id: 'power', cat: 'power', widget: 'power', parts: ['atx24', 'eps'],
    name: { en: 'Power Connectors: ATX 24-pin & EPS 12V', ar: 'موصلات الطاقة: ATX ذو 24 طرفًا وEPS 12V' },
    fn: { en: 'The two cables from the power supply (PSU) that feed the whole board and, separately, the CPU.',
          ar: 'الكابلان القادمان من مزوّد الطاقة (PSU) لتغذية اللوحة كلها، وتغذية المعالج بشكل منفصل.' },
    key: [
      { en: 'ATX 24-pin: main input with +3.3 V, +5 V, +12 V, −12 V, +5 VSB and control signals.', ar: 'ATX ذو 24 طرفًا: المدخل الرئيسي بجهود ‎+3.3 V و‎+5 V و‎+12 V و‎−12 V و‎+5 VSB وإشارات تحكّم.' },
      { en: 'EPS 12V (8-pin, 4+4): dedicated +12 V for the CPU VRM — pins 1–4 ground, 5–8 +12 V.', ar: 'EPS 12V (ثمانية أطراف 4+4): ‎+12 V مخصّص لـ VRM المعالج — الأطراف 1–4 أرضي و5–8 ‎+12 V.' },
      { en: 'Both connectors are keyed and latched, so they fit only one way.', ar: 'كلا الموصلين مزوّد بمفتاح توجيه ومزلاج، فلا يدخلان إلا باتجاه واحد.' }
    ],
    how: { en: 'PS_ON# (green) switches the PSU on when the board pulls it to ground. PWR_OK (grey) goes high when all voltages are stable, and only then does the board release the CPU from reset. +5 VSB (purple) is standby power that stays on while the PSU is plugged in — it powers the power-button circuit and wake features.',
           ar: 'إشارة PS_ON#‏ (خضراء) تشغّل المزوّد عندما توصلها اللوحة بالأرضي. وترتفع إشارة PWR_OK (رمادية) عند استقرار جميع الجهود، وعندها فقط تُخرج اللوحة المعالج من حالة إعادة الضبط. أمّا ‎+5 VSB (بنفسجي) فهي طاقة استعداد تبقى موجودة طالما المزوّد موصول بالكهرباء، وتغذّي دائرة زر التشغيل وميزات الإيقاظ.' },
    practice: { en: 'If a PC shows no sign of life, first check that both the 24-pin and EPS connectors click fully into place. Never plug the 8-pin PCIe (6+2) graphics cable into the CPU EPS header — they look similar but are wired differently.',
                ar: 'إذا لم يُظهر الحاسوب أي استجابة، فتأكد أولًا من أن موصلَي 24 طرفًا وEPS مثبّتان بالكامل. لا توصل أبدًا كابل PCIe لبطاقة الرسوميات (6+2) بموصل EPS للمعالج — يتشابهان شكلًا لكن توصيلهما مختلف.' },
    spec: ['ATX 24-pin', 'EPS 8-pin (4+4)', 'PS_ON# · PWR_OK']
  },
  {
    id: 'chipset', cat: 'system', widget: 'chipset', parts: ['chipset'],
    name: { en: 'Chipset (PCH)', ar: 'الشريحة (PCH)' },
    fn: { en: 'The traffic hub that connects the CPU to slower devices: SATA, USB, audio, network and extra PCIe lanes.',
          ar: 'محور الحركة الذي يربط المعالج بالأجهزة الأبطأ: SATA وUSB والصوت والشبكة ومسارات PCIe الإضافية.' },
    key: [
      { en: 'Modern boards have one Platform Controller Hub (PCH) linked to the CPU.', ar: 'تحتوي اللوحات الحديثة على محور تحكّم منصّة واحد (PCH) مرتبط بالمعالج.' },
      { en: 'Intel uses a DMI link; AMD uses a PCIe link.', ar: 'تستخدم Intel وصلة DMI، وتستخدم AMD وصلة PCIe.' },
      { en: 'The chipset model decides features: USB/SATA ports, extra lanes, overclocking.', ar: 'يحدّد طراز الشريحة الميزات: منافذ USB وSATA والمسارات الإضافية وكسر السرعة.' }
    ],
    how: { en: 'Older boards used two chips: the Northbridge (memory controller and graphics link, next to the CPU) and the Southbridge (I/O). Memory controllers and the main PCIe lanes moved inside the CPU, so the Northbridge disappeared. Everything behind the chipset shares one uplink, which is why the GPU and the first M.2 SSD connect directly to the CPU.',
           ar: 'استخدمت اللوحات القديمة شريحتين: الجسر الشمالي (وحدة التحكم بالذاكرة ووصلة الرسوميات، بجانب المعالج) والجسر الجنوبي (الإدخال/الإخراج). ثم انتقلت وحدة التحكم بالذاكرة ومسارات PCIe الرئيسية إلى داخل المعالج، فاختفى الجسر الشمالي. كل ما يتصل بالشريحة يتقاسم وصلة واحدة إلى المعالج، ولهذا تتصل بطاقة الرسوميات وأول قرص M.2 بالمعالج مباشرة.' },
    practice: { en: 'Example: copying a large file between two SSDs that both connect through the chipset shares the single uplink, so it can be slower than copying from a CPU-connected M.2. On Intel, Z-series chipsets allow CPU overclocking; B and H series target mainstream boards.',
                ar: 'مثال: نسخ ملف كبير بين قرصين متصلين كلاهما عبر الشريحة يتقاسم الوصلة الواحدة، فقد يكون أبطأ من النسخ من قرص M.2 متصل بالمعالج. في Intel تسمح شرائح سلسلة Z بكسر سرعة المعالج، بينما تستهدف سلسلتا B وH اللوحات المتوسطة.' },
    spec: ['Intel · DMI', 'AMD · PCIe uplink', 'Z · B · H']
  },
  {
    id: 'memory', cat: 'memory', widget: 'dimm', parts: ['dimm'],
    name: { en: 'Memory Slots (DIMM)', ar: 'فتحات الذاكرة (DIMM)' },
    fn: { en: 'Hold the RAM modules — the fast, temporary working memory of the CPU.',
          ar: 'تحمل وحدات الذاكرة RAM — ذاكرة العمل السريعة والمؤقتة للمعالج.' },
    key: [
      { en: 'DIMM = Dual In-line Memory Module: the two sides have separate contacts.', ar: 'DIMM تعني وحدة ذاكرة ثنائية الصف: لكل وجه نقاط تلامس مستقلة.' },
      { en: 'A notch (key) stops the wrong generation fitting: DDR4 and DDR5 are not interchangeable.', ar: 'يمنع الحزّ (المفتاح) تركيب جيل خاطئ: DDR4 وDDR5 غير قابلين للتبديل.' },
      { en: 'RAM is volatile — its contents are lost when the power is removed.', ar: 'الذاكرة RAM متطايرة — تُفقد محتوياتها عند فصل الطاقة.' }
    ],
    how: { en: 'Desktop DDR4 and DDR5 DIMMs both have 288 pins, but the notch is in a different place. DDR4 runs at 1.2 V; DDR5 runs at 1.1 V, carries its own power-management chip (PMIC) and splits each module into two independent 32-bit sub-channels. Slots are wired in channels to the memory controller inside the CPU: two matched modules in the right slots enable dual-channel mode (128 bits wide).',
           ar: 'لوحدات DDR4 وDDR5 المكتبية 288 طرفًا، لكن موضع الحزّ مختلف. تعمل DDR4 بجهد 1.2 V، بينما تعمل DDR5 بجهد 1.1 V وتحمل شريحة إدارة طاقة خاصة بها (PMIC) وتقسم كل وحدة إلى قناتين فرعيتين مستقلتين بعرض 32 بت. تتصل الفتحات على شكل قنوات بوحدة التحكم بالذاكرة داخل المعالج: وحدتان متماثلتان في الفتحتين الصحيحتين تفعّلان وضع القناة المزدوجة (بعرض 128 بت).' },
    practice: { en: 'With two modules, use the slots the manual recommends — usually A2 and B2 (second and fourth from the CPU). Press until both latches click: a half-inserted module is a classic “no display” fault.',
                ar: 'مع وحدتين استخدم الفتحتين اللتين يوصي بهما الدليل — غالبًا A2 وB2 (الثانية والرابعة من جهة المعالج). اضغط حتى يُسمع صوت المزلاجين: الوحدة غير المثبّتة بالكامل سبب شائع لعدم ظهور الصورة.' },
    spec: ['288-pin', 'DDR4 1.2 V · DDR5 1.1 V', 'Dual channel 128-bit']
  },
  {
    id: 'pcie', cat: 'expansion', widget: 'pcie', parts: ['pcie16', 'pcie4', 'pciex1'],
    name: { en: 'PCI Express Slots', ar: 'فتحات PCI Express' },
    fn: { en: 'High-speed expansion slots for graphics cards, network, capture and storage cards.',
          ar: 'فتحات توسعة عالية السرعة لبطاقات الرسوميات والشبكة والالتقاط والتخزين.' },
    key: [
      { en: 'PCIe is serial and point-to-point: one lane = a transmit pair + a receive pair.', ar: 'PCIe وصلة تسلسلية من نقطة إلى نقطة: المسار الواحد = زوج إرسال + زوج استقبال.' },
      { en: 'Slots come as x1, x4, x8 or x16; a card fits any slot at least as long as itself.', ar: 'تأتي الفتحات بمقاسات x1 وx4 وx8 وx16، وتناسب البطاقةُ أيَّ فتحة بطولها أو أطول.' },
      { en: 'Every new generation doubles the speed per lane.', ar: 'كل جيل جديد يضاعف السرعة لكل مسار.' }
    ],
    how: { en: 'Per lane and per direction: PCIe 3.0 = 8 GT/s (≈1 GB/s), 4.0 = 16 GT/s (≈2 GB/s), 5.0 = 32 GT/s (≈4 GB/s), using 128b/130b encoding. The top x16 slot is normally wired to the CPU. Lower slots can be full-length (x16 physical) but only x4 electrical and routed through the chipset — the manual lists the electrical lanes.',
           ar: 'لكل مسار ولكل اتجاه: PCIe 3.0 = ‏8 GT/s (نحو 1 GB/s)، و4.0 = ‏16 GT/s (نحو 2 GB/s)، و5.0 = ‏32 GT/s (نحو 4 GB/s)، بترميز 128b/130b. تتصل فتحة x16 العليا عادةً بالمعالج. أمّا الفتحات السفلية فقد تكون كاملة الطول (x16 فيزيائيًا) لكنها x4 كهربائيًا وتمر عبر الشريحة — يذكر الدليل عدد المسارات الكهربائية.' },
    practice: { en: 'Put the graphics card in the top x16 slot (closest to the CPU) and screw its bracket to the case — the slot should not carry the card’s weight. PCIe is backward and forward compatible: a 4.0 card works in a 3.0 slot at 3.0 speed.',
                ar: 'ركّب بطاقة الرسوميات في فتحة x16 العليا (الأقرب للمعالج) واربط حاملها بالصندوق بالبرغي — لا يجب أن تحمل الفتحة وزن البطاقة. ‏PCIe متوافق مع الأجيال السابقة واللاحقة: بطاقة 4.0 تعمل في فتحة 3.0 بسرعة 3.0.' },
    spec: ['x1 · x4 · x8 · x16', 'Gen 3 · 4 · 5', '128b/130b']
  },
  {
    id: 'm2', cat: 'storage', widget: 'm2', parts: ['m2a', 'm2b'],
    name: { en: 'M.2 Slots & NVMe SSDs', ar: 'فتحات M.2 وأقراص NVMe' },
    fn: { en: 'Compact slots that hold SSD cards flat on the board — no cables needed.',
          ar: 'فتحات صغيرة تحمل أقراص SSD مسطّحة على اللوحة — دون الحاجة إلى كابلات.' },
    key: [
      { en: 'M.2 is a form factor (shape); the protocol is NVMe (PCIe) or SATA.', ar: 'M.2 شكل فيزيائي، أمّا البروتوكول فهو NVMe (عبر PCIe) أو SATA.' },
      { en: 'Size code 2280 = 22 mm wide × 80 mm long (2230, 2242 and 2260 also exist).', ar: 'رمز المقاس 2280 = عرض 22 مم × طول 80 مم (وتوجد أيضًا 2230 و2242 و2260).' },
      { en: 'Key notch: M key = PCIe x4 NVMe; B+M key = SATA or PCIe x2.', ar: 'حزّ المفتاح: M = ‏NVMe بواجهة PCIe x4، وB+M = ‏SATA أو PCIe x2.' }
    ],
    how: { en: 'An NVMe SSD talks to the CPU directly over PCIe lanes (normally x4) with a protocol designed for flash memory and many parallel command queues. That is why a PCIe 4.0 NVMe drive can read around 7,000 MB/s, while any SATA SSD is limited to roughly 550 MB/s by the SATA link.',
           ar: 'يتواصل قرص NVMe مع المعالج مباشرةً عبر مسارات PCIe (عادةً x4) ببروتوكول مصمّم لذاكرة الفلاش ولطوابير أوامر متوازية كثيرة. لهذا يقرأ قرص NVMe بواجهة PCIe 4.0 بسرعة تقارب 7000 MB/s، بينما يقتصر أي قرص SATA SSD على نحو 550 MB/s بسبب وصلة SATA.' },
    practice: { en: 'Read the manual: some M.2 slots accept only NVMe drives, and on some boards using an M.2 slot disables one or two SATA ports because they share lanes. Peel the film off the thermal pad before fitting the M.2 heatsink.',
                ar: 'اقرأ الدليل: بعض فتحات M.2 تقبل أقراص NVMe فقط، وفي بعض اللوحات يؤدي استخدام فتحة M.2 إلى تعطيل منفذ أو منفذَي SATA لأنها تتقاسم المسارات. انزع الغشاء عن الوسادة الحرارية قبل تركيب مشتّت M.2.' },
    spec: ['2280', 'NVMe · PCIe x4', '≈7 GB/s (Gen 4)']
  },
  {
    id: 'sata', cat: 'storage', widget: 'sata', parts: ['sata'],
    name: { en: 'SATA Ports', ar: 'منافذ SATA' },
    fn: { en: 'Cable connectors for 2.5″ and 3.5″ SSDs, hard disk drives and optical drives.',
          ar: 'موصلات كابلات لأقراص SSD وأقراص HDD بمقاسَي 2.5″ و3.5″ ومشغّلات الأقراص الضوئية.' },
    key: [
      { en: 'Data: thin 7-pin L-shaped cable. Power: a separate 15-pin SATA cable from the PSU.', ar: 'البيانات: كابل رفيع بسبعة أطراف على شكل L. الطاقة: كابل SATA منفصل بـ 15 طرفًا من المزوّد.' },
      { en: 'SATA III: 6 Gb/s line rate ≈ 600 MB/s usable (8b/10b encoding).', ar: 'SATA III: معدّل خط 6 Gb/s ≈ ‏600 MB/s فعليًا (ترميز 8b/10b).' },
      { en: 'One drive per port, with hot-plug support in AHCI mode.', ar: 'قرص واحد لكل منفذ، مع دعم التوصيل أثناء التشغيل في وضع AHCI.' }
    ],
    how: { en: 'SATA replaced parallel IDE (PATA): its 40-pin, 80-wire ribbon cable sent 16 bits at once and shared two drives (master/slave). A serial differential link reaches higher speeds over a thin cable and improves airflow. A hard drive (≈150–250 MB/s) cannot fill SATA III; a SATA SSD reaches about 550 MB/s.',
           ar: 'حلّ SATA محل IDE المتوازي (PATA): كان كابله الشريطي ذو 40 طرفًا و80 سلكًا ينقل 16 بت في وقت واحد ويتقاسمه قرصان (رئيسي/تابع). أمّا الوصلة التسلسلية التفاضلية فتحقق سرعات أعلى بكابل رفيع وتحسّن تدفق الهواء. لا يستطيع القرص الصلب (نحو 150–250 MB/s) ملء SATA III، بينما يصل قرص SATA SSD إلى نحو 550 MB/s.' },
    practice: { en: 'Hard drives are still the cheapest storage per terabyte — ideal for backups and video archives. The L-shape prevents inserting the cable upside down. Connect the boot drive to the lowest-numbered port to keep the setup clear.',
                ar: 'لا تزال الأقراص الصلبة أرخص وسيلة تخزين لكل تيرابايت — مثالية للنسخ الاحتياطي وأرشيف الفيديو. يمنع شكل L إدخال الكابل مقلوبًا. صِل قرص الإقلاع بالمنفذ ذي الرقم الأصغر لتبقى الإعدادات واضحة.' },
    spec: ['SATA III · 6 Gb/s', '≈600 MB/s', '7-pin · 15-pin']
  },
  {
    id: 'firmware', cat: 'system', widget: 'firmware', parts: ['bios', 'cmos'],
    name: { en: 'BIOS / UEFI Firmware & CMOS Battery', ar: 'البرنامج الثابت BIOS / UEFI وبطارية CMOS' },
    fn: { en: 'Firmware that tests and starts the hardware, and a coin cell that keeps the clock and settings.',
          ar: 'برنامج ثابت يفحص العتاد ويشغّله، وبطارية زرّية تحفظ الساعة والإعدادات.' },
    key: [
      { en: 'Firmware lives in a small SPI flash chip on the board.', ar: 'يُخزَّن البرنامج الثابت في شريحة ذاكرة SPI صغيرة على اللوحة.' },
      { en: 'At power-on it runs POST — checks CPU, memory and graphics — then loads a boot loader.', ar: 'عند التشغيل يجري الفحص الذاتي POST — يفحص المعالج والذاكرة والرسوميات — ثم يحمّل مُحمِّل الإقلاع.' },
      { en: 'A 3 V CR2032 cell powers the real-time clock (RTC) while the PC is unplugged.', ar: 'تغذّي بطارية CR2032 بجهد 3 V ساعة الوقت الحقيقي (RTC) أثناء فصل الحاسوب.' }
    ],
    how: { en: 'UEFI is the modern replacement for legacy BIOS. It boots from GPT disks larger than 2 TiB, supports Secure Boot, offers a graphical mouse-driven setup and boots faster. Legacy BIOS relied on MBR partitioning: at most 2 TiB per disk and four primary partitions. A firmware update rewrites the SPI flash chip.',
           ar: 'UEFI هو البديل الحديث لـ BIOS التقليدي: يُقلع من أقراص GPT الأكبر من 2 TiB، ويدعم الإقلاع الآمن Secure Boot، ويوفّر واجهة إعداد رسومية بالفأرة، ويُقلع أسرع. أمّا BIOS التقليدي فاعتمد تقسيم MBR: حدّ أقصى 2 TiB لكل قرص وأربعة أقسام أساسية. تحديث البرنامج الثابت يعيد كتابة شريحة SPI.' },
    practice: { en: 'Clear CMOS (jumper, button, or remove the battery for a few minutes) to recover from bad settings. If the clock resets whenever the PC is unplugged, replace the CR2032. Never cut the power during a firmware update.',
                ar: 'امسح CMOS (بالوصلة أو الزر أو بنزع البطارية بضع دقائق) لاستعادة الإعدادات بعد خطأ. إذا كانت الساعة تُعاد ضبطها كلما فُصل الحاسوب فاستبدل بطارية CR2032. لا تقطع الكهرباء أبدًا أثناء تحديث البرنامج الثابت.' },
    spec: ['SPI flash', 'POST → boot', 'CR2032 · 3 V']
  },
  {
    id: 'fans', cat: 'cooling', widget: 'fan', parts: ['fan'],
    name: { en: 'Fan Headers', ar: 'رؤوس توصيل المراوح' },
    fn: { en: 'Power the CPU cooler and case fans, and let the board measure and control their speed.',
          ar: 'تغذّي مروحة مبرّد المعالج ومراوح الصندوق وتتيح للوحة قياس سرعتها والتحكم بها.' },
    key: [
      { en: '3-pin (DC): speed is changed by varying the supply voltage.', ar: 'ثلاثة أطراف (DC): تتغيّر السرعة بتغيير جهد التغذية.' },
      { en: '4-pin (PWM): constant 12 V plus a 25 kHz PWM control signal.', ar: 'أربعة أطراف (PWM): ‏12 V ثابتة مع إشارة تحكّم PWM بتردد 25 kHz.' },
      { en: 'Tach pin: 2 pulses per revolution, so the firmware can read the RPM.', ar: 'طرف Tach: نبضتان لكل دورة، ليقرأ البرنامج الثابت عدد الدورات RPM.' }
    ],
    how: { en: 'With PWM the board changes the duty cycle — the percentage of each period that the signal is high — and electronics inside the fan switch the motor accordingly. This allows very slow, quiet speeds. A 3-pin fan on a 4-pin header still works in DC mode. A fan curve maps temperature to speed.',
           ar: 'في نظام PWM تغيّر اللوحة نسبة التشغيل — النسبة المئوية من كل دورة تكون فيها الإشارة مرتفعة — وتشغّل الدائرة داخل المروحة المحرّك وفقها. يتيح ذلك سرعات منخفضة جدًا وهادئة. وتعمل المروحة ذات الأطراف الثلاثة على رأس رباعي في وضع DC. ويربط منحنى المروحة درجة الحرارة بالسرعة.' },
    practice: { en: 'Always connect the CPU cooler to CPU_FAN — many boards warn or refuse to boot when no speed is detected there. A header typically supplies about 1 A (12 W); use a powered hub for many fans.',
                ar: 'صِل مبرّد المعالج دائمًا برأس CPU_FAN — كثير من اللوحات تعطي تحذيرًا أو ترفض الإقلاع إذا لم تُرصد سرعة عليه. يوفّر الرأس عادةً نحو 1 A ‏(12 W)، فاستخدم موزّعًا مغذّى عند توصيل مراوح كثيرة.' },
    spec: ['3-pin DC', '4-pin PWM · 25 kHz', 'Tach: 2 pulses/rev']
  },
  {
    id: 'headers', cat: 'io', widget: 'headers', parts: ['fpanel', 'usb2', 'usb3'],
    name: { en: 'Front-Panel & USB Headers', ar: 'رؤوس اللوحة الأمامية وUSB' },
    fn: { en: 'Internal pin headers for the case’s power button, LEDs and front USB ports.',
          ar: 'رؤوس داخلية لزر التشغيل والمصابيح ومنافذ USB الأمامية في الصندوق.' },
    key: [
      { en: 'F_PANEL: power switch, reset switch, power LED and drive-activity LED.', ar: 'F_PANEL: زر التشغيل وزر إعادة التشغيل ومصباح الطاقة ومصباح نشاط القرص.' },
      { en: 'USB 2.0 header: 9 pins, two ports, 480 Mb/s.', ar: 'رأس USB 2.0: تسعة أطراف، منفذان، 480 Mb/s.' },
      { en: 'USB 3 header: 19-pin blue connector, two ports, 5 Gb/s.', ar: 'رأس USB 3: موصل أزرق بـ 19 طرفًا، منفذان، 5 Gb/s.' }
    ],
    how: { en: 'The power button is a momentary switch: pressing it shorts PWR_SW to ground for a moment, and the board answers by pulling PS_ON# low to start the PSU. Switch pins have no polarity; LED pins do (+ / −). The missing pin in every header is a key that prevents reversed connection.',
           ar: 'زر التشغيل مفتاح لحظي: الضغط عليه يوصل PWR_SW بالأرضي لحظة، فتستجيب اللوحة بخفض PS_ON#‏ لتشغيل المزوّد. أطراف المفاتيح ليس لها قطبية، أمّا أطراف المصابيح فلها قطبية (+ / −). والطرف المفقود في كل رأس مفتاح يمنع التوصيل المعكوس.' },
    practice: { en: 'Follow the labels printed next to F_PANEL or the manual diagram — it is the most fiddly step of a build. Reversed LED wires simply give no light; a power-switch wire on the wrong pins means the PC will not start.',
                ar: 'اتبع الكتابات المطبوعة بجانب F_PANEL أو مخطط الدليل — فهي أدق خطوة في التجميع. عكس أسلاك المصباح يعني فقط عدم إضاءته، أمّا وضع سلك زر التشغيل على أطراف خاطئة فيعني أن الحاسوب لن يعمل.' },
    spec: ['F_PANEL 2×5', 'USB 2.0 · 9-pin', 'USB 3 · 19-pin']
  },
  {
    id: 'io', cat: 'io', widget: 'io', parts: ['io', 'audio'],
    name: { en: 'Rear I/O Panel', ar: 'لوحة المنافذ الخلفية' },
    fn: { en: 'External connectors at the back of the PC for peripherals, displays, network and audio.',
          ar: 'موصلات خارجية في الجهة الخلفية للحاسوب للملحقات والشاشات والشبكة والصوت.' },
    key: [
      { en: 'USB-A and USB-C ports for peripherals and external storage.', ar: 'منافذ USB-A وUSB-C للملحقات ووحدات التخزين الخارجية.' },
      { en: 'RJ-45 Ethernet for wired networking; antenna connectors on Wi-Fi boards.', ar: 'منفذ Ethernet ‏RJ-45 للشبكة السلكية، وموصلات هوائي في لوحات Wi-Fi.' },
      { en: 'Display outputs (HDMI, DisplayPort) and colour-coded audio jacks.', ar: 'مخارج العرض (HDMI وDisplayPort) ومقابس صوت مرمّزة بالألوان.' }
    ],
    how: { en: 'Motherboard display outputs work only when the CPU has integrated graphics; with a graphics card, connect the monitor to the card. Audio jacks follow the PC 99 colour code: green = line out, pink = microphone, light blue = line in. The audio codec chip converts between digital data and analogue sound.',
           ar: 'تعمل مخارج العرض في اللوحة فقط إذا كان المعالج يحتوي على رسوميات مدمجة، أمّا مع بطاقة رسوميات فتوصل الشاشة بالبطاقة. تتبع مقابس الصوت ترميز PC 99 اللوني: أخضر = خرج صوت، وردي = ميكروفون، أزرق فاتح = دخل صوت. وتحوّل شريحة ترميز الصوت (Codec) بين البيانات الرقمية والصوت التناظري.' },
    practice: { en: 'Workshop classic: a new PC shows a black screen because the monitor is plugged into the motherboard HDMI while a graphics card is installed. Move the cable to the graphics card.',
                ar: 'حالة متكرّرة في الورشة: يظهر حاسوب جديد بشاشة سوداء لأن الشاشة موصولة بمنفذ HDMI في اللوحة رغم تركيب بطاقة رسوميات. انقل الكابل إلى بطاقة الرسوميات.' },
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
    info: { en: 'Power stages that convert 12 V into the CPU core voltage. Heatsinks remove the MOSFET heat.', ar: 'مراحل طاقة تحوّل 12 V إلى جهد نواة المعالج، وتزيل المشتّتات حرارة ترانزستورات MOSFET.' },
    spec: '12 V → Vcore', areas: [[244, 20, 400, 150], [114, 150, 150, 376]] },
  { id: 'eps', topic: 'power', cat: 'power', short: 'EPS',
    name: { en: 'CPU Power (EPS 12V)', ar: 'طاقة المعالج (EPS 12V)' },
    info: { en: '8-pin +12 V input dedicated to the CPU VRM.', ar: 'مدخل ‎+12 V بثمانية أطراف مخصّص لـ VRM المعالج.' },
    spec: '8-pin', areas: [[132, 12, 104, 60]] },
  { id: 'atx24', topic: 'power', cat: 'power', short: 'ATX 24',
    name: { en: 'ATX 24-pin Power', ar: 'طاقة ATX ذات 24 طرفًا' },
    info: { en: 'Main power input from the PSU: 3.3 V, 5 V, 12 V, standby and control signals.', ar: 'مدخل الطاقة الرئيسي من المزوّد: 3.3 V و5 V و12 V وطاقة الاستعداد وإشارات التحكم.' },
    spec: '24-pin', areas: [[1130, 246, 82, 300]] },
  { id: 'dimm', topic: 'memory', cat: 'memory', short: 'DIMM',
    name: { en: 'DIMM Memory Slots', ar: 'فتحات الذاكرة DIMM' },
    info: { en: 'Four slots in two channels (A and B). Use A2 + B2 for two modules.', ar: 'أربع فتحات في قناتين (A وB). استخدم A2 + B2 عند تركيب وحدتين.' },
    spec: 'DDR5 · 4 slots', areas: [[686, 36, 194, 590]] },
  { id: 'chipset', topic: 'chipset', cat: 'system', short: 'PCH',
    name: { en: 'Chipset (PCH)', ar: 'الشريحة (PCH)' },
    info: { en: 'Hub for SATA, USB, audio, LAN and extra PCIe lanes; linked to the CPU by DMI.', ar: 'محور لـ SATA وUSB والصوت والشبكة ومسارات PCIe الإضافية؛ يتصل بالمعالج عبر DMI.' },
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
    info: { en: 'Full-length slot with only four lanes connected through the chipset.', ar: 'فتحة كاملة الطول بأربعة مسارات فقط متصلة عبر الشريحة.' },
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
    info: { en: '8-pin SPI flash memory that stores the UEFI firmware and its settings code.', ar: 'ذاكرة فلاش SPI بثمانية أطراف تخزّن البرنامج الثابت UEFI.' },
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
    info: { en: 'Codec chip, audio capacitors on an isolated PCB area, and the front audio header.', ar: 'شريحة ترميز الصوت ومكثّفات صوتية في منطقة معزولة من اللوحة، ورأس الصوت الأمامي.' },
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
  { c: '#14306a', t: 10, name: { en: 'Solder mask', ar: 'القناع العازل' }, d: { en: 'Thin polymer coating that insulates copper and prevents solder bridges.', ar: 'طلاء بوليمري رقيق يعزل النحاس ويمنع جسور اللحام.' } },
  { c: '#d98b3a', t: 10, name: { en: 'Copper L1 · signal', ar: 'نحاس L1 · إشارات' }, d: { en: 'Top copper layer: traces carrying data signals between chips.', ar: 'طبقة النحاس العليا: مسارات تنقل إشارات البيانات بين الشرائح.' } },
  { c: '#3f5a3a', t: 22, name: { en: 'Prepreg (FR-4)', ar: 'طبقة عازلة (FR-4)' }, d: { en: 'Glass-fibre epoxy insulator bonding the layers together.', ar: 'عازل من الألياف الزجاجية والإيبوكسي يلصق الطبقات ببعضها.' } },
  { c: '#c9772c', t: 10, name: { en: 'Copper L2 · ground plane', ar: 'نحاس L2 · مستوى أرضي' }, d: { en: 'Solid ground plane: return path and shielding for fast signals.', ar: 'مستوى أرضي مصمت: مسار عودة وتدريع للإشارات السريعة.' } },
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
    { path: ['cpu', 'pch', 'bios'], kind: 'data', text: { en: 'The CPU leaves reset and runs firmware code from the SPI flash.', ar: 'يخرج المعالج من إعادة الضبط وينفّذ البرنامج الثابت من ذاكرة SPI.' } },
    { path: ['cpu', 'ram'], kind: 'data', text: { en: 'POST: memory is detected and trained.', ar: 'الفحص POST: اكتشاف الذاكرة ومعايرتها.' } },
    { path: ['cpu', 'gpu', 'display'], kind: 'data', text: { en: 'Graphics initialised over PCIe — first image on screen.', ar: 'تهيئة الرسوميات عبر PCIe — أول صورة على الشاشة.' } },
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
    { path: ['cpu', 'ram'], kind: 'data', text: { en: 'Packets are buffered in RAM.', ar: 'تُخزَّن الحزم مؤقتًا في الذاكرة.' } },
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
    x: { en: 'PS_ON# (green wire) is active-low; PWR_OK is the PSU’s reply.', ar: 'PS_ON#‏ (السلك الأخضر) فعّالة عند الانخفاض، وPWR_OK هي ردّ المزوّد.' } },
  { q: { en: 'Why can DDR4 not be installed in a DDR5 slot?', ar: 'لماذا لا يمكن تركيب DDR4 في فتحة DDR5؟' },
    o: [{ en: 'DDR4 has fewer pins', ar: 'لأن DDR4 أطرافها أقل' }, { en: 'The key notch is in a different position', ar: 'لأن موضع حزّ المفتاح مختلف' }, { en: 'DDR4 modules are longer', ar: 'لأن وحدات DDR4 أطول' }, { en: 'It can — they are compatible', ar: 'يمكن ذلك — فهما متوافقتان' }], a: 1,
    x: { en: 'Both have 288 pins; the notch prevents the wrong generation.', ar: 'لكل منهما 288 طرفًا، والحزّ يمنع تركيب الجيل الخاطئ.' } },
  { q: { en: 'Two RAM modules for dual-channel should usually go in…', ar: 'لتفعيل القناة المزدوجة بوحدتين، تُركَّبان عادةً في…' },
    o: [{ en: 'A1 + A2', ar: 'A1 + A2' }, { en: 'B1 + B2', ar: 'B1 + B2' }, { en: 'A2 + B2', ar: 'A2 + B2' }, { en: 'Any two slots', ar: 'أي فتحتين' }], a: 2,
    x: { en: 'One module per channel; most manuals recommend A2 + B2.', ar: 'وحدة في كل قناة، ومعظم الأدلة توصي بـ A2 + B2.' } },
  { q: { en: 'Approximate speed of one PCIe 4.0 lane in each direction?', ar: 'السرعة التقريبية لمسار PCIe 4.0 واحد في كل اتجاه؟' },
    o: [{ en: '250 MB/s', ar: '250 MB/s' }, { en: '1 GB/s', ar: '1 GB/s' }, { en: '2 GB/s', ar: '2 GB/s' }, { en: '8 GB/s', ar: '8 GB/s' }], a: 2,
    x: { en: '16 GT/s with 128b/130b encoding ≈ 1.97 GB/s.', ar: '16 GT/s بترميز 128b/130b ≈ ‏1.97 GB/s.' } },
  { q: { en: 'Which slot should hold the graphics card?', ar: 'أي فتحة تُركَّب فيها بطاقة الرسوميات؟' },
    o: [{ en: 'The top PCIe x16 slot wired to the CPU', ar: 'فتحة PCIe x16 العليا المتصلة بالمعالج' }, { en: 'The bottom x16 slot (x4 electrical)', ar: 'فتحة x16 السفلية (x4 كهربائيًا)' }, { en: 'A PCIe x1 slot', ar: 'فتحة PCIe x1' }, { en: 'An M.2 slot', ar: 'فتحة M.2' }], a: 0,
    x: { en: 'The CPU-connected x16 slot gives the full 16 lanes.', ar: 'فتحة x16 المتصلة بالمعالج توفّر المسارات الستة عشر كاملة.' } },
  { q: { en: 'What does the M.2 size code 2280 mean?', ar: 'ماذا يعني رمز المقاس M.2 ‏2280؟' },
    o: [{ en: '22 mm wide, 80 mm long', ar: 'عرض 22 مم وطول 80 مم' }, { en: '2280 MB/s', ar: '2280 MB/s' }, { en: 'PCIe 2.2, 80 lanes', ar: 'PCIe 2.2 و80 مسارًا' }, { en: '22 GB capacity', ar: 'سعة 22 GB' }], a: 0,
    x: { en: 'Width and length in millimetres.', ar: 'العرض والطول بالمليمترات.' } },
  { q: { en: 'Why is an NVMe SSD much faster than a SATA SSD?', ar: 'لماذا قرص NVMe أسرع بكثير من قرص SATA؟' },
    o: [{ en: 'It uses PCIe lanes directly', ar: 'لأنه يستخدم مسارات PCIe مباشرة' }, { en: 'It spins faster', ar: 'لأنه يدور أسرع' }, { en: 'It uses a thicker cable', ar: 'لأنه يستخدم كابلًا أسمك' }, { en: 'It has a bigger cache only', ar: 'لأن ذاكرته المؤقتة أكبر فقط' }], a: 0,
    x: { en: 'PCIe 4.0 x4 ≈ 7 GB/s versus ≈ 0.55 GB/s for SATA III.', ar: 'PCIe 4.0 x4 ≈ ‏7 GB/s مقابل نحو 0.55 GB/s لـ SATA III.' } },
  { q: { en: 'SATA III line rate is…', ar: 'معدّل خط SATA III هو…' },
    o: [{ en: '1.5 Gb/s', ar: '1.5 Gb/s' }, { en: '3 Gb/s', ar: '3 Gb/s' }, { en: '6 Gb/s', ar: '6 Gb/s' }, { en: '16 GT/s', ar: '16 GT/s' }], a: 2,
    x: { en: '6 Gb/s with 8b/10b encoding ≈ 600 MB/s.', ar: '6 Gb/s بترميز 8b/10b ≈ ‏600 MB/s.' } },
  { q: { en: 'The PC clock resets every time it is unplugged. What should you replace?', ar: 'تُعاد ضبط ساعة الحاسوب كلما فُصل عن الكهرباء. ماذا تستبدل؟' },
    o: [{ en: 'The PSU', ar: 'مزوّد الطاقة' }, { en: 'The CMOS battery (CR2032)', ar: 'بطارية CMOS ‏(CR2032)' }, { en: 'The RAM', ar: 'الذاكرة' }, { en: 'The SPI flash chip', ar: 'شريحة SPI' }], a: 1,
    x: { en: 'The coin cell powers the RTC while there is no mains power.', ar: 'تغذّي البطارية الزرّية الساعة عند انقطاع الكهرباء.' } },
  { q: { en: 'What is a key advantage of UEFI over legacy BIOS?', ar: 'ما الميزة الأساسية لـ UEFI على BIOS التقليدي؟' },
    o: [{ en: 'It boots from GPT disks larger than 2 TiB', ar: 'يُقلع من أقراص GPT أكبر من 2 TiB' }, { en: 'It needs no flash chip', ar: 'لا يحتاج إلى شريحة فلاش' }, { en: 'It removes the need for RAM', ar: 'يلغي الحاجة إلى الذاكرة' }, { en: 'It only works with SATA', ar: 'يعمل مع SATA فقط' }], a: 0,
    x: { en: 'Legacy BIOS with MBR is limited to 2 TiB per disk.', ar: 'BIOS التقليدي مع MBR محدود بـ 2 TiB لكل قرص.' } },
  { q: { en: 'A 4-pin fan header controls speed using…', ar: 'يتحكم رأس المروحة ذو الأطراف الأربعة بالسرعة باستخدام…' },
    o: [{ en: 'A 25 kHz PWM signal', ar: 'إشارة PWM بتردد 25 kHz' }, { en: 'A variable 5–12 V supply only', ar: 'تغذية متغيرة 5–12 V فقط' }, { en: 'The SATA cable', ar: 'كابل SATA' }, { en: 'The USB header', ar: 'رأس USB' }], a: 0,
    x: { en: 'Pin 4 carries PWM; pin 3 (Tach) reports the speed.', ar: 'الطرف 4 يحمل PWM، والطرف 3 ‏(Tach) يُبلغ عن السرعة.' } },
  { q: { en: 'A new PC shows a black screen; a graphics card is installed. First check?', ar: 'حاسوب جديد بشاشة سوداء مع وجود بطاقة رسوميات. ما أول ما تفحصه؟' },
    o: [{ en: 'Is the monitor connected to the graphics card, not the motherboard?', ar: 'هل الشاشة موصولة ببطاقة الرسوميات لا باللوحة؟' }, { en: 'Replace the CMOS battery', ar: 'استبدال بطارية CMOS' }, { en: 'Update the SATA driver', ar: 'تحديث تعريف SATA' }, { en: 'Remove the fan', ar: 'نزع المروحة' }], a: 0,
    x: { en: 'Board video outputs need integrated graphics.', ar: 'مخارج الفيديو في اللوحة تحتاج إلى رسوميات مدمجة.' } },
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
