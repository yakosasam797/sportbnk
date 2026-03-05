import { useState } from 'react'
import { Link } from 'react-router-dom'

const ACCOUNT_TYPES = [
    {
        id: 'brand',
        title: 'Brand / Agency',
        desc: 'I represent a brand or marketing agency looking for sports sponsorship opportunities.',
        icon: '🏢',
        features: ['Search organisations', 'Discover opportunities', 'Manage pipeline'],
    },
    {
        id: 'rights',
        title: 'Sports Organisation',
        desc: 'I represent a club, league, or federation looking to attract sponsors and partners.',
        icon: '🏟️',
        features: ['List opportunities', 'Attract sponsors', 'Manage partnerships'],
    },
]

const SPORTS = ['Football', 'Basketball', 'Cricket', 'Baseball', 'Tennis', 'Golf', 'Rugby', 'Motorsport', 'Athletics', 'Hockey', 'Boxing', 'Swimming']
const REGIONS = ['North America', 'Europe', 'Asia Pacific', 'Middle East', 'South America', 'Africa', 'UK & Ireland']
const DEAL_TYPES = ['Kit Supplier', 'Jersey Sponsor', 'Naming Rights', 'Digital Partner', 'Title Sponsor', 'Official Partner', 'Beverage Partner', 'Tech Partner']

