import { useState, useEffect, useRef } from 'react'
import founderPhoto from './founder.jpg'

/* ══════════════════════════════════════════════════════════
   SVG LOGO SYSTEM
   Both components accept color props — render correctly on
   any background: white, cream, dark, or amber.
   Geometry traced directly from the actual Provara brand.
══════════════════════════════════════════════════════════ */

function LogoFull({ height = 28, ink = '#111111', amber = '#c8790a' }) {
  /* ViewBox 1000×160. PROVARA in wide-tracked geometric caps.
     V and A letters use amber; all others use ink. */
  return (
    <svg height={height} viewBox="0 0 1000 160" fill="none"
      xmlns="http://www.w3.org/2000/svg" style={{ display:'block' }}
      role="img" aria-label="Provara">
      {/* P */}
      <path d="M18 18h64c32 0 54 18 54 42s-22 42-54 42H44v40H18V18zm26 22v42h36c17 0 28-9 28-21s-11-21-28-21H44z" fill={ink}/>
      {/* R */}
      <path d="M156 18h62c32 0 52 17 52 41 0 18-10 32-26 38l34 45h-30l-30-41h-36v41h-26V18zm26 22v36h34c16 0 26-8 26-18s-10-18-26-18h-34z" fill={ink}/>
      {/* O */}
      <path d="M334 80c0-36 28-64 68-64s68 28 68 64-28 64-68 64-68-28-68-64zm26 0c0 24 18 40 42 40s42-16 42-40-18-40-42-40-42 16-42 40z" fill={ink}/>
      {/* V — amber */}
      <path d="M490 18l44 124 44-124h-26l-18 54-18-54h-26z" fill={amber}/>
      {/* A — amber */}
      <path d="M596 142l52-124h26l52 124h-27l-10-28h-56l-10 28h-27zm45-50h40l-20-56-20 56z" fill={amber}/>
      {/* R2 */}
      <path d="M748 18h62c32 0 52 17 52 41 0 18-10 32-26 38l34 45h-30l-30-41h-36v41h-26V18zm26 22v36h34c16 0 26-8 26-18s-10-18-26-18h-34z" fill={ink}/>
      {/* A2 */}
      <path d="M876 142l52-124h26l52 124h-27l-10-28h-56l-10 28h-27zm45-50h40l-20-56-20 56z" fill={ink}/>
    </svg>
  )
}

function LogoMono({ size = 48, color = '#c8790a' }) {
  /* VA monogram. ViewBox 180×100.
     Traced from the actual brand mark:
     - V: two clean angled strokes with a wide open base, meeting at bottom
     - A: two strokes meeting at top with crossbar, same stroke weight as V
     Stroke weight ~11px in the 180×100 coordinate space. */
  const s = { display:'block' }
  return (
    <svg width={size * 1.8} height={size} viewBox="0 0 180 100" fill="none"
      xmlns="http://www.w3.org/2000/svg" style={s}
      role="img" aria-label="VA">
      {/* V left leg */}
      <path d="M4 6 L40 94 L52 94 L16 6 Z" fill={color}/>
      {/* V right leg */}
      <path d="M52 94 L64 94 L80 46 L68 46 Z" fill={color}/>
      {/* V bottom point connector */}
      <path d="M40 94 L52 94 L52 82 L40 82 Z" fill={color}/>
      {/* A left leg */}
      <path d="M76 6 L64 46 L76 46 L112 94 L100 94 Z" fill={color}/>
      {/* A right leg */}
      <path d="M100 6 L112 6 L152 94 L140 94 Z" fill={color}/>
      {/* A crossbar */}
      <path d="M80 64 L136 64 L136 74 L80 74 Z" fill={color}/>
      {/* VA join at top */}
      <path d="M68 6 L80 6 L80 18 L68 18 Z" fill={color}/>
    </svg>
  )
}

/* ══════════════════════════════════════════════════════════
   SCROLL REVEAL
══════════════════════════════════════════════════════════ */
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current; if (!el) return
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() } },
      { threshold: 0.08 }
    )
    obs.observe(el); return () => obs.disconnect()
  }, [])
  return ref
}

const PAD = 'clamp(22px,5.5vw,90px)'
const MW  = '1280px'

/* ══════════════════════════════════════════════════════════
   NAVBAR
══════════════════════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn); return () => window.removeEventListener('scroll', fn)
  }, [])
  const links = [['About','#about'],['Services','#services'],['Scheduling','#scheduling'],
                 ['Approach','#approach'],['Leadership','#leadership'],['Contact','#contact']]
  return (
    <header style={{
      position:'fixed',top:0,left:0,right:0,zIndex:200,height:'68px',
      padding:`0 ${PAD}`,display:'flex',alignItems:'center',justifyContent:'space-between',
      background:'rgba(248,246,242,.97)',borderBottom:'1px solid var(--border)',
      backdropFilter:'blur(20px)',
    }}>
      <a href="#" style={{textDecoration:'none'}}>
        <LogoFull height={26} ink="var(--ink)" amber="var(--amber)" />
      </a>
      <nav className="hide-m" style={{display:'flex',gap:'32px'}}>
        {links.map(([l,h]) => <a key={l} href={h} className="nl">{l}</a>)}
      </nav>
      <a href="#contact" className="btn btn-amber hide-m" style={{padding:'10px 22px',fontSize:'10px'}}>
        Schedule Consultation
      </a>
      {/* burger */}
      <button className="show-m" onClick={()=>setOpen(!open)}
        style={{background:'none',border:'none',cursor:'pointer',padding:'8px',flexDirection:'column',gap:'5px'}}
        aria-label="Menu">
        {[0,1,2].map(i=>(
          <span key={i} style={{display:'block',width:'22px',height:'1px',background:'var(--ink)',transition:'all .3s',
            transform:open&&i===0?'rotate(45deg) translate(4px,4px)':open&&i===2?'rotate(-45deg) translate(4px,-4px)':'none',
            opacity:open&&i===1?0:1}} />
        ))}
      </button>
      {open&&(
        <div style={{position:'fixed',inset:0,top:'68px',background:'rgba(248,246,242,.99)',
          display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',gap:'30px',zIndex:199}}>
          {links.map(([l,h])=>(
            <a key={l} href={h} className="nl" style={{fontSize:'16px',letterSpacing:'.18em'}}
               onClick={()=>setOpen(false)}>{l}</a>
          ))}
          <a href="#contact" className="btn btn-amber" onClick={()=>setOpen(false)}>Schedule Consultation</a>
        </div>
      )}
    </header>
  )
}

