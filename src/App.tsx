import { useEffect, useMemo, useState } from 'react'
import { ArrowDown, ArrowLeft, BookOpen, Camera, Compass, Menu, Search, Volume2, X } from 'lucide-react'
import { eras, features, type Era } from './data/history'

function App() {
  const [progress, setProgress] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [selectedEra, setSelectedEra] = useState<Era | null>(null)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(100, Math.round((window.scrollY / max) * 100)) : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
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

  const filteredEras = useMemo(() => eras.filter(era =>
    [era.title, era.period, era.subtitle, era.description].join(' ').toLowerCase().includes(query.toLowerCase())
  ), [query])

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <>
      <div className="progress-track" aria-label="تقدم التصفح"><span style={{ width: `${progress}%` }} /></div>
      <header className="topbar">
        <a className="brand" href="#home" aria-label="ذاكرة الحضارة">
          <img className="brand-logo" src="/iraq-memory/iraq-mark.svg" alt="" /><span><b>IRAQ</b><small>ذاكرة الحضارة</small></span>
        </a>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          <button onClick={() => goTo('journey')}>الرحلة</button>
          <button onClick={() => goTo('timeline')}>التاريخ</button>
          <button onClick={() => goTo('archive')}>الأرشيف</button>
          <button onClick={() => goTo('about')}>عن المشروع</button>
        </nav>
        <div className="top-actions">
          <button className="icon-button" aria-label="البحث" onClick={() => setSearchOpen(!searchOpen)}><Search size={18}/></button>
          
          <button className="icon-button mobile-menu" aria-label="القائمة" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      {searchOpen && <div className="search-panel">
        <div className="search-inner"><Search size={20}/><input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="ابحث عن حضارة أو مدينة أو حقبة..." /><button onClick={() => { setSearchOpen(false); setQuery('') }}><X/></button></div>
        {query && <div className="search-results">{filteredEras.slice(0, 6).map(era => <button key={era.id} onClick={() => { setSelectedEra(era); setSearchOpen(false); goTo('timeline') }}><span>{era.period}</span><b>{era.title}</b><ArrowLeft size={15}/></button>)}{filteredEras.length === 0 && <p>لا توجد نتائج ضمن الفهرس الأولي.</p>}</div>}
      </div>}

      <main id="home">
        <section className="hero">
          <div className="hero-grid" />
          <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
          <div className="river-art" aria-hidden="true"><svg viewBox="0 0 1000 540" preserveAspectRatio="xMidYMid slice"><path d="M-30 390 C150 280 190 470 350 350 S560 210 650 320 S820 470 1030 240" /><path d="M-40 450 C120 350 220 510 380 400 S580 270 700 370 S850 500 1040 320" /><path d="M-20 330 C130 240 250 390 390 290 S600 170 720 270 S900 370 1030 190" /></svg></div>
          <div className="hero-content">
            <div className="eyebrow"><span/> أطلس الذاكرة العراقية <span className="eyebrow-line"/></div>
            <p className="hero-kicker">من ضفاف النهرين بدأت الحكاية</p>
            <h1>هنا كُتبت<br/><em>ذاكرة الحضارة</em></h1>
            <p className="hero-description">رحلة عبر أرضٍ صنعت فصولاً من تاريخ الإنسان؛ من أولى القرى والمدن، إلى العراق الذي نعرفه اليوم.</p>
            <div className="hero-actions"><button className="primary-button" onClick={() => goTo('journey')}>ابدأ الرحلة <ArrowLeft size={17}/></button><button className="text-button" onClick={() => goTo('timeline')}>استكشف الخط الزمني <ArrowDown size={16}/></button></div>
          </div>
          <div className="hero-meta"><span>دجلة</span><i/><span>الفرات</span><i/><span>بلاد الرافدين</span></div>
          <div className="hero-side-note">IRAQ · A CIVILIZATION ARCHIVE</div>
          <div className="scroll-cue"><span>مرّر لاكتشاف الحكاية</span><div><ArrowDown size={15}/></div></div>
        </section>

        <section className="intro section-wrap" id="journey">
          <div className="section-index" data-reveal><span>01 / البداية</span><i/></div>
          <div className="intro-copy" data-reveal><p className="overline">أرض بين نهرين</p><h2>ليست حكاية زمنٍ واحد،<br/><em>بل ذاكرة آلاف السنين.</em></h2><p>على هذه الأرض تعاقبت قرى ومدن وممالك وإمبراطوريات. تركت آثارها في الطين والحجر واللغة والعلوم، وفي ذاكرة الناس التي لا تزال حية.</p></div>
          <div className="intro-stats" data-reveal><div><b>آلاف</b><span>السنين من التاريخ</span></div><div><b>نهران</b><span>شكّلا ملامح الأرض</span></div><div><b>2026</b><span>نهاية النطاق الزمني</span></div></div>
        </section>

        <section className="timeline-section section-wrap" id="timeline">
          <div className="section-heading" data-reveal><div><p className="overline">02 / التسلسل التاريخي</p><h2>رحلة عبر <em>العصور</em></h2></div><p>محطات رئيسية من أقدم الشواهد إلى العراق المعاصر. التواريخ القديمة تقريبية حيث تختلف الدراسات.</p></div>
          <div className="era-list">{eras.map((era, index) => <article className="era-card" key={era.id} data-font={era.fontTheme} data-color={era.colorTheme} data-reveal><div className="era-number">{String(index + 1).padStart(2, '0')}</div><div className="era-content"><span className="era-period">{era.period}</span><h3>{era.title}</h3><h4>{era.subtitle}</h4><p>{era.description}</p></div><span className="era-category">{era.category}</span><button className="era-arrow" aria-label={`عرض ${era.title}`} onClick={() => setSelectedEra(era)}><ArrowLeft size={18}/></button></article>)}</div>
          <p className="editorial-note">هذا فهرس تأسيسي للعصور، وليس بديلاً عن المقالات التفصيلية والمراجع العلمية التي ستضاف ضمن مراحل التوثيق.</p>
        </section>

        <section className="features-section" id="archive">
          <div className="section-wrap"><div className="section-heading light" data-reveal><div><p className="overline">03 / أدوات الاستكشاف</p><h2>ذاكرة تُرى، <em>وتُقرأ</em></h2></div><p>كل أثر وصورة ومكان يقود إلى حكاية موثقة، لا إلى معلومة معزولة.</p></div>
            <div className="feature-grid">{features.map((feature, i) => <article className="feature-card" key={feature.number} data-reveal><span>{feature.number}</span><div className="feature-symbol">{i === 0 ? <Compass/> : i === 1 ? <BookOpen/> : i === 2 ? <Camera/> : <Search/>}</div><h3>{feature.title}</h3><p>{feature.text}</p><b className="feature-line"/></article>)}</div>
          </div>
        </section>

        <section className="standards section-wrap" id="about">
          <div className="standards-visual" data-reveal><div className="seal"><span>IRAQ</span><b>ع</b><small>ذاكرة الحضارة</small></div><div className="seal-caption">DOCUMENT · PRESERVE · CONNECT</div></div>
          <div className="standards-copy" data-reveal><p className="overline">04 / ميثاق التوثيق</p><h2>الحقيقة أولاً،<br/><em>والصورة بشاهدها.</em></h2><p>نميّز بين الصورة الأرشيفية، والصورة الحديثة للموقع، والقطعة الأثرية، وإعادة البناء ثلاثية الأبعاد. لكل مادة مصدر وبيانات وحقوق استخدام واضحة.</p><ul><li>مصادر أكاديمية ومؤسسات متحفية وأرشيفية.</li><li>التواريخ التقريبية والخلافات العلمية تُذكر بوضوح.</li><li>لا تُعرض الصور المولّدة على أنها وثائق أصلية.</li></ul></div>
        </section>
      </main>

      <footer className="footer"><div className="footer-brand"><img className="footer-logo" src="/iraq-memory/iraq-mark.svg" alt="" /><div><b>IRAQ — ذاكرة الحضارة</b><small>مشروع توثيقي مفتوح يتوسع بالمصادر والمعرفة.</small></div></div><span>© 2026 · IRAQ MEMORY PROJECT</span></footer>
      {selectedEra && <div className="era-modal-backdrop" role="presentation" onClick={() => setSelectedEra(null)}>
        <section className="era-modal" role="dialog" aria-modal="true" aria-labelledby="era-modal-title" onClick={e => e.stopPropagation()} data-font={selectedEra.fontTheme} data-color={selectedEra.colorTheme}>
          <button className="era-modal-close" aria-label="إغلاق" onClick={() => setSelectedEra(null)}><X size={20}/></button>
          <span className="era-modal-kicker">{selectedEra.category} · بطاقة تعريف تاريخية</span>
          <p className="era-modal-period">{selectedEra.period}</p>
          <h2 id="era-modal-title">{selectedEra.title}</h2>
          <h3>{selectedEra.subtitle}</h3>
          <p className="era-modal-description">{selectedEra.description}</p>
          <div className="era-modal-note">هذه بطاقة تمهيدية ضمن الفهرس. ستُضاف إليها لاحقاً الأحداث المفصلة، والمواقع، والشواهد الأثرية، والصور الموثقة، والمراجع.</div>
          <button className="era-modal-action" onClick={() => { setSelectedEra(null); goTo('archive') }}>انتقل إلى أدوات التوثيق <ArrowLeft size={16}/></button>
        </section>
      </div>}
      <div className="progress-label" aria-live="off">{progress}% <span>من الرحلة</span></div>
    </>
  )
}

export default App
