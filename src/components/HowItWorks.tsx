export function HowItWorks() {
	const steps = [
		{
			title: 'We walk the home with you',
			desc: 'No pressure. Just clarity.',
		},
		{
			title: 'We identify value + priorities',
			desc: 'What matters stays. What doesn’t gets handled.',
		},
		{
			title: 'We guide next steps',
			desc: 'Sell, donate, or clear — step by step.',
		},
	];

	return (
		<section id="how" className="section section-light">
			<div className="container-p">
				<h2 className="text-3xl font-semibold text-center mb-12">
					A simple process when everything feels complicated
				</h2>

				<div className="grid md:grid-cols-3 gap-6">
					{steps.map(s => (
						<div key={s.title} className="card card-hover p-6 fade-in">
							<h3 className="font-semibold">{s.title}</h3>
							<p className="text-slate-600 mt-2">{s.desc}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
