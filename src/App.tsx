import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import { agriculture, categories, chapters, evolution, locorum, pillars, strengths } from './slides'

const icons = {
  left: 'M19 12H5m7 7-7-7 7-7',
  right: 'M5 12h14m-7-7 7 7-7 7',
  down: 'm6 9 6 6 6-6',
  grid: 'M4 4h6v6H4zm10 0h6v6h-6zM4 14h6v6H4zm10 0h6v6h-6z',
  expand: 'M8 4H4v4m12-4h4v4M4 16v4h4m12-4v4h-4',
  close: 'm6 6 12 12M18 6 6 18',
  external: 'M13 5h6v6m0-6-8 8m7 0v6H5V6h6',
  mouse: 'M12 8v3M6 10a6 6 0 0 1 12 0v5a6 6 0 0 1-12 0Z',
  layers: 'm12 3 9 5-9 5-9-5zm-9 9 9 5 9-5M3 16l9 5 9-5',
  database: 'M20 6c0 1.7-3.6 3-8 3S4 7.7 4 6s3.6-3 8-3 8 1.3 8 3ZM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3',
  cpu: 'M6 6h12v12H6zm3 3h6v6H9zM9 3v3m6-3v3M9 18v3m6-3v3M3 9h3m-3 6h3m12-6h3m-3 6h3',
  plus: 'M12 5v14M5 12h14',
}

function Icon({ name, size = 19 }: { name: keyof typeof icons; size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>
}

const number = (i: number) => String(i).padStart(2, '0')

const assets = import.meta.glob('/src/assets/**/*', {
  eager: true,
  query: '?url',
  import: 'default'
}) as Record<string, string>;

const asset = (name: string) => {
  const path = `/src/assets/${name}`;
  const result = assets[path];

  if (!result) {
    console.error(`Asset non trovato: ${path}`);
    console.log('Asset disponibili:', Object.keys(assets));
    return '';
  }

  return result;
};


const easeButton = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold transition-colors'
const secondary = `${easeButton} border border-line bg-panel text-ink hover:border-violet/60 hover:bg-raised`
const primary = `${easeButton} bg-violet text-[#120a25] hover:bg-[#d3bbff]`

function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return <div className={`animate-enter ${className}`} style={{ animationDelay: `${delay}ms` }}>{children}</div>
}

function Visual({ name, alt, className = '', fit = 'object-cover' }: { name: string; alt: string; className?: string; fit?: string }) {
  const [failed, setFailed] = useState(false)
  return <div className={`relative isolate overflow-hidden bg-[#181930] ${className}`}>
    {failed ? <div className="grid h-full min-h-32 place-content-center gap-2 p-4 text-center text-sm text-muted"><span className="mx-auto"><Icon name="layers" /></span>Immagine non disponibile</div>
      : <img src={asset(`${name}.webp`)} alt={alt} onError={() => setFailed(true)} draggable={false} className={`h-full w-full ${fit}`} />}
  </div>
}

function HeroArt() {
  return <svg aria-hidden="true" viewBox="0 0 700 680" preserveAspectRatio="xMidYMid slice" className="pointer-events-none absolute inset-0 h-full w-full text-violet">
    <defs>
      <radialGradient id="orb"><stop stopColor="#a079ff" stopOpacity="0.23"/><stop offset="1" stopColor="#a079ff" stopOpacity="0"/></radialGradient>
      <linearGradient id="ring" x2="1" y2="1"><stop stopColor="#7244ff" stopOpacity="0.15"/><stop offset=".5" stopColor="#d2b2ff"/><stop offset="1" stopColor="#9460ff" stopOpacity="0.25"/></linearGradient>
      <pattern id="tech-grid" width="38" height="38" patternUnits="userSpaceOnUse"><path d="M38 0H0v38" fill="none" stroke="#b39fee" strokeOpacity=".12" /></pattern>
    </defs>
    <path fill="url(#tech-grid)" d="M70 0h630v680H70z" opacity=".55"/>
    <circle cx="406" cy="329" r="245" fill="url(#orb)"/>
    <g transform="translate(406 325)">
      <circle r="195" fill="none" stroke="#a986ff" strokeOpacity=".24" strokeDasharray="3 8"/>
      <circle r="160" fill="none" stroke="#b693ff" strokeOpacity=".22"/>
      <g className="origin-center animate-orbit" style={{ transformBox: 'fill-box' }}>
        <circle r="176" fill="none" stroke="url(#ring)" strokeDasharray="220 885" strokeLinecap="round"/>
        <circle r="176" fill="none" stroke="#bc9bff" strokeOpacity=".45" strokeDasharray="115 990" transform="rotate(155)"/>
        <circle cx="176" r="4" fill="#e1caff" className="drop-shadow-[0_0_8px_#b98bff]"/>
        <circle cx="-176" r="2.5" fill="#be99ff"/>
      </g>
      <path d="M-214 0h20m388 0h20M0-215v20m0 390v20" stroke="#c3a6ff" strokeOpacity=".6"/>
    </g>
    <path d="M466 177h65l42-42h72M274 448h-46l-45 45H97m453-77h54l30 30h38" fill="none" stroke="#bd9ffb" strokeOpacity=".48"/>
    <g fill="#c6a5ff"><circle cx="645" cy="135" r="3"/><circle cx="97" cy="493" r="3"/><circle cx="672" cy="446" r="3"/></g>
  </svg>
}

