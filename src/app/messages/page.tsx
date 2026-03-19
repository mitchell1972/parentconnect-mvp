'use client';
import { messages } from '@/data/community';
export default function MessagesPage() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Messages</h1><p className="text-sm text-gray-500 mb-6">{messages.filter(m=>m.unread).length} unread</p>
      <div className="space-y-2">{messages.map(m=>(<div key={m.id} className={`bg-white rounded-2xl p-5 border shadow-sm cursor-pointer hover:shadow-md transition-all ${m.unread?'border-rose-200':'border-gray-100'}`}><div className="flex items-center justify-between mb-2"><div className="flex items-center gap-2">{m.unread&&<div className="w-2 h-2 bg-rose-500 rounded-full"/>}<span className="font-bold text-gray-800">{m.from}</span></div><span className="text-xs text-gray-400">{m.time}</span></div><p className="text-sm text-gray-600">{m.preview}</p></div>))}</div>
      <div className="mt-6 bg-rose-50 rounded-2xl p-5 border border-rose-100"><h3 className="font-bold text-rose-800 mb-3">Quick Reply</h3><textarea rows={3} placeholder="Type a message..." className="w-full border border-rose-200 rounded-xl px-4 py-2.5 text-sm mb-3"/><button className="bg-rose-500 text-white px-6 py-2 rounded-xl text-sm font-semibold">Send</button></div>
    </div>
  );
}
