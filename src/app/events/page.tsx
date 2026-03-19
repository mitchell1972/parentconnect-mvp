'use client';
import { events } from '@/data/community';
export default function EventsPage() {
  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6"><div><h1 className="text-2xl font-bold text-gray-800">Playdates & Events</h1><p className="text-sm text-gray-500">{events.length} upcoming events</p></div><button className="bg-rose-500 text-white px-4 py-2 rounded-xl text-sm font-semibold">+ Create Event</button></div>
      <div className="grid md:grid-cols-2 gap-4">{events.map(e=>(<div key={e.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><div className="flex items-start justify-between mb-3"><div><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${e.type==='outdoor'?'bg-emerald-100 text-emerald-600':'bg-blue-100 text-blue-600'}`}>{e.type}</span><h3 className="font-bold text-gray-800 mt-1">{e.title}</h3></div><div className="text-right"><p className="text-lg font-bold text-rose-500">{e.spots}</p><p className="text-[10px] text-gray-400">spots left</p></div></div><div className="space-y-1 text-sm text-gray-600"><p>📅 {e.date} at {e.time}</p><p>📍 {e.location}</p><p>👶 Ages: {e.ageRange}</p><p>🏠 Host: {e.host}</p></div><div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100"><div className="bg-gray-100 rounded-full h-2 flex-1 mr-3"><div className="bg-rose-500 h-2 rounded-full" style={{width:`${((e.total-e.spots)/e.total)*100}%`}}/></div><button className={`text-xs px-4 py-2 rounded-xl font-semibold ${e.spots>0?'bg-rose-500 text-white':'bg-gray-200 text-gray-500'}`}>{e.spots>0?'RSVP':'Full'}</button></div></div>))}</div>
    </div>
  );
}
