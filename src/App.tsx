import { useEffect, useRef } from 'react'
import { ArrowRight, Headphones, ShieldCheck, Zap } from 'lucide-react'

const WA = 'https://w.app/vaotxf'

/* ------------------------------- Components ------------------------------- */

function WhatsAppIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  )
}

function CrownLogo({ className = 'h-20 w-auto', style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 130 96" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="crownGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff3c4" />
          <stop offset="45%" stopColor="#f5b301" />
          <stop offset="100%" stopColor="#8f5c05" />
        </linearGradient>
        <linearGradient id="hatRed" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
      </defs>
      <path
        d="M12 78 L18 34 L40 56 L65 22 L90 56 L112 34 L118 78 Z"
        fill="url(#crownGold)"
        stroke="#6b4308"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="18" cy="30" r="5" fill="url(#crownGold)" stroke="#6b4308" strokeWidth="1.5" />
      <circle cx="65" cy="18" r="6" fill="url(#crownGold)" stroke="#6b4308" strokeWidth="1.5" />
      <circle cx="112" cy="30" r="5" fill="url(#crownGold)" stroke="#6b4308" strokeWidth="1.5" />
      <rect x="12" y="78" width="106" height="9" rx="3" fill="#b87a04" stroke="#6b4308" strokeWidth="1.5" />
      <circle cx="38" cy="82.5" r="2.6" fill="#dc2626" />
      <circle cx="65" cy="82.5" r="2.6" fill="#16a34a" />
      <circle cx="92" cy="82.5" r="2.6" fill="#dc2626" />
      <g transform="translate(88,-4) rotate(16)">
        <path d="M2 36 C10 12 32 2 48 8 C55 11 55 19 48 23 C36 29 18 33 10 42 Z" fill="url(#hatRed)" />
        <ellipse cx="12" cy="42" rx="15" ry="6.5" fill="#ffffff" />
        <circle cx="50" cy="20" r="6.5" fill="#ffffff" />
      </g>
    </svg>
  )
}

function Ornament({ className = '', delay = 0, size = 48 }: { className?: string; delay?: number; size?: number }) {
  return (
    <div
      className={`animate-sway pointer-events-none absolute z-[3] ${className}`}
      style={{ animationDelay: `${delay}s` }}
      aria-hidden="true"
    >
      <div className="mx-auto h-10 w-px bg-gradient-to-b from-transparent via-gold-300/70 to-gold-300/70 sm:h-16" />
      <div className="mx-auto -mt-1 h-2 w-3 rounded-sm bg-gold-600" />
      <div
        className="rounded-full"
        style={{
          width: size,
          height: size,
          background: 'radial-gradient(circle at 32% 28%, #fff6cf 0%, #ffd23f 38%, #d99a06 68%, #6b4308 100%)',
          boxShadow: '0 0 26px rgba(245,179,1,.5), inset -6px -8px 14px rgba(0,0,0,.45)',
        }}
      />
    </div>
  )
}

