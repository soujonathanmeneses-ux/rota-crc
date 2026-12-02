// Matemática Financeira e Estatística + Língua Portuguesa
export const matfin = [
  {
    id: 'mf-juros',
    titulo: 'Juros simples, compostos e descontos',
    resumo: 'As fórmulas-base e as taxas equivalentes.',
    tempo: 12,
    blocos: [
      { t: 'compara', a: { titulo: 'JUROS SIMPLES', itens: ['Juros sempre sobre o capital inicial', 'J = C × i × n', 'M = C × (1 + i × n)', 'Cresce em linha reta'] }, b: { titulo: 'JUROS COMPOSTOS', itens: ['Juros sobre juros', 'M = C × (1 + i)ⁿ', 'Padrão do mercado e das provas', 'Cresce em curva (exponencial)'] } },
      { t: 'exemplo', titulo: 'R$ 40.000 a 10% ao ano por 2 anos', linhas: ['Simples: 40.000 × (1 + 0,10 × 2) = 48.000.', 'Compostos: 40.000 × 1,10² = 40.000 × 1,21 = 48.400.'] },
      { t: 'h', x: 'Taxas' },
      { t: 'tabela', cab: ['Tipo', 'Regra', 'Exemplo'], linhas: [['Proporcional (simples)', 'Divide/multiplica direto', '12% a.a. = 1% a.m.'], ['Equivalente (compostos)', '(1 + i_anual) = (1 + i_mensal)¹²', '1% a.m. ≈ 12,68% a.a.'], ['Nominal', 'Período da taxa ≠ capitalização', '24% a.a. capitalizada mensalmente'], ['Efetiva', 'Período da taxa = capitalização', 'A nominal acima = 2% a.m. efetivos ≈ 26,82% a.a.']] },
      { t: 'h', x: 'Descontos simples' },
      { t: 'compara', a: { titulo: 'COMERCIAL (por fora)', itens: ['Calculado sobre o valor NOMINAL', 'D = N × d × n', 'O mais usado pelos bancos'] }, b: { titulo: 'RACIONAL (por dentro)', itens: ['Calculado sobre o valor ATUAL', 'A = N ÷ (1 + i × n)', 'Sempre menor que o comercial'] } },
      { t: 'dica', x: 'Na HP 12C: valor presente em PV, taxa em i, prazo em n, e peça FV. Sinais opostos para entrada e saída de caixa.' },
      { t: 'pegadinha', x: 'Taxa e prazo precisam estar na MESMA unidade (mês com mês, ano com ano) antes de qualquer conta.' },
    ],
    cards: [
      ['Montante a juros compostos', 'M = C × (1 + i)ⁿ'],
      ['Desconto comercial simples', 'D = N × d × n (sobre o valor nominal)'],
      ['Taxa equivalente anual de 1% a.m.', '(1,01)¹² − 1 ≈ 12,68% a.a.'],
    ],
    questoes: [
      {
        enunciado: 'Uma empresa aplicou R$ 40.000,00 a juros compostos de 10% ao ano, por 2 anos, sem aportes ou resgates. O montante ao final será de',
        alternativas: ['R$ 44.000,00.', 'R$ 48.000,00.', 'R$ 48.400,00.', 'R$ 49.000,00.'],
        correta: 2,
        comentario: '40.000 × 1,1² = 48.400. R$ 48.000 seria juros simples.',
      },
      {
        enunciado: 'Um título de R$ 10.000,00 foi descontado 3 meses antes do vencimento, com desconto comercial simples à taxa de 2% ao mês. O valor do desconto foi de',
        alternativas: ['R$ 566,04.', 'R$ 600,00.', 'R$ 612,08.', 'R$ 200,00.'],
        correta: 1,
        comentario: 'Desconto comercial = 10.000 × 0,02 × 3 = 600. O racional seria ≈ 566,04.',
      },
    ],
  },
  {
    id: 'mf-inflacao',
    titulo: 'Inflação, taxa real e números-índice',
    resumo: 'A fórmula de Fisher e como descontar a inflação.',
    tempo: 9,
    blocos: [
      { t: 'formula', titulo: 'Relação entre taxas (Fisher)', f: '(1 + taxa aparente) = (1 + taxa real) × (1 + inflação)', legenda: 'Nunca subtraia direto: 15% − 5% NÃO é 10% de ganho real.' },
      { t: 'exemplo', titulo: 'Rendeu 15% com inflação de 5%', linhas: ['1,15 ÷ 1,05 = 1,0952 → ganho real ≈ 9,52%.'] },
      { t: 'exemplo', titulo: 'Com imposto sobre o ganho', linhas: ['Rendimento bruto 50%, inflação 10%, ganho real de 25%.', 'Rendimento líquido = 1,25 × 1,10 − 1 = 37,5%.', 'Imposto levou 50% − 37,5% = 12,5 pontos → alíquota = 12,5 ÷ 50 = 25%.'] },
      { t: 'p', x: '**Número-índice**: compara valores com uma base (= 100). Se o índice foi de 120 para 132, a variação foi 132 ÷ 120 − 1 = 10%. **Deflação** = inflação negativa.' },
      { t: 'pegadinha', x: 'Variação acumulada de vários meses também é multiplicada: 2% e 3% = 1,02 × 1,03 − 1 = 5,06%, não 5%.' },
    ],
    cards: [
      ['Fórmula de Fisher', '(1 + aparente) = (1 + real) × (1 + inflação)'],
      ['Índice foi de 120 para 132. Variação?', '10%.'],
    ],
    questoes: [
      {
        enunciado: 'Uma aplicação teve rendimento nominal bruto de 50% no período, sobre o qual incidiu imposto sobre o ganho. A inflação foi de 10% e o ganho real obtido foi de 25%. A alíquota do imposto foi de',
        alternativas: ['12,5%.', '15%.', '20%.', '25%.'],
        correta: 3,
        comentario: 'Rendimento líquido = 1,25 × 1,10 − 1 = 37,5%. O imposto tirou 12,5 pontos de 50 → 12,5/50 = 25%.',
      },
    ],
  },
  {
    id: 'mf-series',
    titulo: 'Séries de pagamentos (prestações iguais)',
    resumo: 'Valor da prestação na tabela Price.',
    tempo: 9,
    blocos: [
      { t: 'formula', titulo: 'Prestação de série postecipada', f: 'PMT = PV × i ÷ [1 − (1 + i)⁻ⁿ]', legenda: 'Postecipada: primeira parcela ao final do 1º período. Antecipada: a primeira é no ato.' },
      { t: 'exemplo', titulo: 'Empréstimo de R$ 7.280 em 3 parcelas a 20% a.m.', linhas: ['Fator: [1 − 1,2⁻³] ÷ 0,2 = (1 − 0,5787) ÷ 0,2 ≈ 2,1065.', 'PMT = 7.280 ÷ 2,1065 ≈ 3.456.', 'Confira: 3.456/1,2 + 3.456/1,44 + 3.456/1,728 = 2.880 + 2.400 + 2.000 = 7.280.'] },
      { t: 'dica', x: 'Na HP 12C: 7280 PV, 20 i, 3 n, PMT → aparece −3.456. Se não tiver calculadora, teste as alternativas trazendo cada parcela a valor presente.' },
    ],
    cards: [['Fórmula da prestação (Price)', 'PMT = PV × i ÷ [1 − (1 + i)⁻ⁿ]']],
    questoes: [
      {
        enunciado: 'Uma empresa tomou empréstimo de R$ 7.280,00, a ser liquidado em 3 prestações mensais, iguais, sucessivas e postecipadas, a juros compostos de 20% ao mês. O valor de cada prestação é',
        alternativas: ['R$ 2.426,67.', 'R$ 2.912,00.', 'R$ 3.456,00.', 'R$ 4.368,00.'],
        correta: 2,
        comentario: 'Trazendo 3.456 a valor presente: 2.880 + 2.400 + 2.000 = 7.280. A opção A apenas dividiu por 3, ignorando os juros.',
      },
    ],
  },
  {
    id: 'mf-amortizacao',
    titulo: 'Sistemas de amortização: SAC, Price e SACRE',
    resumo: 'Achar qualquer parcela do SAC em uma linha.',
    tempo: 11,
    blocos: [
      { t: 'tabela', cab: ['Sistema', 'Amortização', 'Juros', 'Parcela'], linhas: [['SAC', 'Constante', 'Decrescentes', 'Decrescente'], ['Price (francês)', 'Crescente', 'Decrescentes', 'Constante'], ['SACRE / SAM', 'Mistura dos dois', 'Decrescentes', 'Decrescente']] },
      { t: 'formula', titulo: 'Parcela k no SAC', f: 'Parcela k = A + i × [PV − (k − 1) × A],  onde A = PV ÷ n', legenda: 'Juros sempre sobre o saldo devedor do período anterior.' },
      { t: 'exemplo', titulo: 'R$ 360.000, 24 meses, 3% a.m. (SAC)', linhas: ['A = 360.000 ÷ 24 = 15.000.', '6ª parcela: saldo antes = 360.000 − 5 × 15.000 = 285.000.', 'Juros = 3% × 285.000 = 8.550 → parcela = 23.550.'] },
      { t: 'exemplo', titulo: 'Caminho inverso: qual parcela vale R$ 15.000?', linhas: ['R$ 600.000, 50 meses, 1% a.m. → A = 12.000.', 'Juros da parcela = 15.000 − 12.000 = 3.000 → saldo anterior = 300.000.', '300.000 = 600.000 − (k − 1) × 12.000 → k − 1 = 25 → 26ª parcela.'] },
      { t: 'pegadinha', x: 'No SAC, a 1ª parcela é a MAIOR. No Price, todas são iguais, mas a amortização cresce a cada mês.' },
    ],
    cards: [
      ['SAC: o que é constante?', 'A amortização.'],
      ['Price: o que é constante?', 'A parcela (prestação).'],
      ['Juros do SAC incidem sobre…', 'O saldo devedor do período anterior.'],
    ],
    questoes: [
      {
        enunciado: 'Um financiamento de R$ 360.000,00 será pago em 24 parcelas mensais postecipadas pelo SAC, com juros de 3% ao mês sobre o saldo devedor. O valor da 6ª parcela é',
        alternativas: ['R$ 8.550,00.', 'R$ 23.550,00.', 'R$ 24.000,00.', 'R$ 25.800,00.'],
        correta: 1,
        comentario: 'A = 15.000. Saldo após 5 parcelas = 285.000. Juros = 8.550. Parcela = 23.550. R$ 25.800 é a 1ª parcela.',
      },
      {
        enunciado: 'Um empréstimo de R$ 600.000,00 será quitado pelo SAC em 50 meses, com juros de 1% ao mês. Uma das parcelas é de R$ 15.000,00. Trata-se do',
        alternativas: ['25º pagamento.', '26º pagamento.', '27º pagamento.', '30º pagamento.'],
        correta: 1,
        comentario: 'A = 12.000; juros = 3.000 → saldo anterior 300.000 → já foram amortizadas 25 parcelas → esta é a 26ª.',
      },
    ],
  },
  {
    id: 'mf-investimentos',
    titulo: 'Análise de investimentos: VPL, TIR e payback',
    resumo: 'Quando aceitar um projeto.',
    tempo: 11,
    blocos: [
      { t: 'tabela', cab: ['Ferramenta', 'O que é', 'Regra'], linhas: [['VPL', 'Soma dos fluxos trazidos a valor presente pela TMA − investimento', 'VPL > 0 → aceita'], ['TIR', 'Taxa que zera o VPL', 'TIR > TMA → aceita'], ['Payback simples', 'Tempo para recuperar o investimento (sem descontar)', 'Quanto menor, melhor'], ['Payback descontado', 'Idem, com fluxos trazidos a valor presente', 'Sempre ≥ payback simples'], ['TMA', 'Taxa mínima de atratividade (o mínimo exigido)', 'Usada para descontar']] },
      { t: 'exemplo', titulo: 'Investimento de R$ 100.000; entradas de 30.000, 40.000 e 50.000', linhas: ['Payback simples: após 2 anos recuperou 70.000; faltam 30.000 de 50.000 → 0,6 ano → 2,6 anos.', 'Payback descontado a 10%: 27.273 + 33.058 + 37.566 = 97.897 < 100.000 → passa de 3 anos.'] },
      { t: 'pegadinha', x: 'Fluxo líquido = receitas − despesas do ano. Monte a tabela acumulada antes de responder o ano do payback.' },
    ],
    cards: [
      ['TIR', 'Taxa que torna o VPL igual a zero.'],
      ['Aceitar projeto pelo VPL', 'VPL > 0.'],
      ['Payback descontado × simples', 'O descontado é sempre maior ou igual.'],
    ],
    questoes: [
      {
        enunciado: 'Um projeto exige investimento de R$ 100.000,00 e gera entradas líquidas de R$ 30.000,00, R$ 40.000,00 e R$ 50.000,00 ao final dos anos 1, 2 e 3. O payback simples ocorre',
        alternativas: ['entre 1 e 2 anos.', 'entre 2 e 3 anos.', 'exatamente em 3 anos.', 'após 3 anos.'],
        correta: 1,
        comentario: 'Acumulado: 30.000 (ano 1), 70.000 (ano 2), 120.000 (ano 3). Recupera durante o 3º ano: ≈ 2,6 anos.',
      },
      {
        enunciado: 'Um projeto exige investimento de R$ 1.000,00 hoje e gera uma única entrada de R$ 1.210,00 ao final de 2 anos. A TIR do projeto é',
        alternativas: ['10,5% ao ano.', '21% ao ano.', '10% ao ano.', '11% ao ano.'],
        correta: 2,
        comentario: '1.000 × (1 + TIR)² = 1.210 → (1 + TIR)² = 1,21 → TIR = 10% a.a.',
      },
    ],
  },
  {
    id: 'mf-probabilidade',
    titulo: 'Probabilidade',
    resumo: 'Casos favoráveis, sem reposição e binomial.',
    tempo: 9,
    blocos: [
      { t: 'formula', titulo: 'Probabilidade clássica', f: 'P(evento) = casos favoráveis ÷ casos possíveis', legenda: 'Eventos sucessivos ("e") → multiplica. Alternativos ("ou", excludentes) → soma.' },
      { t: 'exemplo', titulo: 'Sem reposição', linhas: ['Caixa com 5 bolas vermelhas e 3 azuis. Sorteio de 2, sem reposição.', 'P(as duas vermelhas) = 5/8 × 4/7 = 20/56 = 5/14 ≈ 35,7%.', 'Com reposição seria 5/8 × 5/8 = 25/64.'] },
      { t: 'h', x: 'Binomial' },
      { t: 'formula', titulo: 'k sucessos em n tentativas', f: 'P = C(n,k) × pᵏ × (1 − p)ⁿ⁻ᵏ', legenda: 'Ex.: 3 lançamentos de moeda, exatamente 2 caras = 3 × (1/2)² × (1/2) = 3/8.' },
      { t: 'pegadinha', x: 'Sem reposição, o total diminui a cada retirada (8, depois 7…). É o detalhe que a FGV usa para separar as alternativas.' },
    ],
    cards: [
      ['Probabilidade de eventos sucessivos', 'Multiplicam-se as probabilidades.'],
      ['3 lançamentos de moeda, exatamente 2 caras', '3/8'],
    ],
    questoes: [
      {
        enunciado: 'Uma caixa contém 5 bolas vermelhas e 3 azuis. Sorteando-se 2 bolas ao acaso, sem reposição, a probabilidade de ambas serem vermelhas é',
        alternativas: ['25/64.', '5/14.', '5/8.', '1/4.'],
        correta: 1,
        comentario: '5/8 × 4/7 = 20/56 = 5/14. 25/64 seria com reposição.',
      },
    ],
  },
  {
    id: 'mf-estatistica',
    titulo: 'Estatística descritiva e distribuição normal',
    resumo: 'Média, mediana, desvio e a curva em sino.',
    tempo: 10,
    blocos: [
      { t: 'tabela', cab: ['Medida', 'O que é'], linhas: [['Média', 'Soma ÷ quantidade'], ['Mediana', 'Valor do meio, com os dados em ordem'], ['Moda', 'Valor que mais se repete'], ['Variância', 'Média dos quadrados dos desvios em relação à média'], ['Desvio padrão', 'Raiz da variância (mesma unidade dos dados)'], ['Correlação', 'De −1 a +1: força e sentido da relação linear']] },
      { t: 'exemplo', titulo: 'Dados: 3, 7, 8, 12, 20', linhas: ['Média = 50 ÷ 5 = 10.', 'Mediana = 8 (o do meio).'] },
      { t: 'h', x: 'Distribuição normal' },
      { t: 'p', x: 'É **simétrica** em torno da média: 50% abaixo, 50% acima. Se 60% dos casos estão entre (média − x) e (média + x), sobram 40% nas pontas: **20% de cada lado**.' },
      { t: 'lista', itens: ['≈ 68% dentro de 1 desvio padrão da média.', '≈ 95% dentro de 2 desvios.', '≈ 99,7% dentro de 3 desvios.'] },
      { t: 'p', x: 'Na auditoria e no orçamento, a estatística aparece em **amostragem** (amostra aleatória representa a população) e em **regressão linear** (projetar vendas a partir de uma variável).' },
      { t: 'pegadinha', x: 'Mediana exige ordenar os dados primeiro. Com quantidade par, é a média dos dois do meio.' },
    ],
    cards: [
      ['Mediana', 'Valor central dos dados ordenados.'],
      ['Normal: % entre média ± 1 desvio padrão', 'Aproximadamente 68%.'],
      ['Faixa da correlação', 'De −1 a +1.'],
    ],
    questoes: [
      {
        enunciado: 'O faturamento diário de uma loja segue distribuição normal com média de R$ 50.000,00. A probabilidade de o faturamento ficar entre R$ 45.000,00 e R$ 55.000,00 é de 60%. A probabilidade de um dia ter faturamento inferior a R$ 45.000,00 é de',
        alternativas: ['20%.', '30%.', '40%.', '80%.'],
        correta: 0,
        comentario: 'Fora da faixa central sobram 40%, divididos igualmente pela simetria: 20% abaixo de 45.000.',
      },
      {
        enunciado: 'Para o conjunto de dados 12, 3, 20, 8, 7, a média e a mediana são, respectivamente,',
        alternativas: ['10 e 20.', '10 e 8.', '8 e 10.', '12 e 8.'],
        correta: 1,
        comentario: 'Média = 50/5 = 10. Ordenando (3, 7, 8, 12, 20), a mediana é 8.',
      },
    ],
  },
]

