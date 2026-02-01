import {
    Navbar,
    Hero,
    Features,
    Testimonials,
    CTA,
    Contact,
    Footer
} from "@/components/sections";
import {
    WhatsAppFloat,
    ExitIntentPopup,
    StickyCallBar,
    AccessibilityMenu,
    CustomCursor,
    SocialProofToast
} from "@/components/features";

function App() {
    return (
        <main className="bg-[#030303] text-white relative selection:bg-[#C6A87C] selection:text-black">
            <Navbar />
            <Hero />
            <Features />
            <Testimonials />
            <CTA />
            <Contact />
            <Footer />

            {/* Floating Widgets */}
            <WhatsAppFloat />
            <StickyCallBar />
            <ExitIntentPopup />
            <AccessibilityMenu />
            <CustomCursor />
            <SocialProofToast />
        </main>
    );
}

export default App;