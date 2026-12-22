import { useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Menu, X, Instagram, Send, MessageCircle, Mail, ChevronDown } from 'lucide-react'

const portfolioGroups = [
  { id: 0, title: 'Жилые пространства', subtitle: 'АПАРТАМЕНТЫ · ЗАГОРОДНЫЕ ДОМА', categories: [0, 1] },
  { id: 1, title: 'Коммерческие помещения', subtitle: 'ОФИСЫ · РЕСТОРАНЫ · RETAIL', categories: [2, 3, 4] },
  { id: 2, title: 'Другое', subtitle: 'СПЕЦИАЛЬНЫЕ И НЕСТАНДАРТНЫЕ ПРОЕКТЫ', categories: [5] },
]

const portfolioDefaults: { id: string; category: number; title: string; location: string; area: string; format: string; brief: string; concept: string; features: string; cover: string; gallery: string[]; year?: string; status?: string }[] = [
  {
    id: 'irkutsk-2025', category: 1, title: 'Ритм', location: 'Иркутск',
    year: '2025', status: 'В реализации', area: '', format: 'Загородный дом · Визуализации',
    brief: 'Объединить кухню, столовую и гостиную, сохранив у каждой зоны свой характер.',
    concept: 'Линия лестницы продолжается в вертикалях деревянных реек. На их фоне светлый камень каминной стены выделяет центр гостиной.',
    features: 'Дневные и вечерние ракурсы показывают, как меняется интерьер при свете подвесов и встроенной подсветки.',
    cover: '/portfolio/irkutsk/2-day.webp',
    gallery: [2, 1, 5, 6, 3, 4, 8, 10, 9, 7].flatMap(n =>
      (n === 8 ? ['day'] : ['day', 'night']).map(light => `/portfolio/irkutsk/${n}-${light}.webp`)),
  },
  {
    id: 'irkutsk-istoki-2026', category: 0, title: 'Истоки', location: 'Иркутск',
    year: '2026', status: 'В реализации', area: '75 м²', format: 'Квартира · Визуализации',
    brief: 'Создать спокойное жилое пространство с общей кухней-гостиной, отдельным кабинетом и приватной зоной.',
    concept: 'Мягкая пластика форм, природные фактуры дерева и камня, тёплая нейтральная палитра и деликатный свет.',
    features: 'Органические рельефы, выразительные деревянные акценты, скрытая подсветка и продуманное хранение.',
    cover: '/portfolio/istoki/living-01-day.webp',
    gallery: [
      '/portfolio/istoki/living-01-day.webp',
      '/portfolio/istoki/living-02-day.webp',
      '/portfolio/istoki/living-02-night.webp',
      '/portfolio/istoki/living-05-kitchen-day.webp',
      '/portfolio/istoki/living-03-day.webp',
      '/portfolio/istoki/living-04-day.webp',
      '/portfolio/istoki/living-detail-table-day.webp',
      '/portfolio/istoki/living-06-tv-day.webp',
      '/portfolio/istoki/living-detail-tree-day.webp',
      '/portfolio/istoki/living-07-entry-day.webp',
      '/portfolio/istoki/living-09-entrance-day.webp',
      '/portfolio/istoki/living-08-storage-day.webp',
      '/portfolio/istoki/living-08-storage-open-day.webp',
      '/portfolio/istoki/hall-01-day.webp',
      '/portfolio/istoki/hall-02-day.webp',
      '/portfolio/istoki/bedroom-02-day.webp',
      '/portfolio/istoki/bedroom-01-day.webp',
      '/portfolio/istoki/bedroom-01-night.webp',
      '/portfolio/istoki/bedroom-detail-nightstand-day.webp',
      '/portfolio/istoki/bedroom-04-day.webp',
      '/portfolio/istoki/bedroom-03-day.webp',
      '/portfolio/istoki/wardrobe-01.webp',
      '/portfolio/istoki/wardrobe-02.webp',
      '/portfolio/istoki/wardrobe-03.webp',
      '/portfolio/istoki/office-01-day.webp',
      '/portfolio/istoki/office-01-alternate-day.webp',
      '/portfolio/istoki/office-02-day.webp',
      '/portfolio/istoki/office-02-alternate-day.webp',
      '/portfolio/istoki/office-02-night.webp',
      '/portfolio/istoki/office-detail-desk-day.webp',
      '/portfolio/istoki/office-03-tv-day.webp',
      '/portfolio/istoki/bath-guest-toilet-day.webp',
      '/portfolio/istoki/bath-01-day.webp',
      '/portfolio/istoki/bath-guest-door-day.webp',
      '/portfolio/istoki/bath-02-glass-day.webp',
      '/portfolio/istoki/bath-02-night.webp',
      '/portfolio/istoki/bath-03-day.webp',
      '/portfolio/istoki/bath-03-night.webp',
      '/portfolio/istoki/bath-detail-sink-day.webp',
    ],
  },
  {
    id: 'irkutsk-terracotta', category: 0, title: 'Терракота', location: 'Иркутск, ЖК «Виктори Парк»',
    status: 'В реализации', area: '40 м²', format: 'Квартира · Визуализации',
    brief: 'Создать компактную и комфортную квартиру для посуточной аренды с выразительным интерьером и отдельной спальней.',
    concept: 'Терракотовые и оливковые акценты на тёплом нейтральном фоне, древесные и каменные фактуры, классические молдинги и мягкая подсветка.',
    features: 'Объединённая кухня-гостиная, продуманное хранение, зеркальные фасады и разные сценарии освещения. Компактный санузел с душевой за стеклянной перегородкой.',
    cover: '/portfolio/terracotta/01.webp',
    gallery: [1, 10, 11, 4, 5, 6, 7, 13, 2, 9, 3, 8, 14, 16, 17, 19, 15, 18, 20, 23, 21, 24, 22].map(n => '/portfolio/terracotta/' + String(n).padStart(2, '0') + '.webp'),
  },
  {
    id: 'arshan-forest-2026', category: 1, title: 'Сильва', location: 'Улан-Удэ, пос. Аршан',
    year: '2026', status: 'В реализации', area: '78 м²', format: 'Загородный дом · Визуализации',
    brief: 'Оформить кухню-гостиную, прихожую, коридор с лестницей и санузел загородного дома. Общая площадь проектируемых помещений — 78 м².',
    concept: 'Перенести природные мотивы в интерьер: скальный рельеф, живописные древесные фактуры, оттенки мха и мягкий свет сочетаются с чистой геометрией современной архитектуры.',
    features: 'Объёмное панно из дерева, ствол-колонна со световыми прожилками, скульптурный металлический столик, детали в форме ветвей и встроенное хранение.',
    cover: '/portfolio/arshan/01.webp',
    gallery: Array.from({ length: 19 }, (_, i) => '/portfolio/arshan/' + String(i + 1).padStart(2, '0') + '.webp'),
  },
  {
    id: 'irkutsk-prisma', category: 0, title: 'Призма', location: 'Иркутск',
    status: 'В реализации', area: '57 м²', format: 'Квартира · Визуализации',
    brief: 'Создать выразительный интерьер в условиях ограниченного бюджета, сохранив согласованную планировку, существующие выводы электрики и освещения, а также интегрировав ранее выбранный кухонный гарнитур.',
    concept: 'Цвет подчинён назначению комнаты: светлая кухня-гостиная с горчичными и оливковыми акцентами задаёт энергичный настрой, лесные оттенки спальни располагают к отдыху, глубокий синий цвет кабинета формирует атмосферу сосредоточенности. В санузле повторяется плитка кухонного фартука.',
    features: 'Индивидуальный характер интерьера сформирован преимущественно из доступных серийных решений, в том числе с маркетплейсов, без увеличения бюджета. Проект согласован заказчиком, отделочные работы на завершающем этапе.',
    cover: '/portfolio/prisma/01.webp',
    gallery: Array.from({ length: 20 }, (_, i) => '/portfolio/prisma/' + String(i + 1).padStart(2, '0') + '.webp'),
  },
  {
    id: 'aprelevka-2026', category: 1, title: 'Каприччио', location: 'Москва, «Апрелевка Парк»',
    year: '2026', status: 'В реализации', area: '267 м²', format: 'Загородный дом · 3D-визуализации',
    brief: 'Разработать и визуализировать концепцию интерьера в рамках ограниченного бюджета. Заказчикам нравилась планировка, которую они уже согласовали с архитектором, и они попросили сохранить её без изменений.',
    concept: 'Современная классика с элементами эклектики. В столовой строгий ритм деревянных панелей оттеняет плавный изгиб люстры. Винный цвет обивки барных стульев повторяется в панно над камином в двусветной гостиной.',
    features: 'Из прихожей открывается вид на столовую. Чтобы сохранить эту перспективу, двери встроены в плоскость деревянных панелей. За одной из них скрывается ярко-жёлтая гардеробная. В санузле скрытую дверь маскирует лесной пейзаж, который продолжается со стены на полотно.',
    cover: '/portfolio/aprelevka/01.webp',
    gallery: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 40, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 41, 42, 43, 44, 45].map(n => '/portfolio/aprelevka/' + String(n).padStart(2, '0') + ([13, 16].includes(n) ? '.jpg' : '.webp')),
  },
  {
    id: 'kit-i-vishnya', category: 0, title: 'Кит и вишня', location: 'Иркутск',
    year: '2024', status: 'Реализован', area: '47 м²', format: 'Квартира · Визуализации',
    brief: 'На 47 м² нужно было разместить две отдельные спальни для мамы и сына, большую гардеробную, прихожую и удобный санузел. Особое пожелание хозяйки — просторная кухня-гостиная с большой рабочей поверхностью. При этом важно было удержать расходы в рамках бюджета.',
    concept: 'Мама и сын любят яркие цвета. Хотелось, чтобы дома было светло и с самого утра появлялся заряд бодрости. В кухне-гостиной я соединил розовые фасады, оливковые шторы и вишнёвый диван. А над кроватью в детской плывут киты. Так у проекта появилось название «Кит и вишня».',
    features: 'При спальне хозяйки устроили отдельную гардеробную. Зеркальные двери отражают свет из окна и визуально расширяют комнату. В детской кровать подняли на второй ярус, чтобы внизу поместился диван. В лестницу встроили полки для книг и игрушек. На кухне варочную панель вынесли на полуостров, освободив столешницу у окна. Квартиру реализовали по чертежам, сохранив исходную концепцию.',
    cover: '/portfolio/kit-i-vishnya/18.webp',
    gallery: [18, 13, 17, 14, 19, 8, 12, 16, 15, 4, 3, 2, 1, 6, 11, 10, 9, 5, 7].map(n => '/portfolio/kit-i-vishnya/' + String(n).padStart(2, '0') + '.webp'),
  },
  {
    id: 'vedomosti-2026', category: 2, title: 'Переговорная «Ведомости»', location: 'Москва',
    year: '2026', status: 'Реализован', area: '', format: 'Визуализации',
    brief: 'Организовать за одним столом рабочие встречи и презентации, оставив у окна место для беседы вдвоём.',
    concept: 'Терракотовая обивка кресел и светлое дерево смягчают строгую геометрию потолка и светильников.',
    features: 'Экран для презентаций, поверхность для записей и встроенный стеллаж с подсветкой.',
    cover: '/portfolio/vedomosti/1.webp',
    gallery: [1, 2, 6, 5, 4, 7, 8, 3].map(n => `/portfolio/vedomosti/${n}.webp`),
  },
  {
    id: 'bodraya-smena', category: 2, title: 'Бодрая смена', location: 'Офис на мансарде',
    year: '2025', status: 'В реализации', area: '20 м²', format: '4 рабочих места · Визуализации',
    brief: 'В мансарде пищевого производства нужно было устроить офис для директора и трёх сотрудников. На 20 м² предстояло отделить рабочие места от зоны отдыха и найти уголок для кофе. Всю мебель заказчик просил подобрать из готовых моделей в одном стиле.',
    concept: 'Расстановку подсказал скат крыши. В высокой части мансарды я разместил рабочие столы и оставил проходы, а под низким скатом поставил диван. Здесь владелец может отдохнуть и при необходимости остаться на ночь. Чтобы за работой было легче взбодриться, я выбрал контрастную палитру. У столов солнечно-жёлтый соседствует с густым зелёным, а в зоне отдыха оранжевый диван выделяется на фоне тёмно-бирюзовой стены.',
    features: 'Столы, тумбы и шкафы я подбирал по размерам как единый комплект. Для кофемашины и чайника подошёл невысокий комод под треугольным окном. Удалось уложиться примерно в 250 000 ₽. В эту сумму вошли напольное покрытие, покраска стен, обновление потолка, освещение, мебель и техника.',
    cover: '/portfolio/bodraya-smena/4.webp',
    gallery: [4, 2, 5, 3, 7, 1, 6].map(n => '/portfolio/bodraya-smena/' + n + '.webp'),
  },
  {
    id: 'eco-transport', category: 5, title: 'Автосервис «Экотранспорт»', location: 'Иркутск',
    year: '2023', status: 'Проект', area: '', format: 'Интерьер · Фирменный стиль',
    brief: 'Внутри ремонтного цеха нужно было разместить двухэтажный офис, разделить потоки клиентов и мастеров и передать в интерьере экологическую тему, заложенную в названии сервиса.',
    concept: 'На первом этаже я отделил зону ожидания от мастерской стеклянными перегородками. Из кресла видно, как идёт ремонт автомобиля. У стойки приёма можно оформить заказ и купить расходные материалы. Для запасов я предусмотрел отдельный склад. На втором этаже разместил кабинет руководителя с зоной отдыха и выходом на внутренний балкон. Отсюда можно увидеть, что происходит в цехе, и поговорить с мастером, не спускаясь вниз.',
    features: 'В клиентской зоне я соединил рельефную поверхность обожжённой древесины со светлыми деревянными рейками и вертикальным озеленением. Для «Экотранспорта» разработал логотип и брендбук. Зелёная вывеска над офисом видна из цеха, а у стойки приёма тот же знак повторяется в меньшем масштабе.',
    cover: '/portfolio/eco-transport/09.webp',
    gallery: [9, 14, 6, 11, 2, 13, 7, 10, 12, 3, 4, 8, 5, 1].map(n => '/portfolio/eco-transport/' + String(n).padStart(2, '0') + '.webp'),
  },
]

