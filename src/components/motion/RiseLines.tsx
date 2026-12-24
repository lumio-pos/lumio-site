import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import styles from './RiseLines.module.css'
import { useScene } from './useScene'

/**
 * The text of a heading. Its lines rise one after another when it is scrolled into view.
 *
 * Only the browser knows where the lines break, and that changes with the width. So the text is in the page
 * as one piece, is split when it is about to move, and is one piece again afterwards.
 */
export function RiseLines({ children: text }: { children: string }) {
  const { ref, scene } = useScene<HTMLSpanElement>()

  return (
    <span ref={ref} data-scene={scene} className={styles.heading}>
      {scene === 'shown' ? <SplitWhileMoving text={text} /> : text}
    </span>
  )
}

function SplitWhileMoving({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const [lines, setLines] = useState<string[]>()

  // Before the paint, so the text is never seen in its final place first.
  useLayoutEffect(() => {
    const content = ref.current?.firstChild
    if (content instanceof Text) setLines(readLines(content))
  }, [])

  useEffect(() => {
    if (!lines || !ref.current) return
    // Also ends when motion is switched off on the way, which cancels the animations.
    void Promise.allSettled(ref.current.getAnimations({ subtree: true }).map(({ finished }) => finished)).then(() =>
      setLines(undefined),
    )
  }, [lines])

  return <span ref={ref}>{lines ? <Lines lines={lines} /> : text}</span>
}

/** Lines that are known beforehand. They rise at once, without waiting for a script. */
export function Lines({ lines }: { lines: readonly string[] }) {
  return lines.map((line, index) => (
    <Fragment key={index}>
      {/* Between two blocks a space takes no room, but it keeps the words apart in the text of the heading. */}
      {index > 0 && ' '}
      <span className={styles.line} style={{ '--index': index }}>
        <span className={styles.text}>{line}</span>
      </span>
    </Fragment>
  ))
}

/** The text as the browser breaks it at this width. */
function readLines(content: Text): string[] {
  const range = document.createRange()
  const lines: string[][] = []
  let lineTop: number | undefined
  for (const { 0: word, index } of content.data.matchAll(/\S+/g)) {
    range.setStart(content, index)
    range.setEnd(content, index + word.length)
    const { top } = range.getBoundingClientRect()
    if (top === lineTop) lines.at(-1)?.push(word)
    else lines.push([word])
    lineTop = top
  }
  return lines.map((words) => words.join(' '))
}
