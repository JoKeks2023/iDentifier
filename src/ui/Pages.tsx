import { useEffect, useId, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent, type ReactNode } from 'react'
import { brandOf, brands, catalogOf, catalogs } from '../data/catalogs'
import { communityOf } from '../data/community'
import { allDevices, deviceOf, keyOf, looksOf, searchDevices, searchedColor, similarDevices } from '../data/find'
import { colorName, questionLabel } from '../data/facts'
import { ifixitSearch, ifixitTitle, ifixitUrl } from '../data/ifixit'
import { photoOf, photoPath, photoSource } from '../data/photos'
import { loadSpecs, SPEC_GROUPS, specsOf, specsReady, unbroken, type SpecId } from '../data/specs'
import type { Device } from '../data/types'
import { t } from '../i18n'
import { specText } from '../i18n/specs'
import { artOf } from './art'
import { fileUrl, MAX_COMPARE, urlOf, type Page } from './route'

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
        <b>{t(device.name)}</b>
        <span>{note ?? <>{device.year}{device.modelNumbers.length > 0 && ` · ${device.modelNumbers.slice(0, 4).join(', ')}${device.modelNumbers.length > 4 ? ' …' : ''}`}</>}</span>
      </div>
    </PageLink>
  )
}

/** Hilfe, wenn eine eingegebene Nummer zu keinem Gerät gehört */
export const unknownNumber = () => t('Modellnummern sehen so aus: bei Apple ein „A“ mit vier Ziffern, bei Macs geht auch die Teilenummer (z. B. MC654D/A). Bei Google sind es fünf Zeichen, vorne ein „G“. Bei Samsung beginnen sie mit „SM-“. Bei Amazon steht sie klein hinten oder unten, zum Beispiel DP75SDI. Bei Konsolen hilft der Aufkleber hinten oder unten, zum Beispiel HAC-001 oder CUH-2016A.')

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
        <button type="submit" className="secondary">{onSubmit ? t('Suchen') : t('Hinzufügen')}</button>
      </div>
      {open && input.trim() !== '' && (
        <ul className="hits" id={`${id}-list`} role="listbox" aria-label={t('Vorschläge')}>
          {hits.map((d, i) => (
            <li key={keyOf(d)} id={`${id}-${i}`} role="option" aria-selected={i === active} tabIndex={-1} onClick={() => pick(d)}>
              <Thumb device={d} />
              <div><b>{t(d.name)}</b><span>{d.year}</span></div>
            </li>
          ))}
          {!hits.length && <li className="none">{t('Dazu finde ich kein Gerät.')}</li>}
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

const Swatches = ({ device }: { device: Device }) => <>{device.colors.map((c) => <span key={c.name}><i style={{ background: c.hex }} />{colorName(device, c)}</span>)}</>

/** Alles über ein Gerät */
/** Lädt die technischen Daten nach, falls sie noch fehlen. */
function useSpecs() {
  const [state, setState] = useState<'ready' | 'loading' | 'failed'>(specsReady() ? 'ready' : 'loading')
  useEffect(() => {
    if (state !== 'loading') return
    let current = true
    loadSpecs().then(() => current && setState('ready'), () => current && setState('failed'))
    return () => { current = false }
  }, [state])
  return state
}

const PHOTO_SIDE = { left: 'Links im Bild.', right: 'Rechts im Bild.', top: 'Oben im Bild.' }

/** Echtes Foto als Ergänzung zur Zeichnung, mit Urheber und Lizenz */
function DevicePhoto({ device }: { device: Device }) {
  const [failed, setFailed] = useState(false)
  const photo = photoOf(device)
  const src = fileUrl(photoPath(device))
  if (!photo || !src || failed) return null
  return (
    <figure className="photo">
      <img src={src} width={photo.width} height={photo.height} alt={t('Foto: {name}', { name: t(device.name) })} loading="lazy" decoding="async" onError={() => setFailed(true)} />
      <figcaption>
        {photo.shows && <b>{t('Im Bild: das baugleiche {name}.', { name: photo.shows })} </b>}
        {photo.side && <b>{t(PHOTO_SIDE[photo.side])} </b>}
        <a href={photoSource(photo)}>{t('Foto')}</a>: {photo.author}, {photo.licenseUrl ? <a href={photo.licenseUrl}>{photo.license}</a> : t(photo.license)}, {t('verkleinert')}
      </figcaption>
    </figure>
  )
}

/** Plakette mit Verweis auf iFixit. Name ja, Logo nein: Das Logo erlaubt iFixit nur auf Anfrage. */
function RepairBadge({ device }: { device: Device }) {
  const title = ifixitTitle(device)
  const label = title ? t('Reparieren mit iFixit: {title}', { title }) : t('Dieses Gerät bei iFixit suchen')
  return (
    <a className="badge" href={title ? ifixitUrl(title) : ifixitSearch(t(device.name))} aria-label={label} title={label}>
      <svg viewBox="4 4 40 40" aria-hidden="true">
        <path d="M30.5 6.6a11 11 0 0 0-12.9 14.1L6.9 31.4a5.2 5.2 0 0 0 0 7.4l2.3 2.3a5.2 5.2 0 0 0 7.4 0l10.7-10.7A11 11 0 0 0 41.4 17.5l-6.2 6.2-6.4-1.7-1.7-6.4Z" />
        <circle cx="12.6" cy="35.4" r="2.3" />
      </svg>
      <span><small>{title ? t('Reparieren mit') : t('Suchen bei')}</small><b>iFixit</b></span>
    </a>
  )
}

const SpecsMissing = ({ state }: { state: ReturnType<typeof useSpecs> }) => (
  <p className="help" role="status">
    {state === 'failed' ? <>{t('Die technischen Daten ließen sich nicht laden.')} <button onClick={() => window.location.reload()}>{t('Neu laden')}</button></> : t('Technische Daten werden geladen …')}
  </p>
)

export function DevicePage({ device, color, onColor, go, onQuiz }: { device: Device; color: number; onColor: (i: number) => void; go: Navigate; onQuiz: () => void }) {
  const heading = useHeading(keyOf(device))
  const catalog = catalogOf(device)
  const loaded = useSpecs()
  const specs = specsOf(device)
  const fromCommunity = communityOf(device)
  const looks = looksOf(device)
  const similar = similarDevices(device)
  const groups = SPEC_GROUPS.map((g) => ({ label: t(g.label), rows: Object.entries(g.fields).filter(([id]) => specs[id as SpecId]) })).filter((g) => g.rows.length)
  return (
    <>
      <nav className="crumbs" aria-label={t('Du bist hier')}>
        <PageLink page={{ kind: 'search', query: '' }} go={go}>{t('Geräte')}</PageLink>
        <PageLink page={{ kind: 'search', query: '', series: brandOf(catalog).id }} go={go}>{t(brandOf(catalog).label)}</PageLink>
        {brandOf(catalog).catalogs.length > 1 && <PageLink page={{ kind: 'search', query: '', series: catalog.id }} go={go}>{t(catalog.label)}</PageLink>}
      </nav>
      <h1 ref={heading} tabIndex={-1} className="result" data-long={t(device.name).length > 18}>{t(device.name)}</h1>
      <div className="since"><p className="lead">{t('Erschienen {year}', { year: device.year })}</p><RepairBadge device={device} /></div>
      {device.colors.length > 1 ? (
        <fieldset className="tints">
          <legend>{t('Farbe:')} <b>{device.colors[color] && colorName(device, device.colors[color])}</b></legend>
          {device.colors.map((c, i) => (
            <button key={c.name} type="button" aria-pressed={i === color} aria-label={colorName(device, c)} title={colorName(device, c)} onClick={() => onColor(i)}><i style={{ background: c.hex }} /></button>
          ))}
        </fieldset>
      ) : <p className="help">{t('Nur in {color}', { color: colorName(device, device.colors[0]) })}</p>}
      <div className="actions">
        <PageLink className="button primary" page={{ kind: 'compare', keys: [keyOf(device)] }} go={go}>{t('Vergleichen')}</PageLink>
        <button type="button" onClick={onQuiz}>{t('Ist es das wirklich?')}</button>
      </div>

      <DevicePhoto device={device} />
      {loaded !== 'ready' && <SpecsMissing state={loaded} />}
      {groups.map((g) => (
        <section key={g.label} className="facts">
          <h2>{g.label}</h2>
          <dl>{g.rows.map(([id, label]) => <div key={id}><dt>{t(label)}</dt><dd>{unbroken(specText(specs[id as SpecId]!))}</dd></div>)}</dl>
        </section>
      ))}

      {looks.length > 0 && (
        <section className="facts">
          <h2>{t('Daran erkennst du es')}</h2>
          <dl>{looks.map((l) => <div key={l.id}><dt>{l.label}</dt><dd>{l.value}</dd></div>)}</dl>
          {device.tip && <p className="tip">{t(device.tip)}</p>}
        </section>
      )}

      <section className="facts">
        <h2>{t('Nummern')}</h2>
        <dl>
          {(device.modelNumbers.length > 0 || brandOf(catalog).numberExample) && <div><dt>{t('Modellnummer')}</dt><dd>{device.modelNumbers.join(', ') || t('noch nicht erfasst')}</dd></div>}
          {device.caseNumbers && <div><dt>{t('Ladecase')}</dt><dd>{device.caseNumbers.join(', ')}</dd></div>}
          {device.identifiers && <div><dt>{t('Kennung')}</dt><dd>{device.identifiers.join('; ')}</dd></div>}
          {device.partNumbers && <div><dt>{t('Teilenummer')}</dt><dd>{device.partNumbers.join(', ')}</dd></div>}
        </dl>
        <p className="help">{t(catalog.numberHelp)}</p>
      </section>

      <section className="facts">
        <h2>{t('Ähnliche Geräte')}</h2>
        <ul className="matches">
          {similar.map((d) => (
            <li key={d.id}>
              <DeviceRow device={d} go={go} note={d.year} />
              <PageLink className="button" page={{ kind: 'compare', keys: [keyOf(device), keyOf(d)] }} go={go}>{t('Vergleichen')}</PageLink>
            </li>
          ))}
        </ul>
      </section>

      <footer>
        {loaded !== 'ready' ? null : specs.source ? <>{t('Technische Daten:')} <a href={specs.source}>{sourceName(specs.source)}</a>. </> : `${t('Technische Daten sind für dieses Gerät noch nicht erfasst.')} `}
        {fromCommunity && <>{t('Vorgeschlagen')} <a href={`https://github.com/JoKeks2023/iDentifier/issues/${fromCommunity.issue}`}>{t('aus der Community')}</a>. </>}
        {t('Farbtöne sind Näherungen.')} <a href="https://github.com/JoKeks2023/iDentifier/issues/new?template=falsch-erkannt.yml">{t('Fehler melden')}</a>
      </footer>
    </>
  )
}

const sourceName = (url: string) => (url.includes('support.apple.com') ? 'Apple' : url.includes('support.google.com') ? 'Google' : url.includes('wikipedia.org') ? 'Wikipedia' : new URL(url).hostname)

interface Row { label: string; cells: ReactNode[]; same: boolean }

function compareRows(devices: Device[]): { label: string; rows: Row[] }[] {
  const row = (label: string, texts: (string | undefined)[], cells: ReactNode[] = texts.map((x) => x ?? '–')): Row => ({ label, cells, same: new Set(texts).size === 1 })
  const specs = devices.map(specsOf)
  const groups = [{
    label: t('Überblick'),
    rows: [
      row(t('Erschienen'), devices.map((d) => String(d.year))),
      row(t('Farben'), devices.map((d) => d.colors.map((c) => c.name).join()), devices.map((d) => <span className="colors" key={d.id}><Swatches device={d} /></span>)),
    ],
  }]
  for (const g of SPEC_GROUPS) {
    const rows = Object.entries(g.fields).filter(([id]) => specs.some((s) => s[id as SpecId])).map(([id, label]) => row(t(label), specs.map((s) => s[id as SpecId] && unbroken(specText(s[id as SpecId]!)))))
    if (rows.length) groups.push({ label: t(g.label), rows })
  }
  // Äußere Merkmale nur innerhalb einer Reihe: Dort sind die Fragen dieselben.
  const catalog = catalogOf(devices[0])
  if (devices.every((d) => catalogOf(d) === catalog)) {
    const looks = devices.map((d) => new Map(looksOf(d).map((l) => [l.id, l.value])))
    const rows = catalog.questions.filter((q) => looks.some((l) => l.has(q.id))).map((q) => row(questionLabel(q), looks.map((l) => l.get(q.id))))
    if (rows.length) groups.push({ label: t('Aussehen'), rows })
  }
  groups.push({ label: t('Nummern'), rows: [row(t('Modellnummer'), devices.map((d) => d.modelNumbers.join(', ') || undefined))] })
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
        <div ref={bar}><div>{devices.map((d) => <b key={keyOf(d)}><Thumb device={d} />{t(d.name)}</b>)}</div></div>
      </div>
      <div className="table" tabIndex={0} role="region" aria-label={t('Vergleichstabelle')} onScroll={(e) => { bar.current!.scrollLeft = e.currentTarget.scrollLeft }}>
        <table role="table">
          <thead ref={head} role="rowgroup">
            <tr role="row">
              <td role="cell" />
              {devices.map((d) => (
                <th key={keyOf(d)} scope="col" role="columnheader">
                  <Thumb device={d} />
                  <PageLink page={{ kind: 'device', key: keyOf(d) }} go={go}>{t(d.name)}</PageLink>
                  <button aria-label={t('{name} entfernen', { name: t(d.name) })} onClick={() => onRemove(d)}>{t('Entfernen')}</button>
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
  const loaded = useSpecs()
  const devices = keys.map(deviceOf).filter((d) => d !== undefined)
  const set = (next: Device[]) => go({ kind: 'compare', keys: next.map(keyOf) }, true)
  const suggestions = devices.length === 1 ? similarDevices(devices[0]) : []
  return (
    <>
      <h1 ref={heading} tabIndex={-1}>{t('Geräte vergleichen')}</h1>
      {devices.length < MAX_COMPARE && (
        <SearchBox
          label={devices.length ? t('Noch ein Gerät') : t('Welche Geräte?')}
          placeholder={t('z. B. {example}', { example: 'iPhone 15' })}
          exclude={devices}
          onPick={(d) => set([...devices, d])}
        />
      )}
      {devices.length === 0 && (
        <div className="chips"><span>{t('Oder zum Beispiel:')}</span>{EXAMPLES.map((x) => <button key={keyOf(x[0])} onClick={() => set(x)}>{x.map((d) => t(d.name)).join(` ${t('und')} `)}</button>)}</div>
      )}
      {suggestions.length > 0 && (
        <div className="chips"><span>{t('Oft verwechselt mit:')}</span>{suggestions.map((d) => <button key={d.id} onClick={() => set([...devices, d])}>{t(d.name)}</button>)}</div>
      )}
      {devices.length > 0 && (
        <>
          {devices.length > 1 && (
            <label className="check"><input type="checkbox" checked={onlyDifferent} onChange={(e) => setOnlyDifferent(e.target.checked)} /> {t('Nur Unterschiede zeigen')}</label>
          )}
          {loaded !== 'ready' && <SpecsMissing state={loaded} />}
          <CompareTable devices={devices} onlyDifferent={onlyDifferent && devices.length > 1} go={go} onRemove={(d) => set(devices.filter((x) => x !== d))} />
          <footer>{t('Ein Strich heißt: nicht erfasst oder nicht vorhanden. Die Quelle steht auf der Seite des Geräts.')}</footer>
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
      <h1 ref={heading} tabIndex={-1}>{catalog && brand ? (brand.catalogs.length > 1 ? `${t(brand.label)}: ${t(catalog.label)}` : t(brand.label)) : brand ? t('Alles von {brand}', { brand: t(brand.label) }) : t('Alle Geräte')}</h1>
      <form className="lookup filter" role="search" onSubmit={(e) => { e.preventDefault(); show(series) }}>
        <label htmlFor="all-search">{t('Name, Farbe, Jahr oder Modellnummer')}</label>
        <input id="all-search" type="search" autoComplete="off" value={input} placeholder={t('z. B. iPhone blau 2023')} onChange={(e) => setInput(e.target.value)} />
      </form>
      <div ref={tabs}>
        <div className="tabs" role="group" aria-label={t('Marke')}>
          {chip(t('Alle Marken'), undefined, !brand)}
          {brands.map((b) => chip(t(b.label), b.id, b === brand))}
        </div>
        {brand && brand.catalogs.length > 1 && (
          <div className="tabs small" role="group" aria-label={t('Reihe')}>
            {chip(t('Alle'), brand.id, !catalog)}
            {brand.catalogs.map((c) => chip(t(c.label), c.id, c === catalog))}
          </div>
        )}
      </div>
      <p className="count" role="status">{hits.length === 1 ? t('1 Gerät') : t('{n} Geräte', { n: hits.length })}</p>
      <ul className="matches">{hits.slice(0, limit).map((d) => <li key={keyOf(d)}><DeviceRow device={d} go={leave} color={searchedColor(d, input)} /></li>)}</ul>
      {hits.length > limit && <button className="unknown" onClick={() => setLimit(limit + 80)}>{t('Mehr anzeigen')}</button>}
      {hits.length === 0 && <p className="help">{brand ? t('Dazu finde ich bei {brand} nichts.', { brand: t(brand.label) }) : t('Dazu finde ich nichts.')} {t('Weniger Wörter helfen oft.')} {/\d/.test(input) && unknownNumber()}</p>}
      {hits.length <= limit && <p className="help suggest">{t('Nicht dabei?')} <PageLink page={{ kind: 'submit', series: catalog?.id }} go={leave}>{t('Gerät vorschlagen')}</PageLink></p>}
    </>
  )
}

/** Titel und Beschreibung für Browser, Suchmaschinen und geteilte Links */
export function pageMeta(page?: Page): { title: string; description: string } {
  const device = page?.kind === 'device' ? deviceOf(page.key) : undefined
  if (device) {
    const s = specsOf(device)
    const facts = [s.chip, s.display, s.weight].filter((x) => x !== undefined).map(specText).join(', ')
    const [name, { year }] = [t(device.name), device]
    return {
      title: `${t('{name} ({year}): Daten, Farben und Modellnummern', { name, year })} – iDentifier`,
      description: [
        t('{name} von {year}:', { name, year }),
        facts && `${facts}.`,
        t('Farben {list}.', { list: device.colors.slice(0, 5).map((c) => colorName(device, c)).join(', ') }),
        device.modelNumbers.length && t('Modellnummern {list}.', { list: device.modelNumbers.slice(0, 5).join(', ') }),
        t('Mit ähnlichen Geräten vergleichen.'),
      ].filter(Boolean).join(' '),
    }
  }
  if (page?.kind === 'compare') {
    const names = page.keys.map(deviceOf).filter((d) => d !== undefined).map((d) => t(d.name))
    return { title: `${names.length > 1 ? names.join(` ${t('oder')} `) : t('Geräte vergleichen')} – iDentifier`, description: t('Handys, Tablets, Computer, Uhren, Kopfhörer und Konsolen nebeneinander: technische Daten, Farben, Maße und Aussehen.') }
  }
  if (page?.kind === 'submit') return { title: `${t('Gerät vorschlagen')} – iDentifier`, description: t('Fehlt ein Gerät? Schlag es mit Farben, Merkmalen und Modellnummern vor.') }
  if (page?.kind === 'search') return { title: `${t('Alle Geräte')} – iDentifier`, description: t('{n} Geräte aus {series} Reihen von Apple, Samsung, Google, Xiaomi, Amazon und mehr mit Farben, Modellnummern und technischen Daten.', { n: allDevices.length, series: catalogs.length }) }
  return { title: `iDentifier – ${t('Welches Gerät ist das?')}`, description: t('Finde mit ein paar einfachen Fragen heraus, welches Gerät du vor dir hast: iPhone, iPad, Mac, Apple Watch, AirPods, Google Pixel und Nest, Samsung Galaxy, Microsoft Surface, Xiaomi, Huawei, Kindle, Echo, Kopfhörer und Lautsprecher von Sony, Beats, Bose und JBL, Nintendo, PlayStation, Xbox, Controller und mehr.') }
}
