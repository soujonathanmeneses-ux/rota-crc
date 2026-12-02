// Contabilidade de Custos + Contabilidade Gerencial
export const custos = [
  {
    id: 'cu-terminologia',
    titulo: 'Gasto, custo, despesa, investimento e perda',
    resumo: 'A linguagem dos custos — cai em TODA prova.',
    tempo: 9,
    blocos: [
      { t: 'tabela', cab: ['Termo', 'O que é', 'Exemplo'], linhas: [['Gasto', 'Sacrifício financeiro para obter um bem ou serviço (termo geral)', 'Qualquer compra'], ['Investimento', 'Gasto "guardado" no ativo para benefício futuro', 'Compra de matéria-prima, compra de máquina'], ['Custo', 'Gasto com bens/serviços usados NA PRODUÇÃO', 'Consumo de matéria-prima, salário do operário, depreciação da máquina da fábrica'], ['Despesa', 'Gasto consumido para obter receita, FORA da produção', 'Salário do vendedor, comissão, depreciação do escritório'], ['Perda', 'Gasto anormal e involuntário', 'Incêndio, greve, enchente'], ['Desembolso', 'Saída de dinheiro (pode ser antes, durante ou depois)', 'Pagamento ao fornecedor']] },
      { t: 'dica', x: 'Truque: pergunte "onde?". Na FÁBRICA → custo. No ESCRITÓRIO/VENDAS → despesa. Ficou PARADO no ativo → investimento.' },
      { t: 'exemplo', titulo: 'Classificando os eventos de um mês', linhas: ['Compra de matéria-prima 50.000 → investimento (estoque).', 'Consumo de matéria-prima 20.000 → custo.', 'Depreciação da máquina da fábrica 6.000 → custo.', 'Comissão de vendedores 8.000 → despesa.', 'Compra de máquina 80.000 → investimento.'] },
      { t: 'pegadinha', x: 'Comprar matéria-prima NÃO é custo: é investimento. Ela só vira custo quando é CONSUMIDA na produção. E perdas anormais não fazem parte do custo do produto.' },
    ],
    cards: [
      ['Compra de matéria-prima é…', 'Investimento (estoque). Vira custo quando consumida.'],
      ['Comissão de vendedores é…', 'Despesa.'],
      ['Perda', 'Gasto anormal e involuntário; não entra no custo do produto.'],
    ],
    questoes: [
      {
        enunciado: 'Uma indústria registrou no período:\n• compra de matéria-prima: R$ 50.000,00;\n• consumo de matéria-prima: R$ 20.000,00;\n• depreciação das máquinas da fábrica: R$ 6.000,00;\n• salários dos supervisores da fábrica: R$ 10.000,00;\n• salários dos vendedores: R$ 8.000,00;\n• depreciação do prédio administrativo: R$ 3.000,00;\n• aquisição de máquina para a fábrica: R$ 80.000,00.\nOs valores de custos, despesas e investimentos são, respectivamente,',
        alternativas: ['R$ 36.000,00; R$ 11.000,00; R$ 130.000,00.', 'R$ 86.000,00; R$ 11.000,00; R$ 80.000,00.', 'R$ 36.000,00; R$ 21.000,00; R$ 130.000,00.', 'R$ 30.000,00; R$ 11.000,00; R$ 136.000,00.'],
        correta: 0,
        comentario: 'Custos: 20.000 + 6.000 + 10.000 = 36.000. Despesas: 8.000 + 3.000 = 11.000. Investimentos: 50.000 + 80.000 = 130.000.',
      },
      {
        enunciado: 'Sobre a terminologia de custos, assinale a afirmativa correta.',
        alternativas: ['Perdas são gastos normais do processo e integram o custo do produto.', 'Despesas são gastos com bens e serviços consumidos na produção.', 'Investimento é o gasto ativado em razão de sua vida útil ou de benefícios futuros.', 'Desembolso é o consumo anormal de bens.'],
        correta: 2,
        comentario: 'Investimento é o gasto ativado (estoques, imobilizado). Perdas são anormais; consumo na produção é custo; desembolso é pagamento.',
      },
    ],
  },
  {
    id: 'cu-classificacao',
    titulo: 'Custos fixos, variáveis, diretos e indiretos',
    resumo: 'Comportamento com o volume e facilidade de apropriação.',
    tempo: 9,
    blocos: [
      { t: 'compara', a: { titulo: 'Pelo VOLUME', itens: ['**Variável**: total muda com a produção (matéria-prima, embalagem)', '**Fixo**: total não muda dentro de uma faixa (aluguel da fábrica, seguro, depreciação linear)', 'Atenção: fixo por unidade CAI quando a produção sobe'] }, b: { titulo: 'Pela APROPRIAÇÃO', itens: ['**Direto**: dá para medir no produto (matéria-prima, MOD, embalagem)', '**Indireto**: precisa de rateio (energia da fábrica, aluguel, supervisão)'] } },
      { t: 'tabela', cab: ['Composição', 'Fórmula'], linhas: [['Custo primário', 'Matéria-prima + Mão de obra direta'], ['Custo de transformação', 'Mão de obra direta + Custos indiretos de fabricação'], ['Custo de produção', 'MP + MOD + CIF']] },
      { t: 'exemplo', titulo: 'MP 40.000; MOD 25.000; CIF 15.000', linhas: ['Custo primário = 65.000.', 'Custo de transformação = 40.000.', 'Custo de produção = 80.000.'] },
      { t: 'pegadinha', x: 'Embalagem indispensável ao produto é custo DIRETO e VARIÁVEL. Aluguel do imóvel e das máquinas da fábrica, seguro do imóvel: custos FIXOS.' },
    ],
    cards: [
      ['Custo primário', 'Matéria-prima + mão de obra direta.'],
      ['Custo de transformação', 'Mão de obra direta + custos indiretos de fabricação.'],
      ['Custo fixo por unidade quando a produção aumenta', 'Diminui.'],
    ],
    questoes: [
      {
        enunciado: 'Em janeiro, uma fábrica de bolas incorreu em: aluguel do imóvel e das máquinas R$ 30.000,00; embalagens R$ 2.000,00; matéria-prima R$ 10.000,00; seguro do imóvel R$ 5.000,00. Os custos fixos do mês foram',
        alternativas: ['R$ 5.000,00.', 'R$ 30.000,00.', 'R$ 35.000,00.', 'R$ 47.000,00.'],
        correta: 2,
        comentario: 'Fixos: aluguel 30.000 + seguro 5.000 = 35.000. Embalagem e matéria-prima variam com a produção.',
      },
      {
        enunciado: 'Uma indústria apresentou: matéria-prima consumida R$ 40.000,00; mão de obra direta R$ 25.000,00; custos indiretos de fabricação R$ 15.000,00. O custo de transformação é',
        alternativas: ['R$ 65.000,00.', 'R$ 55.000,00.', 'R$ 40.000,00.', 'R$ 80.000,00.'],
        correta: 2,
        comentario: 'Custo de transformação = MOD + CIF = 25.000 + 15.000 = 40.000.',
      },
    ],
  },
  {
    id: 'cu-rateio',
    titulo: 'Rateio, departamentos e centros de custo',
    resumo: 'Como distribuir o custo indireto.',
    tempo: 9,
    blocos: [
      { t: 'p', x: 'Custos indiretos não têm "etiqueta". Por isso são **rateados** com base em um critério que represente bem o consumo: área, horas-máquina, horas de MOD, custo de MOD, quantidade produzida…' },
      { t: 'formula', titulo: 'Rateio proporcional', f: 'Parcela do setor = Custo total × (Base do setor ÷ Base total)', legenda: 'Ex.: energia 30.000; Montagem 40 m² e Acabamento 60 m² → Montagem = 30.000 × 40/100 = 12.000.' },
      { t: 'h', x: 'Departamentalização' },
      { t: 'p', x: '**Departamento** é a unidade **mínima** administrativa, formada em geral por pessoas e máquinas, onde se desenvolvem atividades **homogêneas**. Pode ser produtivo (o produto passa por ele) ou de serviço (apoia os outros, ex.: manutenção).' },
      { t: 'passos', titulo: 'Sequência clássica', itens: ['Apropriar os custos indiretos aos departamentos.', 'Ratear os departamentos de serviço para os produtivos.', 'Ratear os produtivos para os produtos.'] },
      { t: 'pegadinha', x: 'Critérios diferentes geram valores diferentes. Leia com cuidado QUAL base a questão pede (MOD em R$, horas-máquina, material direto…) e refaça a conta para cada alternativa.' },
    ],
    cards: [
      ['Departamento (conceito)', 'Unidade mínima administrativa onde se desenvolvem atividades homogêneas.'],
      ['Fórmula do rateio', 'Custo total × base do setor ÷ base total.'],
    ],
    questoes: [
      {
        enunciado: 'Uma fábrica produz os produtos X e Y. Os custos indiretos do período foram de R$ 120.000,00. A mão de obra direta foi de R$ 30.000,00 em X e R$ 10.000,00 em Y; as horas-máquina foram 2.000 em X e 6.000 em Y. Assinale a afirmativa correta.',
        alternativas: ['Pelo critério de MOD, X recebe R$ 30.000,00 de custos indiretos.', 'Pelo critério de horas-máquina, Y recebe R$ 90.000,00 de custos indiretos.', 'Pelo critério de MOD, Y recebe R$ 90.000,00 de custos indiretos.', 'Pelo critério de horas-máquina, X recebe R$ 90.000,00 de custos indiretos.'],
        correta: 1,
        comentario: 'Horas-máquina: Y = 120.000 × 6.000/8.000 = 90.000 (X = 30.000). MOD: X = 120.000 × 30/40 = 90.000; Y = 30.000.',
      },
      {
        enunciado: 'Leia: "Departamento é a unidade _____ administrativa para a Contabilidade de Custos, representada, na maioria dos casos, por pessoas e máquinas, em que se desenvolvem atividades _____." As lacunas são preenchidas por',
        alternativas: ['padrão – heterogêneas.', 'mínima – homogêneas.', 'máxima – complementares.', 'padrão – complementares.'],
        correta: 1,
        comentario: 'Definição clássica (Eliseu Martins): unidade mínima administrativa, atividades homogêneas.',
      },
    ],
  },
  {
    id: 'cu-metodos',
    titulo: 'Custeio por absorção × custeio variável',
    resumo: 'O que vai para o estoque e o que vai direto ao resultado.',
    tempo: 13,
    blocos: [
      { t: 'compara', a: { titulo: 'ABSORÇÃO', itens: ['Todos os custos de produção (fixos e variáveis) vão para o produto', 'Despesas vão ao resultado', 'Aceito pelas normas contábeis e pelo fisco', 'Parte do custo fixo fica "guardada" no estoque'] }, b: { titulo: 'VARIÁVEL (direto)', itens: ['Só custos variáveis vão ao produto', 'Custos fixos vão inteiros ao resultado do período', 'Uso gerencial (decisão)', 'Mostra a margem de contribuição'] } },
      { t: 'exemplo', titulo: 'Produz 10.000, vende 8.000 a R$ 50', linhas: ['CV R$ 20/un; CF R$ 100.000; despesa variável R$ 2/un; despesa fixa R$ 30.000.', '— ABSORÇÃO: custo unitário = 20 + 100.000/10.000 = 30. CPV = 8.000 × 30 = 240.000.', 'Lucro = 400.000 − 240.000 − 16.000 − 30.000 = 114.000. Estoque final = 2.000 × 30 = 60.000.', '— VARIÁVEL: MC = 400.000 − 160.000 − 16.000 = 224.000.', 'Lucro = 224.000 − 100.000 − 30.000 = 94.000. Estoque final = 2.000 × 20 = 40.000.'] },
      { t: 'formula', titulo: 'A diferença de lucro', f: 'Lucro absorção − Lucro variável = CF unitário × (variação do estoque)', legenda: '10 × 2.000 = 20.000. Se produção = vendas, os lucros são iguais.' },
      { t: 'p', x: '**RKW (custeio pleno)**: rateia aos produtos todos os custos E todas as despesas. Usado para formação de preço; não é aceito para fins contábeis.' },
      { t: 'pegadinha', x: '"Lucro bruto" só existe na absorção. No variável a linha equivalente é a margem de contribuição. E despesas fixas nunca vão para o estoque em nenhum dos dois.' },
    ],
    cards: [
      ['Custeio por absorção', 'Todos os custos de produção (fixos e variáveis) vão para os produtos.'],
      ['Custeio variável', 'Só custos variáveis vão aos produtos; fixos vão ao resultado do período.'],
      ['Produção maior que vendas → qual lucro é maior?', 'Absorção (parte do custo fixo fica no estoque).'],
    ],
    questoes: [
      {
        enunciado: 'Uma indústria produziu 10.000 unidades e vendeu 8.000 a R$ 50,00 cada, sem estoque inicial. Dados: custo variável R$ 20,00/un; custos fixos R$ 100.000,00; despesas variáveis R$ 2,00/un vendida; despesas fixas R$ 30.000,00. Os lucros pelos custeios por absorção e variável são, respectivamente,',
        alternativas: ['R$ 114.000,00 e R$ 94.000,00.', 'R$ 94.000,00 e R$ 114.000,00.', 'R$ 114.000,00 e R$ 114.000,00.', 'R$ 134.000,00 e R$ 94.000,00.'],
        correta: 0,
        comentario: 'Absorção: 400.000 − 240.000 − 16.000 − 30.000 = 114.000. Variável: 400.000 − 160.000 − 16.000 − 100.000 − 30.000 = 94.000. Diferença de 20.000 = custo fixo no estoque final.',
      },
      {
        enunciado: 'Uma fábrica produziu 20.000 unidades e vendeu 15.000 a R$ 80,00 cada. Custos variáveis totais de produção: R$ 600.000,00; custos fixos: R$ 200.000,00; despesas fixas: R$ 100.000,00. Sem estoque inicial. O lucro pelo custeio variável foi',
        alternativas: ['R$ 450.000,00.', 'R$ 500.000,00.', 'R$ 400.000,00.', 'R$ 750.000,00.'],
        correta: 0,
        comentario: 'CV unitário = 600.000/20.000 = 30. Receita 1.200.000 − CV das vendidas (15.000 × 30 = 450.000) = MC 750.000. Menos custos fixos 200.000 e despesas fixas 100.000 = 450.000. R$ 500.000 seria o lucro por absorção (parte do custo fixo ficaria no estoque); R$ 750.000 é só a margem de contribuição.',
      },
    ],
  },
  {
    id: 'cu-abc',
    titulo: 'Custeio Baseado em Atividades (ABC)',
    resumo: 'Recursos → atividades → produtos, pelos direcionadores.',
    tempo: 11,
    blocos: [
      { t: 'p', x: 'No ABC, os custos indiretos são distribuídos às **atividades** e depois aos produtos conforme o quanto cada produto "puxa" de cada atividade (**direcionador de custo**).' },
      { t: 'passos', titulo: 'Passo a passo', itens: ['Identifique as atividades e o custo de cada uma.', 'Para cada atividade, divida o custo pelo total do direcionador (custo por "unidade de direcionador").', 'Multiplique pelo consumo de cada produto e some.', 'Some os custos diretos e divida pela quantidade produzida.'] },
      { t: 'tabela', cab: ['Atividade', 'Custo', 'Direcionador', 'P', 'Q'], linhas: [['Preparação de máquinas', '40.000', 'nº de setups', '30', '10'], ['Inspeção', '20.000', 'nº de inspeções', '20', '80']] },
      { t: 'exemplo', titulo: 'P: 1.000 un (MD R$ 10/un) · Q: 2.000 un (MD R$ 8/un)', linhas: ['P: setup 40.000 × 30/40 = 30.000 + inspeção 20.000 × 20/100 = 4.000 → 34.000 ÷ 1.000 = 34 + MD 10 = R$ 44/un.', 'Q: setup 10.000 + inspeção 16.000 = 26.000 ÷ 2.000 = 13 + MD 8 = R$ 21/un.', 'Pelo rateio por unidades (60.000 ÷ 3.000 = 20 cada), P custaria 30 e Q 28: o ABC mostra que P consome muito mais.'] },
      { t: 'pegadinha', x: 'No ABC também se soma o custo DIRETO (matéria-prima, MOD) no final. Esquecer isso é o erro mais comum.' },
    ],
    cards: [
      ['Direcionador de custo', 'Fator que mede quanto cada produto consome de uma atividade.'],
      ['Lógica do ABC', 'Recursos → atividades → produtos.'],
    ],
    questoes: [
      {
        enunciado: 'Uma indústria usa o ABC. Atividades: preparação de máquinas R$ 40.000,00 (setups: P = 30; Q = 10) e inspeção R$ 20.000,00 (inspeções: P = 20; Q = 80). Foram produzidas 1.000 unidades de P (material direto R$ 10,00/un) e 2.000 de Q (material direto R$ 8,00/un). Os custos unitários de P e Q são, respectivamente,',
        alternativas: ['R$ 44,00 e R$ 21,00.', 'R$ 30,00 e R$ 28,00.', 'R$ 34,00 e R$ 13,00.', 'R$ 40,00 e R$ 24,00.'],
        correta: 0,
        comentario: 'P: (30.000 + 4.000)/1.000 = 34 + 10 = 44. Q: (10.000 + 16.000)/2.000 = 13 + 8 = 21. A opção C esqueceu o material direto.',
      },
    ],
  },
  {
    id: 'cu-acumulacao',
    titulo: 'Ordem × processo, equivalente de produção e custos conjuntos',
    resumo: 'Produção em andamento e coprodutos.',
    tempo: 10,
    blocos: [
      { t: 'compara', a: { titulo: 'Por ORDEM (encomenda)', itens: ['Produtos diferentes, sob encomenda', 'Custo acumulado por ordem de produção', 'Ex.: móveis planejados, navios, gráfica'] }, b: { titulo: 'Por PROCESSO (contínua)', itens: ['Produtos iguais, em série', 'Custo acumulado por departamento/período', 'Ex.: cimento, bebidas, papel'] } },
      { t: 'h', x: 'Equivalente de produção' },
      { t: 'p', x: 'Unidades meio prontas valem "pedaços" de unidade pronta. Ex.: 200 unidades 50% prontas = 100 unidades equivalentes.' },
      { t: 'exemplo', titulo: 'Departamento único', linhas: ['Iniciou 1.000, terminou 800; 200 em processo com 50% de acabamento.', 'Equivalente = 800 + 200 × 50% = 900 unidades.', 'Custos de 45.000 ÷ 900 = R$ 50 por unidade equivalente.', 'Produção acabada = 800 × 50 = 40.000; em elaboração = 100 × 50 = 5.000.'] },
      { t: 'h', x: 'Custos conjuntos' },
      { t: 'tabela', cab: ['Item', 'Tratamento'], linhas: [['Coprodutos', 'Produtos principais: recebem os custos conjuntos (por valor de mercado, volume etc.)'], ['Subprodutos', 'Venda normal, mas pouco relevante: o valor líquido de venda REDUZ o custo dos coprodutos'], ['Sucatas', 'Venda eventual: receita como "outras receitas", sem custo atribuído']] },
      { t: 'pegadinha', x: 'Na passagem entre departamentos, as unidades acabadas do 1º viram "matéria-prima" do 2º, levando seu custo junto.' },
    ],
    cards: [
      ['Equivalente de produção', 'Unidades acabadas + (unidades em processo × % de acabamento).'],
      ['Subproduto', 'Seu valor líquido de venda reduz o custo dos coprodutos.'],
      ['Produção por encomenda usa…', 'Acumulação por ordem de produção.'],
    ],
    questoes: [
      {
        enunciado: 'Em um mês, um departamento iniciou 1.000 unidades, concluiu 800 e ficou com 200 em processo, 50% acabadas. Os custos do período foram de R$ 45.000,00, uniformes ao longo do processo. O custo da produção acabada no mês é',
        alternativas: ['R$ 36.000,00.', 'R$ 40.000,00.', 'R$ 45.000,00.', 'R$ 37.500,00.'],
        correta: 1,
        comentario: 'Equivalente = 800 + 100 = 900. Custo unitário = 50. Acabada = 800 × 50 = 40.000. R$ 36.000 seria dividir por 1.000 unidades, ignorando o equivalente.',
      },
    ],
  },
  {
    id: 'cu-padrao',
    titulo: 'Custo padrão e análise de variações',
    resumo: 'Preço, quantidade e a variação mista.',
    tempo: 12,
    blocos: [
      { t: 'p', x: 'Custo padrão é a "meta" de quanto **deveria** custar. Compara-se com o real para achar onde a empresa ganhou ou perdeu. Tipos: **ideal** (perfeição), **estimado** (média do passado) e **corrente** (meta exigente, porém alcançável — o mais usado).' },
      { t: 'tabela', cab: ['Variação', 'Fórmula (abordagem com variação mista)'], linhas: [['Quantidade / eficiência', '(Qtde real − Qtde padrão) × Preço padrão'], ['Preço / taxa', '(Preço real − Preço padrão) × Qtde padrão'], ['Mista', '(Qtde real − Qtde padrão) × (Preço real − Preço padrão)']] },
      { t: 'dica', x: 'Resultado POSITIVO (real > padrão) = DESFAVORÁVEL. Negativo = FAVORÁVEL. A soma das três dá a variação total.' },
      { t: 'exemplo', titulo: 'Mão de obra: padrão 1.000 h a R$ 80; real 1.100 h a R$ 75', linhas: ['Eficiência = (1.100 − 1.000) × 80 = 8.000 desfavorável.', 'Taxa = (75 − 80) × 1.000 = 5.000 favorável.', 'Mista = 100 × (−5) = 500 favorável.', 'Total = 82.500 − 80.000 = 2.500 desfavorável (8.000 − 5.000 − 500).'] },
      { t: 'pegadinha', x: 'Alguns livros juntam a mista na variação de preço (usando a quantidade REAL). A FGV tem usado a abordagem com variação mista separada — confira se alguma alternativa traz a mista.' },
    ],
    cards: [
      ['Variação de quantidade', '(Qr − Qp) × Pp'],
      ['Variação de preço', '(Pr − Pp) × Qp'],
      ['Variação positiva (real > padrão) é…', 'Desfavorável.'],
    ],
    questoes: [
      {
        enunciado: 'Uma empresa adota custo padrão. Em abril, a mão de obra direta consumida foi de 1.100 horas, contra padrão de 1.000 horas; a taxa real foi de R$ 75,00/hora, contra padrão de R$ 80,00/hora. As variações de taxa e de eficiência foram, respectivamente,',
        alternativas: ['R$ 5.000,00 favorável e R$ 8.000,00 desfavorável.', 'R$ 5.500,00 favorável e R$ 8.000,00 desfavorável.', 'R$ 5.000,00 desfavorável e R$ 8.000,00 favorável.', 'R$ 500,00 favorável e R$ 2.500,00 desfavorável.'],
        correta: 0,
        comentario: 'Taxa = (75 − 80) × 1.000 = −5.000 (favorável). Eficiência = (1.100 − 1.000) × 80 = 8.000 (desfavorável). A mista é de 500 favorável.',
      },
      {
        enunciado: 'O padrão de matéria-prima de um produto é 20 kg a R$ 10,00/kg; o real foi 19 kg a R$ 11,00/kg. A variação de quantidade, por unidade, foi',
        alternativas: ['R$ 10,00 favorável.', 'R$ 10,00 desfavorável.', 'R$ 20,00 desfavorável.', 'R$ 19,00 favorável.'],
        correta: 0,
        comentario: 'Quantidade = (19 − 20) × 10 = −10 → favorável (usou menos material do que o padrão).',
      },
    ],
  },
]

