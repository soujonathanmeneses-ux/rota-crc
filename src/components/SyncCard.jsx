import { useEffect, useState } from 'react'
import { useStore } from '../lib/store.jsx'
import { codigoValido, normalizar } from '../lib/sync.js'
import { ArrowRight, Check, Share2, RotateCcw, X, DevicesIcon } from './icons.jsx'

function ha(t) {
  if (!t) return ''
  const s = Math.round((Date.now() - t) / 1000)
  if (s < 45) return 'agora'
  const m = Math.round(s / 60)
  if (m < 60) return `há ${m} min`
  const h = Math.round(m / 60)
  return h < 24 ? `há ${h} h` : `há ${Math.round(h / 24)} d`
}

export default function SyncCard({ codigoLink }) {
  const { sync, avisar } = useStore()
  const [digitado, setDigitado] = useState(codigoLink || '')
  const [aberto, setAberto] = useState(!!codigoLink)
  const [ocupado, setOcupado] = useState(false)
  const [, tique] = useState(0)
  useEffect(() => {
    const t = setInterval(() => tique((x) => x + 1), 30000)
    return () => clearInterval(t)
  }, [])

  useEffect(() => {
    if (location.hash.startsWith('#/sync')) setTimeout(() => document.querySelector('.sync-card')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350)
  }, [])

  const link = sync.codigo ? `${location.origin}/#/sync/${sync.codigo}` : ''

  async function ativar() {
    setOcupado(true)
    const ok = await sync.ativar()
    setOcupado(false)
    avisar(ok ? 'Sincronização ativada' : 'Não foi possível ativar agora. Tente de novo.')
  }
  async function conectar() {
    const c = normalizar(digitado)
    if (!codigoValido(c)) return avisar('Código inválido. O formato é RC-XXXX-XXXX.')
    setOcupado(true)
    const r = await sync.conectar(c)
    setOcupado(false)
    if (r === 'ok') { avisar('Aparelho conectado: progresso juntado'); setAberto(false); if (location.hash.startsWith('#/sync')) location.hash = '#/plano' }
    else avisar(r === 'nao-encontrado' ? 'Esse código não existe na planilha.' : 'Não foi possível conectar agora.')
  }
  async function compartilhar() {
    try {
      if (navigator.share) await navigator.share({ title: 'Rota CRC', text: `Meu código de sincronização: ${sync.codigo}`, url: link })
      else { await navigator.clipboard.writeText(link); avisar('Link copiado') }
    } catch { /* cancelado */ }
  }
  async function copiar() {
    try { await navigator.clipboard.writeText(sync.codigo); avisar('Código copiado') } catch { /* sem permissão */ }
  }

  return (
    <section className="glass card-lg sync-card" style={{ marginTop: 18 }}>
      <div className="row" style={{ gap: 14, alignItems: 'flex-start' }}>
        <span className="sync-ic"><DevicesIcon weight="duotone" /></span>
        <div style={{ minWidth: 0, flex: 1 }}>
          <h2 style={{ fontSize: 18 }}>Sincronizar aparelhos</h2>
          <p className="muted" style={{ fontSize: 14, marginTop: 2 }}>
            Estude no celular e continue no computador. O progresso dos aparelhos é juntado, nada se perde.
          </p>
        </div>
      </div>

      {!sync.disponivel ? (
        <p className="muted sync-note">A sincronização está sendo configurada e chega numa próxima atualização.</p>
      ) : sync.codigo ? (
        <>
          <div className="sync-code">
            <div>
              <span className="eyebrow">Seu código</span>
              <button className="code-big mono" onClick={copiar} title="Copiar código">{sync.codigo}</button>
            </div>
            <span className={`sync-status ${sync.status}`}>
              {sync.status === 'sincronizando' ? 'Sincronizando…' : sync.status === 'erro' ? sync.erro : sync.quando ? <><Check /> Sincronizado {ha(sync.quando)}</> : 'Conectado'}
            </span>
          </div>
          <p className="muted" style={{ fontSize: 13.5, marginTop: 10 }}>
            No outro aparelho, abra o link ou vá em Plano de estudos › Já tenho um código. Guarde este código: ele é a chave do seu progresso.
          </p>
          <div className="row wrap" style={{ gap: 8, marginTop: 14 }}>
            <button className="btn btn-primary" onClick={compartilhar}><Share2 /> Enviar link para outro aparelho</button>
            <button className="btn" onClick={() => sync.agora()} disabled={sync.status === 'sincronizando'}><RotateCcw /> Sincronizar agora</button>
            <button className="btn btn-ghost" style={{ color: 'var(--muted)' }} onClick={() => { if (window.confirm('Parar de sincronizar este aparelho? O progresso dele continua salvo aqui e na planilha.')) sync.desativar() }}><X /> Desconectar este aparelho</button>
          </div>
        </>
      ) : (
        <>
          <div className="row wrap" style={{ gap: 8, marginTop: 16 }}>
            <button className="btn btn-primary" onClick={ativar} disabled={ocupado}>{ocupado && !aberto ? 'Ativando…' : 'Ativar sincronização'}</button>
            <button className={`btn ${aberto ? 'on' : ''}`} onClick={() => setAberto((x) => !x)}>Já tenho um código</button>
          </div>
          {aberto && (
            <div className="sync-join">
              <input
                type="text"
                value={digitado}
                onChange={(e) => setDigitado(e.target.value.toUpperCase())}
                placeholder="RC-XXXX-XXXX"
                className="mono"
                autoCapitalize="characters"
                autoComplete="off"
                spellCheck={false}
                onKeyDown={(e) => e.key === 'Enter' && conectar()}
              />
              <button className="btn btn-primary" onClick={conectar} disabled={ocupado}>{ocupado ? 'Conectando…' : <>Conectar <ArrowRight /></>}</button>
            </div>
          )}
          {codigoLink && <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>Você abriu um link de sincronização. Confira o código e toque em Conectar: o progresso deste aparelho será juntado ao da planilha.</p>}
        </>
      )}
    </section>
  )
}