function Cover({ next }: { next: () => void }) {
  return <div className="relative isolate flex min-h-full flex-col justify-center overflow-hidden px-6 py-16 sm:px-11 lg:px-[clamp(2.5rem,5.4vw,6rem)]">
    <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_55%,#2b1e48_0%,#131426_52%,#10111b_78%)]" />
    <div className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full sm:w-[75%]">
      <Visual name="chip" alt="" className="absolute inset-0 h-full w-full opacity-60 sm:opacity-90 [mask-image:linear-gradient(to_right,transparent,black_38%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#10111c_0%,#11111ed8_18%,#23133c39_66%,#1b11234d_100%)]" />
      <HeroArt />
      <div className="absolute inset-0 bg-[linear-gradient(0deg,#11111e_0%,transparent_32%,transparent_72%,#11111d70_100%)]" />
    </div>
    <div className="relative max-w-lg">
      <Reveal><div className="mb-7 flex items-center gap-3 font-mono text-xs font-semibold tracking-[.2em] text-violet"><span className="h-px w-7 bg-violet" /> PRESENTAZIONE AZIENDALE</div></Reveal>
      <Reveal delay={90}><h1 id="slide-title" tabIndex={-1} className="text-[clamp(4.2rem,8.25vw,9.5rem)] font-semibold leading-[.89] tracking-[-.075em] text-[#f8f6ff]">Expleo<br/><span className="bg-linear-to-r from-[#e6d1ff] to-[#ad83ff] bg-clip-text text-transparent">Italia.</span></h1></Reveal>
      <Reveal delay={210}><p className="mt-7 max-w-xs text-base leading-relaxed text-[#d1cee2] sm:text-lg text-white">Intelligenza artificiale, dati<br className="hidden sm:block"/> e innovazione tecnologica.</p></Reveal>
      <Reveal delay={320} className="mt-9"><button onClick={next} className={`${primary} min-h-12 gap-4 px-5 shadow-[0_6px_32px_#a977ff33]`}>Inizia la presentazione <Icon name="right" size={17}/></button></Reveal>
    </div>
    <div aria-hidden="true" className="pointer-events-none absolute right-6 bottom-7 hidden items-center gap-2 font-mono text-xs tracking-[.17em] text-[#dfcfff] sm:flex"><span className="size-1.5 rounded-full bg-violet shadow-[0_0_12px_#b482ff]"/> EXPLEO ITALIA <span className="text-violet">/</span> 01</div>
  </div>
}

function Header({ index, intro, children }: { index: number; intro?: string; children?: ReactNode }) {
  return <Reveal>
    <p className="mb-3 flex items-center gap-3 font-mono text-xs font-semibold tracking-[.17em] text-violet"><span className="h-px w-6 bg-violet"/>{number(index + 1)} / {chapters[index][0].toUpperCase()}</p>
    <h1 id="slide-title" tabIndex={-1} className="max-w-4xl text-[clamp(2rem,4vw,4.5rem)] leading-[1.02] font-semibold tracking-[-.054em] text-ink">{children || chapters[index][1]}</h1>
    {intro && <p className="mt-4 max-w-3xl text-[clamp(.95rem,1.3vw,1.15rem)] leading-relaxed text-muted">{intro}</p>}
  </Reveal>
}

