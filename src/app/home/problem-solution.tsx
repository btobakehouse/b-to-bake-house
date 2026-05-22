import { Button } from "@/components/ui/button";
import { PROBLEMS, SOLUTIONS } from "@/constant";

const ProblemSolution = () => {
	return (
		<section id="solution" className="md:py-22">
			<div className="bg-accent/40 py-22 px-4 sm:px-6 lg:px-8">
				<div className="max-w-7xl mx-auto">
					<div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-0">
						{/* Problem Section */}
						<div className="md:pr-8 md:border-r md:border-secondary/30">
							<p className="text-primary text-xs md:text-sm tracking-[.25em] font-inter font-regular mb-4">
								THE PROBLEM
							</p>
							<h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-secondary mb-6 leading-tight font-serif-brand">
								Running a bakery inside your business is hard
							</h2>
							<ul className="space-y-4">
								{PROBLEMS.map((problem) => (
									<li key={problem} className="flex items-center gap-3">
										<span className="text-secondary mt-1">•</span>
										<span className="text-secondary text-sm md:text-base font-inter font-light">
											{problem}
										</span>
									</li>
								))}
							</ul>
						</div>

						{/* Solution Section */}
						<div className="md:pl-8">
							<p className="text-primary text-xs md:text-sm tracking-[.25em] font-inter font-regular mb-4">
								OUR SOLUTION
							</p>
							<h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-secondary mb-6 leading-tight font-serif-brand">
								A bakery partner you can plug into your menu
							</h2>
							<ul className="space-y-4 mb-8">
								{SOLUTIONS.map((solution) => (
									<li key={solution} className="flex items-center gap-3">
										<span className="text-secondary mt-1">•</span>
										<span className="text-secondary text-sm md:text-base font-inter font-light">
											{solution}
										</span>
									</li>
								))}
							</ul>
							<a
								href="https://docs.google.com/forms/d/e/1FAIpQLSc3XQClOhl44Nz95IVdDjMeJeumspqBdUyK6FssILV5liJzgw/viewform"
								target="_blank"
								rel="noopener noreferrer"
								className="w-full"
							>
								<Button size="sm">Build Your Bakery Menu</Button>{" "}
							</a>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default ProblemSolution;
