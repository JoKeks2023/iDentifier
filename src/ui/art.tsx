import type { ReactNode } from 'react'
import { catalogOf } from '../data/catalogs'
import { traitOf, type Device } from '../data/types'
import { Chromecast, ChromecastOptionArt } from './Chromecast'
import { Console, ConsoleOptionArt } from './Consoles'
import { NintendoPad, NintendoPadOptionArt, PlaystationPad, PlaystationPadOptionArt, XboxPad, XboxPadOptionArt } from './Controllers'
import { Desktop, DesktopOptionArt } from './Desktop'
import { Display, DisplayOptionArt } from './Display'
import { Echo, EchoOptionArt, FireTv, FireTvOptionArt } from './Echo'
import { Extra, ExtraOptionArt } from './Extras'
import { GalaxyBuds, GalaxyBudsOptionArt, GalaxyTab, GalaxyTabOptionArt, GalaxyWatch, GalaxyWatchOptionArt } from './GalaxyWear'
import { AppleTv, AppleTvOptionArt, HomePod, HomePodOptionArt } from './Home'
import { Galaxy, GalaxyOptionArt } from './Galaxy'
import { SonyAudio, SonyAudioOptionArt } from './SonyAudio'
import { Xiaomi, XiaomiOptionArt } from './Xiaomi'
import { Pixelbook, PixelbookOptionArt, PixelBuds, PixelBudsOptionArt, PixelWatch, PixelWatchOptionArt } from './Google'
import { Ipod, IpodOptionArt } from './Ipod'
import { FireTablet, FireTabletOptionArt, Kindle, KindleOptionArt } from './Kindle'
import { Huawei, HuaweiOptionArt } from './Huawei'
import { HuaweiWear, HuaweiWearOptionArt, HuaweiWearPair } from './HuaweiWear'
import { Beats, BeatsOptionArt, BeatsPair } from './Beats'
import { BoseAudio, BoseAudioOptionArt, BoseAudioPair } from './BoseAudio'
import { BoseSpeaker, BoseSpeakerOptionArt } from './BoseSpeaker'
import { Jbl, JblOptionArt } from './Jbl'
import { Laptop, laptopLook, laptopLookOf, LaptopOptionArt } from './Laptop'
import { Nest, NestOptionArt } from './Nest'
import { lookOf, OptionArt, Phone, phoneLook } from './Phone'
import { Pixel, PixelOptionArt } from './Pixel'
import { Pods, podsLook, podsLookOf, PodsOptionArt, type PodsLook } from './Pods'
import { Retro, RetroOptionArt } from './Retro'
import { Surface, SurfaceOptionArt, SurfaceViews } from './Surface'
import { Tablet, tabletLook, tabletLookOf, TabletOptionArt, type TabletLook } from './Tablet'
import { Watch, watchLook, watchLookOf, WatchOptionArt, type WatchLook } from './Watch'

type Trait = (id: string) => string | undefined

/** Alles, was zu einer Produktreihe gezeichnet wird */
interface Art {
  /** Nach den bisherigen Antworten */
  answers: (trait: Trait, hex?: string) => ReactNode
  /** Ein bestimmtes Gerät */
  device: (device: Device, hex?: string) => ReactNode
  /** Kleines Bild in der Ergebnisliste; fehlt es, sähen alle Einträge gleich aus */
  thumb?: (device: Device, hex?: string) => ReactNode
  Option: typeof OptionArt
}

const TabletPair = ({ look }: { look: TabletLook }) => <><Tablet side="front" look={look} /><Tablet side="back" look={look} /></>
const WatchPair = ({ look }: { look: WatchLook }) => <><Watch side="front" look={look} /><Watch side="back" look={look} /></>
const PodsPair = ({ look }: { look: PodsLook }) => <><Pods side="buds" look={look} />{look.type !== 'over' && <Pods side="case" look={look} />}</>
const PhonePair = ({ look }: { look: ReturnType<typeof lookOf> }) => <><Phone side="front" look={look} /><Phone side="back" look={look} /></>

