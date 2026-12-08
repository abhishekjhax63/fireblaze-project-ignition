import { useMemo, useState, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart,
  MessageCircle,
  Bookmark,
  Share2,
  Search,
  Users,
  Shield,
  Flag,
  Plus,
  Send,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react'
import { GlassButton } from '@/components/ui/GlassButton'
import { Avatar, Chip, GlassCard, SampleBadge, SectionHeading, Segmented } from '@/components/ui/primitives'
import { TextArea } from '@/components/ui/form'
import { POSTS, COMMUNITY_GROUPS } from '@/data/fireblaze'
import { useApp } from '@/store/app'
import { compact, cn } from '@/lib/cn'

type Filter = 'All' | 'Project Showcase' | 'Discussion' | 'Learning Log' | 'Event'

const FILTERS: Filter[] = ['All', 'Project Showcase', 'Discussion', 'Learning Log', 'Event']

export default function Community() {
  const { liked, saved, following, toggleLike, toggleSaved, toggleFollow } = useApp()
  const [filter, setFilter] = useState<Filter>('All')
  const [query, setQuery] = useState('')
  const [composing, setComposing] = useState(false)
  const [draft, setDraft] = useState('')

  const posts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return POSTS.filter((p) => (filter === 'All' ? true : p.tag === filter)).filter((p) =>
      q ? `${p.title} ${p.body} ${p.author}`.toLowerCase().includes(q) : true,
    )
  }, [filter, query])

  return (
    <div className="flex flex-col gap-7 pt-2">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Connect"
          title="Community"
          sub="An editorial feed where students publish project write-ups, ask real questions and log what they are learning."
        />
        <SampleBadge label="Demo content" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.55fr_1fr]">
        {/* feed column */}
        <div className="flex flex-col gap-5">
          {/* controls + composer */}
          <GlassCard className="p-4 sm:p-5">
            <div className="flex flex-col gap-3.5">
              <label className="glass edge-light flex h-11 items-center gap-2 rounded-2xl px-3.5">
                <Search size={15} className="text-3" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search posts, authors, topics…"
                  aria-label="Search community"
                  className="w-full bg-transparent text-[13.5px] text-1 outline-none placeholder:text-3"
                />
                {query && (
                  <button aria-label="Clear search" onClick={() => setQuery('')} className="text-3 hover:text-1">
                    <X size={15} />
                  </button>
                )}
              </label>

              <div className="no-scrollbar -mx-1 overflow-x-auto px-1">
                <Segmented options={FILTERS.map((f) => ({ value: f, label: f }))} value={filter} onChange={setFilter} size="sm" />
              </div>

              {!composing ? (
                <button
                  onClick={() => setComposing(true)}
                  className="flex items-center gap-3 rounded-2xl border border-dashed border-[var(--hairline-strong)] px-4 py-3 text-left transition-colors hover:border-[rgba(255,129,40,.4)]"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-[linear-gradient(180deg,#FFB16B,#E85D16)] text-[#1a0d02]">
                    <Plus size={17} />
                  </span>
                  <span className="text-[13px] text-2">Share an update, a win or a question…</span>
                </button>
              ) : (
                <div className="rounded-2xl border border-[var(--hairline)] p-3.5">
                  <TextArea
                    autoFocus
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder="What are you building or learning right now?"
                    className="border-0 bg-transparent px-0 focus:bg-transparent"
                  />
                  <div className="mt-2 flex items-center justify-between gap-2 border-t border-[var(--hairline)] pt-3">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-3">
                      Demo composer · nothing is published
                    </span>
                    <div className="flex gap-2">
                      <GlassButton size="sm" variant="ghost" onClick={() => setComposing(false)}>
                        Cancel
                      </GlassButton>
                      <GlassButton
                        size="sm"
                        iconLeft={<Send size={14} />}
                        disabled={!draft.trim()}
                        onClick={() => {
                          setDraft('')
                          setComposing(false)
                        }}
                      >
                        Post
                      </GlassButton>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </GlassCard>

          {/* posts */}
          <div className="flex flex-col gap-4">
            <AnimatePresence initial={false}>
              {posts.map((p, i) => {
                const isLiked = liked.includes(p.id)
                const isSaved = saved.includes(p.id)
                const isFollowing = following.includes(p.author)
                return (
                  <motion.div
                    key={p.id}
                    layout
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ delay: Math.min(i, 4) * 0.04, duration: 0.35 }}
                  >
                    <GlassCard className="p-5">
                      <div className="flex items-start gap-3.5">
                        <Avatar seed={p.avatarSeed} name={p.author} size={44} />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span className="text-[13.5px] font-semibold text-1">{p.author}</span>
                            <span className="font-mono text-[11px] text-3">@{p.handle}</span>
                            <span className="text-3">·</span>
                            <span className="font-mono text-[11px] text-3">{p.time}</span>
                            <button
                              onClick={() => toggleFollow(p.author)}
                              className={cn(
                                'ml-auto rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] transition-colors',
                                isFollowing
                                  ? 'border-[rgba(255,129,40,.4)] bg-[rgba(255,129,40,.1)] text-[#ffb16b]'
                                  : 'border-[var(--hairline-strong)] text-2 hover:text-1',
                              )}
                            >
                              {isFollowing ? 'Following' : 'Follow'}
                            </button>
                          </div>
                          <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-3">
                            {p.college}
                          </div>
                        </div>
                      </div>

                      <div className="mt-4">
                        <Chip tone="blaze">{p.tag}</Chip>
                        <h3 className="mt-2.5 font-display text-[16px] font-bold leading-snug tracking-[-0.01em] text-1">
                          {p.title}
                        </h3>
                        <p className="mt-2 text-[13.5px] leading-relaxed text-2">{p.body}</p>
                      </div>

                      <div className="mt-4 flex items-center gap-1 border-t border-[var(--hairline)] pt-3">
                        <ActionButton
                          active={isLiked}
                          onClick={() => toggleLike(p.id)}
                          icon={<Heart size={15} fill={isLiked ? 'currentColor' : 'none'} />}
                          label={compact(p.likes + (isLiked ? 1 : 0))}
                        />
                        <ActionButton icon={<MessageCircle size={15} />} label={compact(p.comments)} />
                        <ActionButton
                          active={isSaved}
                          onClick={() => toggleSaved(p.id)}
                          icon={<Bookmark size={15} fill={isSaved ? 'currentColor' : 'none'} />}
                          label={isSaved ? 'Saved' : 'Save'}
                        />
                        <ActionButton icon={<Share2 size={15} />} label="Share" />
                      </div>
                    </GlassCard>
                  </motion.div>
                )
              })}
            </AnimatePresence>

            {!posts.length && (
              <GlassCard className="grid place-items-center p-12 text-center">
                <Search size={26} className="text-3" />
                <p className="mt-3 text-[13.5px] text-2">No posts match that search yet.</p>
                <div className="mt-4">
                  <GlassButton
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      setQuery('')
                      setFilter('All')
                    }}
                  >
                    Reset filters
                  </GlassButton>
                </div>
              </GlassCard>
            )}
          </div>
        </div>

        {/* side column */}
        <div className="flex flex-col gap-5">
          <GlassCard className="p-5">
            <div className="flex items-center gap-2">
              <TrendingUp size={16} className="text-[#ff9d4d]" />
              <h2 className="font-display text-[15px] font-bold text-1">Communities</h2>
            </div>
            <div className="mt-4 flex flex-col gap-3">
              {COMMUNITY_GROUPS.map((g) => (
                <div key={g.id} className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-[var(--hairline)] text-[#ff9d4d]">
                    <Users size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[13px] font-semibold text-1">{g.name}</div>
                    <div className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-3">
                      {g.topic}
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-3">{compact(g.members)}</span>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-[#ff9d4d]" />
              <h2 className="font-display text-[15px] font-bold text-1">Community guidelines</h2>
            </div>
            <ul className="mt-3.5 flex flex-col gap-2.5 text-[12.5px] leading-relaxed text-2">
              <li>Share work and evidence — not unsupported claims.</li>
              <li>Credit sources, datasets and collaborators.</li>
              <li>No spam, recruitment scams or paid-placement promises.</li>
              <li>Report harmful content; moderators review within a day.</li>
            </ul>
            <div className="mt-4 border-t border-[var(--hairline)] pt-3">
              <div className="flex items-start gap-2 text-[11.5px] leading-relaxed text-3">
                <Flag size={13} className="mt-0.5 shrink-0" />
                Moderation is a proposed concept: reporting, review queues and escalation are
                illustrated, not enforced.
              </div>
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-[#ff9d4d]" />
              <span className="text-[12.5px] text-2">
                Every post, author and metric here is sample content created for the prototype.
              </span>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}

function ActionButton({
  icon,
  label,
  active,
  onClick,
}: {
  icon: ReactNode
  label: string
  active?: boolean
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-[12.5px] font-semibold transition-colors',
        active ? 'text-[#ff9d4d]' : 'text-2 hover:text-1 hover:bg-[var(--glass-bg)]',
      )}
    >
      {icon}
      {label}
    </button>
  )
}
