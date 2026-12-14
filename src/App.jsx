import Hero from "./components/Hero.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import RaceBriefings from "./components/RaceBriefings.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import SiteHeader from "./components/SiteHeader.jsx";

export default function App() {
    return (
        <div id="top" className="flex min-h-screen flex-col font-body text-ink dark:text-night-ink">
            <SiteHeader />
            <main className="grow">
                <Hero />
                <HowItWorks />
                <RaceBriefings />
            </main>
            <SiteFooter />
        </div>
    );
}
