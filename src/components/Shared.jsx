import { NavLink, Link } from 'react-router-dom'
import { Icons } from '../Icons'
import { statusColors } from '../data'

/* ─── Status Badge ─── */
export function StatusBadge({ status, size = 'sm' }) {
    const colors = statusColors[status] || statusColors['Active Deal']
    const isInMarket = status === 'In-Market'
    return (
        <span className={`inline-flex items-center gap-1 border rounded-md font-semibold uppercase tracking-wide ${colors.bg} ${colors.text} ${colors.border} ${size === 'lg' ? 'px-2.5 py-1 text-[11px]' : 'px-2 py-0.5 text-[10px]'}`}>
            {isInMarket && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}
            {status}
        </span>
    )
}

/* ─── Org Avatar ─── */
export function OrgAvatar({ org, size = 'md' }) {
    const sizeMap = { xs: 'w-7 h-7 text-[10px]', sm: 'w-9 h-9 text-[11px]', md: 'w-11 h-11 text-[12px]', lg: 'w-14 h-14 text-base' }
    if (org.logo || org.orgLogo) {
        return <img src={org.logo || org.orgLogo} alt={org.name || org.orgName} className={`${sizeMap[size]} rounded-lg object-contain bg-white border border-gray-200 flex-shrink-0 p-0.5`} />
    }
    return (
        <div className={`${sizeMap[size]} rounded-lg flex items-center justify-center text-white font-bold flex-shrink-0`} style={{ backgroundColor: org.color || org.orgColor }}>
            {org.initials || org.orgInitials}
        </div>
    )
}

/* ─── Sidebar ─── */
export function Sidebar() {
    const mainNav = [
        { name: 'Dashboard', icon: Icons.Dashboard, to: '/dashboard' },
        { name: 'Organisations', icon: Icons.Building, to: '/organisations' },
        { name: 'People', icon: Icons.People, to: '/people' },
        { name: 'Companies', icon: Icons.Signal, to: '/companies' },
        { name: 'My Partners', icon: Icons.Deals, to: '/partners' },
    ]
    const secondaryNav = [
        { name: 'Signals', icon: Icons.Zap, to: '/signals' },
        { name: 'Tenders', icon: Icons.Tenders, to: '/tenders' },
        { name: 'Pipeline', icon: Icons.Pipeline, to: '/pipeline' },
    ]
    return (
        <aside className="fixed left-0 top-0 bottom-0 w-[220px] bg-white flex flex-col z-50 border-r border-gray-200 shadow-sm">
            <div className="px-5 pt-5 pb-6">
                <Link to="/dashboard" className="flex items-center gap-3">
                    <img src="/assets/logo.png" alt="SportBnK" className="w-8 h-8" />
                    <div>
                        <h1 className="text-[15px] font-bold tracking-wide text-gray-900">SportBnK</h1>
                        <p className="text-[9px] tracking-[0.12em] text-gray-400 uppercase">Sports Intelligence</p>
                    </div>
                </Link>
            </div>
            <div className="px-4 mb-1.5">
                <p className="text-[10px] uppercase tracking-[0.15em] text-gray-400 font-semibold px-2">Main</p>
            </div>
            <nav className="flex-1 px-3 space-y-0.5">
                {mainNav.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.to}
                        className={({ isActive }) => `w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-150 ${isActive ? 'bg-emerald-50 text-emerald-700 border-l-[3px] border-emerald-500' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-l-[3px] border-transparent'}`}
                    >
                        <item.icon />
                        {item.name}
                    </NavLink>
                ))}
                <div className="pt-4 pb-1.5 px-2">
                    <p className="text-[10px] uppercase tracking-[0.15em] text-gray-400 font-semibold">Intelligence</p>
                </div>
                {secondaryNav.map((item) => (
                    <NavLink
                        key={item.name}
                        to={item.to}
                        className={({ isActive }) => `w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-all duration-150 ${isActive ? 'bg-emerald-50 text-emerald-700 border-l-[3px] border-emerald-500' : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50 border-l-[3px] border-transparent'}`}
                    >
                        <item.icon />
                        {item.name}
                    </NavLink>
                ))}
            </nav>
            <div className="px-3 pb-3 border-t border-gray-100 pt-3 mt-2 space-y-0.5">
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50 transition-all">
                    <Icons.Settings />Settings
                </button>
                <NavLink to="/how-to" className={({ isActive }) => `w-full flex items-center gap-3 px-3 py-2 rounded-lg text-[13px] font-medium transition-all ${isActive ? 'bg-emerald-50 text-emerald-700' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'}`}>
                    <Icons.Globe />How To
                </NavLink>
            </div>
            <div className="px-4 pb-3">
                <Link to="/profile" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-gray-50 border border-gray-100 hover:bg-emerald-50 hover:border-emerald-200 transition-all group">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white text-[12px] font-bold">YS</div>
                    <div className="min-w-0">
                        <p className="text-gray-900 text-[13px] font-semibold leading-tight truncate group-hover:text-emerald-700">Yakshith S</p>
                        <p className="text-gray-400 text-[11px]">Brand Account</p>
                    </div>
                </Link>
                <Link to="/login" className="flex items-center gap-2 px-3 py-2 mt-1.5 rounded-lg text-[12px] font-medium text-red-500 hover:bg-red-50 hover:text-red-600 transition-all">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4" /><polyline points="16 17 21 12 16 7" /><line x1="21" y1="12" x2="9" y2="12" /></svg>
                    Log Out
                </Link>
            </div>
        </aside>
    )
}

/* ─── Top Bar ─── */
export function TopBar({ title, subtitle, children }) {
    return (
        <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-200">
            <div>
                <h2 className="text-[18px] font-bold text-gray-900">{title}</h2>
                {subtitle && <p className="text-[13px] text-gray-500 mt-0.5">{subtitle}</p>}
            </div>
            <div className="flex items-center gap-2.5">
                {children}
                <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"><Icons.Search /></div>
                    <input type="text" placeholder="Search organisations, deals..." className="bg-gray-50 border border-gray-200 rounded-lg px-3.5 pl-9 py-2 text-[13px] w-[220px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all" />
                </div>
                <button className="relative p-2 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 transition-colors">
                    <Icons.Bell />
                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] font-bold flex items-center justify-center">3</span>
                </button>

            </div>
        </div>
    )
}
