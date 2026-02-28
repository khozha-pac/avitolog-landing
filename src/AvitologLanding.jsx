import { useState, useEffect, useRef, useCallback } from 'react';
import {
  ShoppingBag, TrendingUp, BarChart3, Search, Target, Zap,
  Star, Check, ChevronDown, Menu, X, ArrowRight, Play,
  Users, Award, Clock, Shield, MessageSquare, Send,
  Github, Twitter, Linkedin, Instagram, Mail, Phone, MapPin,
  Eye, Settings, Rocket, HeartHandshake
} from 'lucide-react';

/* ──────────────────── Hook: Intersection Observer ──────────────────── */
function useInView(options = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsInView(true); observer.unobserve(el); } },
      { threshold: 0.15, ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, isInView];
}

/* ──────────────────── Hook: Animated Counter ──────────────────── */
function useCounter(end, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    let raf;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [start, end, duration]);
  return count;
}

/* ──────────────────── Section Wrapper ──────────────────── */
function AnimatedSection({ children, className = '', delay = 0 }) {
  const [ref, isInView] = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isInView ? 1 : 0,
        transform: isInView ? 'translateY(0)' : 'translateY(40px)',
        transition: `opacity 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.8s cubic-bezier(0.16,1,0.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

/* ──────────────────── Data ──────────────────── */
const FEATURES = [
  { icon: Search, title: 'SEO-оптимизация объявлений', desc: 'Подбор ключевых слов, оптимизация заголовков и описаний для максимального охвата на Авито' },
  { icon: TrendingUp, title: 'Рост продаж до 300%', desc: 'Проверенные стратегии продвижения, которые кратно увеличивают количество заявок и звонков' },
  { icon: BarChart3, title: 'Аналитика и отчёты', desc: 'Прозрачная статистика по каждому объявлению: просмотры, конверсии, позиции в выдаче' },
  { icon: Target, title: 'Точечная настройка', desc: 'Индивидуальная стратегия под вашу нишу и регион с учётом конкурентного окружения' },
  { icon: Shield, title: 'Защита от блокировок', desc: 'Работаем строго в рамках правил площадки, минимизируя риски для вашего аккаунта' },
  { icon: Zap, title: 'Быстрый запуск', desc: 'Первые результаты уже через 3–5 дней после начала работы с вашими объявлениями' },
];

const STATS = [
  { value: 500, suffix: '+', label: 'Довольных клиентов' },
  { value: 12, suffix: 'M', label: 'Просмотров объявлений' },
  { value: 300, suffix: '%', label: 'Средний рост продаж' },
  { value: 48, suffix: 'ч', label: 'Среднее время до результата' },
];

const STEPS = [
  { icon: MessageSquare, title: 'Аудит и стратегия', desc: 'Анализируем ваши текущие объявления, нишу и конкурентов. Разрабатываем персональную стратегию продвижения.' },
  { icon: Settings, title: 'Настройка и запуск', desc: 'Оптимизируем объявления, настраиваем продвижение, запускаем аналитику и мониторинг позиций.' },
  { icon: Rocket, title: 'Рост и масштабирование', desc: 'Отслеживаем результаты, корректируем стратегию и масштабируем то, что приносит максимум заявок.' },
];

const TESTIMONIALS = [
  { name: 'Алексей Петров', role: 'Владелец автосервиса', text: 'За 2 месяца количество заявок с Авито выросло в 4 раза. Сейчас Авито — наш главный канал привлечения клиентов. Рекомендую!', rating: 5, color: '#3b82f6' },
  { name: 'Марина Козлова', role: 'Риелтор', text: 'Наконец-то мои объявления о недвижимости выходят в топ. Отличная работа с ключевыми словами и фотографиями. Звонки идут каждый день.', rating: 5, color: '#06b6d4' },
  { name: 'Дмитрий Волков', role: 'Интернет-магазин мебели', text: 'Продажи через Авито выросли на 280%. Команда глубоко разбирается в алгоритмах площадки и даёт реальный результат, а не обещания.', rating: 5, color: '#8b5cf6' },
];

const PRICING = [
  {
    name: 'Старт', price: 15000, yearPrice: 12000, badge: null,
    features: ['До 10 объявлений', 'SEO-оптимизация текстов', 'Базовая аналитика', 'Отчёт раз в неделю', 'Поддержка в чате'],
    popular: false,
  },
  {
    name: 'Бизнес', price: 35000, yearPrice: 28000, badge: 'Популярный',
    features: ['До 50 объявлений', 'Полная SEO-оптимизация', 'Продвинутая аналитика', 'A/B тесты объявлений', 'Управление репутацией', 'Ежедневные отчёты', 'Приоритетная поддержка'],
    popular: true,
  },
  {
    name: 'Агентство', price: 75000, yearPrice: 60000, badge: null,
    features: ['Безлимит объявлений', 'Мультиаккаунт стратегия', 'Выделенный менеджер', 'Конкурентная разведка', 'Автоматизация процессов', 'API интеграция', 'SLA 2 часа', 'Стратегические сессии'],
    popular: false,
  },
];

const FAQ_DATA = [
  { q: 'Что входит в услуги авитолога?', a: 'Полный цикл работы с Авито: аудит текущих объявлений, SEO-оптимизация заголовков и описаний, профессиональная обработка фотографий, настройка продвижения, аналитика и ежедневный мониторинг позиций.' },
  { q: 'Через сколько будут первые результаты?', a: 'Первый рост просмотров и заявок вы заметите уже через 3–5 дней после оптимизации. Стабильный поток клиентов формируется в течение 2–4 недель.' },
  { q: 'Работаете ли вы с любыми нишами?', a: 'Да, у нас есть опыт в 50+ нишах: авто, недвижимость, услуги, товары, электроника, мебель и многое другое. Под каждую нишу — своя стратегия.' },
  { q: 'Безопасно ли это для моего аккаунта?', a: 'Абсолютно. Мы работаем только белыми методами в рамках правил Авито. Никаких серых схем, накруток и рисков блокировки.' },
  { q: 'Можно ли приостановить или отменить подписку?', a: 'Конечно! Вы можете приостановить или отменить подписку в любой момент. Никаких скрытых платежей и долгосрочных обязательств.' },
  { q: 'Как отслеживать результаты?', a: 'Вы получаете доступ к личному кабинету с дашбордом аналитики в реальном времени: просмотры, позиции, звонки, конверсии — всё прозрачно.' },
];

/* ════════════════════ MAIN COMPONENT ════════════════════ */
export default function AvitologLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [yearly, setYearly] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMobileMenu(false);
  }, []);

  const NAV_LINKS = [
    { label: 'Преимущества', id: 'features' },
    { label: 'Как это работает', id: 'how' },
    { label: 'Отзывы', id: 'testimonials' },
    { label: 'Цены', id: 'pricing' },
    { label: 'FAQ', id: 'faq' },
  ];

  return (
    <div style={{ background: '#08080f', color: '#e2e8f0', minHeight: '100vh' }}>
      <style>{`
        @keyframes float1 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(30px,-40px) scale(1.05)} 66%{transform:translate(-20px,20px) scale(0.95)} }
        @keyframes float2 { 0%,100%{transform:translate(0,0) scale(1)} 33%{transform:translate(-40px,30px) scale(1.08)} 66%{transform:translate(25px,-35px) scale(0.92)} }
        @keyframes float3 { 0%,100%{transform:translate(0,0) scale(1)} 50%{transform:translate(20px,30px) scale(1.1)} }
        @keyframes fadeInUp { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse-glow { 0%,100%{opacity:0.6} 50%{opacity:1} }
        @keyframes spin-slow { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
        @keyframes dash { to{stroke-dashoffset:0} }
        .anim-fade-up { animation: fadeInUp 0.9s cubic-bezier(0.16,1,0.3,1) both; }
        .anim-fade-up-d1 { animation: fadeInUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.15s both; }
        .anim-fade-up-d2 { animation: fadeInUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.3s both; }
        .anim-fade-up-d3 { animation: fadeInUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.45s both; }
        .gradient-text { background: linear-gradient(135deg, #3b82f6 0%, #06b6d4 50%, #8b5cf6 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .gradient-btn { background: linear-gradient(135deg, #3b82f6, #06b6d4); transition: all 0.3s ease; }
        .gradient-btn:hover { transform: scale(1.05); box-shadow: 0 0 30px rgba(59,130,246,0.4); }
        .ghost-btn { border: 1px solid rgba(59,130,246,0.4); background: transparent; transition: all 0.3s ease; }
        .ghost-btn:hover { background: rgba(59,130,246,0.1); border-color: rgba(59,130,246,0.7); transform: scale(1.05); }
        .glass-card { background: rgba(15,23,42,0.6); backdrop-filter: blur(16px); border: 1px solid rgba(255,255,255,0.08); transition: all 0.4s cubic-bezier(0.16,1,0.3,1); }
        .glass-card:hover { transform: scale(1.03) translateY(-4px); border-color: rgba(59,130,246,0.3); box-shadow: 0 0 40px rgba(59,130,246,0.1); }
        .nav-glass { background: rgba(8,8,15,0.8); backdrop-filter: blur(20px); border-bottom: 1px solid rgba(255,255,255,0.06); }
        .accent-line { background: linear-gradient(90deg, transparent, #3b82f6, #06b6d4, transparent); }
        .pricing-popular { background: linear-gradient(135deg, rgba(59,130,246,0.15), rgba(6,182,212,0.1)); border-color: rgba(59,130,246,0.4); transform: scale(1.03); }
        .pricing-popular:hover { transform: scale(1.06) translateY(-4px); box-shadow: 0 0 60px rgba(59,130,246,0.2); }
        .blob { position: absolute; border-radius: 50%; filter: blur(80px); pointer-events: none; }
      `}</style>

      {/* ════════ NAVBAR ════════ */}
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={scrolled ? { background: 'rgba(8,8,15,0.9)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' } : { background: 'transparent' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <button onClick={() => scrollTo('hero')} className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)' }}>
                <ShoppingBag size={20} color="#fff" />
              </div>
              <span className="text-lg font-bold text-white">АвитоЛог</span>
            </button>

            <div className="hidden lg:flex items-center gap-8">
              {NAV_LINKS.map(l => (
                <button key={l.id} onClick={() => scrollTo(l.id)}
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-300">{l.label}</button>
              ))}
            </div>

            <div className="hidden lg:block">
              <button onClick={() => scrollTo('cta')}
                className="gradient-btn text-white text-sm font-semibold px-6 py-2.5 rounded-full">
                Начать бесплатно
              </button>
            </div>

            <button className="lg:hidden text-white p-2" onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <div
          className="lg:hidden overflow-hidden transition-all duration-500"
          style={{
            maxHeight: mobileMenu ? '400px' : '0px',
            opacity: mobileMenu ? 1 : 0,
            background: 'rgba(8,8,15,0.95)',
            backdropFilter: 'blur(20px)',
          }}
        >
          <div className="px-4 pb-6 pt-2 flex flex-col gap-3">
            {NAV_LINKS.map(l => (
              <button key={l.id} onClick={() => scrollTo(l.id)}
                className="text-left text-gray-300 hover:text-white py-2 text-base transition-colors">{l.label}</button>
            ))}
            <button onClick={() => scrollTo('cta')}
              className="gradient-btn text-white text-sm font-semibold px-6 py-3 rounded-full mt-2 w-full">
              Начать бесплатно
            </button>
          </div>
        </div>
      </nav>

      {/* ════════ HERO ════════ */}
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="blob anim-fade-up" style={{ width: 600, height: 600, background: 'radial-gradient(circle, rgba(59,130,246,0.15), transparent 70%)', top: '-10%', left: '-10%', animation: 'float1 20s ease-in-out infinite' }} />
        <div className="blob" style={{ width: 500, height: 500, background: 'radial-gradient(circle, rgba(6,182,212,0.12), transparent 70%)', bottom: '-5%', right: '-5%', animation: 'float2 25s ease-in-out infinite' }} />
        <div className="blob" style={{ width: 350, height: 350, background: 'radial-gradient(circle, rgba(139,92,246,0.1), transparent 70%)', top: '40%', right: '20%', animation: 'float3 18s ease-in-out infinite' }} />

        {/* Grid background */}
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgba(59,130,246,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }} />

        <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
          <div className="anim-fade-up inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8" style={{ background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.2)' }}>
            <Zap size={14} className="text-cyan-400" />
            <span className="text-sm text-cyan-300">#1 сервис продвижения на Авито</span>
          </div>

          <h1 className="anim-fade-up-d1 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight mb-6">
            Превращаем <span className="gradient-text">Авито</span> в ваш{' '}
            <span className="gradient-text">главный</span><br className="hidden sm:block" />
            канал продаж
          </h1>

          <p className="anim-fade-up-d2 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Профессиональное управление объявлениями, SEO-оптимизация и продвижение.
            Увеличиваем просмотры, заявки и продажи — от стратегии до результата.
          </p>

          <div className="anim-fade-up-d3 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button onClick={() => scrollTo('pricing')}
              className="gradient-btn text-white font-semibold px-8 py-4 rounded-full flex items-center gap-2 text-base w-full sm:w-auto justify-center">
              Начать продвижение <ArrowRight size={18} />
            </button>
            <button onClick={() => scrollTo('how')}
              className="ghost-btn text-white font-semibold px-8 py-4 rounded-full flex items-center gap-2 text-base w-full sm:w-auto justify-center">
              <Play size={18} /> Как это работает
            </button>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32" style={{ background: 'linear-gradient(to top, #08080f, transparent)' }} />
      </section>

      {/* ════════ FEATURES ════════ */}
      <section id="features" className="relative py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16 lg:mb-20">
            <span className="text-sm font-semibold tracking-wider uppercase text-cyan-400 mb-4 block">Преимущества</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Почему выбирают <span className="gradient-text">АвитоЛог</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Комплексный подход к продвижению на Авито, основанный на данных и многолетнем опыте
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f, i) => (
              <AnimatedSection key={i} delay={i * 100}>
                <div className="glass-card rounded-2xl p-8 h-full group cursor-default">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-6"
                    style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(6,182,212,0.1))' }}>
                    <f.icon size={26} className="text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{f.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{f.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ STATS ════════ */}
      <section className="relative py-20">
        <div className="h-px w-full accent-line mb-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((s, i) => (
              <StatCard key={i} stat={s} delay={i * 150} />
            ))}
          </div>
        </div>
        <div className="h-px w-full accent-line mt-20" />
      </section>

      {/* ════════ HOW IT WORKS ════════ */}
      <section id="how" className="relative py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16 lg:mb-20">
            <span className="text-sm font-semibold tracking-wider uppercase text-cyan-400 mb-4 block">Процесс</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Как <span className="gradient-text">это работает</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Три простых шага к стабильному потоку клиентов с Авито
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 relative">
            {/* Connecting line (desktop) */}
            <div className="hidden lg:block absolute top-16 left-[20%] right-[20%] h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(59,130,246,0.3), rgba(6,182,212,0.3), transparent)' }} />

            {STEPS.map((step, i) => (
              <AnimatedSection key={i} delay={i * 200}>
                <div className="relative text-center p-8">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-6 text-white font-bold text-lg relative z-10"
                    style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)' }}>
                    {i + 1}
                  </div>
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 glass-card">
                    <step.icon size={32} className="text-cyan-400" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed">{step.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ TESTIMONIALS ════════ */}
      <section id="testimonials" className="relative py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16 lg:mb-20">
            <span className="text-sm font-semibold tracking-wider uppercase text-cyan-400 mb-4 block">Отзывы</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Нам <span className="gradient-text">доверяют</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              Реальные истории успеха наших клиентов
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div className="glass-card rounded-2xl p-8 h-full flex flex-col">
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} size={16} fill="#facc15" color="#facc15" />
                    ))}
                  </div>
                  <p className="text-gray-300 leading-relaxed mb-6 flex-1 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ background: t.color }}>
                      {t.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm">{t.name}</div>
                      <div className="text-gray-500 text-xs">{t.role}</div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ PRICING ════════ */}
      <section id="pricing" className="relative py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16 lg:mb-20">
            <span className="text-sm font-semibold tracking-wider uppercase text-cyan-400 mb-4 block">Тарифы</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Прозрачные <span className="gradient-text">цены</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg mb-10">
              Выберите тариф, который подходит вашему бизнесу
            </p>

            {/* Toggle */}
            <div className="flex items-center justify-center gap-4">
              <span className={`text-sm font-medium ${!yearly ? 'text-white' : 'text-gray-500'}`}>Месяц</span>
              <button
                onClick={() => setYearly(!yearly)}
                className="relative w-14 h-7 rounded-full transition-colors duration-300"
                style={{ background: yearly ? 'linear-gradient(135deg, #3b82f6, #06b6d4)' : 'rgba(255,255,255,0.15)' }}
              >
                <div className="absolute top-0.5 w-6 h-6 rounded-full bg-white transition-all duration-300 shadow-md"
                  style={{ left: yearly ? '30px' : '2px' }} />
              </button>
              <span className={`text-sm font-medium ${yearly ? 'text-white' : 'text-gray-500'}`}>
                Год <span className="text-cyan-400 text-xs ml-1">-20%</span>
              </span>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-start">
            {PRICING.map((plan, i) => (
              <AnimatedSection key={i} delay={i * 150}>
                <div className={`glass-card rounded-2xl p-8 relative ${plan.popular ? 'pricing-popular' : ''}`}>
                  {plan.badge && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                      style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)' }}>
                      {plan.badge}
                    </div>
                  )}
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="mb-6">
                    <span className="text-4xl lg:text-5xl font-extrabold text-white">
                      {(yearly ? plan.yearPrice : plan.price).toLocaleString('ru-RU')}
                    </span>
                    <span className="text-gray-400 text-lg ml-1">₽/мес</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-3 text-gray-300 text-sm">
                        <Check size={16} className="text-cyan-400 mt-0.5 flex-shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3.5 rounded-full font-semibold text-sm transition-all duration-300 ${plan.popular ? 'gradient-btn text-white' : 'ghost-btn text-white'}`}>
                    Выбрать тариф
                  </button>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ FAQ ════════ */}
      <section id="faq" className="relative py-24 lg:py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16 lg:mb-20">
            <span className="text-sm font-semibold tracking-wider uppercase text-cyan-400 mb-4 block">FAQ</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Частые <span className="gradient-text">вопросы</span>
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {FAQ_DATA.map((item, i) => (
              <AnimatedSection key={i} delay={i * 80}>
                <div className="glass-card rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-6 text-left"
                  >
                    <span className="text-white font-semibold pr-4">{item.q}</span>
                    <ChevronDown
                      size={20}
                      className="text-cyan-400 flex-shrink-0 transition-transform duration-300"
                      style={{ transform: openFaq === i ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    />
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-500"
                    style={{ maxHeight: openFaq === i ? '300px' : '0px', opacity: openFaq === i ? 1 : 0 }}
                  >
                    <p className="px-6 pb-6 text-gray-400 leading-relaxed">{item.a}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ════════ CTA BANNER ════════ */}
      <section id="cta" className="relative py-24 lg:py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="relative rounded-3xl overflow-hidden p-10 md:p-16 text-center"
              style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(6,182,212,0.15), rgba(139,92,246,0.1))' }}>
              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-40 h-40 rounded-full" style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.2), transparent 70%)', animation: 'float1 12s ease-in-out infinite' }} />
              <div className="absolute bottom-0 right-0 w-56 h-56 rounded-full" style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.15), transparent 70%)', animation: 'float2 15s ease-in-out infinite' }} />

              <div className="relative z-10">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
                  Готовы к <span className="gradient-text">росту продаж</span>?
                </h2>
                <p className="text-gray-300 text-lg max-w-xl mx-auto mb-10">
                  Оставьте email и получите бесплатный аудит ваших объявлений на Авито с рекомендациями по росту
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-lg mx-auto">
                  <input
                    type="email"
                    placeholder="Ваш email"
                    className="w-full sm:flex-1 px-6 py-4 rounded-full text-white text-base outline-none"
                    style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
                  />
                  <button className="gradient-btn text-white font-semibold px-8 py-4 rounded-full flex items-center gap-2 text-base w-full sm:w-auto justify-center whitespace-nowrap">
                    <Send size={18} /> Получить аудит
                  </button>
                </div>
                <p className="text-gray-500 text-sm mt-4">Бесплатно и без обязательств</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ════════ FOOTER ════════ */}
      <footer className="relative pt-20 pb-8" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">
            {/* Brand */}
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #3b82f6, #06b6d4)' }}>
                  <ShoppingBag size={20} color="#fff" />
                </div>
                <span className="text-lg font-bold text-white">АвитоЛог</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs mb-6">
                Профессиональное продвижение на Авито. Помогаем бизнесу получать больше клиентов через крупнейшую площадку объявлений России.
              </p>
              <div className="flex items-center gap-3">
                {[
                  { Icon: Twitter, href: '#' },
                  { Icon: Instagram, href: '#' },
                  { Icon: Linkedin, href: '#' },
                  { Icon: Github, href: '#' },
                ].map(({ Icon, href }, i) => (
                  <a key={i} href={href}
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-500 hover:text-white transition-all duration-300"
                    style={{ background: 'rgba(255,255,255,0.05)' }}>
                    <Icon size={18} />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            {[
              { title: 'Продукт', links: ['Возможности', 'Тарифы', 'Интеграции', 'API'] },
              { title: 'Компания', links: ['О нас', 'Блог', 'Карьера', 'Контакты'] },
              { title: 'Поддержка', links: ['Помощь', 'Документация', 'Статус', 'Обратная связь'] },
            ].map((group, i) => (
              <div key={i}>
                <h4 className="text-white font-semibold text-sm mb-4">{group.title}</h4>
                <ul className="space-y-2.5">
                  {group.links.map((link, j) => (
                    <li key={j}>
                      <a href="#" className="text-gray-500 hover:text-gray-300 text-sm transition-colors duration-300">{link}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.06)' }} />

          <div className="flex flex-col sm:flex-row items-center justify-between pt-8 gap-4">
            <p className="text-gray-600 text-sm">© {new Date().getFullYear()} АвитоЛог. Все права защищены.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-600 hover:text-gray-400 text-sm transition-colors">Политика конфиденциальности</a>
              <a href="#" className="text-gray-600 hover:text-gray-400 text-sm transition-colors">Условия использования</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ──────────────────── Stat Card (with counter) ──────────────────── */
function StatCard({ stat, delay }) {
  const [ref, isInView] = useInView();
  const count = useCounter(stat.value, 2000, isInView);

  return (
    <AnimatedSection delay={delay}>
      <div ref={ref} className="text-center py-4">
        <div className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-2">
          <span className="gradient-text">{count.toLocaleString('ru-RU')}</span>
          <span className="gradient-text">{stat.suffix}</span>
        </div>
        <p className="text-gray-500 text-sm sm:text-base">{stat.label}</p>
      </div>
    </AnimatedSection>
  );
}
