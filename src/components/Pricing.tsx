import { track } from '@/lib/analytics';

export function Pricing() {
	return (
		<section id="pricing" className="section section-light glow soft">
			<div className="container-p text-center">
				<h2 className="text-3xl font-semibold">Estate Assessment</h2>

				<div className="text-5xl font-semibold mt-4">$197</div>

				<p className="text-slate-600 mt-4 max-w-xl mx-auto">
					A guided in-home assessment that gives you clarity on what to keep,
					sell, donate, and how to move forward.
				</p>

				<button
					onClick={() => track('cta_click', { location: 'pricing' })}
					className="btn-primary mt-8"
				>
					Book Assessment
				</button>
			</div>
		</section>
	);
}
