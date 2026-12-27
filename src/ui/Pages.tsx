import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent, type ReactNode } from 'react'
import { brandOf, brands, catalogOf, catalogs } from '../data/catalogs'
import { communityOf } from '../data/community'
import { allDevices, deviceOf, keyOf, looksOf, searchDevices, searchedColor, similarDevices } from '../data/find'
import { questionLabel } from '../data/facts'
import { SPEC_GROUPS, specsOf, unbroken, type SpecId } from '../data/specs'
import type { Device } from '../data/types'
import { artOf } from './art'
import { MAX_COMPARE, urlOf, type Page } from './route'

export type Navigate = (page?: Page, replace?: boolean) => void

/** Verweis auf eine Unterseite: normaler Link zum Teilen und Öffnen im neuen Tab, beim Antippen ohne Neuladen */
export function PageLink({ page, go, className, current, children }: { page?: Page; go: Navigate; className?: string; current?: 'page' | 'true' | false; children: ReactNode }) {
  const onClick = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
    e.preventDefault()
    go(page)
  }
  return <a href={urlOf(page) ?? '#'} className={className} aria-current={current || undefined} onClick={onClick}>{children}</a>
}

export const Thumb = ({ device, hex }: { device: Device; hex?: string }) => <>{(artOf(device).thumb ?? artOf(device).device)(device, hex)}</>

export function DeviceRow({ device, go, note, color }: { device: Device; go: Navigate; note?: ReactNode; color?: number }) {
  return (
    <PageLink page={{ kind: 'device', key: keyOf(device), color }} go={go}>
      <Thumb device={device} hex={color === undefined ? undefined : device.colors[color].hex} />
      <div>
        <b>{device.name}</b>
        <span>{note ?? <>{device.year}{device.modelNumbers.length > 0 && ` · ${device.modelNumbers.slice(0, 4).join(', ')}${device.modelNumbers.length > 4 ? ' …' : ''}`}</>}</span>
      </div>
    </PageLink>
  )
}

/** Hilfe, wenn eine eingegebene Nummer zu keinem Gerät gehört */
export const UNKNOWN_NUMBER = 'Modellnummern sehen so aus: bei Apple ein „A“ mit vier Ziffern, bei Macs geht auch die Teilenummer (z. B. MC654D/A). Bei Google sind es fünf Zeichen, vorne ein „G“. Bei Konsolen hilft der Aufkleber hinten oder unten, zum Beispiel HAC-001 oder CUH-2016A.'

/** Suchfeld mit Vorschlägen. Eine Auswahl öffnet das Gerät, Absenden die ganze Trefferliste. */
export function SearchBox({ onPick, onSubmit, label, placeholder, exclude = [] }: { onPick: (d: Device) => void; onSubmit?: (query: string) => void; label: string; placeholder: string; exclude?: Device[] }) {
  const id = useId()
  const [input, setInput] = useState('')
  const [active, setActive] = useState(-1)
  const [open, setOpen] = useState(false)
  const all = open ? searchDevices(input).filter((d) => !exclude.includes(d)) : []
  const hits = all.slice(0, 6)
  const pick = (d: Device) => { setInput(''); setOpen(false); onPick(d) }
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (active >= 0 && hits[active]) pick(hits[active])
    else if (all.length === 1 || (!onSubmit && all.length)) pick(all[0])
    else if (input.trim()) onSubmit?.(input.trim())
  }
  return (
    <form className="lookup search" role="search" onSubmit={submit} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false) }}>
      <label htmlFor={id}>{label}</label>
      <div>
        <input
          id={id}
          type="search"
          role="combobox"
          aria-expanded={hits.length > 0}
          aria-controls={`${id}-list`}
          aria-activedescendant={active >= 0 ? `${id}-${active}` : undefined}
          aria-autocomplete="list"
          autoComplete="off"
          enterKeyHint="search"
          placeholder={placeholder}
          value={input}
          onFocus={() => setOpen(true)}
          onChange={(e) => { setInput(e.target.value); setActive(-1); setOpen(true) }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') setOpen(false)
            if ((e.key !== 'ArrowDown' && e.key !== 'ArrowUp') || !hits.length) return
            e.preventDefault()
            setActive((a) => (e.key === 'ArrowDown' ? (a + 1) % hits.length : (a <= 0 ? hits.length : a) - 1))
          }}
        />
        <button type="submit" className="secondary">{onSubmit ? 'Suchen' : 'Hinzufügen'}</button>
      </div>
      {open && input.trim() !== '' && (
        <ul className="hits" id={`${id}-list`} role="listbox" aria-label="Vorschläge">
          {hits.map((d, i) => (
            <li key={keyOf(d)} id={`${id}-${i}`} role="option" aria-selected={i === active} tabIndex={-1} onClick={() => pick(d)}>
              <Thumb device={d} />
              <div><b>{d.name}</b><span>{d.year}</span></div>
            </li>
          ))}
          {!hits.length && <li className="none">Dazu finde ich kein Gerät.</li>}
        </ul>
      )}
    </form>
  )
}

