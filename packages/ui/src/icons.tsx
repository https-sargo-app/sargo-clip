import type { ReactNode, SVGProps } from 'react'

/**
 * Icônes au trait relevées dans les maquettes (viewBox 24, trait 1,75).
 * Elles sont décoratives par défaut (aria-hidden) : le libellé accessible
 * doit être porté par le bouton ou le lien qui les contient.
 */
export type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & { size?: number }

/**
 * `mirror` : icône orientée (flèche, chevron, annuler/rétablir), retournée dans les langues
 * écrites de droite à gauche (classe `sc-mirror`, voir base.css).
 */
function makeIcon(
  name: string,
  body: ReactNode,
  defaults: SVGProps<SVGSVGElement> = {},
  mirror = false,
) {
  const Icon = ({ size = 16, strokeWidth = 1.75, className, ...rest }: IconProps) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      style={{ flex: 'none', display: 'block' }}
      {...defaults}
      {...rest}
      className={[mirror && 'sc-mirror', className].filter(Boolean).join(' ') || undefined}
    >
      {body}
    </svg>
  )
  Icon.displayName = `Icon${name}`
  return Icon
}

export const IconChevronDown = makeIcon('ChevronDown', <path d="m6 9 6 6 6-6" />)
export const IconSearch = makeIcon(
  'Search',
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </>,
)
export const IconPlus = makeIcon('Plus', <path d="M12 5v14M5 12h14" />)
export const IconClose = makeIcon('Close', <path d="M18 6 6 18M6 6l12 12" />)
export const IconHome = makeIcon(
  'Home',
  <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z" />,
)
export const IconLibrary = makeIcon(
  'Library',
  <>
    <rect x="3" y="5" width="18" height="14" rx="3" />
    <path d="m10 9.5 4.5 2.5-4.5 2.5z" />
  </>,
)
export const IconBell = makeIcon(
  'Bell',
  <>
    <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
  </>,
)
export const IconBookmark = makeIcon(
  'Bookmark',
  <path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />,
)
export const IconFlag = makeIcon('Flag', <path d="M5 21V4M5 4h11l-2 4 2 4H5" />)
export const IconClock = makeIcon(
  'Clock',
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </>,
)
export const IconSettings = makeIcon(
  'Settings',
  <>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
  </>,
)
export const IconUserPlus = makeIcon(
  'UserPlus',
  <>
    <path d="M16 20v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 18.5V20" />
    <circle cx="10" cy="8" r="3.5" />
    <path d="M19 8v6M22 11h-6" />
  </>,
)
export const IconPencil = makeIcon(
  'Pencil',
  <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />,
)
export const IconFolder = makeIcon(
  'Folder',
  <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z" />,
)
export const IconFolderMove = makeIcon(
  'FolderMove',
  <>
    <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H9l2 2h7.5A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5z" />
    <path d="M10 13.5h5M13 11l2.5 2.5L13 16" />
  </>,
)
export const IconCopy = makeIcon(
  'Copy',
  <>
    <rect x="8" y="8" width="13" height="13" rx="2.5" />
    <path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-8A2.5 2.5 0 0 0 3 5.5v8A2.5 2.5 0 0 0 5.5 16H8" />
  </>,
)
export const IconLink = makeIcon(
  'Link',
  <>
    <path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7" />
    <path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7" />
  </>,
)
export const IconEye = makeIcon(
  'Eye',
  <>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z" />
    <circle cx="12" cy="12" r="3" />
  </>,
)
export const IconEyeOff = makeIcon(
  'EyeOff',
  <>
    <path d="M10.6 5.1A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-2.6 3.6" />
    <path d="M6.6 6.6C3.9 8.4 2 12 2 12s3.5 7 10 7c1.9 0 3.6-.6 5-1.4" />
    <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    <path d="M3 3l18 18" />
  </>,
)
export const IconNotes = makeIcon(
  'Notes',
  <>
    <rect x="5" y="3" width="14" height="18" rx="2" />
    <path d="M9 8h6M9 12h6M9 16h3" />
  </>,
)
/** Revenir en arrière (maquette : deux triangles pleins). */
export const IconRewind = makeIcon(
  'Rewind',
  <path d="M11 6.5v11a.75.75 0 0 1-1.2.6l-7-5.5a.75.75 0 0 1 0-1.2l7-5.5a.75.75 0 0 1 1.2.6zM21 6.5v11a.75.75 0 0 1-1.2.6l-7-5.5a.75.75 0 0 1 0-1.2l7-5.5a.75.75 0 0 1 1.2.6z" />,
  { fill: 'currentColor', stroke: 'none' },
)
export const IconPen = makeIcon(
  'Pen',
  <path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />,
)
export const IconBlur = makeIcon(
  'Blur',
  <>
    <circle cx="12" cy="12" r="3" />
    <circle cx="12" cy="12" r="8.5" strokeDasharray="2.2 3" />
  </>,
)
export const IconImage = makeIcon(
  'Image',
  <>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <circle cx="9" cy="10" r="1.75" />
    <path d="M21 16l-5-5-9 9" />
  </>,
)
export const IconArchive = makeIcon(
  'Archive',
  <>
    <rect x="3" y="4" width="18" height="5" rx="1.5" />
    <path d="M5 9v9.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V9M10 13h4" />
  </>,
)
export const IconTrash = makeIcon(
  'Trash',
  <path d="M4 7h16M9 7V4.5h6V7M6.5 7l.8 12.2a1.5 1.5 0 0 0 1.5 1.3h6.4a1.5 1.5 0 0 0 1.5-1.3L17.5 7" />,
)
export const IconMore = makeIcon(
  'More',
  <>
    <circle cx="5" cy="12" r="1.75" />
    <circle cx="12" cy="12" r="1.75" />
    <circle cx="19" cy="12" r="1.75" />
  </>,
  { fill: 'currentColor', stroke: 'none' },
)
export const IconHelp = makeIcon(
  'Help',
  <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.5V14M12 17.5h.01" />,
)
export const IconGrid = makeIcon(
  'Grid',
  <>
    <rect x="4" y="4" width="7" height="7" rx="1.5" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" />
  </>,
)
export const IconList = makeIcon(
  'List',
  <path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01" />,
)
export const IconCheck = makeIcon('Check', <path d="M20 6 9 17l-5-5" />)
/** Écran (Lanceur.dc.html · Zone). */
export const IconMonitor = makeIcon(
  'Monitor',
  <>
    <rect x="3" y="4" width="18" height="12" rx="2" />
    <path d="M8 20h8M12 16v4" />
  </>,
)
/** Caméra (Lanceur.dc.html). */
export const IconCamera = makeIcon(
  'Camera',
  <>
    <rect x="3" y="6" width="13" height="12" rx="2.5" />
    <path d="m16 10 5-3v10l-5-3" />
  </>,
)
/** Micro (Lanceur.dc.html). */
export const IconMic = makeIcon(
  'Mic',
  <>
    <rect x="9" y="3" width="6" height="11" rx="3" />
    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
  </>,
)
export const IconPause = makeIcon(
  'Pause',
  <>
    <rect x="6" y="5" width="4" height="14" rx="1" />
    <rect x="14" y="5" width="4" height="14" rx="1" />
  </>,
  { fill: 'currentColor', stroke: 'none' },
)
export const IconPlay = makeIcon(
  'Play',
  <path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5z" />,
  { fill: 'currentColor', stroke: 'none' },
)
export const IconRestart = makeIcon(
  'Restart',
  <>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
  </>,
)
/** Menu (page vidéo : « Ouvrir la bibliothèque »). */
export const IconMenu = makeIcon('Menu', <path d="M4 6h16M4 12h16M4 18h16" />)
export const IconForward = makeIcon(
  'Forward',
  <>
    <path d="M21 12a9 9 0 1 1-3-6.7L21 8" />
    <path d="M21 3v5h-5" />
  </>,
)
export const IconFullscreen = makeIcon(
  'Fullscreen',
  <path d="M4 9V5a1 1 0 0 1 1-1h4M20 9V5a1 1 0 0 0-1-1h-4M4 15v4a1 1 0 0 0 1 1h4M20 15v4a1 1 0 0 1-1 1h-4" />,
)
/** Quitter le plein écran (coins tournés vers l'intérieur). */
export const IconFullscreenExit = makeIcon(
  'FullscreenExit',
  <path d="M9 4v4a1 1 0 0 1-1 1H4M15 4v4a1 1 0 0 0 1 1h4M9 20v-4a1 1 0 0 0-1-1H4M15 20v-4a1 1 0 0 1 1-1h4" />,
)
/** Partager (envoi vers une autre application). */
export const IconShare = makeIcon(
  'Share',
  <path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />,
)
/** Télécharger / exporter (Video.dc.html · onglet de téléchargement). */
export const IconDownload = makeIcon('Download', <path d="M12 4v11M7 10l5 5 5-5M4 20h16" />)

