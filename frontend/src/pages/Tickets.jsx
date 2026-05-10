import { useState } from 'react'
import { AlertCircle, CheckCircle, Clock, User } from 'lucide-react'

const initialTickets = [
  { id: 'TKT-001', subject: 'Payment Issue', status: 'open', priority: 'high', assignee: 'Alice', created: '2024-03-15' },
  { id: 'TKT-002', subject: 'Account Recovery', status: 'in-progress', priority: 'medium', assignee: 'Bob', created: '2024-03-14' },
  { id: 'TKT-003', subject: 'Feature Request', status: 'resolved', priority: 'low', assignee: 'Alice', created: '2024-03-12' },
  { id: 'TKT-004', subject: 'Login Bug', status: 'open', priority: 'high', assignee: 'Charlie', created: '2024-03-15' },
  { id: 'TKT-005', subject: 'Integration Help', status: 'in-progress', priority: 'medium', assignee: 'Bob', created: '2024-03-13' },
]

const statusColors = {
  'open': 'bg-yellow-100 text-yellow-700',
  'in-progress': 'bg-blue-100 text-blue-700',
  'resolved': 'bg-green-100 text-green-700',
}

const priorityColors = {
  'high': 'text-red-600',
  'medium': 'text-yellow-600',
  'low': 'text-green-600',
}

export default function Tickets() {
  const [tickets] = useState(initialTickets)

  return (
    <div className="flex-1 p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Support Tickets</h1>
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">ID</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Subject</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Status</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Priority</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Assignee</th>
                <th className="text-left px-6 py-3 text-sm font-medium text-gray-500">Created</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {tickets.map(t => (
                <tr key={t.id} className="hover:bg-gray-50 cursor-pointer">
                  <td className="px-6 py-4 text-sm font-medium text-gray-900">{t.id}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{t.subject}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusColors[t.status]}`}>
                      {t.status === 'open' && <AlertCircle className="w-3 h-3" />}
                      {t.status === 'in-progress' && <Clock className="w-3 h-3" />}
                      {t.status === 'resolved' && <CheckCircle className="w-3 h-3" />}
                      {t.status.replace('-', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`flex items-center gap-1 text-sm font-medium ${priorityColors[t.priority]}`}>
                      <div className={`w-2 h-2 rounded-full ${t.priority === 'high' ? 'bg-red-500' : t.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'}`} />
                      {t.priority}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-700">
                    <span className="flex items-center gap-1"><User className="w-4 h-4 text-gray-400" />{t.assignee}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{t.created}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
