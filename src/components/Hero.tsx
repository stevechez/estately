'use client';

import { track } from '@/lib/analytics';
import { motion } from 'framer-motion';

export function Hero() {
	return (
		<section className="section section-light section-focusbg-noise hero-glow pt-32">
			<div className="container-p text-center">
				<motion.div className="fade-in">
					<h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-slate-900">
						You don’t need to figure this out alone.
					</h1>

					<p className="mt-6 text-lg text-slate-600 max-w-2xl mx-auto">
						We help families sort, value, and clear inherited homes without
						overwhelm, conflict, or guesswork.
					</p>

					<div className="mt-10 flex flex-col md:flex-row gap-3 justify-center">
						<button
							onClick={() => track('cta_click', { location: 'hero' })}
							className="btn-primary"
						>
							Book $197 Estate Assessment
						</button>

						<button className="btn-secondary">See how it works</button>
					</div>

					<div className="mt-8 text-sm text-slate-500">
						Trusted local estate clearing specialists
					</div>
				</motion.div>
			</div>
		</section>
	);
}
