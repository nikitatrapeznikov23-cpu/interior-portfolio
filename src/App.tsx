import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Menu, X, Instagram, Send, MessageCircle, Mail, ChevronDown } from 'lucide-react'

const projects = [
  {
    number: '01',
    title: 'Переговорная «Ведомости»',
    type: 'Общественное пространство',
    place: 'Москва',
    status: 'Дизайн-проект',
    note: 'Пространство для диалога, в котором деловая строгость встречается с тактильностью натуральных материалов.',
    className: 'project-image project-image--meeting',
  },
  {
    number: '02',
    title: 'Загородный дом',
    type: 'Частный интерьер',
    place: 'Иркутск',
    status: 'В процессе реализации',
    note: 'Проект находится в реализации. Публикация кейса отложена до оценки итогового результата.',
    className: 'project-image project-image--house',
    hidden: true,
  },
]


const galleryProjects = [
  { title: 'Квартира', type: 'PRIVATE INTERIOR', place: 'Частные интерьеры', image: '1600210492486-724fe5c67fb0', description: 'Квартиры с разными сценариями жизни — от компактных городских пространств до семейных интерьеров.', keywords: 'ПЛАНИРОВКА · МАТЕРИАЛЫ · СВЕТ' },
  { title: 'Загородный дом', type: 'COUNTRY HOUSE', place: 'Загородные резиденции', image: '1600607687939-ce8a6c25118c', description: 'Дома, в которых архитектура интерьера связана с участком, природой, видами и привычками семьи.', keywords: 'АРХИТЕКТУРА · ПРИРОДА · ФУНКЦИЯ' },
  { title: 'Офис', type: 'WORKSPACE', place: 'Рабочая среда', image: '1497366754035-f200968a6e72', description: 'Рабочие пространства для концентрации, общения и командной работы.', keywords: 'СЦЕНАРИИ · АКУСТИКА · ЭРГОНОМИКА' },
  { title: 'Ресторан', type: 'HOSPITALITY', place: 'Рестораны и гастрономические пространства', image: '1414235077428-338989a2e8c0', description: 'Ресторан — это последовательность впечатлений: вход, ожидание, посадка, свет, звук и дистанция между гостями.', keywords: 'ПОТОКИ · АТМОСФЕРА · СЕРВИС' },
  { title: 'Бутик', type: 'RETAIL SPACE', place: 'Магазины и пространства брендов', image: '1441986300917-64674bd600d8', description: 'Торговые пространства, в которых маршрут, свет и выкладка помогают раскрыть коллекцию и характер бренда.', keywords: 'МАРШРУТ · ВЫКЛАДКА · СВЕТ' },
]

