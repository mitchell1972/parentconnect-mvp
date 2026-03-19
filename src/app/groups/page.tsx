'use client';
import { groups } from '@/data/community';
export default function GroupsPage() {
  return (
    <div className="p-4 md:p-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-1">Community Groups</h1><p className="text-sm text-gray-500 mb-6">Join groups based on your family interests</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{groups.map(g=>(<div key={g.id} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm"><div className="w-14 h-14 rounded-2xl bg-rose-100 flex items-center justify-center text-3xl mb-3">{g.icon}</div><h3 className="font-bold text-gray-800">{g.name}</h3><p className="text-xs text-gray-500 mt-1">{g.category} • {g.members} members</p><p className="text-xs text-rose-500 font-semibold mt-2">{g.activity}</p><button className="w-full mt-3 bg-rose-500 text-white py-2 rounded-xl text-sm font-semibold">Join Group</button></div>))}</div>
    </div>
  );
}
