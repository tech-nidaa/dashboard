import { Zap, Share2, MessageSquare, Shield } from 'lucide-react'

export default function FeaturesPage() {
    const features = [
        {
            title: 'Real-time Synchronization',
            description: 'Watch videos in perfect sync with your friends, no matter where they are.',
            icon: Zap
        },
        {
            title: 'Group Chat & Reactions',
            description: 'Interact with your friends using live chat and expressive reactions while watching.',
            icon: MessageSquare
        },
        {
            title: 'Screen Sharing',
            description: 'Share your screen directly into the watch room for a collective experience.',
            icon: Share2
        },
        {
            title: 'Private Rooms',
            description: 'Create password-protected rooms for your inner circle.',
            icon: Shield
        }
    ]

    return (
        <div id="features" className="min-h-screen bg-dark p-6">
            <div className="max-w-6xl mx-auto">
                <h1 className="text-4xl font-bold mb-8">Platform Features</h1>
                <div className="grid md:grid-cols-2 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon
                        return (
                            <div key={index} className="p-8 rounded-xl glass-effect border border-primary-500 border-opacity-20 hover:border-opacity-40 transition-all">
                                <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mb-6">
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