const portfolioCases = [
  { id:'apt-01', category:0, title:'Тихий центр', location:'Москва, Россия', area:'86 м²', format:'Квартира для пары', brief:'Создать спокойный городской интерьер с отдельной рабочей зоной и большим количеством хранения.', concept:'Нейтральная архитектурная база, выразительная древесная фактура и локальные цветовые акценты. Общее пространство объединено, приватные зоны отделены логикой маршрутов.', features:'Перепланировка кухни-гостиной · скрытое хранение · сценарное освещение', cover:'1600210492486-724fe5c67fb0', gallery:['1600210492486-724fe5c67fb0','1600607687939-ce8a6c25118c','1600607687955-2c2e9f4f4b8d','1600566753086-00f18fb6b3ea'] },
  { id:'apt-02', category:0, title:'Дом внутри города', location:'Санкт-Петербург, Россия', area:'112 м²', format:'Семейная квартира', brief:'Организовать пространство для семьи с двумя детьми, сохранив ощущение воздуха и приватность каждого.', concept:'Тёплый минимализм без стилистической буквальности: натуральные оттенки, тактильные поверхности и гибкое зонирование.', features:'Две приватные зоны · общая кухня-гостиная · встроенная мебель', cover:'1600607687939-ce8a6c25118c', gallery:['1600607687939-ce8a6c25118c','1600566753190-17f0baa2a6c3','1600607687644-c7171b42498f','1600210491369-e753d80a41f3'] },
  { id:'apt-03', category:0, title:'Городской ритм', location:'Казань, Россия', area:'64 м²', format:'Квартира для одного', brief:'Сделать компактную квартиру функциональной, не перегружая её мебелью и визуальными деталями.', concept:'Контраст светлых плоскостей и графичных элементов, трансформируемые сценарии и продуманная система хранения.', features:'Многофункциональная мебель · компактная кухня · рабочее место', cover:'1600566753086-00f18fb6b3ea', gallery:['1600566753086-00f18fb6b3ea','1600607688969-3c5a1f4d8c5b','1600607687792-6da4f5c2c3f1','1600210492486-724fe5c67fb0'] },
  { id:'house-01', category:1, title:'Дом у сосен', location:'Подмосковье, Россия', area:'240 м²', format:'Загородный дом для семьи', brief:'Связать общественную часть дома с террасой и участком, сохранив приватность спален.', concept:'Спокойная палитра природных оттенков, крупные фактуры дерева и камня, визуальные оси на окружающий ландшафт.', features:'Кухня-гостиная с выходом на террасу · мастер-блок · каминная зона', cover:'1600607687939-ce8a6c25118c', gallery:['1600607687939-ce8a6c25118c','1600566753190-17f0baa2a6c3','1600607687955-2c2e9f4f4b8d','1600607687644-c7171b42498f'] },
  { id:'house-02', category:1, title:'Свет на склоне', location:'Сочи, Россия', area:'185 м²', format:'Дом для сезонного проживания', brief:'Открыть интерьер к панорамным видам и защитить приватные помещения от избыточного солнца.', concept:'Сдержанная архитектура, светлые минеральные поверхности, натуральное дерево и тёплые вечерние световые сценарии.', features:'Панорамное остекление · затенённая терраса · естественная вентиляция', cover:'1600607687955-2c2e9f4f4b8d', gallery:['1600607687955-2c2e9f4f4b8d','1600607687939-ce8a6c25118c','1600566753086-00f18fb6b3ea','1600607688969-3c5a1f4d8c5b'] },
  { id:'house-03', category:1, title:'Семейная резиденция', location:'Иркутская область, Россия', area:'210 м²', format:'Постоянное проживание', brief:'Спроектировать интерьер для круглогодичной жизни с просторной общей зоной и отдельными комнатами членов семьи.', concept:'Тёплая современная среда с выразительной древесиной, тактильным текстилем и локальными контрастами.', features:'Тамбур и грязная зона · общая гостиная · хозяйственные помещения', cover:'1600566753190-17f0baa2a6c3', gallery:['1600566753190-17f0baa2a6c3','1600607687644-c7171b42498f','1600607687939-ce8a6c25118c','1600210491369-e753d80a41f3'] },
  { id:'office-01', category:2, title:'Точка концентрации', location:'Москва, Россия', area:'320 м²', format:'Офис команды разработки', brief:'Объединить рабочие места, переговорные и зоны неформального общения в единую понятную систему.', concept:'Графичная рабочая среда с тёплыми акустическими поверхностями и контрастными навигационными акцентами.', features:'Переговорные · телефонные кабины · акустическое зонирование', cover:'1497366754035-f200968a6e72', gallery:['1497366754035-f200968a6e72','1497366811353-6870744d04b2','1497366216548-37526070297c','1497366811353-6870744d04b2'] },
  { id:'office-02', category:2, title:'Открытый диалог', location:'Екатеринбург, Россия', area:'185 м²', format:'Представительский офис', brief:'Создать пространство для встреч с клиентами и ежедневной работы небольшой команды.', concept:'Сдержанная палитра, выразительный центральный стол и мягкие зоны ожидания. Материалы поддерживают деловой характер без излишней формальности.', features:'Зона ресепшен · переговорная · гибкие рабочие места', cover:'1497366811353-6870744d04b2', gallery:['1497366811353-6870744d04b2','1497366754035-f200968a6e72','1497366216548-37526070297c','1497366754035-f200968a6e72'] },
  { id:'office-03', category:2, title:'Рабочая среда 2.0', location:'Новосибирск, Россия', area:'410 м²', format:'Офис смешанного формата', brief:'Разделить зоны активной коммуникации и тихой индивидуальной работы.', concept:'Модульная планировка с разными акустическими режимами, естественными материалами и ясной навигацией.', features:'Командные пространства · тихие комнаты · общая кухня', cover:'1497366216548-37526070297c', gallery:['1497366216548-37526070297c','1497366754035-f200968a6e72','1497366811353-6870744d04b2','1497366216548-37526070297c'] },
  { id:'rest-01', category:3, title:'Соль и дым', location:'Москва, Россия', area:'145 м²', format:'Ресторан современной кухни', brief:'Сформировать запоминающуюся атмосферу камерного ресторана и обеспечить удобную работу персонала.', concept:'Тёплый приглушённый свет, тактильные поверхности, открытая фактура дерева и выразительный бар как центр композиции.', features:'Барная стойка · открытая кухня · два сценария посадки', cover:'1414235077428-338989a2e8c0', gallery:['1414235077428-338989a2e8c0','1517248135467-4c7edcad34c4','1514933651103-005eec06c04b','1414235077428-338989a2e8c0'] },
  { id:'rest-02', category:3, title:'Линия берега', location:'Сочи, Россия', area:'210 м²', format:'Ресторан с террасой', brief:'Связать внутренний зал с открытой террасой и сделать вид частью впечатления от посещения.', concept:'Светлая минеральная палитра, натуральные текстуры и лёгкие морские ассоциации без буквального декора.', features:'Панорамная посадка · терраса · гибкое вечернее освещение', cover:'1517248135467-4c7edcad34c4', gallery:['1517248135467-4c7edcad34c4','1514933651103-005eec06c04b','1414235077428-338989a2e8c0','1517248135467-4c7edcad34c4'] },
  { id:'rest-03', category:3, title:'Третье место', location:'Казань, Россия', area:'98 м²', format:'Городское кафе-ресторан', brief:'Создать универсальное пространство для завтраков, встреч днём и небольших ужинов вечером.', concept:'Графичная мебель, выразительная стойка, тёплые оттенки и несколько типов посадки для разного времени дня.', features:'Посадка у окна · общие столы · компактная кухня', cover:'1514933651103-005eec06c04b', gallery:['1514933651103-005eec06c04b','1414235077428-338989a2e8c0','1517248135467-4c7edcad34c4','1514933651103-005eec06c04b'] },
  { id:'retail-01', category:4, title:'Форма вещи', location:'Москва, Россия', area:'120 м²', format:'Бутик одежды', brief:'Сделать коллекцию главным визуальным содержанием пространства и организовать комфортный маршрут покупателя.', concept:'Нейтральная архитектурная оболочка, направленный свет и выразительные островные экспозиции.', features:'Кассовая зона · примерочные · трансформируемая выкладка', cover:'1441986300917-64674bd600d8', gallery:['1441986300917-64674bd600d8','1441986300917-64674bd600d8','1490481651871-ab68de25d43d','1441986300917-64674bd600d8'] },
  { id:'retail-02', category:4, title:'Новая классика', location:'Санкт-Петербург, Россия', area:'76 м²', format:'Магазин аксессуаров', brief:'Организовать камерную торговую среду с акцентом на деталях и индивидуальной презентации товаров.', concept:'Контраст тёмных плоскостей, тёплого металла и локальной подсветки витрин.', features:'Витринная зона · подсветка экспозиции · скрытый склад', cover:'1490481651871-ab68de25d43d', gallery:['1490481651871-ab68de25d43d','1441986300917-64674bd600d8','1490481651871-ab68de25d43d','1441986300917-64674bd600d8'] },
  { id:'retail-03', category:4, title:'Предметный разговор', location:'Нижний Новгород, Россия', area:'160 м²', format:'Шоурум предметного дизайна', brief:'Показать предметы в контексте жилой среды и предусмотреть сценарии презентаций для клиентов.', concept:'Гибкое пространство с мобильными экспозициями, спокойными фонами и акцентным светом.', features:'Экспозиционные острова · зона консультаций · гибкая планировка', cover:'1600607688969-3c5a1f4d8c5b', gallery:['1600607688969-3c5a1f4d8c5b','1441986300917-64674bd600d8','1490481651871-ab68de25d43d','1600607688969-3c5a1f4d8c5b'] },
]


