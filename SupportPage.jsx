import { Mail, MessageCircle, FileText } from 'lucide-react'

export default function SupportPage() {
    const contactOptions = [
        {
            title: 'Email Support',
            description: 'Get in touch via email for technical assistance and inquiries.',
            icon: Mail,
            action: 'support@chillcast.com'
        }
    ]

    return (
        <div id="support" className="min-h-screen bg-dark p-6">
            <div className="max-w-4xl mx-auto text-center">
                <h1 className="text-4xl font-bold mb-4">How can we help?</h1>
                <p className="text-gray-400 text-xl mb-12">Our team is here to support you 24/7</p>

                <div className="flex justify-center">
                    {contactOptions.map((option, index) => {
                        const Icon = option.icon
                        return (
                            <div key={index} className="p-12 max-w-md w-full transition-all cursor-pointer">
                                <Icon className="w-16 h-16 text-accent-500 mx-auto mb-8" />
                                <h3 className="text-3xl font-bold mb-4">{option.title}</h3>
                                <p className="text-gray-400 text-lg mb-8">{option.description}</p>
                                <a
                                    href={`mailto:${option.action}`}
                                    className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-full transition-all hover:scale-105 active:scale-95 shadow-lg shadow-primary-500/20"
                                >
                                    <Mail className="w-5 h-5" />
                                    {option.action}
                                </a>
                            </div>
                        )
                    })}
                </div>

                <div className="mt-20">
                    <h2 className="text-3xl font-bold mb-8 italic">Frequently Asked Questions</h2>
                    <div className="text-left space-y-6 max-w-2xl mx-auto">
                        <details className="group p-2 cursor-pointer border-b border-primary-500 border-opacity-10">
                            <summary className="font-semibold transition group-open:text-accent-400 text-lg">Is Chill Cast free to use?</summary>
                            <p className="mt-3 text-gray-400 text-sm pl-4">Yes, Chill Cast is completely free for everyone to enjoy watch parties together.</p>
                        </details>
                        <details className="group p-2 cursor-pointer border-b border-primary-500 border-opacity-10">
                            <summary className="font-semibold transition group-open:text-accent-400 text-lg">Which video platforms are supported?</summary>
                            <p className="mt-3 text-gray-400 text-sm pl-4">Currently we support YouTube, Twitch, and direct video links. More integrations are coming soon!</p>
                        </details>
                    </div>
                </div>
            </div>
        </div>
    )
}
