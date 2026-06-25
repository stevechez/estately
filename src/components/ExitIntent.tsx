'use client';

import { useEffect, useState } from 'react';

export function ExitIntent() {
	const [show, setShow] = useState(false);

	useEffect(() => {
		const handler = (e: MouseEvent) => {
			if (e.clientY < 10) {
				setShow(true);
			}
		};

		window.addEventListener('mousemove', handler);
		return () => window.removeEventListener('mousemove', handler);
	}, []);

	if (!show) return null;

	return (
		<div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
			<div className="bg-white p-8 rounded-xl max-w-md text-center">
				<h2 className="text-2xl font-semibold">Before you go…</h2>

				<p className="text-slate-600 mt-3">
					Most families wait too long and make expensive mistakes.
				</p>

				<a href="#book" className="btn-primary mt-6 inline-block">
					Get Clarity for $197
				</a>

				<button
					onClick={() => setShow(false)}
					className="mt-4 text-sm text-slate-500"
				>
					Not now
				</button>
			</div>
		</div>
	);
}
