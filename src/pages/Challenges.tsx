import { useMemo, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  CheckCircle2,
  XCircle,
  Play,
  Clock,
  Zap,
  Code2,
  ListChecks,
  Trophy,
  ArrowRight,
  Info,
} from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import {
  Chip,
  GlassCard,
  Progress,
  SampleBadge,
  SectionHeading,
} from '@/components/ui/primitives'
import { CHALLENGES, type Challenge } from '@/data/fireblaze'
import { useApp } from '@/store/app'
import { cn } from '@/lib/cn'

/* ------------------------------------------------------------
   Local, honest "check" — no code leaves the browser and no
   remote execution is claimed. We run a lightweight structural
   check against the reference solution's key ideas.
   ------------------------------------------------------------ */
function structuralCheck(code: string, solution: string) {
  const strip = (s: string) => s.replace(/\s+/g, ' ').trim()
  const keyTokens = strip(solution)
    .split(/[^A-Za-z_]+/)
    .filter((t) => t.length > 2)
  const uniq = Array.from(new Set(keyTokens))
  const hits = uniq.filter((t) => code.includes(t))
  const ratio = uniq.length ? hits.length / uniq.length : 0
  return { pass: ratio > 0.45, ratio }
}

const DIFF_TONE = {
  Easy: 'text-[#7ddc9a] border-[rgba(125,220,154,.3)] bg-[rgba(125,220,154,.1)]',
  Medium: 'text-[#ffb16b] border-[rgba(255,177,107,.35)] bg-[rgba(255,177,107,.12)]',
  Hard: 'text-[#ff8a7a] border-[rgba(255,138,122,.35)] bg-[rgba(255,138,122,.12)]',
}

