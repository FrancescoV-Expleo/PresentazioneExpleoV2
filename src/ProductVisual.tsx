import { useState } from 'react'
import regions from './italy-regions.json'

export type Product = 'consilium' | 'legal' | 'locorum' | 'agrivalor' | 'workint'

const button = 'min-h-11 rounded-full border px-3.5 py-2 text-sm font-semibold transition-colors'
const option = (selected: boolean) => `${button} ${selected ? 'border-violet bg-violet text-white' : 'border-violet/20 bg-transparent text-ink hover:bg-raised'}`
const themes = ['Suolo', 'Clima', 'Risorse idriche']
const mapColors = [
  ['#aad17a', '#568b55', '#254e3a', '#e8f6a1'],
  ['#d1d779', '#8b9d52', '#465529', '#fff0a8'],
  ['#9fd6bb', '#488d83', '#22535e', '#d6fff0'],
] as const
const mapPoints = [
  ['Piemonte', 39, 77], ['Lombardia', 74, 65], ['Veneto', 127, 67],
  ['Emilia-Romagna', 111, 94], ['Toscana', 116, 125], ['Lazio', 149, 174],
  ['Campania', 184, 200], ['Puglia', 245, 208], ['Sardegna', 74, 223], ['Sicilia', 180, 270],
] as const

function ItalyMap() {
  const [region, setRegion] = useState('Toscana')
  const [theme, setTheme] = useState(0)
  const [light, green, deep, highlight] = mapColors[theme]
  return <>
    <div role="group" aria-label="Tema della mappa" className="flex flex-wrap gap-1.5">{themes.map((label, i) => <button key={label} className={option(i === theme)} aria-pressed={i === theme} onClick={() => setTheme(i)}>{label}</button>)}</div>
    <div className="relative isolate">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_52%_48%,#b7d78f56,transparent_70%)]"/>
      <svg viewBox="-28 -10 366 332" className="mx-auto block h-auto max-h-[25rem] w-full overflow-visible" role="group" aria-label="Regioni d’Italia">
        <defs>
          <linearGradient id="agri-land" x1="0" y1="0" x2="100%" y2="95%"><stop stopColor={light}/><stop offset=".47" stopColor={green}/><stop offset="1" stopColor={deep}/></linearGradient>
          <linearGradient id="agri-selection" x1="0" y1="0" x2="100%" y2="95%"><stop stopColor={highlight}/><stop offset="1" stopColor={green}/></linearGradient>
          <clipPath id="agri-coast">{regions.map(([name, path]) => <path key={name} d={path} fillRule="evenodd"/>)}</clipPath>
        </defs>
        <g aria-hidden="true" fill="none" stroke={green} strokeOpacity=".34">
          <ellipse cx="150" cy="150" rx="165" ry="66" transform="rotate(-22 150 150)"/>
          <ellipse cx="150" cy="150" rx="111" ry="143" transform="rotate(33 150 150)" strokeDasharray="3 5"/>
          <circle cx="292" cy="93" r="3.5" fill={green}/><circle cx="32" cy="230" r="3.5" fill={green}/>
        </g>
        <g className="animate-wave drop-shadow-[0_14px_15px_#254e3a45]">
          <rect x="-5" y="-5" width="325" height="320" fill="url(#agri-land)" clipPath="url(#agri-coast)"/>
          {regions.map(([name, path]) => <path key={name} d={path} fill={name === region ? 'url(#agri-selection)' : 'transparent'} fillRule="evenodd" stroke={highlight} strokeWidth={name === region ? 1.4 : .55} strokeOpacity={name === region ? 1 : .65} className="cursor-pointer transition-colors hover:stroke-white hover:stroke-2" onClick={() => setRegion(name)}><title>{name}</title></path>)}
          <g aria-hidden="true" className="pointer-events-none" clipPath="url(#agri-coast)" fill="none">
            {Array.from({ length: 30 }, (_, i) => <path key={i} d={`M-20 ${i * 10} C54 ${i * 10 - 51}, 91 ${i * 10 + 42}, 164 ${i * 10 + 2} S249 ${i * 10 - 36}, 320 ${i * 10 + 9}`} stroke={highlight} opacity={i % 4 === 0 ? '.55' : '.29'} strokeWidth=".8"/>)}
            <path d="M-20 40C70 4 102 102 170 120S247 191 304 240" pathLength="100" stroke={highlight} strokeWidth="2" strokeDasharray="4 7" className="animate-signal"/>
          </g>
          {mapPoints.map(([name, x, y], i) => <g key={name} onClick={() => setRegion(name)} className="cursor-pointer" transform={`translate(${x} ${y})`}>
            <title>{name}</title>
            <circle r={name === region ? 14 : 8} fill="none" stroke={highlight} strokeWidth={name === region ? 2 : 1} className="animate-glint" style={{ animationDelay: `${i * -.38}s` }}/>
            <circle r={name === region ? 5.5 : 3.5} fill={highlight} stroke={deep} strokeWidth="1.3"/>
            <circle r="11" fill="transparent"/>
          </g>)}
        </g>
      </svg>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#38634c]/25 pt-2"><label htmlFor="agri-region" className="text-sm font-semibold">Regione · {themes[theme]}</label><select id="agri-region" value={region} onChange={e => setRegion(e.target.value)} className="min-h-11 max-w-full rounded-lg border border-line bg-transparent px-2 text-sm">{regions.map(([name]) => <option key={name}>{name}</option>)}</select></div>
    <p className="text-sm text-muted">Colori illustrativi, non misurazioni reali. Geometrie: <a className="underline" href="https://github.com/openpolis/geojson-italy" target="_blank" rel="noreferrer">Openpolis</a>.</p>
  </>
}

