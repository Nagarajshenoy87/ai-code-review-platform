
import { useState } from 'react'
import {
Activity, AlertTriangle, Bell, Bot, Check,
ChevronDown, CircleHelp, Clock3, Code2,
  GitBranch, LayoutDashboard, Menu, Plus, Search, Settings,
  ShieldCheck, Sparkles, Zap, X
} from 'lucide-react'

const reviews = [
  { repo: 'payment-service', branch: 'feature/payment-validation', status: 'Completed', issues: 2, time: '12 min ago', color: 'text-emerald-400', icon: Check },
  { repo: 'user-auth-api', branch: 'fix/token-expiry', status: 'Completed', issues: 0, time: '38 min ago', color: 'text-emerald-400', icon: Check },
  { repo: 'inventory-engine', branch: 'feature/cache-layer', status: 'Needs review', issues: 4, time: '1 hour ago', color: 'text-amber-400', icon: AlertTriangle },
  { repo: 'notification-service', branch: 'refactor/email-handler', status: 'In progress', issues: 0, time: '2 hours ago', color: 'text-blue-400', icon: Clock3 }
]

const navigation = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'Code Reviews', icon: Code2 },
  { label: 'Repositories', icon: GitBranch },
  { label: 'Test Generation', icon: ShieldCheck }
]

const statistics = [
  { title: 'Repositories', value: '08', detail: 'Sample workspace data', icon: GitBranch, color: 'text-violet-400', bg: 'bg-violet-500/10' },
  { title: 'Code reviews', value: '124', detail: 'Sample workspace data', icon: Code2, color: 'text-blue-400', bg: 'bg-blue-500/10' },
  { title: 'Issues detected', value: '36', detail: 'Sample workspace data', icon: AlertTriangle, color: 'text-amber-400', bg: 'bg-amber-500/10' },
  { title: 'Tests generated', value: '286', detail: 'Sample workspace data', icon: ShieldCheck, color: 'text-emerald-400', bg: 'bg-emerald-500/10' }
]

