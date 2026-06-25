'use client';

import { useEffect, useState } from 'react';

export function MobileCTA() {
	const [show, setShow] = useState(false);

	useEffect(() => {
		const onScroll = () => {
			setShow(window.scrollY > 400);
		};

		window.addEventListener('scroll', onScroll);
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	if (!show) return null;

	return (
		<div className="fixed bottom-0 left-0 right-0 z-50 md:hidden border-t bg-white/95 backdrop-blur">
			<div className="p-3 flex gap-2">
				<a
					href="#book"
					className="flex-1 bg-black text-white text-center py-3 rounded-xl font-medium"
				>
					Book $197 Assessment
				</a>

				<a
					href="tel:+15555555555"
					className="flex-1 border text-center py-3 rounded-xl"
				>
					Call
				</a>
			</div>
		</div>
	);
}
