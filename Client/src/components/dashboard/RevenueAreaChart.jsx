import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'

function currency(n) {
	try {
		return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
	} catch {
		return `$${n.toLocaleString()}`
	}
}

export default function RevenueAreaChart({ data = [] }) {
	return (
		<div className="glass p-5">
			<div className="mb-3 text-sm text-white/75">Revenue Flow (14 days)</div>
			<div className="h-64">
				<ResponsiveContainer width="100%" height="100%">
					<AreaChart data={data} margin={{ top: 10, right: 14, left: 0, bottom: 0 }}>
						<defs>
							<linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
								<stop offset="0%" stopColor="#D4AF37" stopOpacity={0.85} />
								<stop offset="100%" stopColor="#D4AF37" stopOpacity={0.1} />
							</linearGradient>
						</defs>
						<XAxis dataKey="label" tick={{ fill: 'rgba(255,255,255,0.75)' }} tickLine={false} axisLine={false} />
						<YAxis tick={{ fill: 'rgba(255,255,255,0.75)' }} tickLine={false} axisLine={false} width={60} />
						<Tooltip
							contentStyle={{ background: 'rgba(10,10,10,0.85)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 12 }}
							labelStyle={{ color: 'rgba(255,255,255,0.85)' }}
							formatter={(value) => [currency(value), 'Revenue']}
						/>
						<Area type="monotone" dataKey="value" stroke="#D4AF37" strokeWidth={2} fill="url(#goldGradient)" />
					</AreaChart>
				</ResponsiveContainer>
			</div>
		</div>
	)
}
