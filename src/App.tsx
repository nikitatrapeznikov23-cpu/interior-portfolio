import { useEffect, useState } from 'react'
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

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeService, setActiveService] = useState<number | null>(null)
  const [activeProject, setActiveProject] = useState<number | null>(0)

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
          <a href="#approach" onClick={closeMenu}>Подход</a>
          <a href="#about" onClick={closeMenu}>Обо мне</a>
          <a href="#contact" onClick={closeMenu}>Контакты</a>
        </nav>
        <a className="header-contact" href="#contact">Обсудить проект <ArrowUpRight size={14} /></a>
      </header>

      <main id="top">
        <section className="hero">
          <video className="hero-video" autoPlay muted loop playsInline preload="metadata" poster="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=2200&q=85" aria-hidden="true"><source src="https://assets.mixkit.co/videos/preview/mixkit-luxury-hotel-room-panning-shot-4196-large.mp4" type="video/mp4" /></video>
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

        <section className="visual-editorial section-pad" aria-label="Визуальная среда и материалы">
          <div className="visual-editorial-heading">
            <div className="section-kicker"><span>01—02</span><span>АРХИТЕКТУРА · МАТЕРИАЛ · СВЕТ</span></div>
            <p>Внимание к пространству начинается с деталей — фактуры, масштаба, естественного света и пауз.</p>
          </div>
          <div className="visual-editorial-grid">
            <figure className="editorial-photo editorial-photo--large">
              <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=2200&q=85" alt="Архитектурный интерьер с бетонными поверхностями, деревом и естественным светом" loading="lazy" />
              <figcaption><span>01 / SPACE</span><span>АРХИТЕКТУРНЫЙ ОБРАЗ</span></figcaption>
            </figure>
            <figure className="editorial-photo editorial-photo--small">
              <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85" alt="Сочетание дерева, бетона и естественного света в архитектуре" loading="lazy" />
              <figcaption><span>02 / MATERIAL</span><span>ФАКТУРА И СВЕТ</span></figcaption>
            </figure>
          </div>
          <p className="visual-editorial-note">Визуальные референсы из Unsplash. Это не авторские проекты и не объекты из портфолио.</p>
        </section>

        <section className="projects section-pad" id="projects">
          <div className="section-heading">
            <div className="section-kicker"><span>02</span><span>ИЗБРАННЫЕ ПРОЕКТЫ</span></div>
            <p>Пять разных пространств.<br />Пять разных сценариев жизни.</p>
          </div>
          <div className="project-strip" aria-label="Демонстрационная галерея проектов">
            {[["Квартира","PRIVATE INTERIOR","Частное пространство","1600210492486-724fe5c67fb0","Интерьер квартиры начинается с повседневных сценариев: как устроено утро, где собирается семья, что должно быть под рукой и где человеку нужно личное пространство. Планировка, хранение, свет и материалы объединяются в спокойную и цельную систему.","ПЛАНИРОВКА · МАТЕРИАЛЫ · СВЕТ"],["Загородный дом","COUNTRY HOUSE","Дом за городом","1600607687939-ce8a6c25118c","Дом работает иначе, чем городская квартира: здесь важны связь с участком, виды из окон, приватность и переходы между общими и личными зонами. Архитектура интерьера поддерживает ритм жизни за городом.","АРХИТЕКТУРА · ПРИРОДА · ФУНКЦИЯ"],["Офис","WORKSPACE","Рабочая среда","1497366754035-f200968a6e72","Рабочее пространство должно помогать сосредоточиться, общаться и принимать решения. Важны акустика, свет, логика маршрутов, места для командной работы и возможность уединиться.","СЦЕНАРИИ · АКУСТИКА · ЭРГОНОМИКА"],["Ресторан","HOSPITALITY","Гостеприимство и атмосфера","1414235077428-338989a2e8c0","Ресторан — это не только зал и мебель. Это последовательность впечатлений: вход, ожидание, посадка, свет, звук и дистанция между гостями. Интерьер формирует характер места и поддерживает работу команды.","ПОТОКИ · АТМОСФЕРА · СЕРВИС"],["Бутик","RETAIL SPACE","Магазин одежды","1441986300917-64674bd600d8","В магазине одежда должна оставаться главным содержанием пространства. Маршрут, свет, примерочные, выкладка и материалы помогают раскрыть коллекцию и сделать взаимодействие с брендом естественным.","МАРШРУТ · ВЫКЛАДКА · СВЕТ"]].map((project, index) => (
              <button className={activeProject === index ? 'project-tile project-tile--active' : 'project-tile'} key={project[0]} onClick={() => setActiveProject(activeProject === index ? null : index)} aria-expanded={activeProject === index} aria-controls="project-detail-panel">
                <img src={`https://images.unsplash.com/photo-${project[3]}?auto=format&fit=crop&w=1100&q=85`} alt={project[0] + ' — временный визуальный референс'} loading="lazy" />
                <span className="project-tile-shade" />
                <span className="project-tile-number">0{index + 1}</span>
                <span className="project-tile-title">{project[0]}</span>
                <span className="project-tile-kind">{project[1]}</span>
                <span className="project-tile-plus">{activeProject === index ? '−' : '+'}</span>
              </button>
            ))}
          </div>
          <div id="project-detail-panel" className={activeProject !== null ? 'project-detail project-detail--open' : 'project-detail'} aria-live="polite">
            {activeProject !== null && (() => {
              const project = [["Квартира","PRIVATE INTERIOR","Частное пространство","1600210492486-724fe5c67fb0","Интерьер квартиры начинается с повседневных сценариев: как устроено утро, где собирается семья, что должно быть под рукой и где человеку нужно личное пространство. Планировка, хранение, свет и материалы объединяются в спокойную и цельную систему.","ПЛАНИРОВКА · МАТЕРИАЛЫ · СВЕТ"],["Загородный дом","COUNTRY HOUSE","Дом за городом","1600607687939-ce8a6c25118c","Дом работает иначе, чем городская квартира: здесь важны связь с участком, виды из окон, приватность и переходы между общими и личными зонами. Архитектура интерьера поддерживает ритм жизни за городом.","АРХИТЕКТУРА · ПРИРОДА · ФУНКЦИЯ"],["Офис","WORKSPACE","Рабочая среда","1497366754035-f200968a6e72","Рабочее пространство должно помогать сосредоточиться, общаться и принимать решения. Важны акустика, свет, логика маршрутов, места для командной работы и возможность уединиться.","СЦЕНАРИИ · АКУСТИКА · ЭРГОНОМИКА"],["Ресторан","HOSPITALITY","Гостеприимство и атмосфера","1414235077428-338989a2e8c0","Ресторан — это не только зал и мебель. Это последовательность впечатлений: вход, ожидание, посадка, свет, звук и дистанция между гостями. Интерьер формирует характер места и поддерживает работу команды.","ПОТОКИ · АТМОСФЕРА · СЕРВИС"],["Бутик","RETAIL SPACE","Магазин одежды","1441986300917-64674bd600d8","В магазине одежда должна оставаться главным содержанием пространства. Маршрут, свет, примерочные, выкладка и материалы помогают раскрыть коллекцию и сделать взаимодействие с брендом естественным.","МАРШРУТ · ВЫКЛАДКА · СВЕТ"]][activeProject]
              return <div className="project-detail-inner">
                <div><span className="project-detail-kind">{project[1]} / 0{activeProject + 1}</span><h3>{project[0]}</h3><span className="project-detail-place">{project[2]}</span></div>
                <div className="project-detail-copy"><p>{project[4]}</p><span>{project[5]}</span></div>
              </div>
            })()}
          </div>
          <p className="project-demo-note">Демонстрация будущей структуры портфолио. Фотографии — временные визуальные референсы, не авторские проекты и не реализованные объекты. Позже здесь появятся реальные фотографии и визуализации с отдельными галереями.</p>
          <div className="projects-footnote"><span>01—05 / PORTFOLIO STRUCTURE</span><span>НАЖМИТЕ НА КАРТОЧКУ, ЧТОБЫ ОТКРЫТЬ ОПИСАНИЕ</span></div>
        </section>

        <section className="statement">
          <div className="statement-index">A NOTE ON DESIGN / 001</div>
          <p className="motion-reveal motion-heading">«Хороший интерьер<br />не должен доказывать,<br /><em>что он дизайнерский.</em>»</p>
          <span className="statement-author">НИКИТА ТРАПЕЗНИКОВ</span>
        </section>

        <section className="about section-pad" id="about">
          <div className="section-kicker"><span>03</span><span>О ДИЗАЙНЕРЕ</span></div>
          <div className="about-content">
            <h2 className="motion-reveal motion-heading">Дизайн — это<br /><em>система решений,</em><br />а не декорация.</h2>
            <div className="about-copy">
              <p>Я — независимый дизайнер интерьера. Работаю с частными и общественными пространствами в Москве и других городах России.</p>
              <p>В проекте для меня одинаково важны логика планировки, повседневный комфорт, визуальная цельность и точность реализации. Я не закрепляю за собой один стиль: архитектура места и человек задают направление.</p>
              <div className="about-facts"><span>01 — ПЛАНИРОВКА</span><span>02 — КОНЦЕПЦИЯ</span><span>03 — РЕАЛИЗАЦИЯ</span></div>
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
          <div className="section-kicker"><span>05</span><span>СЛЕДУЮЩИЙ ШАГ</span></div>
          <div className="contact-content">
            <h2 className="motion-reveal motion-heading">Есть пространство.<br />Давайте <em>разберёмся.</em></h2>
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

      <footer className="footer">
        <a className="brand" href="#top"><span className="brand-mark">Т<span>.</span></span><span className="brand-caption">TRAPEZNIKOV<br />DESIGN</span></a>
        <span>© 2026 НИКИТА ТРАПЕЗНИКОВ</span>
        <a href="#top">НАВЕРХ ↑</a>
      </footer>
    </div>
  )
}

export default App