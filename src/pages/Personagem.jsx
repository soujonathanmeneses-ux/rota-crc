import { useStore } from '../lib/store.jsx'
import { caminhanteSVG, AVATAR_PADRAO, PELES, CABELOS, CORES_CABELO, CHAPEUS, JAQUETAS, GENEROS } from '../components/avatar.js'
import { RotateCcw } from '../components/icons.jsx'

function Grupo({ titulo, lista, valor, onPick, cor }) {
  return (
    <div className="av-grupo">
      <div className="eyebrow">{titulo}</div>
      <div className="av-opcoes" role="radiogroup" aria-label={titulo}>
        {lista.map((o) => (
          <button
            key={o.id}
            role="radio"
            aria-checked={valor === o.id}
            className={`av-op ${cor ? 'cor' : ''} ${valor === o.id ? 'on' : ''}`}
            onClick={() => onPick(o.id)}
            title={o.nome}
          >
            {cor ? <span className="sw" style={{ background: o.c }} /> : o.nome}
            {cor && <span className="sr-only">{o.nome}</span>}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Personagem() {
  const { state, dispatch } = useStore()
  const av = { ...AVATAR_PADRAO, ...(state.avatar || {}) }
  const set = (k) => (v) => dispatch({ type: 'avatar', avatar: { ...av, [k]: v } })
  const svg = `<svg viewBox="-60 -110 120 120" aria-hidden="true">${caminhanteSVG(av, { x: 0, y: 0, s: 1 })}</svg>`
  return (
    <div className="page narrow">
      <section className="hero glass av-hero">
        <div className="av-palco">
          <div className="av-chao" />
          <div className="av-fig" dangerouslySetInnerHTML={{ __html: svg }} />
        </div>
        <div>
          <span className="eyebrow">Quem faz a trilha</span>
          <h1 style={{ marginTop: 6 }}>Seu personagem</h1>
          <p className="muted" style={{ marginTop: 8 }}>É quem caminha no Início e aparece no mapa da Trilha, rumo ao CRC. Deixe com a sua cara.</p>
          <button className="btn btn-ghost" style={{ marginTop: 12 }} onClick={() => dispatch({ type: 'avatar', avatar: AVATAR_PADRAO })}><RotateCcw /> Voltar ao padrão</button>
        </div>
      </section>
      <section className="glass card-lg" style={{ marginTop: 18 }}>
        <Grupo titulo="Personagem" lista={GENEROS} valor={av.genero || (av.corpo === 'curvas' ? 'fem' : 'masc')} onPick={set('genero')} />
        <Grupo titulo="Tom de pele" lista={PELES} valor={av.pele} onPick={set('pele')} cor />
        <Grupo titulo="Cabelo" lista={CABELOS} valor={av.cabelo} onPick={set('cabelo')} />
        <Grupo titulo="Cor do cabelo" lista={CORES_CABELO} valor={av.corCabelo} onPick={set('corCabelo')} cor />
        <Grupo titulo="Na cabeça" lista={CHAPEUS} valor={av.chapeu} onPick={set('chapeu')} />
        <Grupo titulo="Jaqueta" lista={JAQUETAS} valor={av.jaqueta} onPick={set('jaqueta')} cor />
      </section>
    </div>
  )
}
