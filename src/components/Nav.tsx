'use client';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
const links = [
	{ label: 'Pain', href: '#pain' },
	{ label: 'How It Works', href: '#how' },
	{ label: 'Pricing', href: '#pricing' },
	{ label: 'FAQ', href: '#faq' },
];
export function Nav() {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 10);
		window.addEventListener('scroll', onScroll);
		return () => window.removeEventListener('scroll', onScroll);
	}, []);
	return (
		<header
			className={cn(
				'fixed top-0 w-full z-50 transition-all',
				scrolled ? 'bg-white/90 backdrop-blur border-b' : 'bg-transparent',
			)}
		>
			{' '}
			<div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
				{' '}
				<div className="font-semibold text-lg">Heirly</div>{' '}
				<nav className="hidden md:flex gap-6 text-sm">
					{' '}
					{links.map(l => (
						<a key={l.href} href={l.href} className="hover:opacity-60">
							{' '}
							{l.label}{' '}
						</a>
					))}{' '}
				</nav>{' '}
				<button className="md:hidden" onClick={() => setOpen(!open)}>
					{' '}
					{open ? <X /> : <Menu />}{' '}
				</button>{' '}
			</div>{' '}
			{open && (
				<div className="md:hidden px-6 pb-4 flex flex-col gap-3">
					{' '}
					{links.map(l => (
						<a key={l.href} href={l.href} onClick={() => setOpen(false)}>
							{' '}
							{l.label}{' '}
						</a>
					))}{' '}
				</div>
			)}{' '}
		</header>
	);
}
