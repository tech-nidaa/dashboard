import { useState, useEffect, useCallback } from 'react'
import { Play, Users, Link, Video, MessageCircle, ArrowRight, MousePointer2, Copy, CheckCircle2, Search, Send } from 'lucide-react'

export default function HowItWorksPage() {
    const [activeStep, setActiveStep] = useState(0)
    const [progress, setProgress] = useState(0)
    const [isPaused, setIsPaused] = useState(false)

    const steps = [
        {
            title: 'Create a Room',
            description: 'Start your personal watch party in seconds. Give it a name, set privacy, and you\'re ready to go.',
            icon: Play,
            color: 'from-fuchsia-600 via-purple-600 to-indigo-700',
            demoContent: (
                <div className="relative w-full h-full flex items-center justify-center bg-white rounded-xl overflow-hidden shadow-inner">
                    {/* Subtle warm glow for white theme */}
                    <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/5 to-transparent z-0" />

                    <div className="p-8 w-full max-w-xs bg-white/80 backdrop-blur-md rounded-2xl border border-fuchsia-100 relative z-10 shadow-[0_20px_40px_-15px_rgba(192,38,211,0.15)]">
                        <label className="text-[10px] font-black text-fuchsia-600 uppercase tracking-[0.2em] mb-3 block text-center">Initial Setup</label>
                        <div className="h-11 w-full bg-gray-50 rounded-xl mb-6 flex items-center px-4 text-gray-800 text-sm font-bold border border-gray-100 shadow-inner">
                            <span className="animate-typing overflow-hidden whitespace-nowrap border-r-2 border-fuchsia-500 pr-1">Super Bowl Night 🔥</span>
                        </div>
                        <div className="h-11 w-full bg-gradient-to-r from-fuchsia-600 to-indigo-600 rounded-xl flex items-center justify-center font-black text-sm shadow-lg transform active:scale-95 transition-all cursor-pointer overflow-hidden relative group text-white">
                            <span className="relative z-10">Launch My Room</span>
                            <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
                        </div>
                    </div>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-fuchsia-100 opacity-40 blur-[100px]" />
                    <MousePointer2 className="absolute bottom-10 right-10 w-10 h-10 text-fuchsia-600 drop-shadow-[0_2px_10px_rgba(192,38,211,0.3)] animate-cursor-move z-20" />
                </div>
            )
        },
        {
            title: 'Invite Friends',
            description: 'Sharing is caring. Copy your unique room link and blast it to your squad via Discord, WhatsApp, or Telegram.',
            icon: Link,
            color: 'from-blue-600 via-cyan-500 to-teal-500',
            demoContent: (
                <div className="relative w-full h-full flex items-center justify-center bg-white rounded-xl overflow-hidden shadow-inner">
                    <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/5 to-transparent z-0" />

                    <div className="flex flex-col items-center gap-10 w-full max-w-md px-8 relative z-10">
                        <div className="flex -space-x-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className={`w-14 h-14 rounded-full border-4 border-white bg-gradient-to-tr from-blue-500 via-cyan-500 to-teal-400 flex items-center justify-center text-xs font-black text-white ring-4 ring-black/5 shadow-xl hover:translate-y-[-5px] transition-transform animate-bounce`} style={{ animationDelay: `${i * 0.1}s` }}>
                                    {String.fromCharCode(64 + i)}
                                </div>
                            ))}
                            <div className="w-14 h-14 rounded-full border-4 border-white bg-gray-100 flex items-center justify-center text-gray-400 text-xl font-black border-dashed ring-4 ring-black/5">+</div>
                        </div>

                        <div className="w-full p-1.5 bg-gray-50 rounded-2xl border border-gray-100 flex items-center gap-3 shadow-xl">
                            <div className="flex-1 px-5 py-3 font-mono text-sm text-cyan-700 overflow-hidden text-ellipsis whitespace-nowrap tracking-tight">
                                chillcast.com/r/super-bowl...
                            </div>
                            <div className="px-5 py-3 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-xl text-xs font-black text-white flex items-center gap-2 shadow-lg animate-success-pulse border border-white/20">
                                <Copy className="w-4 h-4" />
                                Linked!
                            </div>
                        </div>
                    </div>
                </div>
            )
        },
        {
            title: 'Open a Video',
            description: 'Paste any YouTube, Twitch, or direct video link. Our player supports wide range of formats for your binge session.',
            icon: Video,
            color: 'from-rose-600 via-pink-600 to-orange-600',
            demoContent: (
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-white rounded-xl overflow-hidden shadow-inner p-8">
                    <div className="absolute inset-0 bg-gradient-to-b from-rose-500/5 to-transparent z-0" />

                    <div className="w-full bg-gray-50 p-4 rounded-2xl border border-gray-100 mb-8 flex items-center gap-4 shadow-xl">
                        <Search className="w-5 h-5 text-rose-500" />
                        <div className="flex-1 h-5 bg-white rounded-lg relative overflow-hidden flex items-center border border-gray-100">
                            <div className="absolute inset-0 bg-rose-500/5 animate-typing-mask" />
                            <span className="relative z-10 text-[11px] text-gray-700 font-bold px-3">https://youtube.com/watch...🎬</span>
                        </div>
                        <div className="px-4 py-2 bg-rose-600 rounded-xl flex items-center justify-center text-[11px] font-black text-white shadow-lg">LOAD</div>
                    </div>

                    <div className="w-full aspect-video bg-gray-900 rounded-2xl border border-white/10 flex items-center justify-center relative group overflow-hidden shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10" />
                        <div className="w-16 h-16 bg-rose-600 rounded-full flex items-center justify-center relative z-20 animate-pulse shadow-xl border-4 border-white/20">
                            <Play className="w-8 h-8 fill-white text-white ml-1.5" />
                        </div>
                        <div className="absolute bottom-5 left-5 right-5 z-20 flex flex-col gap-3">
                            <div className="h-2 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                                <div className="h-full w-full bg-gradient-to-r from-rose-600 via-pink-500 to-orange-400 animate-loading-bar" />
                            </div>
                            <div className="flex justify-between items-center text-[10px] font-black text-rose-100 tracking-wider">
                                <span>LIVE PREVIEW</span>
                                <div className="flex gap-3">
                                    <div className="w-8 h-1.5 bg-white/20 rounded-full" />
                                    <div className="w-4 h-1.5 bg-white/40 rounded-full" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )
        },
        {
            title: 'Sync & Watch',
            description: 'No more "3, 2, 1, Play!". Everything is perfectly synchronized. When you pause, everyone pauses. Seamlessly.',
            icon: Users,
            color: 'from-amber-600 via-orange-500 to-yellow-500',
            demoContent: (
                <div className="relative w-full h-full flex items-center justify-center bg-white rounded-xl overflow-hidden shadow-inner p-4 gap-6">
                    {[1, 2].map(i => (
                        <div key={i} className={`flex-1 h-36 bg-gray-50 rounded-2xl border border-gray-100 flex flex-col p-3 relative shadow-xl transition-all duration-500 ${activeStep === 3 ? 'scale-105 border-amber-200' : ''}`}>
                            <div className="flex items-center gap-3 mb-3">
                                <div className={`w-5 h-5 rounded-full shadow-lg bg-gradient-to-br ${i === 1 ? 'from-amber-500 to-orange-500' : 'from-yellow-400 to-amber-600'}`} />
                                <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">Watcher {String.fromCharCode(64 + i)}</span>
                            </div>
                            <div className="flex-1 bg-white rounded-xl flex items-center justify-center overflow-hidden border border-gray-100 shadow-inner">
                                <div className="w-8 h-8 rounded-full bg-amber-50 shadow-sm flex items-center justify-center">
                                    <Play className="w-4 h-4 text-amber-600 opacity-60" />
                                </div>
                            </div>
                            <div className="mt-3 h-1.5 w-full bg-gray-100 rounded-full overflow-hidden border border-gray-50">
                                <div className="h-full w-full bg-gradient-to-r from-amber-600 to-yellow-400 animate-sync-progress" />
                            </div>
                            {i === 1 && (
                                <div className="absolute top-2 right-2 flex items-center gap-1.5">
                                    <span className="text-[7px] font-bold text-amber-600 uppercase tracking-wider">Sync Master</span>
                                    <div className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />
                                </div>
                            )}
                        </div>
                    ))}
                    <div className="absolute inset-x-0 bottom-10 flex justify-center">
                        <div className="px-6 py-2 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full text-white font-black text-[11px] shadow-xl animate-bounce border border-white/20">
                            PERFECTLY SYNCED
                        </div>
                    </div>
                </div>
            )
        },
        {
            title: 'Chat & Enjoy',
            description: 'React, discuss, and laugh together with the integrated live chat. It\'s like having friends on your couch.',
            icon: MessageCircle,
            color: 'from-emerald-600 via-teal-500 to-blue-500',
            demoContent: (
                <div className="relative w-full h-full flex items-center justify-center bg-white rounded-xl overflow-hidden shadow-inner p-6">
                    <div className="w-full h-full bg-gray-50 rounded-2xl border border-gray-100 flex flex-col p-5 shadow-xl">
                        <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-5">
                            <h4 className="text-[11px] font-black uppercase text-emerald-600 tracking-widest flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                Squad Chat
                            </h4>
                            <div className="flex gap-1.5">
                                {[1, 2, 3].map(i => <div key={i} className={`w-1.5 h-1.5 rounded-full bg-gray-200 ${i === 1 ? 'bg-emerald-500/50' : ''}`} />)}
                            </div>
                        </div>
                        <div className="flex-1 flex flex-col gap-4 overflow-hidden">
                            <div className="flex items-start gap-3 animate-slide-left">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 p-0.5 shadow-lg">
                                    <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center text-[10px] font-black text-gray-800">JD</div>
                                </div>
                                <div className="p-3 bg-white rounded-2xl rounded-tl-none border border-gray-100 shadow-sm">
                                    <p className="text-[10px] text-gray-700 font-medium">YO! That scene was insane! 🤯🍿</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-3 flex-row-reverse animate-slide-right">
                                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-teal-500 to-blue-600 p-0.5 shadow-lg">
                                    <div className="w-full h-full rounded-[10px] bg-white flex items-center justify-center text-[10px] font-black text-gray-800">A</div>
                                </div>
                                <div className="p-3 bg-emerald-50 rounded-2xl rounded-tr-none border border-emerald-100 shadow-md">
                                    <p className="text-[10px] text-emerald-900 font-bold">IKR? The sync is god tier!! 🔥✨</p>
                                </div>
                            </div>
                        </div>
                        <div className="mt-5 flex gap-3">
                            <div className="flex-1 h-10 bg-white rounded-xl border border-gray-100 flex items-center px-4">
                                <span className="text-[10px] text-gray-400 font-bold italic animate-pulse">Typing a message...</span>
                            </div>
                            <div className="w-10 h-10 bg-gradient-to-tr from-emerald-600 to-teal-500 rounded-xl flex items-center justify-center shadow-lg transform hover:scale-105 transition-transform">
                                <Send className="w-5 h-5 text-white" />
                            </div>
                        </div>
                    </div>
                </div>
            )
        }
    ]

    const nextStep = useCallback(() => {
        setActiveStep((current) => (current + 1) % steps.length)
        setProgress(0)
    }, [steps.length])

    useEffect(() => {
        if (isPaused) return

        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    nextStep()
                    return 0
                }
                return prev + 1
            })
        }, 50) // 5s cycle (100 * 50ms)

        return () => clearInterval(timer)
    }, [isPaused, nextStep])

    const handleManualNav = (index) => {
        if (activeStep === index) {
            // Toggle pause if clicking the same step
            setIsPaused(!isPaused)
        } else {
            // Switch step and pause for viewing
            setActiveStep(index)
            setIsPaused(true)
            setProgress(0)
        }
    }

    const toggleAutoPlay = () => {
        setIsPaused(!isPaused)
        if (isPaused) setProgress(0) // Reset progress when resuming
    }

    return (
        <div id="how-it-works" className="min-h-screen bg-[#05050a] p-6 md:p-12 relative overflow-hidden">
            {/* Background Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-600/10 blur-[150px] rounded-full animate-pulse-slow" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-accent-600/10 blur-[150px] rounded-full animate-pulse-slow delay-1000" />
            <div className="absolute top-[30%] left-[40%] w-[20%] h-[20%] bg-purple-600/5 blur-[100px] rounded-full animate-float" />

            <div className="max-w-7xl mx-auto relative z-10">
                <header className="mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-8">
                    <div>
                        <div className="flex items-center gap-3 mb-5">
                            <span className={`px-4 py-1.5 bg-opacity-10 border border-opacity-20 rounded-full text-[10px] font-black uppercase tracking-[0.25em] transition-all duration-700 shadow-[0_0_20px_-5px_rgba(0,0,0,0.5)] ${isPaused
                                ? 'bg-amber-500 border-amber-500 text-amber-400'
                                : 'bg-primary-500 border-primary-500 text-primary-400 ring-2 ring-primary-500/20'
                                }`}>
                                {isPaused ? 'Manual Mode (Inspection)' : 'Cinematic Intro (Live)'}
                            </span>
                        </div>
                        <h1 className="text-6xl font-black mb-6 tracking-tight leading-none">
                            Experience <span className="gradient-primary bg-clip-text text-transparent italic drop-shadow-sm">Chill Cast</span>
                        </h1>
                        <p className="text-gray-400 text-xl max-w-2xl font-medium leading-relaxed">
                            {isPaused
                                ? "Paused. Check out the details or click Resume to see the continuous demo."
                                : "Sit back and watch the magic unfold. Click any step to take control and learn more."
                            }
                        </p>
                    </div>

                    <button
                        onClick={toggleAutoPlay}
                        className={`px-8 py-4 rounded-2xl font-black text-sm tracking-wide uppercase flex items-center gap-4 transition-all duration-500 border-2 ${isPaused
                            ? 'bg-primary-500 text-white border-primary-400 shadow-[0_10px_40px_-10px_rgba(var(--primary-rgb),0.5)] hover:bg-primary-400 scale-105'
                            : 'bg-dark-secondary/50 border-white/5 text-gray-400 hover:text-white hover:bg-dark-tertiary backdrop-blur-xl'
                            }`}
                    >
                        {isPaused ? (
                            <>
                                <Play className="w-5 h-5 fill-current" />
                                Resume Playback
                            </>
                        ) : (
                            <>
                                <div className="w-2.5 h-2.5 rounded-full bg-primary-500 animate-pulse shadow-[0_0_10px_#6366f1]" />
                                Playing Demo
                            </>
                        )}
                    </button>
                </header>

                <div className="grid lg:grid-cols-2 gap-16 items-start">
                    {/* Left Side: Steps List */}
                    <div className="space-y-6">
                        {steps.map((step, index) => {
                            const Icon = step.icon
                            const isActive = activeStep === index
                            return (
                                <button
                                    key={index}
                                    onClick={() => handleManualNav(index)}
                                    className={`w-full text-left p-8 rounded-3xl transition-all duration-700 group overflow-hidden relative border-2 ${isActive
                                        ? 'bg-white/5 border-primary-500/40 shadow-2xl scale-[1.02]'
                                        : 'bg-black/20 border-white/5 hover:border-white/10 opacity-30 hover:opacity-100 hover:bg-white/5'
                                        }`}
                                >
                                    {/* Progress Bar Background */}
                                    {isActive && (
                                        <div className="absolute bottom-0 left-0 h-1.5 bg-white/5 w-full overflow-hidden">
                                            <div
                                                className={`h-full bg-gradient-to-r ${step.color} transition-all duration-50 ${isPaused ? 'opacity-30 grayscale-[0.8]' : 'animate-pulse'}`}
                                                style={{ width: `${progress}%` }}
                                            />
                                        </div>
                                    )}

                                    <div className="flex items-center gap-8">
                                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-1000 shadow-2xl transform ${isActive ? 'scale-110 shadow-primary-500/20 rotate-3 bg-gradient-to-br ' + step.color : 'bg-dark-secondary/80'
                                            }`}>
                                            <Icon className={`w-8 h-8 ${isActive ? 'text-white drop-shadow-md' : 'text-gray-600'}`} />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className={`text-2xl font-black transition-all duration-500 tracking-tight ${isActive ? 'text-white' : 'text-gray-600'}`}>
                                                    {step.title}
                                                </h3>
                                                {isActive && (
                                                    isPaused
                                                        ? <div className="p-2 bg-amber-500/20 rounded-full"><Play className="w-5 h-5 text-amber-400 fill-current" /></div>
                                                        : <ArrowRight className="w-7 h-7 text-primary-500 animate-pulse" />
                                                )}
                                            </div>
                                            {/* Only show description if active and paused */}
                                            <div className={`overflow-hidden transition-all duration-1000 cubic-bezier(0.4, 0, 0.2, 1) ${isActive && isPaused ? 'max-h-32 opacity-100 mt-4' : 'max-h-0 opacity-0'}`}>
                                                <p className="text-gray-400 text-base leading-relaxed font-medium">
                                                    {step.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Inner Glow Hack */}
                                    {isActive && <div className={`absolute inset-0 bg-gradient-to-tr ${step.color} opacity-[0.03] pointer-events-none`} />}
                                </button>
                            )
                        })}
                    </div>

                    {/* Right Side: Visual Demo */}
                    <div className="sticky top-12">
                        <div className="relative aspect-square w-full group py-8">
                            {/* Background Core Glow */}
                            <div className={`absolute -inset-10 rounded-full blur-[120px] opacity-20 transition-all duration-1000 bg-gradient-to-br ${steps[activeStep].color}`} />

                            {/* Floating Effect Circles */}
                            <div className={`absolute top-0 right-0 w-32 h-32 blur-[80px] opacity-10 bg-gradient-to-r ${steps[activeStep].color} animate-float animate-pulse`} />

                            {/* The Demo Container */}
                            <div className={`relative w-full h-full bg-white/5 backdrop-blur-3xl rounded-[3rem] border-4 border-white/20 p-5 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] transition-all duration-1000 transform-gpu ${isPaused ? 'scale-[0.98] rotate-[-1deg]' : 'scale-100 rotate-0'}`}>
                                <div className="w-full h-full rounded-[2rem] overflow-hidden relative shadow-2xl ring-1 ring-black/5 bg-white">
                                    <div key={activeStep} className={`w-full h-full animate-fade-in transition-all duration-1000 ${isPaused ? 'opacity-40 blur-[4px] grayscale-[0.2]' : 'opacity-100 blur-0'}`}>
                                        {steps[activeStep].demoContent}
                                    </div>

                                    {/* Pause Overlay with high-impact UI - Adapted for white background */}
                                    {isPaused && (
                                        <div className="absolute inset-0 bg-white/40 backdrop-blur-[12px] flex flex-col items-center justify-center animate-fade-in p-12 text-center z-30">
                                            <div className="relative mb-10">
                                                <div className={`absolute -inset-10 bg-gradient-to-r ${steps[activeStep].color} rounded-full blur-[40px] opacity-30 animate-pulse`} />
                                                <button
                                                    onClick={toggleAutoPlay}
                                                    className="w-28 h-28 bg-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform relative z-10 border-4 border-gray-50 group/play"
                                                >
                                                    <Play className={`w-14 h-14 bg-gradient-to-r ${steps[activeStep].color} bg-clip-text text-transparent fill-current translate-x-1.5`} />
                                                    <Play className={`w-14 h-14 absolute text-gray-800 opacity-10 fill-current translate-x-1.5`} />
                                                </button>
                                            </div>
                                            <h3 className={`text-4xl font-black mb-4 tracking-tighter bg-gradient-to-r ${steps[activeStep].color} bg-clip-text text-transparent`}>{steps[activeStep].title}</h3>
                                            <p className="text-gray-600 text-lg max-w-sm font-semibold leading-relaxed">
                                                {steps[activeStep].description}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* Floating Feature Badge - Hidden during cinematic play */}
                                <div className={`absolute -bottom-10 -right-10 p-8 bg-white/90 backdrop-blur-2xl rounded-[2.5rem] border-2 border-gray-100 shadow-2xl max-w-sm transition-all duration-1000 transform-gpu z-40 ${isPaused ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-90 pointer-events-none'}`}>
                                    <span className={`text-[10px] font-black uppercase tracking-[0.4em] mb-4 block bg-gradient-to-r ${steps[activeStep].color} bg-clip-text text-transparent`}>
                                        Core Feature Unlocked
                                    </span>
                                    <p className="text-xl font-black text-gray-800 leading-tight mb-3 tracking-tight">
                                        {steps[activeStep].title}
                                    </p>
                                    <p className="text-sm text-gray-500 font-semibold leading-relaxed">
                                        Click Play to continue the journey or select another step to explore.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Call to action */}
                        <div className="mt-28 text-center lg:text-left relative z-20">
                            <button className="px-12 py-5 gradient-primary rounded-2xl font-black text-xl hover:shadow-[0_0_50px_-10px_#6366f1] transition-all transform hover:scale-105 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.5)] flex items-center gap-4 mx-auto lg:mx-0 group text-white">
                                Get Started for Free
                                <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                            </button>
                            <div className="mt-10 flex flex-col items-center lg:items-start gap-3">
                                <p className="text-[10px] text-gray-600 uppercase tracking-[0.4em] font-black">Powered by Next-Gen Video Sync</p>
                                <div className="flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/5 backdrop-blur-md">
                                    <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_#22c55e]" />
                                    <span className="text-[11px] text-green-500/80 font-black uppercase tracking-widest">Global Clusters Live</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes typing {
          from { width: 0 }
          to { width: 100% }
        }
        @keyframes cursor-move {
          0% { transform: translate(0, 0); }
          30% { transform: translate(-80px, -40px); }
          60% { transform: translate(-120px, 20px); }
          100% { transform: translate(0, 0); }
        }
        @keyframes slide-left {
          from { transform: translateX(-30px); opacity: 0; filter: blur(10px); }
          to { transform: translateX(0); opacity: 1; filter: blur(0); }
        }
        @keyframes slide-right {
          from { transform: translateX(30px); opacity: 0; filter: blur(10px); }
          to { transform: translateX(0); opacity: 1; filter: blur(0); }
        }
        @keyframes success-pulse {
          0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0.4); }
          50% { transform: scale(1.05); box-shadow: 0 0 20px 5px rgba(59, 130, 246, 0.4); }
          100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(59, 130, 246, 0); }
        }
        @keyframes loading-bar {
          0% { transform: translateX(-100%) }
          80% { transform: translateX(0) }
          100% { transform: translateX(0) }
        }
        @keyframes sync-progress {
          0% { transform: translateX(-100%) }
          90% { transform: translateX(0) }
          100% { transform: translateX(0) }
        }
        @keyframes slide-up {
          from { transform: translateY(30px); opacity: 0; filter: blur(10px); }
          to { transform: translateY(0); opacity: 1; filter: blur(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; transform: scale(1.05); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes float {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(20px, -20px); }
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.1; transform: scale(1); }
          50% { opacity: 0.15; transform: scale(1.1); }
        }
        .animate-typing {
          animation: typing 2.5s steps(25, end) infinite;
        }
        .animate-cursor-move {
          animation: cursor-move 5s ease-in-out infinite;
        }
        .animate-slide-left {
          animation: slide-left 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-slide-right {
          animation: slide-right 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-success-pulse {
          animation: success-pulse 2s infinite;
        }
        .animate-loading-bar {
          animation: loading-bar 5s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .animate-sync-progress {
          animation: sync-progress 10s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .animate-slide-up {
          animation: slide-up 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .animate-fade-in {
          animation: fade-in 1.2s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .animate-float {
          animation: float 10s ease-in-out infinite;
        }
        .animate-pulse-slow {
          animation: pulse-slow 15s ease-in-out infinite;
        }
        .glass-effect-heavy {
          background: rgba(8, 8, 12, 0.85);
          backdrop-filter: blur(40px);
        }
      `}</style>
        </div>
    )
}
