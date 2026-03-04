import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Icons } from '../Icons'
import { tenders } from '../data'
import { OrgAvatar, TopBar } from '../components/Shared'

export default function TendersScreen() {
    const [selectedTender, setSelectedTender] = useState(null)
    const [applied, setApplied] = useState({})
    const handleApply = (tenderId) => setApplied(prev => ({ ...prev, [tenderId]: true }))

    return (
        <div className="animate-fade-in">
            <TopBar title="Tenders & RFPs" subtitle="Live sponsorship opportunities posted by rights holders" />
            <div className="grid grid-cols-[1fr_360px] gap-4">
                <div className="space-y-3">
                    {tenders.map(t => (
                        <div key={t.id} onClick={() => setSelectedTender(t)} className={`bg-white rounded-xl border cursor-pointer transition-all ${selectedTender?.id === t.id ? 'border-emerald-400 shadow-md' : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'}`}>
                            <div className="p-4">
                                <div className="flex items-start gap-3">
                                    <OrgAvatar org={t} size="sm" />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <h3 className="text-[15px] font-semibold text-gray-900 truncate">{t.title}</h3>
                                            <span className="text-[10px] font-semibold bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-md uppercase border border-emerald-200">{t.status}</span>
                                        </div>
                                        <p className="text-[13px] text-gray-500">{t.orgName} · {t.sport} · {t.league}</p>
                                        <div className="flex items-center gap-4 mt-2 text-[13px]">
                                            <span className="text-gray-500">Budget: <span className="text-gray-900 font-semibold">{t.budget}</span></span>
                                            <span className="text-gray-500">Duration: <span className="text-gray-700">{t.duration}</span></span>
                                            <span className="text-gray-500">Deadline: <span className="text-orange-600 font-semibold">{t.deadline}</span></span>
                                        </div>
                                        <div className="flex items-center gap-4 mt-1 text-[12px] text-gray-400">
                                            <span>{t.applicants} applicants</span>
                                            <span>{t.views} views</span>
                                            <span>Posted {t.postedDate}</span>
                                        </div>
                                    </div>
                                    {applied[t.id] ? (
                                        <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-lg border border-emerald-200">✓ Applied</span>
                                    ) : (
                                        <button onClick={e => { e.stopPropagation(); handleApply(t.id) }} className="bg-emerald-500 hover:bg-emerald-600 text-white px-3 py-1.5 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap">Apply Now</button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
                <div>
                    {selectedTender ? (
                        <div className="bg-white rounded-xl border border-gray-200 p-5 sticky top-5">
                            <div className="flex items-center gap-3 mb-4">
                                <OrgAvatar org={selectedTender} size="md" />
                                <div>
                                    <h3 className="text-[15px] font-bold text-gray-900">{selectedTender.title}</h3>
                                    <Link to={`/organisations/${selectedTender.orgSlug}`} className="text-[13px] text-emerald-600 hover:underline">{selectedTender.orgName} →</Link>
                                </div>
                            </div>
                            <p className="text-[14px] text-gray-600 leading-relaxed mb-4">{selectedTender.description}</p>
                            <div className="grid grid-cols-2 gap-2 mb-4">
                                {[{ l: 'Budget', v: selectedTender.budget }, { l: 'Duration', v: selectedTender.duration }, { l: 'Deadline', v: selectedTender.deadline }, { l: 'Category', v: selectedTender.category }].map(s => (
                                    <div key={s.l} className="bg-gray-50 rounded-lg border border-gray-100 p-3">
                                        <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">{s.l}</p>
                                        <p className="text-[14px] text-gray-900 font-semibold mt-0.5">{s.v}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="mb-4">
                                <p className="text-[11px] uppercase tracking-wider text-gray-400 font-semibold mb-2">Requirements</p>
                                {selectedTender.requirements.map((r, i) => (
                                    <div key={i} className="flex items-start gap-2 mb-1.5">
                                        <span className="text-emerald-500 text-[10px] mt-0.5">●</span>
                                        <p className="text-[13px] text-gray-600">{r}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="pt-4 border-t border-gray-100">
                                {applied[selectedTender.id] ? (
                                    <div className="text-center py-2">
                                        <p className="text-[14px] text-emerald-600 font-semibold">✓ Application Submitted</p>
                                        <p className="text-[12px] text-gray-400 mt-1">You'll be notified when the organisation responds</p>
                                    </div>
                                ) : (
                                    <button onClick={() => handleApply(selectedTender.id)} className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-2.5 rounded-lg text-[14px] font-semibold transition-colors">Apply to This Tender →</button>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
                            <p className="text-[14px] text-gray-400">Select a tender to view details</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
