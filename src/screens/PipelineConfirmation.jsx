import { Link, useParams, useNavigate } from 'react-router-dom'
import { Icons } from '../Icons'
import { organisations } from '../data'
import { OrgAvatar } from '../components/Shared'

export default function PipelineConfirmation({ }) {
    const { slug } = useParams()
    const navigate = useNavigate()
    const org = organisations.find(o => o.slug === slug)
    if (!org) return <div className="p-10 text-center text-gray-400">Organisation not found</div>
    return (
        <div className="animate-fade-in max-w-xl mx-auto mt-16">
            <div className="bg-white rounded-xl border border-gray-200 p-8 text-center shadow-sm">
                <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 text-2xl mx-auto mb-4">✓</div>
                <h2 className="text-[20px] font-bold text-gray-900 mb-1">Saved to Pipeline</h2>
                <p className="text-[14px] text-gray-500 mb-6">{org.name} has been added to your pipeline as a New Lead</p>
                <div className="bg-gray-50 rounded-lg border border-gray-100 p-4 mb-6 text-left">
                    <div className="flex items-center gap-3 mb-3">
                        <OrgAvatar org={org} size="sm" />
                        <div>
                            <p className="text-[14px] font-semibold text-gray-900">{org.name}</p>
                            <p className="text-[12px] text-gray-500">{org.sport} · {org.league}</p>
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                        {[{ l: 'Stage', v: 'New Lead' }, { l: 'Revenue', v: org.revenue }, { l: 'Status', v: org.status }].map(s => (
                            <div key={s.l} className="bg-white rounded-md border border-gray-200 p-2 text-center">
                                <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">{s.l}</p>
                                <p className="text-[13px] text-gray-900 font-semibold mt-0.5">{s.v}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="flex items-center gap-3 justify-center">
                    <button onClick={() => navigate('/pipeline')} className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-lg text-[14px] font-semibold transition-colors">View Pipeline</button>
                    <button onClick={() => navigate(`/organisations/${slug}`)} className="bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 px-5 py-2.5 rounded-lg text-[14px] font-medium transition-colors">Back to Profile</button>
                </div>
            </div>
        </div>
    )
}