export default function Challenges() {
  const { solvedChallenges, solveChallenge, xp } = useApp()
  const [activeId, setActiveId] = useState(CHALLENGES[0].id)
  const active = CHALLENGES.find((c) => c.id === activeId)!
  const [code, setCode] = useState(active.starter)
  const [result, setResult] = useState<{ pass: boolean; ratio: number } | null>(null)
  const [showSolution, setShowSolution] = useState(false)
  const [picked, setPicked] = useState<number | null>(null)

  const solvedCount = CHALLENGES.filter((c) => solvedChallenges.includes(c.id)).length
  const pct = (solvedCount / CHALLENGES.length) * 100

  const select = (c: Challenge) => {
    setActiveId(c.id)
    setCode(c.starter)
    setResult(null)
    setShowSolution(false)
    setPicked(null)
  }

  return (
    <div className="flex flex-col gap-7 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Compete"
          title="Daily challenges & weekly competitions"
          sub="Proposed engagement layer: short technical problems with immediate feedback, XP and a college leaderboard."
        />
        <SampleBadge label="Proposed enhancement" />
      </div>

      {/* progress strip */}
      <GlassCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]">
              <Zap size={20} />
            </div>
            <div>
              <div className="font-display text-[15px] font-bold text-1">
                {solvedCount} of {CHALLENGES.length} solved
              </div>
              <div className="text-[12px] text-3">{xp.toLocaleString()} XP earned overall</div>
            </div>
          </div>
          <div className="min-w-[180px] flex-1 sm:max-w-xs">
            <Progress value={pct} />
          </div>
          <NavLink to="/hackathons">
            <GlassButton variant="secondary" size="sm" iconRight={<ArrowRight size={14} />}>
              Hackathon Arena
            </GlassButton>
          </NavLink>
        </div>
      </GlassCard>

      <div className="grid gap-5 lg:grid-cols-[0.83fr_1.17fr]">
        {/* list */}
        <div className="flex flex-col gap-2.5">
          {CHALLENGES.map((c) => {
            const on = c.id === activeId
            const done = solvedChallenges.includes(c.id)
            return (
              <button
                key={c.id}
                onClick={() => select(c)}
                className={cn(
                  'glass edge-light flex items-start gap-3 rounded-2xl p-4 text-left transition-[border-color,transform]',
                  on ? 'border-[rgba(255,129,40,.45)]' : 'hover:-translate-y-0.5',
                )}
              >
                <span
                  className={cn(
                    'grid h-9 w-9 shrink-0 place-items-center rounded-xl',
                    done ? 'bg-[#ff8128] text-[#1a0d02]' : 'bg-[var(--hairline)] text-2',
                  )}
                >
                  {c.kind === 'code' ? <Code2 size={16} /> : <ListChecks size={16} />}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-[13.5px] font-semibold text-1">{c.title}</span>
                    {done && <CheckCircle2 size={14} className="shrink-0 text-[#7ddc9a]" />}
                  </div>
                  <div className="mt-1.5 flex flex-wrap items-center gap-2">
                    <span
                      className={cn(
                        'rounded-full border px-2 py-0.5 font-mono text-[9.5px] uppercase tracking-[0.14em]',
                        DIFF_TONE[c.difficulty],
                      )}
                    >
                      {c.difficulty}
                    </span>
                    <span className="font-mono text-[10px] text-3">{c.topic}</span>
                    <span className="font-mono text-[10px] text-3">+{c.xp} XP</span>
                  </div>
                </div>
              </button>
            )
          })}
        </div>

        {/* workspace */}
        <GlassCard className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Chip tone="blaze">{active.difficulty}</Chip>
                <Chip tone="muted">{active.kind === 'code' ? 'Coding' : 'Quiz'}</Chip>
              </div>
              <h2 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-1">
                {active.title}
              </h2>
            </div>
            <div className="flex items-center gap-2 text-[11.5px] text-3">
              <Clock size={13} />
              {active.minutes} min · +{active.xp} XP
            </div>
          </div>

          <p className="mt-4 whitespace-pre-line text-[13.5px] leading-relaxed text-2">
            {active.statement}
          </p>

          {active.kind === 'code' ? (
            <CodeWorkspace
              code={code}
              setCode={setCode}
              result={result}
              setResult={setResult}
              solution={active.solution}
              showSolution={showSolution}
              setShowSolution={setShowSolution}
              onSolved={() => solveChallenge(active.id)}
              solved={solvedChallenges.includes(active.id)}
              explanation={active.explanation}
            />
          ) : (
            <QuizWorkspace
              challenge={active}
              picked={picked}
              setPicked={setPicked}
              onSolved={() => solveChallenge(active.id)}
              solved={solvedChallenges.includes(active.id)}
            />
          )}
        </GlassCard>
      </div>

      {/* leaderboard */}
      <GlassCard className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Trophy size={16} className="text-[#ff9d4d]" />
            <h2 className="font-display text-[15px] font-bold text-1">College leaderboard</h2>
          </div>
          <SampleBadge label="Sample standings" />
        </div>
        <div className="mt-4 flex flex-col divide-y divide-[var(--hairline)]">
          {[
            { rank: 1, name: 'Ishita Rane', college: 'Fireblaze · Nagpur', xp: 8420 },
            { rank: 2, name: 'Rohan Deshmukh', college: 'Sample · Pune', xp: 7910 },
            { rank: 3, name: 'Sneha Kulkarni', college: 'Fireblaze · Nagpur', xp: 7330 },
            { rank: 4, name: 'Arjun Nair', college: 'Sample · Kochi', xp: 6980 },
          ].map((r) => (
            <div key={r.rank} className="flex items-center gap-4 py-3">
              <span
                className={cn(
                  'grid h-8 w-8 place-items-center rounded-xl font-mono text-[12px]',
                  r.rank === 1
                    ? 'bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]'
                    : 'bg-[var(--hairline)] text-2',
                )}
              >
                {r.rank}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13.5px] font-semibold text-1">{r.name}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-3">
                  {r.college}
                </span>
              </span>
              <span className="font-mono text-[12px] text-[#ffb16b]">{r.xp.toLocaleString()} XP</span>
            </div>
          ))}
        </div>
        <p className="mt-4 flex items-start gap-2 text-[11.5px] text-3">
          <Info size={13} className="mt-0.5 shrink-0" />
          Leaderboards, XP and streaks are proposed features, clearly separated from existing
          Fireblaze offerings.
        </p>
      </GlassCard>
    </div>
  )
}

