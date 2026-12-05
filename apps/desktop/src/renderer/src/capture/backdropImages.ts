import {
  fillCss,
  PRESET_PREFIX,
  type BackdropFill,
  type BackdropImage,
} from '../../../shared/backdrop'
import acier from '../assets/fonds/acier.png'
import ciel from '../assets/fonds/ciel.png'
import nuit from '../assets/fonds/nuit.png'
import peche from '../assets/fonds/peche.png'
import trame from '../assets/fonds/trame.png'

/**
 * Images de fond livrées avec l'application (hors connexion) : les images d'origine, pixel
 * pour pixel, tournées en paysage (PNG, sans recompression), à leurs dimensions d'origine.
 */
export const BACKDROP_IMAGE_URLS: Record<BackdropImage, string> = {
  trame,
  ciel,
  acier,
  peche,
  nuit,
}

const urlOf = (id: BackdropImage) => BACKDROP_IMAGE_URLS[id]

/** Fond CSS d'un remplissage, images fournies comprises. */
export const fillBackground = (fill: BackdropFill, none?: string) => fillCss(fill, none, urlOf)

/** Image fournie décodée pour le compositeur ; null si introuvable. */
export async function loadPresetImage(key: string): Promise<ImageBitmap | null> {
  const url = BACKDROP_IMAGE_URLS[key.slice(PRESET_PREFIX.length) as BackdropImage]
  if (!url) return null
  try {
    // <img> plutôt que fetch : l'application est chargée en file:// une fois installée.
    const img = new Image()
    img.src = url
    await img.decode()
    return await createImageBitmap(img)
  } catch {
    return null
  }
}