/* ══════════════════════════════════════════════════════════
   HERO — clean white, editorial, commanding
══════════════════════════════════════════════════════════ */
function Hero() {
  return (
    <section style={{position:'relative',minHeight:'100vh',display:'flex',alignItems:'center',
      background:'var(--cream)',overflow:'hidden'}}>

      {/* Subtle architectural grid */}
      <div style={{position:'absolute',inset:0,pointerEvents:'none',
        backgroundImage:`linear-gradient(rgba(0,0,0,.033) 1px,transparent 1px),
                         linear-gradient(90deg,rgba(0,0,0,.033) 1px,transparent 1px)`,
        backgroundSize:'80px 80px'}} />

      {/* VA watermark — SVG works perfectly on any bg */}
      <div className="vapulse" style={{position:'absolute',right:'-3%',top:'50%',transform:'translateY(-50%)',pointerEvents:'none'}}>
        <LogoMono size={460} color="rgba(200,121,10,.12)" />
      </div>

      {/* Amber left bar */}
      <div style={{position:'absolute',left:0,top:'20%',bottom:'20%',width:'3px',
        background:'linear-gradient(to bottom,transparent,var(--amber) 35%,var(--amber) 65%,transparent)',
        opacity:.4}} />

      {/* Content */}
      <div style={{position:'relative',zIndex:2,padding:`clamp(96px,12vw,136px) ${PAD} 80px`,maxWidth:'860px'}}>

        <div className="ha1" style={{display:'flex',alignItems:'center',gap:'12px',marginBottom:'40px'}}>
          <span style={{display:'block',width:'28px',height:'1px',background:'var(--amber)'}} />
          <span style={{fontFamily:'var(--brand)',fontWeight:400,fontSize:'10px',letterSpacing:'.3em',
            textTransform:'uppercase',color:'var(--muted)'}}>
            Vision Aligned &nbsp;·&nbsp; Value Assured
          </span>
        </div>

        <h1 style={{margin:'0 0 22px'}}>
          <div className="ha2 display" style={{fontSize:'clamp(50px,6.8vw,94px)',color:'var(--ink)'}}>Strategic</div>
          <div className="ha3 display" style={{fontSize:'clamp(50px,6.8vw,94px)',color:'var(--amber)',fontStyle:'italic'}}>Construction</div>
          <div className="ha4 display" style={{fontSize:'clamp(50px,6.8vw,94px)',color:'var(--ink)'}}>Leadership.</div>
        </h1>

        <div className="hline" style={{width:'60px',height:'1px',background:'var(--amber)',marginBottom:'26px'}} />

        <p className="ha5" style={{fontFamily:'var(--brand)',fontWeight:300,
          fontSize:'clamp(15px,1.5vw,18px)',lineHeight:1.9,color:'var(--mid)',
          maxWidth:'500px',marginBottom:'44px'}}>
          Construction management, CPM scheduling, owner's representation,
          and development advisory — for projects that cannot afford failure.
        </p>

        <div className="ha6" style={{display:'flex',gap:'12px',flexWrap:'wrap',marginBottom:'52px'}}>
          <a href="#contact" className="btn btn-amber">Schedule Consultation →</a>
          <a href="#services" className="btn btn-ink">View Services</a>
        </div>

        {/* Vision Aligned / Value Assured badges — pure SVG, no image dependency */}
        <div className="ha6" style={{display:'flex',gap:'32px',alignItems:'flex-start',flexWrap:'wrap'}}>
          {['Vision Aligned','Value Assured'].map(label=>(
            <div key={label} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'8px'}}>
              <LogoMono size={30} color="var(--amber)" />
              <span style={{fontFamily:'var(--brand)',fontWeight:400,fontSize:'9px',
                letterSpacing:'.28em',textTransform:'uppercase',color:'var(--muted)',whiteSpace:'nowrap'}}>
                {label}
              </span>
              <div style={{width:'24px',height:'1px',background:'var(--border2)'}} />
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="sbounce" style={{position:'absolute',bottom:'32px',left:PAD,
        display:'flex',flexDirection:'column',alignItems:'center',gap:'6px'}}>
        <div style={{width:'1px',height:'40px',background:'linear-gradient(to bottom,transparent,var(--muted))'}} />
        <div style={{width:'4px',height:'4px',borderRadius:'50%',background:'var(--muted)'}} />
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   RIBBON
══════════════════════════════════════════════════════════ */
function Ribbon() {
  return (
    <div style={{background:'var(--white)',borderTop:'1px solid var(--border)',borderBottom:'1px solid var(--border)',padding:'14px 0'}}>
      <div style={{maxWidth:MW,margin:'0 auto',padding:`0 ${PAD}`,
        display:'flex',alignItems:'center',justifyContent:'space-between',flexWrap:'wrap',gap:'18px'}}>
        <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
          <LogoMono size={18} color="var(--amber)" />
          <span style={{width:'1px',height:'14px',background:'var(--border2)',display:'block'}} />
          <span style={{fontFamily:'var(--brand)',fontWeight:400,fontSize:'9px',letterSpacing:'.2em',
            textTransform:'uppercase',color:'var(--muted)'}}>Vision Aligned</span>
        </div>
        <div style={{display:'flex',gap:'24px',flexWrap:'wrap'}}>
          {['Construction Management','CPM Scheduling',"Owner's Representation",'Development Advisory'].map((t,i)=>(
            <span key={t} style={{fontFamily:'var(--brand)',fontWeight:400,fontSize:'9px',letterSpacing:'.18em',
              textTransform:'uppercase',color:'var(--muted)',display:'flex',alignItems:'center',gap:'8px'}}>
              {i>0&&<span style={{display:'block',width:'3px',height:'3px',borderRadius:'50%',background:'var(--amber-bd)',flexShrink:0}} />}
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ══════════════════════════════════════════════════════════
   ABOUT
══════════════════════════════════════════════════════════ */
function About() {
  const r1=useReveal(), r2=useReveal()
  return (
    <section id="about" style={{background:'var(--white)',padding:`clamp(80px,9vw,136px) ${PAD}`}}>
      <div style={{maxWidth:MW,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',
        gap:'clamp(44px,7vw,96px)',alignItems:'center'}} className="g2">

        <div ref={r1} className="reveal">
          <span className="lbl">About Provara</span>
          <h2 className="display" style={{fontSize:'clamp(32px,3.6vw,52px)',color:'var(--ink)',marginBottom:'22px'}}>
            Built on precision.<br />
            <em style={{color:'var(--amber)'}}>Delivered with authority.</em>
          </h2>
          <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'16px',lineHeight:2,color:'var(--mid)',marginBottom:'20px'}}>
            Provara was founded to fill the gap between owners who need results
            and construction teams that need direction. We bring owner-side
            leadership, systems thinking, and field-level accountability to
            every engagement — from pre-development through closeout.
          </p>
          <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'16px',lineHeight:2,color:'var(--mid)',marginBottom:'32px'}}>
            Every project benefits from a disciplined framework: rigorous CPM
            scheduling, proactive risk management, and documentation that
            protects the owner at every decision point.
          </p>
          <blockquote style={{padding:'20px 0 20px 20px',borderLeft:'2px solid var(--amber)',
            background:'var(--amber-bg)',paddingRight:'20px'}}>
            <p style={{fontFamily:'var(--serif)',fontStyle:'italic',fontWeight:400,
              fontSize:'clamp(15px,1.4vw,19px)',lineHeight:1.75,color:'var(--charcoal)',margin:0}}>
              "Projects fail in the gaps between responsibility and accountability.
              We close those gaps."
            </p>
          </blockquote>
        </div>

        <div ref={r2} className="reveal d2" style={{display:'flex',flexDirection:'column',gap:'30px'}}>
          {/* Monogram — SVG, no image file, renders on white perfectly */}
          <div style={{position:'relative',display:'inline-block'}}>
            <LogoMono size={100} color="var(--amber)" />
            <div style={{position:'absolute',bottom:'-10px',right:'-10px',
              width:'52px',height:'52px',border:'1px solid var(--amber-bd)'}} />
          </div>

          {/* Credentials */}
          <div style={{width:'100%'}}>
            <div style={{fontFamily:'var(--brand)',fontWeight:400,fontSize:'9px',letterSpacing:'.26em',
              textTransform:'uppercase',color:'var(--muted)',marginBottom:'10px'}}>
              Credentials & Affiliations
            </div>
            {[
              ['PMP', 'Project Management Professional — PMI'],
              ['CCM', 'Certified Construction Manager — CMAA'],
              ['MCM', 'Master of Construction Management — UT Arlington'],
              ['CMAA','Program Chair, South Central Texas Chapter'],
              ['ABET','Program Evaluator — Engineering Accreditation'],
            ].map(([code,desc])=>(
              <div key={code} style={{display:'flex',alignItems:'center',gap:'14px',
                padding:'10px 0',borderBottom:'1px solid var(--border)'}}>
                <div style={{flexShrink:0,width:'42px',height:'26px',
                  border:'1px solid var(--amber-bd)',background:'var(--amber-bg)',
                  display:'flex',alignItems:'center',justifyContent:'center',
                  fontFamily:'var(--brand)',fontWeight:500,fontSize:'9px',letterSpacing:'.1em',color:'var(--amber)'}}>
                  {code}
                </div>
                <span style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'13px',color:'var(--mid)'}}>{desc}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SERVICES
══════════════════════════════════════════════════════════ */
const SVCS = [
  ['01',"Owner's Representation","Independent owner-side advocacy through design, procurement, and construction. Your interests protected at every decision point — not your contractor's."],
  ['02','Construction Management',"Full program oversight from groundbreaking through closeout: contractor coordination, schedule control, quality assurance, and cost management."],
  ['03','Capital Project Advisory',"Strategic guidance on delivery methods, budget structuring, procurement strategy, and risk allocation for major capital investments."],
  ['04','Development Consulting',"Pre-development advisory covering feasibility, entitlement strategy, design management, and delivery planning for ground-up development."],
  ['05','Facilities & Asset Strategy',"Long-range planning, operational readiness, and asset management frameworks that protect the value of built environments over time."],
  ['06','Due Diligence & Risk Oversight',"Independent technical review, project audits, and risk assessments for investors, lenders, and acquirers evaluating construction exposure."],
  ['07','Program Management',"Multi-site, multi-phase oversight with standardized reporting, governance, and controls from a single accountable point of contact."],
  ['08','Contractor Coordination',"Structured RFI and submittal management, interface coordination across trades, and documentation frameworks that prevent disputes."],
]

function Services() {
  const rH=useReveal()
  return (
    <section id="services" style={{background:'var(--pearl)',padding:`clamp(80px,9vw,136px) ${PAD}`}}>
      <div style={{maxWidth:MW,margin:'0 auto'}}>
        <div ref={rH} className="reveal" style={{display:'flex',justifyContent:'space-between',
          alignItems:'flex-end',marginBottom:'56px',flexWrap:'wrap',gap:'20px'}}>
          <div>
            <span className="lbl">What We Do</span>
            <h2 className="display" style={{fontSize:'clamp(30px,3.8vw,56px)',color:'var(--ink)',maxWidth:'420px',margin:0}}>
              Services built for<br /><em style={{color:'var(--amber)'}}>owners who demand more.</em>
            </h2>
          </div>
          <a href="#contact" className="btn btn-amber">Request Consultation →</a>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(280px,1fr))',
          gap:'1px',background:'var(--border)',border:'1px solid var(--border)'}}>
          {SVCS.map(([n,title,body],i)=>{
            const r=useReveal()
            return (
              <div key={n} ref={r} className={`reveal d${Math.min((i%4)+1,5)} card`}>
                <div style={{fontFamily:'var(--serif)',fontStyle:'italic',fontWeight:300,
                  fontSize:'13px',color:'var(--amber)',marginBottom:'14px'}}>{n}</div>
                <h3 style={{fontFamily:'var(--serif)',fontWeight:500,
                  fontSize:'clamp(17px,1.4vw,21px)',color:'var(--ink)',lineHeight:1.3,marginBottom:'12px'}}>{title}</h3>
                <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'14px',lineHeight:1.9,color:'var(--mid)',margin:0}}>{body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SCHEDULING — dark section
══════════════════════════════════════════════════════════ */
const SCHED = [
  ['CPM','CPM Schedule Development',"Baseline schedules built to Critical Path Method standards — activity-sequenced, resource-loaded, and structured to withstand owner, lender, and contractor review."],
  ['P6','Primavera P6 & MS Project',"Expert delivery in both platforms. Schedules your field team can execute on and your PM can defend in any review meeting."],
  ['UPD','Schedule Updates & Maintenance',"Periodic updates with variance analysis, look-ahead windows, and clear narrative reporting — written in plain English, not just Gantt charts."],
  ['DEL','Delay Analysis & Claims Support',"Forensic schedule analysis, time impact assessments, and contemporaneous documentation that protects your position in disputes."],
  ['REC','Recovery Scheduling',"When a project falls behind, we identify critical path bottlenecks, model recovery scenarios, and build executable acceleration plans."],
  ['OWN',"Owner's Schedule Review","Independent audit of contractor-submitted schedules — finding gaps, logic errors, and unrealistic durations before they compound."],
]

function Scheduling() {
  const rH=useReveal()
  return (
    <section id="scheduling" style={{background:'var(--dark)',padding:`clamp(80px,9vw,136px) ${PAD}`}}>
      <div style={{maxWidth:MW,margin:'0 auto'}}>
        <div ref={rH} className="reveal" style={{display:'grid',gridTemplateColumns:'1fr 1fr',
          gap:'clamp(32px,5vw,72px)',alignItems:'end',marginBottom:'72px'}} >
          <div>
            <span className="lbl">Scheduling Services</span>
            <h2 className="display" style={{fontSize:'clamp(30px,3.8vw,56px)',color:'#fff'}}>
              Schedules that<br /><em style={{color:'var(--amber)'}}>survive scrutiny.</em>
            </h2>
          </div>
          <div>
            <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'16px',lineHeight:2,
              color:'rgba(255,255,255,.5)',marginBottom:'28px'}}>
              Most schedules satisfy a contract clause, not manage a project. We build
              CPM schedules that are field-executable, legally defensible, and genuinely
              useful — from bid phase through substantial completion.
            </p>
            <a href="#contact" className="btn btn-amber">Discuss Your Schedule →</a>
          </div>
        </div>

        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(290px,1fr))',
          gap:'1px',background:'rgba(255,255,255,.06)',border:'1px solid rgba(255,255,255,.07)'}}>
          {SCHED.map(([code,title,body],i)=>{
            const r=useReveal()
            return (
              <div key={code} ref={r} className={`reveal d${Math.min((i%3)+1,5)} dcard`}>
                <div style={{display:'inline-flex',alignItems:'center',justifyContent:'center',
                  padding:'3px 9px',border:'1px solid rgba(200,121,10,.35)',background:'rgba(200,121,10,.08)',
                  fontFamily:'var(--brand)',fontWeight:500,fontSize:'9px',letterSpacing:'.18em',
                  color:'var(--amber)',marginBottom:'16px'}}>{code}</div>
                <h3 style={{fontFamily:'var(--serif)',fontWeight:500,fontSize:'clamp(17px,1.4vw,20px)',
                  color:'#fff',lineHeight:1.3,marginBottom:'10px'}}>{title}</h3>
                <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'14px',
                  lineHeight:1.9,color:'rgba(255,255,255,.42)',margin:0}}>{body}</p>
              </div>
            )
          })}
        </div>

        <div ref={useReveal()} className="reveal" style={{marginTop:'2px',padding:'26px 36px',
          background:'rgba(200,121,10,.1)',border:'1px solid rgba(200,121,10,.2)',
          borderTop:'2px solid var(--amber)',display:'flex',alignItems:'center',
          justifyContent:'space-between',flexWrap:'wrap',gap:'20px'}}>
          <p style={{fontFamily:'var(--serif)',fontWeight:400,fontSize:'clamp(15px,1.4vw,18px)',
            color:'rgba(255,255,255,.75)',margin:0,maxWidth:'540px'}}>
            Every schedule includes a written narrative, logic summary, and critical path
            explanation in plain English — not just a Gantt chart.
          </p>
          <a href="#contact" className="btn btn-amber" style={{flexShrink:0}}>Get a Schedule Quote →</a>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   APPROACH
══════════════════════════════════════════════════════════ */
const STEPS=[
  ['01','Align Before You Build',"Every engagement begins with a deep diagnostic — scope, risk, team capability, and owner objectives. Misalignment at the start compounds exponentially through construction."],
  ['02','Build Defensible Systems',"We install the reporting structures, documentation standards, and decision protocols that give owners real-time visibility and legal defensibility throughout execution."],
  ['03','Close the Gaps',"Most projects fail in the white space between contracts. We identify those gaps early and assign ownership before they become disputes or claims."],
  ['04','Deliver With Accountability',"We measure success against your objectives — not industry averages. On-budget, on-schedule, and operationally ready is the standard we hold ourselves to."],
]

function Approach() {
  const rH=useReveal()
  return (
    <section id="approach" style={{background:'var(--white)',padding:`clamp(80px,9vw,136px) ${PAD}`}}>
      <div style={{maxWidth:MW,margin:'0 auto'}}>
        <div ref={rH} className="reveal" style={{marginBottom:'52px'}}>
          <span className="lbl">Our Approach</span>
          <h2 className="display" style={{fontSize:'clamp(30px,3.8vw,56px)',color:'var(--ink)'}}>
            Execution without<br /><em style={{color:'var(--amber)'}}>blind spots.</em>
          </h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(250px,1fr))',
          gap:'1px',background:'var(--border)',border:'1px solid var(--border)'}}>
          {STEPS.map(([n,title,body],i)=>{
            const r=useReveal()
            return (
              <div key={n} ref={r} className={`reveal d${i+1}`}
                style={{padding:'44px 36px',background:'var(--white)',borderTop:'2px solid transparent',
                  transition:'border-color .4s,box-shadow .4s'}}
                onMouseEnter={e=>{e.currentTarget.style.borderTopColor='var(--amber)';e.currentTarget.style.boxShadow='0 4px 24px rgba(200,121,10,.08)'}}
                onMouseLeave={e=>{e.currentTarget.style.borderTopColor='transparent';e.currentTarget.style.boxShadow='none'}}>
                <div style={{fontFamily:'var(--serif)',fontStyle:'italic',fontSize:'44px',fontWeight:300,
                  color:'var(--amber-bd)',lineHeight:1,marginBottom:'16px'}}>{n}</div>
                <h3 style={{fontFamily:'var(--serif)',fontWeight:500,fontSize:'clamp(17px,1.4vw,21px)',
                  color:'var(--ink)',marginBottom:'10px',lineHeight:1.3}}>{title}</h3>
                <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'14px',lineHeight:1.9,color:'var(--mid)',margin:0}}>{body}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   SECTORS
══════════════════════════════════════════════════════════ */
function Sectors() {
  const rH=useReveal()
  const items=['Commercial Construction','Self Storage Development','Capital Projects',
    'Healthcare Facilities','Institutional & Education','Mixed-Use Development',
    'Industrial & Logistics',"Owner's Representation",'Investment Due Diligence','Ground-Up Development']
  return (
    <section style={{background:'var(--pearl)',padding:`clamp(72px,8vw,116px) ${PAD}`}}>
      <div style={{maxWidth:MW,margin:'0 auto'}}>
        <div ref={rH} className="reveal" style={{display:'flex',justifyContent:'space-between',
          alignItems:'flex-end',marginBottom:'40px',flexWrap:'wrap',gap:'20px'}}>
          <div>
            <span className="lbl">Sectors</span>
            <h2 className="display" style={{fontSize:'clamp(28px,3.4vw,48px)',color:'var(--ink)',margin:0}}>Who we serve.</h2>
          </div>
          <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'14px',lineHeight:1.9,
            color:'var(--mid)',maxWidth:'340px',margin:0}}>
            Owners, developers, GCs, subcontractors, and institutional investors across complex project types.
          </p>
        </div>
        <div style={{display:'flex',flexWrap:'wrap',gap:'2px'}}>
          {items.map((s,i)=>{
            const r=useReveal()
            return (
              <div key={s} ref={r} className={`reveal d${(i%5)+1}`}
                style={{padding:'12px 24px',border:'1px solid var(--border)',background:'var(--white)',
                  fontFamily:'var(--serif)',fontWeight:400,fontSize:'clamp(13px,1.1vw,15px)',
                  color:'var(--mid)',transition:'color .3s,border-color .3s,box-shadow .3s',cursor:'default'}}
                onMouseEnter={e=>{e.currentTarget.style.color='var(--ink)';e.currentTarget.style.borderColor='var(--amber-bd)';e.currentTarget.style.boxShadow='0 4px 14px rgba(200,121,10,.1)'}}
                onMouseLeave={e=>{e.currentTarget.style.color='var(--mid)';e.currentTarget.style.borderColor='var(--border)';e.currentTarget.style.boxShadow='none'}}>
                {s}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   LEADERSHIP — processed professional headshot
══════════════════════════════════════════════════════════ */
function Leadership() {
  const r1=useReveal(), r2=useReveal()
  return (
    <section id="leadership" style={{background:'var(--white)',padding:`clamp(80px,9vw,136px) ${PAD}`}}>
      <div style={{maxWidth:MW,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1.15fr',
        gap:'clamp(44px,7vw,96px)',alignItems:'start'}} className="g2">

        {/* Portrait */}
        <div ref={r1} className="reveal">
          <div style={{position:'relative',maxWidth:'400px'}}>
            {/* Amber corner TL */}
            <div style={{position:'absolute',top:'-12px',left:'-12px',zIndex:0,
              width:'68px',height:'68px',border:'2px solid var(--amber)',opacity:.3,pointerEvents:'none'}} />
            {/* Photo */}
            <img
              src={founderPhoto}
              alt="Mithul Yeldandi — Founder, Provara"
              style={{
                position:'relative',zIndex:1,
                width:'100%',
                aspectRatio:'4/5',
                objectFit:'cover',
                objectPosition:'center 8%',
                display:'block',
              }}
            />
            {/* Amber corner BR */}
            <div style={{position:'absolute',bottom:'-12px',right:'-12px',zIndex:2,
              width:'68px',height:'68px',border:'2px solid var(--amber)',opacity:.3,pointerEvents:'none'}} />
            {/* Name plate */}
            <div style={{position:'absolute',bottom:0,left:0,right:0,zIndex:3,
              background:'linear-gradient(to top,rgba(10,10,10,.9) 0%,rgba(10,10,10,.3) 60%,transparent 100%)',
              padding:'52px 20px 18px'}}>
              <div style={{fontFamily:'var(--brand)',fontWeight:500,fontSize:'19px',
                color:'#fff',letterSpacing:'.04em'}}>Mithul Yeldandi</div>
              <div style={{fontFamily:'var(--brand)',fontWeight:400,fontSize:'10px',
                letterSpacing:'.18em',textTransform:'uppercase',color:'var(--amber)',marginTop:'3px'}}>
                Founder & Principal · PMP · CCM
              </div>
            </div>
          </div>
        </div>

        {/* Bio */}
        <div ref={r2} className="reveal d2">
          <span className="lbl">Leadership</span>
          <h2 className="display" style={{fontSize:'clamp(28px,3vw,44px)',color:'var(--ink)',marginBottom:'6px'}}>
            Mithul Yeldandi
          </h2>
          <div style={{fontFamily:'var(--serif)',fontStyle:'italic',fontSize:'16px',
            color:'var(--amber)',letterSpacing:'.04em',marginBottom:'28px'}}>
            Founder & Principal · Owner's Representative
          </div>

          <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'15px',lineHeight:2,color:'var(--mid)',marginBottom:'18px'}}>
            Mithul Yeldandi founded Provara with a clear conviction: owners deserve the
            same caliber of strategic construction leadership that major institutions
            take for granted. His career has been built at the intersection of owner
            representation, capital project delivery, and construction management —
            giving him a practitioner's depth that few advisors can match.
          </p>
          <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'15px',lineHeight:2,color:'var(--mid)',marginBottom:'18px'}}>
            He has led construction and facilities operations at the director level for
            complex real estate portfolios, managed projects for one of the nation's
            top-ranked ENR general contractors, and completed graduate study in
            construction management at the University of Texas at Arlington.
          </p>
          <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'15px',lineHeight:2,color:'var(--mid)',marginBottom:'36px'}}>
            Beyond client work, Mithul serves as Program Chair for the CMAA South
            Central Texas Chapter and as a Program Evaluator for ABET — actively
            investing in the next generation of construction management professionals.
          </p>

          {/* Timeline */}
          <div style={{display:'flex',flexDirection:'column'}}>
            {[
              ['Foundation', 'Owner-side construction leadership · Capital program delivery'],
              ['Credentials','PMP · CCM · Master of Construction Management'],
              ['Scheduling', 'CPM · Primavera P6 · Delay Analysis · Claims Support'],
              ['Industry',   'Program Chair, CMAA South/Central Texas · ABET Evaluator'],
              ['Sectors',    'Commercial · Self Storage · Healthcare · Facilities'],
              ['Location',   'San Antonio, TX · Multi-state project leadership'],
            ].map(([lbl,detail],i)=>(
              <div key={lbl} style={{display:'flex',gap:'16px',padding:'11px 0',
                borderTop:i===0?'1px solid var(--border)':'none',borderBottom:'1px solid var(--border)'}}>
                <div style={{fontFamily:'var(--brand)',fontWeight:500,fontSize:'9px',
                  letterSpacing:'.2em',textTransform:'uppercase',color:'var(--amber)',
                  minWidth:'80px',paddingTop:'2px',flexShrink:0}}>{lbl}</div>
                <div style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'13px',color:'var(--mid)'}}>{detail}</div>
              </div>
            ))}
          </div>

          <blockquote style={{marginTop:'30px',padding:'18px 0 18px 18px',
            borderLeft:'2px solid var(--amber)',background:'var(--amber-bg)',paddingRight:'18px'}}>
            <p style={{fontFamily:'var(--serif)',fontStyle:'italic',fontWeight:400,
              fontSize:'17px',lineHeight:1.75,color:'var(--charcoal)',margin:0}}>
              "Projects fail in the gaps between responsibility and accountability. We close those gaps."
            </p>
            <div style={{fontFamily:'var(--brand)',fontWeight:400,fontSize:'10px',
              letterSpacing:'.14em',textTransform:'uppercase',color:'var(--muted)',marginTop:'8px'}}>
              — Mithul Yeldandi, Founder
            </div>
          </blockquote>
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   INSIGHTS
══════════════════════════════════════════════════════════ */
const INSIGHTS=[
  ['Scheduling',"Why Most Construction Schedules Fail Before They Start","The baseline schedule is the most important document on a construction project — and the most commonly misused. What owners should demand from day one."],
  ['Owner Advisory',"Why Most Owners Lose Control Before Construction Starts","The decisions made in pre-development determine 80% of project outcomes. Most owners discover this only when change orders begin to arrive."],
  ['Risk Management',"The Gap Between Contract and Execution","A well-written contract does not guarantee a well-managed project. Understanding where accountability actually lives is the real work."],
]

function Insights() {
  const rH=useReveal()
  return (
    <section style={{background:'var(--pearl)',padding:`clamp(80px,9vw,136px) ${PAD}`}}>
      <div style={{maxWidth:MW,margin:'0 auto'}}>
        <div ref={rH} className="reveal" style={{marginBottom:'52px'}}>
          <span className="lbl">Insights</span>
          <h2 className="display" style={{fontSize:'clamp(28px,3.4vw,48px)',color:'var(--ink)',margin:0}}>Thinking out loud.</h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(290px,1fr))',
          gap:'1px',background:'var(--border)',border:'1px solid var(--border)'}}>
          {INSIGHTS.map(([tag,title,excerpt],i)=>{
            const r=useReveal()
            return (
              <div key={title} ref={r} className={`reveal d${i+1}`}
                style={{padding:'40px 36px',background:'var(--white)',borderTop:'2px solid transparent',
                  transition:'border-color .35s,box-shadow .35s',cursor:'pointer'}}
                onMouseEnter={e=>{e.currentTarget.style.borderTopColor='var(--amber)';e.currentTarget.style.boxShadow='0 8px 28px rgba(200,121,10,.1)'}}
                onMouseLeave={e=>{e.currentTarget.style.borderTopColor='transparent';e.currentTarget.style.boxShadow='none'}}>
                <div style={{display:'inline-block',padding:'3px 9px',border:'1px solid var(--amber-bd)',
                  background:'var(--amber-bg)',fontFamily:'var(--brand)',fontWeight:400,fontSize:'9px',
                  letterSpacing:'.2em',textTransform:'uppercase',color:'var(--amber)',marginBottom:'16px'}}>{tag}</div>
                <h3 style={{fontFamily:'var(--serif)',fontWeight:500,fontSize:'clamp(17px,1.4vw,21px)',
                  color:'var(--ink)',lineHeight:1.35,marginBottom:'10px'}}>{title}</h3>
                <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'14px',lineHeight:1.9,
                  color:'var(--mid)',margin:'0 0 22px'}}>{excerpt}</p>
                <div style={{fontFamily:'var(--brand)',fontWeight:500,fontSize:'10px',
                  letterSpacing:'.16em',textTransform:'uppercase',color:'var(--amber)'}}>Read Article →</div>
              </div>
            )
          })}
        </div>
        <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'11px',color:'var(--muted)',
          marginTop:'12px',fontStyle:'italic'}}>
          Placeholder articles — replace with published content before launch.
        </p>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   CONTACT
