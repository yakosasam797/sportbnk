import { useState } from 'react'

/* ─── Icon Components ─── */
const Icons = {
    Dashboard: () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
        </svg>
    ),
    Building: () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="4" y="2" width="16" height="20" rx="1" /><path d="M9 22V18h6v4" /><path d="M8 6h.01M16 6h.01M12 6h.01M8 10h.01M16 10h.01M12 10h.01M8 14h.01M16 14h.01M12 14h.01" />
        </svg>
    ),
    Signal: () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 20h.01" /><path d="M7 20v-4" /><path d="M12 20v-8" /><path d="M17 20V8" /><path d="M22 4v16" />
        </svg>
    ),
    Deals: () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
    ),
    People: () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" />
        </svg>
    ),
    Tenders: () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="16" y1="13" x2="8" y2="13" /><line x1="16" y1="17" x2="8" y2="17" /><polyline points="10 9 9 9 8 9" />
        </svg>
    ),
    Pipeline: () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
        </svg>
    ),
    Settings: () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
        </svg>
    ),
    Search: () => (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
    ),
    Pin: () => (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
        </svg>
    ),
    Bookmark: () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 21l-7-5-7 5V5a2 2 0 012-2h10a2 2 0 012 2z" />
        </svg>
    ),
    ChevronRight: () => (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
        </svg>
    ),
    ArrowRight: () => (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
        </svg>
    ),
    Check: () => (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#00C853" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    ),
    Mail: () => (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
        </svg>
    ),
    LinkedIn: () => (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    ),
    Users: () => (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
        </svg>
    ),
    DollarSign: () => (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="1" x2="12" y2="23" /><path d="M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6" />
        </svg>
    ),
    Heart: () => (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
        </svg>
    ),
    ChevronDown: () => (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
        </svg>
    ),
}

/* ─── Data ─── */
const organisations = [
    { id: 1, name: 'Manchester United FC', initials: 'MU', color: '#DA291C', sport: 'Football', level: 'Professional', league: 'Premier League', location: 'Manchester, United Kingdom', revenue: '£648.4M', staff: '1,150', fans: '150.0M', description: 'One of the most successful football clubs globally, known for commercial excellence and global brand partnerships.', status: 'Active Deal' },
    { id: 2, name: 'England and Wales Cricket Board', initials: 'EC', color: '#004C99', sport: 'Cricket', level: 'International', league: 'International Cricket', location: 'London, United Kingdom', revenue: '£425.0M', staff: '450', fans: '45.0M', description: 'Governing body for cricket in England and Wales, responsible for national teams and The Hundred competition.', status: 'Likely to Buy' },
    { id: 3, name: 'New York Yankees', initials: 'NY', color: '#003087', sport: 'Baseball', level: 'Professional', league: 'MLB', location: 'New York, United States', revenue: '£665.0M', staff: '425', fans: '28.0M', description: 'The most valuable franchise in Major League Baseball with global recognition and strong commercial history.', status: 'Expiring Soon' },
    { id: 4, name: 'Los Angeles Lakers', initials: 'LA', color: '#552583', sport: 'Basketball', level: 'Professional', league: 'NBA', location: 'Los Angeles, United States', revenue: '£596.0M', staff: '310', fans: '32.0M', description: 'One of the NBA\'s most iconic franchises with strong global brand presence and premium sponsorship history.', status: 'In-Market' },
    { id: 5, name: 'Mumbai Indians', initials: 'MI', color: '#004BA0', sport: 'Cricket', level: 'Professional', league: 'IPL', location: 'Mumbai, India', revenue: '£280.0M', staff: '220', fans: '95.0M', description: 'The most successful IPL franchise with one of the largest fan bases in world cricket.', status: 'In-Market' },
    { id: 6, name: 'Real Madrid CF', initials: 'RM', color: '#FEBE10', sport: 'Football', level: 'Professional', league: 'La Liga', location: 'Madrid, Spain', revenue: '£714.0M', staff: '1,050', fans: '240.0M', description: 'The most decorated football club in history with unrivalled global commercial appeal.', status: 'Active Deal' },
    { id: 7, name: 'Australian Cricket Board', initials: 'AC', color: '#FFCD00', sport: 'Cricket', level: 'International', league: 'International Cricket', location: 'Melbourne, Australia', revenue: '£195.0M', staff: '380', fans: '12.0M', description: 'Governing body for cricket in Australia managing international and domestic competitions.', status: 'Expiring Soon' },
    { id: 8, name: 'Golden State Warriors', initials: 'GS', color: '#1D428A', sport: 'Basketball', level: 'Professional', league: 'NBA', location: 'San Francisco, United States', revenue: '£420.0M', staff: '290', fans: '18.0M', description: 'One of the NBA\'s most commercially successful teams with a global following built during their dynasty years.', status: 'Likely to Buy' },
]