const layers = [
  ['Catasto', '#6846c7'],
  ['Rischio idraulico', '#13758d'],
  ['Vincoli', '#9a306f'],
] as const

function LayerMap() {
  const [visible, setVisible] = useState([true, false, false])
  return <>
    <div role="group" aria-label="Livelli cartografici" className="flex flex-wrap gap-1.5">{layers.map(([label], i) => <button key={label} aria-pressed={visible[i]} className={option(visible[i])} onClick={() => setVisible(old => old.map((on, j) => j === i ? !on : on))}>{label}</button>)}</div>
    <svg role="img" aria-label={`Mappa illustrativa. Livelli attivi: ${layers.filter((_, i) => visible[i]).map(([label]) => label).join(', ') || 'nessuno'}`} viewBox="0 0 360 240" className="w-full bg-[radial-gradient(ellipse_at_center,#dfe8d8,transparent_75%)] [mask-image:radial-gradient(ellipse_at_center,black_50%,transparent_78%)]">
      <path d="M0 40 Q115 100 105 153 T180 240M130 0Q140 75 235 118T360 152M0 195 Q95 155 172 160T360 89" fill="none" stroke="white" strokeWidth="9"/>
      <path d="M235-12C177 58 295 71 252 125S183 180 225 254" fill="none" stroke="#9bd6e3" strokeWidth="12"/>
      {Array.from({ length: 20 }, (_, i) => <rect key={i} x={28 + i % 5 * 17 + Math.floor(i / 5) * 7} y={45 + Math.floor(i / 5) * 18} width="10" height="9" rx="1" fill="#c6cbbd" transform="rotate(12 90 90)"/>)}
      {visible[1] && <path d="M235-12C177 58 295 71 252 125S183 180 225 254" fill="none" stroke={layers[1][1]} strokeWidth="51" opacity=".24" className="animate-enter"/>}
      {visible[0] && <g fill="#6846c719" stroke={layers[0][1]} strokeWidth="1.4" className="animate-enter"><path d="M114 104l42-16 24 28-15 32-42-7z M165 148l15-32 36 11-18 41z M123 141l42 7 33 20-47 24-26-12z"/><circle cx="168" cy="140" r="6" fill="#6846c7" stroke="white"/></g>}
      {visible[2] && <path d="M261 40l62-15 30 37-18 51-52-13-21-34z" fill="#e2239933" stroke={layers[2][1]} strokeWidth="2" strokeDasharray="5 4" className="animate-enter"/>}
    </svg>
    <p className="text-sm text-muted">Sito dimostrativo · Attiva i livelli per sovrapporre le informazioni sulla stessa mappa.</p>
  </>
}