export const useHeading = (key: string) => {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { heading.current?.focus({ preventScroll: true }) }, [key])
  return heading
}

const Swatches = ({ device }: { device: Device }) => <>{device.colors.map((c) => <span key={c.name}><i style={{ background: c.hex }} />{c.name}</span>)}</>

/** Alles über ein Gerät */
export function DevicePage({ device, color, onColor, go, onQuiz }: { device: Device; color: number; onColor: (i: number) => void; go: Navigate; onQuiz: () => void }) {
  const heading = useHeading(keyOf(device))
  const catalog = catalogOf(device)
  const specs = specsOf(device)
  const fromCommunity = communityOf(device)
  const looks = looksOf(device)
  const similar = similarDevices(device)
  const groups = SPEC_GROUPS.map((g) => ({ label: g.label, rows: Object.entries(g.fields).filter(([id]) => specs[id as SpecId]) })).filter((g) => g.rows.length)
  return (
    <>
      <nav className="crumbs" aria-label="Du bist hier">
        <PageLink page={{ kind: 'search', query: '' }} go={go}>Geräte</PageLink>
        <PageLink page={{ kind: 'search', query: '', series: brandOf(catalog).id }} go={go}>{brandOf(catalog).label}</PageLink>
        {brandOf(catalog).catalogs.length > 1 && <PageLink page={{ kind: 'search', query: '', series: catalog.id }} go={go}>{catalog.label}</PageLink>}
      </nav>
      <h1 ref={heading} tabIndex={-1} className="result" data-long={device.name.length > 18}>{device.name}</h1>
      <p className="lead">Erschienen {device.year}</p>
      {device.colors.length > 1 ? (
        <fieldset className="tints">
          <legend>Farbe: <b>{device.colors[color]?.name}</b></legend>
          {device.colors.map((c, i) => (
            <button key={c.name} type="button" aria-pressed={i === color} aria-label={c.name} title={c.name} onClick={() => onColor(i)}><i style={{ background: c.hex }} /></button>
          ))}
        </fieldset>
      ) : <p className="help">Nur in {device.colors[0].name}</p>}
      <div className="actions">
        <PageLink className="button primary" page={{ kind: 'compare', keys: [keyOf(device)] }} go={go}>Vergleichen</PageLink>
        <button type="button" onClick={onQuiz}>Ist es das wirklich?</button>
      </div>

      {groups.map((g) => (
        <section key={g.label} className="facts">
          <h2>{g.label}</h2>
          <dl>{g.rows.map(([id, label]) => <div key={id}><dt>{label}</dt><dd>{unbroken(specs[id as SpecId]!)}</dd></div>)}</dl>
        </section>
      ))}

      {looks.length > 0 && (
        <section className="facts">
          <h2>Daran erkennst du es</h2>
          <dl>{looks.map((l) => <div key={l.id}><dt>{l.label}</dt><dd>{l.value}</dd></div>)}</dl>
          {device.tip && <p className="tip">{device.tip}</p>}
        </section>
      )}

      <section className="facts">
        <h2>Nummern</h2>
        <dl>
          <div><dt>Modellnummer</dt><dd>{device.modelNumbers.join(', ') || 'noch nicht erfasst'}</dd></div>
          {device.caseNumbers && <div><dt>Ladecase</dt><dd>{device.caseNumbers.join(', ')}</dd></div>}
          {device.identifiers && <div><dt>Kennung</dt><dd>{device.identifiers.join('; ')}</dd></div>}
          {device.partNumbers && <div><dt>Teilenummer</dt><dd>{device.partNumbers.join(', ')}</dd></div>}
        </dl>
        <p className="help">{catalog.numberHelp}</p>
      </section>

      <section className="facts">
        <h2>Ähnliche Geräte</h2>
        <ul className="matches">
          {similar.map((d) => (
            <li key={d.id}>
              <DeviceRow device={d} go={go} note={d.year} />
              <PageLink className="button" page={{ kind: 'compare', keys: [keyOf(device), keyOf(d)] }} go={go}>Vergleichen</PageLink>
            </li>
          ))}
        </ul>
      </section>

      <footer>
        {specs.source ? <>Technische Daten: <a href={specs.source}>{sourceName(specs.source)}</a>. </> : 'Technische Daten sind für dieses Gerät noch nicht erfasst. '}
        {fromCommunity && <>Vorgeschlagen <a href={`https://github.com/JoKeks2023/iDentifier/issues/${fromCommunity.issue}`}>aus der Community</a>. </>}
        Farbtöne sind Näherungen. <a href="https://github.com/JoKeks2023/iDentifier/issues/new?template=falsch-erkannt.yml">Fehler melden</a>
      </footer>
    </>
  )
}

