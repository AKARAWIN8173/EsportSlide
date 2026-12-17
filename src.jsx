import contactQR from './contact.png'
import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowLeft,ArrowRight,LayoutGrid,Maximize,Minimize,X,BrainCircuit,Users,History,Download,ArrowUpRight} from 'lucide-react'
import '@fontsource/noto-sans-thai/latin-400.css'
import '@fontsource/noto-sans-thai/thai-400.css'
import '@fontsource/noto-sans-thai/thai-600.css'
import '@fontsource/noto-sans-thai/latin-600.css'
import slides from './slides'
import './style.css'

const num=n=>String(n).padStart(2,'0')
const genres=['MOBA','FIGHTING','SPORT','SIM RACING']
const roleArt=['ESPORT PLAYER','TOURNAMENT ORGANIZER','REFEREE','COACH','CASTER']
const roles=slides.map(([tag])=>tag).filter(tag=>roleArt.includes(tag))
const staff=['TEAM MANAGER','HEAD COACH','ASSISTANT COACH','TEAM COORDINATOR']
const last=slides.length-1
const letters = typeof Intl.Segmenter === 'function'
  ? new Intl.Segmenter('th', {granularity:'grapheme'})
  : null

function Reveal({children}) {
  if (!letters) return children
  return <>{Array.from(letters.segment(children), ({segment}, index) =>
    <span className="letter" key={index} style={{'--order':index}}>{segment}</span>
  )}</>
}

