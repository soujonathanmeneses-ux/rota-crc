// Contabilidade Aplicada ao Setor Público + Controladoria
export const publica = [
  {
    id: 'pu-ec',
    titulo: 'Estrutura conceitual do setor público (NBC TSP EC)',
    resumo: 'Usuários, objetivos e características qualitativas no governo.',
    tempo: 10,
    blocos: [
      { t: 'p', x: 'No setor público não há "investidor" atrás de lucro. Os **Relatórios Contábeis de Propósito Geral (RCPGs)** atendem principalmente os **usuários dos serviços** e os **provedores de recursos** (e seus representantes, como o Poder Legislativo).' },
      { t: 'lista', itens: ['Objetivos: **prestação de contas e responsabilização** (accountability) e **tomada de decisão**.', 'Usuários podem não ser cidadãos (ex.: agências multilaterais, credores estrangeiros).', 'Os RCPGs se destinam a quem NÃO pode exigir relatórios sob medida.'] },
      { t: 'tabela', cab: ['Característica qualitativa (TSP)', 'Ideia'], linhas: [['Relevância', 'Capaz de influenciar significativamente o cumprimento dos objetivos da informação contábil'], ['Representação fidedigna', 'Completa, neutra e livre de erro material'], ['Compreensibilidade', 'Usuários entendem o significado'], ['Tempestividade', 'Disponível a tempo para prestação de contas e decisões'], ['Comparabilidade', 'Permite comparar com outros períodos e entidades'], ['Verificabilidade', 'Observadores independentes chegariam a conclusões similares']] },
      { t: 'p', x: '**Restrições**: materialidade, custo-benefício e equilíbrio entre as características.' },
      { t: 'dica', x: 'Diferença para o setor privado: no TSP, as seis características aparecem lado a lado (sem divisão em "fundamentais" e "de melhoria").' },
      { t: 'pegadinha', x: 'Bens do patrimônio cultural difíceis de mensurar de forma completa, neutra e livre de erro → o problema é REPRESENTAÇÃO FIDEDIGNA.' },
    ],
    cards: [
      ['Usuários primários dos RCPGs', 'Usuários dos serviços e provedores de recursos (e seus representantes).'],
      ['Objetivos da informação no setor público', 'Prestação de contas/responsabilização e tomada de decisão.'],
      ['Restrições na NBC TSP EC', 'Materialidade, custo-benefício e equilíbrio entre características.'],
    ],
    questoes: [
      {
        enunciado: 'De acordo com a NBC TSP Estrutura Conceitual, as informações financeiras e não financeiras são relevantes quando',
        alternativas: ['permitem que os usuários compreendam o seu significado.', 'retratam a substância da transação, ainda que diferente da forma jurídica.', 'são capazes de influenciar significativamente o cumprimento dos objetivos da elaboração e divulgação da informação contábil.', 'estão disponíveis a tempo de serem úteis.'],
        correta: 2,
        comentario: 'A opção C é a definição de relevância. As outras descrevem compreensibilidade, representação fidedigna e tempestividade.',
      },
      {
        enunciado: 'Um município tenta reconhecer bens do patrimônio cultural, mas há dificuldades para representá-los de forma completa, neutra e livre de erro material. Nessas condições, o reconhecimento descumpre a característica qualitativa da',
        alternativas: ['relevância.', 'representação fidedigna.', 'compreensibilidade.', 'tempestividade.'],
        correta: 1,
        comentario: 'Completa, neutra e livre de erro material são os atributos da representação fidedigna.',
      },
    ],
  },
  {
    id: 'pu-orcamento',
    titulo: 'Orçamento público e seus princípios',
    resumo: 'PPA, LDO, LOA e os princípios que a FGV transforma em casos.',
    tempo: 11,
    blocos: [
      { t: 'linha', itens: [{ r: 'PPA', x: 'Plano Plurianual — 4 anos, diretrizes e metas de médio prazo' }, { r: 'LDO', x: 'Lei de Diretrizes Orçamentárias — metas e prioridades do ano seguinte' }, { r: 'LOA', x: 'Lei Orçamentária Anual — prevê receitas e fixa despesas do ano' }] },
      { t: 'tabela', cab: ['Princípio', 'O que exige', 'Exemplo de violação'], linhas: [['Unidade / totalidade', 'Um único orçamento por ente', 'Uma LOA para a administração direta e outra separada para autarquias'], ['Universalidade', 'TODAS as receitas e despesas de todos os poderes, órgãos, fundos e fundações', 'Receitas de uma fundação pública ficam fora da LOA'], ['Anualidade / periodicidade', 'Vigência de um exercício (ano civil)', 'LOA válida por dois anos'], ['Exclusividade', 'LOA não traz matéria estranha à receita e à despesa (salvo créditos suplementares e operações de crédito)', 'LOA que cria regra de servidor público'], ['Orçamento bruto', 'Valores pelo total, sem deduções', 'Registrar a receita já líquida de transferências'], ['Legalidade', 'Orçamento aprovado por lei; receita depende de base legal', 'Prever receita de tributo ainda não criado em lei'], ['Não vinculação de impostos', 'Receita de impostos não pode ser vinculada a órgão/fundo/despesa (com exceções da CF)', 'Vincular um imposto a uma despesa específica fora das exceções']] },
      { t: 'p', x: 'Base legal: **Lei 4.320/1964** (normas gerais de orçamento e contabilidade pública) e **LC 101/2000 – Lei de Responsabilidade Fiscal**.' },
      { t: 'pegadinha', x: 'Unidade = UM documento. Universalidade = TUDO dentro dele. São os dois mais confundidos.' },
    ],
    cards: [
      ['Princípio da unidade', 'Um único orçamento para cada ente.'],
      ['Princípio da universalidade', 'Todas as receitas e despesas de todos os poderes, órgãos e entidades na LOA.'],
      ['Princípio da exclusividade', 'LOA só trata de receita e despesa (salvo créditos suplementares e operações de crédito).'],
    ],
    questoes: [
      {
        enunciado: 'Analise os casos:\n• Caso 1: um município elaborou uma LOA para a administração direta e outro documento orçamentário separado para suas autarquias;\n• Caso 2: a LOA de um município foi feita para vigorar por dois anos;\n• Caso 3: as receitas e despesas de uma fundação pública estadual não foram incluídas na LOA.\nOs casos 1, 2 e 3 infringem, respectivamente, os princípios da',
        alternativas: ['exclusividade; legalidade; unidade.', 'universalidade; unidade; exclusividade.', 'unidade; anualidade; universalidade.', 'legalidade; orçamento bruto; unidade.'],
        correta: 2,
        comentario: 'Dois documentos → unidade. Dois anos → anualidade. Entidade fora da LOA → universalidade.',
      },
      {
        enunciado: 'A LOA de cada ente deve conter todas as receitas e despesas de todos os Poderes, órgãos, entidades, fundos e fundações instituídas e mantidas pelo Poder Público. Esse princípio orçamentário é o da',
        alternativas: ['unidade.', 'universalidade.', 'exclusividade.', 'orçamento bruto.'],
        correta: 1,
        comentario: 'Conter TODAS as receitas e despesas = universalidade.',
      },
    ],
  },
  {
    id: 'pu-receita',
    titulo: 'Receita orçamentária',
    resumo: 'Correntes × de capital e os estágios da receita.',
    tempo: 9,
    blocos: [
      { t: 'compara', a: { titulo: 'RECEITAS CORRENTES', itens: ['Tributária', 'Contribuições', 'Patrimonial (aluguéis, rendimentos)', 'Agropecuária', 'Industrial', 'De serviços', 'Transferências correntes', 'Outras receitas correntes'] }, b: { titulo: 'RECEITAS DE CAPITAL', itens: ['Operações de crédito (empréstimos obtidos)', 'Alienação de bens', 'Amortização de empréstimos concedidos', 'Transferências de capital', 'Outras receitas de capital'] } },
      { t: 'linha', itens: [{ r: 'Previsão', x: 'Estimativa na LOA' }, { r: 'Lançamento', x: 'Identifica devedor e valor' }, { r: 'Arrecadação', x: 'Contribuinte paga ao agente arrecadador' }, { r: 'Recolhimento', x: 'Dinheiro chega à conta única do Tesouro' }] },
      { t: 'dica', x: 'Regime orçamentário (art. 35 da Lei 4.320): pertencem ao exercício as receitas nele **arrecadadas** e as despesas nele **empenhadas**. No enfoque patrimonial, vale a competência.' },
      { t: 'p', x: '**Extraorçamentárias**: entradas que não pertencem ao ente e serão devolvidas (cauções, depósitos, consignações, retenções).' },
      { t: 'pegadinha', x: '"Patrimonial" e "agropecuária" são CORRENTES. "Alienação de bens" e "operações de crédito" são DE CAPITAL.' },
    ],
    cards: [
      ['Operações de crédito são receita…', 'De capital.'],
      ['Receita patrimonial é…', 'Corrente.'],
      ['Estágios da receita', 'Previsão, lançamento, arrecadação e recolhimento.'],
    ],
    questoes: [
      {
        enunciado: 'Assinale a opção que indica apenas receitas correntes.',
        alternativas: ['Patrimonial e agropecuária.', 'Patrimonial e alienação de bens.', 'Operações de crédito e agropecuária.', 'Alienação de bens e operações de crédito.'],
        correta: 0,
        comentario: 'Patrimonial e agropecuária são correntes. Alienação de bens e operações de crédito são de capital.',
      },
    ],
  },
  {
    id: 'pu-despesa',
    titulo: 'Despesa orçamentária: empenho, liquidação e pagamento',
    resumo: 'Os estágios e o que cada um significa.',
    tempo: 10,
    blocos: [
      { t: 'linha', itens: [{ r: 'Fixação', x: 'Autorizada na LOA' }, { r: 'Empenho', x: 'Reserva a dotação e cria a obrigação de pagamento, pendente ou não de condição' }, { r: 'Liquidação', x: 'Verifica o direito adquirido pelo credor com base em títulos e documentos' }, { r: 'Pagamento', x: 'Só após a regular liquidação' }] },
      { t: 'tabela', cab: ['Tipo de empenho', 'Quando usar'], linhas: [['Ordinário', 'Valor exato, pago de uma vez'], ['Estimativo', 'Valor não dá para saber antes (ex.: energia, água)'], ['Global', 'Valor certo, pago em parcelas (ex.: contrato de aluguel)']] },
      { t: 'lista', itens: ['**Anulação parcial do empenho**: quando o valor empenhado ficou maior que a despesa realizada.', '**Restos a pagar**: despesas empenhadas e não pagas até 31/12. Processados = já liquidados; não processados = ainda não liquidados.', '**DEA** (despesas de exercícios anteriores): pagas no ano corrente, mas de anos passados.', 'Despesas correntes: pessoal, juros, outras correntes. De capital: investimentos, inversões financeiras, amortização da dívida.'] },
      { t: 'pegadinha', x: 'Pagamento SEM liquidação prévia não é permitido, nem por conveniência administrativa.' },
    ],
    cards: [
      ['Empenho', 'Cria para o Estado obrigação de pagamento, pendente ou não de condição.'],
      ['Liquidação', 'Verificação do direito adquirido pelo credor com base em documentos.'],
      ['Restos a pagar processados', 'Despesas empenhadas e liquidadas, não pagas até 31/12.'],
    ],
    questoes: [
      {
        enunciado: 'Sobre a execução da despesa orçamentária, analise:\nI. O empenho cria para o Estado obrigação de pagamento, pendente ou não de implemento de condição.\nII. A liquidação consiste na verificação do direito adquirido pelo credor, com base nos títulos e documentos comprobatórios.\nIII. O pagamento pode ocorrer antes da liquidação, por conveniência administrativa.\nIV. A execução da despesa percorre, em regra, empenho, liquidação e pagamento.\nEstão corretas as afirmativas',
        alternativas: ['I e II, apenas.', 'I, II e IV, apenas.', 'II, III e IV, apenas.', 'I, III e IV, apenas.'],
        correta: 1,
        comentario: 'III é falsa: o pagamento só ocorre após a regular liquidação (art. 62 da Lei 4.320).',
      },
      {
        enunciado: 'Em uma entidade pública, um empenho foi anulado parcialmente. Um motivo possível para isso é',
        alternativas: ['o objeto do contrato não ter sido cumprido.', 'a nota de empenho ter sido emitida com erro de credor.', 'o valor empenhado exceder o montante da despesa realizada.', 'o valor empenhado ser insuficiente para a despesa.'],
        correta: 2,
        comentario: 'Anula-se parcialmente quando o empenho ficou maior que a despesa efetiva. Valor insuficiente pede reforço, não anulação.',
      },
    ],
  },
  {
    id: 'pu-patrimonial',
    titulo: 'Procedimentos patrimoniais no setor público',
    resumo: 'Imobilizado, contingências, contratos e concessões.',
    tempo: 10,
    blocos: [
      { t: 'p', x: 'No enfoque patrimonial vale o **regime de competência**. Aumentos no patrimônio são **VPA** (variações patrimoniais aumentativas) e reduções são **VPD** (diminutivas).' },
      { t: 'lista', itens: ['**Imobilizado**: custo inclui preço, transporte, preparação do local e instalação. Treinamento NÃO entra.', 'Imobilizado é depreciado, pode ser reavaliado e sofre redução ao valor recuperável.', '**Contrato assinado e ainda não executado**: não há impacto no balanço no momento da assinatura.', '**Passivo contingente remoto**: não reconhece e a divulgação é dispensada.'] },
      { t: 'h', x: 'Concessão de serviço público (visão do concedente)' },
      { t: 'lista', itens: ['O concedente reconhece o ativo da concessão se controla ou regula os serviços e qualquer participação residual relevante.', 'Mensuração inicial pelo valor justo.', 'Ativos sujeitos a depreciação, reavaliação e redução ao valor recuperável, como os demais.', 'Classificados como imobilizado ou intangível, segregados em classes.'] },
      { t: 'exemplo', titulo: 'Computadores da prefeitura', linhas: ['Preço 50.000 + transporte 5.000 + preparação do local 10.000 = 65.000.', 'Treinamento dos servidores (8.000) → VPD do período.'] },
      { t: 'pegadinha', x: 'Ativo da concessão NÃO é mensurado pelo "menor entre custo e valor recuperável" na entrada — é pelo valor justo.' },
    ],
    cards: [
      ['VPA e VPD', 'Variações patrimoniais aumentativas e diminutivas (enfoque patrimonial, por competência).'],
      ['Contrato de obra assinado, não executado', 'Nenhum impacto no balanço na assinatura.'],
    ],
    questoes: [
      {
        enunciado: 'Um município comprou computadores para a sede por R$ 50.000,00, pagou R$ 5.000,00 de transporte e R$ 10.000,00 para preparar os locais de instalação. Depois de instalados, gastou R$ 8.000,00 treinando os servidores. O valor inicial do ativo é',
        alternativas: ['R$ 55.000,00.', 'R$ 63.000,00.', 'R$ 65.000,00.', 'R$ 73.000,00.'],
        correta: 2,
        comentario: '50.000 + 5.000 + 10.000 = 65.000. Treinamento não integra o custo.',
      },
      {
        enunciado: 'Em 01/01/X4, um governo estadual assinou contrato para construção de uma linha de metrô, com pagamento de R$ 800 milhões ao longo de dez anos e obras previstas para quatro anos. No momento da assinatura, o impacto no Balanço Patrimonial é',
        alternativas: ['nenhum.', 'aumento e diminuição de R$ 800 milhões no ativo.', 'aumento de R$ 800 milhões no ativo e no passivo.', 'diminuição de R$ 800 milhões no ativo e no PL.'],
        correta: 0,
        comentario: 'Na assinatura não há obra executada nem obrigação presente: o contrato é executório. Os registros surgem com a execução.',
      },
    ],
  },
  {
    id: 'pu-pcasp',
    titulo: 'Plano de Contas Aplicado ao Setor Público (PCASP)',
    resumo: 'As 8 classes e as três naturezas da informação.',
    tempo: 7,
    blocos: [
      { t: 'tabela', cab: ['Classe', 'Conteúdo', 'Natureza'], linhas: [['1', 'Ativo', 'Patrimonial'], ['2', 'Passivo e PL', 'Patrimonial'], ['3', 'Variações patrimoniais diminutivas (VPD)', 'Patrimonial'], ['4', 'Variações patrimoniais aumentativas (VPA)', 'Patrimonial'], ['5', 'Controles da aprovação do planejamento e orçamento', 'Orçamentária'], ['6', 'Controles da execução do planejamento e orçamento', 'Orçamentária'], ['7', 'Controles devedores', 'Controle'], ['8', 'Controles credores', 'Controle']] },
      { t: 'p', x: 'A natureza de **controle** registra atos de gestão com função específica de controle e aqueles que **possam vir a afetar** o patrimônio (ex.: garantias, contratos, convênios).' },
      { t: 'pegadinha', x: 'Composição do patrimônio e suas variações → natureza PATRIMONIAL. Planejamento e execução orçamentária → ORÇAMENTÁRIA.' },
    ],
    cards: [
      ['Classes de natureza orçamentária', '5 e 6.'],
      ['Classes de natureza de controle', '7 e 8.'],
    ],
    questoes: [
      {
        enunciado: 'Segundo o MCASP, a natureza de informação de controle registra, processa e evidencia os atos de gestão com função específica de controle, bem como aqueles',
        alternativas: ['cujos efeitos são apenas de longo prazo.', 'relacionados ao planejamento e à execução orçamentária.', 'cujos efeitos possam produzir modificações no patrimônio da entidade.', 'relacionados com a composição do patrimônio e suas variações.'],
        correta: 2,
        comentario: 'Controle abrange atos que potencialmente afetam o patrimônio. Planejamento/execução = orçamentária; composição do patrimônio = patrimonial.',
      },
    ],
  },
  {
    id: 'pu-receitas-tsp',
    titulo: 'Receitas com e sem contraprestação (NBC TSP)',
    resumo: 'Tributos, transferências e doações a valor justo.',
    tempo: 7,
    blocos: [
      { t: 'compara', a: { titulo: 'SEM contraprestação (TSP 01)', itens: ['O ente recebe sem dar valor equivalente em troca', 'Tributos, transferências, doações, multas', 'Ativo recebido mensurado pelo VALOR JUSTO na data da aquisição'] }, b: { titulo: 'COM contraprestação (TSP 02)', itens: ['Há troca de valor aproximadamente igual', 'Venda de bens, prestação de serviços, juros, royalties, dividendos'] } },
      { t: 'pegadinha', x: 'Doação recebida não vale "R$ 1,00" nem "zero": vale o valor justo na data da aquisição.' },
    ],
    cards: [['Ativo recebido em transação sem contraprestação', 'Mensurado pelo valor justo na data da aquisição.']],
    questoes: [
      {
        enunciado: 'Segundo a NBC TSP – Receita de Transação sem Contraprestação, o ativo adquirido por meio de transação sem contraprestação deve ser mensurado inicialmente',
        alternativas: ['pelo valor de ativo similar adquirido nos últimos três anos.', 'pelo valor simbólico de R$ 1,00.', 'pelo valor justo na data de aquisição.', 'por valor nenhum, pois não houve pagamento.'],
        correta: 2,
        comentario: 'A norma determina mensuração inicial pelo valor justo na data de aquisição.',
      },
    ],
  },
  {
    id: 'pu-demonstracoes',
    titulo: 'Demonstrações contábeis do setor público',
    resumo: 'BO, BF, BP, DVP, DFC e DMPL.',
    tempo: 9,
    blocos: [
      { t: 'tabela', cab: ['Demonstração', 'O que mostra'], linhas: [['Balanço Orçamentário', 'Receitas previstas × realizadas e despesas fixadas × executadas'], ['Balanço Financeiro', 'Ingressos e dispêndios orçamentários e extraorçamentários, com saldos de caixa'], ['Balanço Patrimonial', 'Ativo, passivo e PL (com quadros de ativos/passivos financeiros e permanentes e superávit/déficit financeiro)'], ['DVP', 'VPA − VPD = resultado patrimonial do período'], ['DFC', 'Fluxos operacionais, de investimento e de financiamento'], ['DMPL', 'Mudanças no patrimônio líquido']] },
      { t: 'exemplo', titulo: 'Escola pública: DFC', linhas: ['Compras à vista de frutas (R$ 4.000) e de alimentos estocáveis (R$ 20.000).', 'Ambos são insumos da atividade (estoques para consumo) → atividade operacional: R$ 24.000.', 'Atividade de investimento: zero.'] },
      { t: 'pegadinha', x: 'Estoques NÃO são investimento na DFC, mesmo que durem meses: continuam sendo operacionais.' },
    ],
    cards: [
      ['DVP', 'Variações patrimoniais aumentativas − diminutivas = resultado patrimonial.'],
      ['Balanço Orçamentário', 'Compara receitas previstas × realizadas e despesas fixadas × executadas.'],
    ],
    questoes: [
      {
        enunciado: 'Uma escola pública comprou à vista R$ 4.000,00 em frutas para consumo semanal e R$ 20.000,00 em alimentos não perecíveis para usar no trimestre. Na DFC, os caixas consumidos pelas atividades operacional e de investimento foram, respectivamente,',
        alternativas: ['zero e R$ 24.000,00.', 'R$ 4.000,00 e R$ 20.000,00.', 'R$ 20.000,00 e R$ 4.000,00.', 'R$ 24.000,00 e zero.'],
        correta: 3,
        comentario: 'Compras de insumos para a atividade, perecíveis ou estocáveis, são fluxos operacionais.',
      },
    ],
  },
]

