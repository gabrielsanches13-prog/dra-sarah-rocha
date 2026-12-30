import { useEffect, useRef, useState } from 'react'
import './index.css'
import sarahMain from './assets/sarah-1941.jpg'
import sarahSobre from './assets/sarah-sobre.jpg'
import sarahPensativa from './assets/sarah-2009.jpg'
import sarahEditorial from './assets/sarah-1149.jpg'
import sarahDesk from './assets/sarah-1820.jpg'

const WA_LINK = 'https://api.whatsapp.com/send?phone=5527988391889&text=Ol%C3%A1%2C+vim+pelo+site+e+gostaria+de+agendar+uma+avalia%C3%A7%C3%A3o.'
const REDUCED = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// ── Paleta oficial ────────────────────────────
const C = {
  royal:   '#131c2d',
  teal:    '#4f6f69',
  rose:    '#4a1330',
  brown:   '#4b312c',
  accent:  '#a17e5d',
  cream:   '#f7f3ef',
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.15 }
    )
    els.forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])
}

// ── Logo components ───────────────────────────
function LogoSymbol({ size = 40, variant = 'claro' }) {
  return (
    <img
      src={`/logo/simbolo-${variant}.png`}
      alt=""
      aria-hidden="true"
      style={{ width: size, height: 'auto', display: 'block', objectFit: 'contain' }}
    />
  )
}

function LogoWordmark({ light = true, compact = false }) {
  const nameColor  = light ? '#f7f3ef' : C.royal
  const subColor   = light ? 'rgba(247,243,239,0.55)' : 'rgba(19,28,45,0.55)'
  const accentColor = C.accent
  return (
    <div style={{ lineHeight: 1.25 }}>
      {!compact && (
        <p className="font-serif" style={{ fontSize: '9px', letterSpacing: '0.22em', color: accentColor, textTransform: 'uppercase' }}>
          Dra.
        </p>
      )}
      <p className="font-serif" style={{ fontSize: compact ? '13px' : '15px', letterSpacing: '0.14em', color: nameColor, textTransform: 'uppercase', fontWeight: 700 }}>
        {compact ? 'Dra. Sarah Rocha' : 'Sarah Rocha'}
      </p>
      <p style={{ fontFamily: 'Ysabeau Infant, system-ui, sans-serif', fontSize: '9px', letterSpacing: '0.18em', color: subColor, textTransform: 'uppercase' }}>
        Nutrologia e Harmonização Corporal
      </p>
    </div>
  )
}

// ── Intro ─────────────────────────────────────
function Intro() {
  const [fading, setFading] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setFading(true), 1900)
    return () => clearTimeout(t)
  }, [])

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 9999,
      background: C.royal,
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      opacity: fading ? 0 : 1,
      transition: 'opacity 0.65s ease',
      pointerEvents: fading ? 'none' : 'auto',
    }}>
      <div className="intro-symbol">
        <LogoSymbol size={80} variant="claro" />
      </div>
      <span className="intro-line" />
      <div className="intro-wordmark" style={{ marginTop: 20, textAlign: 'center' }}>
        <LogoWordmark light compact={false} />
      </div>
    </div>
  )
}

// ── Stat counter ──────────────────────────────
function StatCounter({ raw }) {
  const ref = useRef(null)
  const isNumeric = /\d/.test(raw)
  const prefix = raw.startsWith('+') ? '+' : ''
  const suffix = raw.endsWith('%') ? '%' : ''
  const num = parseInt(raw.replace(/\D/g, ''), 10)

  const [val, setVal] = useState(() => {
    if (!isNumeric || isNaN(num) || REDUCED) return raw
    return prefix + '0' + suffix
  })

  useEffect(() => {
    if (!isNumeric || isNaN(num) || REDUCED) { setVal(raw); return }
    const obs = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      obs.disconnect()
      let curr = 0
      const id = setInterval(() => {
        curr += num / 60
        if (curr >= num) { setVal(prefix + num + suffix); clearInterval(id) }
        else setVal(prefix + Math.floor(curr) + suffix)
      }, 20)
    }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [])

  return <span ref={ref}>{val}</span>
}

