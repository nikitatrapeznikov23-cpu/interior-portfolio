import { useEffect, useState } from 'react'
import { ArrowDownRight, ArrowUpRight, Menu, X, Instagram, Send, MessageCircle, Mail } from 'lucide-react'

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
          <div className="hero-topline">
            <span>INDEPENDENT INTERIOR DESIGNER</span>
            <span>55°45' N / 37°37' E</span>
          </div>
          <div className="hero-title-wrap">
            <p className="eyebrow">НИКИТА ТРАПЕЗНИКОВ · 2026</p>
            <h1 className="motion-reveal motion-heading">Пространство<br />начинается <em>не</em><br />со стиля.</h1>
            <div className="hero-aside">
              <span className="aside-index">01 / 04</span>
              <p>Сначала — человек, его привычки и сценарии жизни. Потом — форма, материал и свет.</p>
              <a href="#projects" className="round-link" aria-label="Перейти к проектам"><ArrowDownRight size={22} /></a>
            </div>
          </div>
          <div className="hero-bottom">
            <span>ЧАСТНЫЕ И ОБЩЕСТВЕННЫЕ ИНТЕРЬЕРЫ</span>
            <span>МОСКВА · РОССИЯ · REMOTE</span>
          </div>
          <div className="hero-graphic" aria-hidden="true">
            <div className="graphic-ring graphic-ring--one" />
            <div className="graphic-ring graphic-ring--two" />
            <div className="graphic-cross">×</div>
            <div className="graphic-label">FORM FOLLOWS<br />THE PERSON</div>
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
            <div className="section-kicker"><span>02</span><span>ИЗБРАННЫЕ ПРОЕКТЫ</span></div>
            <p>Каждый интерьер — отдельная задача.<br />Единого визуального рецепта нет.</p>
          </div>
          <article className="project-card project-card--featured">
            <a className="project-visual project-visual--meeting" href="#contact" aria-label="Обсудить проект переговорной Ведомости">
              <div className="visual-grid" />
              <div className="visual-ceiling" />
              <div className="visual-wall" />
              <div className="visual-table" />
              <div className="visual-chairs"><i /><i /><i /><i /><i /><i /></div>
              <span className="visual-stamp">PROJECT<br />01—2025</span>
              <span className="visual-caption">CONCEPT / INTERIOR</span>
            </a>
            <div className="project-meta">
              <div><span className="project-number">01 / MOSCOW</span><h3>Переговорная<br />«Ведомости»</h3></div>
              <div className="project-description"><span>ОБЩЕСТВЕННОЕ ПРОСТРАНСТВО · ДИЗАЙН-ПРОЕКТ</span><p>Деловая среда с человеческим масштабом. Сдержанная палитра, выразительная фактура и материалы, которые сохраняют баланс между статусом и теплом.</p><a href="#contact" className="text-link">Запросить детали <ArrowUpRight size={15} /></a></div>
            </div>
          </article>
          <div className="projects-footnote"><span>02 / 02</span><span>ОСТАЛЬНЫЕ ПРОЕКТЫ ДОБАВЛЯЮТСЯ</span></div>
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
            <a className="service-row" href="#contact" aria-label="Обсудить дизайн-проект"><span>01</span><h3>Дизайн-проект</h3><p>От планировочного решения до рабочей документации, визуализаций и ведомостей.</p><ArrowUpRight size={18} /></a>
            <a className="service-row" href="#contact" aria-label="Обсудить комплектацию"><span>02</span><h3>Комплектация</h3><p>Подбор и организация поставок мебели, света, отделочных материалов и оборудования.</p><ArrowUpRight size={18} /></a>
            <a className="service-row" href="#contact" aria-label="Обсудить авторское сопровождение"><span>03</span><h3>Авторское сопровождение</h3><p>Авторское участие в реализации, контроль соответствия проекту и работа с подрядчиками.</p><ArrowUpRight size={18} /></a>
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