const statusColors = {
    'Active Deal': { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200' },
    'Likely to Buy': { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
    'Expiring Soon': { bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
    'In-Market': { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
}

/* ─── Sidebar Component ─── */
function Sidebar({ currentScreen, setScreen }) {
    const navItems = [
        { name: 'Dashboard', icon: Icons.Dashboard },
        { name: 'Organisations', icon: Icons.Building },
        { name: 'Signals', icon: Icons.Signal },
        { name: 'Deals', icon: Icons.Deals },
        { name: 'People', icon: Icons.People },
        { name: 'Tenders', icon: Icons.Tenders },
        { name: 'Pipeline', icon: Icons.Pipeline },
    ]

    return (
        <aside className="fixed left-0 top-0 bottom-0 w-[220px] bg-sidebar flex flex-col z-50">
            {/* Logo */}
            <div className="px-5 pt-6 pb-8">
                <h1 className="text-lg font-bold tracking-wider" style={{ color: '#0A5C2E' }}>
                    SPORTBNK
                </h1>
                <p className="text-[10px] tracking-wide text-gray-500 mt-0.5 uppercase">
                    B2B Intelligence Platform
                </p>
            </div>

            {/* Navigation */}
            <nav className="flex-1 px-3">
                {navItems.map((item) => {
                    const isActive = item.name === 'Organisations'
                    return (
                        <button
                            key={item.name}
                            onClick={() => item.name === 'Organisations' && setScreen(1)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium mb-0.5 transition-all duration-150 ${isActive
                                ? 'bg-white/10 text-white'
                                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
                                }`}
                        >
                            <item.icon />
                            {item.name}
                        </button>
                    )
                })}
            </nav>

            {/* Bottom section */}
            <div className="px-3 pb-5 border-t border-white/10 pt-4 mt-4">
                <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[13px] font-medium text-gray-400 hover:text-gray-200 hover:bg-white/5 transition-all duration-150 mb-4">
                    <Icons.Settings />
                    Settings
                </button>
                <div className="flex items-center gap-3 px-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white text-[11px] font-semibold">
                        AM
                    </div>
                    <div>
                        <p className="text-white text-[13px] font-medium leading-tight">Alex Morgan</p>
                        <p className="text-gray-500 text-[10px]">Brand Account</p>
                    </div>
                </div>
            </div>
        </aside>
    )
}

/* ─── Status Badge ─── */
function StatusBadge({ status, size = 'sm' }) {
    const colors = statusColors[status] || statusColors['Active Deal']
    const isInMarket = status === 'In-Market'
    return (
        <span className={`inline-flex items-center gap-1.5 border rounded-full font-medium ${colors.bg} ${colors.text} ${colors.border} ${size === 'lg' ? 'px-3.5 py-1.5 text-[13px]' : 'px-2.5 py-1 text-[11px]'
            }`}>
            {isInMarket && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}
            {status}
        </span>
    )
}

/* ─── Screen 1: Organisations ─── */
function OrganisationsScreen({ setScreen }) {
    const [hoveredId, setHoveredId] = useState(null)

    return (
        <div className="min-h-screen">
            {/* Header */}
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-heading">Organisations</h2>
                <p className="text-body text-sm mt-1">8,400 organisations tracked globally</p>
            </div>

            {/* Search */}
            <div className="relative mb-5">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                    <Icons.Search />
                </div>
                <input
                    type="text"
                    placeholder="Search clubs, leagues, federations..."
                    className="w-full bg-white border border-border rounded-xl pl-11 pr-4 py-3 text-sm text-heading placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent/40 transition-all"
                />
            </div>

            {/* Filters */}
            <div className="flex items-center gap-2.5 mb-5">
                {['Sport: All Sports', 'Country: All Countries', 'Deal Status: All', 'Audience Size: All'].map((filter) => (
                    <button
                        key={filter}
                        className="flex items-center gap-1.5 bg-white border border-border rounded-lg px-3.5 py-2 text-[12px] font-medium text-body hover:border-gray-300 transition-colors"
                    >
                        {filter}
                        <Icons.ChevronDown />
                    </button>
                ))}
            </div>

            {/* Results bar */}
            <div className="flex items-center justify-between mb-4">
                <p className="text-[13px] text-body">Showing <span className="font-semibold text-heading">8</span> of 8,400 organisations</p>
                <button className="flex items-center gap-1.5 text-[13px] text-body hover:text-heading transition-colors">
                    Sort by: <span className="font-medium text-heading">Relevance</span>
                    <Icons.ChevronDown />
                </button>
            </div>

            {/* Organisation Cards */}
            <div className="space-y-2.5">
                {organisations.map((org) => {
                    const isInMarket = org.status === 'In-Market'
                    const isLakers = org.id === 4
                    const isHovered = hoveredId === org.id
                    return (
                        <div
                            key={org.id}
                            onClick={() => isLakers && setScreen(2)}
                            onMouseEnter={() => setHoveredId(org.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            className={`group relative bg-white rounded-xl border transition-all duration-200 ${isLakers ? 'cursor-pointer' : ''
                                } ${isInMarket ? 'border-l-[3px] border-l-accent border-t-border border-r-border border-b-border' : 'border-border'
                                } ${isHovered ? 'shadow-md -translate-y-[1px] border-l-[3px] border-l-accent' : 'shadow-sm'
                                }`}
                        >
                            <div className="flex items-center px-5 py-4">
                                {/* Avatar */}
                                <div
                                    className="w-12 h-12 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0 mr-4"
                                    style={{ backgroundColor: org.color }}
                                >
                                    {org.initials}
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0 mr-4">
                                    <div className="flex items-center gap-2.5 mb-1.5">
                                        <h3 className="text-[15px] font-semibold text-heading">{org.name}</h3>
                                    </div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <span className="text-[11px] font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{org.sport}</span>
                                        <span className="text-[11px] font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{org.level}</span>
                                        <span className="text-[11px] font-medium bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{org.league}</span>
                                    </div>
                                    <div className="flex items-center gap-1 text-[12px] text-body mb-2">
                                        <Icons.Pin />
                                        {org.location}
                                    </div>
                                    <div className="flex items-center gap-5 text-[12px] mb-1.5">
                                        <span className="flex items-center gap-1.5 text-body">
                                            <Icons.Heart /> <span className="font-semibold text-heading">{org.fans}</span> fans
                                        </span>
                                        <span className="flex items-center gap-1.5 text-body">
                                            <Icons.Users /> <span className="font-semibold text-heading">{org.staff}</span> staff
                                        </span>
                                        <span className="flex items-center gap-1.5 text-body">
                                            <Icons.DollarSign /> <span className="font-semibold text-heading">{org.revenue}</span>
                                        </span>
                                    </div>
                                    <p className="text-[12px] text-body leading-relaxed line-clamp-1">{org.description}</p>
                                </div>

                                {/* Right side */}
                                <div className="flex items-center gap-4 flex-shrink-0">
                                    <StatusBadge status={org.status} />
                                    <button className="text-gray-300 hover:text-gray-500 transition-colors p-1">
                                        <Icons.Bookmark />
                                    </button>
                                </div>

                                {/* Hover: View Profile */}
                                {isLakers && isHovered && (
                                    <div className="absolute right-5 bottom-3 flex items-center gap-1.5 text-accent text-[12px] font-semibold">
                                        View Profile <Icons.ArrowRight />
                                    </div>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

/* ─── Screen 2: Organisation Profile ─── */
function OrganisationProfile({ setScreen }) {
    return (
        <div className="min-h-screen">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-[13px] text-body mb-5">
                <button onClick={() => setScreen(1)} className="hover:text-heading transition-colors">Organisations</button>
                <Icons.ChevronRight />
                <span className="text-heading font-medium">Los Angeles Lakers</span>
            </nav>

            {/* Profile Header */}
            <div className="bg-white rounded-xl border border-border p-6 mb-6">
                <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-full flex items-center justify-center text-white text-lg font-bold flex-shrink-0" style={{ backgroundColor: '#552583' }}>
                            LA
                        </div>
                        <div>
                            <div className="flex items-center gap-3 mb-2">
                                <h2 className="text-2xl font-bold text-heading">Los Angeles Lakers</h2>
                                <StatusBadge status="In-Market" size="lg" />
                            </div>
                            <div className="flex items-center gap-2 mb-1.5">
                                <span className="text-[12px] font-medium bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded">Basketball</span>
                                <span className="text-[12px] font-medium bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded">Professional</span>
                                <span className="text-[12px] font-medium bg-gray-100 text-gray-600 px-2.5 py-0.5 rounded">NBA</span>
                            </div>
                            <div className="flex items-center gap-1.5 text-body text-[13px] mt-1.5">
                                <Icons.Pin />
                                Los Angeles, United States
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2.5">
                        <button
                            onClick={() => setScreen(4)}
                            className="bg-accent hover:bg-accent/90 text-white px-5 py-2.5 rounded-lg text-[13px] font-semibold transition-colors flex items-center gap-2"
                        >
                            Save to Pipeline
                        </button>
                        <button className="border border-border hover:border-gray-300 text-body hover:text-heading px-5 py-2.5 rounded-lg text-[13px] font-medium transition-colors">
                            Save Organisation
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-[1fr_380px] gap-6">
                {/* Main Column */}
                <div className="space-y-6">
                    {/* About */}
                    <section className="bg-white rounded-xl border border-border p-6">
                        <h3 className="text-base font-semibold text-heading mb-3">About</h3>
                        <p className="text-[13.5px] text-body leading-relaxed mb-5">
                            The Los Angeles Lakers are one of the most iconic and valuable franchises in global sports.
                            With 17 NBA championships, the Lakers carry an unmatched brand legacy that extends far beyond basketball.
                            Their commercial operations span premium sponsorship categories including arena naming rights, jersey partnerships,
                            and digital activations, attracting Fortune 500 brands seeking alignment with sports excellence and cultural influence.
                        </p>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-content rounded-lg p-4 text-center">
                                <p className="text-2xl font-bold text-heading">32.0M</p>
                                <p className="text-[12px] text-body mt-1">Fans</p>
                            </div>
                            <div className="bg-content rounded-lg p-4 text-center">
                                <p className="text-2xl font-bold text-heading">£596.0M</p>
                                <p className="text-[12px] text-body mt-1">Revenue</p>
                            </div>
                            <div className="bg-content rounded-lg p-4 text-center">
                                <p className="text-2xl font-bold text-heading">310</p>
                                <p className="text-[12px] text-body mt-1">Staff</p>
                            </div>
                        </div>
                    </section>

                    {/* Audience Intelligence */}
                    <section className="bg-white rounded-xl border border-border p-6">
                        <h3 className="text-base font-semibold text-heading mb-4">Audience Intelligence</h3>
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <p className="text-[11px] uppercase tracking-wider text-gray-400 font-medium mb-2.5">Primary Demographic</p>
                                <p className="text-[14px] font-semibold text-heading">Males 18-35</p>
                                <p className="text-[12px] text-body">68% of total fanbase</p>
                            </div>
                            <div>
                                <p className="text-[11px] uppercase tracking-wider text-gray-400 font-medium mb-2.5">Income Level</p>
                                <p className="text-[14px] font-semibold text-heading">Above Average</p>
                                <p className="text-[12px] text-body">61% earn over $75k</p>
                            </div>
                            <div>
                                <p className="text-[11px] uppercase tracking-wider text-gray-400 font-medium mb-2.5">Top Locations</p>
                                <div className="space-y-1.5">
                                    {[
                                        { city: 'Los Angeles', pct: '34%' },
                                        { city: 'New York', pct: '18%' },
                                        { city: 'London', pct: '8%' },
                                        { city: 'Mumbai', pct: '6%' },
                                    ].map((loc) => (
                                        <div key={loc.city} className="flex items-center justify-between text-[12.5px]">
                                            <span className="text-body">{loc.city}</span>
                                            <span className="font-semibold text-heading">{loc.pct}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <p className="text-[11px] uppercase tracking-wider text-gray-400 font-medium mb-2.5">Interests</p>
                                <div className="flex flex-wrap gap-1.5">
                                    {['Basketball', 'Streetwear', 'Tech', 'Music'].map((interest) => (
                                        <span key={interest} className="text-[11px] font-medium bg-gray-100 text-gray-600 px-2.5 py-1 rounded">
                                            {interest}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Sponsorship Categories */}
                    <section className="bg-white rounded-xl border border-border p-6">
                        <h3 className="text-base font-semibold text-heading mb-4">Sponsorship Categories Available</h3>
                        <div className="grid grid-cols-3 gap-3">
                            {[
                                { name: 'Jersey Sleeve', available: true },
                                { name: 'Arena Naming Rights', available: false },
                                { name: 'Digital / Social', available: true },
                                { name: 'Training Kit', available: true },
                                { name: 'Community Programme', available: true },
                            ].map((cat) => (
                                <div
                                    key={cat.name}
                                    className={`rounded-lg border p-3.5 ${cat.available
                                        ? 'border-accent/30 bg-emerald-50/50'
                                        : 'border-border bg-gray-50'
                                        }`}
                                >
                                    <p className="text-[13px] font-medium text-heading">{cat.name}</p>
                                    <p className={`text-[11px] mt-1 font-medium ${cat.available ? 'text-accent' : 'text-gray-400'}`}>
                                        {cat.available ? 'Available' : 'Taken'}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Deal History */}
                    <section className="bg-white rounded-xl border border-border p-6">
                        <h3 className="text-base font-semibold text-heading mb-4">Deal History</h3>
                        <div className="overflow-hidden rounded-lg border border-border">
                            <table className="w-full">
                                <thead>
                                    <tr className="bg-content text-[11px] uppercase tracking-wider text-gray-400">
                                        <th className="text-left px-4 py-2.5 font-medium">Brand</th>
                                        <th className="text-left px-4 py-2.5 font-medium">Category</th>
                                        <th className="text-left px-4 py-2.5 font-medium">Period</th>
                                        <th className="text-left px-4 py-2.5 font-medium">Value</th>
                                        <th className="text-left px-4 py-2.5 font-medium">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {[
                                        { brand: 'Crypto.com', category: 'Arena Naming', period: '2021-2026', value: '$700M', status: 'Active' },
                                        { brand: 'Bibigo', category: 'Jersey', period: '2021-2024', value: '$100M', status: 'Expired' },
                                        { brand: 'Nike', category: 'Kit Supplier', period: 'Ongoing', value: 'Undisclosed', status: 'Active' },
                                    ].map((deal, i) => (
                                        <tr key={i} className="border-t border-border">
                                            <td className="px-4 py-3 text-[13px] font-medium text-heading">{deal.brand}</td>
                                            <td className="px-4 py-3 text-[13px] text-body">{deal.category}</td>
                                            <td className="px-4 py-3 text-[13px] text-body">{deal.period}</td>
                                            <td className="px-4 py-3 text-[13px] font-medium text-heading">{deal.value}</td>
                                            <td className="px-4 py-3">
                                                <span className={`text-[11px] font-medium px-2 py-0.5 rounded ${deal.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'
                                                    }`}>
                                                    {deal.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>

                {/* Right Sidebar */}
                <div className="space-y-5">
                    {/* Signal Alert */}
                    <div className="bg-emerald-50/70 border-2 border-accent/30 rounded-xl p-5">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                            <h4 className="text-[13px] font-bold text-heading uppercase tracking-wide">In-Market Signal</h4>
                        </div>
                        <p className="text-[13px] text-body leading-relaxed">
                            Crypto.com Arena naming rights deal expires June 2026. The Lakers are actively evaluating new category partners. Decision timeline: Q3 2025.
                        </p>
                    </div>

                    {/* Key Contacts */}
                    <div className="bg-white rounded-xl border border-border p-5">
                        <h4 className="text-[13px] font-semibold text-heading mb-4 uppercase tracking-wide">Key Contacts</h4>
                        <div className="space-y-4">
                            {/* Tim Harris */}
                            <div className="pb-4 border-b border-border">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-[11px] font-bold">
                                        TH
                                    </div>
                                    <div>
                                        <p className="text-[13px] font-semibold text-heading">Tim Harris</p>
                                        <p className="text-[11px] text-body">President of Business Operations</p>
                                    </div>
                                </div>
                                <p className="text-[11px] text-body mb-3">Primary decision maker for commercial partnerships</p>
                                <div className="flex items-center gap-2 mb-2.5">
                                    <button className="text-gray-400 hover:text-heading transition-colors p-1 rounded border border-border hover:border-gray-300">
                                        <Icons.Mail />
                                    </button>
                                    <button className="text-gray-400 hover:text-blue-600 transition-colors p-1 rounded border border-border hover:border-gray-300">
                                        <Icons.LinkedIn />
                                    </button>
                                </div>
                                <button
                                    onClick={() => setScreen(3)}
                                    className="text-accent text-[12px] font-semibold hover:underline flex items-center gap-1"
                                >
                                    View Full Profile <Icons.ArrowRight />
                                </button>
                            </div>

                            {/* Jeanie Buss */}
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white text-[11px] font-bold">
                                        JB
                                    </div>
                                    <div>
                                        <p className="text-[13px] font-semibold text-heading">Jeanie Buss</p>
                                        <p className="text-[11px] text-body">Governor and CEO</p>
                                    </div>
                                </div>
                                <p className="text-[11px] text-body mb-3">Final approver on major sponsorship deals</p>
                                <div className="flex items-center gap-2">
                                    <button className="text-gray-400 hover:text-heading transition-colors p-1 rounded border border-border hover:border-gray-300">
                                        <Icons.Mail />
                                    </button>
                                    <button className="text-gray-400 hover:text-blue-600 transition-colors p-1 rounded border border-border hover:border-gray-300">
                                        <Icons.LinkedIn />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="bg-white rounded-xl border border-border p-5">
                        <h4 className="text-[13px] font-semibold text-heading mb-4 uppercase tracking-wide">Quick Stats</h4>
                        <div className="space-y-3">
                            {[
                                { label: 'Founded', value: '1947' },
                                { label: 'Home Venue', value: 'Crypto.com Arena' },
                                { label: 'League', value: 'NBA' },
                                { label: 'Global Ranking', value: '#3 Most Valuable Sports Franchise' },
                            ].map((stat) => (
                                <div key={stat.label} className="flex justify-between text-[12.5px]">
                                    <span className="text-body">{stat.label}</span>
                                    <span className="font-medium text-heading text-right">{stat.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

/* ─── Screen 3: Contact Profile ─── */
function ContactProfile({ setScreen }) {
    return (
        <div className="min-h-screen">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-[13px] text-body mb-5">
                <button onClick={() => setScreen(1)} className="hover:text-heading transition-colors">Organisations</button>
                <Icons.ChevronRight />
                <button onClick={() => setScreen(2)} className="hover:text-heading transition-colors">Los Angeles Lakers</button>
                <Icons.ChevronRight />
                <span className="text-heading font-medium">Tim Harris</span>
            </nav>

            {/* Content Grid */}
            <div className="grid grid-cols-[1fr_400px] gap-6">
                {/* Left Column */}
                <div className="space-y-6">
                    {/* Contact Header */}
                    <div className="bg-white rounded-xl border border-border p-6">
                        <div className="flex items-start gap-4 mb-5">
                            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0">
                                TH
                            </div>
                            <div className="flex-1">
                                <h2 className="text-2xl font-bold text-heading">Tim Harris</h2>
                                <p className="text-[14px] text-body mt-0.5">President of Business Operations</p>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className="text-[12px] font-medium bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded border border-purple-200">
                                        Los Angeles Lakers
                                    </span>
                                </div>
                                <div className="flex items-center gap-1.5 text-body text-[13px] mt-2">
                                    <Icons.Pin />
                                    Los Angeles, California
                                </div>
                            </div>
                        </div>

                        {/* Action buttons */}
                        <div className="flex items-center gap-2.5">
                            <button className="flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-heading px-4 py-2.5 rounded-lg text-[13px] font-medium transition-colors">
                                <Icons.Mail /> Email
                            </button>
                            <button className="flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 px-4 py-2.5 rounded-lg text-[13px] font-medium transition-colors">
                                <Icons.LinkedIn /> LinkedIn
                            </button>
                            <button
                                onClick={() => setScreen(4)}
                                className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-white px-4 py-2.5 rounded-lg text-[13px] font-semibold transition-colors"
                            >
                                Add to Pipeline
                            </button>
                        </div>
                    </div>

                    {/* Bio */}
                    <div className="bg-white rounded-xl border border-border p-6">
                        <h3 className="text-base font-semibold text-heading mb-3">About</h3>
                        <p className="text-[13.5px] text-body leading-relaxed">
                            Tim Harris has led business operations for the Lakers since 2013, overseeing all commercial partnerships,
                            sponsorships, and revenue generation. Previously at NBA league office. Responsible for the Crypto.com Arena
                            naming rights deal and Bibigo jersey partnership. Known in the industry as a data-driven negotiator who
                            values long-term brand alignment over short-term revenue maximization.
                        </p>
                    </div>

                    {/* Deal History */}
                    <div className="bg-white rounded-xl border border-border p-6">
                        <h3 className="text-base font-semibold text-heading mb-4">Deals Involved In</h3>
                        <div className="space-y-3">
                            {[
                                { brand: 'Crypto.com', category: 'Arena Naming Rights', period: '2021-2026', value: '$700M', status: 'Active' },
                                { brand: 'Bibigo', category: 'Jersey Partnership', period: '2021-2024', value: '$100M', status: 'Expired' },
                                { brand: 'Nike', category: 'Kit Supplier', period: 'Ongoing', value: 'Undisclosed', status: 'Active' },
                            ].map((deal, i) => (
                                <div key={i} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                                    <div>
                                        <p className="text-[13px] font-medium text-heading">{deal.brand}</p>
                                        <p className="text-[12px] text-body">{deal.category} · {deal.period}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-[13px] font-semibold text-heading">{deal.value}</p>
                                        <span className={`text-[10px] font-medium px-2 py-0.5 rounded ${deal.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-gray-100 text-gray-500'
                                            }`}>
                                            {deal.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-5">
                    {/* Why Reach Out Now */}
                    <div className="bg-emerald-50/70 border-2 border-accent/30 rounded-xl p-5">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                            <h4 className="text-[13px] font-bold text-heading uppercase tracking-wide">Why Reach Out Now</h4>
                        </div>
                        <p className="text-[13px] text-body leading-relaxed">
                            The Crypto.com naming deal expires June 2026. Tim Harris will be leading the evaluation process
                            for the replacement partner. Estimated decision window: Q3 2025.
                        </p>
                    </div>

                    {/* Tags */}
                    <div className="bg-white rounded-xl border border-border p-5">
                        <h4 className="text-[13px] font-semibold text-heading mb-3 uppercase tracking-wide">Role Tags</h4>
                        <div className="flex flex-wrap gap-2">
                            {['Decision Maker', 'Commercial Lead', 'Approver'].map((tag) => (
                                <span key={tag} className="text-[11px] font-semibold bg-indigo-50 text-indigo-700 px-3 py-1.5 rounded-lg border border-indigo-200">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Similar Contacts */}
                    <div className="bg-white rounded-xl border border-border p-5">
                        <h4 className="text-[13px] font-semibold text-heading mb-4 uppercase tracking-wide">Similar Contacts</h4>
                        <div className="space-y-3.5">
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-content">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                                    RC
                                </div>
                                <div>
                                    <p className="text-[12px] font-semibold text-heading">Richard Collins</p>
                                    <p className="text-[11px] text-body">Commercial Director · Manchester United</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-content">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-yellow-500 to-yellow-700 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                                    AP
                                </div>
                                <div>
                                    <p className="text-[12px] font-semibold text-heading">Antonio Pérez</p>
                                    <p className="text-[11px] text-body">Partnership Lead · Real Madrid CF</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

/* ─── Screen 4: Pipeline Confirmation ─── */
function PipelineConfirmation({ setScreen }) {
    return (
        <div className="min-h-screen flex items-start justify-center pt-16">
            <div className="w-full max-w-xl">
                {/* Success Panel */}
                <div className="bg-white rounded-xl border border-border p-10 text-center mb-6">
                    <div className="flex justify-center mb-5">
                        <div className="w-20 h-20 rounded-full bg-emerald-50 flex items-center justify-center">
                            <Icons.Check />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-heading mb-2">Los Angeles Lakers added to your pipeline</h2>
                    <p className="text-[14px] text-body mb-8">
                        Saved as <span className="font-semibold text-heading">New Lead</span>. Tim Harris set as primary contact.
                    </p>
                    <div className="flex justify-center gap-3">
                        <button className="bg-accent hover:bg-accent/90 text-white px-6 py-2.5 rounded-lg text-[13px] font-semibold transition-colors">
                            View Pipeline
                        </button>
                        <button
                            onClick={() => setScreen(2)}
                            className="border border-border hover:border-gray-300 text-body hover:text-heading px-6 py-2.5 rounded-lg text-[13px] font-medium transition-colors"
                        >
                            Back to Profile
                        </button>
                    </div>
                </div>

                {/* Pipeline Card Preview */}
                <div className="bg-white rounded-xl border border-border p-5">
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-[11px] uppercase tracking-wider text-gray-400 font-medium">Pipeline Preview</p>
                    </div>
                    <div className="border border-border rounded-lg p-4">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0" style={{ backgroundColor: '#552583' }}>
                                LA
                            </div>
                            <div className="flex-1">
                                <h4 className="text-[14px] font-semibold text-heading">Los Angeles Lakers</h4>
                                <p className="text-[12px] text-body">Basketball · NBA · Los Angeles</p>
                            </div>
                            <span className="text-[11px] font-semibold bg-blue-50 text-blue-700 px-2.5 py-1 rounded-full border border-blue-200">
                                New Lead
                            </span>
                        </div>
                        <div className="flex items-center gap-2 mb-3 text-[12px] text-body">
                            <span className="flex items-center gap-1.5">
                                <Icons.Users /> Tim Harris
                            </span>
                            <span className="text-border">·</span>
                            <span>President of Business Operations</span>
                        </div>
                        <div className="bg-content rounded-lg p-3">
                            <input
                                type="text"
                                placeholder="Add a note..."
                                className="w-full bg-transparent text-[13px] text-body placeholder:text-gray-400 focus:outline-none"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

/* ─── Main App ─── */
export default function App() {
    const [currentScreen, setCurrentScreen] = useState(1)

    return (
        <div className="flex min-h-screen bg-content">
            <Sidebar currentScreen={currentScreen} setScreen={setCurrentScreen} />
            <main className="ml-[220px] flex-1 p-8 max-w-[1200px]">
                {currentScreen === 1 && <OrganisationsScreen setScreen={setCurrentScreen} />}
                {currentScreen === 2 && <OrganisationProfile setScreen={setCurrentScreen} />}
                {currentScreen === 3 && <ContactProfile setScreen={setCurrentScreen} />}
                {currentScreen === 4 && <PipelineConfirmation setScreen={setCurrentScreen} />}
            </main>
        </div>
    )
}
