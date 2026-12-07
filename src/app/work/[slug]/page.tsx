import { projects, type ProjectMedia } from "@/content/site";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

export function generateStaticParams() { return projects.filter(project => !project.collection).map(project => ({ slug: project.slug })); }

function Media({ item }: { item: ProjectMedia }) {
  return <figure><Image src={item.src} alt={item.alt} width={item.width} height={item.height} /><figcaption>{item.caption}</figcaption></figure>;
}

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find(item => item.slug === slug);
  if (!project || project.collection) notFound();
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const sections = [
    ["Overview", project.overview], ["Creative brief", project.brief],
    ["Problem statement", project.problem], ["Research", project.research],
    ["Design exploration", project.exploration], ["Typography", project.typography],
    ["Design process", project.process], ["Final designs", project.finalDesigns],
    ["Technical implementation", project.implementation], ["Learnings", project.learnings],
    ["Credits & asset sources", project.credits]
  ] as const;
  return <main className={`case-page case-${project.discipline || "development"}`}>
    <header className="case-nav"><Link href="/">SAKSHI GUPTA ●</Link><Link href="/#work">BACK TO INDEX</Link></header>
    <div className="case-intro"><div className="mono">{project.category} / {project.year || "FUTURE STUDY"}</div><h1>{project.title}<span>.</span></h1><p>{project.description}</p><span className="case-status">{project.status}</span></div>
    {project.heroVideo ? <video className="case-video" controls playsInline poster={project.hero?.src}><source src={project.heroVideo} />Your browser cannot play this video.</video>
      : project.hero ? <><Image className="case-media" src={project.hero.src} alt={project.hero.alt} width={project.hero.width} height={project.hero.height} priority /><p className="case-media-caption">{project.hero.caption}</p></>
      : <div className="case-visual" aria-label="Abstract placeholder composition; project visuals have not been created"><span>{project.title.slice(0, 1)}</span><small>VISUAL EXPLORATION TO COME</small></div>}
    <div className="case-content"><div className="mono">PROJECT NOTES / {project.status.toUpperCase()}</div>
      {sections.filter(([, value]) => value).map(([heading, value]) => <section key={heading}><h2>{heading}</h2><p>{value}</p></section>)}
      {project.moodboard?.length ? <section><h2>Moodboard</h2><div className="case-moodboard">{project.moodboard.map(item => <Media key={item.src} item={item} />)}</div></section> : null}
      {project.palette?.length ? <section><h2>Colour palette</h2><div className="case-swatches">{project.palette.map(color => <div key={color}><div className="case-swatch" style={{ background: color }} /><span className="mono">{color}</span></div>)}</div></section> : null}
      {project.prototypeUrl || project.liveUrl ? <section><h2>Explore</h2><div>{project.prototypeUrl && <p><a href={project.prototypeUrl} target="_blank" rel="noreferrer">Interactive prototype ↗</a></p>}{project.liveUrl && <p><a href={project.liveUrl} target="_blank" rel="noreferrer">Live website ↗</a></p>}</div></section> : null}
      {!project.overview && <section><h2>Taking shape.</h2><p>This concept is {project.status.toLowerCase()}. Research, visuals and outcomes will be added only as the work develops.</p></section>}
    </div>
    {project.gallery?.length ? <div className="case-gallery">{project.gallery.map(item => <Media key={item.src} item={item} />)}</div> : null}
    <Link className="next-project" href={`/work/${next.slug}`}><span className="mono">NEXT PROJECT</span><strong>{next.title} ↗</strong></Link>
  </main>;
}
