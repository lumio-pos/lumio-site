import { useRouter } from '@tanstack/react-router'
import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { Brand } from '@/components/ui/Brand'
import { ButtonLink } from '@/components/ui/ButtonLink'
import { NavLink } from '@/components/ui/NavLink'
import { headerCta, homeLink, productNav, signInNav } from '@/content/navigation'
import styles from './MobileMenu.module.css'

/** From this width the header shows every link. Same value as in the CSS of the header. */
const desktopQuery = '(width >= 54rem)'

const opensElsewhere = (event: MouseEvent) => event.metaKey || event.ctrlKey || event.shiftKey || event.altKey

/** The second half of a double click that closed the menu would press whatever lies behind it. */
function ignoreSecondClick() {
  const stopSecond = (event: globalThis.MouseEvent) => {
    if (event.detail < 2) return
    event.preventDefault()
    event.stopPropagation()
  }
  window.addEventListener('click', stopSecond, { capture: true, once: true })
}

/** The menu button and the menu it opens, for screens where the links do not fit in the header. */
export function MobileMenu() {
  const { history } = useRouter()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const openButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  const open = (event: MouseEvent) => {
    dialogRef.current?.showModal()
    // A key press has no click count. Safari would draw the focus ring after a tap too.
    closeButtonRef.current?.focus({ focusVisible: event.detail === 0 })
    setIsOpen(true)
  }

  // The dialog fires `close` for every way out, including Escape. `onClose` updates the state.
  const onClose = () => {
    setIsOpen(false)
    // Safari does not focus a button on click, so there the dialog has nothing to give focus back to,
    // and focus is still inside or already lost.
    const { activeElement, body } = document
    if (activeElement !== body && !dialogRef.current?.contains(activeElement)) return
    openButtonRef.current?.focus({ preventScroll: true, focusVisible: false })
  }

  const close = () => {
    dialogRef.current?.close()
    ignoreSecondClick()
  }

  /** Closes at once, also when the link points to the page that is already open. */
  const follow = (event: MouseEvent) => {
    if (!opensElsewhere(event)) close()
  }

  /** This button lies exactly over the one that opens the menu, so a double click there also lands here. */
  const closeOnClick = (event: MouseEvent) => {
    if (event.detail < 2) close()
  }

  useEffect(() => {
    if (!isOpen) return
    const dialog = dialogRef.current
    const root = document.documentElement
    const desktop = window.matchMedia(desktopQuery)
    const closeDialog = () => dialog?.close()
    const closeOnScrim = (event: Event) => {
      if (event.target !== dialog) return
      closeDialog()
      ignoreSecondClick()
    }

    // Where the scrollbar takes up room, padding takes its place, so the page behind does not shift.
    root.style.setProperty('--scrollbar-width', `${window.innerWidth - root.clientWidth}px`)
    root.classList.add(styles.locked!)
    dialog?.addEventListener('click', closeOnScrim)
    desktop.addEventListener('change', closeDialog)
    const unsubscribe = history.subscribe(closeDialog)

    return () => {
      root.classList.remove(styles.locked!)
      root.style.removeProperty('--scrollbar-width')
      dialog?.removeEventListener('click', closeOnScrim)
      desktop.removeEventListener('change', closeDialog)
      unsubscribe()
    }
  }, [isOpen, history])

  return (
    <div className={styles.root}>
      <button
        ref={openButtonRef}
        type="button"
        className={styles.toggle}
        aria-label="Buka menu"
        aria-haspopup="dialog"
        onClick={open}
      >
        <Bars />
      </button>
      <dialog ref={dialogRef} className={styles.menu} aria-label="Menu" onClose={onClose}>
        <div className={styles.panel}>
          <div className={styles.top}>
            <NavLink {...homeLink} className={styles.wordmark} onClick={follow}>
              <Brand />
            </NavLink>
            <button ref={closeButtonRef} type="button" className={styles.toggle} aria-label="Tutup menu" onClick={closeOnClick}>
              <Bars />
            </button>
          </div>
          <nav aria-label="Navigasi utama">
            <ul>
              {productNav.map((item) => (
                <li key={item.label}>
                  <NavLink {...item.link} className={styles.link} onClick={follow}>
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className={styles.actions}>
            <ButtonLink {...signInNav.link} variant="secondary" size="large" fullWidth onClick={follow}>
              {signInNav.label}
            </ButtonLink>
            <ButtonLink {...headerCta.link} size="large" fullWidth onClick={follow}>
              {headerCta.label}
            </ButtonLink>
          </div>
        </div>
      </dialog>
    </div>
  )
}

/** The three bars from Figma. In the open menu they turn into a cross. */
function Bars() {
  return (
    <svg className={styles.bars} viewBox="0 0 22 16.5" aria-hidden="true">
      <rect width="22" height="2.5" rx="1.2" />
      <rect y="7" width="22" height="2.5" rx="1.2" />
      <rect y="14" width="22" height="2.5" rx="1.2" />
    </svg>
  )
}