const sourceName = (url: string) => (url.includes('support.apple.com') ? 'Apple' : url.includes('support.google.com') ? 'Google' : url.includes('wikipedia.org') ? 'Wikipedia' : new URL(url).hostname)

interface Row { label: string; cells: ReactNode[]; same: boolean }

function compareRows(devices: Device[]): { label: string; rows: Row[] }[] {
  const row = (label: string, texts: (string | undefined)[], cells: ReactNode[] = texts.map((t) => t ?? '–')): Row => ({ label, cells, same: new Set(texts).size === 1 })
  const specs = devices.map(specsOf)
  const groups = [{
    label: 'Überblick',
    rows: [
      row('Erschienen', devices.map((d) => String(d.year))),
      row('Farben', devices.map((d) => d.colors.map((c) => c.name).join()), devices.map((d) => <span className="colors" key={d.id}><Swatches device={d} /></span>)),
    ],
  }]
  for (const g of SPEC_GROUPS) {
    const rows = Object.entries(g.fields).filter(([id]) => specs.some((s) => s[id as SpecId])).map(([id, label]) => row(label, specs.map((s) => s[id as SpecId] && unbroken(s[id as SpecId]!))))
    if (rows.length) groups.push({ label: g.label, rows })
  }
  // Äußere Merkmale nur innerhalb einer Reihe: Dort sind die Fragen dieselben.
  const catalog = catalogOf(devices[0])
  if (devices.every((d) => catalogOf(d) === catalog)) {
    const looks = devices.map((d) => new Map(looksOf(d).map((l) => [l.id, l.value])))
    const rows = catalog.questions.filter((q) => looks.some((l) => l.has(q.id))).map((q) => row(questionLabel(q), looks.map((l) => l.get(q.id))))
    if (rows.length) groups.push({ label: 'Aussehen', rows })
  }
  groups.push({ label: 'Nummern', rows: [row('Modellnummer', devices.map((d) => d.modelNumbers.join(', ') || undefined))] })
  return groups
}

export const EXAMPLES = [
  ['iphone/iphone-17', 'pixel/pixel-10'],
  ['playstation-home/ps5', 'xbox/xbox-series-x', 'nintendo-handheld/switch-2'],
  ['iphone/iphone-1', 'iphone/iphone-18-pro'],
].map((keys) => keys.map(deviceOf).filter((d) => d !== undefined))

/**
 * Vergleichstabelle. Auf schmalen Bildschirmen steht die Beschriftung über den Werten, damit die Geräte die ganze Breite bekommen.
 * Sobald der Tabellenkopf aus dem Bild ist, hält eine schmale Leiste die Namen fest. Sie scrollt seitlich mit.
 */
