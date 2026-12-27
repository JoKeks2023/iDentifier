import { useEffect, useRef, useState } from 'react'
import type { Catalog } from '../data/types'
import { COLOR, getAlternatives, getDoubts, SHADE, type Answer } from '../engine/engine'
import { t, tq } from '../i18n'
import { DeviceRow, type Navigate } from './Pages'

function questionText(catalog: Catalog, id: string) {
  if (id === COLOR) return t('Welche Farbe hat das Gerät?')
  if (id === SHADE) return t('Welcher Farbton passt am besten?')
  return tq(id, catalog.questions.find((q) => q.id === id)?.text ?? id)
}

/** Unter dem Ergebnis: was sonst in Frage kommt und welche Antworten einen zweiten Blick wert sind */
export function Doubt({ catalog, answers, label, open, onJump }: { catalog: Catalog; answers: Answer[]; label: (i: number) => string; open: Navigate; onJump: (i: number) => void }) {
  const [asked, setAsked] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => { if (asked) heading.current?.focus() }, [asked])
  const alternatives = getAlternatives(catalog, answers)
  const doubts = asked ? getDoubts(catalog, answers) : []
  return (
    <div className="doubt">
      {alternatives.length > 0 && (
        <>
          <h2>{t('Oder vielleicht')}</h2>
          <ul className="matches">
            {alternatives.map(({ device, color }) => <li key={device.id}><DeviceRow device={device} color={color && device.colors.indexOf(color)} go={open} /></li>)}
          </ul>
        </>
      )}
      {asked ? (
        <>
          <h2 ref={heading} tabIndex={-1}>{t('Schau hier noch einmal genau hin')}</h2>
          {doubts.length > 0 && <p className="help">{t('Hier vertut man sich am ehesten. Tipp auf eine Frage, um sie neu zu beantworten.')}</p>}
          <div className="options list">
            {doubts.map((a) => (
              <button key={a.questionId} onClick={() => onJump(answers.indexOf(a))}>
                <span><b>{questionText(catalog, a.questionId)}</b><small>{t('Deine Antwort: {answer}', { answer: label(answers.indexOf(a)) })}</small></span>
              </button>
            ))}
          </div>
          <p className="tip"><b>{t('Ganz sicher ist die Modellnummer:')}</b> {t(catalog.numberHelp)}</p>
        </>
      ) : (
        <button className="unknown" onClick={() => setAsked(true)}>{t('Stimmt nicht?')}</button>
      )}
    </div>
  )
}