function Cards({ entries, className = 'sm:grid-cols-2' }: { entries: ReadonlyArray<readonly [string, ...string[]]> | string[][]; className?: string }) {
  return <div className={`grid gap-3 ${className}`}>{entries.map(([title, ...body], i) => <Reveal key={title} delay={100 + i * 65} className="h-full rounded-xl border border-line bg-panel p-4 sm:p-5">
    <h2 className="mb-2 text-base font-semibold text-ink">{title}</h2>
    {body.map(text => <p key={text} className="whitespace-pre-line text-sm leading-relaxed text-muted not-first:mt-2">{text}</p>)}
  </Reveal>)}</div>
}

function Stats({ entries }: { entries: string[][] }) {
  return <div className={`grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 ${entries.length === 3 ? 'sm:grid-cols-3' : ''}`}>{entries.map(([value, label, note], i) => <Reveal key={value} delay={100 + i * 60} className="rounded-xl border border-line bg-raised p-3.5 sm:p-4">
    <div className="text-[clamp(1.45rem,3vw,3rem)] leading-tight font-semibold tracking-[-.055em] text-violet">{value}</div><div className="mt-0.5 text-sm font-semibold text-ink">{label}</div>{note && <p className="mt-1 text-sm leading-snug text-muted">{note}</p>}
  </Reveal>)}</div>
}

function DataSlide() {
  const [open, setOpen] = useState(0)
  const [title, intro, detail, tags] = categories[open]
  return <>
    <Header index={4} intro="1762 Banche dati · 52 Categorie · Un unico ecosistema.">Ogni tipologia di dato.<br/><span className="text-violet">Pensata per fare la differenza.</span></Header>
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.24fr)]">
      <Reveal delay={100} className="grid content-start gap-1.5"><div role="group" aria-label="Categorie di dati" className="contents">{categories.map(([name], i) =>
        <button type="button" key={name} onClick={() => setOpen(i)} aria-pressed={i === open} aria-controls="dettaglio-banca" className={`flex min-h-11 items-center gap-3 rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors ${i === open ? 'border-violet/55 bg-[#2b2144] text-ink' : 'border-line bg-panel text-muted hover:bg-raised hover:text-ink'}`}><span className="font-mono text-xs text-violet">{number(i + 1)}</span><span className="flex-1">{name}</span><Icon name={i === open ? 'right' : 'plus'} size={15}/></button>)}
      </div></Reveal>
      <div id="dettaglio-banca" aria-live="polite" className="min-w-0 rounded-2xl border border-line bg-[radial-gradient(ellipse_at_top_right,#332454,#19192b_65%)] p-5 sm:p-7">
        <Reveal key={open} className="space-y-4"><div className="grid size-12 place-items-center rounded-xl border border-violet/35 bg-violet/10 text-violet"><Icon name="database" size={22}/></div><h2 className="text-2xl leading-tight font-semibold text-ink">{title}</h2><p className="text-base font-medium text-violet">{intro}</p><p className="text-sm leading-relaxed text-muted">{detail}</p><div className="flex flex-wrap gap-2">{tags.split('|').map(tag => <span key={tag} className="rounded-md border border-line bg-panel px-2.5 py-1.5 text-sm text-ink">{tag}</span>)}</div></Reveal>
      </div>
    </div>
    <a href="https://expleoitalia.com/tecnologie/#categories" target="_blank" rel="noreferrer" className={`${secondary} self-start`}>Fonte: Tecnologie Expleo <Icon name="external" size={16}/></a>
  </>
}

