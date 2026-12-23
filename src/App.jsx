import {lazy,Suspense,useEffect,useState} from 'react';import gsap from 'gsap';import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {Menu,Sun,Moon,Download} from 'lucide-react';import {projects,skills,edu} from './data'
const Scene=lazy(()=>import('./three/Scene'));gsap.registerPlugin(ScrollTrigger)
const nav=['Home','About','Projects','Skills','Education','Achievements','Contact']
const cv='resume/Ganji_Hem_Kamal_Resume.pdf',mail='hemkamalganji@gmail.com'
const Links=()=><><a className="btn" href="https://github.com/hemkamalganji" target="_blank" rel="noreferrer">GitHub</a><a className="btn" href="https://linkedin.com/in/hemkamal" target="_blank" rel="noreferrer">LinkedIn</a></>
const Resume=()=><a className="btn" href={cv} download><Download size={18}/>Download Resume</a>
export default function App(){
 const [light,setLight]=useState(()=>{try{return localStorage.theme==='light'}catch{return false}}),[open,setOpen]=useState(false)
 useEffect(()=>{document.documentElement.classList.toggle('light',light);try{localStorage.theme=light?'light':'dark'}catch{}},[light])
 useEffect(()=>{const m=gsap.matchMedia();m.add('(prefers-reduced-motion: no-preference)',()=>{gsap.from('.hero>*',{y:24,opacity:0,stagger:.1})
  gsap.utils.toArray('.rise').forEach(e=>gsap.from(e,{y:30,opacity:0,scrollTrigger:{trigger:e,start:'top 90%'}}))});return()=>m.revert()},[])
 const send=e=>{e.preventDefault();const f=new FormData(e.target);location.href=`mailto:${mail}?subject=${encodeURIComponent(f.get('subject'))}&body=${encodeURIComponent(f.get('message')+'\n\n'+f.get('name')+' ('+f.get('email')+')')}`}
 return <>
 <header className="sticky top-0 z-10 border-b border-(--line) bg-(--bg)/85 backdrop-blur"><div className="max-w-6xl mx-auto px-5 py-3 flex items-center gap-4">
  <b className="mr-auto">Hem Kamal</b>
  <nav className={`${open?'flex':'hidden'} lg:flex absolute lg:static top-full inset-x-0 flex-col lg:flex-row gap-4 p-4 lg:p-0 bg-(--bg) lg:bg-transparent text-sm`}>{nav.map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>setOpen(false)} style={{color:'var(--fg)'}}>{n}</a>)}<a href={cv} download>Download Resume</a></nav>
  <button aria-label="Switch theme" onClick={()=>setLight(!light)}>{light?<Moon/>:<Sun/>}</button><button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}><Menu/></button></div></header>
 <main>
 <section id="home" className="grid md:grid-cols-2 gap-8 items-center min-h-[85vh]">
  <div className="hero space-y-5"><p className="text-xl">Hi, I'm Hem Kamal Ganji</p><h1 className="text-4xl md:text-5xl leading-tight">AI &amp; ML Enthusiast | Aspiring AI Engineer</h1>
  <p className="mut">M.Tech Artificial Intelligence and Data Science student passionate about Machine Learning, Deep Learning, and building intelligent AI-powered solutions.</p>
  <div className="flex flex-wrap gap-3"><a className="btn p" href="#projects">View My Projects</a><Resume/><Links/></div></div>
  <div className="relative h-96 md:h-[30rem]"><div className="absolute inset-0"><Suspense fallback={null}><Scene/></Suspense></div>
  <img src="images/profile1.jpg" alt="Hem Kamal Ganji" className="absolute inset-0 m-auto w-44 h-44 md:w-56 md:h-56 object-cover !rounded-full border-4 border-(--b)"/></div></section>
 <section id="about"><h2>About me</h2><p className="mut max-w-2xl mb-6">I am an M.Tech Artificial Intelligence and Data Science student at Mahindra University, based in Hyderabad. I am interested in research that applies to real problems.</p>
  <div className="flex flex-wrap gap-3">{['Artificial Intelligence','Machine Learning','Deep Learning','Computer Vision','Multimodal AI','Generative AI'].map(x=><span key={x} className="card rise !py-3">{x}</span>)}</div></section>
 <section id="projects"><h2>Projects</h2><div className="space-y-8">{projects.map(p=><article key={p.title} className="card rise space-y-4"><h3>{p.title}</h3><p className="mut text-sm">{p.cat}</p>
  <p>{p.rows[0][1]}</p><ol className="flex flex-wrap gap-2 text-sm" aria-label="Model pipeline">{p.flow.map((s,i)=><li key={s} className="border border-(--a) rounded-lg px-3 py-2">{i+1}. {s}</li>)}</ol>
  <details onToggle={()=>ScrollTrigger.refresh()}><summary>View details</summary><dl className="mt-4 space-y-3">{p.rows.map(([k,v])=><div key={k}><dt className="font-semibold">{k}</dt><dd className="mut">{v}</dd></div>)}</dl>
  <div className="grid md:grid-cols-2 gap-4 mt-4">{p.img.map(i=><img key={i} loading="lazy" src={`images/${i}.webp`} alt={i==='talk'?'Presenting at PCDS 2026':i==='isl-cm'?'ResNet-50 confusion matrix':'Model comparison chart'}/>)}</div></details></article>)}</div></section>
 <section id="skills"><h2>Technical skills</h2><div className="grid sm:grid-cols-2 gap-4">{Object.entries(skills).map(([k,v])=><div key={k} className="card rise"><h3 className="mb-3">{k}</h3><ul className="flex flex-wrap gap-2">{v.map(s=><li key={s} className="btn !cursor-default text-sm">{s}</li>)}</ul></div>)}</div></section>
 <section id="education"><h2>Education</h2><ol className="border-l-2 border-(--b) pl-6 space-y-7">{edu.map(([y,d,s])=><li key={d} className="rise"><p className="text-sm text-(--a)">{y}</p><h3>{d}</h3><p className="mut">{s}</p></li>)}</ol></section>
 <section id="achievements"><h2>Achievements and certifications</h2><div className="grid sm:grid-cols-2 gap-4">{[['Paper presentation, PCDS 2026','Singapore, November 16–18, 2026','pcds'],['Blockchain and Its Applications','NPTEL, 12-week course, Jan–Apr 2026','nptel']].map(([t,d,f])=><div key={f} className="card rise"><h3>{t}</h3><p className="mut mb-2">{d}</p><a href={`certificates/${f}.pdf`} target="_blank">View certificate</a></div>)}</div>
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">{['award','group','team'].map(i=><img key={i} loading="lazy" src={`images/${i}.webp`} alt={`PCDS 2026 conference: ${i}`} className="rise"/>)}</div></section>
 <section id="contact"><h2>Contact</h2><form onSubmit={send} className="card space-y-3 max-w-xl">{['name','email','subject'].map(n=><input key={n} name={n} type={n==='email'?'email':'text'} required placeholder={n[0].toUpperCase()+n.slice(1)} aria-label={n}/>)}<textarea name="message" rows="4" required placeholder="Message" aria-label="Message"/>
  <button className="btn p">Send Message</button><p className="mut text-sm">This opens your email app with the message filled in. Press send there to deliver it.</p></form>
  <div className="flex flex-wrap gap-3 mt-5"><a className="btn" href={'mailto:'+mail}>{mail}</a><Links/></div></section>
 </main></>}