function App(){
 const [i,set]=useState(0),[menu,toggle]=useState(false),[full,expand]=useState(false)
 const x=useRef(0)
 const [tag,title,rows,note]=slides[i]
 const overview=tag==='ATHLETE DEVELOPMENT'?['01 / SCHOOL','02 / PROVINCIAL','03 / NATIONAL']:tag==='ESPORTS TEAM'?staff:null
 const roleNumber=roles.indexOf(tag)+1 || staff.indexOf(tag)+1
 function go(n){set(Math.max(0,Math.min(last,n)));toggle(false)}
 function screen(){
 if(document.fullscreenElement) document.exitFullscreen()
 else if(document.fullscreenEnabled) document.documentElement.requestFullscreen().catch(()=>expand(true))
 else expand(!full)
 }
 useEffect(()=>{
 function key(e){
 if(e.key==='Escape'){toggle(false);expand(false)}
 if(e.key.toLowerCase()==='f')screen()
 if(menu)return
 if(['ArrowRight','PageDown',' '].includes(e.key)){e.preventDefault();go(i+1)}
 if(['ArrowLeft','PageUp'].includes(e.key))go(i-1)
 if(e.key==='Home')go(0)
 if(e.key==='End')go(last)
 }
 const sync=()=>expand(!!document.fullscreenElement)
 document.addEventListener('keydown',key)
 document.addEventListener('fullscreenchange',sync)
 return ()=>{document.removeEventListener('keydown',key);document.removeEventListener('fullscreenchange',sync)}
 })
 function btn(label,Icon,click,disabled=false){return <button title={label} aria-label={label} disabled={disabled} onClick={click}><Icon/></button>}
 return <main className={full?'full':''}><section data-page={roleArt.indexOf(tag)+1 || tag} className={menu?'menu':i?'inner':''} onTouchStart={e=>x.current=e.touches[0].clientX} onTouchEnd={e=>{let d=x.current-e.changedTouches[0].clientX;if(!menu&&Math.abs(d)>45)go(i+Math.sign(d))}}>
 {!menu && i>0 && tag!=='CONTACT' && tag!=='TEAM ROLES' && !overview && <figure key={tag} role="img" aria-label={tag==='REGISTRATION' ? 'เจ้าหน้าที่มอบบัตรผู้เข้าแข่งขัน ณ จุดลงทะเบียนอีสปอร์ต' : title}/>}
 <header>ESPORTS <span>ACADEMY</span></header>
 {menu?<article><h2>เลือกสไลด์</h2><aside>{slides.map((s,n)=><button key={n} className={i===n?'active':''} onClick={()=>go(n)}><em>{num(n+1)}</em>{s[1]}</button>)}</aside></article>:
 <article key={i} aria-live="polite">{tag==='CONTACT'?<div className="contact">
 <div><label>CONTACT</label><h2>{rows.slice(0,rows.indexOf('จังหวัด'))}<br/>{rows.slice(rows.indexOf('จังหวัด'))}</h2>
 <p>สแกน QR Code หรือกดที่ภาพเพื่อติดต่อสมาคม</p></div>
 <a href="https://q.me-qr.com/tebn9okn" target="_blank" rel="noopener noreferrer"><img src={contactQR} alt={'QR Code ติดต่อ'+rows}/></a>
 </div>:!i?<><label>{tag}</label><h1 aria-label={title}><Reveal>{title}</Reveal></h1><p>{rows}</p><p>{note}</p></>:<>
 {genres.includes(tag)?<div className="genre"><h2 aria-label={tag}><Reveal>{tag}</Reveal></h2><div className="gameName">{title}</div></div>:<><label>{roleNumber ? num(roleNumber)+' / ':''}{tag}</label><h2 aria-label={title}><Reveal>{title}</Reveal></h2></>}
 {tag==='TEAM ROLES' ? <div className="lineup">{rows.map((row,n)=>{
   const [name,description]=row.split('|')
   return <button key={name} data-page={roleArt.indexOf(roles[n])+1} onClick={()=>go(slides.findIndex(s=>s[0]===roles[n]))} style={{'--n':n}}>
    <figure aria-hidden="true"/><span><em>{num(n+1)}</em>{name}</span>{description}
   </button>
 })}</div> :
 <div>{rows.map((row,n)=>{const [a,b]=row.split('|');if(overview) return <button className="staff" key={a} data-page={overview[n]} style={{"--n":n}} onClick={()=>go(slides.findIndex(s=>s[0]===overview[n]))}><figure aria-hidden="true"><em>{num(n+1)}</em></figure><span>{a}<ArrowUpRight/></span><div>{b}</div></button>;return <div className="row" key={a}><em>{tag==='BENEFITS'?React.createElement([BrainCircuit,Users,History][n]):num(n+1)}</em><span>{a}</span><div>{b}</div></div>})}</div>}
 {tag==='REGISTRATION' && <div className="signup">
 <a download="Esport-registration.txt" href={'data:text/plain;charset=utf-8,'+encodeURIComponent('\uFEFFแบบฟอร์มเตรียมสมัครอีสปอร์ต\r\nรายการแข่งขัน : \r\nเกม : \r\nชื่อผู้สมัครหรือผู้ประสานงานทีม : \r\nชื่อทีม (ถ้ามี) : \r\nรายชื่อผู้เล่น : \r\nช่องทางติดต่อกลับ : \r\n\r\nกรุณาตรวจสอบเงื่อนไขและส่งข้อมูลตามช่องทางที่ผู้จัดกำหนด การกรอกไฟล์นี้ยังไม่ใช่การลงทะเบียน')}><Download/>ดาวน์โหลดแบบฟอร์มสำหรับกรอก</a>
 <button className="contactLink" onClick={()=>go(last)}>ติดต่อสมาคมผ่าน QR Code ↗</button><p>การดาวน์โหลดแบบฟอร์มยังไม่ถือว่าลงทะเบียนแล้ว</p></div>}
 {note&&<small>{note}</small>}</>}</article>}
 <footer>{btn(menu?'ปิดสารบัญ':'เลือกสไลด์',menu?X:LayoutGrid,()=>toggle(!menu))}
 <output>{num(i+1)} <span>/　{slides.length}</span></output>
 <nav>{slides.map((s,n)=><button key={n} title={s[1]} aria-label={s[1]} className={n<=i?'done':''} onClick={()=>go(n)}/>)}</nav>
 {btn('ก่อนหน้า',ArrowLeft,()=>go(i-1),!i)}{btn('ถัดไป',ArrowRight,()=>go(i+1),i===last)}
 {btn('เต็มจอ (F)',full?Minimize:Maximize,screen)}</footer>
 </section></main>
}
createRoot(document.getElementById('root')).render(<App/>)


