══════════════════════════════════════════════════════════ */
function Contact() {
  const r1=useReveal(), r2=useReveal()
  const [form,setForm]=useState({name:'',company:'',service:'',message:''})
  const [sent,setSent]=useState(false)

  const submit=e=>{
    e.preventDefault()
    const sub=encodeURIComponent(`Provara Inquiry — ${form.name}${form.company?' · '+form.company:''}`)
    const body=encodeURIComponent(`Name: ${form.name}\nCompany: ${form.company}\nService: ${form.service}\n\n${form.message}`)
    window.open(`mailto:info@provarausa.com?subject=${sub}&body=${body}`)
    setSent(true)
  }

  const fi={width:'100%',background:'rgba(255,255,255,.06)',border:'1px solid rgba(255,255,255,.1)',
    padding:'12px 14px',fontFamily:'var(--brand)',fontWeight:300,fontSize:'14px',
    color:'#fff',outline:'none',transition:'border-color .3s'}
  const lb={fontFamily:'var(--brand)',fontWeight:400,fontSize:'9px',letterSpacing:'.22em',
    textTransform:'uppercase',color:'rgba(255,255,255,.35)',display:'block',marginBottom:'7px'}

  return (
    <section id="contact" style={{background:'var(--dark)',padding:`clamp(80px,9vw,136px) ${PAD}`}}>
      <div style={{maxWidth:MW,margin:'0 auto',display:'grid',gridTemplateColumns:'1fr 1fr',
        gap:'clamp(44px,7vw,96px)',alignItems:'start'}} className="g2">

        <div ref={r1} className="reveal">
          <span className="lbl">Contact</span>
          <h2 className="display" style={{fontSize:'clamp(32px,4vw,58px)',color:'#fff',marginBottom:'20px'}}>
            Bring control<br />back to the<br /><em style={{color:'var(--amber)'}}>project.</em>
          </h2>
          <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'15px',lineHeight:2,
            color:'rgba(255,255,255,.42)',marginBottom:'40px'}}>
            Tell us about your project. We respond within one business day
            with an honest assessment of where we can add value.
          </p>

          <div style={{marginBottom:'28px'}}>
            <div style={{fontFamily:'var(--brand)',fontWeight:400,fontSize:'9px',letterSpacing:'.24em',
              textTransform:'uppercase',color:'var(--amber)',marginBottom:'6px'}}>Email</div>
            <a href="mailto:info@provarausa.com"
              style={{fontFamily:'var(--serif)',fontWeight:400,fontSize:'18px',
                color:'rgba(255,255,255,.75)',textDecoration:'none',transition:'color .3s'}}
              onMouseEnter={e=>e.currentTarget.style.color='var(--amber)'}
              onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,.75)'}>
              info@provarausa.com
            </a>
          </div>

          {/* VA + tagline on dark bg — SVG renders perfectly */}
          <div style={{marginTop:'36px',padding:'20px',border:'1px solid rgba(200,121,10,.2)',
            background:'rgba(200,121,10,.06)',display:'flex',flexDirection:'column',gap:'12px'}}>
            <LogoMono size={26} color="var(--amber)" />
            <div style={{fontFamily:'var(--serif)',fontStyle:'italic',fontWeight:300,
              fontSize:'16px',color:'rgba(255,255,255,.6)',lineHeight:1.7}}>
              Vision Aligned.<br /><span style={{color:'var(--amber)'}}>Value Assured.</span>
            </div>
          </div>
        </div>

        <div ref={r2} className="reveal d2">
          {sent?(
            <div style={{padding:'48px 36px',textAlign:'center',
              border:'1px solid rgba(200,121,10,.25)',background:'rgba(200,121,10,.06)'}}>
              <div style={{marginBottom:'16px',display:'flex',justifyContent:'center'}}>
                <LogoMono size={28} color="var(--amber)" />
              </div>
              <h3 style={{fontFamily:'var(--serif)',fontWeight:400,fontSize:'26px',color:'#fff',marginBottom:'10px'}}>Email draft ready.</h3>
              <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'14px',color:'rgba(255,255,255,.38)',marginBottom:'20px'}}>
                Your email client has opened. Send when ready — we respond within one business day.
              </p>
              <button onClick={()=>setSent(false)} style={{...fi,width:'auto',padding:'10px 22px',cursor:'pointer'}}>
                Send another inquiry
              </button>
            </div>
          ):(
            <form onSubmit={submit} style={{display:'flex',flexDirection:'column',gap:'13px'}}>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'13px'}}>
                <div>
                  <label style={lb}>Name *</label>
                  <input required type="text" placeholder="Jane Smith" value={form.name}
                    onChange={e=>setForm({...form,name:e.target.value})} style={fi}
                    onFocus={e=>e.target.style.borderColor='var(--amber)'}
                    onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.1)'} />
                </div>
                <div>
                  <label style={lb}>Company</label>
                  <input type="text" placeholder="Organization" value={form.company}
                    onChange={e=>setForm({...form,company:e.target.value})} style={fi}
                    onFocus={e=>e.target.style.borderColor='var(--amber)'}
                    onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.1)'} />
                </div>
              </div>
              <div>
                <label style={lb}>Service Interest</label>
                <select value={form.service} onChange={e=>setForm({...form,service:e.target.value})}
                  style={{...fi,appearance:'none',cursor:'pointer'}}
                  onFocus={e=>e.target.style.borderColor='var(--amber)'}
                  onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.1)'}>
                  <option value="">Select a service...</option>
                  <option>CPM Scheduling</option>
                  <option>Owner's Representation</option>
                  <option>Construction Management</option>
                  <option>Capital Project Advisory</option>
                  <option>Development Consulting</option>
                  <option>Due Diligence &amp; Risk Oversight</option>
                  <option>Program Management</option>
                  <option>Delay Analysis &amp; Claims</option>
                  <option>Other / Multiple</option>
                </select>
              </div>
              <div>
                <label style={lb}>Project Description *</label>
                <textarea required rows={6}
                  placeholder="Tell us about your project, timeline, and where you need support..."
                  value={form.message} onChange={e=>setForm({...form,message:e.target.value})}
                  style={{...fi,resize:'vertical',minHeight:'130px'}}
                  onFocus={e=>e.target.style.borderColor='var(--amber)'}
                  onBlur={e=>e.target.style.borderColor='rgba(255,255,255,.1)'} />
              </div>
              <button type="submit" className="btn btn-amber"
                style={{width:'100%',justifyContent:'center',padding:'15px 36px'}}>
                Send Inquiry →
              </button>
              <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'11px',
                color:'rgba(255,255,255,.22)',textAlign:'center'}}>
                Opens your email client · We respond within one business day
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