function App() {
  const [active, setActive] = useState('Overview')
  const [search, setSearch] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)

  const filteredReviews = reviews.filter(review =>
    `${review.repo} ${review.branch} ${review.status}`.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen w-full bg-[#090b10] text-slate-200">
      {mobileOpen && (
        <button aria-label="Close navigation" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-40 bg-black/60 lg:hidden" />
      )}

      <div className="flex min-h-screen w-full">
        <aside className={`fixed inset-y-0 left-0 z-50 flex w-[260px] shrink-0 flex-col border-r border-white/[0.07] bg-[#0d1017] transition-transform lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-white/[0.07] px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 shadow-lg shadow-violet-600/25">
                <Code2 size={21} className="text-white" />
              </div>
              <div>
                <p className="text-base font-bold tracking-tight text-white">ReviewPilot</p>
                <p className="text-[10px] tracking-[0.16em] text-slate-500">AI DEVELOPER TOOLS</p>
              </div>
            </div>
            <button onClick={() => setMobileOpen(false)} className="text-slate-400 lg:hidden" aria-label="Close menu"><X size={20} /></button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-7">
            <p className="mb-3 px-3 text-[11px] font-semibold tracking-[0.18em] text-slate-600">WORKSPACE</p>
            <div className="mb-8 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.025] p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-500/15 text-blue-400"><GitBranch size={19} /></div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-200">Nagaraj's workspace</p>
                <p className="mt-1 text-xs text-slate-500">Personal account</p>
              </div>
              <ChevronDown size={16} className="text-slate-500" />
            </div>

            <p className="mb-3 px-3 text-[11px] font-semibold tracking-[0.18em] text-slate-600">DEVELOPMENT</p>
            <nav className="space-y-1">
              {navigation.map(item => {
                const Icon = item.icon
                const selected = active === item.label
                return (
                  <button key={item.label} onClick={() => { setActive(item.label); setMobileOpen(false) }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${selected ? 'border border-violet-500/20 bg-violet-500/10 font-semibold text-violet-300' : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'}`}>
                    <Icon size={18} />
                    {item.label}
                    {item.label === 'Code Reviews' && <span className="ml-auto rounded-md bg-white/[0.07] px-2 py-0.5 text-[10px] text-slate-400">12</span>}
                  </button>
                )
              })}
            </nav>

            <p className="mb-3 mt-9 px-3 text-[11px] font-semibold tracking-[0.18em] text-slate-600">PREFERENCES</p>
            <nav className="space-y-1">
              <button onClick={() => setActive('Settings')} className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm ${active === 'Settings' ? 'bg-violet-500/10 text-violet-300' : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'}`}><Settings size={18} />Settings</button>
              <button onClick={() => setActive('Help & Support')} className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm ${active === 'Help & Support' ? 'bg-violet-500/10 text-violet-300' : 'text-slate-400 hover:bg-white/[0.04] hover:text-white'}`}><CircleHelp size={18} />Help & Support</button>
            </nav>
          </div>

          <div className="shrink-0 p-4">
            <div className="rounded-xl border border-violet-500/20 bg-gradient-to-br from-violet-500/[0.12] to-transparent p-4">
              <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-violet-500/20 text-violet-300"><Sparkles size={18} /></div>
              <p className="text-sm font-semibold text-white">AI-powered reviews</p>
              <p className="mt-2 text-xs leading-5 text-slate-400">Catch bugs earlier and ship better code.</p>
              <p className="mt-3 text-xs font-semibold text-violet-300">Intelligent code analysis →</p>
            </div>
            <div className="mt-4 flex items-center gap-3 border-t border-white/[0.07] pt-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-sm font-bold text-white">NS</div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white">Nagaraj Shenoy</p>
                <p className="text-xs text-slate-500">Developer</p>
              </div>
              <Settings size={17} className="text-slate-500" />
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between border-b border-white/[0.07] bg-[#090b10]/95 px-5 backdrop-blur-xl md:px-8 xl:px-10">
            <div className="flex items-center gap-4">
              <button onClick={() => setMobileOpen(true)} className="text-slate-400 lg:hidden" aria-label="Open navigation"><Menu size={22} /></button>
              <div>
                <p className="text-base font-semibold text-white">{active}</p>
                <p className="mt-1 text-xs text-slate-500">Workspace / {active}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 py-2 sm:flex">
                <Search size={16} className="text-slate-500" />
                <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Search reviews..." className="w-36 bg-transparent text-sm text-slate-200 outline-none placeholder:text-slate-600 md:w-52" />
              </div>
              <div className="relative">
                <button onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notifications" className="relative rounded-lg border border-white/[0.08] p-2.5 text-slate-400 hover:bg-white/[0.05]"><Bell size={18} /><span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-violet-400" /></button>
                {notificationsOpen && <div className="absolute right-0 top-12 w-64 rounded-xl border border-white/10 bg-[#151923] p-4 shadow-2xl"><p className="text-sm font-semibold text-white">Notifications</p><p className="mt-2 text-xs leading-5 text-slate-400">You're all caught up. New review notifications will appear here.</p></div>}
              </div>
              <div className="hidden h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-xs font-bold text-white sm:flex">NS</div>
            </div>
          </header>

          <div className="w-full p-5 md:p-8 xl:p-10">
            {active === 'Overview' ? (
              <>
                <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
                  <div>
                    <div className="mb-3 flex items-center gap-2 text-xs font-medium text-violet-300"><span className="h-2 w-2 rounded-full bg-emerald-400" />WORKSPACE OVERVIEW</div>
                    <h1 className="text-3xl font-bold tracking-tight text-white md:text-4xl xl:text-[42px]">Good evening, Nagaraj <span>✦</span></h1>
                    <p className="mt-3 text-sm text-slate-400 md:text-base">Here's what's happening with your code quality today.</p>
                  </div>
                  <button onClick={() => setActive('Repositories')} className="flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/20 transition hover:bg-violet-500"><Plus size={17} />Connect repository</button>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 2xl:grid-cols-4">
                  {statistics.map(stat => {
                    const Icon = stat.icon
                    return (
                      <div key={stat.title} className="rounded-xl border border-white/[0.07] bg-[#10141d] p-6 transition hover:border-white/[0.14]">
                        <div className="flex items-center justify-between">
                          <p className="text-sm font-medium text-slate-400">{stat.title}</p>
                          <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.bg} ${stat.color}`}><Icon size={20} /></div>
                        </div>
                        <p className="mt-5 text-4xl font-bold tracking-tight text-white">{stat.value}</p>
                        <p className="mt-2 text-xs text-slate-500">{stat.detail}</p>
                      </div>
                    )
                  })}
                </div>

                <div className="mt-7 grid gap-6 2xl:grid-cols-[1.6fr_1fr]">
                  <section className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#10141d]">
                    <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-5">
                      <div>
                        <h2 className="text-base font-semibold text-white">Recent code reviews</h2>
                        <p className="mt-1 text-xs text-slate-500">Sample repository activity</p>
                      </div>
                      <button onClick={() => setActive('Code Reviews')} className="text-xs font-semibold text-violet-400 hover:text-violet-300">View all →</button>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[590px] text-left">
                        <thead><tr className="border-b border-white/[0.05] text-[11px] uppercase tracking-wider text-slate-500"><th className="px-6 py-4 font-medium">Repository / Branch</th><th className="px-4 py-4 font-medium">Status</th><th className="px-4 py-4 font-medium">Issues</th><th className="px-6 py-4 font-medium">Time</th></tr></thead>
                        <tbody>
                          {filteredReviews.map(review => {
                            const Icon = review.icon
                            return (
                              <tr key={review.repo} className="border-b border-white/[0.04] last:border-0 hover:bg-white/[0.02]">
                                <td className="px-6 py-5"><div className="flex items-center gap-2 text-sm font-semibold text-slate-200"><GitBranch size={15} className="text-slate-500" />{review.repo}</div><p className="mt-2 pl-6 text-xs text-slate-500">{review.branch}</p></td>
                                <td className={`px-4 py-5 text-xs ${review.color}`}><span className="flex items-center gap-2"><Icon size={14} />{review.status}</span></td>
                                <td className="px-4 py-5 text-sm text-slate-400">{review.issues}</td>
                                <td className="px-6 py-5 text-xs text-slate-500">{review.time}</td>
                              </tr>
                            )
                          })}
                          {filteredReviews.length === 0 && <tr><td colSpan={4} className="px-6 py-12 text-center text-sm text-slate-500">No matching reviews found.</td></tr>}
                        </tbody>
                      </table>
                    </div>
                  </section>

                  <section className="rounded-xl border border-white/[0.07] bg-[#10141d] p-6">
                    <div className="flex items-center justify-between">
                      <div><h2 className="text-base font-semibold text-white">AI analysis activity</h2><p className="mt-1 text-xs text-slate-500">Illustrative weekly overview</p></div>
                      <Activity size={19} className="text-violet-400" />
                    </div>
                    <div className="mt-8 flex h-44 items-end justify-between gap-2">
                      {[42,65,48,82,58,95,72,88,56,76,100,68,84,59].map((height,index) => <div key={index} className="group flex h-full flex-1 items-end"><div style={{height:`${height}%`}} className={`w-full rounded-t-md transition-all ${index===10?'bg-violet-400':'bg-violet-500/30 group-hover:bg-violet-400/70'}`} /></div>)}
                    </div>
                    <div className="mt-3 flex justify-between text-[11px] text-slate-500"><span>MON</span><span>WED</span><span>FRI</span><span>SUN</span></div>
                    <div className="mt-7 grid grid-cols-2 gap-4 border-t border-white/[0.07] pt-6">
                      <div><p className="text-2xl font-bold text-white">92.4%</p><p className="mt-1 text-xs text-slate-500">Sample success rate</p></div>
                      <div><p className="text-2xl font-bold text-white">1.8s</p><p className="mt-1 text-xs text-slate-500">Sample analysis time</p></div>
                    </div>
                  </section>
                </div>

                <div className="mt-6 grid gap-5 xl:grid-cols-2">
                  <section className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-[#10141d] p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-violet-500/10 text-violet-400"><Bot size={23} /></div>
                    <div className="min-w-0 flex-1"><h3 className="text-sm font-semibold text-white">AI review engine</h3><p className="mt-1 text-xs text-slate-400">The analysis engine has not been connected yet.</p></div>
                    <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1.5 text-[10px] font-semibold text-amber-400">Setup pending</span>
                  </section>
                  <section className="flex items-center gap-4 rounded-xl border border-white/[0.07] bg-[#10141d] p-6">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400"><Zap size={23} /></div>
                    <div className="min-w-0 flex-1"><h3 className="text-sm font-semibold text-white">Developer workflow</h3><p className="mt-1 text-xs text-slate-400">Connect GitHub to start reviewing pull requests.</p></div>
                    <button onClick={() => setActive('Repositories')} className="text-xs font-semibold text-violet-400 hover:text-violet-300">Configure →</button>
                  </section>
                </div>

                <footer className="mt-9 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-5 text-xs text-slate-600 sm:flex-row">
                  <span>ReviewPilot · AI-powered code intelligence</span>
                  <span>Frontend prototype · Sample data</span>
                </footer>
              </>
            ) : (
              <section className="flex min-h-[480px] flex-col items-center justify-center rounded-xl border border-white/[0.07] bg-[#10141d] p-8 text-center">
                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-400">
                  {active === 'Repositories' ? <GitBranch size={28} /> : active === 'Test Generation' ? <ShieldCheck size={28} /> : active === 'Code Reviews' ? <Code2 size={28} /> : active === 'Settings' ? <Settings size={28} /> : <CircleHelp size={28} />}
                </div>
                <h2 className="text-2xl font-bold text-white">{active}</h2>
                <p className="mt-3 max-w-lg text-sm leading-7 text-slate-400">This section is planned for the ReviewPilot workspace. Its real features will be implemented in upcoming development milestones.</p>
                <button onClick={() => setActive('Overview')} className="mt-7 rounded-lg border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 hover:bg-white/5">Back to overview</button>
              </section>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App