// ── Navbar ────────────────────────────────────
function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-4"
      style={{ background: 'rgba(19,28,45,0.94)', backdropFilter: 'blur(14px)' }}>
      <div className="flex items-center gap-3">
        <LogoSymbol size={34} variant="claro" />
        <LogoWordmark light compact />
      </div>
      <div className="hidden md:flex items-center gap-8">
        {['Sobre', 'Serviços', 'Contato'].map(item => (
          <a key={item} href={`#${item.toLowerCase()}`}
            className="btn-outline-accent"
            style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '13px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(247,243,239,0.65)', textDecoration: 'none', transition: 'color 0.3s ease' }}
            onMouseEnter={e => e.target.style.color = '#f7f3ef'}
            onMouseLeave={e => e.target.style.color = 'rgba(247,243,239,0.65)'}>
            {item}
          </a>
        ))}
        <a href={WA_LINK} target="_blank" rel="noreferrer"
          className="btn-outline-accent"
          style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', borderColor: C.accent, color: C.accent, border: `1px solid ${C.accent}`, padding: '8px 20px', textDecoration: 'none' }}>
          Agendar
        </a>
      </div>
    </nav>
  )
}

// ── Hero ──────────────────────────────────────
function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-16 overflow-hidden"
      style={{ background: `linear-gradient(150deg, ${C.royal} 0%, #1a2640 100%)` }}>

      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 60px, ${C.accent} 60px, ${C.accent} 61px), repeating-linear-gradient(90deg, transparent, transparent 60px, ${C.accent} 60px, ${C.accent} 61px)` }} />

      {/* Foto hero desktop — absoluta, esmaece só na lateral esquerda */}
      <div className="hidden md:block absolute right-0 top-0 bottom-0" style={{ width: '44%', zIndex: 1 }}>
        <img src={sarahMain} alt=""
          aria-hidden="true"
          style={{
            width: '100%', height: '100%',
            objectFit: 'cover', objectPosition: 'center 12%',
            WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 40%)',
            maskImage: 'linear-gradient(to right, transparent 0%, black 40%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto w-full pt-0 md:pt-28 pb-20 flex flex-col md:flex-row md:items-center gap-0">

        {/* Foto mobile — acima do texto, logo abaixo do cabeçalho */}
        <div className="block md:hidden hero-photo-mobile">
          <img src={sarahMain} alt="Dra. Sarah Rocha" style={{ display: 'block' }} />
        </div>

        {/* Texto */}
        <div className="flex-1 md:max-w-[56%] text-center md:text-left mt-8 md:mt-0">
          <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: C.accent, marginBottom: 20 }}>
            Medicina que transforma com ciência
          </p>

          <div className="hero-title">
            <h1 className="font-serif text-white"
              style={{ fontSize: 'clamp(2.125rem, 5vw, 3.4rem)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 700, lineHeight: 1.15, marginBottom: 8 }}>
              Dra. Sarah Rocha
            </h1>
            <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '13px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'rgba(247,243,239,0.55)', marginBottom: 28 }}>
              Nutrologia Esportiva
            </p>
          </div>

          <div className="divider" style={{ marginBottom: 32, display: 'block' }} />

          <p className="font-serif text-white/70"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', fontStyle: 'italic', lineHeight: 1.8, marginBottom: 36, maxWidth: 480 }}>
            Nutrologia Esportiva · Medicina do Esporte<br />
            <span style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontStyle: 'normal', fontSize: '0.85em', letterSpacing: '0.08em', color: 'rgba(247,243,239,0.4)' }}>
              Balneário Camboriú · Atendimento Online
            </span>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href={WA_LINK} target="_blank" rel="noreferrer"
              className="btn-accent hero-btn-mobile"
              style={{ fontFamily: 'Ysabeau Infant, sans-serif', display: 'inline-block', padding: '14px 24px', background: C.accent, color: C.royal, fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none', fontWeight: 600 }}>
              Agendar Avaliação
            </a>
            <a href="#sobre"
              className="btn-outline-accent hero-btn-mobile"
              style={{ fontFamily: 'Ysabeau Infant, sans-serif', display: 'inline-block', padding: '14px 24px', border: `1px solid rgba(161,126,93,0.5)`, color: 'rgba(247,243,239,0.7)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none' }}>
              Conheça a Dra. Sarah
            </a>
          </div>

          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {[
              { n: '+15', label: 'Anos de experiência' },
              { n: '100%', label: 'Atendimento individualizado' },
              { n: '8', label: 'Áreas de atuação' },
              { n: 'BC+', label: 'Presencial e online' },
            ].map(({ n, label }) => (
              <div key={n} className="text-center md:text-left">
                <p className="font-serif" style={{ fontSize: 'clamp(1.4rem, 3.5vw, 2rem)', color: C.accent }}>
                  <StatCounter raw={n} />
                </p>
                <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(247,243,239,0.4)', marginTop: 4 }}>
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 flex justify-center" style={{ zIndex: 10 }}>
        <a href="#sobre"
          className="flex flex-col items-center gap-2"
          style={{ color: C.accent, textDecoration: 'none', transition: 'opacity 0.4s ease', opacity: 0.85, animation: 'scrollPulse 2.4s ease-in-out infinite' }}
          onMouseEnter={e => e.currentTarget.style.opacity = '1'}
          onMouseLeave={e => e.currentTarget.style.opacity = '0.85'}>
          <span style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase' }}>scroll</span>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="9" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.4"/>
            <path d="M10 6v8M6.5 11l3.5 3.5 3.5-3.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </a>
      </div>
    </section>
  )
}

// ── Diferenciais ──────────────────────────────
function Diferenciais() {
  const items = [
    { icon: '◈', title: 'Tratamos pessoas, não diagnósticos', desc: 'Sua história é a matéria-prima do tratamento. Rotina, emoção, metabolismo: tudo faz parte.' },
    { icon: '◇', title: 'Escutamos antes de prescrever', desc: 'Sem protocolos engessados. Cada plano nasce do indivíduo, não da patologia.' },
    { icon: '◉', title: 'Ciência com integridade', desc: 'Sem atalhos ilusórios. Sem suplementos irrelevantes. Sem fórmulas de Instagram.' },
    { icon: '◈', title: 'Acompanhamento de verdade', desc: 'Uma consulta de 10 minutos não é medicina. Aqui, o paciente é visto, ouvido e acompanhado.' },
  ]

  return (
    <section className="py-24 px-6" style={{ background: C.cream }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: C.accent, marginBottom: 12 }}>
            O que nos torna únicos
          </p>
          <h2 className="font-serif" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: C.royal, fontWeight: 400 }}>
            Medicina que respeita<br /><em>o seu tempo e o seu corpo</em>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div key={i} className={`card-gold reveal delay-${(i + 1) * 100} p-6`}>
              <p style={{ color: C.accent, fontSize: '1.5rem', marginBottom: 16 }}>{item.icon}</p>
              <div className="divider" style={{ marginBottom: 16 }} />
              <h3 className="font-serif" style={{ fontSize: '1.15rem', color: C.royal, fontWeight: 400, lineHeight: 1.4, marginBottom: 10 }}>
                {item.title}
              </h3>
              <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '14px', color: C.brown, lineHeight: 1.75 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Sobre ─────────────────────────────────────
function Sobre() {
  return (
    <section id="sobre" className="py-24 px-6" style={{ background: C.royal }}>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div className="reveal-left">
          <img src={sarahSobre} alt="Dra. Sarah Rocha"
            className="sobre-photo"
            style={{
              width: '100%', aspectRatio: '3/4',
              objectFit: 'cover', objectPosition: 'center top',
              display: 'block',
              WebkitMaskImage: 'linear-gradient(to left, transparent 0%, black 30%)',
              maskImage: 'linear-gradient(to left, transparent 0%, black 30%)',
            }} />
        </div>

        <div className="reveal-right">
          <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: C.accent, marginBottom: 12 }}>
            Sobre mim
          </p>
          <h2 className="font-serif text-white" style={{ fontSize: 'clamp(2.25rem, 4vw, 3rem)', lineHeight: 1.2, fontWeight: 400, marginBottom: 20 }}>
            Cuidar da sua saúde<br /><em>é a minha prioridade</em>
          </h2>
          <div className="divider" style={{ marginBottom: 24, display: 'block' }} />

          <div className="font-serif text-white/70 space-y-4" style={{ fontSize: '1.1rem', lineHeight: 1.85 }}>
            <p>Eu não escolhi a nutrologia por acaso. Ela me escolheu no dia em que meu corpo falou mais alto do que minha rotina.</p>
            <p>Em 2017, perdi minha avó para o diabetes. E naquele momento entendi: se eu não rompesse aquele ciclo, eu seria a próxima história interrompida.</p>
            <p><em>Ser nutróloga, para mim, não é vender emagrecimento. É devolver autonomia. É ensinar que longevidade não se compra. Se constrói.</em></p>
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-4 sobre-chips">
            {[
              { label: 'Nutrologia Esportiva', border: C.accent },
              { label: 'Medicina do Esporte',  border: 'rgba(161,126,93,0.5)' },
              { label: 'Saúde Preventiva',     border: 'rgba(161,126,93,0.3)' },
            ].map(({ label, border }) => (
              <div key={label} className="border p-3 text-center" style={{ borderColor: border }}>
                <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '10px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(247,243,239,0.6)' }}>
                  {label}
                </p>
              </div>
            ))}
          </div>

          <a href={WA_LINK} target="_blank" rel="noreferrer"
            className="btn-accent sobre-btn"
            style={{ fontFamily: 'Ysabeau Infant, sans-serif', display: 'inline-block', marginTop: 32, padding: '12px 28px', background: C.accent, color: C.royal, fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none', fontWeight: 600 }}>
            Agendar Consulta
          </a>
        </div>
      </div>
    </section>
  )
}

// ── Abordagem ─────────────────────────────────
function Abordagem() {
  return (
    <section className="py-24 px-6" style={{ background: C.cream }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-center">

          {/* Texto — desktop: esquerda; mobile: topo */}
          <div className="w-full md:w-auto md:flex-1 reveal-left">
            <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: C.accent, marginBottom: 12 }}>
              Conheça a Abordagem
            </p>
            <h2 className="font-serif" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: C.royal, lineHeight: 1.2, fontWeight: 400, marginBottom: 20 }}>
              Como eu trabalho
            </h2>
            <div className="divider" style={{ marginBottom: 24, display: 'block' }} />
            <p className="font-serif" style={{ fontSize: '1.1rem', color: C.brown, fontStyle: 'italic', lineHeight: 1.8 }}>
              Um minuto para entender a minha forma de cuidar de você.
            </p>
          </div>

          {/* Vídeo — desktop: direita (360px centrado); mobile: largura total */}
          <div className="abordagem-video-wrap w-full md:w-auto reveal-right"
            style={{ flexShrink: 0 }}>
            <video
              src="/videos/sarah-abordagem.mp4"
              poster={sarahSobre}
              controls
              playsInline
              preload="metadata"
              style={{
                display: 'block',
                width: '100%',
                borderRadius: 4,
                border: `1px solid rgba(161,126,93,0.3)`,
                background: C.royal,
              }}
            />
          </div>

        </div>
      </div>
    </section>
  )
}

// ── Serviços ──────────────────────────────────
function Servicos() {
  const items = [
    { cor: C.royal,   num: '01', titulo: 'Nutrologia Clínica',          chamada: 'Quando o corpo não responde, o problema quase nunca é falta de esforço.', desc: 'Aqui eu investigo metabolismo, inflamação, vitaminas, resistência, intestino e rotina, para entender por que o seu corpo não funciona como deveria e o que precisa ser ajustado para que ele volte ao equilíbrio.' },
    { cor: C.teal,    num: '02', titulo: 'Emagrecimento com Saúde',     chamada: '',                                                                          desc: 'Protocolos individualizados que respeitam o seu metabolismo, sem efeito sanfona e com foco em saúde duradoura.' },
    { cor: C.rose,    num: '03', titulo: 'Equilíbrio Hormonal',         chamada: 'Hormônios não são vilões e nem solução mágica, mas são necessários.',       desc: 'Quando indicados, são usados com critério, contexto e acompanhamento, para devolver equilíbrio e qualidade de vida. Nunca para forçar o corpo além do que ele sustenta.' },
    { cor: C.brown,   num: '04', titulo: 'Medicina Esportiva',          chamada: 'Nem sempre é sobre treinar mais. É sobre preparar melhor o corpo.',         desc: 'Utilizo a medicina do esporte para melhorar força, disposição, recuperação e performance, respeitando o seu nível, a sua fase de vida e os seus limites reais.' },
    { cor: '#2d3a5a', num: '05', titulo: 'Lipedema',                    chamada: 'Quando o ganho de volume, a dor e a inflamação não seguem a lógica comum.', desc: 'O cuidado vai além da estética: envolve diagnóstico correto, manejo metabólico, controle inflamatório e estratégias que respeitam o corpo feminino, sem promessas irreais.' },
    { cor: '#3a4a3a', num: '06', titulo: 'Disbiose Intestinal',         chamada: 'Porque um intestino desregulado impacta tudo: energia, imunidade, inflamação, peso e até o humor.', desc: 'Aqui o nosso foco é restaurar a função, não empilhar suplementos. O intestino volta a trabalhar a favor do corpo e não contra ele.' },
    { cor: '#1a2640', num: '07', titulo: 'Saúde Preventiva',            chamada: '',                                                                          desc: 'Longevidade ativa: prevenção de doenças crônicas, anti-aging e qualidade de vida para as próximas décadas.' },
    { cor: '#3d5a55', num: '08', titulo: 'Estética Corporal Integrada', chamada: '',                                                                          desc: 'Procedimentos estéticos integrados ao processo de saúde: bioestimuladores de colágeno e preenchimento corporal.' },
  ]

  return (
    <section id="serviços" className="py-24 px-6" style={{ background: C.cream }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: C.accent, marginBottom: 12 }}>
            Áreas de atuação
          </p>
          <h2 className="font-serif" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', color: C.royal, lineHeight: 1.2, fontWeight: 400 }}>
            Meus Serviços
          </h2>
          <p className="font-serif" style={{ fontSize: '1.1rem', color: C.brown, fontStyle: 'italic', marginTop: 16, maxWidth: 480, margin: '16px auto 0' }}>
            Um ecossistema de soluções interligadas, onde cada frente conversa com as outras.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, i) => (
            <div key={i}
              className={`card-gold reveal delay-${(i % 4 + 1) * 100} p-8 cursor-default`}
              style={{ background: item.cor }}>
              <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.2em', color: C.accent, opacity: 0.7, marginBottom: 20 }}>
                {item.num}
              </p>
              <h3 className="font-serif text-white" style={{ fontSize: '1.25rem', fontWeight: 400, lineHeight: 1.3, marginBottom: 14 }}>
                {item.titulo}
              </h3>
              <div className="divider" style={{ marginBottom: 14, display: 'block' }} />
              {item.chamada ? (
                <p className="font-serif" style={{ fontSize: '0.95rem', color: C.accent, fontStyle: 'italic', lineHeight: 1.6, marginBottom: 12 }}>
                  {item.chamada}
                </p>
              ) : null}
              <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '14px', color: 'rgba(247,243,239,0.65)', lineHeight: 1.75 }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-12 reveal">
          <a href={WA_LINK} target="_blank" rel="noreferrer"
            className="btn-outline-accent"
            style={{ fontFamily: 'Ysabeau Infant, sans-serif', display: 'inline-block', padding: '14px 40px', border: `1px solid ${C.accent}`, color: C.accent, fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none' }}>
            Agendar Avaliação pelo WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}

// ── Manifesto ─────────────────────────────────
function Manifesto() {
  return (
    <section className="py-32 px-6 text-center" style={{ background: C.royal }}>
      <div className="max-w-3xl mx-auto reveal">
        <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '10px', letterSpacing: '0.3em', textTransform: 'uppercase', color: C.accent, marginBottom: 28 }}>
          O posicionamento
        </p>
        <blockquote className="font-serif text-white" style={{ fontSize: 'clamp(1.7rem, 4vw, 2.8rem)', fontWeight: 300, lineHeight: 1.45 }}>
          Não somos o caminho mais rápido.<br />
          <em style={{ color: C.accent }}>Somos o caminho que funciona.</em>
        </blockquote>
        <div className="divider" style={{ marginTop: 36, display: 'block', margin: '36px auto 0' }} />
        <p className="font-serif text-white/50" style={{ fontSize: '1rem', fontStyle: 'italic', marginTop: 28 }}>
          Saúde é construção, não prescrição. E ninguém deveria adoecer para começar a viver bem.
        </p>
      </div>
    </section>
  )
}

// ── Galeria ───────────────────────────────────
function Galeria() {
  const [current, setCurrent] = useState(0)
  const [visible, setVisible] = useState(true)

  const slides = [
    {
      src: sarahPensativa, word: 'Presença',  sub: 'Cada consulta começa pelo olhar.',
      text: 'A Dra. Sarah dedica tempo para entender você antes de prescrever qualquer coisa. Sua história clínica, sua rotina e suas emoções são a matéria-prima do tratamento.',
    },
    {
      src: sarahEditorial, word: 'Elegância', sub: 'Ciência e estética que se completam.',
      text: 'Nutrologia não é sobre restrição. É sobre equilíbrio inteligente, onde a saúde e a leveza caminham juntas — com respaldo científico e sem abrir mão do prazer de viver.',
    },
    {
      src: sarahDesk,      word: 'Leveza',    sub: 'O resultado que você sente por dentro.',
      text: 'Quando o corpo encontra seu equilíbrio real, a leveza aparece naturalmente. Não só no peso, mas no modo como você acorda, se move e enfrenta o dia.',
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setVisible(false)
      setTimeout(() => { setCurrent(prev => (prev + 1) % slides.length); setVisible(true) }, 500)
    }, 4800)
    return () => clearInterval(timer)
  }, [])

  const goTo = (i) => {
    if (i === current) return
    setVisible(false)
    setTimeout(() => { setCurrent(i); setVisible(true) }, 300)
  }

  const s = slides[current]

  return (
    <section style={{ background: C.royal, overflow: 'hidden' }}>
      <div className="flex flex-col md:flex-row mx-auto w-full galeria-wrapper" style={{ minHeight: '85vh', maxWidth: 1200 }}>
        {/* Coluna foto — 45% da largura desktop, full-width mobile */}
        <div className="relative flex items-center justify-center galeria-foto-col"
          style={{ width: '100%', flex: '0 0 45%', background: C.royal, overflow: 'hidden' }}>
          <div className="galeria-foto-wrap" style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'scale(1)' : 'scale(0.97)',
            transition: 'all 0.7s cubic-bezier(0.16,1,0.3,1)',
            height: '75vh', maxHeight: 680,
          }}>
            <img src={s.src} alt="Dra. Sarah Rocha"
              className="galeria-foto-img"
              style={{
                height: '100%', width: 'auto', objectFit: 'contain', display: 'block',
                WebkitMaskImage: 'linear-gradient(to right, black 55%, transparent 100%)',
                maskImage: 'linear-gradient(to right, black 55%, transparent 100%)',
              }} />
          </div>
        </div>

        <div className="flex flex-col justify-between px-10 md:px-16 py-16 galeria-text-col" style={{ flex: 1, minHeight: '85vh' }}>

          {/* topo: contador + título grande */}
          <div>
            <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.3em', color: 'rgba(161,126,93,0.5)', textTransform: 'uppercase', marginBottom: 28 }}>
              0{current + 1} / 0{slides.length}
            </p>
            <div style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(16px)',
              transition: 'all 0.9s cubic-bezier(0.16,1,0.3,1) 0.1s',
            }}>
              <p className="font-serif text-white galeria-word"
                style={{ fontSize: 'clamp(3.8rem, 7vw, 6rem)', fontStyle: 'italic', fontWeight: 400, lineHeight: 0.95 }}>
                {s.word}
              </p>
            </div>
          </div>

          {/* meio: subtítulo + texto descritivo */}
          <div style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(10px)',
            transition: 'all 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s',
          }}>
            <div className="divider" style={{ marginBottom: 22, display: 'block' }} />
            <p className="font-serif" style={{ fontSize: 'clamp(1.2rem, 2vw, 1.5rem)', fontStyle: 'italic', color: 'rgba(247,243,239,0.7)', lineHeight: 1.5, marginBottom: 20 }}>
              {s.sub}
            </p>
            <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '17px', color: 'rgba(247,243,239,0.45)', lineHeight: 2.0, maxWidth: 520 }}>
              {s.text}
            </p>
          </div>

          {/* base: pontos de navegação */}
          <div className="flex gap-3 galeria-dots">
            {slides.map((_, i) => (
              <button key={i} onClick={() => goTo(i)}
                style={{
                  width: i === current ? 28 : 7, height: 7,
                  background: i === current ? C.accent : 'rgba(247,243,239,0.2)',
                  border: 'none', cursor: 'pointer',
                  transition: 'all 0.5s ease',
                }} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ── Depoimentos ───────────────────────────────
function Depoimentos() {
  const items = [
    { nome: 'Ana Carolina Cravo', sub: 'Local Guide · 5 meses atrás', texto: 'A Dra Sarah é muito atenciosa, pede todos os exames necessários e realiza o atendimento individualizado com muito critério para cada paciente. Já me consulto com ela há 2 anos e tenho sempre ótimos resultados.' },
    { nome: 'Lais Guimarães', sub: '2 meses atrás', texto: 'A Dra. Sarah foi uma grata surpresa para mim, não só como profissional como ser humano que ela é. Sua expertise e sua conduta ética foram além do que eu esperava.' },
    { nome: 'Leonardo Planejamento Jurídico', sub: '5 meses atrás', texto: 'Profissional espetacular! Recomendo a todos! Paciente, dedicada, inteligente demais e preocupada em fornecer o melhor!' },
    { nome: 'Karol Baptista', sub: '2 meses atrás', texto: 'Muito atenciosa. Superou minhas expectativas!! E mudou minha vida pra melhor. Nunca havia passado por uma consulta assim antes!!' },
    { nome: 'Lheiner Roberts', sub: '3 semanas atrás', texto: 'Atenciosa, cuidadosa, detalhista. Super recomendo a Dra. Sarah e mega feliz com meu resultado.' },
    { nome: 'Aurea Peralta', sub: '2 meses atrás', texto: 'Uma profissional de muita excelência no que faz, maravilhosa — super indico.' },
  ]

  return (
    <section id="depoimentos" className="py-24 px-6" style={{ background: C.cream }}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: C.accent, marginBottom: 12 }}>
            Relatos
          </p>
          <h2 className="font-serif" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', color: C.royal, lineHeight: 1.2, fontWeight: 400 }}>
            O que dizem as pacientes
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <div key={i}
              className={`reveal delay-${(i % 2 + 1) * 100} p-8 border`}
              style={{ borderColor: 'rgba(75,49,44,0.2)', background: 'rgba(255,255,255,0.5)' }}>
              <p className="font-serif" style={{ fontSize: '1.05rem', color: C.brown, fontStyle: 'italic', lineHeight: 1.8, marginBottom: 20 }}>
                "{item.texto}"
              </p>
              <div className="flex items-center gap-3">
                <div style={{ width: 32, height: 1, background: C.accent }} />
                <div>
                  <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '12px', color: C.accent, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                    {item.nome}
                  </p>
                  <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', color: 'rgba(75,49,44,0.45)', letterSpacing: '0.05em', marginTop: 2 }}>
                    {item.sub} · ★★★★★
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CTA ───────────────────────────────────────
function CTA() {
  return (
    <section className="py-32 px-6" style={{ background: C.rose }}>
      <div className="max-w-3xl mx-auto text-center reveal">
        <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'rgba(247,243,239,0.55)', marginBottom: 20 }}>
          Dê o primeiro passo
        </p>
        <h2 className="font-serif text-white" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 300, lineHeight: 1.45, marginBottom: 20 }}>
          Você chegou no<br /><em style={{ color: C.accent }}>momento de virada.</em>
        </h2>
        <p className="font-serif text-white/55" style={{ fontSize: '1.1rem', fontStyle: 'italic', marginBottom: 36 }}>
          Algo aconteceu e agora é hora de mudar.<br />A Dra. Sarah está aqui para caminhar junto.
        </p>
        <a href={WA_LINK} target="_blank" rel="noreferrer"
          className="btn-accent"
          style={{ fontFamily: 'Ysabeau Infant, sans-serif', display: 'inline-block', padding: '14px 40px', background: C.accent, color: C.royal, fontSize: '12px', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none', fontWeight: 600 }}>
          Falar pelo WhatsApp
        </a>
      </div>
    </section>
  )
}

// ── Contato ───────────────────────────────────
function Contato() {
  const cardStyle = { borderColor: 'rgba(161,126,93,0.3)' }
  const iconStyle = { fontSize: '1.5rem', color: C.accent, marginBottom: 14 }
  const tituloStyle = { fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: C.accent, marginBottom: 12 }
  const infoStyle = { fontSize: '1rem', lineHeight: 1.75 }

  return (
    <section id="contato" className="py-24 px-6" style={{ background: C.royal }}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16 reveal">
          <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.3em', textTransform: 'uppercase', color: C.accent, marginBottom: 12 }}>
            Localização
          </p>
          <h2 className="font-serif text-white" style={{ fontSize: 'clamp(2.2rem, 4vw, 3.2rem)', lineHeight: 1.2, fontWeight: 400 }}>
            Onde atendo
          </h2>
        </div>

        {/* Linha de cima: Online + WhatsApp */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-8">
          <div className="reveal delay-100 text-center p-6 md:p-8 border" style={cardStyle}>
            <p style={iconStyle}>◇</p>
            <p style={tituloStyle}>Online</p>
            <div className="divider" style={{ marginBottom: 14, display: 'block', margin: '0 auto 14px' }} />
            <p className="font-serif text-white/60 whitespace-pre-line" style={infoStyle}>
              Atendimento online para{'\n'}todo o Brasil
            </p>
          </div>
          <div className="reveal delay-200 text-center p-6 md:p-8 border" style={cardStyle}>
            <p style={iconStyle}>◉</p>
            <p style={tituloStyle}>WhatsApp</p>
            <div className="divider" style={{ marginBottom: 14, display: 'block', margin: '0 auto 14px' }} />
            <p className="font-serif text-white/60 whitespace-pre-line" style={infoStyle}>
              (27) 98839-1889{'\n'}contato@drasarahrocha.com.br
            </p>
          </div>
        </div>

        {/* Linha de baixo: card Presencial + mapa lado a lado */}
        <div className="reveal grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Card Presencial */}
          <div className="text-center p-6 md:p-8 border flex flex-col justify-between" style={cardStyle}>
            <div>
              <p style={iconStyle}>◈</p>
              <p style={tituloStyle}>Presencial</p>
              <div className="divider" style={{ marginBottom: 14, display: 'block', margin: '0 auto 14px' }} />
              <p className="font-serif text-white/60 whitespace-pre-line" style={infoStyle}>
                Nude Clinic{'\n'}Rua Miguel Matte, 10 - Sala 03{'\n'}Pioneiros, Balneário Camboriú, SC{'\n'}CEP 88331-030
              </p>
            </div>
            <div className="mt-6 flex flex-col items-center gap-3">
              <a href="https://www.google.com/maps/dir/?api=1&destination=Nude%20Clinic%20Rua%20Miguel%20Matte%2010%20Sala%2003%20Pioneiros%20Balneario%20Camboriu%20SC"
                target="_blank" rel="noopener noreferrer"
                className="btn-accent"
                style={{ fontFamily: 'Ysabeau Infant, sans-serif', display: 'inline-block', padding: '10px 24px', background: C.accent, color: C.royal, fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none', fontWeight: 600 }}>
                Como Chegar
              </a>
              <a href="https://www.google.com/maps/search/?api=1&query=Nude%20Clinic%20Rua%20Miguel%20Matte%2010%20Sala%2003%20Pioneiros%20Balneario%20Camboriu%20SC"
                target="_blank" rel="noopener noreferrer"
                style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(161,126,93,0.5)', textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = C.accent}
                onMouseLeave={e => e.target.style.color = 'rgba(161,126,93,0.5)'}>
                Abrir no Google Maps ↗
              </a>
            </div>
            {/* Bloco Google */}
            <div style={{ marginTop: 24, paddingTop: 20, borderTop: '1px solid rgba(161,126,93,0.2)' }}>
              <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(247,243,239,0.35)', marginBottom: 6 }}>
                Google Maps
              </p>
              <p style={{ fontFamily: 'Playfair Display, serif', fontSize: '1.6rem', color: C.accent, fontWeight: 700, lineHeight: 1, marginBottom: 4 }}>
                4,9 ★
              </p>
              <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '13px', color: 'rgba(247,243,239,0.45)', marginBottom: 14 }}>
                38 avaliações no Google
              </p>
              <a href="https://www.google.com/maps/search/?api=1&query=Nude%20Clinic%20Rua%20Miguel%20Matte%2010%20Sala%2003%20Pioneiros%20Balneario%20Camboriu%20SC"
                target="_blank" rel="noopener noreferrer"
                className="btn-accent"
                style={{ fontFamily: 'Ysabeau Infant, sans-serif', display: 'inline-block', padding: '8px 20px', background: C.accent, color: C.royal, fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', textDecoration: 'none', fontWeight: 600 }}>
                Ver Avaliações no Google
              </a>
            </div>
          </div>

          {/* Mapa embutido */}
          <div style={{ borderRadius: 4, overflow: 'hidden', border: '1px solid rgba(161,126,93,0.3)', minHeight: 280 }}>
            <iframe
              src="https://www.google.com/maps?q=Nude%20Clinic%20Rua%20Miguel%20Matte%2010%20Sala%2003%20Pioneiros%20Balneario%20Camboriu%20SC&output=embed"
              title="Mapa da Nude Clinic, Balneário Camboriú"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              style={{ width: '100%', height: '100%', minHeight: 280, display: 'block', border: 'none' }}
            />
          </div>
        </div>

        <div className="text-center mt-12 reveal">
          <a href={WA_LINK} target="_blank" rel="noreferrer"
            className="btn-accent"
            style={{ fontFamily: 'Ysabeau Infant, sans-serif', display: 'inline-flex', alignItems: 'center', gap: 12, padding: '14px 32px', background: C.accent, color: C.royal, fontSize: '12px', letterSpacing: '0.15em', textTransform: 'uppercase', textDecoration: 'none', fontWeight: 600 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Falar com a Dra. Sarah
          </a>
        </div>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────
function Footer() {
  return (
    <footer className="py-10 px-6 text-center"
      style={{ background: C.royal, borderTop: '1px solid rgba(161,126,93,0.15)' }}>
      <div className="flex justify-center items-center gap-3 mb-4">
        <LogoSymbol size={28} variant="claro" />
        <p className="font-serif" style={{ fontSize: '13px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(247,243,239,0.5)', fontWeight: 400 }}>
          Dra. Sarah Rocha
        </p>
      </div>
      <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase', color: 'rgba(247,243,239,0.25)' }}>
        © 2026 Dra. Sarah Rocha · Emagrecimento e Estética Corporal · CRM 37343
      </p>
      <p style={{ fontFamily: 'Ysabeau Infant, sans-serif', fontSize: '10px', color: 'rgba(247,243,239,0.15)', marginTop: 6 }}>
        Balneário Camboriú, SC · Atendimento presencial e online
      </p>
    </footer>
  )
}

// ── App ───────────────────────────────────────
export default function App() {
  useReveal()

  return (
    <>
      {!REDUCED && <Intro />}
      <Navbar />
      <Hero />
      <Diferenciais />
      <Sobre />
      <Abordagem />
      <Servicos />
      <Manifesto />
      <Galeria />
      <Depoimentos />
      <CTA />
      <Contato />
      <Footer />
    </>
  )
}
