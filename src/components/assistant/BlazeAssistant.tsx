import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, Send, X, Info } from 'lucide-react'
import { BlazeAICore, type AIState } from '@/components/three/BlazeAICore'
import { GlassButton } from '@/components/ui/GlassButton'
import { cn } from '@/lib/cn'

type Msg = { id: number; role: 'user' | 'ai'; text: string }

const QUICK = [
  'Which course should I start?',
  'Explain the Tech League',
  'How do I build a portfolio?',
  'What is the Skill Universe?',
]

/** Canned, clearly-labelled demo replies — no live model is connected. */
function reply(q: string): string {
  const s = q.toLowerCase()
  if (s.includes('course') || s.includes('start') || s.includes('learn'))
    return 'For a first step, the Certification in AI-Powered Data Analytics is the most forgiving entry point — Excel, SQL and Power BI before Python. If you already code, the Forward Deployment Engineering program goes straight to production AI. You can compare every path in the Learn section.'
  if (s.includes('tech league') || s.includes('hackathon'))
    return 'The Tech League is a build week followed by a judged demo day. Teams of two to four take on a brief drawn from a real industry problem, then present a working prototype. The Arena section walks through the current season and a sample team workspace.'
  if (s.includes('portfolio') || s.includes('project'))
    return 'Build in public: ship a small capstone, write a short case study about the trade-offs you made, and post it in the Community. Evidence of decisions beats a list of certificates every time.'
  if (s.includes('skill universe') || s.includes('universe'))
    return 'The Skill Universe maps how technologies depend on each other — Python before Machine Learning, React before Node. Tap a node in the Learn section to see what it unlocks and what it needs first.'
  return 'This is a demonstration assistant running on sample data, so I can only illustrate the experience — not answer from a live Fireblaze system. Try one of the suggested prompts to see how BLAZE would respond.'
}

export function BlazeAssistant() {
  const [open, setOpen] = useState(false)
  const [state, setState] = useState<AIState>('idle')
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: 0,
      role: 'ai',
      text: 'I am BLAZE, the Fireblaze AI guide. This is a functioning demo with labelled sample responses — no live model or Fireblaze system is connected.',
    },
  ])
  const [draft, setDraft] = useState('')
  const scroller = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])

  useEffect(() => {
    setState(open ? 'listening' : 'idle')
  }, [open])

  /* opened from the dashboard quick-access tile */
  useEffect(() => {
    const openIt = () => setOpen(true)
    window.addEventListener('blaze:open', openIt)
    return () => window.removeEventListener('blaze:open', openIt)
  }, [])

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight, behavior: 'smooth' })
  }, [messages, state])

  useEffect(() => () => timers.current.forEach((t) => clearTimeout(t)), [])

  const send = (text: string) => {
    const q = text.trim()
    if (!q) return
    setDraft('')
    setMessages((m) => [...m, { id: Date.now(), role: 'user', text: q }])
    setState('processing')
    const t1 = window.setTimeout(() => {
      setState('responding')
      setMessages((m) => [...m, { id: Date.now() + 1, role: 'ai', text: reply(q) }])
    }, 900)
    const t2 = window.setTimeout(() => setState('listening'), 2600)
    timers.current.push(t1, t2)
  }

  return (
    <>
      {/* floating trigger */}
      <button
        onClick={() => setOpen((o) => !o)}
        aria-label={open ? 'Close BLAZE assistant' : 'Open BLAZE assistant'}
        className={cn(
          'glass-strong edge-light fixed bottom-24 right-4 z-[70] grid h-14 w-14 place-items-center rounded-2xl text-accent transition-transform hover:scale-105 lg:bottom-6',
          'shadow-[0_18px_40px_-16px_rgba(255,129,40,.75)]',
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ opacity: 0 }}>
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span key="s" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}>
              <Sparkles size={22} />
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="glass-strong edge-light fixed bottom-[10.5rem] right-4 z-[70] flex max-h-[70dvh] w-[min(92vw,380px)] flex-col overflow-hidden rounded-3xl lg:bottom-24"
          >
            {/* core */}
            <div className="relative">
              <BlazeAICore state={state} className="h-[168px] w-full" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(16,16,16,.55))] px-4 pb-3 pt-8">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[14px] font-bold tracking-[0.14em] text-1">BLAZE</span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#ffb16b]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                    {state}
                  </span>
                </div>
              </div>
            </div>

            {/* messages */}
            <div ref={scroller} className="flex max-h-[34dvh] flex-col gap-3 overflow-y-auto px-4 py-4">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={cn(
                    'max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed',
                    m.role === 'user'
                      ? 'self-end bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]'
                      : 'self-start border border-[var(--hairline)] bg-[var(--glass-bg)] text-2',
                  )}
                >
                  {m.text}
                </div>
              ))}
              {state === 'processing' && (
                <div className="self-start rounded-2xl border border-[var(--hairline)] bg-[var(--glass-bg)] px-3.5 py-3">
                  <span className="inline-flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-[var(--accent)]"
                        style={{ animationDelay: `${i * 0.12}s` }}
                      />
                    ))}
                  </span>
                </div>
              )}
            </div>

            {/* quick prompts */}
            <div className="no-scrollbar flex gap-2 overflow-x-auto px-4 pb-2">
              {QUICK.map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="shrink-0 rounded-full border border-[var(--hairline-strong)] px-3 py-1.5 text-[11.5px] text-2 transition-colors hover:border-[rgba(255,129,40,.4)] hover:text-1"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* composer */}
            <div className="flex items-center gap-2 border-t border-[var(--hairline)] p-3">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && send(draft)}
                placeholder="Ask BLAZE anything…"
                aria-label="Message BLAZE"
                className="h-10 flex-1 rounded-xl border border-[var(--hairline)] bg-[var(--glass-bg)] px-3 text-[13px] text-1 outline-none placeholder:text-3 focus:border-[rgba(255,129,40,.5)]"
              />
              <GlassButton size="sm" iconLeft={<Send size={14} />} disabled={!draft.trim()} onClick={() => send(draft)}>
                Send
              </GlassButton>
            </div>

            <div className="flex items-start gap-2 border-t border-[var(--hairline)] px-4 py-2.5 text-[10.5px] leading-relaxed text-3">
              <Info size={12} className="mt-0.5 shrink-0" />
              Demo assistant. Responses are illustrative sample text — no API keys, live model or
              Fireblaze data are used.
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
