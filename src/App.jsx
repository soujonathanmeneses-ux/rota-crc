import { useRoute } from './lib/router.js'
import { Sidebar, Topbar, BottomNav } from './components/Shell.jsx'
import TrilhaFundo from './components/TrilhaFundo.jsx'
import Home from './pages/Home.jsx'
import Trail from './pages/Trail.jsx'
import Lesson from './pages/Lesson.jsx'
import Challenge from './pages/Challenge.jsx'
import { Exams, ExamDetail } from './pages/Exams.jsx'
import Simulado from './pages/Simulado.jsx'
import Review from './pages/Review.jsx'
import Stats from './pages/Stats.jsx'
import Plan from './pages/Plan.jsx'
import More from './pages/More.jsx'
import Questoes from './pages/Questoes.jsx'
import Conquistas from './pages/Conquistas.jsx'
import Novidades from './pages/Novidades.jsx'
import Personagem from './pages/Personagem.jsx'
import { useEffect, useRef } from 'react'
import { useStore } from './lib/store.jsx'

const TITULOS = {
  '': 'Início',
  trilha: 'Trilha de aprendizagem',
  licao: 'Lição',
  desafio: 'Desafio da unidade',
  provas: 'Raio-x das provas',
  simulado: 'Simulado',
  revisao: 'Revisão e erros',
  desempenho: 'Desempenho',
  plano: 'Plano de estudos',
  sync: 'Sincronizar aparelhos',
  mais: 'Mais',
  questoes: 'Banco de questões',
  conquistas: 'Níveis e conquistas',
  novidades: 'Atualizações',
  personagem: 'Seu personagem',
}

function Pagina({ rota }) {
  const [a, b] = rota
  switch (a) {
    case undefined:
      return <Home />
    case 'trilha':
      return <Trail />
    case 'licao':
      return <Lesson id={b} />
    case 'desafio':
      return <Challenge id={b} />
    case 'provas':
      return b ? <ExamDetail id={b} /> : <Exams />
    case 'simulado':
      return <Simulado />
    case 'revisao':
      return <Review aba={b} />
    case 'desempenho':
      return <Stats />
    case 'plano':
      return <Plan />
    case 'sync':
      return <Plan codigoLink={b} />
    case 'mais':
      return <More />
    case 'questoes':
      return <Questoes />
    case 'conquistas':
      return <Conquistas />
    case 'novidades':
      return <Novidades />
    case 'personagem':
      return <Personagem />
    default:
      return <Home />
  }
}

const CURTOS = { trilha: 'Trilha', questoes: 'Questões', conquistas: 'Conquistas', provas: 'Raio-x', revisao: 'Revisão', plano: 'Plano', desempenho: 'Desempenho', desafio: 'Desafio' }

const ESTUDO = ['licao', 'desafio', 'simulado', 'revisao', 'questoes']

// Conta minutos de estudo ativo: aba visível, numa tela de estudo e com interação nos últimos 3 min.
function useTempoDeEstudo(rota) {
  const { dispatch } = useStore()
  const ultimo = useRef(Date.now())
  const rotaRef = useRef(rota)
  rotaRef.current = rota
  useEffect(() => {
    const marca = () => { ultimo.current = Date.now() }
    const evs = ['pointerdown', 'keydown', 'scroll', 'touchstart']
    evs.forEach((e) => window.addEventListener(e, marca, { passive: true }))
    const t = window.setInterval(() => {
      if (document.visibilityState !== 'visible') return
      if (!ESTUDO.includes(rotaRef.current[0])) return
      if (Date.now() - ultimo.current > 180000) return
      dispatch({ type: 'tempo', min: 1 })
    }, 60000)
    return () => { evs.forEach((e) => window.removeEventListener(e, marca)); window.clearInterval(t) }
  }, [dispatch])
}

export default function App() {
  const rota = useRoute()
  const chave = rota.join('/')
  useTempoDeEstudo(rota)
  return (
    <>
      <TrilhaFundo />
      <div className="app">
        <Sidebar rota={rota} />
        <main className="main">
          <Topbar titulo={TITULOS[rota[0] || ''] || ''} curto={CURTOS[rota[0]]} />
          <div key={chave}>
            <Pagina rota={rota} />
          </div>
        </main>
      </div>
      <BottomNav rota={rota} />
    </>
  )
}
