'use client';

import { useEffect } from 'react';
import { track } from '@/lib/analytics';

import { Nav } from '@/components/Nav';
import { Hero } from '@/components/Hero';
import { Pain } from '@/components/Pain';
import { HowItWorks } from '@/components/HowItWorks';
import { Benefits } from '@/components/Benefits';
import { SocialProof } from '@/components/SocialProof';
import { Pricing } from '@/components/Pricing';
import { FAQ } from '@/components/FAQ';
import { BookCTA } from '@/components/BookCTA';
import { Footer } from '@/components/Footer';
import { MobileCTA } from '@/components/MobileCTA';
import { CTAInsert } from '@/components/CTAInsert';
import { ExitIntent } from '@/components/ExitIntent';

export default function Page() {
	useEffect(() => {
		track('page_view');

		const onScroll = () => {
			const y = window.scrollY;
			const h = document.body.scrollHeight - window.innerHeight;

			const pct = y / h;

			if (pct > 0.5) track('scroll_50');
			if (pct > 0.9) track('scroll_90');
		};

		window.addEventListener('scroll', onScroll);
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<>
			<MobileCTA />
			<Nav />
			<Hero />
			<CTAInsert />
			<Pain />
			<HowItWorks />
			<Benefits />
			<ExitIntent />
			<SocialProof />
			<Pricing />
			<FAQ />
			<BookCTA />
			<Footer />
		</>
	);
}