function projectImage(key: string) {
  return key.startsWith('/portfolio/') || key.startsWith('http') ? key : `/media/${key}`
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeService, setActiveService] = useState<number | null>(null)
  const [activeProject, setActiveProject] = useState<number | null>(null)
  const [lightbox, setLightbox] = useState<{ images: { src: string; alt: string }[]; index: number } | null>(null)
  const [directDelivery, setDirectDelivery] = useState(false)
  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/project-request', { signal: controller.signal, cache: 'no-store' })
      .then(response => response.ok ? response.json() : null)
      .then(result => { if (!controller.signal.aborted) setDirectDelivery(result?.enabled === true) })
      .catch(() => {})
    return () => controller.abort()
  }, [])
  const [mailDraft, setMailDraft] = useState('')
  const [formError, setFormError] = useState('')
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [cmsPortfolioCases, setCmsPortfolioCases] = useState<typeof portfolioDefaults | null>(null)
  const [detail, setDetail] = useState<(typeof portfolioDefaults)[number] | null>(null)
  const modal = useRef<HTMLDialogElement>(null)
  const swipe = useRef<number | null>(null)
  const showing = Boolean(detail || lightbox)
  useEffect(() => {
    const dialog = modal.current
    if (!showing || !dialog) return
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialog.showModal()
    return () => { dialog.close(); document.body.style.overflow = overflow }
  }, [showing])
  useEffect(() => {
    if (lightbox) modal.current?.querySelector('[aria-current="true"]')?.scrollIntoView({block:'nearest',inline:'nearest'})
  }, [lightbox])

  useEffect(() => {
    let cancelled = false
    fetch('/api/projects')
      .then(response => response.ok ? response.json() : Promise.reject(new Error('CMS unavailable')))
      .then(data => {
        if (cancelled || data.setupRequired) return
        const categoryIds: Record<string, number> = { 'Жилые пространства': 0, 'Коммерческие помещения': 2, 'Другое': 5 }
        const items = (Array.isArray(data.projects) ? data.projects : []).map((project: any) => {
          let gallery: string[] = []
          try { gallery = JSON.parse(project.gallery_json || '[]') } catch { gallery = [] }
          return { id: project.id, category: categoryIds[project.category] ?? 5, title: project.title, location: project.location || '', area: project.area || '', format: project.format || '', brief: project.brief || project.description || '', concept: project.concept || '', features: project.features || '', cover: project.cover_key || gallery[0] || '', gallery, year: String(project.design_year || ''), status: project.status || '' }
        })
        setCmsPortfolioCases(items)
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [])

  const portfolioCases = [...(cmsPortfolioCases ?? []), ...portfolioDefaults.filter(item =>
    !cmsPortfolioCases?.some(p => p.id === item.id || (p.title === item.title && p.location === item.location))
  )]
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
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
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightbox(null)
      if (event.key === 'ArrowRight') setLightbox(current => current ? { ...current, index: (current.index + 1) % current.images.length } : current)
      if (event.key === 'ArrowLeft') setLightbox(current => current ? { ...current, index: (current.index - 1 + current.images.length) % current.images.length } : current)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [lightbox])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <header className={scrolled ? 'header header--scrolled' : 'header'}>
        <a className="brand brand--header" href="#top" onClick={closeMenu} aria-label="TRAPEZNIKOV — на главную">
          <img className="brand-symbol" src="/brand-logo.svg" alt="" />
          <span className="brand-wordmark">TRAPEZNIKOV</span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <nav className={menuOpen ? 'nav nav--open' : 'nav'}>
          <a href="#projects" onClick={closeMenu}>Портфолио</a>
          <a href="#process" onClick={closeMenu}>Этапы</a>
          <a href="#services" onClick={closeMenu}>Услуги</a>
          <a href="#about" onClick={closeMenu}>Об авторе</a>
          <a href="#contact" onClick={closeMenu}>Контакты</a>
        </nav>
        <a className="header-contact" href="#contact">Обсудить проект <ArrowUpRight size={14} /></a>
      </header>

      <main id="top">
        <div className="site-ornaments" aria-hidden="true"><span className="ornament ornament-ring" /><span className="ornament ornament-square" /><span className="ornament ornament-triangle" /><span className="ornament ornament-line" /><span className="ornament ornament-ring ornament-ring-small" /><span className="ornament ornament-cross" /><span className="ornament ornament-square ornament-square-small" /><span className="ornament ornament-diamond" /><span className="ornament ornament-dot" /><span className="ornament ornament-triangle ornament-triangle-large" /><span className="ornament ornament-cross ornament-cross-large" /><span className="ornament ornament-ring ornament-ring-mid" /><span className="ornament ornament-line ornament-line-short" /></div>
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

        <section className="projects section-pad" id="projects">
          <div className="section-heading">
            <div className="section-kicker"><span>02</span><span>ПОРТФОЛИО</span></div>
            <p>Разные задачи.<br />Разные масштабы. Один подход к деталям.</p>
          </div>
          <div className="portfolio-switcher" role="group" aria-label="Категории портфолио">
              {portfolioGroups.map((group, index) => (
                <button className={activeProject === group.id ? 'portfolio-filter portfolio-filter--active' : 'portfolio-filter'} key={group.id}
                  onClick={() => { setActiveProject(activeProject === group.id ? null : group.id) }}
                  aria-expanded={activeProject === group.id}>
                  <span className="portfolio-filter-number">0{index + 1}</span>
                  <span className="portfolio-filter-copy"><strong>{group.title}</strong><small>{group.subtitle}</small></span>
                  <span className="portfolio-filter-icon">{activeProject === group.id ? '−' : '+'}</span>
                </button>
              ))}
            </div>
            {activeProject !== null && <div className="case-list" key={activeProject}>
              <div className="case-list-heading"><span>РАЗДЕЛ / {portfolioGroups[activeProject].title.toUpperCase()}</span><span>{portfolioCases.filter(item => portfolioGroups[activeProject].categories.includes(item.category)).length.toString().padStart(2, '0')}</span></div>
              {portfolioCases.filter(item => portfolioGroups[activeProject].categories.includes(item.category)).length === 0 && <p className="portfolio-empty">Проекты этого раздела готовятся к публикации.</p>}
              <div className="work-grid">
                {portfolioCases.filter(item => portfolioGroups[activeProject].categories.includes(item.category)).map(item => {
                  const images = (item.gallery.length ? item.gallery : [item.cover]).filter(Boolean).map((photo, i) => ({
                    src: projectImage(photo), alt: item.title + ' — ракурс ' + (i + 1)
                  }))
                  const view = () => {
                    setLightbox({images, index:0})
                    window.dispatchEvent(new CustomEvent('td-gallery', { detail: item.title }))
                  }
                  return <article className="work-card" key={item.id}>
                    <button className="work-cover" disabled={!images.length} onClick={view} aria-label={'Смотреть проект «' + item.title + '»'}>
                      {images.length > 0 && <img src={item.cover ? projectImage(item.cover) : images[0].src} alt={item.title} loading="lazy" />}
                    </button>
                    <div className="work-title"><h3>{item.title}</h3><span>{item.area}</span></div>
                    <p>{item.location}</p>
                    <p>{item.format}</p>
                    <div className="work-status">{[item.year, item.status].filter(Boolean).join(' · ')}</div>
                    <div className="work-actions">
                      <button disabled={!images.length} aria-haspopup="dialog" onClick={view}>Открыть галерею</button>
                      <button disabled={!(item.brief || item.concept || item.features)} aria-haspopup="dialog" onClick={() => setDetail(item)}>Открыть описание</button>
                    </div>
                  </article>
                })}
              </div>
            </div>}
          <div className="projects-footnote"><span aria-hidden="true" /><span>ВЫБЕРИТЕ КАТЕГОРИЮ ПРОЕКТОВ</span></div>
        </section>

        <section className="statement">
          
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
              <span className="process-number">01
                <svg className="process-icon" aria-hidden="true" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round">
                  <path d="M4 5H30V21H16L9 27V21H4Z M10 11H24 M10 15H19 M34 14H40V31H36V38L27 31H18V25"/>
                </svg>
              </span>
              <div className="process-step-title"><span>СТАРТ / ПОГРУЖЕНИЕ</span><h3>Знакомство и анализ</h3></div>
              <p>Обсуждаем задачу, образ жизни или формат бизнеса, пожелания, бюджетные ориентиры и сроки. Изучаем план объекта, исходные данные, ограничения и потенциал пространства.</p>
              <span className="process-output"><b>На выходе</b> — согласованное техническое задание и понимание объёма работ.</span>
            </article>
            <article className="process-step motion-reveal">
              <span className="process-number">02
                <svg className="process-icon" aria-hidden="true" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round">
                  <path d="M17 39H5V5H39V39H27 M5 20H13 M19 20H25V5 M25 20H32 M25 27V39 M17 39V29 A10 10 0 0 1 27 39"/>
                </svg>
              </span>
              <div className="process-step-title"><span>ПРОСТРАНСТВО / ЛОГИКА</span><h3>Планировочное решение</h3></div>
              <p>Разрабатываем варианты зонирования, расстановки мебели и оборудования, маршрутов движения и систем хранения. Проверяем, как пространство будет работать в повседневных сценариях.</p>
              <span className="process-output"><b>На выходе</b> — выбранная и согласованная планировка.</span>
            </article>
            <article className="process-step motion-reveal">
              <span className="process-number">03
                <svg className="process-icon" aria-hidden="true" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round">
                  <path d="M5 39V17A12 12 0 0 1 29 17V39Z M12 39V18A5 5 0 0 1 22 18V39 M20 39L31 21L41 39Z M38 10A5 5 0 1 1 28 10A5 5 0 1 1 38 10Z"/>
                </svg>
              </span>
              <div className="process-step-title"><span>ИДЕЯ / ОБРАЗ</span><h3>Концепция интерьера</h3></div>
              <p>Определяем характер будущего интерьера: композицию, цвет, материалы, фактуры, мебель, свет и ключевые детали. Решения собираются в единую систему, а не в набор эффектных приёмов.</p>
              <span className="process-output"><b>На выходе</b> — утверждённая концепция и основные спецификации.</span>
            </article>
            <article className="process-step motion-reveal">
              <span className="process-number">04
                <svg className="process-icon" aria-hidden="true" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round">
                  <path d="M22 3L40 13V32L22 42L4 32V13Z M4 13L22 23L40 13 M22 23V42 M13 8L31 18V27L22 32 M31 27L40 32"/>
                </svg>
              </span>
              <div className="process-step-title"><span>ВИЗУАЛИЗАЦИЯ / ПРОВЕРКА</span><h3>Объём и атмосфера</h3></div>
              <p>Готовим визуализации ключевых помещений, чтобы оценить пропорции, сочетания материалов, мебели и освещения до начала строительных работ.</p>
              <span className="process-output"><b>На выходе</b> — согласованный визуальный образ помещений.</span>
            </article>
            <article className="process-step motion-reveal">
              <span className="process-number">05
                <svg className="process-icon" aria-hidden="true" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round">
                  <path d="M5 39V6L38 39Z M11 33V21L23 33Z M5 16H8 M5 22H8 M5 28H8 M19 8L35 24L40 25L39 20L23 4Z M23 12L27 8"/>
                </svg>
              </span>
              <div className="process-step-title"><span>ДОКУМЕНТАЦИЯ / ТОЧНОСТЬ</span><h3>Рабочий проект</h3></div>
              <p>Разрабатываем комплект чертежей по составу объекта: демонтаж и монтаж, электрика, освещение, сантехника, отделка, потолки, напольные покрытия, мебель и необходимые узлы.</p>
              <span className="process-output"><b>На выходе</b> — документация для расчёта и выполнения работ.</span>
            </article>
            <article className="process-step motion-reveal">
              <span className="process-number">06
                <svg className="process-icon" aria-hidden="true" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" strokeLinecap="round">
                  <path d="M10 20V10Q10 5 15 5H29Q34 5 34 10V20 M12 25V20A4 4 0 0 0 4 20V30Q4 34 8 34H36Q40 34 40 30V20A4 4 0 0 0 32 20V25Z M10 34L8 40 M34 34L36 40 M12 25H32"/>
                </svg>
              </span>
              <div className="process-step-title"><span>КОМПЛЕКТАЦИЯ / РЕАЛИЗАЦИЯ</span><h3>Переход к воплощению</h3></div>
              <p>Формируем ведомости с конкретными позициями и поставщиками. По отдельному согласованию подключаем комплектацию и авторское сопровождение, помогаем разбирать вопросы, возникающие на объекте.</p>
              <span className="process-output"><b>На выходе</b> — понятная база для закупок и последовательной реализации.</span>
            </article>
          </div>
          <div className="process-bottom">
            <p>Ключевые решения согласуются с заказчиком поэтапно. Состав и глубина каждого этапа определяются задачей и фиксируются до начала работы.</p>
            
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
          <div className="section-kicker"><span>05</span><span>ОБ АВТОРЕ / ПОДХОД</span></div>
          <div className="about-content about-content--portrait">
            <figure className="about-portrait motion-reveal">
              <img src="/nikita-trapeznikov.webp" alt="Никита Трапезников — дизайнер интерьера" loading="lazy" />
              <figcaption><span>НИКИТА ТРАПЕЗНИКОВ</span><span>INDEPENDENT INTERIOR DESIGNER</span></figcaption>
            </figure>
            <div className="about-editorial">
              <h2 className="motion-reveal motion-heading">Не работаю<br />по одному<br /><em>сценарию.</em></h2>
              <div className="about-copy">
                <p className="about-author-role">НИКИТА ТРАПЕЗНИКОВ / ДИЗАЙНЕР ИНТЕРЬЕРА</p>
                <p>Я — Никита Трапезников, независимый дизайнер интерьера. Работаю с частными и общественными пространствами: от квартир и загородных домов до офисов и общественных интерьеров.</p>
                <p>Моя работа начинается не с выбора стиля, а с понимания человека, пространства и задачи. Мне важно, чтобы интерьер был не иллюстрацией модного направления, а точным ответом на конкретный образ жизни, привычки и контекст места.</p>
                <p>Я веду проект от первых планировочных решений до рабочей документации. В зависимости от состава задачи к отдельным этапам могут подключаться профильные специалисты — при этом общая логика и авторская концепция остаются цельными.</p>
                <div className="about-facts"><span>01 — ФУНКЦИЯ</span><span>02 — ХАРАКТЕР</span><span>03 — ТОЧНОСТЬ</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact section-pad" id="contact">
          <div className="section-kicker"><span>06</span><span>СЛЕДУЮЩИЙ ШАГ</span></div>
          <div className="contact-content">
            <h2 className="motion-reveal motion-heading">Есть пространство?<br />Давайте <em>разберёмся.</em></h2>
            <div className="contact-intro">
              <p>Расскажите немного о задаче. Этого достаточно, чтобы понять контекст и предложить подходящий формат работы.</p>
              <span>01 — ЗАПОЛНИТЕ ФОРМУ<br />02 — Я СВЯЖУСЬ С ВАМИ</span>
            </div>
            <form className="project-form ym-hide-content" aria-label="Заявка на дизайн-проект интерьера" onInput={() => { setMailDraft(''); if (formStatus === 'success') setFormStatus('idle') }} onSubmit={async (event) => {
              event.preventDefault()
              if (formStatus === 'sending' || formStatus === 'success') return
              const form = event.currentTarget
              const submitter = (event.nativeEvent as SubmitEvent).submitter
              if (!directDelivery || submitter?.getAttribute('value') === 'email') {
                const data = new FormData(form)
                const body = [
                  ['Имя', 'name'], ['Контакт', 'contact'], ['Тип объекта', 'object_type'],
                  ['Город', 'city'], ['Площадь, м²', 'area'], ['Формат', 'service'],
                  ['Задача', 'message'], ['Согласие', 'consent']
                ].map(([label, key]) => label + ': ' + (data.get(key) || '—')).join('\r\n')
                setMailDraft(body)
                window.location.href = 'mailto:trapeznikovdesign@mail.ru?subject=' +
                  encodeURIComponent('Заявка на дизайн-проект') + '&body=' + encodeURIComponent(body)
                return
              }
              setMailDraft('')
              setFormStatus('sending')
              const controller = new AbortController()
              const timeout = window.setTimeout(() => controller.abort(), 35000)
              try {
                const data = new FormData(form)
                const fields: Record<string, string> = {}
                data.forEach((value, key) => {
                  if (typeof value === 'string') fields[key] = value.trim()
                })
                const response = await fetch('/api/project-request', {
                  method: 'POST',
                  headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
                  body: JSON.stringify(fields),
                  signal: controller.signal,
                })
                const result = await response.json()
                if (!response.ok || !(result.success === true || result.success === 'true')) {
                  setFormError(response.status === 504 ? 'Сервис не ответил вовремя.' :
                    response.status === 400 || response.status === 413 ? 'Проверьте обязательные поля и длину сообщения.' :
                    'Сервис не подтвердил приём заявки.')
                  setFormStatus('error')
                  return
                }
              } catch {
                setFormError(controller.signal.aborted ? 'Время ожидания истекло.' : 'Не удалось получить ответ сайта.')
                setFormStatus('error')
                return
              } finally {
                window.clearTimeout(timeout)
              }
              setFormStatus('success')
              form.reset()
              window.dispatchEvent(new Event('td-lead'))
            }}>
              <div className="form-honey" aria-hidden="true">
                <label>Не заполняйте это поле<input className="ym-disable-keys" type="text" name="_honey" tabIndex={-1} autoComplete="off" /></label>
              </div>
              <div className="form-grid">
                <label className="form-field">
                  <span>ТИП ОБЪЕКТА <i>*</i></span>
                  <select className="ym-disable-keys" name="object_type" required defaultValue="">
                    <option value="" disabled>Выберите тип объекта</option>
                    <option>Квартира</option>
                    <option>Загородный дом</option>
                    <option>Офис</option>
                    <option>Ресторан / кафе</option>
                    <option>Бутик / магазин</option>
                    <option>Другое</option>
                  </select>
                </label>
                <label className="form-field">
                  <span>ГОРОД <i>*</i></span>
                  <input className="ym-disable-keys" type="text" name="city" placeholder="Например, Москва" autoComplete="address-level2" required />
                </label>
                <label className="form-field">
                  <span>ПЛОЩАДЬ, М²</span>
                  <input className="ym-disable-keys" type="number" name="area" placeholder="Если известна" min="1" max="100000" />
                </label>
                <label className="form-field">
                  <span>ФОРМАТ РАБОТЫ</span>
                  <select className="ym-disable-keys" name="service" defaultValue="Пока не определился">
                    <option>Дизайн-проект</option>
                    <option>Комплектация</option>
                    <option>Авторское сопровождение</option>
                    <option>Комплексная работа</option>
                    <option>Пока не определился</option>
                  </select>
                </label>
                <label className="form-field">
                  <span>ВАШЕ ИМЯ <i>*</i></span>
                  <input className="ym-disable-keys" type="text" name="name" placeholder="Как к вам обращаться" autoComplete="name" required />
                </label>
                <label className="form-field">
                  <span>КОНТАКТ ДЛЯ СВЯЗИ <i>*</i></span>
                  <input className="ym-disable-keys" type="text" name="contact" placeholder="Телефон, @Telegram или e-mail" autoComplete="off" required />
                </label>
                <label className="form-field form-field--wide">
                  <span>НЕСКОЛЬКО СЛОВ О ЗАДАЧЕ</span>
                  <textarea className="ym-disable-keys" name="message" maxLength={5000} rows={4} placeholder="Что планируете создать или изменить? Можно описать своими словами." />
                </label>
              </div>
              <style>{`
                @keyframes td-request-confirm { from { opacity: 0; transform: translateY(8px) scale(.98); } to { opacity: 1; transform: translateY(0) scale(1); } }
                .td-request-confirm { width: 100%; box-sizing: border-box; border: 1px solid #e97805; border-radius: 12px; padding: 22px 16px; text-align: center; display: grid; justify-items: center; gap: 8px; animation: td-request-confirm .55s ease-out both; }
                @media (prefers-reduced-motion: reduce) { .td-request-confirm { animation: none; } }
              `}</style>
              {formStatus === 'success' ? <div className="form-submit-row">
                <div className="td-request-confirm" role="status" aria-live="polite">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="#e97805" strokeWidth="1.6" aria-hidden="true"><circle cx="16" cy="16" r="14" /><path d="m9 16 5 5 9-10" strokeLinecap="round" strokeLinejoin="round" /></svg>
                  <strong>Спасибо! Заявка отправлена.</strong>
                  <span>Я свяжусь с вами.</span>
                </div>
              </div> : (
              <div className="form-submit-row">
                <label className="form-consent">
                  <input className="ym-disable-keys" type="checkbox" name="consent" value="Согласен на обработку данных для ответа на обращение" required />
                  <span>Согласен на обработку указанных данных для ответа на обращение.</span>
                </label>
                <button className="contact-button form-submit" type="submit" disabled={formStatus === 'sending'}>
                  {formStatus === 'sending' ? 'Отправляем…' : directDelivery ? 'Отправить заявку' : 'Открыть заявку в почте'} <Send size={16} />
                </button>
              </div>
              )}
              <p className={formStatus === 'success' ? 'form-feedback is-success' : formStatus === 'error' ? 'form-feedback is-error' : 'form-feedback'} role="status" aria-live="polite">
                {formStatus === 'error' ? <>{formError} Данные остались в форме. Напишите на <a href="mailto:trapeznikovdesign@mail.ru"><u>trapeznikovdesign@mail.ru</u></a> или в <a href="https://t.me/Nickwqe" target="_blank" rel="noreferrer"><u>Telegram</u></a>.</> : formStatus === 'sending' ? 'Заявка отправляется…' : ''}
              </p>
              {formStatus !== 'success' && <div style={{ marginTop: 16, lineHeight: 1.5 }}>
                {directDelivery && <button type="submit" value="email" disabled={formStatus === 'sending'} style={{ background: 'transparent', border: 0, padding: '8px 0', color: 'inherit', font: 'inherit', textDecoration: 'underline', cursor: 'pointer' }}>
                  Открыть заявку в почте
                </button>}
                <div style={{ fontSize: 14 }}>{!directDelivery && 'Для отправки откроется почта. '}Проверьте письмо и нажмите «Отправить» в почтовом приложении.</div>
                {mailDraft && <label style={{ display: 'block', marginTop: 12 }}>
                  Если почта не открылась, скопируйте текст и отправьте на trapeznikovdesign@mail.ru
                  <textarea className="ym-disable-keys" readOnly rows={8} style={{ width: '100%', fontSize: 16 }} value={mailDraft} onFocus={e => e.currentTarget.select()} />
                </label>}
              </div>}
            </form>
            <div className="contact-alternatives">
              <span>ИЛИ СВЯЖИТЕСЬ НАПРЯМУЮ</span>
              <div className="contact-links" aria-label="Другие способы связи">
                <a href="https://t.me/Nickwqe" target="_blank" rel="noreferrer" aria-label="Telegram"><Send size={19} /><span>Telegram</span></a>
                <a href="https://wa.me/79246032650" target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle size={19} /><span>WhatsApp</span></a>
                <a href="https://max.ru/u/f9LHodD0cOLoHy2h4dtkDXTEaEqSA0JxjSRopkjLYAkUiNpwBBl2QYrLQEI" target="_blank" rel="noreferrer" aria-label="MAX"><svg width="19" height="19" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinejoin="round" aria-hidden="true"><path d="M24 5C13 5 5 13 5 24c0 6 3 12 3 17 4 1 7-1 10-4 2 1 4 2 7 2 11 0 18-8 18-17S35 5 24 5Z"/></svg><span>MAX</span></a>
                <a href="https://www.instagram.com/n_trapeznikof/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={19} /><span>Instagram</span></a>
                <a href="mailto:trapeznikovdesign@mail.ru" aria-label="Электронная почта"><Mail size={19} /><span>E-mail</span></a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <dialog ref={modal} className={lightbox ? 'work-modal work-view' : 'work-modal work-info'}
        aria-label={detail ? 'Описание проекта «' + detail.title + '»' : 'Просмотр галереи'}
        onCancel={() => {setDetail(null);setLightbox(null)}}
        onClick={e => { if(e.target === e.currentTarget) {setDetail(null);setLightbox(null)} }}>
        {detail && <div className="work-copy">
          <button aria-label="Закрыть описание" onClick={()=>setDetail(null)}><X size={22}/></button>
          <h2>{detail.title}</h2>
          {[[ 'Задача',detail.brief ],['Концепция',detail.concept],['Особенности',detail.features]].map(([label,body])=>body && <section key={label}><h3>{label}</h3><p>{body}</p></section>)}
        </div>}
      {lightbox && <div className="portfolio-lightbox"
        onTouchStart={e=>{swipe.current=e.touches.length===1 ? e.touches[0].clientX : null}}
        onTouchEnd={e=>{
          if(swipe.current===null)return
          const dx=e.changedTouches[0].clientX-swipe.current
          swipe.current=null
          if(Math.abs(dx)>50) setLightbox({...lightbox,index:(lightbox.index+(dx<0?1:-1)+lightbox.images.length)%lightbox.images.length})
        }} onClick={() => setLightbox(null)}>
        <button className="portfolio-lightbox-close" onClick={() => setLightbox(null)} aria-label="Закрыть просмотр">×</button>
        <button className="portfolio-lightbox-nav portfolio-lightbox-prev" onClick={event => { event.stopPropagation(); setLightbox(current => current ? { ...current, index: (current.index - 1 + current.images.length) % current.images.length } : current) }} aria-label="Предыдущая фотография">‹</button>
        <img key={lightbox.index} src={lightbox.images[lightbox.index].src} alt={lightbox.images[lightbox.index].alt} onClick={event => event.stopPropagation()} />
        <button className="portfolio-lightbox-nav portfolio-lightbox-next" onClick={event => { event.stopPropagation(); setLightbox(current => current ? { ...current, index: (current.index + 1) % current.images.length } : current) }} aria-label="Следующая фотография">›</button>
        <span className="portfolio-lightbox-counter">{String(lightbox.index + 1).padStart(2,'0')} / {String(lightbox.images.length).padStart(2,'0')}</span>
      </div>}
        {lightbox && <div className="work-strip">
          {lightbox.images.map((image,index)=><button key={index} aria-current={index===lightbox.index} aria-label={image.alt} onClick={()=>setLightbox({...lightbox,index})}><img src={image.src} alt="" loading="lazy"/></button>)}
        </div>}
      </dialog>

      <footer className="footer">
        <a className="brand brand--footer" href="#top" aria-label="TRAPEZNIKOV — наверх"><img className="brand-symbol" src="/brand-logo.svg" alt="" /><span className="brand-wordmark">TRAPEZNIKOV</span></a>
        <span>© 2026 НИКИТА ТРАПЕЗНИКОВ</span>
        <button type="button" id="analytics-settings">Настройки аналитики</button>
        <a href="#top">НАВЕРХ ↑</a>
      </footer>
    </div>
  )
}

export default App