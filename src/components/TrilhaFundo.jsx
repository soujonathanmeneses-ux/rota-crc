import { useEffect, useMemo, useState } from 'react'
import { useStore } from '../lib/store.jsx'
import { LICOES } from '../data/index.js'
import { PAL, cenaTrilha } from './trilhaCena.js'
import { useRoute } from '../lib/router.js'

function temaAtual() {
  return document.documentElement.getAttribute('data-theme') === 'light' ? 'claro' : 'escuro'
}

export default function TrilhaFundo() {
  const { state } = useStore()
  const [tema, setTema] = useState(temaAtual)
  useEffect(() => {
    const obs = new MutationObserver(() => setTema(temaAtual()))
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
    return () => obs.disconnect()
  }, [])
  const [largo, setLargo] = useState(() => window.innerWidth > 900)
  useEffect(() => {
    const f = () => setLargo(window.innerWidth > 900)
    window.addEventListener('resize', f)
    return () => window.removeEventListener('resize', f)
  }, [])
  const rota = useRoute()
  // o caminhante e as placas ficam no Início; nas outras telas, só o céu e as montanhas ao longe
  const completa = !rota[0]
  const faltam = LICOES.length - Object.keys(state.licoes).length
  // no computador o caminhante fica no canto esquerdo, longe da coluna de conteúdo
  const svg = useMemo(() => cenaTrilha(PAL[tema], 'bg', faltam, largo ? 230 : 300, { avatar: state.avatar, completa }), [tema, faltam, largo, state.avatar, completa])
  return (
    <div className="app-bg" aria-hidden="true">
      <div className="trilha-ceu" />
      <div className={`trilha-cena ${completa ? '' : 'so-ceu'}`} dangerouslySetInnerHTML={{ __html: svg }} />
    </div>
  )
}
