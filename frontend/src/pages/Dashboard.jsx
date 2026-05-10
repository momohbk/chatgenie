import { MessageSquare, Clock, Star, TicketCheck } from 'lucide-react'

const metrics = [
  { label: 'Active Conversations', value: '24', icon: MessageSquare, color: 'text-blue-600', bg: 'bg-blue-100', change: '+12%' },
  { label: 'Avg Response Time', value: '2.4 min', icon: Clock, color: 'text-purple-600', bg: 'bg-purple-100', change: '-18%' },
  { label: 'CSAT Score', value: '4.8', icon: Star, color: 'text-yellow-600', bg: 'bg-yellow-100', change: '+0.3' },
  { label: 'Tickets Resolved', value: '156', icon: TicketCheck, color: 'text-green-600', bg: 'bg-green-100', change: '+23%' },
]

const recentActivity = [
  { action: 'Ticket TKT-004 resolved', agent: 'Alice', time: '2 min ago' },
  { action: 'New conversation started', agent: 'Bob', time: '5 min ago' },
  { action: 'CSAT rating received: 5.0', agent: 'Charlie', time: '12 min ago' },
  { action: 'Ticket TKT-002 escalated', agent: 'Alice', time: '18 min ago' },
  { action: 'New message in #support', agent: 'Bob', time: '25 min ago' },
]

export default function Dashboard() {
  return (
    <div className="flex-1 p-6 space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map(m => (
          <div key={m.label} className="bg-white rounded-xl p-5 shadow-sm">
            <div className={`w-12 h-12 rounded-lg ${m.bg} flex items-center justify-center mb-3`}>
              <m.icon className={`w-6 h-6 ${m.color}`} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{m.value}</p>
            <p className="text-sm text-gray-500">{m.label}</p>
            <span className={`text-sm font-medium ${m.change.startsWith('+') ? 'text-green-600' : 'text-blue-600'}`}>{m.change}</span>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-4">
          {recentActivity.map((a, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
              <div>
                <p className="text-sm text-gray-700">{a.action}</p>
                <p className="text-xs text-gray-400">by {a.agent}</p>
              </div>
              <span className="text-xs text-gray-400">{a.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