export const gerencial = [
  {
    id: 'ge-cvl',
    titulo: 'Margem de contribuição e ponto de equilíbrio',
    resumo: 'Contábil, econômico, financeiro, margem de segurança e alavancagem.',
    tempo: 13,
    blocos: [
      { t: 'formula', titulo: 'Margem de contribuição unitária', f: 'MCu = Preço − Custos variáveis − Despesas variáveis', legenda: 'É quanto cada unidade "contribui" para pagar os fixos e gerar lucro.' },
      { t: 'tabela', cab: ['Ponto de equilíbrio', 'Fórmula (em unidades)'], linhas: [['Contábil (lucro zero)', '(Custos fixos + Despesas fixas) ÷ MCu'], ['Econômico (cobre o custo de oportunidade)', '(Fixos + Custo de oportunidade) ÷ MCu'], ['Financeiro (caixa zero)', '(Fixos − Depreciação/gastos não desembolsáveis) ÷ MCu']] },
      { t: 'exemplo', titulo: 'Fixos 500.000; PV 750; CV+DV 250; oportunidade 500.000; depreciação 250.000', linhas: ['MCu = 750 − 250 = 500.', 'PEC = 500.000 ÷ 500 = 1.000 un.', 'PEE = 1.000.000 ÷ 500 = 2.000 un.', 'PEF = 250.000 ÷ 500 = 500 un.'] },
      { t: 'tabela', cab: ['Indicador', 'Fórmula'], linhas: [['Margem de segurança', '(Vendas atuais − Vendas no PE) ÷ Vendas atuais'], ['Grau de alavancagem operacional', 'Margem de contribuição total ÷ Lucro operacional']] },
      { t: 'dica', x: 'Se o preço sobe e os custos ficam iguais, a MCu sobe e o PE cai. Ache primeiro os fixos (PE × MCu antiga) e depois divida pela MCu nova.' },
      { t: 'pegadinha', x: 'Custo de frete na compra entra no custo variável da mercadoria. Comissão sobre vendas é despesa variável — tem que sair da MCu.' },
    ],
    cards: [
      ['MCu', 'Preço − custos variáveis − despesas variáveis.'],
      ['PE contábil', 'Custos e despesas fixos ÷ MCu.'],
      ['PE econômico', '(Fixos + custo de oportunidade) ÷ MCu.'],
      ['PE financeiro', '(Fixos − gastos não desembolsáveis) ÷ MCu.'],
    ],
    questoes: [
      {
        enunciado: 'Uma loja vende um produto por R$ 200,00, com custo variável de R$ 120,00, e seu ponto de equilíbrio contábil é de 600 unidades. A loja aumentará o preço para R$ 220,00, mantendo os custos. O novo ponto de equilíbrio será de',
        alternativas: ['436 unidades.', '480 unidades.', '545 unidades.', '600 unidades.'],
        correta: 1,
        comentario: 'Fixos = 600 × 80 = 48.000. Nova MCu = 220 − 120 = 100. PE = 48.000 ÷ 100 = 480.',
      },
      {
        enunciado: 'Dados: custos fixos R$ 300.000,00; despesas fixas R$ 60.000,00; custo variável R$ 40,00/un; despesa variável R$ 10,00/un; preço R$ 100,00/un; custo de oportunidade R$ 90.000,00; depreciação incluída nos custos fixos R$ 60.000,00. Os pontos de equilíbrio contábil, econômico e financeiro são, respectivamente,',
        alternativas: ['7.200, 9.000 e 6.000 unidades.', '6.000, 7.800 e 4.800 unidades.', '7.200, 9.000 e 8.400 unidades.', '3.600, 4.500 e 3.000 unidades.'],
        correta: 0,
        comentario: 'MCu = 100 − 50 = 50. PEC = 360.000/50 = 7.200. PEE = 450.000/50 = 9.000. PEF = 300.000/50 = 6.000.',
      },
      {
        enunciado: 'Uma loja comprou 100 unidades por R$ 8.000,00 e pagou frete de R$ 200,00. Vende cada unidade por R$ 150,00 e paga 4% de comissão sobre o preço. A margem de contribuição unitária é de',
        alternativas: ['R$ 62,00.', 'R$ 64,00.', 'R$ 68,00.', 'R$ 70,00.'],
        correta: 0,
        comentario: 'Custo unitário = 8.200/100 = 82. Comissão = 6. MCu = 150 − 82 − 6 = 62.',
      },
    ],
  },
  {
    id: 'ge-decisoes',
    titulo: 'Decisões: fator limitante, comprar × fabricar e preço',
    resumo: 'Custos relevantes, custo de oportunidade e preço de transferência.',
    tempo: 11,
    blocos: [
      { t: 'h', x: 'Fator limitante' },
      { t: 'p', x: 'Quando um recurso é escasso (horas-máquina, matéria-prima), priorize o produto com **maior margem de contribuição POR UNIDADE DO FATOR**, não por unidade de produto.' },
      { t: 'exemplo', titulo: '1.000 horas-máquina disponíveis', linhas: ['X: MC 40 e usa 2 h → 20 por hora. Demanda 300.', 'Y: MC 45 e usa 3 h → 15 por hora. Demanda 200.', 'Prioridade X: 300 un × 2 h = 600 h. Sobram 400 h → Y = 133 un.'] },
      { t: 'h', x: 'Conceitos de decisão' },
      { t: 'lista', itens: ['**Custo diferencial/relevante**: muda entre as alternativas — é o que importa.', '**Custo perdido (afundado)**: já incorrido, irrelevante para decidir.', '**Custo de oportunidade**: o benefício da melhor alternativa abandonada.', '**Custo imputado**: atribuído sem desembolso (ex.: aluguel de imóvel próprio).', '**Comprar × fabricar**: compare o preço de compra com os custos que deixariam de existir.'] },
      { t: 'tabela', cab: ['Preço de transferência', 'Base'], linhas: [['Custo (total, variável, padrão)', 'Custos da área que vende'], ['Mercado', 'Preço vigente no mercado'], ['Negociado', 'Acordo entre os gestores'], ['Custo de oportunidade', 'Benefício da melhor alternativa de obter o insumo']] },
      { t: 'formula', titulo: 'Markup (formação de preço)', f: 'Preço = Custo ÷ (1 − % tributos − % despesas − % lucro desejado)', legenda: 'Ex.: custo 60; tributos 20%, despesas 10%, lucro 10% → 60 ÷ 0,60 = 100.' },
      { t: 'pegadinha', x: 'Preço de transferência "negociado" é acordo entre gestores — não é o preço de mercado.' },
    ],
    cards: [
      ['Fator limitante: qual produto priorizar?', 'O de maior margem de contribuição por unidade do fator escasso.'],
      ['Custo perdido', 'Já incorrido; irrelevante para decisões.'],
      ['Custo de oportunidade', 'Benefício da melhor alternativa abandonada.'],
    ],
    questoes: [
      {
        enunciado: 'Uma fábrica dispõe de 1.000 horas-máquina no mês. O produto X tem MC unitária de R$ 40,00 e usa 2 horas; o produto Y tem MC unitária de R$ 45,00 e usa 3 horas. As demandas são de 300 unidades de X e 200 de Y. Para maximizar o lucro, deve produzir',
        alternativas: ['300 de X e 133 de Y.', '200 de Y e 200 de X.', '300 de X e 200 de Y.', '50 de X e 300 de Y.'],
        correta: 0,
        comentario: 'MC por hora: X = 20; Y = 15. Atende toda a demanda de X (600 h) e usa as 400 h restantes em Y (133 un).',
      },
      {
        enunciado: 'Sobre modelos de preço de transferência, analise:\nI. No modelo de custo total (full cost), o bem é transferido pelo custo total por absorção.\nII. No modelo negociado, o bem é transferido pelo preço vigente no mercado.\nIII. No modelo de custo de oportunidade, o preço reflete o benefício da melhor alternativa de obtenção dos insumos.\nEstá correto o que se afirma em',
        alternativas: ['I, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'I, II e III.'],
        correta: 2,
        comentario: 'II descreve o modelo de mercado, não o negociado (que é acordo entre gestores).',
      },
    ],
  },
  {
    id: 'ge-indices',
    titulo: 'Índices de liquidez, endividamento e rentabilidade',
    resumo: 'As fórmulas que caem quase sempre.',
    tempo: 13,
    blocos: [
      { t: 'tabela', cab: ['Liquidez', 'Fórmula'], linhas: [['Corrente', 'Ativo circulante ÷ Passivo circulante'], ['Seca', '(Ativo circulante − Estoques) ÷ Passivo circulante'], ['Imediata', 'Disponível ÷ Passivo circulante'], ['Geral', '(AC + Realizável a LP) ÷ (PC + PNC)']] },
      { t: 'balanco', titulo: 'Exemplo', ativo: [['Disponível', 30000], ['Clientes', 50000], ['Estoques', 40000], ['Realizável a LP', 30000], ['Imobilizado', 150000]], passivo: [['Passivo circulante', 60000], ['Passivo não circulante', 90000]], pl: [['Patrimônio líquido', 150000]] },
      { t: 'lista', itens: ['LC = 120.000 ÷ 60.000 = **2,00**', 'LS = 80.000 ÷ 60.000 = **1,33**', 'LI = 30.000 ÷ 60.000 = **0,50**', 'LG = 150.000 ÷ 150.000 = **1,00**'] },
      { t: 'tabela', cab: ['Estrutura / rentabilidade', 'Fórmula'], linhas: [['Participação de capitais de terceiros', 'Passivo exigível ÷ PL'], ['Composição do endividamento', 'PC ÷ (PC + PNC)'], ['Capital próprio no ativo', 'PL ÷ Ativo total'], ['Imobilização do PL', 'Imobilizado/ANC ÷ PL'], ['ROA (retorno do ativo)', 'Lucro ÷ Ativo total'], ['ROE (retorno do PL)', 'Lucro líquido ÷ PL'], ['Margem líquida', 'Lucro líquido ÷ Receita líquida'], ['Giro do ativo', 'Receita líquida ÷ Ativo total']] },
      { t: 'dica', x: 'Truque para questões "de trás para frente": se dão a liquidez seca e os estoques, isole o PC: PC = (AC − Estoques) ÷ LS. Depois PL = AT − PC − PNC.' },
      { t: 'pegadinha', x: 'Aplicações financeiras de curto prazo podem entrar no disponível da liquidez imediata — leia se a questão as inclui. E Investimentos/Intangível não entram na liquidez geral.' },
    ],
    cards: [
      ['Liquidez seca', '(AC − Estoques) ÷ PC'],
      ['Liquidez geral', '(AC + RLP) ÷ (PC + PNC)'],
      ['Liquidez imediata', 'Disponível ÷ PC'],
      ['ROE', 'Lucro líquido ÷ PL'],
    ],
    questoes: [
      {
        enunciado: 'Uma empresa apresenta: Disponível R$ 30.000,00; Clientes R$ 50.000,00; Estoques R$ 40.000,00; Realizável a longo prazo R$ 30.000,00; Imobilizado R$ 150.000,00; Passivo circulante R$ 60.000,00; Passivo não circulante R$ 90.000,00. Os índices de liquidez seca e corrente são, respectivamente,',
        alternativas: ['1,33 e 2,00.', '2,00 e 1,33.', '0,50 e 2,00.', '1,00 e 1,33.'],
        correta: 0,
        comentario: 'LS = (120.000 − 40.000)/60.000 = 1,33. LC = 120.000/60.000 = 2,00.',
      },
      {
        enunciado: 'Uma empresa tem ativo circulante de R$ 1.000.000,00, ativo total de R$ 1.800.000,00, passivo não circulante de R$ 400.000,00, liquidez seca de 0,50 e estoques de R$ 500.000,00. O patrimônio líquido é',
        alternativas: ['R$ 400.000,00.', 'R$ 1.000.000,00.', 'R$ 1.400.000,00.', 'R$ 200.000,00.'],
        correta: 0,
        comentario: 'LS = (1.000.000 − 500.000)/PC = 0,50 → PC = 1.000.000. PL = 1.800.000 − 1.000.000 − 400.000 = 400.000.',
      },
    ],
  },
  {
    id: 'ge-analise',
    titulo: 'Análise vertical e horizontal',
    resumo: 'Composição (vertical) × evolução no tempo (horizontal).',
    tempo: 6,
    blocos: [
      { t: 'compara', a: { titulo: 'VERTICAL', itens: ['Peso de cada item no total do mesmo período', 'Balanço: % do ativo total', 'DRE: % da receita líquida', 'Ex.: CMV representa 60% da receita'] }, b: { titulo: 'HORIZONTAL', itens: ['Evolução de um item ao longo do tempo', 'Ano-base = 100', 'Ex.: as obrigações com terceiros cresceram 25% de um ano para o outro'] } },
      { t: 'pegadinha', x: '"Relação entre receita e CMV" no mesmo ano → análise VERTICAL da DRE. "Aumento das dívidas de um ano para outro" → análise HORIZONTAL do Balanço.' },
    ],
    cards: [
      ['Análise vertical', 'Participação de cada item no total do mesmo período.'],
      ['Análise horizontal', 'Evolução dos itens ao longo do tempo (base 100).'],
    ],
    questoes: [
      {
        enunciado: 'Um administrador quer saber qual percentual da receita de vendas é consumido pelo custo das mercadorias vendidas no último exercício. A análise recomendada é a',
        alternativas: ['vertical do Balanço Patrimonial.', 'horizontal do Balanço Patrimonial.', 'vertical da Demonstração do Resultado.', 'horizontal da Demonstração do Resultado.'],
        correta: 2,
        comentario: 'Relação entre itens da DRE de um mesmo período = análise vertical da DRE.',
      },
    ],
  },
  {
    id: 'ge-ciclos',
    titulo: 'Prazos médios, ciclos e capital de giro',
    resumo: 'Ciclo operacional, ciclo financeiro e NCG.',
    tempo: 10,
    blocos: [
      { t: 'linha', itens: [{ r: 'Compra', x: 'Recebe a mercadoria' }, { r: '+PMRE', x: 'Tempo em estoque' }, { r: 'Venda', x: 'Vende a prazo' }, { r: '+PMRV', x: 'Tempo para receber' }, { r: 'Recebe', x: 'Dinheiro no caixa' }] },
      { t: 'tabela', cab: ['Conceito', 'Fórmula'], linhas: [['PMRE (estoques)', 'Estoque médio ÷ CMV × 360'], ['PMRV (receber)', 'Clientes ÷ Vendas a prazo × 360'], ['PMPC (pagar)', 'Fornecedores ÷ Compras × 360'], ['Ciclo operacional', 'PMRE + PMRV'], ['Ciclo financeiro (de caixa)', 'Ciclo operacional − PMPC']] },
      { t: 'exemplo', titulo: 'Fabrica e vende em 70 dias; recebe em 80; paga em 20', linhas: ['Ciclo operacional = 70 + 80 = 150 dias.', 'Ciclo financeiro = 150 − 20 = 130 dias.'] },
      { t: 'formula', titulo: 'Necessidade de capital de giro', f: 'NCG = Ativo circulante operacional − Passivo circulante operacional', legenda: 'Contas ligadas às operações: clientes, estoques × fornecedores, salários, impostos.' },
      { t: 'pegadinha', x: 'Prazo máximo concedido ao cliente (ex.: "até 90 dias") é diferente do prazo médio efetivo de recebimento (ex.: 80 dias). Use o médio.' },
    ],
    cards: [
      ['Ciclo operacional', 'PMRE + PMRV'],
      ['Ciclo financeiro', 'Ciclo operacional − PMPC'],
      ['NCG', 'Ativo circulante operacional − passivo circulante operacional.'],
    ],
    questoes: [
      {
        enunciado: 'Uma empresa leva, em média, 45 dias para vender seus estoques e 60 dias para receber as vendas; paga seus fornecedores, em média, em 30 dias. O ciclo operacional e o ciclo financeiro são, respectivamente,',
        alternativas: ['105 e 75 dias.', '75 e 105 dias.', '135 e 105 dias.', '105 e 135 dias.'],
        correta: 0,
        comentario: 'Ciclo operacional = 45 + 60 = 105. Ciclo financeiro = 105 − 30 = 75.',
      },
    ],
  },
]
