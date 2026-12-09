import { useEffect, useRef } from 'react'
import fase3Avif from '../assets/foto/bd-percorso-3-casseri-332.avif'
import fase3Webp from '../assets/foto/bd-percorso-3-casseri-332.webp'
import fase5Avif from '../assets/foto/bd-percorso-5-casa-finita-332.avif'
import fase5Webp from '../assets/foto/bd-percorso-5-casa-finita-332.webp'
import fase1Avif from '../assets/illustrazioni/bd-percorso-1-progetto-332.avif'
import fase1Webp from '../assets/illustrazioni/bd-percorso-1-progetto-332.webp'
import fase2Avif from '../assets/illustrazioni/bd-percorso-2-fondazioni-332.avif'
import fase2Webp from '../assets/illustrazioni/bd-percorso-2-fondazioni-332.webp'
import fase4Avif from '../assets/illustrazioni/bd-percorso-4-impianti-332.avif'
import fase4Webp from '../assets/illustrazioni/bd-percorso-4-impianti-332.webp'
import { tt } from '../content/bd-testi.ts'
import immagini from '../content/immagini.json'
import testi from '../content/testi.json'

// File generati da studio/immagini.mjs (PERCORSO): cinque riquadri verticali 2:3, AVIF con ripiego WebP.
// Il 3 e il 5 sono foto dell'archivio di Biodomus, gli altri illustrazioni AI del kit.
const FASI = [
  { id: 'percorso-1-progetto', avif: fase1Avif, webp: fase1Webp },
  { id: 'percorso-2-fondazioni', avif: fase2Avif, webp: fase2Webp },
  { id: 'percorso-3-casseri', avif: fase3Avif, webp: fase3Webp },
  { id: 'percorso-4-impianti', avif: fase4Avif, webp: fase4Webp },
  { id: 'percorso-5-casa-finita', avif: fase5Avif, webp: fase5Webp },
]

/**
 * Il percorso del cantiere in «Come funziona» (§2, §6.4): cinque riquadri, dal progetto alla casa finita.
 * Il terzo è una foto vera del cantiere con le pareti in casseri isolanti, il quinto una casa finita dell'archivio;
 * il primo, il secondo e il quarto sono illustrazioni di un cantiere tipo. Ogni riquadro dice cos'è («Foto» o
 * «Illustrazione»), sotto il nome della fase, e lo dice anche l'alt.
 * Su mobile una striscia che si scorre di lato, con i bordi che sfumano nella pagina; da 1024 px cinque colonne.
 * La striscia si raggiunge anche da tastiera (tabIndex 0, con un nome).
 */
export default function BdPercorso() {
  const striscia = useRef<HTMLDivElement>(null)

  // Il lazy loading del browser guarda solo in verticale: i riquadri fuori schermo a destra si caricherebbero solo
  // scorrendo, con un attimo di vuoto. Quando la striscia si avvicina li carica tutti (cinque AVIF, circa 110 kB).
  useEffect(() => {
    const elemento = striscia.current
    if (!elemento || typeof IntersectionObserver === 'undefined') return
    const osservatore = new IntersectionObserver(
      ([voce]) => {
        if (!voce.isIntersecting) return
        elemento.querySelectorAll('img').forEach((img) => {
          img.loading = 'eager'
        })
        osservatore.disconnect()
      },
      { rootMargin: '600px 0px' },
    )
    osservatore.observe(elemento)
    return () => osservatore.disconnect()
  }, [])

  const voci = FASI.map((fase) => ({ ...fase, voce: immagini.immagini.find((v) => v.id === fase.id) }))
  if (voci.some((v) => !v.voce)) return null

  return (
    <div className="bd-percorso">
      <h3 className="bd-percorso__titolo">{tt('comeFunziona.percorso.titolo')}</h3>
      <figure className="bd-percorso__figura" data-bd-illustrazione="">
        <div ref={striscia} className="bd-percorso__scorri" tabIndex={0} role="region" aria-label={tt('comeFunziona.percorso.regione')}>
          <ol className="bd-percorso__elenco">
            {voci.map(({ id, avif, webp, voce }, i) => (
              <li key={id} className="bd-percorso__fase">
                <span className="bd-percorso__immagine">
                  <picture>
                    <source type="image/avif" srcSet={avif} />
                    <img src={webp} width={voce?.width} height={voce?.height} alt={voce?.alt ?? ''} loading="lazy" decoding="async" />
                  </picture>
                </span>
                <span className="bd-percorso__etichetta">
                  <span className="bd-percorso__numero" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="bd-percorso__testi">
                    <span>{testi.comeFunziona.percorso.fasi[i] ? tt(`comeFunziona.percorso.fasi.${i}`) : null}</span>
                    <span className="bd-percorso__tipo">{voce?.tipo === 'foto' ? tt('immagini.tagFoto') : tt('comuni.illustrazione')}</span>
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <figcaption className="bd-percorso__nota">{tt('comeFunziona.percorso.nota')}</figcaption>
      </figure>
    </div>
  )
}