function CompareTable({ devices, onlyDifferent, go, onRemove }: { devices: Device[]; onlyDifferent: boolean; go: Navigate; onRemove: (d: Device) => void }) {
  const head = useRef<HTMLTableSectionElement>(null)
  const bar = useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([e]) => setPinned(!e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: '-100px 0px 0px' })
    observer.observe(head.current!)
    return () => observer.disconnect()
  }, [])
  const columns = { '--n': devices.length } as CSSProperties
  return (
    <div className="compare" style={columns}>
      <div className="pinned" data-on={pinned} aria-hidden="true">
        <div ref={bar}><div>{devices.map((d) => <b key={keyOf(d)}><Thumb device={d} />{d.name}</b>)}</div></div>
      </div>
      <div className="table" tabIndex={0} role="region" aria-label="Vergleichstabelle" onScroll={(e) => { bar.current!.scrollLeft = e.currentTarget.scrollLeft }}>
        <table role="table">
          <thead ref={head} role="rowgroup">
            <tr role="row">
              <td role="cell" />
              {devices.map((d) => (
                <th key={keyOf(d)} scope="col" role="columnheader">
                  <Thumb device={d} />
                  <PageLink page={{ kind: 'device', key: keyOf(d) }} go={go}>{d.name}</PageLink>
                  <button aria-label={`${d.name} entfernen`} onClick={() => onRemove(d)}>Entfernen</button>
                </th>
              ))}
            </tr>
          </thead>
          {compareRows(devices).map((g) => {
            const rows = onlyDifferent ? g.rows.filter((r) => !r.same) : g.rows
            return rows.length > 0 && (
              <tbody key={g.label} role="rowgroup">
                <tr className="group" role="row"><th colSpan={devices.length + 1} scope="colgroup" role="columnheader"><span>{g.label}</span></th></tr>
                {rows.map((r) => (
                  <tr key={r.label} role="row" className={devices.length === 1 || !r.same ? 'differs' : undefined}>
                    <th scope="row" role="rowheader"><span>{r.label}</span></th>
                    {r.cells.map((c, i) => <td key={keyOf(devices[i])} role="cell">{c}</td>)}
                  </tr>
                ))}
              </tbody>
            )
          })}
        </table>
      </div>
    </div>
  )
}

export function ComparePage({ keys, go }: { keys: string[]; go: Navigate }) {
  const heading = useHeading('compare')
  const [onlyDifferent, setOnlyDifferent] = useState(false)
  const devices = keys.map(deviceOf).filter((d) => d !== undefined)
  const set = (next: Device[]) => go({ kind: 'compare', keys: next.map(keyOf) }, true)
  const suggestions = devices.length === 1 ? similarDevices(devices[0]) : []
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>Geräte vergleichen</h1>
      {devices.length < MAX_COMPARE && (
        <SearchBox
          label={devices.length ? 'Noch ein Gerät' : 'Welche Geräte?'}
          placeholder="z. B. iPhone 15"
          exclude={devices}
          onPick={(d) => set([...devices, d])}
        />
      )}
      {devices.length === 0 && (
        <div className="chips"><span>Oder zum Beispiel:</span>{EXAMPLES.map((x) => <button key={keyOf(x[0])} onClick={() => set(x)}>{x.map((d) => d.name).join(' und ')}</button>)}</div>
      )}
      {suggestions.length > 0 && (
        <div className="chips"><span>Oft verwechselt mit:</span>{suggestions.map((d) => <button key={d.id} onClick={() => set([...devices, d])}>{d.name}</button>)}</div>
      )}
      {devices.length > 0 && (
        <>
          {devices.length > 1 && (
            <label className="check"><input type="checkbox" checked={onlyDifferent} onChange={(e) => setOnlyDifferent(e.target.checked)} /> Nur Unterschiede zeigen</label>
          )}
          <CompareTable devices={devices} onlyDifferent={onlyDifferent && devices.length > 1} go={go} onRemove={(d) => set(devices.filter((x) => x !== d))} />
          <footer>Ein Strich heißt: nicht erfasst oder nicht vorhanden. Die Quelle steht auf der Seite des Geräts.</footer>
        </>
      )}
    </>
  )
}