function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeService, setActiveService] = useState<number | null>(null)
  const [activeProject, setActiveProject] = useState<number | null>(null)
  const [openGallery, setOpenGallery] = useState<string | null>(null)
  const [lightbox, setLightbox] = useState<{ images: { src: string; alt: string }[]; index: number } | null>(null)
  const galleryTrackRefs = useRef<Record<string, HTMLDivElement | null>>({})

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    const filmVideo = document.querySelector<HTMLVideoElement>('.visual-film-video')
    if (filmVideo) filmVideo.playbackRate = 1.25
    window.addEventListener('scroll', onScroll)
    const revealItems = document.querySelectorAll('.motion-reveal')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.16, rootMargin: '0px 0px -35px 0px' })
    revealItems.forEach((item) => observer.observe(item))
    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  useEffect(() => {
    if (!lightbox) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null)
      if (event.key === 'ArrowRight') setLightbox(current => current ? { ...current, index: (current.index + 1) % current.images.length } : current)
      if (event.key === 'ArrowLeft') setLightbox(current => current ? { ...current, index: (current.index - 1 + current.images.length) % current.images.length } : current)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightbox])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className={scrolled ? 'header header--scrolled' : 'header'}>
        <a className="brand" href="#top" onClick={closeMenu} aria-label="На главную">
          <span className="brand-mark">Т<span>.</span></span>
          <span className="brand-caption">TRAPEZNIKOV<br />DESIGN</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav nav--open' : 'nav'}>
          <a href="#projects" onClick={closeMenu}>Проекты</a>
          <a href="#process" onClick={closeMenu}>Этапы</a>
          <a href="#services" onClick={closeMenu}>Услуги</a>
          <a href="#about" onClick={closeMenu}>Автор</a>
          <a href="#contact" onClick={closeMenu}>Контакты</a>
        </nav>
        <a className="header-contact" href="#contact">Обсудить проект <ArrowUpRight size={14} /></a>
      </header>

      <main id="top">
        <div className="site-ornaments" aria-hidden="true"><span className="ornament ornament-ring" /><span className="ornament ornament-square" /><span className="ornament ornament-triangle" /><span className="ornament ornament-line" /><span className="ornament ornament-ring ornament-ring-small" /><span className="ornament ornament-cross" /><span className="ornament ornament-square ornament-square-small" /></div>
        <section className="hero">
          <video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster="https://images.pexels.com/videos/38675643/pictures/preview-0.jpg" aria-hidden="true"><source src="https://videos.pexels.com/video-files/38675643/16428573_3840_2160_30fps.mp4" type="video/mp4" /></video>
          <div className="hero-topline">
            <span>INDEPENDENT INTERIOR DESIGNER</span>
            <span>МОСКВА / РОССИЯ / WORLDWIDE</span>
          </div>
          <div className="hero-composition">
            <div className="hero-title-wrap">
              <p className="eyebrow"><span className="eyebrow-mark" /> НИКИТА ТРАПЕЗНИКОВ · INTERIOR ARCHITECTURE</p>
              <h1 className="motion-reveal motion-heading">Пространство<br />начинается <em>не</em><br />со стиля<span className="hero-period">.</span></h1>
              <div className="hero-lowerline">
                <span>01 — 2026</span>
                <p>Проектирую интерьеры, в которых форма следует за человеком, а не за очередной тенденцией.</p>
                <a href="#projects" className="round-link" aria-label="Перейти к проектам"><ArrowDownRight size={22} /></a>
              </div>
            </div>
            
          </div>
          <div className="hero-bottom">
            <span>ЧАСТНЫЕ И ОБЩЕСТВЕННЫЕ ИНТЕРЬЕРЫ</span>
            <span>КОНЦЕПЦИЯ · ПРОЕКТИРОВАНИЕ · РЕАЛИЗАЦИЯ</span>
          </div>
        </section>

        <section className="intro section-pad" id="approach">
          <div className="section-kicker"><span>01</span><span>ПРИНЦИП РАБОТЫ</span></div>
          <div className="intro-content">
            <h2 className="motion-reveal motion-heading">Не подгоняю человека<br />под интерьер. <em>Наоборот.</em></h2>
            <div className="intro-copy">
              <p>Мне интересны пространства, в которых отражается характер человека, а не актуальная подборка трендов. Поэтому каждый проект начинается с вопросов: как вы живёте, что для вас важно, какие привычки должны найти своё место?</p>
              <p>Планировка, хранение, свет, материалы и детали складываются в единую систему — индивидуальную и функциональную.</p>
            </div>
          </div>
        </section>

        <section className="visual-film" aria-label="Архитектура, пространство и свет">
          <div className="visual-film-media">
            <video className="visual-film-video" autoPlay muted loop playsInline preload="metadata" poster="https://images.pexels.com/videos/32537471/pictures/preview-0.jpg">
              <source src="https://www.pexels.com/download/video/32537471/" type="video/mp4" />
            </video>
            <div className="visual-film-intro">
              <div className="visual-film-heading">
                <span className="visual-film-heading-mark" aria-hidden="true">✳</span>
                <h2>Архитектура · пространство · свет</h2>
                <span className="visual-film-heading-index">01—02 / DESIGN PROCESS</span>
              </div>
              <div className="visual-film-description">
                <p>Внимание к пространству начинается с деталей — фактуры, масштаба, естественного света и пауз. Планировка, материалы и освещение складываются в единую систему. Важен не отдельный эффект, а то, как человек ощущает пространство и взаимодействует с ним каждый день.</p>
              </div>
            </div>
            <div className="visual-film-index"><span>TRAPEZNIKOV DESIGN</span><span>01 / 02</span></div>
          </div>
        </section>

        <section className="projects section-pad" id="projects">
          <div className="section-heading">
            <div className="section-kicker"><span>02</span><span>ИЗБРАННЫЕ ПРОЕКТЫ</span></div>
            <p>Пять разных пространств.<br />Пять разных сценариев жизни.</p>
          </div>
          <div className="project-stage">
            <div className="project-strip" aria-label="Категории портфолио">
              {galleryProjects.map((project, index) => (
                <button className={activeProject === index ? 'project-tile project-tile--active' : 'project-tile'} key={project.title}
                  onClick={() => { setActiveProject(activeProject === index ? null : index); setOpenGallery(null) }}
                  aria-expanded={activeProject === index} aria-label={project.title + ': открыть проекты'}>
                  <img src={`https://images.unsplash.com/photo-${project.image}?auto=format&fit=crop&w=1400&q=85`} alt={project.title + ' — временный визуальный референс'} loading="lazy" />
                  <span className="project-tile-shade" /><span className="project-tile-number">0{index + 1}</span>
                  <span className="project-tile-copy"><span className="project-tile-title">{project.title}</span><span className="project-tile-kind">{project.type}</span></span>
                  <span className="project-tile-plus">{activeProject === index ? '−' : '+'}</span>
                </button>
              ))}
            </div>
            {activeProject !== null && <div className="case-list" key={activeProject}>
              <div className="case-list-heading"><span>КАТЕГОРИЯ / {galleryProjects[activeProject].type}</span><span>03 ДЕМО-КОНЦЕПЦИИ</span></div>
              {portfolioCases.filter(item => item.category === activeProject).map((item, index) => {
                const galleryImages = item.gallery.map((photo, photoIndex) => ({
                  src: `https://images.unsplash.com/photo-${photo}?auto=format&fit=crop&w=2000&q=92`,
                  alt: item.title + ' — визуальный референс ' + (photoIndex + 1),
                }))
                return <article className={openGallery === item.id ? 'case-entry case-entry--open' : 'case-entry'} key={item.id}>
                  <div className="case-summary">
                    <span className="case-cover"><img src={`https://images.unsplash.com/photo-${item.cover}?auto=format&fit=crop&w=1400&q=88`} alt={item.title + ' — демонстрационное изображение'} loading="lazy" /></span>
                    <div className="case-main">
                      <span className="case-index">0{index + 1} / DEMO CONCEPT</span>
                      <strong>{item.title}</strong>
                      <span className="case-meta">{item.location} <i>·</i> {item.area} <i>·</i> {item.format}</span>
                      <div className="case-description">
                        <div><span className="case-label">ЗАДАЧА</span><p>{item.brief}</p></div>
                        <div><span className="case-label">КОНЦЕПЦИЯ</span><p>{item.concept}</p></div>
                        <div><span className="case-label">ОСОБЕННОСТИ</span><p>{item.features}</p></div>
                      </div>
                      <button className="case-gallery-toggle" onClick={() => setOpenGallery(openGallery === item.id ? null : item.id)} aria-expanded={openGallery === item.id}>
                        <span>{openGallery === item.id ? 'Скрыть галерею' : 'Открыть галерею'}</span><span className="case-gallery-toggle-icon">{openGallery === item.id ? '−' : '+'}</span>
                      </button>
                    </div>
                  </div>
                  <div className={openGallery === item.id ? 'case-gallery-disclosure is-open' : 'case-gallery-disclosure'} aria-hidden={openGallery !== item.id}>
                    <div className="case-gallery-content">
                      <div className="case-gallery-head"><span>ГАЛЕРЕЯ ПРОЕКТА</span><span>ЛИСТАЙТЕ ПО ГОРИЗОНТАЛИ</span></div>
                      <div className="case-gallery-wrap">
                        <button className="gallery-arrow gallery-arrow--left" onClick={() => galleryTrackRefs.current[item.id]?.scrollBy({left:-520,behavior:'smooth'})} aria-label="Предыдущие фотографии">‹</button>
                        <div className="case-gallery-track" ref={element => { galleryTrackRefs.current[item.id] = element }}>
                          {galleryImages.map((photo, photoIndex) => <figure className="case-gallery-image" key={photoIndex}><button className="case-gallery-image-button" onClick={() => setLightbox({images:galleryImages,index:photoIndex})} aria-label="Открыть фотографию на весь экран"><img src={photo.src} alt={photo.alt} loading="lazy" /><figcaption>0{photoIndex + 1} / VISUAL REFERENCE</figcaption></button></figure>)}
                        </div>
                        <button className="gallery-arrow gallery-arrow--right" onClick={() => galleryTrackRefs.current[item.id]?.scrollBy({left:520,behavior:'smooth'})} aria-label="Следующие фотографии">›</button>
                      </div>
                    </div>
                  </div>
                </article>
              })}
            </div>}
          </div>
          <p className="project-demo-note">Все карточки, названия, площади, локации и описания ниже — демонстрационные концепции. Изображения взяты как временные визуальные референсы и не являются фотографиями твоих реализованных объектов.</p>
          <div className="projects-footnote"><span>01—05 / PORTFOLIO STRUCTURE</span><span>ВЫБЕРИТЕ ПРОЕКТ — КАРТОЧКА РАСКРОЕТСЯ</span></div>
        </section>

        <section className="statement">
          <div className="statement-index">A NOTE ON DESIGN / 001</div>
          <p className="motion-reveal motion-heading">«Хороший интерьер<br />не должен доказывать,<br /><em>что он дизайнерский.</em>»</p>
          <span className="statement-author">НИКИТА ТРАПЕЗНИКОВ</span>
        </section>

        <section className="process section-pad" id="process">
          <div className="section-heading process-heading">
            <div className="section-kicker"><span>03</span><span>ЭТАПЫ РАБОТЫ</span></div>
            <p>Понятная последовательность решений —<br />от первой встречи до реализации.</p>
          </div>
          <div className="process-intro">
            <h2 className="motion-reveal motion-heading">Сначала понять.<br /><em>Затем спроектировать.</em></h2>
            <p>У каждого объекта свои ограничения и возможности. Поэтому процесс не сводится к готовому стилевому шаблону: сначала разбираемся в задаче, затем последовательно принимаем и фиксируем решения.</p>
          </div>
          <div className="process-list">
            <article className="process-step motion-reveal">
              <span className="process-number">01</span>
              <div className="process-step-title"><span>СТАРТ / ПОГРУЖЕНИЕ</span><h3>Знакомство и анализ</h3></div>
              <p>Обсуждаем задачу, образ жизни или формат бизнеса, пожелания, бюджетные ориентиры и сроки. Изучаем план объекта, исходные данные, ограничения и потенциал пространства.</p>
              <span className="process-output"><b>На выходе</b> — согласованное техническое задание и понимание объёма работ.</span>
            </article>
            <article className="process-step motion-reveal">
              <span className="process-number">02</span>
              <div className="process-step-title"><span>ПРОСТРАНСТВО / ЛОГИКА</span><h3>Планировочное решение</h3></div>
              <p>Разрабатываем варианты зонирования, расстановки мебели и оборудования, маршрутов движения и систем хранения. Проверяем, как пространство будет работать в повседневных сценариях.</p>
              <span className="process-output"><b>На выходе</b> — выбранная и согласованная планировка.</span>
            </article>
            <article className="process-step motion-reveal">
              <span className="process-number">03</span>
              <div className="process-step-title"><span>ИДЕЯ / ОБРАЗ</span><h3>Концепция интерьера</h3></div>
              <p>Определяем характер будущего интерьера: композицию, цвет, материалы, фактуры, мебель, свет и ключевые детали. Решения собираются в единую систему, а не в набор эффектных приёмов.</p>
              <span className="process-output"><b>На выходе</b> — утверждённая концепция и основные спецификации.</span>
            </article>
            <article className="process-step motion-reveal">
              <span className="process-number">04</span>
              <div className="process-step-title"><span>ВИЗУАЛИЗАЦИЯ / ПРОВЕРКА</span><h3>Объём и атмосфера</h3></div>
              <p>Готовим визуализации ключевых помещений, чтобы оценить пропорции, сочетания материалов, мебели и освещения до начала строительных работ.</p>
              <span className="process-output"><b>На выходе</b> — согласованный визуальный образ помещений.</span>
            </article>
            <article className="process-step motion-reveal">
              <span className="process-number">05</span>
              <div className="process-step-title"><span>ДОКУМЕНТАЦИЯ / ТОЧНОСТЬ</span><h3>Рабочий проект</h3></div>
              <p>Разрабатываем комплект чертежей по составу объекта: демонтаж и монтаж, электрика, освещение, сантехника, отделка, потолки, напольные покрытия, мебель и необходимые узлы.</p>
              <span className="process-output"><b>На выходе</b> — документация для расчёта и выполнения работ.</span>
            </article>
            <article className="process-step motion-reveal">
              <span className="process-number">06</span>
              <div className="process-step-title"><span>КОМПЛЕКТАЦИЯ / РЕАЛИЗАЦИЯ</span><h3>Переход к воплощению</h3></div>
              <p>Формируем ведомости с конкретными позициями и поставщиками. По отдельному согласованию подключаем комплектацию и авторское сопровождение, помогаем разбирать вопросы, возникающие на объекте.</p>
              <span className="process-output"><b>На выходе</b> — понятная база для закупок и последовательной реализации.</span>
            </article>
          </div>
          <div className="process-bottom">
            <p>Ключевые решения согласуются с заказчиком поэтапно. Состав и глубина каждого этапа определяются задачей и фиксируются до начала работы.</p>
            <a href="#services" className="text-link">Посмотреть услуги <ArrowUpRight size={15} /></a>
          </div>
        </section>

        <section className="services section-pad" id="services">
          <div className="section-kicker"><span>04</span><span>УСЛУГИ</span></div>
          <div className="service-list">
            <div className={activeService === 0 ? 'service-item service-item--open' : 'service-item'}>
              <button className="service-row" onClick={() => setActiveService(activeService === 0 ? null : 0)} aria-expanded={activeService === 0}>
                <span>01</span><h3>Дизайн-проект</h3><p>От первого знакомства и планировки до полного комплекта чертежей и спецификаций.</p><ChevronDown size={19} />
              </button>
              <div className="service-detail"><div className="service-detail-inner">
                <p className="service-lead">Проект превращает пожелания и особенности пространства в понятную систему решений — от расположения стен и мебели до конкретных материалов, света и оборудования.</p>
                <div className="service-detail-grid">
                  <div><span className="detail-label">01 / ЗНАКОМСТВО И АНАЛИЗ</span><h4>Погружение в задачу</h4><p>Обсуждаем образ жизни, привычки, состав семьи, пожелания, бюджетные ориентиры и сроки. Изучаем исходные планы, особенности объекта и технические ограничения.</p></div>
                  <div><span className="detail-label">02 / ПЛАНИРОВКА</span><h4>Логика пространства</h4><p>Разрабатываем варианты планировочных решений: зонирование, расстановка мебели, маршруты движения, хранение и функциональные сценарии. Согласовываем выбранный вариант.</p></div>
                  <div><span className="detail-label">03 / КОНЦЕПЦИЯ</span><h4>Образ и материалы</h4><p>Формируем визуальное направление интерьера: цвет, фактуры, отделка, мебель, освещение и ключевые детали. Утверждаем общую концепцию.</p></div>
                  <div><span className="detail-label">04 / ВИЗУАЛИЗАЦИИ</span><h4>Будущий интерьер</h4><p>Готовим 3D-визуализации основных помещений, чтобы оценить композицию, сочетания материалов, мебели и света до начала реализации.</p></div>
                  <div><span className="detail-label">05 / РАБОЧАЯ ДОКУМЕНТАЦИЯ</span><h4>Чертежи для реализации</h4><p>Разрабатываем необходимые планы и развертки: демонтаж и монтаж, электрика, освещение, сантехника, напольные покрытия, потолки, отделка и мебель — по составу конкретного объекта.</p></div>
                  <div><span className="detail-label">06 / СПЕЦИФИКАЦИИ</span><h4>Конкретные позиции</h4><p>Составляем ведомости отделочных материалов, мебели, освещения, сантехники и оборудования с артикулами и поставщиками там, где позиции определены проектом.</p></div>
                </div>
                <div className="service-result"><strong>Результат</strong><span>Согласованная концепция, визуализации, рабочие чертежи и спецификации, по которым можно планировать закупки и вести реализацию.</span></div>
              </div></div>
            </div>
            <div className={activeService === 1 ? 'service-item service-item--open' : 'service-item'}>
              <button className="service-row" onClick={() => setActiveService(activeService === 1 ? null : 1)} aria-expanded={activeService === 1}>
                <span>02</span><h3>Комплектация</h3><p>Подбор, согласование и организация закупок предметов и материалов.</p><ChevronDown size={19} />
              </button>
              <div className="service-detail"><div className="service-detail-inner">
                <p className="service-lead">Комплектация помогает перевести проект из чертежей и визуализаций в реальные предметы, материалы и поставки — без случайных замен и бесконечного самостоятельного поиска.</p>
                <div className="service-detail-grid">
                  <div><span className="detail-label">01 / ПОДБОР</span><h4>Поиск конкретных позиций</h4><p>Подбираем мебель, свет, сантехнику, отделочные материалы, двери, оборудование и декор в соответствии с утверждённым проектом и бюджетом.</p></div>
                  <div><span className="detail-label">02 / СОГЛАСОВАНИЕ</span><h4>Проверка решений</h4><p>Сверяем характеристики, размеры, отделки, наличие, сроки поставки и совместимость позиций между собой. Предлагаем альтернативы, если исходная позиция недоступна.</p></div>
                  <div><span className="detail-label">03 / СМЕТА И ЗАКАЗЫ</span><h4>Планирование закупок</h4><p>Формируем сводные таблицы с артикулами, поставщиками, ценами и сроками. Помогаем организовать заказы в согласованной последовательности.</p></div>
                  <div><span className="detail-label">04 / ПОСТАВКИ</span><h4>Координация</h4><p>Отслеживаем статусы заказов и согласуем график поставок с ходом работ на объекте. При необходимости координируем взаимодействие с поставщиками.</p></div>
                </div>
                <div className="service-result"><strong>Результат</strong><span>Согласованный перечень реальных товаров и материалов с понятными поставщиками, стоимостью, сроками и статусом закупок.</span></div>
              </div></div>
            </div>
            <div className={activeService === 2 ? 'service-item service-item--open' : 'service-item'}>
              <button className="service-row" onClick={() => setActiveService(activeService === 2 ? null : 2)} aria-expanded={activeService === 2}>
                <span>03</span><h3>Авторское сопровождение</h3><p>Участие в реализации и контроль соответствия работ проектным решениям.</p><ChevronDown size={19} />
              </button>
              <div className="service-detail"><div className="service-detail-inner">
                <p className="service-lead">Во время реализации я остаюсь на связи с объектом и командой, чтобы проект не расходился с тем, что было согласовано на этапе разработки.</p>
                <div className="service-detail-grid">
                  <div><span className="detail-label">01 / ВЫЕЗДЫ НА ОБЪЕКТ</span><h4>Работа на месте</h4><p>Проводим согласованные выезды для осмотра ключевых этапов, оценки соответствия видимых работ проекту и обсуждения возникающих вопросов.</p></div>
                  <div><span className="detail-label">02 / ПРОВЕРКА РЕШЕНИЙ</span><h4>Сверка с проектом</h4><p>Проверяем расположение перегородок, проёмов, электрики, освещения, сантехнических выводов, отделок и встроенных элементов в пределах проектных решений.</p></div>
                  <div><span className="detail-label">03 / ВОПРОСЫ И КОРРЕКТИРОВКИ</span><h4>Решения по ситуации</h4><p>Помогаем разбирать вопросы, которые появляются в ходе работ, предлагаем проектные корректировки и фиксируем изменения после согласования с заказчиком.</p></div>
                  <div><span className="detail-label">04 / ВЗАИМОДЕЙСТВИЕ</span><h4>Связь с подрядчиками</h4><p>Разъясняем проектные решения строителям и смежным специалистам, участвуем в обсуждении технических узлов и помогаем согласовать последовательность действий.</p></div>
                </div>
                <div className="service-result"><strong>Результат</strong><span>Авторское участие в реализации, своевременные проектные решения и снижение риска самовольных отступлений от согласованной концепции.</span></div>
              </div></div>
            </div>
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="section-kicker"><span>05</span><span>АВТОР / ПОДХОД</span></div>
          <div className="about-content">
            <h2 className="motion-reveal motion-heading">Не работаю<br />по одному<br /><em>сценарию.</em></h2>
            <div className="about-copy">
              <p>Я — Никита Трапезников, независимый дизайнер интерьера. Работаю с частными и общественными пространствами: от квартир и загородных домов до офисов и общественных интерьеров.</p>
              <p>Моя работа начинается не с выбора стиля, а с понимания человека, пространства и задачи. Мне важно, чтобы интерьер был не иллюстрацией модного направления, а точным ответом на конкретный образ жизни, привычки и контекст места.</p><p>Я веду проект от первых планировочных решений до рабочей документации. В зависимости от состава задачи к отдельным этапам могут подключаться профильные специалисты — при этом общая логика и авторская концепция остаются цельными.</p>
              <div className="about-facts"><span>01 — ФУНКЦИЯ</span><span>02 — ХАРАКТЕР</span><span>03 — ТОЧНОСТЬ</span></div>
            </div>
          </div>
        </section>

        <section className="services section-pad">
          <div className="section-kicker"><span>04</span><span>ЧТО Я ДЕЛАЮ</span></div>
          <div className="service-list">
            <div className={activeService === 0 ? 'service-item service-item--open' : 'service-item'}>
              <button className="service-row" onClick={() => setActiveService(activeService === 0 ? null : 0)} aria-expanded={activeService === 0}>
                <span>01</span><h3>Дизайн-проект</h3><p>От первого знакомства и планировки до полного комплекта чертежей и спецификаций.</p><ChevronDown size={19} />
              </button>
              <div className="service-detail"><div className="service-detail-inner">
                <p className="service-lead">Проект превращает пожелания и особенности пространства в понятную систему решений — от расположения стен и мебели до конкретных материалов, света и оборудования.</p>
                <div className="service-detail-grid">
                  <div><span className="detail-label">01 / ЗНАКОМСТВО И АНАЛИЗ</span><h4>Погружение в задачу</h4><p>Обсуждаем образ жизни, привычки, состав семьи, пожелания, бюджетные ориентиры и сроки. Изучаем исходные планы, особенности объекта и технические ограничения.</p></div>
                  <div><span className="detail-label">02 / ПЛАНИРОВКА</span><h4>Логика пространства</h4><p>Разрабатываем варианты планировочных решений: зонирование, расстановка мебели, маршруты движения, хранение и функциональные сценарии. Согласовываем выбранный вариант.</p></div>
                  <div><span className="detail-label">03 / КОНЦЕПЦИЯ</span><h4>Образ и материалы</h4><p>Формируем визуальное направление интерьера: цвет, фактуры, отделка, мебель, освещение и ключевые детали. Утверждаем общую концепцию.</p></div>
                  <div><span className="detail-label">04 / ВИЗУАЛИЗАЦИИ</span><h4>Будущий интерьер</h4><p>Готовим 3D-визуализации основных помещений, чтобы оценить композицию, сочетания материалов, мебели и света до начала реализации.</p></div>
                  <div><span className="detail-label">05 / РАБОЧАЯ ДОКУМЕНТАЦИЯ</span><h4>Чертежи для реализации</h4><p>Разрабатываем необходимые планы и развертки: демонтаж и монтаж, электрика, освещение, сантехника, напольные покрытия, потолки, отделка и мебель — по составу конкретного объекта.</p></div>
                  <div><span className="detail-label">06 / СПЕЦИФИКАЦИИ</span><h4>Конкретные позиции</h4><p>Составляем ведомости отделочных материалов, мебели, освещения, сантехники и оборудования с артикулами и поставщиками там, где позиции определены проектом.</p></div>
                </div>
                <div className="service-result"><strong>Результат</strong><span>Согласованная концепция, визуализации, рабочие чертежи и спецификации, по которым можно планировать закупки и вести реализацию.</span></div>
              </div></div>
            </div>
            <div className={activeService === 1 ? 'service-item service-item--open' : 'service-item'}>
              <button className="service-row" onClick={() => setActiveService(activeService === 1 ? null : 1)} aria-expanded={activeService === 1}>
                <span>02</span><h3>Комплектация</h3><p>Подбор, согласование и организация закупок предметов и материалов.</p><ChevronDown size={19} />
              </button>
              <div className="service-detail"><div className="service-detail-inner">
                <p className="service-lead">Комплектация помогает перевести проект из чертежей и визуализаций в реальные предметы, материалы и поставки — без случайных замен и бесконечного самостоятельного поиска.</p>
                <div className="service-detail-grid">
                  <div><span className="detail-label">01 / ПОДБОР</span><h4>Поиск конкретных позиций</h4><p>Подбираем мебель, свет, сантехнику, отделочные материалы, двери, оборудование и декор в соответствии с утверждённым проектом и бюджетом.</p></div>
                  <div><span className="detail-label">02 / СОГЛАСОВАНИЕ</span><h4>Проверка решений</h4><p>Сверяем характеристики, размеры, отделки, наличие, сроки поставки и совместимость позиций между собой. Предлагаем альтернативы, если исходная позиция недоступна.</p></div>
                  <div><span className="detail-label">03 / СМЕТА И ЗАКАЗЫ</span><h4>Планирование закупок</h4><p>Формируем сводные таблицы с артикулами, поставщиками, ценами и сроками. Помогаем организовать заказы в согласованной последовательности.</p></div>
                  <div><span className="detail-label">04 / ПОСТАВКИ</span><h4>Координация</h4><p>Отслеживаем статусы заказов и согласуем график поставок с ходом работ на объекте. При необходимости координируем взаимодействие с поставщиками.</p></div>
                </div>
                <div className="service-result"><strong>Результат</strong><span>Согласованный перечень реальных товаров и материалов с понятными поставщиками, стоимостью, сроками и статусом закупок.</span></div>
              </div></div>
            </div>
            <div className={activeService === 2 ? 'service-item service-item--open' : 'service-item'}>
              <button className="service-row" onClick={() => setActiveService(activeService === 2 ? null : 2)} aria-expanded={activeService === 2}>
                <span>03</span><h3>Авторское сопровождение</h3><p>Участие в реализации и контроль соответствия работ проектным решениям.</p><ChevronDown size={19} />
              </button>
              <div className="service-detail"><div className="service-detail-inner">
                <p className="service-lead">Во время реализации я остаюсь на связи с объектом и командой, чтобы проект не расходился с тем, что было согласовано на этапе разработки.</p>
                <div className="service-detail-grid">
                  <div><span className="detail-label">01 / ВЫЕЗДЫ НА ОБЪЕКТ</span><h4>Работа на месте</h4><p>Проводим согласованные выезды для осмотра ключевых этапов, оценки соответствия видимых работ проекту и обсуждения возникающих вопросов.</p></div>
                  <div><span className="detail-label">02 / ПРОВЕРКА РЕШЕНИЙ</span><h4>Сверка с проектом</h4><p>Проверяем расположение перегородок, проёмов, электрики, освещения, сантехнических выводов, отделок и встроенных элементов в пределах проектных решений.</p></div>
                  <div><span className="detail-label">03 / ВОПРОСЫ И КОРРЕКТИРОВКИ</span><h4>Решения по ситуации</h4><p>Помогаем разбирать вопросы, которые появляются в ходе работ, предлагаем проектные корректировки и фиксируем изменения после согласования с заказчиком.</p></div>
                  <div><span className="detail-label">04 / ВЗАИМОДЕЙСТВИЕ</span><h4>Связь с подрядчиками</h4><p>Разъясняем проектные решения строителям и смежным специалистам, участвуем в обсуждении технических узлов и помогаем согласовать последовательность действий.</p></div>
                </div>
                <div className="service-result"><strong>Результат</strong><span>Авторское участие в реализации, своевременные проектные решения и снижение риска самовольных отступлений от согласованной концепции.</span></div>
              </div></div>
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-kicker"><span>06</span><span>СЛЕДУЮЩИЙ ШАГ</span></div>
          <div className="contact-content">
            <h2 className="motion-reveal motion-heading">Есть пространство?<br />Давайте <em>разберёмся.</em></h2>
            <div className="contact-bottom">
              <p>Расскажите о задаче — обсудим возможности, сроки и формат работы. Выберите удобный способ связи или напишите на почту — обсудим вашу задачу.</p>
              <a className="contact-button" href="https://t.me/Nickwqe" target="_blank" rel="noreferrer">Написать в Telegram <Send size={17} /></a>
              <div className="contact-links" aria-label="Другие способы связи">
                <a href="https://t.me/Nickwqe" target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={19} /><span>Telegram</span></a>
                <a href="https://wa.me/79246032650" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={19} /><span>WhatsApp</span></a>
                <a href="https://www.instagram.com/n_trapeznikof/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19} /><span>Instagram</span></a>
                <a href="mailto:trapeznikovdesign@mail.ru" aria-label="Электронная почта"><Mail size={19} /><span>E-mail</span></a>
              </div>
            </div>
          </div>
        </section>
      </main>
      {lightbox && <div className="portfolio-lightbox" role="dialog" aria-modal="true" aria-label="Просмотр галереи" onClick={() => setLightbox(null)}>
        <button className="portfolio-lightbox-close" onClick={() => setLightbox(null)} aria-label="Закрыть просмотр">×</button>
        <button className="portfolio-lightbox-nav portfolio-lightbox-prev" onClick={event => { event.stopPropagation(); setLightbox(current => current ? { ...current, index: (current.index - 1 + current.images.length) % current.images.length } : current) }} aria-label="Предыдущая фотография">‹</button>
        <img key={lightbox.index} src={lightbox.images[lightbox.index].src} alt={lightbox.images[lightbox.index].alt} onClick={event => event.stopPropagation()} />
        <button className="portfolio-lightbox-nav portfolio-lightbox-next" onClick={event => { event.stopPropagation(); setLightbox(current => current ? { ...current, index: (current.index + 1) % current.images.length } : current) }} aria-label="Следующая фотография">›</button>
        <span className="portfolio-lightbox-counter">{String(lightbox.index + 1).padStart(2,'0')} / {String(lightbox.images.length).padStart(2,'0')}</span>
      </div>}

      <footer className="footer">
        <a className="brand" href="#top"><span className="brand-mark">Т<span>.</span></span><span className="brand-caption">TRAPEZNIKOV<br />DESIGN</span></a>
        <span>© 2026 НИКИТА ТРАПЕЗНИКОВ</span>
        <a href="#top">НАВЕРХ ↑</a>
      </footer>
    </div>
  )
}

export default App