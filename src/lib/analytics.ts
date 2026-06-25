export type EventName =
	| 'page_view'
	| 'cta_click'
	| 'scroll_50'
	| 'scroll_90'
	| 'book_submit'
	| 'exit_intent_open';

export function track(event: EventName, data?: Record<string, any>) {
	if (typeof window === 'undefined') return;

	// Replace later with PostHog / GA / Plausible
	console.log('[TRACK]', event, data);

	// optional: send to API
	fetch('/api/track', {
		method: 'POST',
		body: JSON.stringify({ event, data }),
	}).catch(() => {});
}
