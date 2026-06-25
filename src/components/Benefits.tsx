export function Benefits() {
	const items = [
		'You stop feeling overwhelmed',
		'You avoid costly mistakes',
		'You make decisions with clarity',
		'You don’t do it alone',
	];

	return (
		<section className="section section-warm soft">
			<div className="container-p text-center">
				<h2 className="text-3xl font-semibold mb-10">
					What changes after the assessment
				</h2>

				<div className="grid md:grid-cols-2 gap-6">
					{items.map(i => (
						<div key={i} className="card card-hover p-6 fade-in">
							{i}
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
