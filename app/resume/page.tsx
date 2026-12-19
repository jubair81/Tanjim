import { db } from '@/lib/db'
export const dynamic = 'force-dynamic'
export default async function Resume() {
  const [tl, skills] = await Promise.all([db.timeline.findMany({ orderBy: { id: 'asc' } }), db.skill.findMany()])
  return (<main className="mx-auto max-w-3xl px-4 py-10"><h1 className="text-3xl font-bold">Md Tanjim Al Jubair — Resume</h1>
    <button className="noprint btn my-4" id="p">Print / Save PDF</button><script dangerouslySetInnerHTML={{ __html: "document.getElementById('p').onclick=()=>print()" }} />
    <h2 className="mt-6 text-xl font-bold">Experience & Education</h2>{tl.map(x => <div key={x.id} className="my-3"><b>{x.title}</b>, {x.org} <i>({x.period})</i><p>{x.details}</p></div>)}
    <h2 className="mt-6 text-xl font-bold">Skills</h2><p>{skills.map(s => `${s.name} (${s.level}%)`).join(' · ')}</p></main>)
}
