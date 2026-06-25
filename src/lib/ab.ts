export function getVariant(key: string) {
	if (typeof window === 'undefined') return 'A';

	let value = localStorage.getItem(key);

	if (!value) {
		value = Math.random() > 0.5 ? 'A' : 'B';
		localStorage.setItem(key, value);
	}

	return value;
}