function SlideContent({ index, go, zoom }: { index: number; go: (i: number) => void; zoom: () => void }) {
  switch (index) {
    case 0: return <Cover next={() => go(1)}/>
    case 1: return <Content><Header index={index}/>
      <div className="grid gap-4 xl:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]">
        <Reveal delay={100} className="flex min-w-0 flex-col gap-3">
          <Visual name="italia" alt="Milan (support office), Rome (HQ), Lecce (Quality Assurance Competence Center), Palermo (R&D center), Agrigento (Data Science Center)" fit="object-contain" className="h-56 rounded-xl bg-white sm:h-64"/>
          <Stats entries={[['203', 'RISORSE', '(interni ed esterni)'], ['4', 'sedi'], ['21,5 M€', 'Ricavi ’25']]}/>
        </Reveal>
        <Reveal delay={170} className="space-y-3 rounded-xl border border-line bg-panel p-5 text-sm leading-relaxed text-muted">
          <p>System integrator specializzato nella realizzazione di soluzioni di intelligenza artificiale, nello sviluppo di soluzioni software e nel software testing.</p>
          <p><b className="text-ink">Esperienza trentennale</b> con le Pubbliche Amministrazioni Locali e Centrali.</p>
          <p>Aggiudicatari dei principali AQ Consip (Data Management, Servizi Applicativi in ottica Cloud, Sanità Digitale, System Management, Servizi di gestione e manutenzione di sistemi IP).</p>
          <h2 className="text-base font-semibold text-ink">Primati mondiali</h2>
          <ul className="list-disc space-y-1 pl-5"><li>Vittoria Global Hackathon organizzato dalle Nazioni Unite sulla previsione dei flussi migratori</li><li>Aggiudicazione gara sulla gestione documentale con AI del portale WHO</li><li>SEAL OF EXCELLENCE: Expleo fa parte del Puglia Innovation Center for Safety and Security -PICS2</li></ul>
          <h2 className="text-base font-semibold text-ink">Investimenti in Italia</h2>
          <p>Investimenti in Ricerca e Sviluppo per oltre 46 milioni di euro hanno consentito di maturare solide competenze di domini e avanzate capacità tecnologiche.</p>
        </Reveal>
      </div></Content>
    case 2: return <Content visual={['competenze', 'Illustrazione di campi, edifici e infrastrutture dati']}>
      <Header index={index} intro="Competenze consolidate, riconoscimenti e risultati concreti sul campo, dai brevetti proprietari alle gare pubbliche aggiudicate."/>
      <Stats entries={ [['3', 'Brevetti AI', 'Cybersecurity, analisi semantica, maturity model'], ['30 mln+', 'Backlog gare AI', 'Gare AI aggiudicate (Consip)'], ['84 mln', 'Backlog totale']] }/>
      <Cards entries={strengths}/>
    </Content>
    case 3: return <Content><Header index={index} intro="Il dato come autentico elemento distintivo e motore di valore."/>
      <div className="grid gap-3 md:grid-cols-3">{pillars.map(([title, list], i) => <Reveal key={title} delay={110 + i * 100} className="flex flex-col rounded-xl border border-line bg-panel p-4 sm:p-5">
        <span className="mb-4 grid size-11 place-items-center rounded-lg bg-raised text-violet"><Icon name={(['layers', 'database', 'cpu'] as const)[i]}/></span>
        <h2 className="text-lg font-semibold text-ink">{title}</h2>
        <ul className="mt-2 mb-3 flex-1 divide-y divide-line">{list.map(item => <li key={item} className="py-2 text-sm text-muted">{item}</li>)}</ul>
        {i === 0 && <button className={`${secondary} self-start`} onClick={() => go(4)}>Esplora le banche dati <Icon name="right" size={16}/></button>}
      </Reveal>)}</div></Content>
    case 4: return <Content><DataSlide/></Content>
    case 5: return <Content><Header index={index} intro="Dal 20 Settembre 2020, Expleo Italia ha intrapreso un percorso di trasformazione, investendo in ricerca e sviluppo per consolidare competenze all'avanguardia nel campo dell'intelligenza artificiale."/>
      <ol className="space-y-3">{evolution.map(([title, text], i) => <li key={title}><Reveal delay={100 + i * 110} className="flex gap-4 rounded-xl border border-line bg-panel p-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-raised font-mono text-sm text-violet">{number(i + 1)}</span><div><h2 className="font-semibold text-ink">{title}</h2><p className="mt-1 text-sm leading-relaxed text-muted">{text}</p></div>
      </Reveal></li>)}</ol></Content>
    case 6: return <Content><Header index={index} intro="Un’unica piattaforma intelligente. Tutti i processi. Una sola visione."/>
      <Reveal delay={130}><button onClick={zoom} aria-label="Ingrandisci il diagramma Expleo AI" className="group relative block w-full overflow-hidden rounded-xl border border-line bg-white">
        <Visual name="sistema" alt="Mappa del sistema agentico Expleo: sistema proprietario AI, mercato di riferimento, processi aziendali, normativa e compliance." fit="object-contain" className="h-[clamp(13rem,47dvh,42rem)] bg-white"/>
        <span className={`${secondary} absolute right-2 bottom-2 shadow-lg group-hover:bg-raised`}><Icon name="expand" size={16}/> Ingrandisci</span>
      </button></Reveal></Content>
    case 7: return <Content visual={['legal', 'Biblioteca giuridica con interfacce digitali']}>
      <Header index={index}/>
      <Stats entries={ [['65.974', 'Atti normativi (1939–2025)'], ['497.000', 'Articoli indicizzati'], ['1.180.000', 'Commi analizzati'], ['12.871', 'Provvedimenti del Garante']] }/>
      <Reveal delay={200}><p className="text-sm text-muted">Copertura di 31 ambiti del diritto italiano inclusi Costituzionale, Civile, Commerciale e Societario.</p></Reveal>
      <Cards entries={[
        ['Un motore di eccellenza su tutta la normativa', 'Accesso a tutta la normativa italiana attraverso un knowledge graph e integrazione con il web.', 'Citazioni formali verificabili in formato URN legislativo fino a file, pagina e riga.'],
        ['Output Operativi', 'Report di due diligence contrattuale, sintesi normative, report di rischi e anomalie, bozze di documenti legali, verifica compliance con la normativa vigente, gestione di documenti societari complessi.'],
      ]}/>
      <p className="text-sm text-muted">NB. Soluzione certificata ISO 27017 e 27018 su cloud Google.</p>
    </Content>
    case 8: return <Content visual={['pa', 'Schermi con cruscotti di analisi']}>
      <Header index={index} intro="Da un unico punto di accesso osserviamo e compariamo tutti i Portali Trasparenza della PA."/>
      <div className="grid gap-3 md:grid-cols-2">{([
        ["L'IA che protegge l'amministrazione", "Piattaforma multi-agente per la Pubblica Amministrazione italiana: estrae automaticamente i dati dal Portale Trasparenza, li incrocia con il corpus normativo vigente (NIS2, GDPR, TUEL, Codice Appalti) e produce un report di compliance con piano d'azione prioritizzato.", [
          ['Compliance Score', 'Compliance su 47+ obblighi D.Lgs. 33/2013'], ['Monitoraggio Normativo', 'Monitoraggio NIS2, GDPR, Codice Appalti 2023'], ['Azioni Raccomandate', 'Azioni raccomandate per urgenza e responsabile']]],
        ['Da dati dispersi a decisioni di credito', 'Sistema che aggrega bilanci, PIAO e delibere da tutti i portali PA, normalizza i dati secondo framework TUEL e produce scoring, rating e strutture di finanziamento pronte per il credit committee.', [
          ['Fondamentali Finanziari', 'Fondamentali finanziari e capacità di indebitamento TUEL'], ['Scoring e Rating', 'Scoring e rating creditizio automatico comparabile tra enti'], ['Raccomandazioni Operative', 'Raccomandazioni operative e strutture di finanziamento']]],
      ] as const).map(([title, intro, list], i) => <Reveal key={title} delay={110 + i * 100} className="rounded-xl border border-line bg-panel p-4 sm:p-5">
        <h2 className="mb-2 font-semibold text-ink">{title}</h2><p className="text-sm leading-relaxed text-muted">{intro}</p>
        <dl className="mt-3 divide-y divide-line">{list.map(([label, text]) => <div key={label} className="py-2"><dt className="text-sm font-semibold text-violet">{label}</dt><dd className="text-sm leading-relaxed text-muted">{text}</dd></div>)}</dl>
      </Reveal>)}</div>
    </Content>
    case 9: return <Content><Header index={index} intro="Data-Driven Agriculture"><span className="text-[#a7e0b2]">Agrivalor</span></Header><Cards entries={agriculture}/></Content>
    case 10: return <Content visual={['workint', 'Una persona lavora al computer']}>
      <Header index={index} intro="Ogni giorno aggiorniamo 2,5 mln di offerte di lavoro"/>
      <Cards className="grid-cols-1" entries={[
        ['Base di Conoscenza & Matching CV', 'La base di conoscenza integra tutte le offerte di lavoro nazionali e internazionali. Il sistema calcola la compatibilità di un CV — analizzando percorso formativo e professionale — con le migliori offerte in linea con il profilo del candidato.'],
        ['Funzionalità intelligenti', '300+ categorie professionali.\nRaggio geografico 5-100 km.\nMappatura POI logistici entro 5 km (10 categorie di servizi).'],
        ['Valore Aggiunto', 'Stima RAL (min-max) da CV\nTrend settoriale a 3 anni (scala 0-100)\nPiani di upskilling/reskilling Business information complete (fatturato, CEO, HR).'],
      ]}/>
    </Content>
    default: return <Content visual={['locorum', 'Professionisti esaminano una mappa territoriale']}>
      <Header index={index} intro="Conoscenza territoriale verificabile per la rigenerazione urbana e lo sviluppo immobiliare strategico."/>
      <Cards entries={locorum}/>
      <p className="text-sm leading-relaxed text-muted">Fonti ufficiali certificate e tracciate: ISTAT · MEF · ISPRA · Protezione Civile · Agenzia Entrate (OMI) · OpenCoesione.</p>
    </Content>
  }
}

