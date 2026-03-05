import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { Sidebar } from './components/Shared'
import DashboardScreen from './screens/Dashboard'
import OrganisationsScreen from './screens/Organisations'
import OrganisationProfile from './screens/OrgProfile'
import ContactProfile from './screens/ContactProfile'
import PipelineConfirmation from './screens/PipelineConfirmation'
import TendersScreen from './screens/Tenders'
import PipelineScreen from './screens/Pipeline'
import SponsorProfile from './screens/SponsorProfile'
import MyProfile from './screens/MyProfile'
import MyPartnersScreen from './screens/MyPartners'
import HowToScreen from './screens/HowTo'
import LoginScreen from './screens/Login'
import RegisterScreen from './screens/Register'

function AppLayout({ children }) {
    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <main className="ml-[220px] flex-1 p-5 overflow-x-hidden">
                {children}
            </main>
        </div>
    )
}

function PlaceholderScreen({ title, subtitle }) {
    return (
        <div className="animate-fade-in">
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-200">
                <div>
                    <h2 className="text-[18px] font-bold text-gray-900">{title}</h2>
                    <p className="text-[13px] text-gray-500 mt-0.5">{subtitle}</p>
                </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
                <p className="text-[15px] text-gray-400">This section is under development</p>
                <p className="text-[13px] text-gray-400 mt-1">Check back soon for updates</p>
            </div>
        </div>
    )
}

export default function App() {
    const location = useLocation()
    const isAuthPage = ['/login', '/register'].includes(location.pathname)

    if (isAuthPage) {
        return (
            <Routes>
                <Route path="/login" element={<LoginScreen />} />
                <Route path="/register" element={<RegisterScreen />} />
            </Routes>
        )
    }

    return (
        <AppLayout>
            <Routes>
                <Route path="/" element={<Navigate to="/dashboard" replace />} />
                <Route path="/dashboard" element={<DashboardScreen />} />
                <Route path="/organisations" element={<OrganisationsScreen />} />
                <Route path="/organisations/:slug" element={<OrganisationProfile />} />
                <Route path="/organisations/:slug/pipeline" element={<PipelineConfirmation />} />
                <Route path="/organisations/:slug/sponsors" element={<OrganisationProfile />} />
                <Route path="/organisations/:slug/people" element={<OrganisationProfile />} />
                <Route path="/organisations/:slug/audience" element={<OrganisationProfile />} />
                <Route path="/organisations/:slug/deals" element={<OrganisationProfile />} />
                <Route path="/organisations/:slug/:contactSlug" element={<ContactProfile />} />
                <Route path="/sponsors/:sponsorSlug" element={<SponsorProfile />} />
                <Route path="/tenders" element={<TendersScreen />} />
                <Route path="/pipeline" element={<PipelineScreen />} />
                <Route path="/profile" element={<MyProfile />} />
                <Route path="/partners" element={<MyPartnersScreen />} />
                <Route path="/how-to" element={<HowToScreen />} />
                <Route path="/people" element={<PlaceholderScreen title="People" subtitle="Decision-maker database — coming soon" />} />
                <Route path="/companies" element={<PlaceholderScreen title="Companies" subtitle="Brand & agency tracker — coming soon" />} />
                <Route path="/signals" element={<PlaceholderScreen title="Signals" subtitle="AI-detected market signals — coming soon" />} />
            </Routes>
        </AppLayout>
    )
}
