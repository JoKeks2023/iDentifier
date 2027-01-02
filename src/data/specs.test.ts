import { expect, it } from 'vitest'
import amazonEchoSpecs from './specs/amazon-echo.json'
import amazonKindleSpecs from './specs/amazon-kindle.json'
import xiaomiSpecs from './specs/xiaomi.json'
import xiaomiRedmiSpecs from './specs/xiaomi-redmi.json'
import appleSpecs from './specs/apple.json'
import consoleSpecs from './specs/consoles.json'
import googleSpecs from './specs/google.json'
import sonyAudioSpecs from './specs/sony-audio.json'
import chromecastSpecs from './specs/chromecast.json'
import beatsSpecs from './specs/beats.json'
import huaweiSpecs from './specs/huawei.json'
import huaweiWearSpecs from './specs/huaweiwear.json'
import boseAudioSpecs from './specs/boseaudio.json'
import boseSpeakerSpecs from './specs/bosespeaker.json'
import jblSpecs from './specs/jbl.json'
import nestSpecs from './specs/nest.json'
import samsungSpecs from './specs/samsung.json'
import samsungASpecs from './specs/samsung-a.json'
import samsungWearSpecs from './specs/samsung-wear.json'
import surfaceSpecs from './specs/surface.json'
import nintendoControllerSpecs from './specs/nintendo-controller.json'
import playstationControllerSpecs from './specs/playstation-controller.json'
import xboxControllerSpecs from './specs/xbox-controller.json'
import { catalogs } from './catalogs'
import { community } from './community'

const specs: Record<string, Record<string, string>> = { ...appleSpecs, ...googleSpecs, ...samsungSpecs, ...samsungASpecs, ...consoleSpecs, ...samsungWearSpecs, ...amazonEchoSpecs, ...amazonKindleSpecs, ...xiaomiSpecs, ...xiaomiRedmiSpecs, ...sonyAudioSpecs, ...boseSpeakerSpecs, ...jblSpecs, ...nestSpecs, ...chromecastSpecs, ...nintendoControllerSpecs, ...playstationControllerSpecs, ...xboxControllerSpecs, ...beatsSpecs, ...boseAudioSpecs, ...surfaceSpecs, ...huaweiSpecs, ...huaweiWearSpecs }
const suggested = new Set(community.map((e) => `${e.series}/${e.device.id}`))
const keys = catalogs.flatMap((c) => c.devices.map((d) => `${c.id}/${d.id}`))

it('kennt technische Daten zu jedem eigenen Gerät', () => {
  expect(keys.filter((k) => !suggested.has(k) && !specs[k])).toEqual([])
  expect(Object.keys(specs).filter((k) => !keys.includes(k))).toEqual([])
})

// Diese Lesefehler standen schon einmal in den Daten.
it('enthält keine typischen Lesefehler', () => {
  const wrong = Object.entries(specs).filter(([k, v]) => {
    const [series] = k.split('/')
    const ports = v.ports ?? ''
    return (
      (/^(U\d|W\d)$/.test(v.chip ?? '') && !/^(extras\/airtag|airpods\/airpods-1$)/.test(k)) || // Funkchip statt Hauptchip
      (['iphone', 'ipad'].includes(series) && /MagSafe|USB-A/.test(ports)) ||
      (series === 'macbook' && !ports.includes('Kopfhörer')) ||
      (series === 'macbook' && v.charging === 'MagSafe' && !ports.includes('MagSafe')) ||
      /, ?$|, PR$/.test(v.panel ?? '')
    )
  })
  expect(wrong.map(([k]) => k)).toEqual([])
})
