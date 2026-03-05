import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icons } from '../Icons'
import { myPartners } from '../data'

function DaysLeftBadge({ days }) {
    if (!days) return null
    const color = days <= 30 ? 'bg-red-100 text-red-700' : days <= 180 ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-500'
    return <span className={`ml-2 inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold ${color}`}>{days}d</span>
}

function AddPartnerModal({ isOpen, onClose }) {
    if (!isOpen) return null

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-[560px] mx-4 animate-slide-up">
                {/* Header */}
                <div className="flex items-center justify-between p-6 pb-4">
                    <div>
                        <h3 className="text-[18px] font-bold text-gray-900">Add Partner</h3>
                        <p className="text-[13px] text-gray-500 mt-0.5">Create a new partnership record</p>
                    </div>
                    <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600">
                        <Icons.X />
                    </button>
                </div>

                {/* Form */}
                <div className="px-6 pb-2 space-y-4">
                    {/* Row 1: Company + Organisation */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Company *</label>
                            <input
                                type="text"
                                placeholder="e.g. Nike"
                                className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-[13px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Organisation *</label>
                            <input
                                type="text"
                                placeholder="e.g. Man City FC"
                                className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-[13px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all"
                            />
                        </div>
                    </div>

                    {/* Row 2: Partnership Type + Status */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Partnership Type</label>
                            <input
                                type="text"
                                placeholder="e.g. Kit Supplier"
                                className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-[13px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Status</label>
                            <select className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-[13px] text-gray-700 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all bg-white appearance-none cursor-pointer">
                                <option>Active</option>
                                <option>Pending</option>
                                <option>Expired</option>
                                <option>Negotiating</option>
                            </select>
                        </div>
                    </div>

                    {/* Row 3: Start Date + End Date */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Start Date</label>
                            <input
                                type="date"
                                className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-[13px] text-gray-700 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">End Date</label>
                            <input
                                type="date"
                                className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-[13px] text-gray-700 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all"
                            />
                        </div>
                    </div>

                    {/* Row 4: Estimated Value + Key Contact */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Estimated Value</label>
                            <input
                                type="text"
                                placeholder="e.g. $10M/yr"
                                className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-[13px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all"
                            />
                        </div>
                        <div>
                            <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Key Contact</label>
                            <input
                                type="text"
                                placeholder="e.g. John Smith"
                                className="w-full border border-gray-200 rounded-lg px-3.5 py-2.5 text-[13px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all"
                            />
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-3 px-6 py-5 border-t border-gray-100 mt-4">
                    <button onClick={onClose} className="px-4 py-2 rounded-lg text-[13px] font-medium text-gray-600 hover:bg-gray-100 transition-colors">
                        Cancel
                    </button>
                    <button className="px-5 py-2 rounded-lg text-[13px] font-semibold text-white bg-emerald-500 hover:bg-emerald-600 transition-colors shadow-sm">
                        Add Partner
                    </button>
                </div>
            </div>
        </div>
    )
}

export default function MyPartnersScreen() {
    const [showModal, setShowModal] = useState(false)

    return (
        <div className="animate-fade-in">
            {/* Header */}
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-gray-200">
                <div>
                    <h2 className="text-[18px] font-bold text-gray-900">My Partners</h2>
                    <p className="text-[13px] text-gray-500 mt-0.5">{myPartners.length} partnerships tracked</p>
                </div>
                <div className="flex items-center gap-2.5">
                    <button className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-gray-200 bg-white text-[13px] font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" y1="3" x2="12" y2="15" />
                        </svg>
                        Import CSV
                    </button>
                    <button
                        onClick={() => setShowModal(true)}
                        className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-500 text-white text-[13px] font-semibold hover:bg-emerald-600 transition-colors shadow-sm"
                    >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        Add Partner
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-gray-100">
                                <th className="text-left px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Company</th>
                                <th className="text-left px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Organisation</th>
                                <th className="text-left px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Type</th>
                                <th className="text-left px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Status</th>
                                <th className="text-left px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Value</th>
                                <th className="text-left px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Expiry</th>
                                <th className="text-left px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Key Contact</th>
                                <th className="text-left px-4 py-3 text-[11px] font-semibold text-gray-400 uppercase tracking-wider">Email</th>
                            </tr>
                        </thead>
                        <tbody>
                            {myPartners.map((p, i) => (
                                <tr
                                    key={p.id}
                                    className={`border-b border-gray-50 hover:bg-emerald-50/30 transition-colors cursor-pointer ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/30'}`}
                                >
                                    <td className="px-4 py-3 text-[13px] font-semibold text-gray-900">{p.company}</td>
                                    <td className="px-4 py-3 text-[13px] text-gray-700">{p.organisation}</td>
                                    <td className="px-4 py-3 text-[13px] text-gray-600">{p.type}</td>
                                    <td className="px-4 py-3">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wide bg-emerald-50 text-emerald-700 border border-emerald-200">
                                            {p.status}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3 text-[13px] text-gray-700 font-mono">{p.value}</td>
                                    <td className="px-4 py-3 text-[13px] text-gray-600 whitespace-nowrap">
                                        {p.expiry}
                                        <DaysLeftBadge days={p.daysLeft} />
                                    </td>
                                    <td className="px-4 py-3 text-[13px] font-medium text-gray-800">{p.keyContact}</td>
                                    <td className="px-4 py-3 text-[13px] text-gray-500">{p.email}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            <AddPartnerModal isOpen={showModal} onClose={() => setShowModal(false)} />
        </div>
    )
}
