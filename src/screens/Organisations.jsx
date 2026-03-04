import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Icons } from '../Icons'
import { organisations } from '../data'
import { StatusBadge, OrgAvatar, TopBar } from '../components/Shared'

export default function OrganisationsScreen() {
    const [hoveredId, setHoveredId] = useState(null)
    const [sportFilter, setSportFilter] = useState('All')
    const [statusFilter, setStatusFilter] = useState('All')
    const navigate = useNavigate()
    const sports = ['All', ...new Set(organisations.map(o => o.sport))]
    const statuses = ['All', 'In-Market', 'Expiring Soon', 'Likely to Buy', 'Active Deal']
    const filtered = organisations.filter(o => {
        if (sportFilter !== 'All' && o.sport !== sportFilter) return false
        if (statusFilter !== 'All' && o.status !== statusFilter) return false
        return true
    })
    return (
        <div className="animate-fade-in">
            <TopBar title="Organisations" subtitle={`${filtered.length.toLocaleString()} organisations tracked globally`} />
            {/* Filters */}
            <div className="flex items-center gap-2 mb-4 flex-wrap">
                {sports.map(s => (
                    <button key={s} onClick={() => setSportFilter(s)} className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border transition-colors ${sportFilter === s ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-700'}`}>
                        {s === 'All' ? 'All Sports' : s}
                    </button>
                ))}
                <span className="w-px h-6 bg-gray-200 mx-1" />
                {statuses.map(s => (
                    <button key={s} onClick={() => setStatusFilter(s)} className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold border transition-colors ${statusFilter === s ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300 hover:text-gray-700'}`}>
                        {s === 'All' ? 'All Status' : s}
                    </button>
                ))}
                <span className="ml-auto text-[12px] text-gray-400">Showing <span className="font-semibold text-gray-700">{filtered.length}</span> of 2,333</span>
            </div>
            {/* Table Header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_100px] gap-3 px-4 py-2.5 text-[11px] uppercase tracking-wider text-gray-400 font-semibold border-b border-gray-200 mb-1">
                <span>Organisation</span><span>Sport / League</span><span>Audience</span><span>Revenue</span><span>Sponsors</span><span>Status</span>
            </div>
            {/* Rows */}
            <div className="space-y-1">
                {filtered.map((org) => {
                    const isHovered = hoveredId === org.id
                    const isInMarket = org.status === 'In-Market'
                    return (
                        <div
                            key={org.id}
                            onClick={() => navigate(`/organisations/${org.slug}`)}
                            onMouseEnter={() => setHoveredId(org.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            className={`group grid grid-cols-[2fr_1fr_1fr_1fr_1fr_100px] gap-3 items-center px-4 py-3 rounded-lg cursor-pointer transition-all duration-150 ${isInMarket ? 'border-l-[3px] border-l-emerald-500' : 'border-l-[3px] border-l-transparent'} ${isHovered ? 'bg-gray-50 shadow-sm' : 'bg-white hover:bg-gray-50'}`}
                        >
                            <div className="flex items-center gap-3 min-w-0">
                                <OrgAvatar org={org} size="sm" />
                                <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                        <h3 className="text-[14px] font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors truncate">{org.name}</h3>
                                    </div>
                                    <p className="text-[12px] text-gray-400 flex items-center gap-1"><Icons.Pin />{org.location}</p>
                                </div>
                            </div>
                            <div>
                                <p className="text-[13px] text-gray-700">{org.sport}</p>
                                <p className="text-[12px] text-gray-400">{org.league}</p>
                            </div>
                            <div>
                                <p className="text-[14px] text-gray-900 font-mono font-semibold">{org.fans}</p>
                                <p className="text-[11px] text-gray-400">fans</p>
                            </div>
                            <div>
                                <p className="text-[14px] text-gray-900 font-mono font-semibold">{org.revenue}</p>
                            </div>
                            <div className="flex items-center gap-1">
                                {org.sponsors?.slice(0, 3).map((s, i) => (
                                    <img key={i} src={s.logo} alt={s.name} className="w-6 h-6 rounded object-contain bg-white border border-gray-200 p-0.5" title={s.name} />
                                ))}
                                {org.sponsors?.length > 3 && <span className="text-[10px] text-gray-400">+{org.sponsors.length - 3}</span>}
                            </div>
                            <StatusBadge status={org.status} />
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
