import CtaSection from "./cta-section";
import HeroSection from "./hero-section";
import HowItWorks from "./how-it-works";
import OurCatalogue from "./our-catalogue";
import ProblemSolution from "./problem-solution";
import TailoredPartnership from "./tailored-partnership";
import WhyChooseUs from "./why-choose-us";

const HomePage = () => {
	return (
		<main className="overflow-hidden">
			<HeroSection />
			<ProblemSolution />
			<OurCatalogue />
			<TailoredPartnership />
			<HowItWorks />
			<WhyChooseUs />
			<CtaSection />
		</main>
	);
};

export default HomePage;
