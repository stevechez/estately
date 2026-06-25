export function Pain() {
	const items = [
		'You walk into the house and don’t know where to start.',
		'Everything feels emotionally loaded and physically overwhelming.',
		'Family members disagree about what to keep or sell.',
		'You’re afraid of making expensive mistakes.',
	];

	return (
		<section id="pain" className="section section-warmsoft">
			<div className="container-p">
				<h2 className="text-3xl font-semibold text-center mb-10">
					This is where most families get stuck
				</h2>

				<div className="grid md:grid-cols-2 gap-6">
					{items.map(i => (
						<div key={i} className="card card-hover p-6 fade-in">
							<p className="text-slate-700">{i}</p>
						</div>
					))}
				</div>
			</div>
		</section>
	);
}
