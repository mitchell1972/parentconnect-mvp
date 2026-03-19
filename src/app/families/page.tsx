'use client';
import { families } from '@/data/community';
export default function FamiliesPage() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Nearby Families</h1><p className="text-sm text-gray-500 mb-6">Connect with families in your neighborhood</p>
      <div className="grid md:grid-cols-2 gap-4">{families.map(f=>(<div key={f.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><div className="flex items-center gap-3 mb-3"><div className="w-12 h-12 rounded-full bg-rose-100 flex items-center justify-center text-2xl">{f.avatar}</div><div className="flex-1"><div className="flex items-center gap-2"><p className="font-bold text-gray-800">{f.name}</p>{f.verified&&<span className="text-xs bg-blue-100 text-blue-600 px-1.5 py-0.5 rounded-full">Verified</span>}</div><p className="text-xs text-gray-500">📍 {f.neighborhood}</p></div>{f.available?<span className="text-xs bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded-full font-semibold">Available</span>:<span className="text-xs bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-semibold">Busy</span>}</div><div className="mb-3"><p className="text-xs text-gray-500 mb-1">Kids:</p><div className="flex gap-1 flex-wrap">{f.kids.map(k=>(<span key={k} className="text-xs bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full">{k}</span>))}</div></div><div className="mb-3"><p className="text-xs text-gray-500 mb-1">Interests:</p><div className="flex gap-1 flex-wrap">{f.interests.map(i=>(<span key={i} className="text-xs bg-gray-50 text-gray-600 px-2 py-0.5 rounded-full border border-gray-100">{i}</span>))}</div></div><div className="flex gap-2"><button className="flex-1 bg-rose-500 text-white py-2 rounded-xl text-xs font-semibold">Connect</button><button className="flex-1 bg-gray-100 text-gray-600 py-2 rounded-xl text-xs font-semibold">Message</button></div></div>))}</div>
    </div>
  );
}
