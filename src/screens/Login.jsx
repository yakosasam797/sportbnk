import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function LoginScreen() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    return (
        <div className="min-h-screen flex">
            {/* Left Panel — Branding */}
            <div className="hidden lg:flex w-[480px] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex-col justify-between p-10 relative overflow-hidden">
                {/* Background pattern */}
                <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />

                <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-16">
                        <img src="/assets/logo.png" alt="SportBnK" className="w-10 h-10" />
                        <div>
                            <h1 className="text-[18px] font-bold text-white tracking-wide">SportBnK</h1>
                            <p className="text-[10px] tracking-[0.15em] text-gray-400 uppercase">Sports Intelligence</p>
                        </div>
                    </div>

                    <h2 className="text-[32px] font-bold text-white leading-tight mb-4">
                        The smartest way to find<br />
                        <span className="text-emerald-400">sports sponsorship</span><br />
                        opportunities.
                    </h2>
                    <p className="text-[15px] text-gray-400 leading-relaxed max-w-sm">
                        Access 2,300+ sports organisations, discover key decision-makers, and close sponsorship deals faster than ever.
                    </p>
                </div>

                <div className="relative z-10">
                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-8">
                        {[
                            { v: '2,300+', l: 'Organisations' },
                            { v: '8,400+', l: 'Contacts' },
                            { v: '$12B+', l: 'Deals Tracked' },
                        ].map(s => (
                            <div key={s.l}>
                                <p className="text-[22px] font-bold text-white font-mono">{s.v}</p>
                                <p className="text-[11px] text-gray-500 uppercase tracking-wide">{s.l}</p>
                            </div>
                        ))}
                    </div>

                    <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
                        <div className="w-9 h-9 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                            </svg>
                        </div>
                        <div>
                            <p className="text-[12px] text-gray-300 font-medium">Trusted by 500+ brands worldwide</p>
                            <p className="text-[11px] text-gray-500">Including Nike, Adidas, Emirates, Red Bull</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Panel — Login Form */}
            <div className="flex-1 flex items-center justify-center bg-gray-50 px-6">
                <div className="w-full max-w-[400px]">
                    {/* Mobile logo */}
                    <div className="lg:hidden flex items-center gap-3 mb-10 justify-center">
                        <img src="/assets/logo.png" alt="SportBnK" className="w-9 h-9" />
                        <h1 className="text-[17px] font-bold text-gray-900">SportBnK</h1>
                    </div>

                    <h2 className="text-[24px] font-bold text-gray-900 mb-1">Welcome back</h2>
                    <p className="text-[14px] text-gray-500 mb-8">Sign in to your SportBnK account</p>

                    <div className="space-y-4">
                        <div>
                            <label className="block text-[12px] font-semibold text-gray-700 mb-1.5">Email address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                placeholder="you@company.com"
                                className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all bg-white"
                            />
                        </div>
                        <div>
                            <div className="flex items-center justify-between mb-1.5">
                                <label className="block text-[12px] font-semibold text-gray-700">Password</label>
                                <button className="text-[12px] text-emerald-600 font-medium hover:underline">Forgot password?</button>
                            </div>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    className="w-full border border-gray-200 rounded-lg px-4 py-3 text-[14px] text-gray-700 placeholder:text-gray-400 focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-50 transition-all bg-white pr-12"
                                />
                                <button
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                >
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                                        {showPassword ? (
                                            <><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94" /><path d="M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19" /><line x1="1" y1="1" x2="23" y2="23" /></>
                                        ) : (
                                            <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" /></>
                                        )}
                                    </svg>
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <input type="checkbox" id="remember" className="w-4 h-4 rounded border-gray-300 text-emerald-500 focus:ring-emerald-400" />
                            <label htmlFor="remember" className="text-[13px] text-gray-600">Remember me for 30 days</label>
                        </div>

                        <Link
                            to="/dashboard"
                            className="w-full block text-center bg-emerald-500 hover:bg-emerald-600 text-white py-3 rounded-lg text-[14px] font-semibold transition-colors shadow-sm"
                        >
                            Sign In
                        </Link>

                        <div className="relative my-6">
                            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-200" /></div>
                            <div className="relative flex justify-center"><span className="bg-gray-50 px-3 text-[12px] text-gray-400">or continue with</span></div>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <button className="flex items-center justify-center gap-2 border border-gray-200 rounded-lg py-2.5 text-[13px] font-medium text-gray-700 hover:bg-gray-50 transition-colors bg-white">
                                <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 001 12c0 1.77.42 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                                Google
                            </button>
                            <button className="flex items-center justify-center gap-2 border border-gray-200 rounded-lg py-2.5 text-[13px] font-medium text-gray-700 hover:bg-gray-50 transition-colors bg-white">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                                LinkedIn
                            </button>
                        </div>
                    </div>

                    <p className="text-center text-[13px] text-gray-500 mt-8">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-emerald-600 font-semibold hover:underline">Create account</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
