import DashboardPage from './DashboardPage'
import FeaturesPage from './FeaturesPage'
import HowItWorksPage from './HowItWorksPage'
import SupportPage from './SupportPage'
import SettingsPage from './SettingsPage'

export default function MainAppView() {
    return (
        <div className="flex flex-col">
            <DashboardPage />
            <FeaturesPage />
            <HowItWorksPage />
            <SupportPage />
            <SettingsPage />
        </div>
    )
}
