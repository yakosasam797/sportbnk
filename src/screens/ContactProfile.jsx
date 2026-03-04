import { Link, useParams, useNavigate } from 'react-router-dom'
import { Icons } from '../Icons'
import { organisations } from '../data'
import { OrgAvatar } from '../components/Shared'

export default function ContactProfile() {
    const { slug, contactSlug } = useParams()
    const navigate = useNavigate()
    const org = organisations.find(o => o.slug === slug)
    if (!org) return <div className="p-10 text-center text-gray-400">Organisation not found</div>
    const contact = org.contacts?.find(c => c.slug === contactSlug)
    if (!contact) return <div className="p-10 text-center text-gray-400">Contact not found</div>

    return (
        <div className="animate-fade-in">
            <nav className="flex items-center gap-2 text-[12px] text-gray-400 mb-4">
                <Link to="/organisations" className="hover:text-emerald-600 transition-colors">Organisations</Link>
                <Icons.ChevronRight />
                <Link to={`/organisations/${slug}`} className="hover:text-emerald-600 transition-colors">{org.name}</Link>
                <Icons.ChevronRight />
                <span className="text-gray-700 font-medium">{contact.name}</span>
            </nav>

            <div className="grid grid-cols-[1fr_300px] gap-4">
                <div className="space-y-4">
                    {/* Header */}
                    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                        <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${org.color}, ${org.color}88, transparent)` }} />
                        <div className="p-5">
                            <div className="flex items-start gap-4 mb-4">
                                <div className={`w-14 h-14 rounded-lg bg-gradient-to-br ${contact.gradient} flex items-center justify-center text-white text-lg font-bold flex-shrink-0`}>{contact.initials}</div>
                                <div className="flex-1">
                                    <h2 className="text-[20px] font-bold text-gray-900">{contact.name}</h2>
                                    <p className="text-[14px] text-gray-500 mt-0.5">{contact.role}</p>
                                    <Link to={`/organisations/${slug}`} className="text-[12px] font-medium bg-purple-50 text-purple-700 px-2 py-0.5 rounded-md border border-purple-200 hover:bg-purple-100 transition-colors inline-block mt-1.5">
                                        {org.name}
                                    </Link>
                                    <p className="text-gray-500 text-[13px] mt-1 flex items-center gap-1"><Icons.Pin />{org.location}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors"><Icons.Mail />Email</button>
                                <button className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-2 rounded-lg text-[13px] font-medium transition-colors"><Icons.LinkedIn />LinkedIn</button>
                                <button onClick={() => navigate(`/organisations/${slug}/pipeline`)} className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-2 rounded-lg text-[13px] font-semibold transition-colors">Add to Pipeline</button>
                            </div>
                        </div>
                    </div>
                    {/* Contact Details */}
                    {(contact.email || contact.phone) && (
                        <div className="bg-white rounded-xl border border-gray-200 p-5">
                            <h3 className="text-[15px] font-bold text-gray-900 mb-3">Contact Details</h3>
                            <div className="grid grid-cols-2 gap-3">
                                {contact.email && (
                                    <div className="bg-gray-50 rounded-lg border border-gray-100 p-3">
                                        <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-0.5">Email</p>
                                        <p className="text-[14px] text-emerald-600 font-medium">{contact.email}</p>
                                    </div>
                                )}
                                {contact.phone && (
                                    <div className="bg-gray-50 rounded-lg border border-gray-100 p-3">
                                        <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-0.5">Phone</p>
                                        <p className="text-[14px] text-gray-700 font-medium">{contact.phone}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                    {/* Bio */}
                    <div className="bg-white rounded-xl border border-gray-200 p-5">
                        <h3 className="text-[15px] font-bold text-gray-900 mb-2">About</h3>
                        <p className="text-[14px] text-gray-600 leading-relaxed">{contact.bio}</p>
                    </div>
                    {/* Deals */}
                    {org.deals && (
                        <div className="bg-white rounded-xl border border-gray-200 p-5">
                            <h3 className="text-[15px] font-bold text-gray-900 mb-3">Deals Involved In</h3>
                            <div className="space-y-2">
                                {org.deals.map((d, i) => (
                                    <div key={i} className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-0">
                                        <div>
                                            <p className="text-[14px] font-medium text-gray-900">{d.brand}</p>
                                            <p className="text-[12px] text-gray-500">{d.category} · {d.period}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[14px] font-mono font-semibold text-gray-900">{d.value}</p>
                                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${d.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : d.status === 'Expiring' ? 'bg-orange-50 text-orange-700' : 'bg-gray-100 text-gray-500'}`}>{d.status}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Right Column */}
                <div className="space-y-4">
                    {org.signal && (
                        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                <h4 className="text-[12px] font-bold text-emerald-700 uppercase tracking-wide">Why Reach Out Now</h4>
                            </div>
                            <p className="text-[13px] text-gray-700 leading-relaxed">{org.signal}</p>
                        </div>
                    )}
                    <div className="bg-white rounded-xl border border-gray-200 p-4">
                        <h4 className="text-[12px] font-bold text-gray-900 mb-3 uppercase tracking-wide">Role Tags</h4>
                        <div className="flex flex-wrap gap-1.5">
                            {contact.tags?.map(t => (
                                <span key={t} className="text-[12px] font-medium bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-md border border-indigo-200">{t}</span>
                            ))}
                        </div>
                    </div>
                    {org.contacts?.length > 1 && (
                        <div className="bg-white rounded-xl border border-gray-200 p-4">
                            <h4 className="text-[12px] font-bold text-gray-900 mb-3 uppercase tracking-wide">Other Contacts</h4>
                            <div className="space-y-2">
                                {org.contacts.filter(c => c.slug !== contactSlug).map((c, i) => (
                                    <Link key={i} to={`/organisations/${slug}/${c.slug}`} className="flex items-center gap-2.5 p-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors group border border-gray-100">
                                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${c.gradient} flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0`}>{c.initials}</div>
                                        <div>
                                            <p className="text-[13px] font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">{c.name}</p>
                                            <p className="text-[11px] text-gray-500">{c.role}</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
