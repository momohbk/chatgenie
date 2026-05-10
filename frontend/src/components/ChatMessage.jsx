export default function ChatMessage({ message }) {
  const isAgent = message.sender === 'agent'

  return (
    <div className={`flex ${isAgent ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[70%] ${isAgent ? 'bg-primary-500 text-white' : 'bg-white border border-gray-200 text-gray-900'} rounded-2xl px-4 py-2.5`}>
        <p className="text-sm">{message.content}</p>
        <p className={`text-xs mt-1 ${isAgent ? 'text-primary-100' : 'text-gray-400'}`}>{message.timestamp}</p>
      </div>
    </div>
  )
}