export const controladoria = [
  {
    id: 'co-funcao',
    titulo: 'Controladoria, controller e compliance',
    resumo: 'Papel na gestão, governança e conformidade.',
    tempo: 8,
    blocos: [
      { t: 'p', x: 'A **Controladoria** é a área que apoia a gestão econômica da empresa: gera informações para decisão, coordena planejamento e orçamento, avalia desempenho e zela pelos controles internos. O **controller** é o gestor dessa área.' },
      { t: 'p', x: '**Compliance** é a busca permanente de coerência entre o que se espera da organização e o que ela pratica. Um programa de compliance reúne políticas, código de conduta, canal de denúncias e procedimentos para prevenir, detectar e corrigir desvios, fraudes e corrupção.' },
      { t: 'compara', a: { titulo: 'Controladoria', itens: ['Foco em desempenho', 'Indicadores, metas, orçamento', 'Apoio a decisões'] }, b: { titulo: 'Compliance', itens: ['Foco em conformidade', 'Leis, normas e regras internas', 'Integridade e transparência'] } },
      { t: 'dica', x: 'Atuando juntas, a atribuição que melhor caracteriza a integração é o **apoio à gestão com foco em desempenho E conformidade**.' },
      { t: 'pegadinha', x: 'O auditor externo NÃO tem como papel "apoiar e fomentar" o programa de compliance do cliente — isso ameaçaria sua independência.' },
    ],
    cards: [
      ['Compliance', 'Coerência entre o que se espera da organização e o que ela pratica.'],
      ['Integração controladoria + compliance', 'Apoio à gestão com foco em desempenho e conformidade.'],
    ],
    questoes: [
      {
        enunciado: 'Em uma reestruturação, o contador passou a atuar na controladoria e no compliance, monitorando indicadores, apoiando decisões e assegurando a conformidade legal. A atribuição que caracteriza adequadamente essa integração é',
        alternativas: ['a mitigação de riscos.', 'o acompanhamento de metas.', 'o monitoramento dos controles internos.', 'o apoio à gestão com foco em desempenho e conformidade.'],
        correta: 3,
        comentario: 'As demais são parciais (só risco, só metas, só controles). A integração une desempenho (controladoria) e conformidade (compliance).',
      },
    ],
  },
  {
    id: 'co-planejamento',
    titulo: 'Planejamento e orçamento empresarial',
    resumo: 'Estratégico, tático, operacional e a sequência do orçamento.',
    tempo: 10,
    blocos: [
      { t: 'tabela', cab: ['Nível', 'Quem', 'Prazo', 'O que faz'], linhas: [['Estratégico', 'Alta administração', 'Longo', 'Define diretrizes gerais e objetivos de longo prazo'], ['Tático', 'Gerências', 'Médio', 'Desdobra as diretrizes em metas e ações por setor'], ['Operacional', 'Equipes', 'Curto', 'Executa rotinas diárias e procedimentos']] },
      { t: 'passos', titulo: 'Sequência do orçamento', itens: ['Orçamento de VENDAS (sempre o primeiro): quantidade × preço.', 'Orçamento de produção e de estoques.', 'Materiais, mão de obra e custos indiretos.', 'Despesas operacionais (vendas e administrativas).', 'Orçamento de caixa.', 'DRE e Balanço projetados.'] },
      { t: 'exemplo', titulo: 'Receita líquida orçada', linhas: ['4.000 unidades × R$ 120 = 480.000 de receita bruta.', 'Desconto comercial de 5% → 480.000 × 0,95 = 456.000 de receita líquida.'] },
      { t: 'lista', itens: ['**Estático**: um único nível de atividade. **Flexível**: ajusta-se ao volume real.', '**Base zero**: cada gasto é justificado do zero, sem partir do ano anterior.', '**Contínuo**: sempre projeta os próximos 12 meses, incluindo um mês novo a cada mês que passa.'] },
      { t: 'pegadinha', x: 'Para projetar a receita bruta, só entram quantidade e preço. Aluguel das lojas é despesa, não receita.' },
    ],
    cards: [
      ['Primeiro orçamento a ser elaborado', 'Orçamento de vendas.'],
      ['Planejamento tático', 'Desdobra as diretrizes estratégicas em metas setoriais (médio prazo).'],
      ['Orçamento base zero', 'Cada gasto é justificado do zero.'],
    ],
    questoes: [
      {
        enunciado: 'Uma empresa projeta vender 4.000 unidades no trimestre, a R$ 120,00 cada, com desconto comercial de 5% sobre o total. A receita líquida orçada é',
        alternativas: ['R$ 456.000,00.', 'R$ 480.000,00.', 'R$ 484.000,00.', 'R$ 504.000,00.'],
        correta: 0,
        comentario: '4.000 × 120 = 480.000; menos 5% = 456.000.',
      },
      {
        enunciado: 'Em uma organização contábil, o contador definiu diretrizes gerais de qualidade; os gestores transformaram essas diretrizes em metas por setor; e a equipe executou as rotinas diárias. Associe: 1. Estratégico; 2. Tático; 3. Operacional. I. Execução das rotinas diárias. II. Diretrizes gerais e objetivos de longo prazo. III. Desdobramento em metas setoriais. A correspondência correta é',
        alternativas: ['1–III; 2–II; 3–I.', '1–I; 2–III; 3–II.', '1–II; 2–I; 3–III.', '1–II; 2–III; 3–I.'],
        correta: 3,
        comentario: 'Estratégico = diretrizes (II); tático = metas setoriais (III); operacional = rotinas (I).',
      },
    ],
  },
  {
    id: 'co-desempenho',
    titulo: 'Avaliação de desempenho e sistemas de informação',
    resumo: 'Centros de responsabilidade, ROI, EVA, BSC e SIG.',
    tempo: 9,
    blocos: [
      { t: 'tabela', cab: ['Centro de responsabilidade', 'O gestor responde por'], linhas: [['Custo', 'Custos'], ['Receita', 'Receitas'], ['Lucro', 'Receitas e custos'], ['Investimento', 'Lucro e capital investido (ROI)']] },
      { t: 'formula', titulo: 'EVA (Valor Econômico Agregado)', f: 'EVA = Lucro operacional após tributos − (Capital investido × Custo do capital)', legenda: 'Vantagem sobre o ROI: incorpora o CUSTO DE OPORTUNIDADE do capital (inclusive o dos sócios).' },
      { t: 'p', x: '**Balanced Scorecard (BSC)** equilibra indicadores em quatro perspectivas: financeira, clientes, processos internos, aprendizado e crescimento.' },
      { t: 'p', x: '**Sistemas de informação gerencial (SIG)** integram dados para apoiar decisões; **sistemas de apoio à decisão (SAD)** ajudam em decisões semiestruturadas. Qualidade e governança da informação garantem dados confiáveis.' },
      { t: 'pegadinha', x: 'EVA positivo significa que o lucro superou o custo de TODO o capital — não basta ter lucro contábil.' },
    ],
    cards: [
      ['Vantagem do EVA sobre o ROI', 'Incorpora o custo de oportunidade do capital.'],
      ['Perspectivas do BSC', 'Financeira, clientes, processos internos, aprendizado e crescimento.'],
    ],
    questoes: [
      {
        enunciado: 'Uma entidade substituiu o Retorno sobre o Investimento pelo EVA na avaliação de desempenho. Uma vantagem dessa substituição é a incorporação, na avaliação,',
        alternativas: ['do custo de oportunidade do capital.', 'das receitas operacionais.', 'das despesas operacionais.', 'das receitas financeiras.'],
        correta: 0,
        comentario: 'O EVA deduz do lucro o custo de todo o capital empregado, isto é, o custo de oportunidade.',
      },
    ],
  },
]
