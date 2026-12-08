import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Moon,
  Sun,
  Download,
  RotateCcw,
  Bell,
  Sparkles,
  ArrowRight,
  Palette,
  Smartphone,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import { GlassCard, SampleBadge, SectionHeading } from '@/components/ui/primitives'
import { Toggle } from '@/components/ui/form'
import { Sheet } from '@/components/ui/Modal'
import { useTheme, type ThemeName } from '@/store/theme'
import { useApp } from '@/store/app'
import { CREATOR, DISCLAIMER } from '@/lib/brand'
import { cn } from '@/lib/cn'

type InstallEvent = Event & { prompt: () => Promise<void> }

function useInstallPrompt() {
  const [event, setEvent] = useState<InstallEvent | null>(null)
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault()
      setEvent(e as InstallEvent)
    }
    window.addEventListener('beforeinstallprompt', handler)
    return () => window.removeEventListener('beforeinstallprompt', handler)
  }, [])
  return {
    available: !!event,
    install: async () => {
      await event?.prompt()
      setEvent(null)
    },
  }
}

const THEMES: { id: ThemeName; label: string; blurb: string; swatch: string[] }[] = [
  {
    id: 'obsidian',
    label: 'Obsidian',
    blurb: 'Dark, cinematic, ember-lit.',
    swatch: ['#0a0a0b', '#171717', '#FF8128'],
  },
  {
    id: 'crystal',
    label: 'Crystal',
    blurb: 'Bright, airy, daylight-ready.',
    swatch: ['#fdf7f1', '#ffffff', '#E85D16'],
  },
]

