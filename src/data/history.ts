export type Era = {
  id: string
  period: string
  title: string
  subtitle: string
  description: string
  category: string
  fontTheme: string
  colorTheme: string
}

export const eras: Era[] = [
  { id: 'prehistory', period: 'قبل نحو 10000 ق.م وما قبلها', title: 'ما قبل التاريخ', subtitle: 'من الإنسان الأول إلى القرى الزراعية', description: 'شواهد الاستيطان القديم، الكهوف، التحول إلى الزراعة، وتطور القرى والحرف في أرض الرافدين.', category: 'البدايات', fontTheme: 'early', colorTheme: 'stone' },
  { id: 'ubaid', period: 'نحو 6500–3800 ق.م', title: 'حسونة وسامراء وحلف والعبيد', subtitle: 'قرى تتسع ومجتمعات تتطور', description: 'تطور الاستقرار والزراعة والفخار والعمارة وشبكات التبادل، مع اختلاف الامتداد الزمني بين المواقع والمناطق.', category: 'ما قبل المدن', fontTheme: 'early', colorTheme: 'clay' },
  { id: 'sumer', period: 'الألف الرابع والثالث ق.م', title: 'سومر ونشأة المدن', subtitle: 'أوروك وأور وأريدو', description: 'نشأة المدن والمؤسسات والكتابة المسمارية، وتطور الإدارة والري والعمارة والأدب.', category: 'العصور القديمة', fontTheme: 'mesopotamia', colorTheme: 'lapis' },
  { id: 'akkad', period: 'نحو 2334–2154 ق.م', title: 'الإمبراطورية الأكدية', subtitle: 'سرجون الأكدي وتوحيد مدن واسعة', description: 'مرحلة مفصلية في تاريخ الحكم والإدارة والاتصال بين مدن بلاد الرافدين.', category: 'العصور القديمة', fontTheme: 'mesopotamia', colorTheme: 'copper' },
  { id: 'ur3', period: 'نحو 2112–2004 ق.م', title: 'أور الثالثة', subtitle: 'إدارة مركزية ومدن مزدهرة', description: 'ازدهار التوثيق الإداري والعمارة والمؤسسات في عهد سلالة أور الثالثة.', category: 'العصور القديمة', fontTheme: 'mesopotamia', colorTheme: 'bronze' },
  { id: 'babylon', period: 'الألف الثاني والأول ق.م', title: 'بابل', subtitle: 'حمورابي وبابل الحديثة', description: 'تاريخ طويل من الممالك والتحولات، ومن أبرز شواهده شريعة حمورابي وآثار بابل ونبوخذ نصر الثاني.', category: 'العصور القديمة', fontTheme: 'babylonian', colorTheme: 'royal' },
  { id: 'assyria', period: 'الألف الثاني والأول ق.م', title: 'آشور', subtitle: 'آشور ونينوى ونمرود', description: 'ممالك آشورية متعاقبة تركت قصوراً ونقوشاً ومكتبات وشواهد واسعة على الإدارة والفنون.', category: 'العصور القديمة', fontTheme: 'assyrian', colorTheme: 'obsidian' },
  { id: 'classical', period: '539 ق.م – القرن السابع م', title: 'العصور الأخمينية والهلنستية والفرثية والساسانية', subtitle: 'بلاد الرافدين بين إمبراطوريات متعددة', description: 'تعاقبت سلطات كبرى وتفاعلت لغات وديانات وشبكات تجارة ومدن، ومنها الحضر والمدائن.', category: 'العصور الكلاسيكية', fontTheme: 'classical', colorTheme: 'marble' },
  { id: 'early-islam', period: 'القرن السابع–الثامن م', title: 'العراق في صدر الإسلام', subtitle: 'الكوفة والبصرة ومراكز جديدة', description: 'تأسيس حواضر كبرى وتحولات إدارية واجتماعية وثقافية في المنطقة.', category: 'العصور الإسلامية', fontTheme: 'islamic', colorTheme: 'emerald' },
  { id: 'abbasid', period: 'من 750م وما بعدها', title: 'العصر العباسي وبغداد', subtitle: 'مدينة عالمية وحركة علمية', description: 'تأسيس بغداد وتوسعها، وحركة الترجمة والعلوم والأدب والعمارة، مع توثيق المراحل المختلفة للدولة العباسية.', category: 'العصور الإسلامية', fontTheme: 'islamic', colorTheme: 'manuscript' },
  { id: 'post-abbasid', period: 'القرن الحادي عشر–السادس عشر', title: 'ما بعد العباسيين', subtitle: 'دول وتحولات متعاقبة', description: 'البويهيون والسلاجقة والمغول والإيلخانيون والقوى التركمانية والتنافسات الإقليمية.', category: 'العصور الوسطى', fontTheme: 'medieval', colorTheme: 'twilight' },
  { id: 'ottoman', period: 'القرن السادس عشر–1918', title: 'العهد العثماني', subtitle: 'بغداد والبصرة والموصل', description: 'الإدارة والولايات والتجارة والحياة الحضرية والريفية والإصلاحات والتحولات حتى الحرب العالمية الأولى.', category: 'العصور الحديثة', fontTheme: 'ottoman', colorTheme: 'turquoise' },
  { id: 'monarchy', period: '1921–1958', title: 'المملكة العراقية', subtitle: 'تأسيس الدولة الحديثة', description: 'ثورة العشرين، تأسيس المملكة، الدستور والبرلمان والاستقلال وتطور المؤسسات والتعليم والنفط.', category: 'العراق الحديث', fontTheme: 'modern', colorTheme: 'regal' },
  { id: 'republic', period: '1958–2003', title: 'الجمهورية والتحولات', subtitle: 'عقود من التغيير والصراع', description: 'تغيرات سياسية واقتصادية واجتماعية وحروب وأحداث إنسانية وثقافية موثقة بمصادر متعددة.', category: 'العراق الحديث', fontTheme: 'modern', colorTheme: 'modern' },
  { id: 'contemporary', period: '2003–2026', title: 'العراق المعاصر', subtitle: 'التحولات وإعادة البناء', description: 'الدستور والانتخابات والتحولات الأمنية والاجتماعية والاقتصادية والثقافية حتى نهاية 2026.', category: 'العراق المعاصر', fontTheme: 'contemporary', colorTheme: 'future' },
]

export const features = [
  { number: '01', title: 'الرحلة السينمائية', text: 'مشاهد مترابطة تقودك عبر المكان والزمن.' },
  { number: '02', title: 'الأطلس التاريخي', text: 'مدن ومواقع أثرية وأنهار وطبقات زمنية.' },
  { number: '03', title: 'المتحف الرقمي', text: 'قطع أثرية ووثائق ومخطوطات ببياناتها.' },
  { number: '04', title: 'الأرشيف المصور', text: 'صور أصلية وأرشيفية مع مصدر وحقوق واضحين.' },
]
