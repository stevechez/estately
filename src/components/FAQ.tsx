export function FAQ() {
	const faqs = [
		{ q: 'How long does the assessment take?', a: 'Typically 60–90 minutes.' },
		{ q: 'What if we don’t proceed?', a: 'No obligation after assessment.' },
		{ q: 'Do you buy items?', a: 'We help connect you to buyers.' },
	];
	return (
		<section className="section soft">
			<div className="container-p">
				<h2 className="text-3xl font-bold text-center mb-10">FAQ</h2>{' '}
				<div className="space-y-4">
					{' '}
					{faqs.map(f => (
						<details key={f.q} className="border p-4 rounded-xl">
							{' '}
							<summary className="font-semibold cursor-pointer">
								{' '}
								{f.q}{' '}
							</summary>{' '}
							<p className="mt-2 text-gray-600">{f.a}</p>{' '}
						</details>
					))}{' '}
				</div>{' '}
			</div>{' '}
		</section>
	);
}