export default function RegisterScreen() {
    const [step, setStep] = useState(1)
    const [accountType, setAccountType] = useState('')
    const [formData, setFormData] = useState({
        fullName: '', email: '', password: '', confirmPassword: '',
        companyName: '', role: '', industry: '',
        sports: [], regions: [], dealTypes: [],
    })
    const [showPassword, setShowPassword] = useState(false)

    const totalSteps = 4

    const toggleArrayItem = (key, item) => {
        setFormData(prev => ({
            ...prev,
            [key]: prev[key].includes(item)
                ? prev[key].filter(i => i !== item)
                : [...prev[key], item]
        }))
    }

    return (
        <div className="min-h-screen flex">
            {/* Left Panel — Branding */}
            <div className="hidden lg:flex w-[480px] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex-col justify-between p-10 relative overflow-hidden">
                <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-16">
                        <img src="/assets/logo.png" alt="SportBnK" className="w-10 h-10" />
                        <div>
                            <h1 className="text-[18px] font-bold text-white tracking-wide">SportBnK</h1>
                            <p className="text-[10px] tracking-[0.15em] text-gray-400 uppercase">Sports Intelligence</p>
                        </div>
                    </div>

                    <h2 className="text-[28px] font-bold text-white leading-tight mb-4">
                        Join the leading<br />
                        <span className="text-emerald-400">sports sponsorship</span><br />
                        intelligence platform.
                    </h2>
                    <p className="text-[15px] text-gray-400 leading-relaxed max-w-sm">
                        Whether you're a brand looking for the perfect sports partner or an organisation seeking sponsors — SportBnK connects you.
                    </p>
                </div>

                <div className="relative z-10 space-y-3">
                    {[
                        { icon: '✓', text: '2,300+ sports organisations across 40+ countries' },
                        { icon: '✓', text: 'Direct access to 8,400+ decision-makers' },
                        { icon: '✓', text: 'Real-time sponsorship intelligence & signals' },
                        { icon: '✓', text: 'Pipeline management & deal tracking' },
                    ].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 text-[13px] text-gray-300">
                            <span className="w-6 h-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 text-[11px] font-bold flex-shrink-0">
                                {item.icon}
                            </span>
                            {item.text}
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Panel — Registration Form */}
            <div className="flex-1 flex items-center justify-center bg-gray-50 px-6 py-10">
                <div className="w-full max-w-[480px]">
                    {/* Mobile logo */}
                    <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
                        <img src="/assets/logo.png" alt="SportBnK" className="w-9 h-9" />
                        <h1 className="text-[17px] font-bold text-gray-900">SportBnK</h1>
                    </div>

                    {/* Progress */}
                    <div className="mb-8">
                        <div className="flex items-center justify-between mb-2">
                            <p className="text-[12px] font-semibold text-gray-400 uppercase tracking-wide">Step {step} of {totalSteps}</p>
                            <p className="text-[12px] text-gray-400">{Math.round((step / totalSteps) * 100)}% complete</p>
                        </div>
                        <div className="w-full h-1.5 bg-gray-200 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-emerald-500 rounded-full transition-all duration-500 ease-out"
                                style={{ width: `${(step / totalSteps) * 100}%` }}
                            />
                        </div>
                    </div>

                    {/* Step 1: Account Type */}
                    {step === 1 && (
                        <div className="animate-fade-in">
                            <h2 className="text-[22px] font-bold text-gray-900 mb-1">Choose your account type</h2>
                            <p className="text-[14px] text-gray-500 mb-6">This helps us personalise your SportBnK experience.</p>

                            <div className="space-y-3">
                                {ACCOUNT_TYPES.map(type => (
                                    <button
                                        key={type.id}
                                        onClick={() => setAccountType(type.id)}
                                        className={`w-full text-left p-5 rounded-xl border-2 transition-all ${accountType === type.id ? 'border-emerald-500 bg-emerald-50/50 shadow-md' : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'}`}
                                    >
                                        <div className="flex items-start gap-4">
                                            <span className="text-[28px]">{type.icon}</span>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="text-[15px] font-bold text-gray-900">{type.title}</h3>
                                                    {accountType === type.id && (
                                                        <span className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                                                            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-[13px] text-gray-500 mb-2">{type.desc}</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {type.features.map(f => (
                                                        <span key={f} className="text-[11px] font-medium text-gray-500 bg-gray-50 border border-gray-100 px-2 py-0.5 rounded-md">
                                                            {f}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Step 2: Personal Details */}
                    {step === 2 && (
                        <div className="animate-fade-in">
                            <h2 className="text-[22px] font-bold text-gray-900 mb-1">Create your account</h2>
                            <p className="text-[14px] text-gray-500 mb-6">Enter your personal details to get started.</p>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Full Name *</label>
                                    <input
                                        type="text"
                                        value={formData.fullName}
                                        onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                                        placeholder="e.g. Yakshith S"
                                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Work Email *</label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="you@company.com"
                                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Password *</label>
                                    <div className="relative">
                                        <input
                                            type={showPassword ? 'text' : 'password'}
                                            value={formData.password}
                                            onChange={e => setFormData({ ...formData, password: e.target.value })}
                                            placeholder="Min 8 characters"
                                            className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all bg-white pr-12"
                                        />
                                        <button onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Confirm Password *</label>
                                    <input
                                        type="password"
                                        value={formData.confirmPassword}
                                        onChange={e => setFormData({ ...formData, confirmPassword: e.target.value })}
                                        placeholder="Re-enter your password"
                                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all bg-white"
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 3: Company / Organisation Details */}
                    {step === 3 && (
                        <div className="animate-fade-in">
                            <h2 className="text-[22px] font-bold text-gray-900 mb-1">
                                {accountType === 'brand' ? 'Tell us about your brand' : 'Tell us about your organisation'}
                            </h2>
                            <p className="text-[14px] text-gray-500 mb-6">
                                This helps us match you with the right {accountType === 'brand' ? 'sponsorship opportunities' : 'potential sponsors'}.
                            </p>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">
                                        {accountType === 'brand' ? 'Company Name *' : 'Organisation Name *'}
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.companyName}
                                        onChange={e => setFormData({ ...formData, companyName: e.target.value })}
                                        placeholder={accountType === 'brand' ? 'e.g. Nike, Red Bull' : 'e.g. Manchester United FC'}
                                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Your Role *</label>
                                    <input
                                        type="text"
                                        value={formData.role}
                                        onChange={e => setFormData({ ...formData, role: e.target.value })}
                                        placeholder={accountType === 'brand' ? 'e.g. Brand Partnerships Manager' : 'e.g. Commercial Director'}
                                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all bg-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">
                                        {accountType === 'brand' ? 'Industry *' : 'Sport *'}
                                    </label>
                                    <select
                                        value={formData.industry}
                                        onChange={e => setFormData({ ...formData, industry: e.target.value })}
                                        className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-700 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all bg-white appearance-none cursor-pointer"
                                    >
                                        <option value="">Select...</option>
                                        {accountType === 'brand'
                                            ? ['Sportswear & Apparel', 'Technology', 'FMCG / Beverages', 'Financial Services', 'Aviation & Travel', 'Automotive', 'Telecommunications', 'Other'].map(i => <option key={i}>{i}</option>)
                                            : ['Football', 'Cricket', 'Basketball', 'Baseball', 'Tennis', 'Rugby', 'Motorsport', 'Other'].map(i => <option key={i}>{i}</option>)
                                        }
                                    </select>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Step 4: Preferences */}
                    {step === 4 && (
                        <div className="animate-fade-in">
                            <h2 className="text-[22px] font-bold text-gray-900 mb-1">Set your preferences</h2>
                            <p className="text-[14px] text-gray-500 mb-6">Select your areas of interest to personalise your feed and signals.</p>

                            <div className="space-y-5">
                                <div>
                                    <label className="block text-[12px] font-semibold text-gray-700 mb-2.5">Sports of Interest</label>
                                    <div className="flex flex-wrap gap-2">
                                        {SPORTS.map(sport => (
                                            <button
                                                key={sport}
                                                onClick={() => toggleArrayItem('sports', sport)}
                                                className={`px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-all ${formData.sports.includes(sport) ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-white text-gray-600 border-gray-200 hover:border-emerald-300'}`}
                                            >
                                                {sport}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[12px] font-semibold text-gray-700 mb-2.5">Regions</label>
                                    <div className="flex flex-wrap gap-2">
                                        {REGIONS.map(region => (
                                            <button
                                                key={region}
                                                onClick={() => toggleArrayItem('regions', region)}
                                                className={`px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-all ${formData.regions.includes(region) ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-white text-gray-600 border-gray-200 hover:border-emerald-300'}`}
                                            >
                                                {region}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-[12px] font-semibold text-gray-700 mb-2.5">Deal Types</label>
                                    <div className="flex flex-wrap gap-2">
                                        {DEAL_TYPES.map(dt => (
                                            <button
                                                key={dt}
                                                onClick={() => toggleArrayItem('dealTypes', dt)}
                                                className={`px-3 py-1.5 rounded-lg text-[12px] font-medium border transition-all ${formData.dealTypes.includes(dt) ? 'bg-emerald-500 text-white border-emerald-500' : 'bg-white text-gray-600 border-gray-200 hover:border-emerald-300'}`}
                                            >
                                                {dt}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex items-center justify-between mt-8">
                        {step > 1 ? (
                            <button
                                onClick={() => setStep(step - 1)}
                                className="px-4 py-2.5 rounded-lg text-[13px] font-medium text-gray-600 hover:bg-gray-100 transition-colors border border-gray-200"
                            >
                                ← Back
                            </button>
                        ) : (
                            <div />
                        )}

                        {step < totalSteps ? (
                            <button
                                onClick={() => setStep(step + 1)}
                                disabled={step === 1 && !accountType}
                                className="px-6 py-2.5 rounded-lg text-[14px] font-semibold text-white bg-emerald-500 hover:bg-emerald-600 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Continue →
                            </button>
                        ) : (
                            <Link
                                to="/dashboard"
                                className="px-6 py-2.5 rounded-lg text-[14px] font-semibold text-white bg-emerald-500 hover:bg-emerald-600 transition-colors shadow-sm"
                            >
                                🚀 Launch SportBnK
                            </Link>
                        )}
                    </div>

                    <p className="text-center text-[13px] text-gray-500 mt-6">
                        Already have an account?{' '}
                        <Link to="/login" className="text-emerald-600 font-semibold hover:underline">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
