import { useMemo } from 'react'

export default function LiveFeedTicker({ events = [] }) {
	const feed = useMemo(() => events.slice(0, 20), [events])
	return (
		<div className="glass p-4 overflow-hidden">
			<div className="text-sm text-white/75 mb-2">Recent Activity</div>
			<div className="ticker whitespace-nowrap">
				<div className="ticker-track inline-flex gap-6">
					{feed.length === 0 ? (
						<span className="text-white/60">No recent activity</span>
					) : (
						feed.map((e, idx) => (
							<span key={idx} className="inline-flex items-center gap-2 text-white/85">
								<span className="rounded-full h-2 w-2 bg-emerald-400" />
								<span className="font-medium">{e.label}</span>
								<span className="text-white/60">{e.time}</span>
							</span>
						))
					)}
				</div>
			</div>
		</div>
	)
}