function LightsRow() {
  const colors = ['#ffd23f', '#ef4444', '#22c55e', '#ffffff', '#f5b301']
  const bulbs = Array.from({ length: 48 })
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-[3] overflow-hidden" aria-hidden="true">
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />
      <div className="flex justify-between px-1 pt-1">
        {bulbs.map((_, i) => (
          <span
            key={i}
            className="animate-twinkle block h-1.5 w-1.5 shrink-0 rounded-full"
            style={{
              backgroundColor: colors[i % colors.length],
              boxShadow: `0 0 8px ${colors[i % colors.length]}`,
              animationDelay: `${(i % 8) * 0.22}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

function GiftBox({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute z-[3] hidden lg:block ${className}`} aria-hidden="true">
      <div className="relative">
        <div className="absolute -top-4 left-1/2 -translate-x-1/2">
          <div className="h-4 w-8 rounded-full border-[5px] border-red-700" />
        </div>
        <div className="h-5 w-28 rounded-t-md bg-gradient-to-b from-gold-200 to-gold-500" />
        <div className="relative h-20 w-28 rounded-b-md bg-gradient-to-br from-gold-300 via-gold-500 to-gold-700">
          <div className="absolute left-1/2 top-0 h-full w-5 -translate-x-1/2 bg-red-700" />
        </div>
      </div>
    </div>
  )
}

function SnowCanvas() {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let raf = 0
    let w = 0
    let h = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    type P = { x: number; y: number; r: number; s: number; drift: number; phase: number; gold: boolean }
    let parts: P[] = []
    const resize = () => {
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      canvas.style.width = w + 'px'
      canvas.style.height = h + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.min(80, Math.floor(w / 14))
      parts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2.2 + 0.6,
        s: Math.random() * 0.7 + 0.25,
        drift: Math.random() * 0.6 + 0.2,
        phase: Math.random() * Math.PI * 2,
        gold: Math.random() > 0.45,
      }))
    }
    resize()
    window.addEventListener('resize', resize)
    let t = 0
    const tick = () => {
      t += 0.008
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        p.y += p.s
        p.x += Math.sin(t + p.phase) * p.drift * 0.4
        if (p.y > h + 4) {
          p.y = -4
          p.x = Math.random() * w
        }
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.gold ? 'rgba(245,179,1,0.75)' : 'rgba(255,255,255,0.6)'
        ctx.shadowColor = p.gold ? 'rgba(245,179,1,0.9)' : 'rgba(255,255,255,0.8)'
        ctx.shadowBlur = 6
        ctx.fill()
        ctx.shadowBlur = 0
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-[2]" aria-hidden="true" />
}

/* ----------------------------------- App ----------------------------------- */

export default function App() {
  const benefits = [
    { icon: ShieldCheck, label: 'ESTRUTURAS SEGURAS' },
    { icon: Zap, label: 'ENTREGA RÁPIDA' },
    { icon: Headphones, label: 'SUPORTE ESPECIALIZADO' },
  ]

  return (
    <div className="relative flex h-[100dvh] flex-col overflow-hidden bg-[#030303] font-sans text-white">
      <SnowCanvas />

      {/* Top bar */}
      <div className="relative z-40 bg-gradient-to-r from-red-800 via-red-600 to-red-800 px-3 py-1.5 text-center">
        <p className="text-[10px] font-extrabold tracking-[0.2em] text-white sm:text-xs">
          OFERTA ESPECIAL DE VÉSPERA DE NATAL — 50% OFF HOJE
        </p>
      </div>

      {/* Single screen */}
      <section className="relative flex flex-1 flex-col items-center justify-center overflow-hidden px-4">
        {/* Background glows */}
        <div className="pointer-events-none absolute -top-32 left-1/2 h-[380px] w-[700px] -translate-x-1/2 rounded-full bg-gold-500/15 blur-[110px]" />
        <div className="pointer-events-none absolute -left-32 top-1/3 h-72 w-72 rounded-full bg-red-700/10 blur-[90px]" />
        <div className="pointer-events-none absolute -right-32 top-1/3 h-72 w-72 rounded-full bg-gold-600/10 blur-[90px]" />

        <LightsRow />
        <Ornament className="left-2 top-0 sm:left-8" size={46} />
        <Ornament className="right-2 top-0 sm:right-8" delay={0.6} size={46} />
        <Ornament className="left-14 top-0 hidden sm:block" delay={1.2} size={30} />
        <Ornament className="right-14 top-0 hidden sm:block" delay={1.8} size={30} />
        <GiftBox className="bottom-4 left-5" />
        <GiftBox className="bottom-4 right-5" />

        <div className="relative z-10 flex w-full max-w-3xl flex-col items-center gap-[1.1vh] py-2 text-center">
          {/* Crown + brand */}
          <div className="animate-floaty">
            <CrownLogo style={{ height: 'clamp(3.2rem, 9vh, 5.5rem)' } as React.CSSProperties} />
          </div>
          <h1
            className="text-silver-grad font-display leading-none tracking-wide"
            style={{ fontSize: 'clamp(1.7rem, 4.6vh, 3rem)', filter: 'drop-shadow(0 4px 14px rgba(0,0,0,.8))' }}
          >
            AUREON INC
          </h1>

          {/* Package badge */}
          <div className="inline-flex items-center rounded-lg border border-gold-400/60 bg-black/70 px-4 py-1.5 shadow-[0_0_30px_rgba(245,179,1,.25)]">
            <span
              className="text-silver-grad font-display tracking-wider"
              style={{ fontSize: 'clamp(0.9rem, 2.4vh, 1.5rem)' }}
            >
              PACOTE ESPECIAL DE
            </span>
          </div>

          {/* 7 BMS */}
          <div
            className="text-gold-grad font-display italic leading-[0.95]"
            style={{
              fontSize: 'clamp(3rem, min(12.5vh, 20vw), 7rem)',
              filter: 'drop-shadow(0 5px 0 rgba(143,92,5,.85)) drop-shadow(0 16px 34px rgba(0,0,0,.75))',
            }}
          >
            7 BMS
          </div>

          {/* DE 250 ∞ */}
          <div className="flex items-center gap-2.5 rounded-full bg-gradient-to-b from-gold-200 via-gold-400 to-gold-600 px-6 py-1.5 shadow-[0_10px_30px_rgba(245,179,1,.35)]">
            <span className="font-display tracking-wide text-black" style={{ fontSize: 'clamp(1.1rem, 3vh, 1.9rem)' }}>
              DE 250
            </span>
            <span className="font-display text-[#0081fb]" style={{ fontSize: 'clamp(1.3rem, 3.4vh, 2.1rem)' }}>
              ∞
            </span>
          </div>

          {/* Price */}
          <div className="relative mt-[0.5vh]">
            <p className="font-bold tracking-wide text-zinc-300" style={{ fontSize: 'clamp(0.85rem, 2.2vh, 1.3rem)' }}>
              DE R${' '}
              <span className="relative inline-block">
                679,90
                <span className="absolute left-0 top-1/2 h-[3px] w-full -rotate-3 rounded bg-red-600" />
              </span>
            </p>
            <div className="mt-1 inline-block rounded-md border-2 border-gold-400 bg-black/70 px-3 py-0.5">
              <span className="font-display tracking-widest text-gold-300" style={{ fontSize: 'clamp(0.8rem, 2vh, 1.2rem)' }}>
                POR APENAS:
              </span>
            </div>
            <div
              className="text-gold-grad font-display leading-none"
              style={{
                fontSize: 'clamp(2.5rem, min(9.5vh, 15vw), 5rem)',
                filter: 'drop-shadow(0 5px 0 rgba(143,92,5,.85)) drop-shadow(0 16px 34px rgba(0,0,0,.75))',
              }}
            >
              R$ 334<span className="align-top text-[0.45em]">,90</span>
            </div>

            {/* Red tag — desktop (side) */}
            <div className="absolute -right-44 top-3 hidden w-40 rotate-[-4deg] rounded-xl bg-gradient-to-b from-red-500 to-red-700 px-3 py-2 shadow-[0_10px_30px_rgba(220,38,38,.45)] sm:block">
              <p className="font-display text-sm leading-tight text-white">OFERTA ESPECIAL DE VÉSPERA DE NATAL!</p>
            </div>
          </div>

          {/* Red tag — mobile (below price) */}
          <div className="rotate-[-3deg] rounded-xl bg-gradient-to-b from-red-500 to-red-700 px-4 py-1.5 shadow-[0_10px_30px_rgba(220,38,38,.45)] sm:hidden">
            <p className="font-display text-xs leading-tight text-white">OFERTA ESPECIAL DE VÉSPERA DE NATAL!</p>
          </div>

          {/* Gold banner */}
          <div className="mt-[0.5vh] max-w-md rounded-full bg-gradient-to-b from-gold-200 via-gold-400 to-gold-600 px-5 py-1.5 shadow-[0_8px_24px_rgba(245,179,1,.3)]">
            <p className="font-display leading-tight tracking-wide text-black" style={{ fontSize: 'clamp(0.6rem, 1.6vh, 0.85rem)' }}>
              GARANTA JÁ SEU PACOTE E ESCALE SUAS CAMPANHAS COM TRANQUILIDADE!
            </p>
          </div>

          {/* WhatsApp CTA */}
          <a
            href={WA}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              ;(window as unknown as { fbq?: (...args: unknown[]) => void }).fbq?.('track', 'Contact')
            }}
            className="btn-pulse shine group mt-[0.5vh] inline-flex w-full max-w-md items-center justify-center gap-3 rounded-2xl bg-gradient-to-b from-[#2fe06b] to-[#128c7e] px-6 font-extrabold text-white shadow-[0_10px_40px_-8px_rgba(37,211,102,0.6)] transition-transform duration-200 hover:scale-[1.03] active:scale-95 sm:w-auto sm:px-10"
            style={{ paddingTop: 'clamp(0.8rem, 2vh, 1.1rem)', paddingBottom: 'clamp(0.8rem, 2vh, 1.1rem)', fontSize: 'clamp(0.95rem, 2.4vh, 1.25rem)' }}
          >
            <WhatsAppIcon className="h-6 w-6 shrink-0" />
            <span>ME CHAMAR NO WHATSAPP</span>
            <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-1" />
          </a>
          <p className="text-[11px] text-zinc-400">Resposta em minutos • Sem compromisso</p>

          {/* Benefits */}
          <div className="mt-[0.5vh] grid w-full max-w-xl grid-cols-3 divide-x divide-gold-500/25 rounded-xl border border-gold-500/25 bg-black/50 py-2.5 backdrop-blur">
            {benefits.map((b) => (
              <div key={b.label} className="flex flex-col items-center gap-1 px-1">
                <b.icon className="h-5 w-5 text-gold-400" />
                <span className="text-center text-[9px] font-bold tracking-wider text-zinc-200 sm:text-xs">{b.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiny footer */}
      <p className="relative z-10 pb-1.5 text-center text-[10px] text-zinc-600">© Aureon Inc</p>
    </div>
  )
}
