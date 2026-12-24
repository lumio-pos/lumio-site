/** After the page has loaded and the browser has nothing to do, so what `task` loads never delays the page itself. */
export function whenIdle(task: () => void) {
  let stopped = false
  const run = () => {
    if (!stopped) task()
  }
  // Safari has no requestIdleCallback.
  const wait = () => ('requestIdleCallback' in window ? requestIdleCallback(run, { timeout: 1500 }) : setTimeout(run, 200))
  if (document.readyState === 'complete') wait()
  else window.addEventListener('load', wait, { once: true })
  return () => {
    stopped = true
    window.removeEventListener('load', wait)
  }
}
