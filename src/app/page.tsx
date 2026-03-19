'use client';
import { events, families, groups, messages } from '@/data/community';
import Link from 'next/link';
export default function Dashboard() {
  return (
    <div className="p-4 md:p-8">
      <div className="flex items-center justify-between mb-6"><div><h1 className="text-2xl font-bold text-gray-800">Welcome back!</h1><p className="text-sm text-gray-500">Your family community dashboard</p></div><Link href="/events" className="bg-rose-500 text-white px-4 py-2 rounded-xl text-sm font-semibold">+ Create Playdate</Link></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[{l:'Upcoming Playdates',v:events.filter(e=>e.spots>0).length.toString(),i:'🎉',c:'text-rose-600',b:'bg-rose-50'},{l:'Nearby Families',v:families.length.toString(),i:'👨‍👩‍👧‍👦',c:'text-blue-600',b:'bg-blue-50'},{l:'Active Groups',v:groups.length.toString(),i:'👥',c:'text-purple-600',b:'bg-purple-50'},{l:'Unread Messages',v:messages.filter(m=>m.unread).length.toString(),i:'💬',c:'text-orange-600',b:'bg-orange-50'}].map(s=>(<div key={s.l} className={`${s.b} rounded-2xl p-4 border border-gray-100`}><span className="text-xl">{s.i}</span><p className={`text-2xl font-bold ${s.c} mt-2`}>{s.v}</p><p className="text-xs text-gray-500 mt-1">{s.l}</p></div>))}
      </div>
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><h3 className="font-bold text-gray-800 mb-3">Upcoming Playdates</h3><div className="space-y-2">{events.slice(0,3).map(e=>(<div key={e.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0"><div><p className="text-sm font-semibold text-gray-800">{e.title}</p><p className="text-xs text-gray-500">{e.date} at {e.time} • {e.location}</p></div><div className="text-right"><span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${e.type==='outdoor'?'bg-emerald-100 text-emerald-600':'bg-blue-100 text-blue-600'}`}>{e.type}</span><p className="text-xs text-gray-400 mt-0.5">{e.spots}/{e.total} spots</p></div></div>))}</div></div>
        <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><h3 className="font-bold text-gray-800 mb-3">Messages</h3><div className="space-y-2">{messages.map(m=>(<div key={m.id} className={`flex items-center justify-between py-2 border-b border-gray-50 last:border-0 ${m.unread?'':'opacity-60'}`}><div className="flex items-center gap-2">{m.unread&&<div className="w-2 h-2 bg-rose-500 rounded-full"/>}<div><p className="text-sm font-semibold text-gray-800">{m.from}</p><p className="text-xs text-gray-500 truncate max-w-[200px]">{m.preview}</p></div></div><span className="text-xs text-gray-400">{m.time}</span></div>))}</div></div>
      </div>
      <div className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><h3 className="font-bold text-gray-800 mb-3">Nearby Families Map</h3><div className="bg-gradient-to-br from-rose-50 to-blue-50 rounded-xl h-40 relative overflow-hidden flex items-center justify-center">{families.slice(0,4).map((f,i)=>(<div key={f.id} className="absolute w-10 h-10 bg-white rounded-full border-2 border-rose-300 flex items-center justify-center text-lg shadow-lg" style={{left:`${15+i*20}%`,top:`${25+(i%2)*30}%`}}>{f.avatar}</div>))}<div className="absolute w-4 h-4 bg-rose-500 rounded-full border-2 border-white shadow animate-pulse" style={{left:'50%',top:'50%'}}/><div className="absolute bottom-2 left-2 bg-white/80 text-gray-600 text-xs px-2 py-1 rounded-lg">{families.length} families nearby</div></div></div>
    </div>
  );
}
