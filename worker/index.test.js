import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import { checkSubmission, fromIssue } from '../src/data/submission'
import worker, { MAX_OPEN, MAX_PER_HOUR } from './index.js'

const SITE = 'https://jokeks2023.github.io'
const good = {
  series: 'pixel', name: 'Pixel Testgerät', year: 2026, modelNumbers: ['GTST1'], colors: [{ name: 'Feuerrot', hex: '#c4142d', family: 'red' }],
  traits: {}, specs: { chip: 'Tensor Test' }, source: 'https://example.org/test',
}
let issues, github
beforeEach(() => {
  issues = []
  github = vi.fn(async (url, init) => init?.method === 'POST' ? Response.json({ html_url: 'https://github.com/x/issues/1' }, { status: 201 }) : Response.json(issues))
  vi.stubGlobal('fetch', github)
  vi.spyOn(console, 'error').mockImplementation(() => {})
})
afterEach(() => { vi.unstubAllGlobals(); vi.restoreAllMocks() })

const send = (body, init = {}) => worker.fetch(new Request('https://worker.test/', { method: 'POST', headers: { Origin: SITE, 'Content-Type': 'application/json' }, body: typeof body === 'string' ? body : JSON.stringify(body), ...init }), { GITHUB_TOKEN: 'geheim' })
const posted = () => github.mock.calls.filter(([, init]) => init?.method === 'POST').map(([, init]) => JSON.parse(init.body))

it('legt einen Vorschlag an, den die Prüfung wieder lesen kann', async () => {
  const response = await send(good)
  expect(response.status).toBe(201)
  expect(await response.json()).toEqual({ url: 'https://github.com/x/issues/1' })
  expect(response.headers.get('Access-Control-Allow-Origin')).toBe(SITE)
  const [issue] = posted()
  expect(issue.title).toBe('Neues Gerät: Pixel Testgerät')
  expect(fromIssue(issue.body)).toEqual(good)
  expect(checkSubmission(fromIssue(issue.body)).errors).toEqual(['Beantworte mindestens drei Fragen zum Aussehen, sonst kann das Quiz das Gerät nicht finden.'])
})

it('setzt nie die Freigabe', async () => {
  expect((await send({ ...good, labels: ['aufnehmen'] })).status).toBe(400)
  await send(good)
  expect(posted().map((i) => i.labels)).toEqual([['neues-geraet', 'ohne-konto']])
})

it.each([
  ['kein JSON', '{'], ['null', 'null'], ['leerer Name', { ...good, name: ' ' }], ['Code-Ende', { ...good, tip: '```\n@jemand' }], ['HTML', { ...good, specs: { chip: '<img>' } }],
  ['gefährlicher Schlüssel', { ...good, traits: { '`x': 'y' } }], ['zu lang', { ...good, tip: 'x'.repeat(21_000) }],
])('lehnt ab: %s', async (_, body) => {
  expect((await send(body)).status).toBe(400)
  expect(github).not.toHaveBeenCalled()
})

it('antwortet nur dem Formular', async () => {
  expect((await send(good, { headers: { Origin: 'https://example.org' } })).status).toBe(403)
  expect((await send(undefined, { method: 'GET', body: undefined })).status).toBe(405)
  expect((await send(undefined, { method: 'OPTIONS', body: undefined })).status).toBe(204)
  expect(github).not.toHaveBeenCalled()
})

it('bremst bei zu vielen Vorschlägen', async () => {
  const at = (ms) => ({ state: 'closed', created_at: new Date(Date.now() - ms).toISOString() })
  issues = Array.from({ length: MAX_PER_HOUR }, () => at(60_000))
  expect((await send(good)).status).toBe(429)
  issues = Array.from({ length: MAX_OPEN }, () => ({ ...at(9e7), state: 'open' }))
  expect((await send(good)).status).toBe(429)
  issues = Array.from({ length: 100 }, () => at(9e7))
  expect((await send(good)).status).toBe(201)
  expect(posted()).toHaveLength(1)
})

it('verrät bei Fehlern nichts über den Schlüssel', async () => {
  github.mockImplementation(async () => new Response('Bad credentials', { status: 401 }))
  const response = await send(good)
  expect(response.status).toBe(502)
  expect(await response.text()).not.toMatch(/geheim|401|credentials/)
})