/* ---------------------------------------------------------- code workspace */
function CodeWorkspace({
  code,
  setCode,
  result,
  setResult,
  solution,
  showSolution,
  setShowSolution,
  onSolved,
  solved,
  explanation,
}: {
  code: string
  setCode: (s: string) => void
  result: { pass: boolean; ratio: number } | null
  setResult: (r: { pass: boolean; ratio: number } | null) => void
  solution: string
  showSolution: boolean
  setShowSolution: (b: boolean) => void
  onSolved: () => void
  solved: boolean
  explanation: string
}) {
  const lines = useMemo(() => code.split('\n'), [code])
  return (
    <div className="mt-5">
      <div className="overflow-hidden rounded-2xl border border-[var(--hairline)] bg-[rgba(8,8,10,.55)]">
        <div className="flex items-center justify-between border-b border-[var(--hairline)] px-3.5 py-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">
            solution.py
          </span>
          <span className="font-mono text-[10px] text-3">{lines.length} lines · Python</span>
        </div>
        <div className="relative flex">
          <pre
            aria-hidden
            className="select-none border-r border-[var(--hairline)] px-3 py-3 text-right font-mono text-[12.5px] leading-relaxed text-[rgba(255,245,236,.28)]"
          >
            {lines.map((_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </pre>
          <textarea
            value={code}
            onChange={(e) => {
              setCode(e.target.value)
              setResult(null)
            }}
            spellCheck={false}
            aria-label="Code editor"
            className="min-h-[180px] flex-1 resize-y bg-transparent px-3 py-3 font-mono text-[12.5px] leading-relaxed text-[#fff5ec] outline-none"
          />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <GlassButton
          size="sm"
          iconLeft={<Play size={14} />}
          onClick={() => setResult(structuralCheck(code, solution))}
        >
          Run checks
        </GlassButton>
        <GlassButton
          size="sm"
          variant="secondary"
          onClick={() => {
            setShowSolution(!showSolution)
          }}
        >
          {showSolution ? 'Hide solution' : 'Show solution'}
        </GlassButton>
        {result?.pass && !solved && (
          <GlassButton size="sm" variant="subtle" iconLeft={<Zap size={14} />} onClick={onSolved}>
            Claim XP
          </GlassButton>
        )}
        {solved && (
          <span className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#7ddc9a]">
            <CheckCircle2 size={14} /> Solved
          </span>
        )}
      </div>

      {result && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className={cn(
            'mt-4 rounded-2xl border p-4',
            result.pass
              ? 'border-[rgba(125,220,154,.35)] bg-[rgba(125,220,154,.08)]'
              : 'border-[rgba(255,138,122,.3)] bg-[rgba(255,138,122,.08)]',
          )}
        >
          <div className="flex items-center gap-2 text-[13px] font-semibold text-1">
            {result.pass ? <CheckCircle2 size={16} className="text-[#7ddc9a]" /> : <XCircle size={16} className="text-[#ff8a7a]" />}
            {result.pass ? 'Structure matches the reference approach' : 'Not quite — keep going'}
          </div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-2">
            Similarity to the reference solution: {Math.round(result.ratio * 100)}%. This is a local
            structural check, not a code execution result.
          </p>
        </motion.div>
      )}

      {showSolution && (
        <pre className="mt-4 overflow-x-auto rounded-2xl border border-[var(--hairline)] bg-[rgba(8,8,10,.55)] p-4 font-mono text-[12.5px] leading-relaxed text-[#ffd9b3]">
          {solution}
        </pre>
      )}

      <div className="mt-4 rounded-2xl border border-[var(--hairline)] p-4">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-3">Why it works</div>
        <p className="mt-2 text-[12.5px] leading-relaxed text-2">{explanation}</p>
      </div>

      <p className="mt-3 text-[11px] leading-relaxed text-3">
        No code is sent to a server. A secure execution backend would be required before arbitrary
        submissions could run — this prototype never claims otherwise.
      </p>
    </div>
  )
}

/* ---------------------------------------------------------- quiz workspace */
function QuizWorkspace({
  challenge,
  picked,
  setPicked,
  onSolved,
  solved,
}: {
  challenge: Challenge
  picked: number | null
  setPicked: (n: number) => void
  onSolved: () => void
  solved: boolean
}) {
  const correct = picked === challenge.answerIndex
  return (
    <div className="mt-5 flex flex-col gap-2.5">
      {(challenge.options ?? []).map((o, i) => {
        const chosen = picked === i
        const isAnswer = challenge.answerIndex === i
        const reveal = picked !== null
        return (
          <button
            key={o}
            onClick={() => setPicked(i)}
            className={cn(
              'flex items-center gap-3 rounded-2xl border px-4 py-3.5 text-left transition-colors',
              reveal && isAnswer
                ? 'border-[rgba(125,220,154,.4)] bg-[rgba(125,220,154,.08)]'
                : reveal && chosen
                  ? 'border-[rgba(255,138,122,.4)] bg-[rgba(255,138,122,.08)]'
                  : 'border-[var(--hairline)] hover:border-[var(--hairline-strong)]',
            )}
          >
            <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-[var(--hairline-strong)] font-mono text-[11px] text-2">
              {String.fromCharCode(65 + i)}
            </span>
            <span className="flex-1 text-[13.5px] text-1">{o}</span>
            {reveal && isAnswer && <CheckCircle2 size={16} className="text-[#7ddc9a]" />}
            {reveal && chosen && !isAnswer && <XCircle size={16} className="text-[#ff8a7a]" />}
          </button>
        )
      })}

      {picked !== null && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 rounded-2xl border border-[var(--hairline)] p-4"
        >
          <div className="flex items-center gap-2 text-[13px] font-semibold text-1">
            {correct ? (
              <>
                <CheckCircle2 size={16} className="text-[#7ddc9a]" /> Correct
              </>
            ) : (
              <>
                <XCircle size={16} className="text-[#ff8a7a]" /> Not quite
              </>
            )}
          </div>
          <p className="mt-2 text-[12.5px] leading-relaxed text-2">{challenge.explanation}</p>
          {correct && !solved && (
            <div className="mt-4">
              <GlassButton size="sm" iconLeft={<Zap size={14} />} onClick={onSolved}>
                Claim {challenge.xp} XP
              </GlassButton>
            </div>
          )}
        </motion.div>
      )}
    </div>
  )
}