export default function Settings() {
  const { theme, setTheme, reducedMotion, setReducedMotion } = useTheme()
  const { notifications, updateNotifications, resetDemo, xp, streak, completedLessons, solvedChallenges } =
    useApp()
  const install = useInstallPrompt()
  const [confirmReset, setConfirmReset] = useState(false)

  return (
    <div className="flex flex-col gap-7 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Settings"
          title="Make Fireblaze yours"
          sub="Appearance, notifications and app behaviour. Preferences are stored locally on this device."
        />
        <SampleBadge label="Local preferences" />
      </div>

      {/* appearance */}
      <GlassCard className="p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Palette size={16} className="text-[#ff9d4d]" />
          <h2 className="font-display text-[15px] font-bold text-1">Appearance</h2>
        </div>
        <p className="mt-1.5 text-[12.5px] text-2">Two themes designed independently — not a simple inversion.</p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {THEMES.map((t) => {
            const on = theme === t.id
            return (
              <button
                key={t.id}
                onClick={() => setTheme(t.id)}
                className={cn(
                  'flex items-center gap-4 rounded-2xl border p-4 text-left transition-colors',
                  on ? 'border-[rgba(255,129,40,.5)] bg-[rgba(255,129,40,.06)]' : 'border-[var(--hairline)] hover:border-[var(--hairline-strong)]',
                )}
              >
                <span className="flex -space-x-2">
                  {t.swatch.map((c) => (
                    <span
                      key={c}
                      className="h-9 w-9 rounded-full border border-[var(--hairline-strong)]"
                      style={{ background: c }}
                    />
                  ))}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="text-[13.5px] font-semibold text-1">{t.label}</span>
                    {t.id === 'obsidian' ? (
                      <Moon size={13} className="text-3" />
                    ) : (
                      <Sun size={13} className="text-3" />
                    )}
                  </span>
                  <span className="mt-0.5 block text-[11.5px] text-3">{t.blurb}</span>
                </span>
                {on && <CheckCircle2 size={18} className="shrink-0 text-[#ff9d4d]" />}
              </button>
            )
          })}
        </div>

        <div className="mt-2 border-t border-[var(--hairline)] pt-2">
          <Toggle
            id="reduce-motion"
            checked={reducedMotion}
            onChange={setReducedMotion}
            label="Reduce motion"
            description="Minimises animation across the experience. Your operating-system setting is always respected."
          />
        </div>
      </GlassCard>

      {/* notifications */}
      <GlassCard className="p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-[#ff9d4d]" />
          <h2 className="font-display text-[15px] font-bold text-1">Notifications</h2>
        </div>
        <p className="mt-1.5 text-[12.5px] text-2">
          Demonstration preferences — no emails or pushes are actually sent.
        </p>
        <div className="mt-2 flex flex-col divide-y divide-[var(--hairline)]">
          <Toggle
            id="n-email"
            checked={notifications.email}
            onChange={(v) => updateNotifications({ email: v })}
            label="Email updates"
            description="Weekly progress summaries and course announcements."
          />
          <Toggle
            id="n-push"
            checked={notifications.push}
            onChange={(v) => updateNotifications({ push: v })}
            label="Push notifications"
            description="Streak reminders and daily challenge nudges."
          />
          <Toggle
            id="n-weekly"
            checked={notifications.weekly}
            onChange={(v) => updateNotifications({ weekly: v })}
            label="Weekly digest"
            description="What happened in your tracks and communities."
          />
          <Toggle
            id="n-community"
            checked={notifications.community}
            onChange={(v) => updateNotifications({ community: v })}
            label="Community activity"
            description="Replies, follows and mentions."
          />
        </div>
      </GlassCard>

      {/* app / PWA */}
      <GlassCard className="p-5 sm:p-6">
        <div className="flex items-center gap-2">
          <Smartphone size={16} className="text-[#ff9d4d]" />
          <h2 className="font-display text-[15px] font-bold text-1">Install as an app</h2>
        </div>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-2">
          Fireblaze is a progressive web app: install it to your home screen for a standalone,
          full-screen experience with an offline fallback.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <GlassButton
            iconLeft={<Download size={15} />}
            disabled={!install.available}
            onClick={install.install}
          >
            {install.available ? 'Install Fireblaze' : 'Installation unavailable here'}
          </GlassButton>
          <span className="text-[11.5px] text-3">
            {install.available
              ? 'Your browser supports installation.'
              : 'Install prompts appear on supported browsers over HTTPS.'}
          </span>
        </div>
      </GlassCard>

      {/* data */}
      <GlassCard className="p-5 sm:p-6">
        <h2 className="font-display text-[15px] font-bold text-1">Demo data</h2>
        <p className="mt-1.5 text-[12.5px] leading-relaxed text-2">
          Your progress is stored in this browser only. Resetting clears XP, streaks, saved items and
          profile edits.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <div className="flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[11px] text-3">
            <span>{xp.toLocaleString()} XP</span>
            <span>{streak}d streak</span>
            <span>{completedLessons.length} lessons</span>
            <span>{solvedChallenges.length} challenges</span>
          </div>
          <GlassButton
            variant="destructive"
            size="sm"
            iconLeft={<RotateCcw size={14} />}
            onClick={() => setConfirmReset(true)}
          >
            Reset demo data
          </GlassButton>
        </div>
      </GlassCard>

      {/* about */}
      <GlassCard className="p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="font-display text-[14px] font-bold text-1">{CREATOR.role}</div>
            <div className="mt-1 text-[13px] text-2">
              Designed &amp; developed by {CREATOR.name}
            </div>
            <div className="text-[12.5px] text-3">{CREATOR.titles}</div>
          </div>
          <div className="flex flex-wrap gap-2">
            <a href={CREATOR.portfolio} target="_blank" rel="noreferrer noopener">
              <GlassButton variant="secondary" size="sm" iconRight={<ExternalLink size={13} />}>
                Portfolio
              </GlassButton>
            </a>
            <NavLink to="/presentation">
              <GlassButton variant="ghost" size="sm" iconRight={<ArrowRight size={13} />}>
                Case study
              </GlassButton>
            </NavLink>
          </div>
        </div>
        <p className="mt-4 max-w-3xl border-t border-[var(--hairline)] pt-3 text-[11.5px] leading-relaxed text-3">
          {DISCLAIMER}
        </p>
      </GlassCard>

      <DialogConfirm
        open={confirmReset}
        onClose={() => setConfirmReset(false)}
        onConfirm={() => {
          resetDemo()
          setConfirmReset(false)
        }}
      />

      <div className="flex items-center gap-2 text-[11.5px] text-3">
        <Sparkles size={13} className="text-[#ff9d4d]" />
        All preferences stay on your device — no account required.
      </div>
    </div>
  )
}

function DialogConfirm({
  open,
  onClose,
  onConfirm,
}: {
  open: boolean
  onClose: () => void
  onConfirm: () => void
}) {
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Reset demo data?"
      footer={
        <>
          <GlassButton variant="destructive" onClick={onConfirm} iconLeft={<RotateCcw size={15} />}>
            Yes, reset everything
          </GlassButton>
          <GlassButton variant="ghost" onClick={onClose}>
            Cancel
          </GlassButton>
        </>
      }
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-[13.5px] leading-relaxed text-2"
      >
        This clears your XP, streak, completed lessons, solved challenges, badges, saved items and
        profile edits from this browser. It cannot be undone.
      </motion.p>
    </Sheet>
  )
}
