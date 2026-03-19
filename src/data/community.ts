export interface Family { id: string; name: string; kids: string[]; neighborhood: string; interests: string[]; verified: boolean; available: boolean; avatar: string; }
export interface PlaydateEvent { id: string; title: string; date: string; time: string; location: string; ageRange: string; spots: number; total: number; host: string; type: 'indoor'|'outdoor'; }
export interface Group { id: string; name: string; members: number; category: string; activity: string; icon: string; }
export const families: Family[] = [
  { id:'f1', name:'The Johnsons', kids:['Emma (4)','Liam (7)'], neighborhood:'Westside', interests:['Swimming','Art','Soccer'], verified:true, available:true, avatar:'👨‍👩‍👧‍👦' },
  { id:'f2', name:'The Patels', kids:['Aria (3)'], neighborhood:'Downtown', interests:['Music','Reading','Parks'], verified:true, available:true, avatar:'👨‍👩‍👧' },
  { id:'f3', name:'The Garcias', kids:['Sofia (5)','Lucas (2)'], neighborhood:'Eastside', interests:['Dance','Cooking','Hiking'], verified:true, available:false, avatar:'👩‍👧‍👦' },
  { id:'f4', name:'The Wongs', kids:['Oliver (6)','Mia (4)','Noah (1)'], neighborhood:'Northside', interests:['STEM','Swimming','Crafts'], verified:true, available:true, avatar:'👨‍👩‍👧‍👦' },
  { id:'f5', name:'The Browns', kids:['Ethan (8)','Ava (5)'], neighborhood:'Westside', interests:['Soccer','Board Games','Cycling'], verified:false, available:true, avatar:'👨‍👩‍👧‍👦' },
  { id:'f6', name:'The Kims', kids:['Yuna (3)','Joon (6)'], neighborhood:'Downtown', interests:['Art','Piano','Nature'], verified:true, available:true, avatar:'👨‍👩‍👧‍👦' },
];
export const events: PlaydateEvent[] = [
  { id:'e1', title:'Saturday Morning Park Playdate', date:'2026-03-22', time:'10:00 AM', location:'Central Park Playground', ageRange:'3-6', spots:4, total:8, host:'The Johnsons', type:'outdoor' },
  { id:'e2', title:'STEM Building Workshop', date:'2026-03-23', time:'2:00 PM', location:'Community Center Room B', ageRange:'5-8', spots:2, total:10, host:'The Wongs', type:'indoor' },
  { id:'e3', title:'Art & Craft Afternoon', date:'2026-03-24', time:'3:00 PM', location:'Eastside Library', ageRange:'3-7', spots:6, total:12, host:'The Garcias', type:'indoor' },
  { id:'e4', title:'Soccer Skills for Kids', date:'2026-03-25', time:'9:00 AM', location:'Westside Sports Field', ageRange:'5-10', spots:8, total:16, host:'The Browns', type:'outdoor' },
  { id:'e5', title:'Music & Movement Class', date:'2026-03-26', time:'11:00 AM', location:'Happy Notes Studio', ageRange:'2-4', spots:3, total:8, host:'The Patels', type:'indoor' },
  { id:'e6', title:'Nature Walk & Scavenger Hunt', date:'2026-03-27', time:'10:30 AM', location:'Riverside Trail', ageRange:'4-8', spots:5, total:10, host:'The Kims', type:'outdoor' },
];
export const groups: Group[] = [
  { id:'g1', name:'Toddler Time (1-3)', members:45, category:'Age Group', activity:'5 events this week', icon:'👶' },
  { id:'g2', name:'School-Age Adventures (5-10)', members:62, category:'Age Group', activity:'3 events this week', icon:'🎒' },
  { id:'g3', name:'New Parents Support', members:38, category:'Support', activity:'2 meetups this week', icon:'🤱' },
  { id:'g4', name:'Active Kids Outdoors', members:51, category:'Activity', activity:'4 events this week', icon:'⚽' },
  { id:'g5', name:'Creative Arts & Crafts', members:33, category:'Activity', activity:'1 workshop this week', icon:'🎨' },
];
export const messages = [
  { id:'m1', from:'The Patels', preview:'Hi! Would love to set up a playdate for Aria...', time:'2h ago', unread:true },
  { id:'m2', from:'Westside Parents', preview:'Soccer practice moved to Sunday 10AM due to rain', time:'4h ago', unread:true },
  { id:'m3', from:'The Wongs', preview:'Thanks for the STEM workshop invite! Oliver loved it', time:'1d ago', unread:false },
  { id:'m4', from:'Community Board', preview:'New family in the neighborhood - welcome the Kims!', time:'2d ago', unread:false },
];
