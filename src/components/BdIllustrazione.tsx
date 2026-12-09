import casaGiardinoLargoAvif from '../assets/foto/bd-foto-casa-giardino-1170.avif'
import casaGiardinoLargoWebp from '../assets/foto/bd-foto-casa-giardino-1170.webp'
import casaGiardinoMobileAvif from '../assets/foto/bd-foto-casa-giardino-780.avif'
import casaGiardinoMobileWebp from '../assets/foto/bd-foto-casa-giardino-780.webp'
import villetteLargoAvif from '../assets/foto/bd-foto-villette-1170.avif'
import villetteLargoWebp from '../assets/foto/bd-foto-villette-1170.webp'
import villetteMobileAvif from '../assets/foto/bd-foto-villette-780.avif'
import villetteMobileWebp from '../assets/foto/bd-foto-villette-780.webp'
import { tt } from '../content/bd-testi.ts'
import immagini from '../content/immagini.json'

export type IdIllustrazione = 'foto-villette' | 'foto-casa-giardino'

interface Misure {
  width: number
  height: number
}

// File generati da studio/immagini.mjs (FOTO_SFUMATE): ritaglio per il telefono e ritaglio largo, AVIF con ripiego WebP.
const FILE: Record<IdIllustrazione, Record<'mobile' | 'largo', { avif: string; webp: string }>> = {
  'foto-villette': {
    mobile: { avif: villetteMobileAvif, webp: villetteMobileWebp },
    largo: { avif: villetteLargoAvif, webp: villetteLargoWebp },
  },
  'foto-casa-giardino': {
    mobile: { avif: casaGiardinoMobileAvif, webp: casaGiardinoMobileWebp },
    largo: { avif: casaGiardinoLargoAvif, webp: casaGiardinoLargoWebp },
  },
}

interface Props {
  id: IdIllustrazione
  /** verso-chiaro: in fondo all'hero scuro, la pagina passa dallo scuro al chiaro dentro l'immagine · chiaro: su fondo chiaro */
  sfumatura: 'verso-chiaro' | 'chiaro'
  /** dentro l'hero niente lazy loading (§9); altrove sì */
  subito?: boolean
}

/**
 * Immagine sfumata nella pagina (CLAUDE.md §2, §5): niente cornice, i bordi si dissolvono nel fondo (maschera CSS),
 * con una parallasse leggera da bd-motion. Oggi sono foto vere dell'archivio di Biodomus: la dicitura visibile e l'alt
 * dicono «Foto», con il credito. Un'illustrazione avrebbe «Illustrazione». Nessuna foto dice chi ha costruito la casa.
 */
export default function BdIllustrazione({ id, sfumatura, subito = false }: Props) {
  const voce = immagini.immagini.find((v) => v.id === id)
  const varianti = voce && 'varianti' in voce ? (voce.varianti as Record<'mobile' | 'largo', Misure>) : null
  if (!voce || !varianti) return null
  const file = FILE[id]
  const dicitura = voce.tipo === 'foto' ? tt('immagini.foto') : tt('comuni.illustrazione')

  return (
    <figure className={`bd-illustrazione bd-illustrazione--${sfumatura} bd-illustrazione--${id}`} data-bd-illustrazione="">
      <div className="bd-illustrazione__cornice">
        <picture>
          <source media="(max-width: 767px)" type="image/avif" srcSet={file.mobile.avif} width={varianti.mobile.width} height={varianti.mobile.height} />
          <source media="(max-width: 767px)" type="image/webp" srcSet={file.mobile.webp} width={varianti.mobile.width} height={varianti.mobile.height} />
          <source type="image/avif" srcSet={file.largo.avif} width={varianti.largo.width} height={varianti.largo.height} />
          <img
            className="bd-illustrazione__img"
            src={file.largo.webp}
            width={varianti.largo.width}
            height={varianti.largo.height}
            alt={voce.alt}
            loading={subito ? 'eager' : 'lazy'}
            fetchPriority={subito ? 'low' : undefined}
            decoding="async"
          />
        </picture>
      </div>
      <figcaption className="bd-illustrazione__nota">{dicitura}</figcaption>
    </figure>
  )
}
