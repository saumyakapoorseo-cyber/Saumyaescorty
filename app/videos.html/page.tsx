export const metadata = { title: "Videos", description: "Approved editorial video content." };
const topics = ["Welcome and site overview","How to browse the directory","Content and privacy standards"];
export default function Page(){return <>
 <section className="page-hero"><div className="wrap"><div className="eyebrow">Watch & learn</div><h1 className="page-title">Videos</h1><p className="muted">A home for approved, rights-cleared informational video content.</p></div></section>
 <section className="page-content wrap"><div className="cards">{topics.map((t,i)=><article className="tile" key={t}><div className="video-placeholder"><span>▶</span></div><div className="eyebrow">VIDEO {String(i+1).padStart(2,"0")}</div><h3>{t}</h3><p className="muted">Video embed placeholder. Add a hosted video only after confirming ownership, permissions, captions and privacy settings.</p></article>)}</div></section>
 </>}
