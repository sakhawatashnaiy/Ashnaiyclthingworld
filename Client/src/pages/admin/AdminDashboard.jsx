import { Link } from 'react-router-dom'
import MotionPage from '../../components/MotionPage.jsx'
import { useSelector } from 'react-redux'
import { useMemo } from 'react'
import { format, subDays, isWithinInterval } from 'date-fns'
import { DollarSign, Package, Gauge, Users } from 'lucide-react'
import { useGetOrdersQuery, useGetProductsQuery } from '../../app/api/apiSlice.js'
import MetricCard from '../../components/dashboard/MetricCard.jsx'
import RevenueAreaChart from '../../components/dashboard/RevenueAreaChart.jsx'
import InventoryDonutChart from '../../components/dashboard/InventoryDonutChart.jsx'
import LiveFeedTicker from '../../components/dashboard/LiveFeedTicker.jsx'

export default function AdminDashboard() {
	const user = useSelector((state) => state.auth.user)
	const { data: products = [] } = useGetProductsQuery()
	const { data: orders = [] } = useGetOrdersQuery({ email: user?.email })

	const metrics = useMemo(() => {
		const now = new Date()
		const last7Start = subDays(now, 7)
		const prev7Start = subDays(now, 14)

		const inRange = (date, start, end) => {
			try {
				return isWithinInterval(new Date(date), { start, end })
			} catch {
				return false
			}
		}

		const revenueLast7 = orders
			.filter((o) => inRange(o.createdAt ?? o.updatedAt ?? Date.now(), last7Start, now))
			.reduce((sum, o) => sum + (o.total || 0), 0)
		const revenuePrev7 = orders
			.filter((o) => inRange(o.createdAt ?? o.updatedAt ?? Date.now(), prev7Start, last7Start))
			.reduce((sum, o) => sum + (o.total || 0), 0)
		const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0)
		const wow = revenuePrev7 > 0 ? ((revenueLast7 - revenuePrev7) / revenuePrev7) * 100 : 0

		const dailyOrders = orders.filter((o) => inRange(o.createdAt ?? o.updatedAt ?? Date.now(), subDays(now, 1), now)).length

		const totalStock = products.reduce((sum, p) => sum + (p.stock || 0), 0)
		const lowStockCount = products.filter((p) => (p.stock || 0) < 5).length
		const inventoryHealth = products.length > 0 ? Math.max(0, 100 - (lowStockCount / products.length) * 100) : 0

		return { totalRevenue, wow, dailyOrders, inventoryHealth }
	}, [orders, products])

	const revenueSeries = useMemo(() => {
		const now = new Date()
		const days = Array.from({ length: 14 }, (_, i) => subDays(now, 13 - i))
		return days.map((d) => {
			const dayRevenue = orders
				.filter((o) => {
					const dt = new Date(o.createdAt ?? o.updatedAt ?? Date.now())
					return dt.getFullYear() === d.getFullYear() && dt.getMonth() === d.getMonth() && dt.getDate() === d.getDate()
				})
				.reduce((sum, o) => sum + (o.total || 0), 0)
			return { label: format(d, 'MMM d'), value: dayRevenue }
		})
	}, [orders])

	const inventoryByCategory = useMemo(() => {
		const map = new Map()
		products.forEach((p) => {
			const key = p.category || 'Uncategorized'
			const val = (map.get(key) || 0) + (p.stock || 1)
			map.set(key, val)
		})
		return Array.from(map.entries()).map(([label, value]) => ({ label, value }))
	}, [products])

	const activityFeed = useMemo(() => {
		return [...orders]
			.sort((a, b) => new Date(b.createdAt ?? 0) - new Date(a.createdAt ?? 0))
			.map((o) => ({
				label: `${o.status ?? 'Placed'} • ${o.user?.email ?? 'Unknown'}`,
				time: format(new Date(o.createdAt ?? Date.now()), 'MMM d, HH:mm')
			}))
	}, [orders])

	const currency = (n) => {
		try {
			return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)
		} catch {
			return `$${(n || 0).toLocaleString()}`
		}
	}

	return (
		<MotionPage>
			<div className="space-y-6">
				<div className="glass p-6">
					<div className="text-xs text-white/60">Owner Admin Panel</div>
					<div className="mt-1 text-2xl font-bold">Dashboard</div>
					<div className="mt-2 flex flex-wrap gap-2">
						<Link to="/admin/products" className="btn-ghost">Products</Link>
						<Link to="/admin/add/product" className="btn-primary">Add product</Link>
						<Link to="/shop" className="btn-ghost">Open shop</Link>
					</div>
				</div>

				{/* Pulse Row */}
				<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
					<MetricCard title="Total Revenue" value={currency(metrics.totalRevenue)} delta={metrics.wow} icon={DollarSign} accent="gold" />
					<MetricCard title="Daily Order Velocity" value={metrics.dailyOrders} delta={null} icon={Package} />
					<MetricCard title="CAC" value={"—"} delta={null} icon={Users} />
					<MetricCard title="Inventory Health" value={`${Math.round(metrics.inventoryHealth)}%`} delta={null} icon={Gauge} accent="gold" />
				</div>

				{/* Intelligence Row */}
				<div className="grid gap-4 lg:grid-cols-2">
					<RevenueAreaChart data={revenueSeries} />
					<InventoryDonutChart data={inventoryByCategory} />
				</div>

				{/* Live Feed */}
				<LiveFeedTicker events={activityFeed} />
			</div>
		</MotionPage>
	)
}