/* ══════════════════════════════════════════════════════════
   FOOTER
══════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer style={{background:'var(--dark2)',borderTop:'1px solid rgba(255,255,255,.06)',
      padding:`clamp(44px,5vw,72px) ${PAD} 36px`}}>
      <div style={{maxWidth:MW,margin:'0 auto'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start',
          flexWrap:'wrap',gap:'44px',marginBottom:'48px'}}>
          <div>
            {/* Full logo SVG — white ink + amber on dark */}
            <LogoFull height={22} ink="rgba(255,255,255,.7)" amber="var(--amber)" />
            <p style={{fontFamily:'var(--serif)',fontStyle:'italic',fontWeight:300,fontSize:'14px',
              color:'rgba(255,255,255,.28)',maxWidth:'180px',lineHeight:1.7,marginTop:'10px'}}>
              Vision Aligned.<br />Value Assured.
            </p>
            <div style={{marginTop:'14px',fontFamily:'var(--brand)',fontWeight:300,fontSize:'12px',
              color:'rgba(255,255,255,.22)',lineHeight:1.7}}>
              San Antonio, Texas<br />info@provarausa.com
            </div>
          </div>
          <div style={{display:'flex',gap:'clamp(28px,4vw,60px)',flexWrap:'wrap'}}>
            {[
              {h:'Company',items:[['About','#about'],['Leadership','#leadership'],['Our Approach','#approach'],['Insights','#']]},
              {h:'Services',items:[['CPM Scheduling','#scheduling'],["Owner's Rep",'#services'],['Construction Mgmt','#services'],['Capital Advisory','#services'],['Due Diligence','#services']]},
              {h:'Connect',items:[['info@provarausa.com','mailto:info@provarausa.com'],['LinkedIn →','https://www.linkedin.com/in/yeldandi/'],['Schedule a Call','#contact']]},
            ].map(col=>(
              <div key={col.h}>
                <div style={{fontFamily:'var(--brand)',fontWeight:400,fontSize:'9px',letterSpacing:'.26em',
                  textTransform:'uppercase',color:'var(--amber)',marginBottom:'14px'}}>{col.h}</div>
                {col.items.map(([lbl,href])=>(
                  <a key={lbl} href={href}
                    style={{display:'block',fontFamily:'var(--brand)',fontWeight:300,fontSize:'13px',
                      color:'rgba(255,255,255,.28)',textDecoration:'none',marginBottom:'9px',transition:'color .3s'}}
                    onMouseEnter={e=>e.currentTarget.style.color='rgba(255,255,255,.8)'}
                    onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,.28)'}
                    {...(href.startsWith('http')?{target:'_blank',rel:'noopener noreferrer'}:{})}>
                    {lbl}
                  </a>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div style={{borderTop:'1px solid rgba(255,255,255,.06)',paddingTop:'20px',
          display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:'14px'}}>
          <p style={{fontFamily:'var(--brand)',fontWeight:300,fontSize:'11px',color:'rgba(255,255,255,.18)',margin:0}}>
            © {new Date().getFullYear()} Provara. All rights reserved.
          </p>
          <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
            <LogoMono size={12} color="rgba(200,121,10,.45)" />
            <span style={{fontFamily:'var(--brand)',fontWeight:400,fontSize:'9px',letterSpacing:'.2em',
              textTransform:'uppercase',color:'rgba(255,255,255,.18)'}}>
              Vision Aligned · Value Assured
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ══════════════════════════════════════════════════════════
   APP ROOT
══════════════════════════════════════════════════════════ */
export default function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Ribbon />
      <About />
      <Services />
      <Scheduling />
      <Approach />
      <Sectors />
      <Leadership />
      <Insights />
      <Contact />
      <Footer />
      <style>{`select option{background:#1a1a1a;color:#e8e4df;}`}</style>
    </>
  )
}
