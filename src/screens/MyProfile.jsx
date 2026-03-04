import { Link } from 'react-router-dom'
import { Icons } from '../Icons'
import { currentUser, userPipeline, sponsorCompanies } from '../data'
import { OrgAvatar } from '../components/Shared'

const STAGE_COLORS = {
    'New Lead': 'bg-blue-500',
    'Contacted': 'bg-indigo-500',
    'In Discussion': 'bg-violet-500',
    'Proposal Sent': 'bg-purple-500',
    'Negotiating': 'bg-fuchsia-500',
    'Closed Won': 'bg-emerald-500',
}

export default function MyProfile() {
    const company = sponsorCompanies[currentUser.companySlug]

    return (
        <div className="animate-fade-in">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-[12px] text-gray-400 mb-3">
                <Link to="/dashboard" className="hover:text-emerald-600 transition-colors">Dashboard</Link>
                <Icons.ChevronRight />
                <span className="text-gray-700 font-medium">My Profile</span>
            </nav>

            {/* ── Profile Header Card ── */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-4 shadow-sm">
                <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-transparent" />
                <div className="p-6">
                    <div className="flex items-start gap-5">
                        <div className="w-20 h-20 rounded-xl bg-emerald-500 flex items-center justify-center text-white text-[28px] font-bold flex-shrink-0 shadow-md">
                            {currentUser.initials}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-1">
                                <h2 className="text-[22px] font-bold text-gray-900">{currentUser.name}</h2>
                                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-blue-50 text-blue-700 border border-blue-200 uppercase tracking-wide">
                                    Brand Account
                                </span>
                            </div>
                            <p className="text-[14px] text-gray-700 font-medium mb-0.5">{currentUser.role}</p>
                            <div className="flex items-center gap-3 text-[13px] text-gray-500">
                                <span className="flex items-center gap-1"><Icons.Pin />{currentUser.location}</span>
                                <span>·</span>
                                <span>{currentUser.department}</span>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                            <Link to={`/sponsors/${currentUser.companySlug}`} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-gray-200 hover:border-emerald-200 hover:bg-emerald-50/30 bg-white transition-colors">
                                <img src={currentUser.companyLogo} alt={currentUser.company} className="w-8 h-8 object-contain rounded bg-white border border-gray-200 p-0.5" />
                                <div>
                                    <p className="text-[13px] font-semibold text-gray-900">{currentUser.company}</p>
                                    <p className="text-[10px] text-gray-400">View brand profile →</p>
                                </div>
                            </Link>
                        </div>
                    </div>

                    {/* Bio */}
                    <div className="border-t border-gray-100 pt-3 mt-4">
                        <p className="text-[13px] text-gray-600 leading-relaxed">{currentUser.bio}</p>
                    </div>
                </div>
            </div>

            {/* ── Content Grid ── */}
            <div className="grid grid-cols-[1fr_320px] gap-4">
                <div className="space-y-4">
                    {/* Performance Targets */}
                    <div className="grid grid-cols-4 gap-3">
                        {[
                            { l: 'Active Deals', v: currentUser.targets.activeDeals, color: 'text-gray-900' },
                            { l: 'Closed This Quarter', v: currentUser.targets.closedThisQuarter, color: 'text-emerald-600' },
                            { l: 'Pipeline Value', v: currentUser.targets.pipelineValue, color: 'text-gray-900' },
                            { l: 'Win Rate', v: currentUser.targets.winRate, color: 'text-blue-600' },
                        ].map(s => (
                            <div key={s.l} className="bg-white rounded-xl border border-gray-200 p-4 text-center">
                                <p className={`text-[22px] font-bold font-mono ${s.color}`}>{s.v}</p>
                                <p className="text-[11px] text-gray-400 uppercase tracking-wide mt-0.5">{s.l}</p>
                            </div>
                        ))}
                    </div>

                    {/* My Pipeline */}
                    <section className="bg-white rounded-xl border border-gray-200 p-5">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h3 className="text-[16px] font-bold text-gray-900">My Pipeline</h3>
                                <p className="text-[13px] text-gray-500">{userPipeline.length} active deals in progress</p>
                            </div>
                            <Link to="/pipeline" className="text-[12px] text-emerald-600 font-semibold hover:underline">View full pipeline →</Link>
                        </div>
                        <div className="space-y-2">
                            {userPipeline.map(deal => (
                                <Link
                                    key={deal.id}
                                    to={`/organisations/${deal.orgSlug}`}
                                    className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all group"
                                >
                                    <OrgAvatar org={deal} size="sm" />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <p className="text-[13px] font-semibold text-gray-900 group-hover:text-emerald-700 truncate">{deal.orgName}</p>
                                            <span className={`text-[9px] font-semibold text-white px-1.5 py-0.5 rounded ${STAGE_COLORS[deal.stage] || 'bg-gray-400'}`}>{deal.stage}</span>
                                        </div>
                                        <p className="text-[12px] text-gray-500">{deal.category} · {deal.contact}</p>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <p className="text-[14px] font-bold text-gray-900 font-mono">{deal.value}</p>
                                        <p className="text-[11px] text-gray-400">{deal.lastActivity}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* Recent Activity */}
                    <section className="bg-white rounded-xl border border-gray-200 p-5">
                        <h3 className="text-[15px] font-bold text-gray-900 mb-3">Recent Activity</h3>
                        <div className="space-y-2">
                            {currentUser.recentActivity.map((a, i) => (
                                <div key={i} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                                    <div className="flex items-center gap-3">
                                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold ${a.action === 'Viewed' ? 'bg-blue-50 text-blue-600' :
                                                a.action === 'Sent Proposal' ? 'bg-purple-50 text-purple-600' :
                                                    a.action === 'Contacted' ? 'bg-indigo-50 text-indigo-600' :
                                                        a.action === 'Saved' ? 'bg-emerald-50 text-emerald-600' :
                                                            'bg-amber-50 text-amber-600'
                                            }`}>
                                            {a.action.slice(0, 2).toUpperCase()}
                                        </span>
                                        <div>
                                            <p className="text-[13px] font-medium text-gray-900">
                                                <span className="text-gray-500">{a.action}</span> {a.target}
                                            </p>
                                            <p className="text-[12px] text-gray-400">{a.detail}</p>
                                        </div>
                                    </div>
                                    <span className="text-[11px] text-gray-400 flex-shrink-0">{a.time}</span>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-4">
                    {/* Contact Info */}
                    <div className="bg-white rounded-xl border border-gray-200 p-4">
                        <h4 className="text-[12px] font-bold text-gray-900 uppercase tracking-wide mb-3">Contact Info</h4>
                        <div className="space-y-2.5">
                            {[
                                { l: 'Email', v: currentUser.email, icon: '📧' },
                                { l: 'Phone', v: currentUser.phone, icon: '📱' },
                                { l: 'Location', v: currentUser.location, icon: '📍' },
                                { l: 'Member Since', v: currentUser.joined, icon: '📅' },
                            ].map(s => (
                                <div key={s.l} className="flex items-start gap-2.5">
                                    <span className="text-[14px]">{s.icon}</span>
                                    <div>
                                        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">{s.l}</p>
                                        <p className="text-[13px] text-gray-900 font-medium">{s.v}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Company Card */}
                    {company && (
                        <Link to={`/sponsors/${currentUser.companySlug}`} className="block bg-white rounded-xl border border-gray-200 p-4 hover:border-emerald-200 hover:shadow-md transition-all group">
                            <h4 className="text-[12px] font-bold text-gray-900 uppercase tracking-wide mb-3">My Brand</h4>
                            <div className="text-center">
                                <img src={company.logo} alt={company.name} className="w-16 h-16 object-contain rounded-xl bg-white border border-gray-200 p-2.5 mx-auto mb-2" />
                                <p className="text-[15px] font-bold text-gray-900 group-hover:text-emerald-700">{company.name}</p>
                                <p className="text-[12px] text-gray-500 mb-2">{company.industry}</p>
                                <div className="grid grid-cols-2 gap-2 text-center">
                                    <div className="bg-gray-50 rounded-lg p-2 border border-gray-100">
                                        <p className="text-[13px] font-bold text-gray-900 font-mono">{company.revenue}</p>
                                        <p className="text-[10px] text-gray-400">Revenue</p>
                                    </div>
                                    <div className="bg-gray-50 rounded-lg p-2 border border-gray-100">
                                        <p className="text-[13px] font-bold text-emerald-600 font-mono">{company.totalSportsSpend}</p>
                                        <p className="text-[10px] text-gray-400">Sports Spend</p>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    )}

                    {/* Account Settings Placeholder */}
                    <div className="bg-white rounded-xl border border-gray-200 p-4">
                        <h4 className="text-[12px] font-bold text-gray-900 uppercase tracking-wide mb-3">Account Settings</h4>
                        <div className="space-y-2">
                            {['Edit Profile', 'Notification Preferences', 'Privacy Settings', 'Billing & Plan'].map(item => (
                                <button key={item} className="w-full text-left px-3 py-2 rounded-lg text-[13px] text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors flex items-center justify-between group">
                                    {item}
                                    <Icons.ChevronRight />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
