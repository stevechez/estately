'use client';

import { useEffect } from 'react';
import { track } from '@/lib/analytics';

export function useSectionTrack(id: string, event: string) {
	useEffect(() => {
		const el = document.getElementById(id);
		if (!el) return;

		const obs = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					track(event as any, { section: id });
				}
			},
			{ threshold: 0.6 },
		);

		obs.observe(el);
		return () => obs.disconnect();
	}, [id, event]);
}