function Content({ children, visual }: { children: ReactNode; visual?: [string, string] }) {
  return <div className="relative isolate flex min-h-full flex-col justify-center">
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,#282040,transparent_65%)]"/>
    <div className={`grid gap-5 p-5 sm:p-8 lg:p-9 ${visual ? 'xl:grid-cols-[minmax(0,1fr)_minmax(150px,22%)]' : ''}`}>
      <div className="flex min-w-0 flex-col gap-5">{children}</div>
      {visual && <Reveal delay={140} className="relative"><Visual name={visual[0]} alt={visual[1]} className="h-52 rounded-xl border border-line xl:absolute xl:inset-0 xl:h-auto"/></Reveal>}
    </div>
  </div>
}

function IndexList({ current, select }: { current: number; select: (i: number) => void }) {
  return <nav aria-label="Indice della presentazione" className="space-y-0.5">{chapters.map(([name], i) =>
    <button type="button" key={name} onClick={() => select(i)} aria-current={i === current ? 'step' : undefined} className={`group relative flex min-h-11 w-full items-center gap-3 rounded-lg border px-3 text-left text-sm transition-colors ${i === current ? 'border-[#664a9e] bg-[#29203f] font-semibold text-ink' : 'border-transparent text-muted hover:bg-raised hover:text-ink'}`}>
      {i === current && <span className="absolute top-2.5 bottom-2.5 left-0 w-0.5 rounded-full bg-violet"/>}<span className={`font-mono text-xs ${i === current ? 'text-violet' : 'text-dim'}`}>{number(i + 1)}</span><span className="flex-1">{name}</span>{i === current && i !== 4 && <Icon name="right" size={15}/>}
    </button>)}</nav>
}

