/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Base URL of the web back office. Empty until it is known. */
  readonly VITE_BACKOFFICE_URL?: string
  /** Public origin of this site. Empty until it is known. */
  readonly VITE_SITE_URL?: string
}
