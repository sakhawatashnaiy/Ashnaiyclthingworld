export function formatPrice(amount) {
	const value = Number(amount)
	return new Intl.NumberFormat('en-US', {
		style: 'currency',
		currency: 'USD',
		minimumFractionDigits: 0,
		maximumFractionDigits: 2,
	}).format(Number.isFinite(value) ? value : 0)
}
