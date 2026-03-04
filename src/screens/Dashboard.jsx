import { Link, useNavigate } from 'react-router-dom'
import { Icons } from '../Icons'
import { organisations, recentActivity } from '../data'
import { StatusBadge, OrgAvatar, TopBar } from '../components/Shared'

export default function DashboardScreen() {
    const navigate = useNavigate()
    const topOrgs = organisations.filter(o => ['In-Market', 'Expiring Soon'].includes(o.status)).slice(0, 5)
    return (
        <div className="animate-fade-in">
            <TopBar title="Command Center" subtitle="Welcome, Yakshith — here's what's waiting for you" />

            {/* Featured Opportunity */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-5 mb-4 flex items-center justify-between text-white">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-purple-600 flex items-center justify-center text-white text-sm font-bold">LA</div>
                    <div>
                        <p className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold mb-0.5">⚡ Featured Opportunity</p>
                        <h3 className="text-[17px] font-bold">Los Angeles Lakers</h3>
                        <p className="text-[13px] text-gray-300">Jersey Sleeve Partner Available</p>
                    </div>
                </div>
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-5 text-[13px]">
                        <span className="text-gray-400">Expiry: <span className="text-orange-400 font-semibold">Jun 2026</span></span>
                        <span className="text-gray-400">Value: <span className="text-white font-semibold">$30M/yr</span></span>
                        <span className="text-gray-400">League: <span className="text-gray-200">NBA</span></span>
                    </div>
                    <button onClick={() => navigate('/organisations/los-angeles-lakers')} className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap">
                        View Opportunity →
                    </button>
                </div>
            </div>

            {/* Metric Cards */}
            <div className="grid grid-cols-4 gap-3 mb-4">
                {[
                    { label: 'Total Organisations', value: '2,333', sub: 'Across 40+ countries' },
                    { label: 'Active Sponsorships', value: '847', sub: 'Tracked in real-time' },
                    { label: 'Deals Expiring This Year', value: '124', sub: 'Opportunities available' },
                    { label: 'Competitions Tracked', value: '360K+', sub: 'Globally monitored' },
                ].map((m, i) => (
                    <div key={i} className="bg-white rounded-xl border border-gray-200 p-4 hover:shadow-md transition-shadow">
                        <p className="text-[13px] text-gray-500 font-medium mb-1">{m.label}</p>
                        <p className="text-[26px] font-bold text-gray-900 font-mono tracking-tight leading-none">{m.value}</p>
                        <p className="text-[12px] text-gray-400 mt-1">{m.sub}</p>
                    </div>
                ))}
            </div>

            {/* Three Action Cards */}
            <div className="grid grid-cols-3 gap-3 mb-4">
                <Link to="/organisations" className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md hover:border-emerald-200 transition-all group">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="w-9 h-9 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600"><Icons.Building /></span>
                        <h3 className="text-[15px] font-bold text-gray-900">Find Organisations</h3>
                    </div>
                    <p className="text-[13px] text-gray-500 mb-3 leading-relaxed">Discover sports clubs, leagues, and teams across 40+ countries ready for sponsorship partnerships.</p>
                    <span className="text-[13px] text-emerald-600 font-semibold group-hover:underline">Browse Organisations →</span>
                </Link>
                <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-all">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="w-9 h-9 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600"><Icons.People /></span>
                        <h3 className="text-[15px] font-bold text-gray-900">Find People</h3>
                    </div>
                    <p className="text-[13px] text-gray-500 mb-3 leading-relaxed">Connect with key decision-makers — commercial directors, partnership managers, and executives.</p>
                    <span className="text-[13px] text-blue-600 font-semibold">Search People →</span>
                </div>
                <div className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition-all">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="w-9 h-9 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600"><Icons.Signal /></span>
                        <h3 className="text-[15px] font-bold text-gray-900">Find Companies</h3>
                    </div>
                    <p className="text-[13px] text-gray-500 mb-3 leading-relaxed">Identify brands and agencies investing in sports sponsorships. Track their active deals and budgets.</p>
                    <span className="text-[13px] text-purple-600 font-semibold">Explore Companies →</span>
                </div>
            </div>

            {/* Bottom Grid */}
            <div className="grid grid-cols-[1fr_1fr] gap-3">
                {/* Hot This Week */}
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                    <div className="flex items-center gap-2 mb-3">
                        <h3 className="text-[15px] font-bold text-gray-900">🔥 Hot This Week</h3>
                        <span className="text-[12px] text-gray-400">Organisations with active opportunities</span>
                    </div>
                    <div className="space-y-2">
                        {topOrgs.map(org => (
                            <Link key={org.id} to={`/organisations/${org.slug}`} className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-colors group">
                                <OrgAvatar org={org} size="sm" />
                                <div className="flex-1 min-w-0">
                                    <p className="text-[14px] font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors truncate">{org.name}</p>
                                    <p className="text-[12px] text-gray-500">{org.country} · {org.league}</p>
                                </div>
                                <StatusBadge status={org.status} />
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-xl border border-gray-200 p-4">
                    <h3 className="text-[15px] font-bold text-gray-900 mb-3">Recent Activity</h3>
                    <div className="space-y-3">
                        {recentActivity.map((a, i) => (
                            <div key={i} className="flex items-start gap-3">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0" />
                                <div className="min-w-0">
                                    <p className="text-[13px] text-gray-700"><span className="font-semibold text-gray-900">{a.action}</span> {a.target}</p>
                                    <p className="text-[12px] text-gray-400">{a.detail} · {a.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