const PixelPair = ({ trait, hex }: { trait: Trait; hex?: string }) => <><Pixel side="front" trait={trait} hex={hex} /><Pixel side="back" trait={trait} hex={hex} /></>
const pixelTrait = (d: Device, hex = d.colors[0].hex): Trait => (id) => [traitOf(d, id, d.colors.find((c) => c.hex === hex))].flat()[0]

const GalaxyPair = (p: { trait: Trait; hex?: string }) => <><Galaxy side="front" {...p} /><Galaxy side="back" {...p} /></>
const XiaomiPair = (p: { trait: Trait; hex?: string }) => <><Xiaomi side="front" {...p} /><Xiaomi side="back" {...p} /></>
const HuaweiPair = (p: { trait: Trait; hex?: string }) => <><Huawei side="front" {...p} /><Huawei side="back" {...p} /></>

/** Für Reihen, deren Zeichnung nur Merkmale und Farbe braucht */
function simple(Drawing: (props: { trait: Trait; hex?: string }) => ReactNode, Option: typeof OptionArt): Art {
  const device = (d: Device, hex = d.colors[0].hex) => <Drawing trait={(id) => [d.traits[id]].flat()[0]} hex={hex} />
  return { answers: (trait, hex) => <Drawing trait={trait} hex={hex} />, device, thumb: device, Option }
}

const PixelWatchPair = (p: { trait: Trait; hex?: string }) => <><PixelWatch side="front" {...p} /><PixelWatch side="back" {...p} /></>
const PixelBudsPair = (p: { trait: Trait; hex?: string }) => <><PixelBuds side="buds" {...p} /><PixelBuds side="case" {...p} /></>
const GalaxyWatchPair = (p: { trait: Trait; hex?: string }) => <><GalaxyWatch side="front" {...p} /><GalaxyWatch side="back" {...p} /></>
const GalaxyTabPair = (p: { trait: Trait; hex?: string }) => <><GalaxyTab side="front" {...p} /><GalaxyTab side="back" {...p} /></>
const GalaxyBudsPair = (p: { trait: Trait; hex?: string }) => <><GalaxyBuds side="buds" {...p} /><GalaxyBuds side="case" {...p} /></>
const SonyAudioPair = (p: { trait: Trait; hex?: string }) => <><SonyAudio side="main" {...p} /><SonyAudio side="detail" {...p} /></>
const KindlePair = (p: { trait: Trait; hex?: string }) => <><Kindle side="front" {...p} /><Kindle side="back" {...p} /></>
const FireTabletPair = (p: { trait: Trait; hex?: string }) => <><FireTablet side="front" {...p} /><FireTablet side="back" {...p} /></>

const Handheld = (p: { trait: Trait; hex?: string }) => <Console {...p} handheld />