/** Alle Geräte zum Stöbern, mit Suche und Auswahl von Marke und Reihe */
export function SearchPage({ query, series = '', go }: { query: string; series?: string; go: Navigate }) {
  const heading = useHeading('search')
  const [input, setInput] = useState(query)
  useEffect(() => setInput(query), [query])
  const catalog = catalogs.find((c) => c.id === series)
  const brand = catalog ? brandOf(catalog) : brands.find((b) => b.id === series)
  const shown = catalog ? [catalog] : brand?.catalogs
  const hits = (input.trim() ? searchDevices(input) : [...allDevices].sort((a, b) => b.year - a.year)).filter((d) => !shown || shown.includes(catalogOf(d)))
  const [limit, setLimit] = useState(40)
  useEffect(() => setLimit(40), [input, series])
  const show = (next?: string) => go({ kind: 'search', query: input.trim(), series: next }, true)
  // Vor dem Verlassen steht die Suche in der Adresse, damit „Zurück“ wieder zur selben Liste führt.
  const leave: Navigate = (page) => { show(series); go(page) }
  // Auf dem Handy laufen die Auswahlreihen aus dem Bild. Die gewählte Marke und Reihe soll trotzdem zu sehen sein.
  const tabs = useRef<HTMLDivElement>(null)
  useEffect(() => {
    for (const b of tabs.current!.querySelectorAll<HTMLElement>('[aria-pressed="true"]')) b.parentElement!.scrollLeft = b.offsetLeft - (b.parentElement!.clientWidth - b.offsetWidth) / 2
  }, [series])
  const chip = (label: string, id: string | undefined, active: boolean) => <button key={label} type="button" aria-pressed={active} onClick={() => show(id)}>{label}</button>
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>{catalog && brand ? (brand.catalogs.length > 1 ? `${brand.label}: ${catalog.label}` : brand.label) : brand ? `Alles von ${brand.label}` : 'Alle Geräte'}</h1>
      <form className="lookup filter" role="search" onSubmit={(e) => { e.preventDefault(); show(series) }}>
        <label htmlFor="all-search">Name, Farbe, Jahr oder Modellnummer</label>
        <input id="all-search" type="search" autoComplete="off" value={input} placeholder="z. B. iPhone blau 2023" onChange={(e) => setInput(e.target.value)} />
      </form>
      <div ref={tabs}>
        <div className="tabs" role="group" aria-label="Marke">
          {chip('Alle Marken', undefined, !brand)}
          {brands.map((b) => chip(b.label, b.id, b === brand))}
        </div>
        {brand && brand.catalogs.length > 1 && (
          <div className="tabs small" role="group" aria-label="Reihe">
            {chip('Alle', brand.id, !catalog)}
            {brand.catalogs.map((c) => chip(c.label, c.id, c === catalog))}
          </div>
        )}
      </div>
      <p className="count" role="status">{hits.length === 1 ? '1 Gerät' : `${hits.length} Geräte`}</p>
      <ul className="matches">{hits.slice(0, limit).map((d) => <li key={keyOf(d)}><DeviceRow device={d} go={leave} color={searchedColor(d, input)} /></li>)}</ul>
      {hits.length > limit && <button className="unknown" onClick={() => setLimit(limit + 80)}>Mehr anzeigen</button>}
      {hits.length === 0 && <p className="help">Dazu finde ich {brand ? `bei ${brand.label} ` : ''}nichts. Weniger Wörter helfen oft. {/\d/.test(input) && UNKNOWN_NUMBER}</p>}
      {hits.length <= limit && <p className="help suggest">Nicht dabei? <PageLink page={{ kind: 'submit', series: catalog?.id }} go={leave}>Gerät vorschlagen</PageLink></p>}
    </>
  )
}

/** Titel und Beschreibung für Browser, Suchmaschinen und geteilte Links */
export function pageMeta(page?: Page): { title: string; description: string } {
  const device = page?.kind === 'device' ? deviceOf(page.key) : undefined
  if (device) {
    const s = specsOf(device)
    const facts = [s.chip, s.display, s.weight].filter(Boolean).join(', ')
    return {
      title: `${device.name} (${device.year}): Daten, Farben und Modellnummern – iDentifier`,
      description: `${device.name} von ${device.year}: ${facts ? `${facts}. ` : ''}Farben ${device.colors.slice(0, 5).map((c) => c.name).join(', ')}.${device.modelNumbers.length ? ` Modellnummern ${device.modelNumbers.slice(0, 5).join(', ')}.` : ''} Mit ähnlichen Geräten vergleichen.`,
    }
  }
  if (page?.kind === 'compare') {
    const names = page.keys.map((k) => deviceOf(k)?.name).filter(Boolean)
    return { title: `${names.length > 1 ? names.join(' oder ') : 'Geräte vergleichen'} – iDentifier`, description: 'Handys, Tablets, Computer, Uhren, Kopfhörer und Konsolen nebeneinander: technische Daten, Farben, Maße und Aussehen.' }
  }
  if (page?.kind === 'submit') return { title: 'Gerät vorschlagen – iDentifier', description: 'Fehlt ein Gerät? Schlag es mit Farben, Merkmalen und Modellnummern vor.' }
  if (page?.kind === 'search') return { title: 'Alle Geräte – iDentifier', description: `${allDevices.length} Geräte aus ${catalogs.length} Reihen von Apple, Google, Nintendo, PlayStation und Xbox mit Farben, Modellnummern und technischen Daten.` }
  return { title: 'iDentifier – Welches Gerät ist das?', description: 'Finde mit ein paar einfachen Fragen heraus, welches Gerät du vor dir hast: iPhone, iPad, Mac, Apple Watch, AirPods, Google Pixel, Nintendo, PlayStation, Xbox und mehr.' }
}
