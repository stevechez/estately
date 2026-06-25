export function SocialProof() {
	const testimonials = [
		{
			name: 'Linda M.',
			text: 'We finally knew what to do next. It felt like someone took the weight off our shoulders.',
		},
		{
			name: 'Robert K.',
			text: 'We avoided months of stress and made far better decisions than we would have alone.',
		},
	];

	return (
		<section className="section">
			<div className="container-p">
				<h2 className="text-3xl font-semibold text-center mb-10">
					Families in the same situation
				</h2>

				<div className="grid md:grid-cols-2 gap-6">
					{testimonials.map(t => (
						<div key={t.name} className="card card-hover p-6 fade-in">
							<p className="text-slate-700">{t.text}</p>
							<p className="mt-4 font-medium">{t.name}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
