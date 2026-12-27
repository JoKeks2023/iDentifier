/**
 * Nimmt Vorschläge aus dem Formular an und legt sie auf GitHub an, damit niemand ein GitHub-Konto braucht.
 * Läuft als Cloudflare Worker. Die Datei hat keine Abhängigkeiten und lässt sich so, wie sie ist, dort einfügen.
 * Einrichtung: docs/ohne-konto.md
 *
 * Braucht ein Secret GITHUB_TOKEN, das nur Issues in diesem einen Repository schreiben darf.
 * Die gründliche Prüfung der Angaben macht .github/workflows/community.yml. Hier geht es um Form, Größe und Menge.
 */
const REPO = 'JoKeks2023/iDentifier'
const SITE = 'https://jokeks2023.github.io'
const LABEL = 'ohne-konto'
const KEYS = ['series', 'name', 'year', 'modelNumbers', 'colors', 'traits', 'specs', 'source', 'tip']
const MAX_SIZE = 20_000
/** So viele Vorschläge ohne Konto gehen höchstens durch. Danach bleibt der Weg über GitHub. */
export const MAX_PER_HOUR = 10
export const MAX_OPEN = 40

const headers = { 'Access-Control-Allow-Origin': SITE, 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Max-Age': '86400', Vary: 'Origin' }
const answer = (status, body) => Response.json(body, { status, headers })
const fail = (status, error) => answer(status, { error })

/** Kein HTML, kein Code-Ende, keine Steuerzeichen: Der Text bleibt auf GitHub im Codeblock und erwähnt niemanden. */
const harmless = (x) =>
  typeof x === 'string' ? !/[\p{C}\p{Zl}\p{Zp}<>`]/u.test(x)
  : typeof x === 'object' && x !== null ? Object.entries(x).every(([k, v]) => harmless(k) && harmless(v))
  : typeof x === 'number'

async function read(request) {
  const text = await request.text()
  if (text.length > MAX_SIZE) return undefined
  try {
    const data = JSON.parse(text)
    const known = typeof data === 'object' && data !== null && Object.keys(data).every((k) => KEYS.includes(k))
    return known && typeof data.name === 'string' && data.name.trim() && data.name.length <= 60 && harmless(data) ? data : undefined
  } catch {
    return undefined
  }
}

export default {
  async fetch(request, env) {
    if (request.headers.get('Origin') !== SITE) return fail(403, 'Vorschläge gehen nur über das Formular.')
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers })
    if (request.method !== 'POST') return fail(405, 'Vorschläge gehen nur über das Formular.')
    if (Number(request.headers.get('Content-Length')) > MAX_SIZE * 4) return fail(413, 'Der Vorschlag ist zu lang.')
    const data = await read(request)
    if (!data) return fail(400, 'Die Angaben sind nicht lesbar.')

    const github = (path, init) => fetch(`https://api.github.com/repos/${REPO}/issues${path}`, {
      ...init,
      headers: { Authorization: `Bearer ${env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'iDentifier-Formular' },
    })
    try {
      // Bremse gegen Spam ohne eigenen Speicher: GitHub weiß, wie viele es zuletzt waren.
      const recent = await github(`?labels=${LABEL}&state=all&sort=created&direction=desc&per_page=100`)
      if (!recent.ok) throw new Error(`Liste: ${recent.status}`)
      const issues = await recent.json()
      const lastHour = issues.filter((i) => Date.parse(i.created_at) > Date.now() - 3_600_000).length
      if (lastHour >= MAX_PER_HOUR || issues.filter((i) => i.state === 'open').length >= MAX_OPEN) return fail(429, 'Gerade kommen zu viele Vorschläge an. Versuch es später noch einmal.')

      // Die Labels stehen fest. Aus dem Formular darf nie „aufnehmen“ kommen, das wäre die Freigabe.
      const created = await github('', {
        method: 'POST',
        body: JSON.stringify({
          title: `Neues Gerät: ${data.name}`,
          labels: ['neues-geraet', LABEL],
          body: `### Gerät\n\n\`${data.name}\`\n\n### Daten\n\n\`\`\`json\n${JSON.stringify(data)}\n\`\`\`\n\n### Noch etwas?\n\nKam ohne GitHub-Konto über das Formular.\n`,
        }),
      })
      if (!created.ok) throw new Error(`Anlegen: ${created.status}`)
      return answer(201, { url: (await created.json()).html_url })
    } catch (e) {
      console.error(e) // steht in den Logs von Cloudflare
      return fail(502, 'GitHub nimmt den Vorschlag gerade nicht an.')
    }
  },
}
