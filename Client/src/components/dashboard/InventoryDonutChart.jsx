import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const COLORS = ['#D4AF37', '#FBF9F5', '#2563eb', '#ef4444', '#f59e0b', '#10b981']

export default function InventoryDonutChart({ data = [] }) {
	return (
		<div className="glass p-5">
			<div className="mb-3 text-sm text-white/75">Stock by Category</div>
			<div className="h-64">
				<ResponsiveContainer width="100%" height="100%">
					<PieChart>
						<Pie data={data} dataKey="value" nameKey="label" cx="50%" cy="50%" innerRadius={60} outerRadius={85} paddingAngle={2}>
							{data.map((entry, index) => (
								<Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
							))}
						</Pie>
						<Tooltip
							contentStyle={{ background: 'rgba(10,10,10,0.85)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 12 }}
							labelStyle={{ color: 'rgba(255,255,255,0.85)' }}
							formatter={(value, name) => [value, name]}
						/>
					</PieChart>
				</ResponsiveContainer>
			</div>
		</div>
	)
}
