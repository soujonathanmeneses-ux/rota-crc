import { Lightbulb, TriangleAlert, Sparkles, Scale } from 'lucide-react'
import { Rich, brl } from '../lib/text.jsx'

function P({ x }) {
  return (
    <p className="b-p">
      <Rich>{x}</Rich>
    </p>
  )
}

function Razonete({ titulo, contas }) {
  return (
    <div>
      {titulo && <div className="bp-title"><Scale />{titulo}</div>}
      <div className="taccounts">
        {contas.map((c) => {
          const d = c.d.reduce((s, [v]) => s + v, 0)
          const cr = c.c.reduce((s, [v]) => s + v, 0)
          const saldo = d - cr
          return (
            <div key={c.nome} className="tacc glass">
              <div className="nm">{c.nome}</div>
              <div className="cols">
                <div>
                  <span className="lbl">Débito</span>
                  {c.d.map(([v, r], i) => (
                    <div className="ent" key={i} style={{ animationDelay: `${i * 120}ms` }}>
                      <i>{r}</i>
                      <span className="mono">{brl(v)}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <span className="lbl" style={{ textAlign: 'right' }}>Crédito</span>
                  {c.c.map(([v, r], i) => (
                    <div className="ent" key={i} style={{ animationDelay: `${(i + c.d.length) * 120}ms` }}>
                      <i>{r}</i>
                      <span className="mono">{brl(v)}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="saldo">
                <span className="muted">Saldo</span>
                <b className="mono">
                  {saldo === 0 ? '0' : `${brl(Math.abs(saldo))} ${saldo > 0 ? 'D' : 'C'}`}
                </b>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function Balanco({ titulo, ativo = [], passivo = [], pl = [] }) {
  const soma = (l) => l.reduce((s, [, v]) => s + v, 0)
  const ta = soma(ativo)
  const tp = soma(passivo) + soma(pl)
  return (
    <div>
      {titulo && <div className="bp-title"><Scale />{titulo}</div>}
      <div className="bp glass">
        <div>
          <h5>Ativo</h5>
          {ativo.map(([n, v]) => (
            <div className="ln" key={n}><span>{n}</span><span className="mono">{brl(v)}</span></div>
          ))}
          <div className="tot"><span>Total do ativo</span><span className="mono">{brl(ta)}</span></div>
        </div>
        <div>
          <h5>Passivo</h5>
          {passivo.length ? passivo.map(([n, v]) => (
            <div className="ln" key={n}><span>{n}</span><span className="mono">{brl(v)}</span></div>
          )) : <div className="ln muted">—</div>}
          <h5 className="sub">Patrimônio líquido</h5>
          {pl.map(([n, v]) => (
            <div className="ln" key={n}><span>{n}</span><span className="mono">{brl(v)}</span></div>
          ))}
          <div className="tot"><span>Total passivo + PL</span><span className="mono">{brl(tp)}</span></div>
        </div>
      </div>
    </div>
  )
}

function Lancamento({ linhas }) {
  return (
    <div className="journal glass">
      {linhas.map(([dc, conta, v], i) => (
        <div key={i} className={`jl ${dc === 'C' ? 'cr' : ''}`}>
          <span className={`dc ${dc}`}>{dc}</span>
          <span className="acc">{conta}</span>
          <span className="mono">{brl(v)}</span>
        </div>
      ))}
    </div>
  )
}

function Dre({ linhas }) {
  return (
    <div className="dre glass">
      {linhas.map(([t, s], i) => (
        <div key={i} className={`dl ${s === '=' ? 'eq' : ''}`}>
          <span className="sg">{s}</span>
          <span>{t.replace(/^\((?:−|-)\)\s*|^(?:=|±)\s*/, '')}</span>
        </div>
      ))}
    </div>
  )
}

function Barras({ titulo, itens, total }) {
  const t = total || itens.reduce((s, [, v]) => s + v, 0)
  return (
    <div className="glass card">
      <div className="bp-title">{titulo}</div>
      <div className="stack-bar">
        {itens.map(([n, v, c]) => (
          <span key={n} style={{ flex: v, background: c }} title={n} />
        ))}
      </div>
      <div className="legend">
        {itens.map(([n, v, c]) => (
          <div key={n}>
            <span className="dot" style={{ background: c }} />
            {n}
            <b>{brl(v)}</b>
          </div>
        ))}
        <div style={{ borderTop: '1px solid var(--line)', paddingTop: 6 }}>
          <strong>Preço pago</strong>
          <b>{brl(t)}</b>
        </div>
      </div>
    </div>
  )
}

export default function Blocks({ blocos, cor }) {
  return (
    <div className="blocks" style={{ '--uc': cor }}>
      {blocos.map((b, i) => {
        switch (b.t) {
          case 'p':
            return <P key={i} x={b.x} />
          case 'h':
            return <h3 key={i} className="b-h">{b.x}</h3>
          case 'lista':
            return (
              <ul key={i} className="b-list">
                {b.itens.map((it, j) => (
                  <li key={j}><Rich>{it}</Rich></li>
                ))}
              </ul>
            )
          case 'dica':
            return (
              <div key={i} className="callout dica">
                <span className="ci"><Lightbulb /></span>
                <div><b className="t">Dica</b><Rich>{b.x}</Rich></div>
              </div>
            )
          case 'pegadinha':
            return (
              <div key={i} className="callout trap">
                <span className="ci"><TriangleAlert /></span>
                <div><b className="t">Pegadinha da FGV</b><Rich>{b.x}</Rich></div>
              </div>
            )
          case 'formula':
            return (
              <div key={i} className="formula glass">
                <span className="eyebrow">{b.titulo}</span>
                <div className="f">{b.f}</div>
                {b.legenda && <p className="muted" style={{ fontSize: 14 }}>{b.legenda}</p>}
              </div>
            )
          case 'compara':
            return (
              <div key={i} className="compare">
                {[b.a, b.b].map((lado, j) => (
                  <div key={j} className="glass">
                    <h4 style={{ color: j === 0 ? 'var(--uc, var(--accent))' : 'var(--accent-2)' }}>{lado.titulo}</h4>
                    <ul>{lado.itens.map((it, k) => <li key={k}><Rich>{it}</Rich></li>)}</ul>
                  </div>
                ))}
              </div>
            )
          case 'tabela':
            return (
              <div key={i} className="tbl-wrap glass">
                <table className="tbl">
                  <thead><tr>{b.cab.map((c, j) => <th key={j}>{c}</th>)}</tr></thead>
                  <tbody>
                    {b.linhas.map((l, j) => (
                      <tr key={j}>{l.map((c, k) => <td key={k}><Rich>{c}</Rich></td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          case 'exemplo':
            return (
              <div key={i} className="example">
                <div className="et"><Sparkles />{b.titulo}</div>
                <ol>{b.linhas.map((l, j) => <li key={j}><Rich>{l}</Rich></li>)}</ol>
              </div>
            )
          case 'linha':
            return (
              <div key={i} className="timeline">
                {b.itens.map((it, j) => (
                  <div key={j} className="tl-item"><b>{it.r}</b><span>{it.x}</span></div>
                ))}
              </div>
            )
          case 'passos':
            return (
              <div key={i} className="glass card">
                {b.titulo && <div className="eyebrow" style={{ marginBottom: 12 }}>{b.titulo}</div>}
                <div className="steps">
                  {b.itens.map((it, j) => <div key={j} className="st"><span><Rich>{it}</Rich></span></div>)}
                </div>
              </div>
            )
          case 'razonete':
            return <Razonete key={i} {...b} />
          case 'balanco':
            return <Balanco key={i} {...b} />
          case 'lancamento':
            return <Lancamento key={i} {...b} />
          case 'dre':
            return <Dre key={i} {...b} />
          case 'barras':
            return <Barras key={i} {...b} />
          default:
            return null
        }
      })}
    </div>
  )
}
