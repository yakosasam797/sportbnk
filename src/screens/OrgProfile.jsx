import { useState } from 'react'
import { Link, useParams, useNavigate, useLocation } from 'react-router-dom'
import { Icons } from '../Icons'
import { organisations, sponsorCompanies } from '../data'
import { StatusBadge, OrgAvatar } from '../components/Shared'

const TABS = ['Overview', 'Sponsors', 'People', 'Audience', 'Deals']
const TAB_SLUGS = TABS.map(t => t.toLowerCase())

export default function OrganisationProfile() {
    const { slug } = useParams()
    const navigate = useNavigate()
    const location = useLocation()
    const [aboutExpanded, setAboutExpanded] = useState(false)
    const org = organisations.find(o => o.slug === slug)
    if (!org) return <div className="p-10 text-center text-gray-400 text-[15px]">Organisation not found</div>

    const pathParts = location.pathname.split('/')
    const lastPart = pathParts[pathParts.length - 1]
    const activeTab = TAB_SLUGS.includes(lastPart) ? TABS.find(t => t.toLowerCase() === lastPart) : 'Overview'
    const setTab = (tab) => {
        const path = tab === 'Overview' ? `/organisations/${slug}` : `/organisations/${slug}/${tab.toLowerCase()}`
        navigate(path)
    }

    return (
        <div className="animate-fade-in">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-[12px] text-gray-400 mb-3">
                <Link to="/organisations" className="hover:text-emerald-600 transition-colors">Organisations</Link>
                <Icons.ChevronRight />
                <span className="text-gray-700 font-medium">{org.name}</span>
                {activeTab !== 'Overview' && <><Icons.ChevronRight /><span className="text-gray-700 font-medium">{activeTab}</span></>}
            </nav>

            {/* ── Org Header Card (About is INSIDE here) ── */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-4 shadow-sm">
                <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${org.color}, ${org.color}88, transparent)` }} />
                <div className="p-5 pb-3">
                    <div className="flex items-start justify-between mb-3">
                        <div className="flex items-start gap-4">
                            <OrgAvatar org={org} size="lg" />
                            <div>
                                <div className="flex items-center gap-3 mb-1">
                                    <h2 className="text-[20px] font-bold text-gray-900">{org.name}</h2>
                                    <StatusBadge status={org.status} size="lg" />
                                </div>
                                <div className="flex items-center gap-1.5 mb-1">
                                    {[org.sport, org.level, org.league].map(t => (
                                        <span key={t} className="text-[11px] font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{t}</span>
                                    ))}
                                </div>
                                <p className="text-[13px] text-gray-500 flex items-center gap-1"><Icons.Pin />{org.location}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            {org.sponsors?.length > 0 && (
                                <button onClick={() => setTab('Sponsors')} className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gray-200 hover:border-emerald-200 hover:bg-emerald-50/30 bg-white transition-colors">
                                    <span className="text-[12px] text-gray-500 font-medium mr-0.5">Sponsors</span>
                                    {org.sponsors.slice(0, 3).map((s, i) => <img key={i} src={s.logo} alt={s.name} className="w-6 h-6 rounded object-contain bg-white border border-gray-200 p-0.5" />)}
                                    <Icons.ChevronRight />
                                </button>
                            )}
                            {org.socialMedia?.length > 0 && (
                                <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-gray-200 bg-white">
                                    <span className="text-[12px] text-gray-500 font-medium mr-0.5">Social</span>
                                    {org.socialMedia.slice(0, 4).map((s, i) => <img key={i} src={s.icon} alt={s.platform} className="w-5 h-5 rounded object-contain" />)}
                                </div>
                            )}
                            <button onClick={() => navigate(`/organisations/${slug}/pipeline`)} className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors">Save to Pipeline</button>
                        </div>
                    </div>

                    {/* About — inside header card with expand */}
                    <div className="border-t border-gray-100 pt-3 mt-1">
                        <div className="flex items-start gap-4">
                            <div className="flex-1 min-w-0">
                                <p className={`text-[13px] text-gray-600 leading-relaxed ${!aboutExpanded ? 'line-clamp-2' : ''}`}>{org.about}</p>
                                <button onClick={() => setAboutExpanded(!aboutExpanded)} className="text-[12px] text-emerald-600 font-semibold mt-1 hover:underline">
                                    {aboutExpanded ? 'Show less ▲' : 'View more ▼'}
                                </button>
                            </div>
                            <div className="flex items-center gap-3 flex-shrink-0">
                                {[{ l: 'Fans', v: org.fans }, { l: 'Revenue', v: org.revenue }, { l: 'Social', v: org.totalSocialReach }].map(s => (
                                    <div key={s.l} className="bg-gray-50 rounded-lg px-3 py-2 text-center border border-gray-100 min-w-[80px]">
                                        <p className="text-[15px] font-bold text-gray-900 font-mono">{s.v}</p>
                                        <p className="text-[10px] text-gray-400">{s.l}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tab navigation */}
                <div className="flex border-t border-gray-200 px-5">
                    {TABS.map(tab => (
                        <button key={tab} onClick={() => setTab(tab)} className={`px-4 py-3 text-[13px] font-semibold transition-colors border-b-2 ${activeTab === tab ? 'text-emerald-700 border-emerald-500' : 'text-gray-500 border-transparent hover:text-gray-700'}`}>
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab Content */}
            {activeTab === 'Overview' && <OverviewTab org={org} slug={slug} onTabChange={setTab} />}
            {activeTab === 'Sponsors' && <SponsorsTab org={org} slug={slug} />}
            {activeTab === 'People' && <PeopleTab org={org} slug={slug} />}
            {activeTab === 'Audience' && <AudienceTab org={org} />}
            {activeTab === 'Deals' && <DealsTab org={org} />}
        </div>
    )
}

/* ════════════════════════════════════════════════════════════════
   OVERVIEW TAB
   ════════════════════════════════════════════════════════════════ */
function OverviewTab({ org, slug, onTabChange }) {
    const navigate = useNavigate()
    return (
        <div className="grid grid-cols-[1fr_300px] gap-4">
            <div className="space-y-4">
                {/* ── Sponsors Showcase ── */}
                {org.sponsors?.length > 0 && (
                    <section className="bg-white rounded-xl border border-gray-200 p-5">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-[15px] font-bold text-gray-900">Sponsors</h3>
                            <button onClick={() => onTabChange('Sponsors')} className="text-[12px] text-emerald-600 font-semibold hover:underline">View all sponsors →</button>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {org.sponsors.map((s, i) => (
                                <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-colors cursor-pointer" onClick={() => navigate(`/sponsors/${s.companySlug}`)}>
                                    <img src={s.logo} alt={s.name} className="w-12 h-12 object-contain rounded-lg bg-white border border-gray-200 p-1.5 flex-shrink-0" />
                                    <div className="min-w-0">
                                        <p className="text-[14px] font-semibold text-gray-900">{s.name}</p>
                                        <p className="text-[12px] text-gray-500">{s.category}</p>
                                        <div className="flex items-center gap-2 mt-0.5">
                                            <span className="text-[13px] font-mono font-semibold text-gray-900">{s.value}</span>
                                            <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded ${s.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'}`}>{s.status}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* ── Sponsorship Categories (with multiple sponsor icons) ── */}
                {org.categories && (
                    <section className="bg-white rounded-xl border border-gray-200 p-5">
                        <h3 className="text-[15px] font-bold text-gray-900 mb-3">Sponsorship Categories</h3>
                        <div className="grid grid-cols-3 gap-2">
                            {org.categories.map(c => (
                                <div key={c.name} className={`rounded-lg border p-3 ${c.available ? 'border-emerald-200 bg-emerald-50/50' : 'border-gray-200 bg-gray-50'}`}>
                                    <div className="flex items-center justify-between mb-1">
                                        <p className="text-[13px] font-medium text-gray-900">{c.name}</p>
                                        {/* Multiple logos in a row */}
                                        <div className="flex items-center gap-0.5">
                                            {c.sponsors?.filter(s => s.logo).map((s, i) => (
                                                <img key={i} src={s.logo} alt={s.name} className="w-5 h-5 rounded object-contain bg-white border border-gray-200 p-0.5" />
                                            ))}
                                        </div>
                                    </div>
                                    <p className={`text-[11px] font-semibold ${c.available ? 'text-emerald-600' : 'text-gray-400'}`}>
                                        {c.available ? '● Available' : c.sponsors?.length > 0 ? `○ ${c.sponsors.map(s => s.name).join(', ')}` : '○ Taken'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                {/* Recent Fan Events */}
                {org.recentFanEvents?.length > 0 && (
                    <section className="bg-white rounded-xl border border-gray-200 p-5">
                        <h3 className="text-[15px] font-bold text-gray-900 mb-3">Recent Fan Events</h3>
                        <div className="space-y-2">
                            {org.recentFanEvents.map((e, i) => (
                                <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                                    <div>
                                        <p className="text-[13px] font-medium text-gray-900">{e.event}</p>
                                        <p className="text-[12px] text-gray-400">{e.type} · {e.date}</p>
                                    </div>
                                    <span className="text-[13px] font-mono font-semibold text-gray-700">{e.attendance}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                )}
            </div>

            {/* Right Sidebar */}
            <div className="space-y-4">
                {org.signal && (
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            <h4 className="text-[12px] font-bold text-emerald-700 uppercase tracking-wide">In-Market Signal</h4>
                        </div>
                        <p className="text-[13px] text-gray-700 leading-relaxed">{org.signal}</p>
                    </div>
                )}
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                    <div className="flex items-center justify-between mb-3">
                        <h4 className="text-[12px] font-bold text-gray-900 uppercase tracking-wide">Key Contacts</h4>
                        <button onClick={() => onTabChange('People')} className="text-[11px] text-emerald-600 font-semibold hover:underline">All people →</button>
                    </div>
                    <div className="space-y-3">
                        {org.contacts?.slice(0, 2).map((c, i) => (
                            <div key={i} className={i < Math.min(2, org.contacts.length) - 1 ? 'pb-3 border-b border-gray-100' : ''}>
                                <div className="flex items-center gap-2.5 mb-2">
                                    <div className={`w-9 h-9 rounded-lg bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white text-[11px] font-bold`}>{c.initials}</div>
                                    <div>
                                        <p className="text-[13px] font-semibold text-gray-900">{c.name}</p>
                                        <p className="text-[12px] text-gray-500">{c.role}</p>
                                    </div>
                                </div>
                                <Link to={`/organisations/${slug}/${c.slug}`} className="text-emerald-600 text-[12px] font-semibold hover:underline flex items-center gap-1">
                                    View Profile <Icons.ArrowRight />
                                </Link>
                            </div>
                        ))}
                        {org.contacts?.length > 2 && (
                            <button onClick={() => onTabChange('People')} className="text-[12px] text-gray-400 hover:text-emerald-600">+{org.contacts.length - 2} more contacts</button>
                        )}
                    </div>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                    <h4 className="text-[12px] font-bold text-gray-900 mb-3 uppercase tracking-wide">Quick Stats</h4>
                    <div className="space-y-2">
                        {org.stats?.map(s => (
                            <div key={s.label} className="flex justify-between text-[13px]">
                                <span className="text-gray-500">{s.label}</span>
                                <span className="font-semibold text-gray-900 text-right">{s.value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

/* ════════════════════════════════════════════════════════════════
   SPONSORS TAB — now navigates to sponsor profile instead of sidebar
   ════════════════════════════════════════════════════════════════ */
function SponsorsTab({ org, slug }) {
    const navigate = useNavigate()

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-[15px] font-bold text-gray-900">Sponsorship Portfolio</h3>
                    <p className="text-[13px] text-gray-500">{org.sponsors?.length || 0} active sponsors across {org.categories?.length || 0} categories</p>
                </div>
            </div>

            {/* Sponsor Cards — click navigates to sponsor profile */}
            <div className="grid grid-cols-2 gap-3">
                {org.sponsors?.map((s, i) => (
                    <div
                        key={i}
                        onClick={() => navigate(`/sponsors/${s.companySlug}`)}
                        className="bg-white rounded-xl border border-gray-200 cursor-pointer transition-all hover:shadow-md hover:border-emerald-200 group"
                    >
                        <div className="p-5">
                            <div className="flex items-start gap-4">
                                <img src={s.logo} alt={s.name} className="w-14 h-14 object-contain rounded-lg bg-white border border-gray-200 p-2 flex-shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h4 className="text-[16px] font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">{s.name}</h4>
                                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${s.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>{s.status}</span>
                                    </div>
                                    <p className="text-[13px] text-gray-700 font-medium mb-0.5">{s.category}</p>
                                    <p className="text-[12px] text-gray-500 line-clamp-2">{s.description}</p>
                                </div>
                            </div>
                            <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                                <div className="flex items-center gap-4 text-[12px] text-gray-400">
                                    <span>Period: {s.period}</span>
                                    <span>Annual: {s.annualValue}</span>
                                </div>
                                <p className="text-[16px] font-bold text-gray-900 font-mono">{s.value}</p>
                            </div>
                        </div>
                        <div className="px-5 py-2.5 bg-gray-50 border-t border-gray-100 rounded-b-xl">
                            <p className="text-[12px] text-emerald-600 font-semibold group-hover:underline">View sponsor profile →</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Categories with multiple logos */}
            <div className="bg-white rounded-xl border border-gray-200 p-5 mt-4">
                <h3 className="text-[15px] font-bold text-gray-900 mb-3">Category Availability</h3>
                <div className="grid grid-cols-3 gap-2">
                    {org.categories?.map(c => (
                        <div key={c.name} className={`rounded-lg border p-3 ${c.available ? 'border-emerald-200 bg-emerald-50/50' : 'border-gray-200 bg-gray-50'}`}>
                            <div className="flex items-center justify-between mb-1">
                                <p className="text-[13px] font-medium text-gray-900">{c.name}</p>
                                <div className="flex items-center gap-0.5">
                                    {c.sponsors?.filter(s => s.logo).map((s, i) => (
                                        <img key={i} src={s.logo} alt={s.name} className="w-5 h-5 rounded object-contain bg-white border border-gray-200 p-0.5" />
                                    ))}
                                </div>
                            </div>
                            <p className={`text-[11px] font-semibold ${c.available ? 'text-emerald-600' : 'text-gray-400'}`}>
                                {c.available ? '● Available' : c.sponsors?.length > 0 ? `○ ${c.sponsors.map(s => s.name).join(', ')}` : '○ Taken'}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

/* ════════════════════════════════════════════════════════════════
   PEOPLE TAB
   ════════════════════════════════════════════════════════════════ */
function PeopleTab({ org, slug }) {
    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between mb-1">
                <div>
                    <h3 className="text-[15px] font-bold text-gray-900">People at {org.name}</h3>
                    <p className="text-[13px] text-gray-500">{org.contacts?.length || 0} contacts in the database</p>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
                {org.contacts?.map((c, i) => (
                    <Link key={i} to={`/organisations/${slug}/${c.slug}`} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md hover:border-emerald-200 transition-all group">
                        <div className="flex items-start gap-3 mb-3">
                            <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white text-[14px] font-bold flex-shrink-0`}>{c.initials}</div>
                            <div className="min-w-0">
                                <h4 className="text-[15px] font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">{c.name}</h4>
                                <p className="text-[13px] text-gray-500">{c.role}</p>
                                {c.tenure && <p className="text-[11px] text-gray-400 mt-0.5">{c.tenure} at {org.name}</p>}
                            </div>
                        </div>
                        <p className="text-[13px] text-gray-600 leading-relaxed line-clamp-2 mb-3">{c.bio}</p>
                        <div className="flex flex-wrap gap-1.5 mb-3">
                            {c.tags?.map(t => <span key={t} className="text-[10px] font-semibold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-md border border-indigo-200">{t}</span>)}
                        </div>
                        <div className="flex items-center gap-3 text-[12px] text-gray-400 pt-2 border-t border-gray-100">
                            {c.email && <span className="flex items-center gap-1"><Icons.Mail />{c.email}</span>}
                        </div>
                        {c.previousRoles?.length > 0 && (
                            <div className="mt-2 pt-2 border-t border-gray-100">
                                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1">Previous Roles</p>
                                {c.previousRoles.map((r, j) => <p key={j} className="text-[12px] text-gray-500">• {r}</p>)}
                            </div>
                        )}
                    </Link>
                ))}
            </div>
        </div>
    )
}

/* ════════════════════════════════════════════════════════════════
   AUDIENCE TAB (enriched with social analytics, growth, events)
   ════════════════════════════════════════════════════════════════ */
function AudienceTab({ org }) {
    if (!org.audience) return <p className="text-gray-400 text-[14px]">No audience data available</p>
    return (
        <div className="space-y-4">
            {/* Demographics + Income */}
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-xl border border-gray-200 p-5">
                    <h3 className="text-[15px] font-bold text-gray-900 mb-3">Primary Demographic</h3>
                    <p className="text-[18px] font-bold text-gray-900">{org.audience.primary}</p>
                    <p className="text-[13px] text-gray-500 mb-3">{org.audience.pctPrimary} of total fanbase</p>
                    {org.audience.genderSplit && (
                        <div className="mt-2">
                            <div className="flex-1 h-3 rounded-full bg-gray-100 overflow-hidden mb-1">
                                <div className="h-full bg-blue-500 rounded-full" style={{ width: `${org.audience.genderSplit.male}%` }} />
                            </div>
                            <div className="flex justify-between text-[12px] text-gray-500">
                                <span>Male {org.audience.genderSplit.male}%</span>
                                <span>Female {org.audience.genderSplit.female}%</span>
                            </div>
                        </div>
                    )}
                    {org.audience.ageBreakdown && (
                        <div className="mt-4">
                            <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-2">Age Distribution</p>
                            <div className="space-y-1.5">
                                {org.audience.ageBreakdown.map(a => (
                                    <div key={a.range} className="flex items-center gap-2 text-[12px]">
                                        <span className="text-gray-500 w-10">{a.range}</span>
                                        <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                                            <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${a.pct * 3}%` }} />
                                        </div>
                                        <span className="text-gray-700 font-semibold w-8 text-right">{a.pct}%</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
                <div className="space-y-4">
                    <div className="bg-white rounded-xl border border-gray-200 p-5">
                        <h3 className="text-[15px] font-bold text-gray-900 mb-3">Income Level</h3>
                        <p className="text-[18px] font-bold text-gray-900">{org.audience.income}</p>
                        <p className="text-[13px] text-gray-500">{org.audience.incomePct}</p>
                    </div>
                    <div className="bg-white rounded-xl border border-gray-200 p-5">
                        <h3 className="text-[15px] font-bold text-gray-900 mb-3">Interests</h3>
                        <div className="flex flex-wrap gap-2">{org.audience.interests.map(i => (
                            <span key={i} className="text-[12px] font-medium bg-gray-100 text-gray-600 px-3 py-1 rounded-lg">{i}</span>
                        ))}</div>
                    </div>
                    <div className="bg-white rounded-xl border border-gray-200 p-5">
                        <h3 className="text-[15px] font-bold text-gray-900 mb-3">Top Locations</h3>
                        {org.audience.locations.map(l => (
                            <div key={l.city} className="flex items-center justify-between text-[13px] mb-2">
                                <span className="text-gray-600">{l.city}</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-20 h-2 rounded-full bg-gray-100 overflow-hidden"><div className="h-full bg-emerald-500 rounded-full" style={{ width: l.pct }} /></div>
                                    <span className="font-semibold text-gray-900 w-8 text-right">{l.pct}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Social Media Analytics */}
            {org.socialMedia && (
                <div className="bg-white rounded-xl border border-gray-200 p-5">
                    <div className="flex items-center justify-between mb-3">
                        <h3 className="text-[15px] font-bold text-gray-900">Social Media Analytics</h3>
                        <div className="flex items-center gap-4 text-[12px]">
                            <span className="text-gray-400">Total Reach: <span className="font-semibold text-gray-900">{org.totalSocialReach}</span></span>
                            <span className="text-gray-400">Engagement: <span className="font-semibold text-emerald-600">{org.engagement}</span></span>
                            <span className="text-gray-400">30d Growth: <span className="font-semibold text-emerald-600">{org.socialGrowth30d}</span></span>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="text-[11px] uppercase tracking-wider text-gray-400 border-b border-gray-100">
                                    <th className="text-left pb-2 font-semibold">Platform</th>
                                    <th className="text-right pb-2 font-semibold">Followers</th>
                                    <th className="text-right pb-2 font-semibold">Growth</th>
                                    <th className="text-right pb-2 font-semibold">Posts/Week</th>
                                    <th className="text-right pb-2 font-semibold">Avg Likes</th>
                                    <th className="text-right pb-2 font-semibold">Avg Comments</th>
                                    <th className="text-left pb-2 font-semibold pl-4">Top Content</th>
                                </tr>
                            </thead>
                            <tbody>
                                {org.socialMedia.map((s, i) => (
                                    <tr key={i} className="border-b border-gray-50 hover:bg-gray-50">
                                        <td className="py-2.5">
                                            <div className="flex items-center gap-2">
                                                <img src={s.icon} alt={s.platform} className="w-6 h-6 rounded object-contain" />
                                                <div>
                                                    <p className="text-[13px] font-medium text-gray-900">{s.platform}</p>
                                                    <p className="text-[11px] text-gray-400">{s.handle}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-right text-[14px] font-mono font-semibold text-gray-900">{s.followers}</td>
                                        <td className="text-right"><span className="text-[12px] font-semibold text-emerald-600">{s.growth}</span></td>
                                        <td className="text-right text-[13px] text-gray-700 font-mono">{s.postsPerWeek}</td>
                                        <td className="text-right text-[13px] text-gray-700 font-mono">{s.avgLikes}</td>
                                        <td className="text-right text-[13px] text-gray-700 font-mono">{s.avgComments}</td>
                                        <td className="text-[12px] text-gray-500 pl-4 max-w-[200px] truncate">{s.topContent}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* Fan Events */}
            {org.recentFanEvents?.length > 0 && (
                <div className="bg-white rounded-xl border border-gray-200 p-5">
                    <h3 className="text-[15px] font-bold text-gray-900 mb-3">Recent Fan Events & Activations</h3>
                    <div className="grid grid-cols-3 gap-3">
                        {org.recentFanEvents.map((e, i) => (
                            <div key={i} className="bg-gray-50 rounded-lg border border-gray-100 p-3">
                                <p className="text-[13px] font-semibold text-gray-900">{e.event}</p>
                                <p className="text-[12px] text-gray-500 mb-2">{e.type} · {e.date}</p>
                                <p className="text-[15px] font-bold text-gray-900 font-mono">{e.attendance}</p>
                                <p className="text-[10px] text-gray-400">attendance</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    )
}

/* ════════════════════════════════════════════════════════════════
   DEALS TAB — Enhanced with summary, visual cards, activations, ROI
   ════════════════════════════════════════════════════════════════ */
function DealsTab({ org }) {
    if (!org.deals) return <p className="text-gray-400 text-[14px]">No deal history available</p>

    const activeDeals = org.deals.filter(d => d.status === 'Active')
    const expiringDeals = org.deals.filter(d => d.status === 'Expiring')
    const expiredDeals = org.deals.filter(d => d.status === 'Expired')

    // Calculate total known value
    const totalValue = org.deals.reduce((sum, d) => {
        const val = d.value
        if (!val || val === 'Undisclosed') return sum
        const num = parseFloat(val.replace(/[^0-9.]/g, ''))
        return sum + (isNaN(num) ? 0 : num)
    }, 0)

    return (
        <div className="space-y-4">
            {/* Summary Strip */}
            <div className="grid grid-cols-4 gap-3">
                <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                    <p className="text-[24px] font-bold text-gray-900 font-mono">{org.deals.length}</p>
                    <p className="text-[11px] text-gray-400 uppercase tracking-wide">Total Deals</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                    <p className="text-[24px] font-bold text-emerald-600 font-mono">{activeDeals.length}</p>
                    <p className="text-[11px] text-gray-400 uppercase tracking-wide">Active</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                    <p className="text-[24px] font-bold text-orange-600 font-mono">{expiringDeals.length}</p>
                    <p className="text-[11px] text-gray-400 uppercase tracking-wide">Expiring</p>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                    <p className="text-[24px] font-bold text-gray-900 font-mono">{totalValue > 0 ? `£${totalValue.toLocaleString()}M+` : 'N/A'}</p>
                    <p className="text-[11px] text-gray-400 uppercase tracking-wide">Total Known Value</p>
                </div>
            </div>

            {/* Deal Cards */}
            <div className="space-y-3">
                {org.deals.map((d, i) => (
                    <div key={i} className={`bg-white rounded-xl border overflow-hidden transition-all hover:shadow-md ${d.status === 'Active' ? 'border-gray-200' : d.status === 'Expiring' ? 'border-orange-200' : 'border-gray-200 opacity-75'}`}>
                        {/* Status bar */}
                        <div className={`h-1 w-full ${d.status === 'Active' ? 'bg-emerald-400' : d.status === 'Expiring' ? 'bg-orange-400' : 'bg-gray-300'}`} />
                        <div className="p-5">
                            <div className="flex items-start gap-4">
                                {/* Brand Logo */}
                                {d.brandLogo ? (
                                    <img src={d.brandLogo} alt={d.brand} className="w-14 h-14 object-contain rounded-lg bg-white border border-gray-200 p-2 flex-shrink-0" />
                                ) : (
                                    <div className="w-14 h-14 rounded-lg bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-400 text-[14px] font-bold flex-shrink-0">
                                        {d.brand.slice(0, 2).toUpperCase()}
                                    </div>
                                )}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-3 mb-1">
                                        <h4 className="text-[17px] font-bold text-gray-900">{d.brand}</h4>
                                        <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${d.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : d.status === 'Expiring' ? 'bg-orange-50 text-orange-700 border-orange-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>{d.status}</span>
                                        <span className="text-[11px] font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{d.category}</span>
                                    </div>
                                    <p className="text-[13px] text-gray-600 mb-2">{d.description}</p>

                                    {/* Key metrics row */}
                                    <div className="flex items-center gap-6 text-[13px]">
                                        <div>
                                            <span className="text-gray-400 text-[11px]">Value</span>
                                            <p className="font-bold text-gray-900 font-mono">{d.value}</p>
                                        </div>
                                        <div>
                                            <span className="text-gray-400 text-[11px]">Annual</span>
                                            <p className="font-semibold text-gray-700 font-mono">{d.annualValue}</p>
                                        </div>
                                        <div>
                                            <span className="text-gray-400 text-[11px]">Period</span>
                                            <p className="font-medium text-gray-700">{d.period}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Activations & ROI */}
                            <div className="mt-4 pt-3 border-t border-gray-100 grid grid-cols-2 gap-4">
                                {/* Activations */}
                                {d.activations && (
                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1.5">Activations</p>
                                        <div className="flex flex-wrap gap-1.5">
                                            {d.activations.map((a, j) => (
                                                <span key={j} className="text-[11px] font-medium bg-blue-50 text-blue-700 px-2 py-0.5 rounded-md border border-blue-200">{a}</span>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                {/* ROI Metrics */}
                                {d.roiMetrics && (
                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold mb-1.5">ROI Metrics</p>
                                        <div className="flex items-center gap-4">
                                            <div className="text-center">
                                                <p className="text-[14px] font-bold text-emerald-600 font-mono">{d.roiMetrics.brandVisibility}</p>
                                                <p className="text-[9px] text-gray-400">Visibility</p>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-[14px] font-bold text-blue-600 font-mono">{d.roiMetrics.socialMentions}</p>
                                                <p className="text-[9px] text-gray-400">Social/mo</p>
                                            </div>
                                            <div className="text-center">
                                                <p className="text-[14px] font-bold text-violet-600 font-mono">{d.roiMetrics.fanSentiment}</p>
                                                <p className="text-[9px] text-gray-400">Sentiment</p>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Deal Timeline */}
            <div className="bg-white rounded-xl border border-gray-200 p-5">
                <h3 className="text-[15px] font-bold text-gray-900 mb-4">Deal Timeline</h3>
                <div className="space-y-2">
                    {org.deals.map((d, i) => {
                        const years = d.period.split('-')
                        const startYear = parseInt(years[0]) || 2020
                        const endYear = parseInt(years[1]) || 2030
                        const minYear = 2019
                        const maxYear = 2036
                        const range = maxYear - minYear
                        const left = ((startYear - minYear) / range) * 100
                        const width = ((endYear - startYear) / range) * 100

                        return (
                            <div key={i} className="flex items-center gap-3">
                                <span className="text-[12px] font-medium text-gray-700 w-28 flex-shrink-0 truncate">{d.brand}</span>
                                <div className="flex-1 h-6 rounded bg-gray-50 relative border border-gray-100">
                                    <div
                                        className={`absolute h-full rounded ${d.status === 'Active' ? 'bg-emerald-200' : d.status === 'Expiring' ? 'bg-orange-200' : 'bg-gray-200'}`}
                                        style={{ left: `${left}%`, width: `${Math.max(width, 3)}%` }}
                                    >
                                        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-semibold text-gray-700">{d.period}</span>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                    {/* Year markers */}
                    <div className="flex items-center gap-3 mt-1">
                        <span className="w-28 flex-shrink-0" />
                        <div className="flex-1 flex justify-between text-[10px] text-gray-400 px-1">
                            {[2019, 2022, 2025, 2028, 2031, 2035].map(y => <span key={y}>{y}</span>)}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