function initialSlide() {
  const match = /^#slide-(\d+)$/.exec(window.location.hash)
  return match ? Math.max(0, Math.min(chapters.length - 1, Number(match[1]) - 1)) : 0
}

export default function App() {
  const [current, setCurrent] = useState(initialSlide)
  const [fullscreen, setFullscreen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const viewport = useRef<HTMLElement>(null)
  const indexDialog = useRef<HTMLDialogElement>(null)
  const imageDialog = useRef<HTMLDialogElement>(null)
  const lastWheel = useRef(0)
  const focusTitle = useRef(false)
  const touch = useRef<{ y: number; x: number; top: boolean; bottom: boolean } | null>(null)
  const total = chapters.length

  const go = useCallback((index: number, focus = true) => {
    if (index < 0 || index >= chapters.length || index === current) return
    focusTitle.current = focus
    window.history.replaceState(null, '', `#slide-${index + 1}`)
    setCurrent(index)
  }, [current])

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => setFullscreen(false))
    else if (root.current?.requestFullscreen) void root.current.requestFullscreen().catch(() => setFullscreen(value => !value))
    else setFullscreen(value => !value)
  }, [])

  useEffect(() => {
    const onFullscreen = () => setFullscreen(Boolean(document.fullscreenElement))
    const onHash = () => setCurrent(initialSlide())
    document.addEventListener('fullscreenchange', onFullscreen)
    window.addEventListener('hashchange', onHash)
    return () => {
      document.removeEventListener('fullscreenchange', onFullscreen)
      window.removeEventListener('hashchange', onHash)
    }
  }, [])

  useEffect(() => {
    viewport.current?.scrollTo(0, 0)
    if (focusTitle.current) document.getElementById('slide-title')?.focus({ preventScroll: true })
    focusTitle.current = false
  }, [current])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target
      if (e.defaultPrevented || e.shiftKey || e.altKey || e.metaKey || e.ctrlKey || indexDialog.current?.open || imageDialog.current?.open || (target instanceof HTMLElement && target.closest('input, textarea, select, [contenteditable="true"]'))) return
      if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(current + 1) }
      else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(current - 1) }
      else if (e.key === 'Home') { e.preventDefault(); go(0) }
      else if (e.key === 'End') { e.preventDefault(); go(total - 1) }
      else if (e.key.toLowerCase() === 'f' && !e.repeat) toggleFullscreen()
      else if (e.key === 'Escape' && fullscreen && !document.fullscreenElement) setFullscreen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [current, fullscreen, go, toggleFullscreen, total])

  return <div ref={root} className="flex h-dvh w-full flex-col overflow-hidden bg-base text-ink">
    <header className="flex min-h-16 shrink-0 items-center justify-between gap-3 border-b border-line bg-[#11111c] px-4 sm:px-7 lg:min-h-[72px] lg:px-8">
      <div className="flex min-w-0 items-center gap-4"><button aria-label="Expleo, torna alla copertina" onClick={() => go(0)} className="min-h-11 shrink-0 text-[25px] leading-none font-bold tracking-[-.045em]"><span className="text-violet">[</span><span className="mx-1.5">expleo</span><span className="text-violet">]</span></button><span className="hidden h-6 w-px bg-line sm:block"/><span className="hidden text-sm font-medium text-muted sm:block">Presentazione aziendale</span></div>
      <div className="flex items-center gap-2 sm:gap-3">
        <button onClick={() => indexDialog.current?.showModal()} aria-haspopup="dialog" className={`${secondary} lg:hidden`}><Icon name="grid" size={16}/> Indice</button>
        {/* <a href={asset('originale.pdf')} target="_blank" rel="noreferrer" className={`${secondary} hidden sm:inline-flex`}>PDF originale <Icon name="external" size={15}/></a>*/}
        <button onClick={toggleFullscreen} aria-pressed={fullscreen} aria-label={fullscreen ? 'Esci da schermo intero' : 'Schermo intero'} title={fullscreen ? 'Esci da schermo intero (F)' : 'Schermo intero (F)'} className={`${secondary} w-11 px-0`}><Icon name={fullscreen ? 'close' : 'expand'}/></button>
      </div>
    </header>
    <div className="grid min-h-0 flex-1 grid-cols-1 gap-4 p-3 sm:p-5 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-5 lg:px-7 lg:py-5 xl:grid-cols-[minmax(0,1fr)_280px]">
      <main ref={viewport} aria-labelledby="slide-title" className="min-h-0 min-w-0 overflow-x-hidden overflow-y-auto overscroll-contain rounded-2xl border border-line bg-[#141423] [scrollbar-color:#625380_#171727]"
        onWheel={e => {
          if (e.ctrlKey || Math.abs(e.deltaY) <= Math.abs(e.deltaX) || Math.abs(e.deltaY) < 2) return
          const now = performance.now()
          const gap = now - lastWheel.current
          lastWheel.current = now
          const box = e.currentTarget
          const down = e.deltaY > 0
          const atEdge = down ? box.scrollTop + box.clientHeight >= box.scrollHeight - 2 : box.scrollTop <= 1
          if (atEdge && gap > 230) go(current + (down ? 1 : -1), false)
        }}
        onTouchStart={e => {
          const point = e.touches[0]
          if (!point || e.touches.length !== 1) { touch.current = null; return }
          const box = e.currentTarget
          touch.current = { y: point.clientY, x: point.clientX, top: box.scrollTop <= 1, bottom: box.scrollTop + box.clientHeight >= box.scrollHeight - 2 }
        }}
        onTouchEnd={e => {
          const start = touch.current
          const point = e.changedTouches[0]
          touch.current = null
          if (!start || !point) return
          const dy = start.y - point.clientY
          const dx = start.x - point.clientX
          if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 55) go(current + (dx > 0 ? 1 : -1), false)
          else if (dy > 65 && start.bottom) go(current + 1, false)
          else if (dy < -65 && start.top) go(current - 1, false)
        }}>
        <SlideContent key={current} index={current} go={go} zoom={() => imageDialog.current?.showModal()}/>
      </main>
      <aside className="hidden min-h-0 flex-col overflow-hidden rounded-2xl border border-line bg-[#131320] lg:flex">
        <div className="flex items-center gap-3 border-b border-line px-4 py-4"><span className="grid size-9 place-items-center rounded-lg bg-raised text-violet"><Icon name="grid" size={17}/></span><div><h2 className="text-base font-semibold">Indice</h2><p className="text-sm text-dim">{total} slide</p></div></div>
        <div className="min-h-0 flex-1 overflow-y-auto p-2.5 [scrollbar-color:#625380_#171727]"><IndexList current={current} select={go}/></div>
      </aside>
    </div>
    <footer className="shrink-0 border-t border-line bg-[#11111c] px-3 py-2.5 sm:px-7 lg:px-8 lg:py-3">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-5">
          <p className="shrink-0 font-mono text-sm font-semibold" aria-hidden="true"><span className="text-violet">{number(current + 1)}</span><span className="text-dim"> / {number(total)}</span></p>
          <div role="progressbar" aria-label="Avanzamento" aria-valuemin={0} aria-valuemax={total} aria-valuenow={current + 1} className="h-1 w-full max-w-48 overflow-hidden rounded-full bg-[#2d293d]"><div className="h-full rounded-full bg-violet transition-[width] duration-500" style={{ width: `${((current + 1) / total) * 100}%` } as CSSProperties}/></div>
          <span className="hidden items-center gap-2 text-sm text-dim xl:flex"><Icon name="mouse" size={17}/> Scorri per navigare</span>
          <span className="sr-only" aria-live="polite">Slide {current + 1} di {total}: {chapters[current][0]}</span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button disabled={current === 0} onClick={() => go(current - 1)} aria-label="Slide precedente" className={`${secondary} w-11 px-0 disabled:cursor-not-allowed disabled:text-dim disabled:hover:border-line disabled:hover:bg-panel`}><Icon name="left" size={17}/></button>
          <button onClick={() => go(current === total - 1 ? 0 : current + 1)} aria-label={current === total - 1 ? 'Torna all’inizio' : 'Slide successiva'} className={`${primary} px-3 sm:px-4`}>{current === total - 1 ? 'Ricomincia' : 'Avanti'}<Icon name="right" size={17}/></button>
        </div>
      </div>
    </footer>
    <dialog ref={indexDialog} aria-labelledby="index-title" className="fixed inset-0 m-auto max-h-[85dvh] w-[min(92vw,26rem)] overflow-auto rounded-2xl border border-line bg-panel p-4 text-ink backdrop:bg-black/70">
      <div className="mb-3 flex items-center justify-between gap-3"><h2 id="index-title" className="text-xl font-semibold">Indice · {total} slide</h2><button className={`${secondary} w-11 px-0`} onClick={() => indexDialog.current?.close()} aria-label="Chiudi indice"><Icon name="close"/></button></div>
      <IndexList current={current} select={i => { indexDialog.current?.close(); go(i) }}/>
      <a href={asset('originale.pdf')} target="_blank" rel="noreferrer" className={`${secondary} mt-3`}>PDF originale <Icon name="external" size={15}/></a>
    </dialog>
    <dialog ref={imageDialog} aria-labelledby="diagram-title" className="fixed inset-0 m-auto max-h-[92dvh] w-[min(96vw,76rem)] overflow-auto rounded-2xl border border-line bg-panel p-3 text-ink backdrop:bg-black/80">
      <div className="mb-2 flex items-center justify-between gap-3"><h2 id="diagram-title" className="text-lg font-semibold">Diagramma Expleo AI</h2><button className={`${secondary} w-11 px-0`} onClick={() => imageDialog.current?.close()} aria-label="Chiudi diagramma"><Icon name="close"/></button></div>
      <div className="overflow-auto rounded-lg" tabIndex={0} role="region" aria-label="Diagramma scorrevole"><Visual name="sistema" alt="Diagramma completo del sistema agentico Expleo AI" fit="object-contain" className="min-w-[780px] bg-white"/></div>
      <a href={`${asset('originale.pdf')}#page=6`} target="_blank" rel="noreferrer" className={`${secondary} mt-2`}>Apri nel PDF originale <Icon name="external" size={15}/></a>
    </dialog>
  </div>
}
