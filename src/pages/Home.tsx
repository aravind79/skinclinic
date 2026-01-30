import { Hero } from '../components/sections/Hero';
import { Features } from '../components/sections/Features';
import { Treatments } from '../components/sections/Treatments';
import { SkinAnalysis } from '../components/sections/SkinAnalysis';
import { ProductShowcase } from '../components/sections/ProductShowcase';
import { Reviews } from '../components/sections/Reviews';
import { ContactSection } from '../components/sections/ContactSection';
import { WhatsAppButton } from '../components/ui/WhatsAppButton';

const Home = () => {
    return (
        <div className="pt-24 md:pt-32 bg-white relative">
            {/* Search/Cart modals or other overlays could go here if global */}

            {/* Main Content Order */}
            <Hero />
            <Features /> {/* "1st image [place under hero banner" */}
            <Treatments /> {/* "service is missing" -> assumed to be Treatments */}
            <SkinAnalysis /> {/* "2nd image place under service" */}
            <ProductShowcase />
            <Reviews />
            <ContactSection /> {/* "add contact form, map" */}

            {/* Floating Elements */}
            <WhatsAppButton /> {/* "whatsapp pop up button" */}
        </div>
    );
};

export default Home;