export const portugues = [
  {
    id: 'pt-interpretacao',
    titulo: 'Interpretação de frases e textos curtos',
    resumo: 'O que o autor quis dizer — e o que ele NÃO disse.',
    tempo: 8,
    blocos: [
      { t: 'p', x: 'As questões de português da prova são curtas: uma frase famosa, um cartaz, duas definições. O segredo é **não extrapolar**.' },
      { t: 'passos', titulo: 'Método em 4 passos', itens: ['Leia a frase e diga, com suas palavras, a ideia central.', 'Identifique figuras: comparação ("como"), analogia ("A é para B o que C é para D"), metáfora.', 'Pergunte: qual é a intenção? Informar, convencer, alertar, criar urgência?', 'Elimine alternativas que dizem MAIS do que o texto ou que trocam o sentido.'] },
      { t: 'exemplo', titulo: '"A leitura é para a mente o que a ginástica é para o corpo."', linhas: ['Analogia: assim como a ginástica fortalece o corpo, a leitura fortalece/enriquece a mente.', 'Errado concluir que "deve ser diária": o texto não fala de frequência.'] },
      { t: 'pegadinha', x: 'Alternativas com "sempre", "todos", "nunca" costumam extrapolar o texto.' },
    ],
    cards: [['Analogia "A é para B o que C é para D"', 'Compara relações: o papel de A em B equivale ao de C em D.']],
    questoes: [
      {
        enunciado: 'Um consultor afirmou: "O orçamento é a bússola da empresa." Com essa frase, ele quer dizer que o orçamento',
        alternativas: ['deve ser revisto diariamente.', 'orienta o rumo das decisões da empresa.', 'garante o lucro em qualquer cenário.', 'é um instrumento usado apenas em viagens de negócios.'],
        correta: 1,
        comentario: 'Metáfora: a bússola orienta a direção; o orçamento orienta as decisões. As demais extrapolam ou leem ao pé da letra.',
      },
      {
        enunciado: 'Um cartaz numa loja dizia: "Últimas unidades! Amanhã pode ser tarde." O objetivo principal do cartaz é',
        alternativas: ['informar o preço dos produtos.', 'criar senso de urgência para estimular a compra imediata.', 'pedir desculpas pela falta de estoque.', 'ensinar o cliente a planejar suas compras.'],
        correta: 1,
        comentario: 'O apelo "últimas unidades" e "amanhã pode ser tarde" busca convencer o cliente a comprar já.',
      },
    ],
  },
  {
    id: 'pt-sentido',
    titulo: 'Sentido, conectivos e reescrita',
    resumo: 'Causa, concessão, posição de palavras e paráfrase.',
    tempo: 9,
    blocos: [
      { t: 'tabela', cab: ['Relação', 'Conectivos', 'Exemplo'], linhas: [['Causa', 'porque, pois, já que, como (no início)', 'Como choveu, a rua alagou.'], ['Consequência', 'tão… que, de modo que', 'Trabalhou tanto que adoeceu.'], ['Concessão', 'embora, ainda que, mesmo que', 'Embora caro, comprou.'], ['Condição', 'se, caso, desde que', 'Caso chova, adie.'], ['Conclusão', 'portanto, logo, por isso', 'Estudou; logo, passou.'], ['Oposição', 'mas, porém, contudo, todavia', 'Tentou, mas falhou.']] },
      { t: 'h', x: 'Posição das palavras muda o sentido' },
      { t: 'compara', a: { titulo: '"Somente o contador pode assinar."', itens: ['Ninguém além do contador assina.'] }, b: { titulo: '"O contador pode somente assinar."', itens: ['O contador não pode fazer mais nada além de assinar.'] } },
      { t: 'p', x: '**Precisão numérica**: "três ocorrências" é preciso; "mais de um milhão", "perto de mil", "cerca de 50" são aproximações.' },
      { t: 'pegadinha', x: 'Ao trocar uma oração por um substantivo ("Caminha, que escreveu a carta" → "Caminha, o autor da carta"), o substantivo precisa manter o MESMO sentido do verbo. "Descobriu" ≠ "criou".' },
    ],
    cards: [
      ['Conectivo concessivo', 'Embora, ainda que, mesmo que.'],
      ['"Como" no início da frase costuma indicar…', 'Causa.'],
    ],
    questoes: [
      {
        enunciado: 'Assinale a opção em que a reescrita ALTERA o sentido original da frase.',
        alternativas: ['O lucro caiu porque as vendas diminuíram. / Como as vendas diminuíram, o lucro caiu.', 'Somente o diretor pode aprovar o orçamento. / O diretor pode somente aprovar o orçamento.', 'Embora tenha estudado, não passou. / Apesar de ter estudado, não passou.', 'A auditoria é a garantia da empresa. / A auditoria é a segurança da empresa.'],
        correta: 1,
        comentario: 'Na primeira forma, só o diretor aprova; na segunda, o diretor só pode aprovar (e nada mais). As outras reescritas preservam o sentido.',
      },
      {
        enunciado: 'Assinale a frase em que há precisão numérica.',
        alternativas: ['Mais de mil pessoas compareceram à palestra.', 'Cerca de 30 empresas participaram da feira.', 'O cliente atrasou exatamente quatro parcelas do financiamento.', 'Perto de cem notas fiscais foram emitidas ontem.'],
        correta: 2,
        comentario: '"Exatamente quatro" é um número preciso. As demais usam expressões de aproximação.',
      },
    ],
  },
  {
    id: 'pt-gramatica',
    titulo: 'Gramática que mais cai',
    resumo: 'Crase, verbo haver, conjugações e "para mim".',
    tempo: 9,
    blocos: [
      { t: 'tabela', cab: ['Regra', 'Certo', 'Errado'], linhas: [['Não há crase antes de palavra masculina', 'Compra a crédito / a prazo', 'Compra à crédito'], ['Haver (= existir) é impessoal: fica no singular', 'Havia muitos carros', 'Haviam muitos carros'], ['Intervir conjuga como vir', 'A polícia interveio', 'A polícia interviu'], ['Manter/deter como ter', 'Ele manteve a decisão', 'Ele manteu'], ['"Para mim" quando não é sujeito do verbo', 'Para mim, trabalhar é bom', '—'], ['"Para eu" quando é sujeito do infinitivo', 'Trouxe para eu analisar', 'Trouxe para mim analisar']] },
      { t: 'lista', itens: ['**Crase obrigatória**: a + a (artigo feminino): "Fui à empresa".', '**Fazer** indicando tempo é impessoal: "Faz dois anos".', '**Regência**: assistir AO filme; preferir X A Y (não "do que"); chegar A algum lugar.', '**Acordo ortográfico**: ideia, voo, leem, heroico (sem acento).'] },
      { t: 'pegadinha', x: '"Para mim, trabalhar é prazeroso" está CERTO: a vírgula mostra que "para mim" significa "na minha opinião", e não é sujeito de "trabalhar".' },
    ],
    cards: [
      ['"Haviam muitos problemas" está certo?', 'Não. Haver = existir é impessoal: "Havia muitos problemas".'],
      ['Pretérito de intervir (ele)', 'Interveio.'],
      ['Crase antes de palavra masculina?', 'Não (ex.: a prazo, a crédito).'],
    ],
    questoes: [
      {
        enunciado: 'Assinale a única frase gramaticalmente correta.',
        alternativas: ['A diretoria interviu na negociação com os fornecedores.', 'As vendas à crédito aumentaram no trimestre.', 'Haviam muitas notas fiscais pendentes de lançamento.', 'Para mim, conferir o balancete é uma tarefa importante.'],
        correta: 3,
        comentario: 'A correta é a D. Erros: "interveio"; "a crédito" (sem crase); "havia" (haver impessoal).',
      },
    ],
  },
]
