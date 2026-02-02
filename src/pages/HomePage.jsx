import HeroSection from '../sections/HeroSection';
import FeaturesSection from '../sections/FeaturesSection';
import TestimonialSection from '../sections/TestimonialSection';
import PricingSection from '../sections/PricingSection';
import ContactSection from '../sections/ContactSection';
import CTASection from '../sections/CTASection';

export default function HomePage() {
    return (
        <div className="pb-20">
            <HeroSection />
            <FeaturesSection />
            <TestimonialSection />
            <PricingSection />
            <ContactSection />
            {/* <CTASection /> */}
        </div>
    );
}
