import { Link, useParams, useNavigate } from 'react-router-dom'
import { Icons } from '../Icons'
import { sponsorCompanies, organisations } from '../data'
import { OrgAvatar } from '../components/Shared'

export default function SponsorProfile() {
    const { sponsorSlug } = useParams()
    const navigate = useNavigate()
    const company = sponsorCompanies[sponsorSlug]

    if (!company) return <div className="p-10 text-center text-gray-400 text-[15px]">Sponsor not found</div>

    // Find all orgs this sponsor partners with
    const partnerships = organisations.filter(o => o.sponsors?.some(s => s.companySlug === sponsorSlug))
        .map(o => ({
            org: o,
            sponsorData: o.sponsors.find(s => s.companySlug === sponsorSlug),
        }))

    const totalDealValue = partnerships.reduce((sum, p) => {
        const val = p.sponsorData.value
        if (val === 'Undisclosed') return sum
        const num = parseFloat(val.replace(/[^0-9.]/g, ''))
        return sum + (isNaN(num) ? 0 : num)
    }, 0)

    return (
        <div className="animate-fade-in">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-[12px] text-gray-400 mb-3">
                <Link to="/organisations" className="hover:text-emerald-600 transition-colors">Organisations</Link>
                <Icons.ChevronRight />
                <span className="text-gray-700 font-medium">Sponsors</span>
                <Icons.ChevronRight />
                <span className="text-gray-700 font-medium">{company.name}</span>
            </nav>

            {/* ── Header Card ── */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden mb-4 shadow-sm">
                <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-transparent" />
                <div className="p-6">
                    <div className="flex items-start gap-5">
                        <img src={company.logo} alt={company.name} className="w-20 h-20 object-contain rounded-xl bg-white border border-gray-200 p-3 flex-shrink-0 shadow-sm" />
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-1">
                                <h2 className="text-[22px] font-bold text-gray-900">{company.name}</h2>
                                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase tracking-wide">
                                    {company.industry}
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5 mb-2">
                                {company.sports.map(s => (
                                    <span key={s} className="text-[11px] font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded-md">{s}</span>
                                ))}
                            </div>
                            <p className="text-[13px] text-gray-500 flex items-center gap-1"><Icons.Pin />{company.hq}</p>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                            {[
                                { l: 'Revenue', v: company.revenue },
                                { l: 'Employees', v: company.employees },
                                { l: 'Sports Spend', v: company.totalSportsSpend },
                                { l: 'Active Deals', v: String(company.activePartnerships) },
                            ].map(s => (
                                <div key={s.l} className="bg-gray-50 rounded-lg px-4 py-2.5 text-center border border-gray-100 min-w-[90px]">
                                    <p className="text-[15px] font-bold text-gray-900 font-mono">{s.v}</p>
                                    <p className="text-[10px] text-gray-400 uppercase tracking-wide">{s.l}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* About */}
                    <div className="border-t border-gray-100 pt-3 mt-4">
                        <p className="text-[13px] text-gray-600 leading-relaxed">{company.description}</p>
                    </div>
                </div>
            </div>

            {/* ── Content Grid ── */}
            <div className="grid grid-cols-[1fr_320px] gap-4">
                <div className="space-y-4">
                    {/* Partnerships */}
                    <section className="bg-white rounded-xl border border-gray-200 p-5">
                        <div className="flex items-center justify-between mb-4">
                            <div>
                                <h3 className="text-[16px] font-bold text-gray-900">Sports Partnerships</h3>
                                <p className="text-[13px] text-gray-500">{partnerships.length} active partnerships with organisations</p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            {partnerships.map(({ org, sponsorData }) => (
                                <Link
                                    key={org.id}
                                    to={`/organisations/${org.slug}/sponsors`}
                                    className="flex items-center gap-4 p-4 rounded-xl bg-gray-50 border border-gray-100 hover:border-emerald-200 hover:bg-emerald-50/30 transition-all group"
                                >
                                    <OrgAvatar org={org} size="md" />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <h4 className="text-[15px] font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">{org.name}</h4>
                                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border ${sponsorData.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>{sponsorData.status}</span>
                                        </div>
                                        <p className="text-[13px] text-gray-500">{sponsorData.category} · {org.sport} · {org.league}</p>
                                        <p className="text-[12px] text-gray-400 mt-0.5 line-clamp-1">{sponsorData.description}</p>
                                    </div>
                                    <div className="text-right flex-shrink-0">
                                        <p className="text-[16px] font-bold text-gray-900 font-mono">{sponsorData.value}</p>
                                        <p className="text-[11px] text-gray-400">{sponsorData.period}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* Category Breakdown */}
                    <section className="bg-white rounded-xl border border-gray-200 p-5">
                        <h3 className="text-[15px] font-bold text-gray-900 mb-3">Sponsorship Categories</h3>
                        <div className="grid grid-cols-3 gap-2">
                            {[...new Set(partnerships.map(p => p.sponsorData.category))].map(cat => {
                                const catOrgs = partnerships.filter(p => p.sponsorData.category === cat)
                                return (
                                    <div key={cat} className="rounded-lg border border-gray-200 bg-gray-50 p-3">
                                        <p className="text-[13px] font-semibold text-gray-900 mb-1">{cat}</p>
                                        <div className="flex items-center gap-1.5">
                                            {catOrgs.map(({ org }) => (
                                                <div key={org.id} className="flex items-center gap-1">
                                                    <OrgAvatar org={org} size="xs" />
                                                </div>
                                            ))}
                                        </div>
                                        <p className="text-[11px] text-gray-400 mt-1">{catOrgs.length} partnership{catOrgs.length !== 1 ? 's' : ''}</p>
                                    </div>
                                )
                            })}
                        </div>
                    </section>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-4">
                    {/* Key Metrics */}
                    <div className="bg-white rounded-xl border border-gray-200 p-4">
                        <h4 className="text-[12px] font-bold text-gray-900 uppercase tracking-wide mb-3">Company Details</h4>
                        <div className="space-y-2">
                            {[
                                { l: 'Industry', v: company.industry },
                                { l: 'Founded', v: company.founded },
                                { l: 'Headquarters', v: company.hq },
                                { l: 'Revenue', v: company.revenue },
                                { l: 'Employees', v: company.employees },
                                { l: 'Total Sports Spend', v: company.totalSportsSpend },
                                { l: 'Active Partnerships', v: String(company.activePartnerships) },
                                { l: 'Website', v: company.website },
                            ].map(s => (
                                <div key={s.l} className="flex justify-between text-[13px]">
                                    <span className="text-gray-500">{s.l}</span>
                                    <span className="font-semibold text-gray-900 text-right">{s.v}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Key Contacts */}
                    {company.keyContacts && (
                        <div className="bg-white rounded-xl border border-gray-200 p-4">
                            <h4 className="text-[12px] font-bold text-gray-900 uppercase tracking-wide mb-3">Key Contacts</h4>
                            <div className="space-y-2">
                                {company.keyContacts.map((c, i) => (
                                    <div key={i} className="bg-gray-50 rounded-lg border border-gray-100 p-3">
                                        <p className="text-[13px] font-semibold text-gray-900">{c.name}</p>
                                        <p className="text-[12px] text-gray-500">{c.role}</p>
                                        <p className="text-[11px] text-gray-400 mt-1">{c.email}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Sports Coverage */}
                    <div className="bg-white rounded-xl border border-gray-200 p-4">
                        <h4 className="text-[12px] font-bold text-gray-900 uppercase tracking-wide mb-3">Sports Coverage</h4>
                        <div className="flex flex-wrap gap-1.5">
                            {company.sports.map(s => (
                                <span key={s} className="text-[12px] font-medium bg-emerald-50 text-emerald-700 px-3 py-1 rounded-lg border border-emerald-200">{s}</span>
                            ))}
                        </div>
                    </div>

                    {/* Deal Value Summary */}
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                        <h4 className="text-[12px] font-bold text-emerald-700 uppercase tracking-wide mb-2">Portfolio at SportBnK</h4>
                        <div className="space-y-2">
                            <div className="bg-white/50 rounded-lg p-2.5">
                                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Active Partnerships</p>
                                <p className="text-[18px] font-bold text-gray-900 font-mono">{partnerships.length}</p>
                            </div>
                            <div className="bg-white/50 rounded-lg p-2.5">
                                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">Total Known Value</p>
                                <p className="text-[18px] font-bold text-gray-900 font-mono">
                                    {totalDealValue > 0 ? `£${totalDealValue.toLocaleString()}M+` : 'Undisclosed'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