const ART: Record<string, Art> = {
  iphone: {
    answers: (trait, hex) => <PhonePair look={phoneLook(trait, hex)} />,
    device: (d, hex) => <PhonePair look={lookOf(d, hex)} />,
    thumb: (d, hex) => <Phone side="back" look={lookOf(d, hex)} />,
    Option: OptionArt,
  },
  ipad: {
    answers: (trait, hex) => <TabletPair look={tabletLook(trait, hex)} />,
    device: (d, hex) => <TabletPair look={tabletLookOf(d, hex)} />,
    thumb: (d, hex) => <Tablet side="back" look={tabletLookOf(d, hex)} />,
    Option: TabletOptionArt,
  },
  macbook: {
    answers: (trait, hex) => <Laptop look={laptopLook(trait, hex)} />,
    device: (d, hex) => <Laptop look={laptopLookOf(d, hex)} />,
    Option: LaptopOptionArt,
  },
  watch: {
    answers: (trait, hex) => <WatchPair look={watchLook(trait, hex)} />,
    device: (d, hex) => <WatchPair look={watchLookOf(d, hex)} />,
    thumb: (d, hex) => <Watch side="front" look={watchLookOf(d, hex)} />,
    Option: WatchOptionArt,
  },
  airpods: {
    answers: (trait, hex) => <PodsPair look={podsLook(trait, hex)} />,
    device: (d, hex) => <PodsPair look={podsLookOf(d, hex)} />,
    thumb: (d, hex) => <Pods side="buds" look={podsLookOf(d, hex)} />,
    Option: PodsOptionArt,
  },
  pixel: {
    answers: (trait, hex) => <PixelPair trait={trait} hex={hex} />,
    device: (d, hex = d.colors[0].hex) => <PixelPair trait={pixelTrait(d, hex)} hex={hex} />,
    thumb: (d, hex = d.colors[0].hex) => <Pixel side="back" trait={pixelTrait(d, hex)} hex={hex} />,
    Option: PixelOptionArt,
  },
  galaxy: {
    answers: (trait, hex) => <GalaxyPair trait={trait} hex={hex} />,
    device: (d, hex = d.colors[0].hex) => <GalaxyPair trait={pixelTrait(d, hex)} hex={hex} />,
    thumb: (d, hex = d.colors[0].hex) => <Galaxy side="back" trait={pixelTrait(d, hex)} hex={hex} />,
    Option: GalaxyOptionArt,
  },
  pixelwatch: { ...simple(PixelWatchPair, PixelWatchOptionArt), thumb: (d, hex = d.colors[0].hex) => <PixelWatch side="back" trait={pixelTrait(d, hex)} hex={hex} /> },
  pixelbuds: { ...simple(PixelBudsPair, PixelBudsOptionArt), thumb: (d, hex = d.colors[0].hex) => <PixelBuds side="buds" trait={pixelTrait(d, hex)} hex={hex} /> },
  pixelbook: { ...simple(Pixelbook, PixelbookOptionArt), thumb: undefined },
  xiaomi: {
    answers: (trait, hex) => <XiaomiPair trait={trait} hex={hex} />,
    device: (d, hex = d.colors[0].hex) => <XiaomiPair trait={pixelTrait(d, hex)} hex={hex} />,
    thumb: (d, hex = d.colors[0].hex) => <Xiaomi side="back" trait={pixelTrait(d, hex)} hex={hex} />,
    Option: XiaomiOptionArt,
  },
  sonyaudio: {
    answers: (trait, hex) => <SonyAudioPair trait={trait} hex={hex} />,
    device: (d, hex = d.colors[0].hex) => <SonyAudioPair trait={pixelTrait(d, hex)} hex={hex} />,
    thumb: (d, hex = d.colors[0].hex) => <SonyAudio side="main" trait={pixelTrait(d, hex)} hex={hex} />,
    Option: SonyAudioOptionArt,
  },
  galaxywatch: {
    ...simple(GalaxyWatchPair, GalaxyWatchOptionArt),
    // Bei der Gear S2 ist nicht belegt, wie die Rückseite aussieht.
    device: (d, hex = d.colors[0].hex) => (d.traits.store === 'yes' || d.traits.sensor ? <GalaxyWatchPair trait={pixelTrait(d, hex)} hex={hex} /> : <GalaxyWatch side="front" trait={pixelTrait(d, hex)} hex={hex} />),
    thumb: (d, hex = d.colors[0].hex) => <GalaxyWatch side="front" trait={pixelTrait(d, hex)} hex={hex} />,
  },
  galaxytab: { ...simple(GalaxyTabPair, GalaxyTabOptionArt), thumb: (d, hex = d.colors[0].hex) => <GalaxyTab side="back" trait={pixelTrait(d, hex)} hex={hex} /> },
  galaxybuds: {
    answers: (trait, hex) => <GalaxyBudsPair trait={trait} hex={hex} />,
    device: (d, hex = d.colors[0].hex) => <GalaxyBudsPair trait={pixelTrait(d, hex)} hex={hex} />,
    thumb: (d, hex = d.colors[0].hex) => <GalaxyBuds side="buds" trait={pixelTrait(d, hex)} hex={hex} />,
    Option: GalaxyBudsOptionArt,
  },
  echo: {
    ...simple(Echo, EchoOptionArt),
    device: (d, hex = d.colors[0].hex) => <Echo trait={pixelTrait(d, hex)} hex={hex} />,
    thumb: (d, hex = d.colors[0].hex) => <Echo trait={pixelTrait(d, hex)} hex={hex} />,
  },
  huawei: {
    answers: (trait, hex) => <HuaweiPair trait={trait} hex={hex} />,
    device: (d, hex = d.colors[0].hex) => <HuaweiPair trait={pixelTrait(d, hex)} hex={hex} />,
    thumb: (d, hex = d.colors[0].hex) => <Huawei side="back" trait={pixelTrait(d, hex)} hex={hex} />,
    Option: HuaweiOptionArt,
  },
  huaweiwear: {
    ...simple(HuaweiWearPair, HuaweiWearOptionArt),
    thumb: (d, hex = d.colors[0].hex) => <HuaweiWear trait={pixelTrait(d, hex)} hex={hex} />,
  },
  beats: {
    ...simple(BeatsPair, BeatsOptionArt),
    device: (d, hex = d.colors[0].hex) => <BeatsPair trait={pixelTrait(d, hex)} hex={hex} />,
    thumb: (d, hex = d.colors[0].hex) => <Beats trait={pixelTrait(d, hex)} hex={hex} />,
  },
  boseaudio: {
    ...simple(BoseAudioPair, BoseAudioOptionArt),
    device: (d, hex = d.colors[0].hex) => <BoseAudioPair trait={pixelTrait(d, hex)} hex={hex} />,
    thumb: (d, hex = d.colors[0].hex) => <BoseAudio trait={pixelTrait(d, hex)} hex={hex} />,
  },
  bosespeaker: simple(BoseSpeaker, BoseSpeakerOptionArt),
  jblspeaker: {
    ...simple(Jbl, JblOptionArt),
    device: (d, hex = d.colors[0].hex) => <Jbl trait={pixelTrait(d, hex)} hex={hex} />,
    thumb: (d, hex = d.colors[0].hex) => <Jbl trait={pixelTrait(d, hex)} hex={hex} />,
  },
  surface: {
    ...simple(SurfaceViews, SurfaceOptionArt),
    device: (d, hex = d.colors[0].hex) => <SurfaceViews trait={pixelTrait(d, hex)} hex={hex} />,
    thumb: (d, hex = d.colors[0].hex) => <Surface trait={pixelTrait(d, hex)} hex={hex} />,
  },
  nest: simple(Nest, NestOptionArt),
  chromecast: simple(Chromecast, ChromecastOptionArt),
  'nintendo-controller': simple(NintendoPad, NintendoPadOptionArt),
  'playstation-controller': simple(PlaystationPad, PlaystationPadOptionArt),
  'xbox-controller': simple(XboxPad, XboxPadOptionArt),
  firetv: simple(FireTv, FireTvOptionArt),
  kindle: {
    ...simple(KindlePair, KindleOptionArt),
    device: (d, hex = d.colors[0].hex) => <KindlePair trait={pixelTrait(d, hex)} hex={hex} />,
    // Mit Tasten sagt die Vorderseite mehr, sonst die Rückseite
    thumb: (d, hex = d.colors[0].hex) => <Kindle side={d.traits.type === 'touch' ? 'back' : 'front'} trait={pixelTrait(d, hex)} hex={hex} />,
  },
  firetablet: { ...simple(FireTabletPair, FireTabletOptionArt), thumb: (d, hex = d.colors[0].hex) => <FireTablet side="back" trait={pixelTrait(d, hex)} hex={hex} /> },
  'nintendo-home': simple(Console, ConsoleOptionArt),
  'nintendo-handheld': simple(Handheld, ConsoleOptionArt),
  'playstation-home': simple(Console, ConsoleOptionArt),
  'playstation-handheld': simple(Handheld, ConsoleOptionArt),
  xbox: simple(Console, ConsoleOptionArt),
  desktop: simple(Desktop, DesktopOptionArt),
  ipod: simple(Ipod, IpodOptionArt),
  appletv: simple(AppleTv, AppleTvOptionArt),
  homepod: simple(HomePod, HomePodOptionArt),
  retro: simple(Retro, RetroOptionArt),
  display: simple(Display, DisplayOptionArt),
  extras: simple(Extra, ExtraOptionArt),
}

export const artOf = (device: Device) => ART[catalogOf(device).id]
export const artFor = (catalogId: string) => ART[catalogId]
