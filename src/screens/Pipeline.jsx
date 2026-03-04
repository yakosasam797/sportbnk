import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icons } from '../Icons'
import { userPipeline } from '../data'
import { OrgAvatar, TopBar } from '../components/Shared'

const stageOrder = ['New Lead', 'Contacted', 'In Discussion', 'Proposal Sent', 'Negotiating', 'Closed Won']
const stageColors = {
    'New Lead': 'bg-blue-50 text-blue-700 border-blue-200',
    'Contacted': 'bg-indigo-50 text-indigo-700 border-indigo-200',
    'In Discussion': 'bg-violet-50 text-violet-700 border-violet-200',
    'Proposal Sent': 'bg-purple-50 text-purple-700 border-purple-200',
    'Negotiating': 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
    'Closed Won': 'bg-emerald-50 text-emerald-700 border-emerald-200',
}

export default function PipelineScreen() {
    const [deals, setDeals] = useState(userPipeline)
    const [selectedDeal, setSelectedDeal] = useState(null)
    const updateStage = (dealId, newStage) => {
        setDeals(prev => prev.map(d => d.id === dealId ? { ...d, stage: newStage } : d))
        if (selectedDeal?.id === dealId) setSelectedDeal(prev => ({ ...prev, stage: newStage }))
    }

    return (
        <div className="animate-fade-in">
            <TopBar title="Pipeline" subtitle={`${deals.length} active deals · Total value tracked`} />
            <div className="flex items-center gap-2 mb-4">
                {stageOrder.map(stage => {
                    const count = deals.filter(d => d.stage === stage).length
                    return (
                        <div key={stage} className={`flex-1 rounded-xl border p-3 text-center ${stageColors[stage]}`}>
                            <p className="text-[18px] font-bold font-mono">{count}</p>
                            <p className="text-[10px] font-semibold uppercase tracking-wide">{stage}</p>
                        </div>
                    )
                })}
            </div>
            <div className="grid grid-cols-[1fr_320px] gap-4">
                <div className="space-y-1">
                    <div className="grid grid-cols-[2fr_1fr_1fr_1fr_1fr_80px] gap-3 px-4 py-2.5 text-[11px] uppercase tracking-wider text-gray-400 font-semibold border-b border-gray-200">
                        <span>Organisation</span><span>Category</span><span>Value</span><span>Stage</span><span>Last Activity</span><span>Source</span>
                    </div>
                    {deals.map(deal => (
                        <div key={deal.id} onClick={() => setSelectedDeal(deal)} className={`grid grid-cols-[2fr_1fr_1fr_1fr_1fr_80px] gap-3 items-center px-4 py-3 rounded-lg cursor-pointer transition-all ${selectedDeal?.id === deal.id ? 'bg-white shadow-md border border-emerald-400' : 'bg-white hover:bg-gray-50 border border-transparent'}`}>
                            <div className="flex items-center gap-3 min-w-0">
                                <OrgAvatar org={deal} size="xs" />
                                <div className="min-w-0">
                                    <p className="text-[14px] font-semibold text-gray-900 truncate">{deal.orgName}</p>
                                    <p className="text-[12px] text-gray-400">{deal.contact}</p>
                                </div>
                            </div>
                            <p className="text-[13px] text-gray-600">{deal.category}</p>
                            <p className="text-[14px] font-mono font-semibold text-gray-900">{deal.value}</p>
                            <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md border inline-block w-fit ${stageColors[deal.stage]}`}>{deal.stage}</span>
                            <p className="text-[12px] text-gray-400">{deal.lastActivity}</p>
                            <p className="text-[11px] text-gray-400">{deal.source}</p>
                        </div>
                    ))}
                </div>
                <div>
                    {selectedDeal ? (
                        <div className="space-y-3 sticky top-5">
                            <div className="bg-white rounded-xl border border-gray-200 p-4">
                                <div className="flex items-center gap-3 mb-4">
                                    <OrgAvatar org={selectedDeal} size="sm" />
                                    <div>
                                        <h3 className="text-[15px] font-bold text-gray-900">{selectedDeal.orgName}</h3>
                                        <Link to={`/organisations/${selectedDeal.orgSlug}`} className="text-[12px] text-emerald-600 hover:underline">View profile →</Link>
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-2 mb-4">
                                    {[{ l: 'Category', v: selectedDeal.category }, { l: 'Value', v: selectedDeal.value }, { l: 'Contact', v: selectedDeal.contact }, { l: 'Days in Stage', v: selectedDeal.daysInStage }].map(s => (
                                        <div key={s.l} className="bg-gray-50 rounded-lg border border-gray-100 p-2.5">
                                            <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">{s.l}</p>
                                            <p className="text-[13px] text-gray-900 font-semibold mt-0.5">{s.v}</p>
                                        </div>
                                    ))}
                                </div>
                                <div className="mb-4">
                                    <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-1">Next Step</p>
                                    <p className="text-[13px] text-gray-700">{selectedDeal.nextStep}</p>
                                </div>
                                <div>
                                    <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-2">Update Stage</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {stageOrder.map(stage => (
                                            <button key={stage} onClick={() => updateStage(selectedDeal.id, stage)} className={`px-2.5 py-1 rounded-md text-[11px] font-semibold border transition-colors ${selectedDeal.stage === stage ? stageColors[stage] : 'bg-white text-gray-500 border-gray-200 hover:border-gray-300'}`}>{stage}</button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="bg-white rounded-xl border border-gray-200 p-4">
                                <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-2">Deal Notes</p>
                                <textarea className="w-full bg-gray-50 border border-gray-200 rounded-lg p-3 text-[13px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 resize-none h-20" placeholder="Add notes about this deal..." />
                                <div className="flex justify-end mt-2">
                                    <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors">Save Note</button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
                            <p className="text-[14px] text-gray-400">Select a deal to view details</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
