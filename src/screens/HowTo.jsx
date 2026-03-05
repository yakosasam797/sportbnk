import { Link } from 'react-router-dom'
import { Icons } from '../Icons'
import { howToSteps } from '../data'

export default function HowToScreen() {
    return (
        <div className="animate-fade-in">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-[12px] text-gray-400 mb-3">
                <Link to="/dashboard" className="hover:text-emerald-600 transition-colors">Dashboard</Link>
                <Icons.ChevronRight />
                <span className="text-gray-700 font-medium">How To Use SportBnK</span>
            </nav>

            {/* Hero */}
            <div className="bg-gradient-to-r from-gray-900 to-gray-800 rounded-xl p-8 mb-6 text-white">
                <div className="max-w-2xl">
                    <p className="text-[11px] uppercase tracking-wider text-emerald-400 font-semibold mb-2">📚 Getting Started</p>
                    <h1 className="text-[28px] font-bold mb-2">How to Use SportBnK</h1>
                    <p className="text-[15px] text-gray-300 leading-relaxed">
                        SportBnK is your all-in-one sports sponsorship intelligence platform. Follow these steps to find organisations, connect with decision-makers, and close partnership deals.
                    </p>
                </div>
            </div>

            {/* Steps Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
                {howToSteps.map((step) => (
                    <div
                        key={step.id}
                        className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md hover:border-emerald-200 transition-all group"
                    >
                        <div className="flex items-start gap-4">
                            <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-[24px] group-hover:scale-110 transition-transform">
                                {step.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1.5">
                                    <span className="text-[11px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                                        Step {step.id}
                                    </span>
                                    <h3 className="text-[15px] font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                                        {step.title}
                                    </h3>
                                </div>
                                <p className="text-[13px] text-gray-600 leading-relaxed mb-3">
                                    {step.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {step.features.map((f) => (
                                        <span key={f} className="text-[11px] font-medium text-gray-500 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-md">
                                            {f}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom CTA */}
            <div className="bg-white rounded-xl border border-gray-200 p-6 text-center">
                <h3 className="text-[16px] font-bold text-gray-900 mb-1">Ready to get started?</h3>
                <p className="text-[13px] text-gray-500 mb-4">Browse organisations and start building your pipeline today.</p>
                <div className="flex items-center justify-center gap-3">
                    <Link
                        to="/organisations"
                        className="px-5 py-2.5 rounded-lg bg-emerald-500 text-white text-[13px] font-semibold hover:bg-emerald-600 transition-colors shadow-sm"
                    >
                        Browse Organisations →
                    </Link>
                    <Link
                        to="/tenders"
                        className="px-5 py-2.5 rounded-lg border border-gray-200 text-gray-700 text-[13px] font-semibold hover:bg-gray-50 transition-colors"
                    >
                        View Open Tenders
                    </Link>
                </div>
            </div>
        </div>
    )
}
