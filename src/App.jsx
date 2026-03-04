import { Routes, Route, Navigate } from 'react-router-dom'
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

export default function App() {
    return (
        <div className="flex min-h-screen bg-gray-50">
            <Sidebar />
            <main className="ml-[220px] flex-1 p-5 overflow-x-hidden">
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
                    <Route path="/people" element={<PlaceholderScreen title="People" subtitle="Decision-maker database — coming soon" />} />
                    <Route path="/companies" element={<PlaceholderScreen title="Companies" subtitle="Brand & agency tracker — coming soon" />} />
                    <Route path="/partners" element={<PlaceholderScreen title="My Partners" subtitle="Partnership management — coming soon" />} />
                    <Route path="/signals" element={<PlaceholderScreen title="Signals" subtitle="AI-detected market signals — coming soon" />} />
                </Routes>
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
