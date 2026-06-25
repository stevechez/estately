import { track } from '@/lib/analytics';

export function BookCTA() {
	const onSubmit = () => {
		track('book_submit', {
			source: document.referrer,
		});
	};
	return (
		<section className="section section-focus">
			<div className="container-p text-center">
				<h2 className="text-3xl font-semibold">Get clarity in one visit</h2>

				<p className="text-slate-600 mt-4">
					Most families wait too long to get help. You don’t have to.
				</p>

				<form onSubmit={onSubmit} className="mt-10 max-w-md mx-auto grid gap-3">
					<input className="border p-3 rounded-xl" placeholder="Name" />
					<input className="border p-3 rounded-xl" placeholder="Email" />
					<input className="border p-3 rounded-xl" placeholder="Phone" />

					<button className="btn-primary mt-2">Schedule Assessment</button>
				</form>
			</div>
		</section>
	);
}