// ——— Sous-titres et montage (écrans 3, 4, 5) ———
export const IconCaptions = makeIcon(
  'Captions',
  <>
    <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
    <path d="M10 10.5a2.2 2.2 0 1 0 0 3M17 10.5a2.2 2.2 0 1 0 0 3" />
  </>,
)
export const IconScissors = makeIcon(
  'Scissors',
  <>
    <circle cx="6" cy="6" r="3" />
    <circle cx="6" cy="18" r="3" />
    <path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12" />
  </>,
)
export const IconTextCut = makeIcon(
  'TextCut',
  <>
    <path d="M4 6h16M4 12h9M4 18h6" />
    <path d="m15.5 15.5 4 4M19.5 15.5l-4 4" />
  </>,
)
export const IconUndo = makeIcon(
  'Undo',
  <>
    <path d="M9 14 4 9l5-5" />
    <path d="M4 9h11a5 5 0 0 1 0 10h-3" />
  </>,
  {},
  true,
)
export const IconRedo = makeIcon(
  'Redo',
  <>
    <path d="m15 14 5-5-5-5" />
    <path d="M20 9H9a5 5 0 0 0 0 10h3" />
  </>,
  {},
  true,
)
export const IconZoomIn = makeIcon(
  'ZoomIn',
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5M8 11h6M11 8v6" />
  </>,
)
export const IconZoomOut = makeIcon(
  'ZoomOut',
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5M8 11h6" />
  </>,
)
export const IconSplit = makeIcon('Split', <path d="M12 3v18M7 8l-4 4 4 4M17 8l4 4-4 4" />)
export const IconTimer = makeIcon(
  'Timer',
  <>
    <circle cx="12" cy="13" r="8" />
    <path d="M12 9v4l2 2M10 2h4" />
  </>,
)
export const IconInfo = makeIcon(
  'Info',
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 8h.01M11 12h1v4h1" />
  </>,
)
export const IconArrowRight = makeIcon('ArrowRight', <path d="M5 12h14M13 6l6 6-6 6" />, {}, true)
export const IconChevronRight = makeIcon('ChevronRight', <path d="m9 6 6 6-6 6" />, {}, true)
export const IconSparkle = makeIcon(
  'Sparkle',
  <path d="M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z" />,
)

/** Réglages (curseurs), panneau de la bulle. */
export const IconSliders = makeIcon(
  'Sliders',
  <>
    <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
    <circle cx="16" cy="7" r="2" />
    <circle cx="10" cy="17" r="2" />
  </>,
)
/** Couper la caméra. */
export const IconPower = makeIcon(
  'Power',
  <>
    <path d="M12 3v8" />
    <path d="M7.05 6.05a7 7 0 1 0 9.9 0" />
  </>,
)
/** Personne (fond flou derrière la personne détourée). */
export const IconPerson = makeIcon(
  'Person',
  <>
    <circle cx="12" cy="9" r="3.25" />
    <path d="M6 19c.8-3 3.2-4.5 6-4.5s5.2 1.5 6 4.5" />
  </>,
)
/** Pipette (couleur libre). */
export const IconPipette = makeIcon(
  'Pipette',
  <>
    <path d="m14 7 3 3" />
    <path d="M16.5 4.5a2.1 2.1 0 0 1 3 3L9 18l-4 1 1-4Z" />
  </>,
)