const demos = {
  consilium: [
    ['Portali PA', 'Raccolta dai Portali Trasparenza', 'Bilanci · PIAO · Delibere'],
    ['Compliance', 'Verifica normativa', 'NIS2 · GDPR · TUEL · Codice Appalti'],
    ['Credito', 'Analisi finanziaria', 'Fondamentali · Scoring · Rating'],
  ],
  legal: [
    ['Atti', 'Ricerca nel corpus normativo', 'Atti normativi italiani · 1939–2025'],
    ['Articoli', 'Esplorazione del knowledge graph', 'Articoli indicizzati · Commi analizzati'],
    ['Citazioni', 'Tracciabilità della fonte', 'URN legislativo · File · Pagina · Riga'],
  ],
  workint: [
    ['CV', 'Profilo del candidato', 'Percorso formativo · Esperienza professionale'],
    ['Matching', 'Compatibilità con le offerte', 'Categorie professionali · Raggio geografico'],
    ['Logistica', 'Servizi vicini al lavoro', 'Punti d’interesse · Servizi entro 5 km'],
  ],
}

function Workflow({ product }: { product: keyof typeof demos }) {
  const [step, setStep] = useState(0)
  const entries = demos[product]
  return <>
    <div role="group" aria-label="Fasi del flusso" className="flex flex-wrap gap-1.5">{entries.map(([label], i) => <button key={label} aria-pressed={step === i} onClick={() => setStep(i)} className={option(step === i)}>{label}</button>)}</div>
    <div className="bg-[radial-gradient(ellipse_at_center,#d7c4fa75,transparent_72%)]">
      <svg viewBox="0 0 336 192" aria-hidden="true" className="w-full">
        <path d="M47 95h242" stroke="#bda6ff" strokeWidth="2"/>
        <path d="M47 95h242" pathLength="100" stroke="#6846c7" strokeWidth="3" strokeDasharray="4 96" strokeLinecap="round" className="animate-signal"/>
        {entries.map(([label], i) => <g key={label} transform={`translate(${60 + i * 108} 95)`}>
          {step === i && <circle r="40" fill="none" stroke="#6846c7" strokeOpacity=".65" strokeDasharray="2 5" className="animate-orbit [transform-box:fill-box] [transform-origin:center]"/>}
          <rect x="-28" y="-28" width="56" height="56" rx="14" fill={step === i ? '#6846c7' : 'white'} stroke="#bda6ff"/>
          <g transform="translate(-12 -12)" stroke={step === i ? '#fff' : '#6846c7'} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {product === 'consilium' ? <path d={['M3 9l9-6 9 6H3zm2 2v8m7-8v8m7-8v8M3 21h18', 'M12 3l8 3v5c0 5-3 8-8 10-5-2-8-5-8-10V6zM8 12l3 3 5-6', 'M4 20h16M7 16v-4m5 4V7m5 9V4'][i]}/> : product === 'legal' ? <path d={['M5 3h10l4 4v14H5zm4 9h6m-6 4h6', 'M4 5c3 0 6 .5 8 3 2-2.5 5-3 8-3v13c-3 0-6 .5-8 3-2-2.5-5-3-8-3zm8 3v13', 'M9 15l6-6m-6 9-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0m3-3 2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0'][i]}/> : <path d={['M5 3h14v18H5zm4 10h6m-6 4h6', 'M3 8h18v12H3zm5 0V5h8v3m-13 5h18', 'M12 22s7-7 7-13a7 7 0 0 0-14 0c0 6 7 13 7 13zm2-13a2 2 0 1 0-4 0 2 2 0 1 0 4 0'][i]}/>}
          </g>
          <text textAnchor="middle" y="62" fontSize="13" fontWeight={step === i ? 700 : 500} fill="#30234b">{label}</text>
        </g>)}
      </svg>
    </div>
    <div aria-live="polite" className="border-t border-violet/20 pt-3"><div key={step} className="animate-enter"><p className="font-semibold">{entries[step][1]}</p><p className="mt-1 text-sm text-muted">{entries[step][2]}</p></div></div>
  </>
}

export default function ProductVisual({ product }: { product: Product }) {
  return <section aria-label={product === 'agrivalor' || product === 'locorum' ? 'Mappa interattiva' : 'Flusso interattivo'} className={`space-y-3 text-ink ${product === 'agrivalor' ? '[--color-violet:#306246]' : ''}`}>
    {product === 'agrivalor' ? <ItalyMap/> : product === 'locorum' ? <LayerMap/> : <Workflow product={product}/>}
  </section>
}
