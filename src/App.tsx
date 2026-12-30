import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowLeft, BookOpen, Camera, Compass, Menu, Search, X } from 'lucide-react'
import { eras, eraDetails, features, type Era } from './data/history'


const siteFacts: Record<string, { date: string; significance: string; remains: string; sources?: { title: string; url: string }[] }> = {
'جرمو': { date: 'الألف السابع ق.م تقريباً', significance: 'قرية زراعية مبكرة في شمال بلاد الرافدين تكشف شواهد الاستقرار وصناعة الأدوات.', remains: 'آثار مساكن ولقى حجرية وفخارية وبقايا نشاط زراعي.' },
'نينوى': { date: 'الألف الثالث ق.م – 612 ق.م', significance: 'مدينة على دجلة أصبحت عاصمة آشورية كبرى وارتبطت بآشوربانيبال ومكتبته.', remains: 'أسوار وبوابات وتلال أثرية وقصور ونقوش آشورية.' },
'نمرود': { date: 'ازدهارها الملكي في القرن التاسع ق.م', significance: 'كالح القديمة؛ جعلها آشورناصربال الثاني عاصمة ملكية واشتهرت بمنحوتات القصور.', remains: 'تلول القصور والمعابد واللاماسو والمنحوتات العاجية.' },
'الحضر': { date: 'القرنان الأول والثاني م', significance: 'مدينة محصنة ومركز ديني وتجاري في مملكة الحضر، ذات عمارة متعددة التأثيرات.', remains: 'الأسوار والأبراج والمعابد والساحة المركزية؛ موقع تراث عالمي.' },
'آشور': { date: 'من الألف الثالث ق.م', significance: 'مدينة حملت اسم الإله آشور وأصبحت مركزاً دينياً وسياسياً مهماً للمملكة الآشورية.', remains: 'أسوار ومعابد وزقورة وقصور على ضفاف دجلة.' },
'سامراء': { date: '836–892 م تقريباً عاصمة عباسية', significance: 'مدينة عباسية توسعت في القرن التاسع وتُظهر تخطيطاً عمرانياً وفنوناً معمارية مميزة.', remains: 'الجامع الكبير ومئذنته الملوية وقصور ومبانٍ أثرية؛ موقع تراث عالمي.' },
'عقرقوف': { date: 'القرن الرابع عشر ق.م تقريباً', significance: 'موقع دور كوريكالزو، عاصمة كاشية ارتبط تأسيسها بالملك كوريكالزو.', remains: 'زقورة بارزة وآثار مدينة وقصور ومعابد.' },
'قطسيفون': { date: 'من أواخر القرن الثاني ق.م إلى العصور الساسانية', significance: 'المدائن؛ مركز ملكي للفرثيين ثم الساسانيين قرب دجلة.', remains: 'طاق كسرى وبقايا المدن الملكية والمستوطنات المحيطة.' },
'كيش': { date: 'الألف الثالث ق.م وما قبله', significance: 'مدينة سومرية مبكرة ذات مكانة سياسية ورمزية في تقاليد الملوك.', remains: 'تلال ومبانٍ ومعابد ولقى ونصوص مسمارية.' },
'بابل': { date: 'الألف الثاني ق.م؛ ازدهار بارز في القرن السادس ق.م', significance: 'عاصمة مملكة حمورابي ثم الإمبراطورية البابلية الحديثة في عهد نبوخذ نصر الثاني.', remains: 'بوابة عشتار وطريق الموكب والأسوار والقصور والمعابد.' },
'نيبور': { date: 'الألف الثالث والثاني ق.م', significance: 'مركز ديني سومري ارتبط بعبادة إنليل وحفظ ألواحاً أدبية وإدارية.', remains: 'مجمع معبد إي كور وأرشيفات من الرقم المسمارية.' },
'لكش / گرسو': { date: 'الألف الثالث ق.م', significance: 'دولة مدن سومرية تكشف نصوصها تفاصيل الحكم والاقتصاد والعمل اليومي.', remains: 'مواقع تلو وگرسو وأرشيفات مسمارية ومنشآت معبدية.' },
'أوروك': { date: 'من الألف الرابع ق.م', significance: 'من أقدم المراكز الحضرية الكبرى وارتبطت بتطور الكتابة والإدارة والعمارة.', remains: 'منطقتا إيانا وأنو وأبنية ومعابد وألواح مسمارية مبكرة.' },
'أور': { date: 'الألف الثالث ق.م؛ سلالة أور الثالثة 2112–2004 ق.م', significance: 'مدينة سومرية كبرى ومركز سلالة أور الثالثة، ارتبطت بزقورة أور-نمو.', remains: 'الزقورة والمقبرة الملكية ومساكن وأحياء المدينة القديمة.' },
'أريدو': { date: 'من الألف السادس ق.م تقريباً', significance: 'موقع استيطان مبكر في جنوب العراق تكشف طبقات معابده عن تعاقب العمارة والطقوس.', remains: 'تلال أثرية ومعبد متعدد الطبقات ضمن مشهد مبكر للاستقرار.' },
  'أربيل': { date: 'استيطان متواصل عبر آلاف السنين؛ موضع أربلا الآشورية', significance: 'قلعة أربيل تقوم فوق تلّ سكني تراكمت طبقاته عبر أجيال، وكانت أربلا مركزاً سياسياً ودينياً آشورياً ثم واصلت المدينة دورها عبر العصور.', remains: 'قلعة أربيل، نسيج عمراني تاريخي، وطبقات أثرية تحت التل.', sources: [{ title: 'اليونسكو — قلعة أربيل', url: 'https://whc.unesco.org/en/list/1437/' }] },
  'الموصل': { date: 'المدينة التاريخية بعد سقوط نينوى؛ ازدهار بارز في القرن 12 م', significance: 'نشأت الموصل على الضفة الغربية لدجلة مقابل نينوى، وصارت عقدة للتجارة والتبادل الثقافي، وازدهرت في العصر الزنكي مع مدرسة فنية ومعمارية مميزة.', remains: 'المدينة القديمة، الأسواق والخانات، جامع النوري ومئذنته، وكنائس وأديرة تاريخية.', sources: [{ title: 'اليونسكو — المدينة القديمة في الموصل', url: 'https://whc.unesco.org/en/tentativelists/6355/' }, { title: 'اليونسكو — إحياء روح الموصل', url: 'https://www.unesco.org/en/revive-mosul/about' }] },
  'بغداد': { date: 'تأسست عاصمةً عباسية سنة 762 م', significance: 'أنشأ الخليفة أبو جعفر المنصور مدينة بغداد المدورة لتكون مركزاً سياسياً وإدارياً للخلافة العباسية، ثم أصبحت حاضرة للعلم والترجمة والتجارة.', remains: 'بقايا النسيج التاريخي على ضفتي دجلة، المدرسة المستنصرية، القصر العباسي، وشارع المتنبي.', sources: [{ title: 'اليونسكو — بغداد والتراث الثقافي', url: 'https://www.unesco.org/en/articles/unesco-director-general-official-visit-iraq' }] },
  'البصرة': { date: 'تأسيسها في صدر الإسلام نحو 638 م', significance: 'تحولت البصرة إلى حاضرة مهمة على طرق الخليج والتجارة البحرية، وبرزت مركزاً للفقه واللغة والنحو والأدب والعلوم.', remains: 'مواقع البصرة القديمة، شواهد الموانئ والقنوات، والبيوت التراثية في العشار والبصرة القديمة.' },
  'الكوفة': { date: 'تأسست سنة 638 م تقريباً', significance: 'كانت الكوفة مدينة أمصار ومركزاً إدارياً وعسكرياً مبكراً، ثم غدت حاضرة للفقه واللغة والقراءات والشعر، وارتبطت بتاريخ الدولة الإسلامية المبكر.', remains: 'موقع مسجد الكوفة، دار الإمارة، والمشهد العمراني التاريخي للمدينة.' },
  'النجف': { date: 'تبلور مركزها العمراني والديني في القرون الإسلامية الوسطى', significance: 'ارتبطت النجف بمشهد الإمام علي، وتطورت حوله مدينة علمية ودينية ومركزاً للمدارس والمكتبات والحوزات.', remains: 'العتبة العلوية، وادي السلام، والمدارس والمكتبات التاريخية.' },
  'كربلاء': { date: 'ارتبط اسمها بواقعة سنة 680 م؛ وتوسع عمرانها لاحقاً', significance: 'اكتسبت كربلاء مكانتها الدينية والتاريخية من واقعة الطف، ثم تطورت إلى مدينة زيارة وعلم وأسواق وخدمات عمرانية حول المرقدين.', remains: 'العتبتان الحسينية والعباسية، النسيج التاريخي والأسواق والمقامات.' },
  'واسط': { date: 'أنشأها الحجاج بن يوسف نحو 702 م', significance: 'أُنشئت واسط مدينةً إدارية وعسكرية على دجلة لتكون مركزاً بين الكوفة والبصرة، واحتفظ موقعها الأثري بشواهد التخطيط الحضري الإسلامي المبكر.', remains: 'تلول واسط، بقايا الجامع والمدينة والأسوار والمنشآت الأثرية.', sources: [{ title: 'اليونسكو — القائمة الإرشادية للعراق', url: 'https://whc.unesco.org/en/statesparties/IQ/' }] },
  'كركوك': { date: 'ترتبط المنطقة بمدينة أراپخا القديمة في الألف الثاني ق.م', significance: 'تراكمت في منطقة كركوك طبقات تاريخية من الممالك القديمة إلى العهد العثماني، وتُعد القلعة قلباً عمرانياً شاهداً على هذا التعدد.', remains: 'قلعة كركوك، بقايا المدينة القديمة، ومواقع أثرية في محيطها.' },
  'العمارة': { date: 'تبلورت كمدينة حديثة في أواخر القرن التاسع عشر', significance: 'نشأت العمارة بوصفها مركزاً إدارياً وتجارياً في جنوب العراق، وارتبطت ببيئة الأهوار والأنهار والحياة الزراعية والنقل النهري.', remains: 'النسيج الحضري القديم، الأسواق، ومشهد الأهوار الثقافي والطبيعي.' },
  }

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [selectedEra, setSelectedEra] = useState<Era | null>(null)
  const [selectedSite, setSelectedSite] = useState<{ name: string; region: string; eraId: string; note: string; x: number; y: number; image?: { url: string; caption: string; credit: string; license: string; source: string } } | null>(null)
  const [developerOpen, setDeveloperOpen] = useState(false)

  useEffect(() => {
    let frame = 0
    const update = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        const value = max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0
        const bar = document.querySelector<HTMLElement>('.progress-track span')
        if (bar) bar.style.width = value + '%'
        const label = document.querySelector<HTMLElement>('.progress-value')
        if (label) label.textContent = String(Math.round(value))
        frame = 0
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update, { passive: true })
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const anchors = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    anchors.forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const filteredEras = useMemo(() => {
    const normalize = (value: string) => value
      .toLocaleLowerCase('ar')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .trim()
    const needle = normalize(query)
    if (!needle) return eras
    return eras.filter(era => {
      const detail = eraDetails[era.id]
      const searchable = [
        era.title, era.period, era.subtitle, era.description, era.category,
        era.image.caption, detail?.lead ?? '', detail?.legacy ?? '',
        ...(detail?.highlights ?? []), ...(detail?.places ?? []),
      ].join(' ')
      return normalize(searchable).includes(needle)
    })
  }, [query])

  const filteredCityNames = useMemo(() => {
    const normalize = (value: string) => value
      .toLocaleLowerCase('ar')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .trim()
    const needle = normalize(query)
    if (!needle) return []
    return Object.keys(siteFacts).filter(name => normalize(name).includes(needle)).slice(0, 12)
  }, [query])

  useEffect(() => {
    if (!menuOpen) return
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  useEffect(() => {
    if (!selectedEra && !selectedSite) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setSelectedEra(null); setSelectedSite(null) }
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [selectedEra, selectedSite])

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const atlasSites = [
    { name: 'جرمو', region: 'شمال العراق', eraId: 'prehistory', note: 'قرية زراعية من عصور ما قبل التاريخ', x: 56, y: 29, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Jarmo_%28Qal%27at_Jarmo%29%2C_late_8th_century_BCE_-_late_6th_century_BCE._Sulaymaniyah%2C_Iraq%2C_March_2021._Aftermaths_of_1948-1955_excavations_conducted_by_the_Oriental_Institute_of_Chicago.jpg?width=1400', caption: 'بقايا الحفريات الأثرية في قرية جرمو، السليمانية', credit: 'Osama Shukir Muhammed Amin', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Jarmo_(Qal%27at_Jarmo),_late_8th_century_BCE_-_late_6th_century_BCE._Sulaymaniyah,_Iraq,_March_2021._Aftermaths_of_1948-1955_excavations_conducted_by_the_Oriental_Institute_of_Chicago.jpg' } },
    { name: 'نينوى', region: 'نينوى', eraId: 'assyria', note: 'عاصمة آشورية وقصور ومكتبات ملكية', x: 45, y: 27, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nineveh_-_Mashki_Gate.jpg?width=1200', caption: 'بوابة مشكي من بقايا سور نينوى الأثري، الموصل', credit: 'Omar Siddeeq Yousif', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Nineveh_-_Mashki_Gate.jpg' } }, 
    { name: 'نمرود', region: 'نينوى', eraId: 'assyria', note: 'كالح؛ عاصمة آشورية بارزة وقصور ملكية', x: 48, y: 35, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Nimrud_081119-F-5855M-147.jpg?width=1400', caption: 'بقايا جدار المرمر الأصلي في قصر الشمال الغربي بمدينة كالح (نمرود)', credit: 'Staff Sgt. JoAnn Makinano · 1st Combat Camera Sq.', license: 'Public domain (U.S. federal government work)', source: 'https://commons.wikimedia.org/wiki/File:Nimrud_081119-F-5855M-147.jpg' } },
    { name: 'الحضر', region: 'نينوى', eraId: 'classical', note: 'مدينة محصنة بارزة من العصور الكلاسيكية', x: 39, y: 39, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hatra_Arch.jpg?width=1200', caption: 'قوس مدخل أثري في مدينة الحضر', credit: 'Arya Aras', license: 'CC0 1.0', source: 'https://commons.wikimedia.org/wiki/File:Hatra_Arch.jpg' } }, 
    { name: 'آشور', region: 'صلاح الدين', eraId: 'assyria', note: 'مدينة آشور القديمة ومركزها الديني والسياسي', x: 52, y: 43, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/A%C5%A1%C5%A1ur_Ziggurat.jpg?width=1200', caption: 'زقورة مدينة آشور الأثرية', credit: 'Marjon Verburg', license: 'CC0 1.0', source: 'https://commons.wikimedia.org/wiki/File:A%C5%A1%C5%A1ur_Ziggurat.jpg' } },
    { name: 'سامراء', region: 'صلاح الدين', eraId: 'abbasid', note: 'مدينة عباسية ومشهد معماري فريد', x: 51, y: 50, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Samrraa_01.jpg?width=1200', caption: 'المئذنة الملوية للجامع الكبير في سامراء', credit: 'Fakhri Mahmood', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Samrraa_01.jpg' } },
    { name: 'عقرقوف', region: 'بغداد', eraId: 'babylon', note: 'دور كوريكلزو؛ زقورة من العصر الكاشي', x: 49, y: 59, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Panoramic_view_showing_the_temple_complex_%28right%29_and_the_ziggurat_at_%28left%29_Dur-Kurigalzu%2C_western_Baghdad%2C_Iraq.jpg?width=1600', caption: 'مشهد بانورامي لزقورة ومجمع معابد دور كوريكالزو في عقرقوف', credit: 'Osama Shukir Muhammed Amin', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Panoramic_view_showing_the_temple_complex_(right)_and_the_ziggurat_at_(left)_Dur-Kurigalzu,_western_Baghdad,_Iraq.jpg' } }, 
    { name: 'قطسيفون', region: 'بغداد', eraId: 'classical', note: 'المدائن؛ مركز ملكي بارز على دجلة', x: 55, y: 63, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/The_Arch_of_Ctesiphon_at_Taq_Kisra.jpg?width=1200', caption: 'طاق كسرى، القوس الأثري في قطسيفون بالمدائن', credit: 'David Stanley', license: 'CC BY 2.0', source: 'https://commons.wikimedia.org/wiki/File:The_Arch_of_Ctesiphon_at_Taq_Kisra.jpg' } },
    { name: 'كيش', region: 'بابل', eraId: 'sumer', note: 'مدينة سومرية مبكرة قرب بابل', x: 54, y: 67, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ruins_of_the_ziggurat_of_the_Sumerian_city_of_Kish%2C_Babylonia%2C_Iraq.jpg?width=1400', caption: 'بقايا معبد عشتار قرب زقورة مدينة كيش السومرية', credit: 'Osama Shukir Muhammed Amin', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Ruins_of_the_ziggurat_of_the_Sumerian_city_of_Kish,_Babylonia,_Iraq.jpg' } },
    { name: 'بابل', region: 'بابل', eraId: 'babylon', note: 'مدينة ملكية كبرى وآثارها العمرانية', x: 51, y: 72, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Foundations_al_Ishtar_Gate_%2830281149920%29.jpg?width=1200', caption: 'أسس بوابة عشتار الأصلية في موقع بابل الأثري مع صفوف الثيران والتنانين', credit: 'David Stanley', license: 'CC BY 2.0', source: 'https://commons.wikimedia.org/wiki/File:Foundations_al_Ishtar_Gate_(30281149920).jpg' } },
    { name: 'نيبور', region: 'القادسية', eraId: 'sumer', note: 'مركز ديني وثقافي مهم في بلاد سومر', x: 59, y: 75, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Panoramic_View_of_the_Ziggurat_at_Nippur_-_Upper_Terraces_and_Summit_Structure_01.jpg?width=1400', caption: 'بقايا زقورة نيبور ومأوى التنقيب الأثري أعلى التل', credit: 'Noémi Alzayadi', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Panoramic_View_of_the_Ziggurat_at_Nippur_-_Upper_Terraces_and_Summit_Structure_01.jpg' } },
    { name: 'لكش / گرسو', region: 'ذي قار', eraId: 'sumer', note: 'مدينة سومرية تكشف أرشيفاتها عن الإدارة والحياة اليومية', x: 69, y: 79, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kingdom_of_Lagash_%2830658120300%29.jpg?width=1400', caption: 'تلّ تلو (گرسو)، أحد مواقع دولة لكش السومرية قرب الناصرية', credit: 'David Stanley', license: 'CC BY 2.0', source: 'https://commons.wikimedia.org/wiki/File:Kingdom_of_Lagash_(30658120300).jpg' } },
    { name: 'أوروك', region: 'ذي قار', eraId: 'sumer', note: 'مدينة محورية في نشأة الكتابة والحياة الحضرية', x: 64, y: 84, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Uruk_Old_gates.jpg?width=1400', caption: 'بوابات أثرية داخل أحد المعابد في مدينة أوروك القديمة (الوركاء)', credit: 'Ameeryahya84', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Uruk_Old_gates.jpg' } },
    { name: 'أور', region: 'ذي قار', eraId: 'ur3', note: 'مدينة أور وزقورتها الشهيرة', x: 62, y: 89, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Ziggurat_of_Ur_Site_in_Nasiriyah_16.jpg?width=1600', caption: 'زقورة أور في موقعها الأثري بمحافظة ذي قار', credit: 'Alli Khalil', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Ziggurat_of_Ur_Site_in_Nasiriyah_16.jpg' } },
    { name: 'أريدو', region: 'ذي قار', eraId: 'ubaid', note: 'من أقدم مراكز الاستقرار والعمارة المعبدية', x: 70, y: 92, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/World%27s_First_City_%2830281054433%29.jpg?width=1200', caption: 'مشهد الزقورة والتل الأثري في أريدو جنوب غرب الناصرية', credit: 'David Stanley', license: 'CC BY 2.0', source: 'https://commons.wikimedia.org/wiki/File:World%27s_First_City_(30281054433).jpg' } },
    { name: 'أربيل', region: 'أربيل', eraId: 'assyria', note: 'أربلا الآشورية وقلعتها ذات طبقات الاستيطان المتعاقبة', x: 57, y: 23, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Archaeological_Erbil_Citadel_wall_archaeological.jpg?width=1200', caption: 'السور الأثري لقلعة أربيل', credit: 'JEHAN SHERKO', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Archaeological_Erbil_Citadel_wall_archaeological.jpg' } }, 
    { name: 'الموصل', region: 'نينوى', eraId: 'abbasid', note: 'مدينة التجارة والتنوع الثقافي ومدرسة الموصل المعمارية', x: 39, y: 31, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Hadba_Minaret_al-Nuri_Mosque_Mosul.jpg?width=1200', caption: 'منارة الحدباء لجامع النوري بعد اكتمال إعادة إعمارها سنة 2025', credit: 'الدبوني', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Hadba_Minaret_al-Nuri_Mosque_Mosul.jpg' } },
    { name: 'بغداد', region: 'بغداد', eraId: 'abbasid', note: 'العاصمة العباسية وحاضرة العلم والترجمة', x: 51, y: 61, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/%D8%A7%D9%84%D9%85%D8%AF%D8%B1%D8%B3%D8%A9_%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%86%D8%B5%D8%B1%D9%8A%D8%A9_%D9%81%D9%8A_%D8%A8%D8%BA%D8%AF%D8%A7%D8%AF.jpg?width=1400', caption: 'المدرسة المستنصرية في بغداد، تأسست في العصر العباسي سنة 1233م', credit: 'Mustafa Waad Saeed', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:%D8%A7%D9%84%D9%85%D8%AF%D8%B1%D8%B3%D8%A9_%D8%A7%D9%84%D9%85%D8%B3%D8%AA%D9%86%D8%B5%D8%B1%D9%8A%D8%A9_%D9%81%D9%8A_%D8%A8%D8%BA%D8%AF%D8%A7%D8%AF.jpg' } },
    { name: 'البصرة', region: 'البصرة', eraId: 'early-islam', note: 'حاضرة الخليج والتجارة واللغة والعلوم', x: 73, y: 94, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Basra_Shanashels_%2830375715864%29.jpg?width=1200', caption: 'بيوت الشناشيل التراثية على قناة في البصرة القديمة', credit: 'David Stanley', license: 'CC BY 2.0', source: 'https://commons.wikimedia.org/wiki/File:Basra_Shanashels_(30375715864).jpg' } },
    { name: 'الكوفة', region: 'النجف', eraId: 'early-islam', note: 'مدينة الأمصار ومركز الفقه واللغة', x: 54, y: 76, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Grand_mosque_of_Kufa.jpg?width=1200', caption: 'المسجد الكبير في الكوفة، من أبرز معالم المدينة التاريخية', credit: 'Narjes Ahmed', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Grand_mosque_of_Kufa.jpg' } },
    { name: 'النجف', region: 'النجف', eraId: 'early-islam', note: 'مدينة العلم ووادي السلام', x: 49, y: 79, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Shrine_of_Imam_Ali_Najaf_August_2023.jpg?width=1400', caption: 'القبة والمآذن التاريخية لمرقد الإمام علي في النجف', credit: 'Goudarz.memar', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Shrine_of_Imam_Ali_Najaf_August_2023.jpg' } },
    { name: 'كربلاء', region: 'كربلاء', eraId: 'early-islam', note: 'مدينة الطف والعتبتين المقدستين', x: 46, y: 70, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Imam_Husayn_Shrine_%28karbala%29.jpg?width=1400', caption: 'مرقد الإمام الحسين في كربلاء، صورة فوتوغرافية للموقع', credit: 'Ali Majid Abbood', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Imam_Husayn_Shrine_(karbala).jpg' } },
    { name: 'واسط', region: 'واسط', eraId: 'early-islam', note: 'مدينة إدارية مبكرة على ضفاف دجلة', x: 62, y: 70, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/%D8%A3%D8%AB%D8%A7%D8%B1_%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D9%88%D8%A7%D8%B3%D8%B7.jpg?width=1000', caption: 'آثار مدينة واسط التاريخية في العراق', credit: 'AHMED JWAD', license: 'CC0 1.0', source: 'https://commons.wikimedia.org/wiki/File:%D8%A3%D8%AB%D8%A7%D8%B1_%D9%85%D8%AF%D9%8A%D9%86%D8%A9_%D9%88%D8%A7%D8%B3%D8%B7.jpg' } },
    { name: 'كركوك', region: 'كركوك', eraId: 'assyria', note: 'قلعة تاريخية فوق طبقات المدينة القديمة', x: 60, y: 37, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Kirkuk_Citadel%2C_Kirkuk%2C_Iraq.jpg?width=1400', caption: 'قلعة كركوك التاريخية في قلب المدينة', credit: 'Enasiqph', license: 'CC BY-SA 4.0', source: 'https://commons.wikimedia.org/wiki/File:Kirkuk_Citadel,_Kirkuk,_Iraq.jpg' } },
    { name: 'العمارة', region: 'ميسان', eraId: 'contemporary', note: 'مدينة جنوبية ارتبطت بالأنهار والأهوار', x: 70, y: 83, image: { url: 'https://commons.wikimedia.org/wiki/Special:FilePath/Al_Amara_City_in_Iraq.jpg', caption: 'مشهد أرشيفي لمدينة العمارة سنة 1970', credit: 'المصدر الأرشيفي: Dorar Al Iraq', license: 'Public domain under Iraqi copyright term (Commons record)', source: 'https://commons.wikimedia.org/wiki/File:Al_Amara_City_in_Iraq.jpg' } },
  ]

  return (
    <>
      <div className="progress-track" aria-label="تقدم التصفح"><span style={{ width: 0 }} /></div>
      {menuOpen && <button className="menu-backdrop" aria-label="إغلاق القائمة" onClick={() => setMenuOpen(false)} />}
      <header className="topbar">
        <a className="brand" href="#home" aria-label="ذاكرة الحضارة">
          <span className="brand-emblem"><img src="/iraq-memory/iraq-provinces.svg" alt="" /><svg viewBox="0 0 600 680" aria-hidden="true"><path className="river-euphrates" d="M 153.6 274.1 C 166.4 276.7 209.4 280.6 225.6 287.5 C 241.8 294.4 242.3 308.7 251.0 315.4 C 259.6 322.1 268.6 325.0 277.5 327.7 C 286.4 330.4 295.3 325.1 304.5 331.6 C 313.7 338.2 326.9 354.7 332.7 367.0 C 338.5 379.3 333.3 398.6 339.4 405.3 C 345.5 412.1 361.0 400.9 369.3 407.5 C 377.6 414.1 376.5 436.1 389.0 444.9 C 401.5 453.6 424.0 457.0 444.2 460.0 C 464.4 463.0 499.1 462.3 510.1 462.8"/><path className="river-tigris" d="M 224.3 121.5 C 228.7 126.0 243.4 141.4 250.7 148.6 C 258.0 155.8 264.0 154.3 267.9 164.8 C 271.8 175.3 270.8 198.6 274.2 211.7 C 277.6 224.8 284.3 235.1 288.4 243.4 C 292.5 251.7 295.2 254.8 298.8 261.5 C 302.4 268.3 303.7 272.8 310.0 283.9 C 316.3 295.0 318.2 312.6 336.4 328.3 C 354.6 344.1 393.0 363.8 419.3 378.4 C 445.6 393.0 479.2 401.8 494.3 415.9 C 509.4 430.0 507.5 455.0 510.1 462.8"/><path className="river-shatt" d="M 510.1 462.8 C 512.6 464.6 521.3 469.3 525.3 473.9 C 529.3 478.5 530.0 485.1 533.8 490.7 C 537.5 496.3 541.2 501.8 547.8 507.4 C 554.4 513.0 569.0 521.4 573.2 524.2"/></svg></span><span><b>IRAQ</b><small>ذاكرة الحضارة</small></span>
        </a>
        <nav id="site-navigation" aria-label="القائمة الرئيسية" className={menuOpen ? 'nav open' : 'nav'}>
          <button onClick={() => goTo('journey')}>الرحلة</button>
          <button onClick={() => goTo('timeline')}>التاريخ</button>
          <button onClick={() => goTo('museum')}>المتحف 3D</button>
          <button onClick={() => goTo('archive')}>الأرشيف</button>
          <button onClick={() => goTo('about')}>عن المشروع</button>
        </nav>
        <div className="top-actions">
          <button className="icon-button" aria-label="البحث" onClick={() => setSearchOpen(!searchOpen)}><Search size={18}/></button>
          
          <button className="icon-button mobile-menu" type="button" aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={menuOpen} aria-controls="site-navigation" onClick={() => setMenuOpen(value => !value)}>{menuOpen ? <X size={22}/> : <Menu size={22}/>}</button>
        </div>
      </header>

      {searchOpen && <div className="search-panel">
        <div className="search-inner"><Search size={20}/><input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="ابحث عن حضارة أو مدينة أو حقبة..." /><button onClick={() => { setSearchOpen(false); setQuery('') }}><X/></button></div>
        {query.trim() && <div className="search-results" aria-live="polite"><p className="search-count">{filteredEras.length || filteredCityNames.length ? `عُثر على ${filteredEras.length + filteredCityNames.length} نتيجة بين العصور والمدن` : 'لا توجد نتائج مطابقة. جرّب اسم مدينة أو حقبة أو أثر.'}</p>{filteredEras.map(era => <button key={era.id} onClick={() => { setSelectedEra(era); setSearchOpen(false); goTo('timeline') }}><span>{era.period}</span><b>{era.title}</b><small>{era.category}</small><ArrowLeft size={15}/></button>)}{filteredCityNames.map(name => <button key={name} onClick={() => { const site = atlasSites.find(item => item.name === name); if (site) setSelectedSite(site); setSearchOpen(false) }}><span>ملف مدينة أو موقع تاريخي</span><b>{name}</b><small>أطلس المدن العراقية</small><ArrowLeft size={15}/></button>)}</div>}
      </div>}

      <main id="home">
        <section className="hero">
          <div className="hero-grid" />
          
          <div className="river-art" aria-hidden="true"><svg viewBox="0 0 1000 540" preserveAspectRatio="xMidYMid slice"><path d="M-30 390 C150 280 190 470 350 350 S560 210 650 320 S820 470 1030 240" /><path d="M-40 450 C120 350 220 510 380 400 S580 270 700 370 S850 500 1040 320" /><path d="M-20 330 C130 240 250 390 390 290 S600 170 720 270 S900 370 1030 190" /></svg></div>
          <div className="hero-content">
            <div className="eyebrow"><span/> أطلس الذاكرة العراقية <span className="eyebrow-line"/></div>
            <p className="hero-kicker">من ضفاف النهرين بدأت الحكاية</p>
            <h1>هنا كُتبت<br/><em>ذاكرة الحضارة</em></h1>
            <p className="hero-description">من أقدم آثار الإنسان إلى العراق اليوم.</p>
            <div className="hero-actions"><button className="primary-button" onClick={() => goTo('journey')}>ابدأ الرحلة <ArrowLeft size={17}/></button><button className="text-button" onClick={() => goTo('museum')}>شاهد الآثار ثلاثية الأبعاد <ArrowLeft size={16}/></button><button className="text-button" onClick={() => goTo('timeline')}>استكشف الخط الزمني <ArrowDown size={16}/></button></div>
          </div>
          
          <div className="hero-side-note">IRAQ · A CIVILIZATION ARCHIVE</div>
          <div className="scroll-cue"><span>مرّر لاكتشاف الحكاية</span><div><ArrowDown size={15}/></div></div>
        </section>

        <section className="intro section-wrap" id="journey">
          <div className="section-index" data-reveal><span>01 / البداية</span><i/></div>
          <div className="intro-copy" data-reveal><p className="overline">أرض بين نهرين</p><h2>ليست حكاية زمنٍ واحد،<br/><em>بل ذاكرة آلاف السنين.</em></h2></div>
          <div className="intro-atlas" data-reveal>
            <div className="intro-atlas-map"><img src="/iraq-memory/iraq-provinces.svg" alt="خريطة محافظات العراق" loading="lazy"/><span className="atlas-river atlas-tigris">دجلة</span><span className="atlas-river atlas-euphrates">الفرات</span><span className="atlas-river atlas-shatt">شط العرب</span>{atlasSites.map(site => <button key={site.name} type="button" className="atlas-map-pin" style={{ left: site.x + '%', top: site.y + '%' }} aria-label={'افتح ' + site.name + ' — ' + site.region} title={site.name} onClick={() => { const era = eras.find(item => item.id === site.eraId); if (era) setSelectedSite(site) }}><span/><b>{site.name}</b></button>)}</div>
            <div className="intro-atlas-copy"><span className="atlas-kicker">من الجغرافيا إلى الذاكرة</span><h3>النهران ليسا خلفية للحكاية؛<br/><em>إنهما جزء من بدايتها.</em></h3><p>تتبّع أثر الماء والمدن والطرق في تاريخ أرض الرافدين، ثم انتقل بين العصور والقطع الأثرية الموثقة.</p><div className="atlas-stats"><div><b>30</b><span>حقبة تاريخية</span></div><div><b>25</b><span>مدينة وموقع</span></div><div><b>10</b><span>نماذج أثرية 3D</span></div></div></div>
          </div>
          <div className="atlas-sites" data-reveal>
            <div className="atlas-sites-heading"><span>محطات من خريطة الذاكرة</span><p>اختر موقعاً أثرياً لفتح الحقبة التي ينتمي إليها.</p></div>
            <div className="atlas-sites-grid">{atlasSites.map(site => <button type="button" className="atlas-site" key={site.name} onClick={() => { const era = eras.find(item => item.id === site.eraId); if (era) setSelectedSite(site) }}><span className="atlas-site-region">{site.region}</span><b>{site.name}</b><small>{site.note}</small><i>استكشف الحقبة ←</i></button>)}</div>
          </div>
        </section>

        <section className="museum-section section-wrap" id="museum">
          <div className="section-heading museum-heading" data-reveal>
            <div><p className="overline">02 / المتحف ثلاثي الأبعاد</p><h2>قاعات <em>حضارات الرافدين</em></h2><p className="museum-intro">تجوّل بين قاعات سومر وبابل وآشور، وافحص القطع الأثرية الرقمية بالتدوير والتكبير.</p></div>
            <span className="museum-stamp">3D<br/>ARCHIVE</span>
          </div>
          <nav className="museum-hall-nav" aria-label="قاعات المتحف">
            <a href="#hall-sumer">قاعة سومر</a><a href="#hall-babylon">قاعة بابل</a><a href="#hall-assyria">قاعة آشور</a><a href="#hall-legacy">قاعة الإرث</a>
          </nav>
          <section className="museum-hall" id="hall-sumer">
            <div className="museum-hall-heading"><span>01</span><div><h3>قاعة سومر</h3><p>المدن الأولى والكتابة والفن في جنوب بلاد الرافدين</p></div></div>
            <div className="museum-grid">
              <article className="museum-object" data-reveal><div className="museum-viewer"><iframe title="زقورة أور ثلاثية الأبعاد" src="https://sketchfab.com/models/01a917691d344f3d801f67151de6b2f0/embed?autostart=0&ui_theme=dark&ui_infos=0" allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen loading="lazy"/></div><div className="museum-object-copy"><span>أور · الألف الثالث ق.م</span><h3>زقورة أور</h3><p>نموذج فوتوغرامتري للزقورة مبني على صور جوية من مشروع تنقيب لكش سنة 2021.</p><small>Paul Zimmerman · CC BY-NC</small><a href="https://sketchfab.com/3d-models/ziggurat-of-ur-01a917691d344f3d801f67151de6b2f0" target="_blank" rel="noreferrer">المصدر والترخيص ↗</a></div></article>
              
              <article className="museum-object" data-reveal><div className="museum-viewer"><iframe title="لوح مسماري من أور ثلاثي الأبعاد" src="https://sketchfab.com/models/33dfe10646f744ffa57063d8b7c559c6/embed?autostart=0&ui_theme=dark&ui_infos=0" allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen loading="lazy"/></div><div className="museum-object-copy"><span>أور الثالثة · نحو 2350 ق.م</span><h3>لوح عقد مسماري</h3><p>وثيقة طينية لعقد تجاري من مدينة أوما، من مجموعة متحف ويليامز للفنون.</p><small>Beth Fischer · CC BY</small><a href="https://sketchfab.com/3d-models/tablet-with-cuneiform-33dfe10646f744ffa57063d8b7c559c6" target="_blank" rel="noreferrer">المصدر والترخيص ↗</a></div></article>
            </div>
          </section>
          <section className="museum-hall" id="hall-babylon">
            <div className="museum-hall-heading"><span>02</span><div><h3>قاعة بابل</h3><p>العمارة الملكية والنقوش والرموز البابلية</p></div></div>
            <div className="museum-grid">
              <article className="museum-object" data-reveal><div className="museum-viewer"><iframe title="لوح ملحمة جلجامش ثلاثي الأبعاد" src="https://sketchfab.com/models/a271f2fa4a794ee58f1cf5afcd756fec/embed?autostart=0&ui_theme=dark&ui_infos=0" allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen loading="lazy"/></div><div className="museum-object-copy"><span>بابل القديمة · الألف الثاني ق.م</span><h3>لوح ملحمة جلجامش</h3><p>لوح طيني من النص البابلي القديم لملحمة جلجامش، من مجموعة ييل البابلية.</p><small>Yale IPCH · CC BY-NC</small><a href="https://sketchfab.com/3d-models/epic-of-gilgamesh-tablet-a271f2fa4a794ee58f1cf5afcd756fec" target="_blank" rel="noreferrer">المصدر والترخيص ↗</a></div></article>
              <article className="museum-object" data-reveal><div className="museum-viewer"><iframe title="بوابة عشتار ثلاثية الأبعاد" src="https://sketchfab.com/models/cedaba88f4974431a27f3b30ad34f655/embed?autostart=0&ui_theme=dark&ui_infos=0" allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen loading="lazy"/></div><div className="museum-object-copy"><span>بابل · القرن السادس ق.م</span><h3>بوابة عشتار</h3><p>إعادة تمثيل ثلاثية الأبعاد مستلهمة من البوابة المعروضة في متحف بيرغامون، وليست مسحاً للموقع الأصلي.</p><small>n-malmberg · CC BY</small><a href="https://sketchfab.com/3d-models/ishtar-gate-babylon-cedaba88f4974431a27f3b30ad34f655" target="_blank" rel="noreferrer">المصدر والترخيص ↗</a></div></article>
              <article className="museum-object" data-reveal><div className="museum-viewer"><iframe title="أسد طريق الموكب البابلي ثلاثي الأبعاد" src="https://sketchfab.com/models/444d1ddc8ed940558310078e65f78f39/embed?autostart=0&ui_theme=dark&ui_infos=0" allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen loading="lazy"/></div><div className="museum-object-copy"><span>بابل · 605–562 ق.م</span><h3>أسد طريق الموكب</h3><p>لوحة خزفية مزججة لأسد يسير من طريق الموكب المؤدي إلى بوابة عشتار.</p><small>Hugoestelles · راجع صفحة النموذج للترخيص</small><a href="https://sketchfab.com/3d-models/babylonian-lion-relief-ishtar-gate-444d1ddc8ed940558310078e65f78f39" target="_blank" rel="noreferrer">المصدر والتفاصيل ↗</a></div></article>
              <article className="museum-object" data-reveal><div className="museum-viewer"><iframe title="أسطوانة كورش ثلاثية الأبعاد" src="https://sketchfab.com/models/f8d0a48f63f44bb49323b623853f6592/embed?autostart=0&ui_theme=dark&ui_infos=0" allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen loading="lazy"/></div><div className="museum-object-copy"><span>بابل · بعد 539 ق.م</span><h3>أسطوانة كورش</h3><p>نص مسماري عُثر عليه في بابل، يروي استيلاء كورش على المدينة؛ محفوظ في المتحف البريطاني.</p><small>artfletchpro · CC BY</small><a href="https://sketchfab.com/3d-models/the-cyrus-cylinder-f8d0a48f63f44bb49323b623853f6592" target="_blank" rel="noreferrer">المصدر والترخيص ↗</a></div></article>
            </div>
          </section>
          <section className="museum-hall" id="hall-assyria">
            <div className="museum-hall-heading"><span>03</span><div><h3>قاعة آشور</h3><p>القصور الملكية والحماة المجنّحون والنحت البارز</p></div></div>
            <div className="museum-grid">
              <article className="museum-object" data-reveal><div className="museum-viewer"><iframe title="لاماسو آشوري ثلاثي الأبعاد" src="https://sketchfab.com/models/d3672ddd0d904e8eac1ed7468a37e212/embed?autostart=0&ui_theme=dark&ui_infos=0" allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen loading="lazy"/></div><div className="museum-object-copy"><span>آشور · نمرود</span><h3>اللاماسو الآشوري</h3><p>مسح رقمي لتمثال الحارس المجنّح من مجموعة المتحف البريطاني.</p><small>THE ATTIC · CC BY 4.0</small><a href="https://sketchfab.com/3d-models/lamassu-british-museum-optimised-cc-by-40-d3672ddd0d904e8eac1ed7468a37e212" target="_blank" rel="noreferrer">المصدر والترخيص ↗</a></div></article>
              <article className="museum-object" data-reveal><div className="museum-viewer"><iframe title="روح حامية آشورية ثلاثية الأبعاد" src="https://sketchfab.com/models/e059aaa709694929abcd87c2411c1a06/embed?autostart=0&ui_theme=dark&ui_infos=0" allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen loading="lazy"/></div><div className="museum-object-copy"><span>نمرود · 883–859 ق.م</span><h3>روح حامية ملوّحة</h3><p>نقش جبسي آشوري من القصر الشمالي الغربي لآشور ناصربال الثاني.</p><small>Cleveland Museum of Art · CC0</small><a href="https://sketchfab.com/3d-models/1943246-saluting-protective-spirit-883-859-bc-e059aaa709694929abcd87c2411c1a06" target="_blank" rel="noreferrer">المصدر والترخيص ↗</a></div></article>
              <article className="museum-object" data-reveal><div className="museum-viewer"><iframe title="نقش آشوري من نمرود ثلاثي الأبعاد" src="https://sketchfab.com/models/c99792f4d1e84160b3c26366a04f9d6e/embed?autostart=0&ui_theme=dark&ui_infos=0" allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen loading="lazy"/></div><div className="museum-object-copy"><span>كالح · 883–859 ق.م</span><h3>الحكيم المجنّح</h3><p>نقش من قصر آشور ناصربال الثاني يصوّر حكيماً مجنّحاً يحمل أدوات طقسية.</p><small>Fitzwilliam Museum · CC BY</small><a href="https://sketchfab.com/3d-models/assyrian-relief-c99792f4d1e84160b3c26366a04f9d6e" target="_blank" rel="noreferrer">المصدر والترخيص ↗</a></div></article>
            </div>
          </section>
          <section className="museum-hall" id="hall-legacy">
            <div className="museum-hall-heading"><span>04</span><div><h3>قاعة الإرث والذاكرة</h3><p>قطع من ذاكرة العراق الممتدة عبر العصور</p></div></div>
            <div className="museum-grid">
              <article className="museum-object" data-reveal><div className="museum-viewer"><iframe title="لوحة عشتار ثلاثية الأبعاد" src="https://sketchfab.com/models/0c824787e7ac41b2a2f6b2c8ca0d8c19/embed?autostart=0&ui_theme=dark&ui_infos=0" allow="autoplay; fullscreen; xr-spatial-tracking" allowFullScreen loading="lazy"/></div><div className="museum-object-copy"><span>بلاد بابل · الألف الأول ق.م</span><h3>لوحة عشتار على الأسد</h3><p>لوحة خزفية تصوّر الإلهة عشتار واقفة على أسد، من مجموعة متحف هارفارد للشرق الأدنى القديم.</p><small>Harvard Museum of the Ancient Near East · CC BY</small><a href="https://sketchfab.com/3d-models/ishtar-plaque-0c824787e7ac41b2a2f6b2c8ca0d8c19" target="_blank" rel="noreferrer">المصدر والترخيص ↗</a></div></article>
            </div>
          </section>
          <p className="museum-note">اسحب داخل نافذة المجسّم للتدوير، واستخدم التكبير لاستكشاف التفاصيل. النماذج مستضافة لدى Sketchfab وتتطلب اتصال إنترنت. تختلف التراخيص؛ راجع صفحة كل نموذج قبل إعادة استخدامه.</p>
        </section>

        <section className="timeline-section section-wrap" id="timeline">
          <div className="section-heading" data-reveal><div><p className="overline">03 / التسلسل التاريخي</p><h2>رحلة عبر <em>العصور</em></h2></div></div>
          <div className="era-list">{eras.map((era, index) => <article className="era-card" key={era.id} data-era={era.id} data-font={era.fontTheme} data-color={era.colorTheme} data-reveal onClick={() => setSelectedEra(era)}><div className="era-card-image"><img src={era.image.url} alt={era.image.caption} loading="lazy" decoding="async" onError={e => { const image = e.currentTarget; image.onerror = null; image.removeAttribute("src"); image.alt = "الصورة الأصلية غير متاحة حالياً"; image.parentElement?.classList.add("image-has-fallback") }}/></div><div className="era-number"><span>{String(index + 1).padStart(2, '0')}</span><i/></div><div className="era-content"><span className="era-period">{era.period}</span><h3>{era.title}</h3><h4>{era.subtitle}</h4><p>{era.description}</p></div><span className="era-category">{era.category}</span><button className="era-arrow" aria-label={`عرض ${era.title}`} onClick={e => { e.stopPropagation(); setSelectedEra(era) }}><ArrowLeft size={18}/></button></article>)}</div>
          
        </section>

        <section className="features-section" id="archive">
          <div className="section-wrap"><div className="section-heading light" data-reveal><div><p className="overline">04 / أدوات الاستكشاف</p><h2>ذاكرة تُرى، <em>وتُقرأ</em></h2></div></div>
            <div className="feature-grid">{features.map((feature, i) => <article className="feature-card" key={feature.number} data-reveal><span>{feature.number}</span><div className="feature-symbol">{i === 0 ? <Compass/> : i === 1 ? <BookOpen/> : i === 2 ? <Camera/> : <Search/>}</div><h3>{feature.title}</h3><p>{feature.text}</p><b className="feature-line"/></article>)}</div>
          </div>
        </section>

        <section className="standards section-wrap" id="about">
          <div className="standards-visual" data-reveal><div className="map-emblem"><img src="/iraq-memory/iraq-provinces.svg" alt="خريطة العراق"/><svg viewBox="0 0 600 680" aria-hidden="true"><path className="river-euphrates" d="M 153.6 274.1 C 166.4 276.7 209.4 280.6 225.6 287.5 C 241.8 294.4 242.3 308.7 251.0 315.4 C 259.6 322.1 268.6 325.0 277.5 327.7 C 286.4 330.4 295.3 325.1 304.5 331.6 C 313.7 338.2 326.9 354.7 332.7 367.0 C 338.5 379.3 333.3 398.6 339.4 405.3 C 345.5 412.1 361.0 400.9 369.3 407.5 C 377.6 414.1 376.5 436.1 389.0 444.9 C 401.5 453.6 424.0 457.0 444.2 460.0 C 464.4 463.0 499.1 462.3 510.1 462.8"/><path className="river-tigris" d="M 224.3 121.5 C 228.7 126.0 243.4 141.4 250.7 148.6 C 258.0 155.8 264.0 154.3 267.9 164.8 C 271.8 175.3 270.8 198.6 274.2 211.7 C 277.6 224.8 284.3 235.1 288.4 243.4 C 292.5 251.7 295.2 254.8 298.8 261.5 C 302.4 268.3 303.7 272.8 310.0 283.9 C 316.3 295.0 318.2 312.6 336.4 328.3 C 354.6 344.1 393.0 363.8 419.3 378.4 C 445.6 393.0 479.2 401.8 494.3 415.9 C 509.4 430.0 507.5 455.0 510.1 462.8"/><path className="river-shatt" d="M 510.1 462.8 C 512.6 464.6 521.3 469.3 525.3 473.9 C 529.3 478.5 530.0 485.1 533.8 490.7 C 537.5 496.3 541.2 501.8 547.8 507.4 C 554.4 513.0 569.0 521.4 573.2 524.2"/></svg></div></div>
          <div className="standards-copy" data-reveal><p className="overline">05 / ميثاق التوثيق</p><h2>الحقيقة أولاً،<br/><em>والصورة بشاهدها.</em></h2><p>صور وآثار ومعلومات مختصرة، مع مصدر واضح لكل مادة.</p></div>
        </section>
      </main>

      <footer className="footer"><div className="footer-brand"><span className="brand-emblem footer-emblem"><img src="/iraq-memory/iraq-provinces.svg" alt="" /><svg viewBox="0 0 600 680" aria-hidden="true"><path className="river-euphrates" d="M62 272 C83 281 99 300 111 321 C126 347 145 359 164 373 C190 391 215 405 233 425 C251 445 257 469 270 491 C285 514 309 535 329 554 C342 567 350 578 357 590"/><path className="river-tigris" d="M365 145 C374 171 387 193 385 218 C383 244 399 265 397 290 C395 316 377 337 368 359 C359 381 355 404 362 427 C370 451 384 473 383 496 C382 519 369 542 357 563 C353 573 354 582 357 590"/><path className="river-shatt" d="M357 590 C374 600 390 611 405 627 C418 641 430 655 444 670"/></svg></span><div><b>IRAQ — ذاكرة الحضارة</b><small>مشروع توثيقي مفتوح يتوسع بالمصادر والمعرفة.</small></div></div><div className="footer-meta"><button className="developer-trigger" type="button" onClick={() => setDeveloperOpen(true)}><span className="developer-trigger-mark">ع</span><span>بطاقة المطوّر</span><span aria-hidden="true">↗</span></button><span>© 2026 · IRAQ MEMORY PROJECT</span></div></footer>
      {selectedSite && (() => { const siteEra = eras.find(item => item.id === selectedSite.eraId); const detail = siteEra ? eraDetails[siteEra.id] : undefined; return <div className="site-modal-backdrop" role="presentation" onClick={() => setSelectedSite(null)}><section className="site-modal" role="dialog" aria-modal="true" aria-labelledby="site-modal-title" onClick={e => e.stopPropagation()}><button className="site-modal-close" aria-label="إغلاق" onClick={() => setSelectedSite(null)}><X size={20}/></button><div className="site-modal-art"><span>ATLAS OF IRAQ · VISUAL EVIDENCE</span>{(selectedSite.image ?? siteEra?.image) ? (() => { const evidence = selectedSite.image ?? siteEra!.image; const isSitePhoto = Boolean(selectedSite.image); return <figure className="site-evidence"><img src={evidence.url} alt={evidence.caption} loading="lazy" onError={event => { event.currentTarget.hidden = true; const note = event.currentTarget.parentElement?.querySelector(".site-evidence-missing"); if (note) note.textContent = "الصورة غير متاحة حالياً من مصدرها الأصلي."; }}/><figcaption>{evidence.caption}<small>{isSitePhoto ? 'صورة فوتوغرافية للموقع الأثري نفسه.' : 'شاهد بصري مرتبط بالحقبة، وليس صورة مباشرة لهذا الموقع.'}</small><small>الصورة: {evidence.credit} · {evidence.license}</small><a href={evidence.source} target="_blank" rel="noreferrer">افتح المصدر الأصلي ↗</a><span className="site-evidence-missing" aria-live="polite"/></figcaption></figure>; })() : <div className="site-modal-orbit"><i/><i/><i/><b>𒀭</b></div>}<small>{selectedSite.region} · العراق</small></div><div className="site-modal-content"><span className="site-modal-kicker">ملف موقع أثري · {siteEra?.period ?? 'حقبة تاريخية'}</span><h2 id="site-modal-title">{selectedSite.name}</h2><p className="site-modal-note">{selectedSite.note}.</p><div className="site-modal-facts"><div><span>الموقع الجغرافي</span><b>{selectedSite.region}</b></div><div><span>التأريخ التقريبي</span><b>{siteFacts[selectedSite.name]?.date ?? siteEra?.period ?? "—"}</b></div><div><span>الحقبة العامة</span><b>{siteEra?.title ?? "—"}</b></div></div><h3>الأهمية التاريخية</h3><p>{siteFacts[selectedSite.name]?.significance ?? detail?.lead}</p><h3>الشواهد الأثرية</h3><p>{siteFacts[selectedSite.name]?.remains ?? "شواهد أثرية مرتبطة بتاريخ الموقع."}</p>{siteFacts[selectedSite.name]?.sources?.length ? <div className="site-modal-sources"><h3>مصادر موثوقة</h3>{siteFacts[selectedSite.name].sources?.map(source => <a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a>)}</div> : null}<div className="site-modal-facts"><div><span>الموقع الجغرافي</span><b>{selectedSite.region}</b></div><div><span>الحقبة المرتبطة</span><b>{siteEra?.title ?? '—'}</b></div><div><span>التصنيف</span><b>موقع أثري عراقي</b></div></div>{detail && <><h3>ضمن السياق التاريخي</h3><p>{detail.lead}</p><h3>محطات مرتبطة</h3><ul>{detail.highlights.slice(0,3).map(item => <li key={item}>{item}</li>)}</ul></>}<p className="site-modal-caveat">هذا الملف جزء من أطلس تعريفي؛ مواضع العلامات على الخريطة تقريبية وليست إحداثيات مساحية.</p><div className="site-modal-actions"><button onClick={() => { if (siteEra) setSelectedEra(siteEra); setSelectedSite(null) }}>افتح ملف الحقبة التاريخية <ArrowLeft size={16}/></button><button onClick={() => setSelectedSite(null)}>إغلاق</button></div></div></section></div> })()}
      {selectedEra && <div className="era-modal-backdrop" role="presentation" onClick={() => setSelectedEra(null)}>
        <section className="era-modal" role="dialog" aria-modal="true" aria-labelledby="era-modal-title" onClick={e => e.stopPropagation()} data-font={selectedEra.fontTheme} data-color={selectedEra.colorTheme}>
          <button className="era-modal-close" aria-label="إغلاق" onClick={() => setSelectedEra(null)}><X size={20}/></button>
          <span className="era-modal-kicker">{selectedEra.category} · {selectedEra.period}</span>
          <figure className="era-modal-figure"><img src={selectedEra.image.url} alt={selectedEra.image.caption} loading="lazy" decoding="async" onError={e => { const image = e.currentTarget; image.onerror = null; image.removeAttribute("src"); image.alt = "الصورة الأصلية غير متاحة حالياً"; image.parentElement?.classList.add("image-has-fallback") }}/><figcaption>{selectedEra.image.caption}<span>الصورة: {selectedEra.image.credit} · {selectedEra.image.license}</span><a href={selectedEra.image.source} target="_blank" rel="noreferrer">عرض المصدر وبيانات الترخيص ↗</a></figcaption></figure>
          <h2 id="era-modal-title">{selectedEra.title}</h2>
          <h3>{selectedEra.subtitle}</h3>
          <p className="era-modal-description">{eraDetails[selectedEra.id]?.lead ?? selectedEra.description}</p>
          {eraDetails[selectedEra.id]?.chapters?.length ? <section className="era-chapters" aria-label="تفاصيل تاريخية موسعة"><div className="era-chapters-heading"><span>من صفحات التاريخ</span><b>تفاصيل من داخل الحقبة</b></div><div className="era-chapters-grid">{eraDetails[selectedEra.id].chapters?.map((chapter, index) => <article className="era-chapter" key={chapter[0]}><span className="era-chapter-number">{String(index + 1).padStart(2, '0')}</span><div><h4>{chapter[0]}</h4><p>{chapter[1]}</p></div></article>)}</div></section> : null}
          <div className="era-detail-grid">
            <div><span className="era-detail-label">محطات بارزة</span><ul>{(eraDetails[selectedEra.id]?.highlights ?? []).map(item => <li key={item}>{item}</li>)}</ul></div>
            <div><span className="era-detail-label">مواقع مرتبطة</span><div className="era-place-list">{(eraDetails[selectedEra.id]?.places ?? []).map(item => <span key={item}>{item}</span>)}</div></div>
          </div>
          <div className="era-modal-note"><b>الإرث:</b> {eraDetails[selectedEra.id]?.legacy}</div>
          {eraDetails[selectedEra.id]?.sources?.length ? <div className="era-sources"><b>مراجع للاستزادة والتحقق</b><div>{eraDetails[selectedEra.id].sources?.map(source => <a key={source[1]} href={source[1]} target="_blank" rel="noreferrer">{source[0]} ↗</a>)}</div></div> : null}
          <div className="era-modal-navigation" aria-label="التنقل بين العصور">
            <button type="button" disabled={eras.findIndex(era => era.id === selectedEra.id) === 0} onClick={() => setSelectedEra(eras[eras.findIndex(era => era.id === selectedEra.id) - 1])}><ArrowLeft size={16}/><span>العصر السابق</span></button>
            <span>{String(eras.findIndex(era => era.id === selectedEra.id) + 1).padStart(2, '0')} / {String(eras.length).padStart(2, '0')}</span>
            <button type="button" disabled={eras.findIndex(era => era.id === selectedEra.id) === eras.length - 1} onClick={() => setSelectedEra(eras[eras.findIndex(era => era.id === selectedEra.id) + 1])}><span>العصر التالي</span><ArrowLeft size={16}/></button>
          </div>
          <button className="era-modal-action" onClick={() => setSelectedEra(null)}>العودة إلى العصور <ArrowLeft size={16}/></button>
        </section>
      </div>}
      {developerOpen && <div className="developer-backdrop" role="presentation" onClick={() => setDeveloperOpen(false)}><section className="developer-card" role="dialog" aria-modal="true" aria-labelledby="developer-name" onClick={e => e.stopPropagation()}><button className="developer-close" type="button" aria-label="إغلاق بطاقة المطوّر" onClick={() => setDeveloperOpen(false)}><X size={19}/></button><div className="developer-card-top"><span className="developer-orbit"><i/><i/><b>ع</b></span><span className="developer-eyebrow">THE MAKER BEHIND THE MEMORY</span><span className="developer-index">IRAQ · 2026</span></div><div className="developer-card-body"><span className="developer-kicker">بطاقة تعريف المطوّر</span><h2 id="developer-name">علي مصطفى</h2><p className="developer-origin">من بلاد ما بين النهرين</p><div className="developer-rule"><span/></div><div className="developer-detail"><span>الدراسة</span><b>طالب في المرحلة الإعدادية</b></div><div className="developer-detail"><span>الدور في المشروع</span><b>صاحب فكرة ومطوّر تجربة IRAQ — ذاكرة الحضارة</b></div><div className="developer-detail"><span>الاهتمامات</span><b>التقنية · التصميم · التاريخ العراقي · المعرفة</b></div><blockquote>«أؤمن أن تاريخ العراق ليس ماضياً نقرأه فقط، بل ذاكرة نبني بها المستقبل.»</blockquote><div className="developer-card-foot"><span>صُنعت هذه التجربة بحبٍّ للعراق ومعرفته</span><b>𒀭  بلاد الرافدين</b></div></div></section></div>}
      <div className="progress-label" aria-live="off"><b className="progress-value">0</b>% <span>من الرحلة</span></div>
    </>
  )
}

export default App
