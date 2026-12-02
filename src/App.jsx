import { useRoute } from './lib/router.js'
import { Backdrop, Sidebar, Topbar, BottomNav } from './components/Shell.jsx'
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

const TITULOS = {
  '': 'Início',
  trilha: 'Trilha de aprendizagem',
  licao: 'Lição',
  desafio: 'Desafio da unidade',
  provas: 'Raio-x das provas',
  simulado: 'Simulado',
  revisao: 'Revisão',
  desempenho: 'Desempenho',
  plano: 'Plano de estudos',
  mais: 'Mais',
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
      return <Review />
    case 'desempenho':
      return <Stats />
    case 'plano':
      return <Plan />
    case 'mais':
      return <More />
    default:
      return <Home />
  }
}

export default function App() {
  const rota = useRoute()
  const chave = rota.join('/')
  return (
    <>
      <Backdrop />
      <div className="app">
        <Sidebar rota={rota} />
        <main className="main">
          <Topbar titulo={TITULOS[rota[0] || ''] || ''} />
          <div key={chave}>
            <Pagina rota={rota} />
          </div>
        </main>
      </div>
      <BottomNav rota={rota} />
    </>
  )
}
