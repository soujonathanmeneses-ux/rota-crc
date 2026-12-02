// Teoria da Contabilidade + Princípios e NBC
export const teoria = [
  {
    id: 'te-objetivo',
    titulo: 'Para que serve o relatório financeiro',
    resumo: 'Objetivo, usuários, período e informação comparativa.',
    tempo: 8,
    blocos: [
      { t: 'p', x: 'A **NBC TG Estrutura Conceitual** (CPC 00 R2) é a "constituição" da contabilidade: dá os conceitos que todas as outras normas seguem.' },
      { t: 'formula', titulo: 'Objetivo do relatório financeiro para fins gerais', f: 'Fornecer informações úteis a investidores, credores por empréstimo e outros credores, existentes e potenciais, para decisões sobre fornecer recursos à entidade.', legenda: 'Esses são os "usuários primários".' },
      { t: 'lista', itens: ['O relatório **não mostra o valor de mercado** da empresa — ajuda o usuário a estimá-lo.', 'Não fornece **todas** as informações de que os usuários precisam.', 'A **administração** não depende dele: ela tem informações internas.', 'Reguladores e o público podem achá-lo útil, mas não são o foco.'] },
      { t: 'h', x: 'Período e comparação' },
      { t: 'p', x: 'As demonstrações cobrem um **período de relatório** e fornecem **informação comparativa de pelo menos um período anterior**, para o usuário ver tendências.' },
      { t: 'p', x: 'Demonstrações **consolidadas** tratam controladora e controladas **como uma única entidade que reporta**.' },
      { t: 'pegadinha', x: 'Pressuposto básico: CONTINUIDADE. Supõe-se que a entidade vai continuar operando no futuro previsível.' },
    ],
    cards: [
      ['Usuários primários da EC', 'Investidores, credores por empréstimo e outros credores, existentes e potenciais.'],
      ['Informação comparativa mínima', 'Pelo menos um período de relatório anterior.'],
      ['Pressuposto básico', 'Continuidade operacional.'],
    ],
    questoes: [
      {
        enunciado: 'Segundo a NBC TG Estrutura Conceitual, o objetivo do relatório financeiro para fins gerais é',
        alternativas: ['apresentar o valor de mercado da entidade que reporta.', 'fornecer à administração todas as informações para decisões estratégicas.', 'fornecer informações úteis a investidores, credores por empréstimos e outros credores, existentes e potenciais, para decisões sobre fornecer recursos à entidade.', 'atender prioritariamente às necessidades dos órgãos reguladores.'],
        correta: 2,
        comentario: 'Essa é a definição literal do objetivo. O relatório não mostra o valor de mercado e não é feito para a administração.',
      },
      {
        enunciado: 'Para ajudar os usuários a identificar e avaliar mudanças e tendências, as demonstrações contábeis, de acordo com a Estrutura Conceitual,',
        alternativas: ['apresentam projeções para o exercício seguinte.', 'fornecem informações comparativas de, pelo menos, um período de relatório anterior.', 'calculam os principais indicadores de análise.', 'reproduzem as normas aplicadas a cada item.'],
        correta: 1,
        comentario: 'A EC prevê informação comparativa de ao menos um período anterior.',
      },
    ],
  },
  {
    id: 'te-qualitativas',
    titulo: 'Características qualitativas',
    resumo: 'Fundamentais, de melhoria e a restrição do custo.',
    tempo: 11,
    blocos: [
      { t: 'p', x: 'Para a informação ser útil ela precisa de certas qualidades. A EC divide em dois níveis:' },
      { t: 'compara', a: { titulo: 'FUNDAMENTAIS', itens: ['**Relevância**: faz diferença na decisão (valor preditivo, valor confirmatório, materialidade)', '**Representação fidedigna**: retrata a realidade — completa, NEUTRA e isenta de erros'] }, b: { titulo: 'DE MELHORIA', itens: ['**Comparabilidade**: comparar entre empresas e entre períodos', '**Verificabilidade**: observadores independentes chegariam a consenso', '**Tempestividade**: disponível a tempo de influenciar a decisão', '**Compreensibilidade**: clara e concisa (para quem tem conhecimento razoável)'] } },
      { t: 'p', x: '**Restrição**: o **custo**. O benefício da informação deve justificar o custo de produzi-la.' },
      { t: 'h', x: 'Neutralidade e prudência' },
      { t: 'p', x: 'Informação **neutra** não tem viés para favorecer ninguém. A neutralidade é apoiada pela **prudência**: cautela ao fazer julgamentos sob incerteza — sem superavaliar ativos/receitas nem subavaliar passivos/despesas (e vice-versa).' },
      { t: 'tabela', cab: ['Situação da prova', 'Característica'], linhas: [['Administração mantém estimativa antiga para melhorar o resultado', 'Falta de neutralidade (não é fidedigna)'], ['Baixa do estoque perdido logo no mês, antes do laudo', 'Tempestividade'], ['Só há as demonstrações de um ano', 'Não dá para verificar comparabilidade'], ['Fato relevante falso divulgado ao mercado', 'Falta de representação fidedigna']] },
      { t: 'pegadinha', x: '"Confiabilidade" e "consistência" não são os nomes atuais. Representação fidedigna = completa + neutra + isenta de erros.' },
    ],
    cards: [
      ['Características qualitativas fundamentais', 'Relevância e representação fidedigna.'],
      ['Componentes da representação fidedigna', 'Completa, neutra e isenta de erros.'],
      ['Características de melhoria', 'Comparabilidade, verificabilidade, tempestividade e compreensibilidade.'],
      ['Restrição à informação útil', 'Custo.'],
    ],
    questoes: [
      {
        enunciado: 'Em 20X5, uma empresa reduziu as exigências para venda a prazo e uma análise criteriosa indicou inadimplência próxima de 6%. Os administradores, avaliados pelo resultado operacional, mantiveram a estimativa anterior de 2%. Quanto à representação fidedigna, a informação',
        alternativas: ['pode ser fidedigna, pois é comparável com o ano anterior.', 'pode ser fidedigna, pois é tempestiva.', 'não pode ser fidedigna, pois não é neutra.', 'não pode ser fidedigna, pois não é compreensível.'],
        correta: 2,
        comentario: 'A escolha foi enviesada para favorecer o resultado: falta neutralidade, um dos componentes da representação fidedigna.',
      },
      {
        enunciado: 'De acordo com a Estrutura Conceitual, uma informação neutra pode',
        alternativas: ['ser parcial.', 'ser prudente.', 'possuir inclinações.', 'ser tendenciosa na seleção das informações.'],
        correta: 1,
        comentario: 'A neutralidade é apoiada pelo exercício da prudência. As demais opções descrevem justamente a falta de neutralidade.',
      },
      {
        enunciado: 'Um investidor dispõe apenas das demonstrações de 31/12/X3, sem as de exercícios anteriores. Nesse caso, ele não poderá verificar a seguinte característica qualitativa:',
        alternativas: ['relevância.', 'tempestividade.', 'comparabilidade.', 'compreensibilidade.'],
        correta: 2,
        comentario: 'Sem outro período (ou outra entidade) para comparar, não há como avaliar a comparabilidade.',
      },
    ],
  },
  {
    id: 'te-elementos',
    titulo: 'Os elementos: ativo, passivo, PL, receita, despesa',
    resumo: 'As definições exatas que a FGV cobra palavra por palavra.',
    tempo: 11,
    blocos: [
      { t: 'tabela', cab: ['Elemento', 'Definição (EC R2)'], linhas: [['Ativo', 'Recurso econômico PRESENTE, CONTROLADO pela entidade, como resultado de eventos PASSADOS.'], ['Recurso econômico', 'Direito que tem o POTENCIAL de produzir benefícios econômicos.'], ['Passivo', 'Obrigação PRESENTE de transferir um recurso econômico como resultado de eventos PASSADOS.'], ['Patrimônio líquido', 'Participação residual nos ativos após a dedução de todos os passivos.'], ['Receitas', 'Aumentos nos ativos ou reduções nos passivos que aumentam o PL, exceto contribuições dos sócios.'], ['Despesas', 'Reduções nos ativos ou aumentos nos passivos que reduzem o PL, exceto distribuições aos sócios.']] },
      { t: 'dica', x: 'Palavras-chave: **presente** (não futuro), **controlado** (não "de propriedade"), **eventos passados**. A FGV troca uma delas para deixar a alternativa falsa.' },
      { t: 'h', x: 'Aplicando' },
      { t: 'lista', itens: ['Intenção de comprar equipamento no mês que vem → NÃO é ativo (não há evento passado).', 'Contrato assinado de serviço ainda não prestado → em regra, NÃO gera passivo (contrato executório).', 'Dívida por matéria-prima já recebida → É passivo.', 'Aumento de capital → aumenta PL, mas NÃO é receita.', 'Dividendo distribuído → reduz PL, mas NÃO é despesa.'] },
      { t: 'pegadinha', x: 'Ativo NÃO precisa ser de propriedade da entidade: basta o CONTROLE (ex.: direito de uso em arrendamento).' },
    ],
    cards: [
      ['Definição de ativo', 'Recurso econômico presente controlado pela entidade como resultado de eventos passados.'],
      ['Definição de passivo', 'Obrigação presente de transferir recurso econômico como resultado de eventos passados.'],
      ['Recurso econômico', 'Direito que tem o potencial de produzir benefícios econômicos.'],
      ['Aumento de capital é receita?', 'Não. Contribuições dos sócios são excluídas da definição de receita.'],
    ],
    questoes: [
      {
        enunciado: 'De acordo com a NBC TG Estrutura Conceitual, um recurso econômico representa',
        alternativas: ['um bem ou direito de propriedade da entidade.', 'uma obrigação de transferir benefícios econômicos.', 'um direito que tem o potencial de produzir benefícios econômicos.', 'um aumento do patrimônio líquido não decorrente de contribuições dos sócios.'],
        correta: 2,
        comentario: 'Definição literal da EC (R2): recurso econômico é um direito com potencial de produzir benefícios econômicos.',
      },
      {
        enunciado: 'Em junho, uma empresa: comprou material de escritório a prazo (R$ 4.000,00); recebeu adiantamento por serviços a serem prestados em agosto (R$ 9.000,00); reconheceu salários a pagar em julho (R$ 11.000,00); e assinou contrato de manutenção que só começará em setembro (R$ 6.000,00). Em junho, o passivo aumentou em',
        alternativas: ['R$ 15.000,00.', 'R$ 20.000,00.', 'R$ 24.000,00.', 'R$ 30.000,00.'],
        correta: 2,
        comentario: 'Passivos: fornecedores 4.000 + adiantamento de clientes 9.000 + salários 11.000 = 24.000. O contrato de manutenção ainda não executado não gera obrigação presente.',
      },
    ],
  },
  {
    id: 'te-reconhecimento',
    titulo: 'Reconhecimento e desreconhecimento',
    resumo: 'Quando um item entra (e sai) das demonstrações.',
    tempo: 7,
    blocos: [
      { t: 'p', x: '**Reconhecer** é colocar o item nas demonstrações (com valor e nome). Só é reconhecido o que: atende à definição de um elemento **e** traz informação relevante **e** fidedigna.' },
      { t: 'linha', itens: [{ r: 'Janeiro', x: 'Assina contrato de compra da máquina → nada no balanço' }, { r: 'Fevereiro', x: 'Paga antecipado → adiantamento a fornecedor (ativo)' }, { r: 'Março', x: 'Recebe e instala → MÁQUINA no imobilizado' }, { r: 'Abril', x: 'Começa a usar → nada muda no reconhecimento' }] },
      { t: 'lista', itens: ['Receita → quando o controle passa ao cliente (com a contrapartida em clientes ou caixa).', 'CMV → reconhecido junto com a receita, com baixa do estoque.', 'Dividendos → reduzem o PL (não são despesa).', 'Aumento de capital → aumenta o PL (não é receita).'] },
      { t: 'p', x: '**Desreconhecer** é retirar o item: quando a entidade perde o controle do ativo ou deixa de ter a obrigação presente.' },
      { t: 'pegadinha', x: 'Pedido do cliente ainda não atendido NÃO gera receita nem contas a receber.' },
    ],
    cards: [
      ['Critérios de reconhecimento (EC)', 'Atende à definição do elemento e gera informação relevante e fidedigna.'],
      ['Desreconhecimento de ativo', 'Quando a entidade perde o controle sobre ele.'],
    ],
    questoes: [
      {
        enunciado: 'Uma indústria assinou contrato de compra de máquina em janeiro, pagou integralmente em fevereiro, recebeu e instalou a máquina em março e começou a usá-la em abril. No Balanço Patrimonial, a máquina deve ser reconhecida como imobilizado a partir de',
        alternativas: ['janeiro.', 'fevereiro.', 'março.', 'abril.'],
        correta: 2,
        comentario: 'O controle passa no recebimento (março), quando a máquina fica disponível. Em fevereiro havia apenas adiantamento a fornecedor.',
      },
      {
        enunciado: 'Com base nos critérios de reconhecimento da Estrutura Conceitual, assinale a afirmativa correta.',
        alternativas: ['A receita é reconhecida quando o cliente faz o pedido do serviço.', 'A distribuição de dividendos é reconhecida como despesa financeira.', 'O aumento de capital gera receita em contrapartida ao caixa.', 'O custo das mercadorias vendidas é reconhecido quando o controle das mercadorias é transferido ao cliente, com baixa do estoque.'],
        correta: 3,
        comentario: 'CMV e receita são reconhecidos juntos, na transferência de controle. Pedido não é receita; dividendos e capital são transações com sócios.',
      },
    ],
  },
  {
    id: 'te-mensuracao',
    titulo: 'Bases de mensuração',
    resumo: 'Custo histórico, valor justo, valor em uso, cumprimento e custo corrente.',
    tempo: 9,
    blocos: [
      { t: 'tabela', cab: ['Base', 'O que é'], linhas: [['Custo histórico (ativo)', 'Custo incorrido na aquisição + custos de transação.'], ['Custo histórico (passivo)', 'Contraprestação recebida para assumir a obrigação − custos de transação (na compra a prazo: valor presente).'], ['Valor justo', 'Preço que seria recebido na venda de ativo (ou pago para transferir passivo) entre participantes do mercado.'], ['Valor em uso (ativos)', 'Valor presente dos fluxos que a entidade espera obter do uso e da alienação final.'], ['Valor de cumprimento (passivos)', 'Valor presente do que a entidade espera transferir para cumprir a obrigação.'], ['Custo corrente', 'Quanto custaria hoje o ativo equivalente (+ custos de transação).']] },
      { t: 'dica', x: 'Valor justo, valor em uso/cumprimento e custo corrente são bases de **valor atual**. Valor em uso é específico da entidade; valor justo é visão do mercado.' },
      { t: 'exemplo', titulo: 'Custo histórico do passivo', linhas: ['Equipamento: 100.000 à vista + 105.000 em 60 dias (valor presente 100.000).', 'Passivo pelo custo histórico na compra = 100.000 (valor presente), não 105.000.'] },
      { t: 'p', x: 'Usar consistentemente as mesmas bases **melhora** a comparabilidade. Mudar de base pode reduzir a compreensibilidade, mas se justifica se a informação ficar mais relevante.' },
      { t: 'pegadinha', x: 'Valor em uso → ATIVO. Valor de cumprimento → PASSIVO. A FGV pede para relacionar os conceitos às definições.' },
    ],
    cards: [
      ['Valor justo', 'Preço de venda do ativo / transferência do passivo entre participantes do mercado.'],
      ['Valor de cumprimento', 'VP do que a entidade espera transferir para cumprir um passivo.'],
      ['Custo corrente', 'Contraprestação que seria paga hoje por ativo equivalente + custos de transação.'],
    ],
    questoes: [
      {
        enunciado: 'Relacione as bases de mensuração às definições.\n1. Valor justo\n2. Valor em uso\n3. Custo corrente\n4. Valor de cumprimento\n( ) Valor presente do que a entidade espera transferir para cumprir a obrigação.\n( ) Preço que seria recebido pela venda do ativo entre participantes do mercado.\n( ) Contraprestação que seria paga hoje por ativo equivalente, mais custos de transação.\n( ) Valor presente dos fluxos que a entidade espera obter do uso do ativo e de sua alienação final.\nA relação correta, na ordem apresentada, é',
        alternativas: ['4 – 1 – 3 – 2.', '1 – 4 – 2 – 3.', '2 – 3 – 1 – 4.', '3 – 4 – 2 – 1.'],
        correta: 0,
        comentario: 'Cumprimento (4); valor justo (1); custo corrente (3); valor em uso (2).',
      },
      {
        enunciado: 'Uma empresa comprou equipamento pagando R$ 100.000,00 à vista e R$ 105.000,00 em 60 dias, cujo valor presente na data da compra era R$ 100.000,00. O custo histórico do passivo na data da compra é',
        alternativas: ['R$ 100.000,00.', 'R$ 105.000,00.', 'R$ 200.000,00.', 'R$ 205.000,00.'],
        correta: 0,
        comentario: 'O passivo nasce pelo valor presente da obrigação (100.000). Os 5.000 serão despesa financeira ao longo dos 60 dias.',
      },
    ],
  },
  {
    id: 'te-capital',
    titulo: 'Conceitos de capital e manutenção de capital',
    resumo: 'Capital financeiro × físico e o que é lucro de verdade.',
    tempo: 6,
    blocos: [
      { t: 'compara', a: { titulo: 'Capital FINANCEIRO', itens: ['Capital = dinheiro investido (ou poder aquisitivo)', 'Há lucro se o PL final (em dinheiro) supera o inicial', 'Adotado pela maioria das entidades'] }, b: { titulo: 'Capital FÍSICO', itens: ['Capital = capacidade produtiva/operacional', 'Há lucro se a capacidade de produção aumentou', 'Exige custo corrente como base'] } },
      { t: 'p', x: 'A escolha do conceito deve ser baseada nas **necessidades dos usuários** das demonstrações.' },
      { t: 'p', x: 'Lucro é o que sobra depois de **manter** o capital do início do período (descontadas transações com sócios).' },
    ],
    cards: [['Base para escolher o conceito de capital', 'As necessidades dos usuários das demonstrações.']],
    questoes: [
      {
        enunciado: 'De acordo com a NBC TG Estrutura Conceitual, a seleção do conceito apropriado de capital pela entidade deve ser baseada',
        alternativas: ['na forma jurídica das operações.', 'na essência econômica das operações.', 'nas determinações dos órgãos reguladores.', 'nas necessidades dos usuários de suas demonstrações contábeis.'],
        correta: 3,
        comentario: 'A EC determina que a escolha do conceito de capital (financeiro ou físico) se baseie nas necessidades dos usuários.',
      },
    ],
  },
]

export const nbc = [
  {
    id: 'nbc-estrutura',
    titulo: 'Como são organizadas as NBC',
    resumo: 'Resolução CFC 1.328/11: profissionais × técnicas.',
    tempo: 8,
    blocos: [
      { t: 'p', x: 'As Normas Brasileiras de Contabilidade (NBC) são editadas pelo CFC e seguem os mesmos padrões das normas internacionais. A Resolução CFC nº 1.328/2011 organiza tudo.' },
      { t: 'compara', a: { titulo: 'NBC PROFISSIONAIS (conduta)', itens: ['PG – Geral (todos; ex.: PG 01 Código de Ética)', 'PA – Auditor independente', 'PI – Auditor interno', 'PP – Perito'] }, b: { titulo: 'NBC TÉCNICAS (procedimentos)', itens: ['TG – Geral (as "CPCs")', 'TSP – Setor público', 'TA – Auditoria independente', 'TR – Revisão', 'TO – Asseguração', 'TI – Auditoria interna', 'TP – Perícia', 'TDS – Sustentabilidade'] } },
      { t: 'p', x: 'As NBC **compreendem**: as Normas propriamente ditas, as **Interpretações Técnicas (ITG)** e os **Comunicados Técnicos (CTG)**.' },
      { t: 'tabela', cab: ['Porte da entidade', 'Norma aplicável'], linhas: [['Grandes e companhias abertas', 'NBC TGs completas'], ['Pequenas e médias empresas', 'NBC TG 1000'], ['Microentidades', 'ITG 1000']] },
      { t: 'h', x: 'Sustentabilidade (novidade do edital)' },
      { t: 'p', x: '**NBC TDS 01**: requisitos gerais para divulgar informações financeiras relacionadas à sustentabilidade. **NBC TDS 02**: divulgações relacionadas ao clima.' },
      { t: 'pegadinha', x: 'As NBC classificam-se em PROFISSIONAIS e TÉCNICAS — não existe a categoria "educacionais".' },
    ],
    cards: [
      ['Classificação das NBC', 'Profissionais e Técnicas.'],
      ['NBC compreendem…', 'Normas, Interpretações Técnicas e Comunicados Técnicos.'],
      ['NBC TDS 02 trata de…', 'Divulgações relacionadas ao clima.'],
    ],
    questoes: [
      {
        enunciado: 'Com relação à Resolução CFC nº 1.328/2011, avalie as afirmativas e assinale V para verdadeira e F para falsa.\n( ) As NBC classificam-se em Profissionais, Técnicas e Educacionais.\n( ) As NBC estabelecem preceitos de conduta profissional e procedimentos técnicos para o exercício da profissão.\n( ) As NBC compreendem as Normas propriamente ditas, as Interpretações Técnicas e os Comunicados Técnicos.\nAs afirmativas são, respectivamente,',
        alternativas: ['F – V – V.', 'V – F – V.', 'V – V – F.', 'F – F – V.'],
        correta: 0,
        comentario: 'Não existe a categoria "Educacionais" (F). As outras duas afirmativas reproduzem a resolução (V, V).',
      },
    ],
  },
  {
    id: 'nbc-apresentacao',
    titulo: 'Apresentação das demonstrações (NBC TG 26)',
    resumo: 'Continuidade, competência, materialidade e compensação.',
    tempo: 9,
    blocos: [
      { t: 'tabela', cab: ['Conceito', 'O que diz a NBC TG 26'], linhas: [['Continuidade', 'Elaborar no pressuposto de continuidade, salvo intenção ou falta de alternativa realista à liquidação.'], ['Regime de competência', 'Todas as demonstrações, EXCETO a DFC.'], ['Materialidade', 'Depende da NATUREZA ou da MAGNITUDE da informação (ou de ambas).'], ['Agregação', 'Itens materiais de natureza diferente são apresentados separadamente.'], ['Compensação', 'Ativos × passivos e receitas × despesas NÃO são compensados, salvo exigência/permissão de norma.'], ['Comparativos', 'Ao menos um período anterior.']] },
      { t: 'lista', itens: ['Conjunto completo: BP, DRE, DRA, DMPL, DFC, notas explicativas (+ DVA para companhias abertas, por lei).', 'Frequência: no mínimo anual.', 'Itens extraordinários: proibidos.'] },
      { t: 'pegadinha', x: 'A DFC é a única demonstração que NÃO segue o regime de competência.' },
    ],
    cards: [
      ['Materialidade depende de…', 'Natureza ou magnitude da informação (ou ambas).'],
      ['Demonstração fora do regime de competência', 'A DFC.'],
      ['Compensação de ativos e passivos', 'Proibida, salvo quando norma exige ou permite.'],
    ],
    questoes: [
      {
        enunciado: 'Segundo a NBC TG 26 (R5), a administração deve avaliar a capacidade da entidade de continuar em operação, o que significa que as demonstrações devem ser elaboradas no pressuposto da',
        alternativas: ['continuidade, a menos que a administração pretenda liquidar a entidade ou cessar os negócios, ou não tenha alternativa realista senão a descontinuidade.', 'competência, aplicável inclusive à demonstração dos fluxos de caixa.', 'compensação de valores, sempre que ativos e passivos tiverem a mesma contraparte.', 'agregação, unindo itens materiais de naturezas distintas.'],
        correta: 0,
        comentario: 'É a redação do pressuposto de continuidade. A DFC não segue competência; compensação é vedada; itens materiais distintos são apresentados separados.',
      },
      {
        enunciado: 'De acordo com a NBC TG 26, "a materialidade depende da _____ ou _____ da informação, ou de ambas". As lacunas são preenchidas por',
        alternativas: ['rapidez – fonte.', 'natureza – fonte.', 'natureza – magnitude.', 'rapidez – magnitude.'],
        correta: 2,
        comentario: 'Materialidade depende da natureza ou da magnitude da informação.',
      },
    ],
  },
  {
    id: 'nbc-subsequente',
    titulo: 'Eventos subsequentes (NBC TG 24)',
    resumo: 'Depois da data do balanço: ajusta ou só divulga?',
    tempo: 7,
    blocos: [
      { t: 'linha', itens: [{ r: '31/12', x: 'Data do balanço' }, { r: 'Janeiro–Março', x: 'Período dos eventos subsequentes' }, { r: 'Autorização', x: 'Data em que as demonstrações são autorizadas para emissão' }] },
      { t: 'compara', a: { titulo: 'QUE ORIGINAM AJUSTE', itens: ['Evidenciam condição que JÁ EXISTIA em 31/12', 'Ex.: sentença confirma processo que já existia', 'Ex.: falência de cliente revela que o crédito já era ruim', 'Ex.: descoberta de fraude ou erro'] }, b: { titulo: 'QUE NÃO ORIGINAM AJUSTE', itens: ['Condição surgida DEPOIS de 31/12', 'Ex.: incêndio, enchente após o balanço', 'Ex.: queda do valor de mercado após a data', 'Se relevantes: divulgar em nota (natureza e estimativa do efeito)'] } },
      { t: 'pegadinha', x: 'Dividendos declarados DEPOIS da data do balanço não são passivo naquela data — são divulgados em nota.' },
    ],
    cards: [
      ['Evento subsequente que origina ajuste', 'Evidencia condição que já existia na data do balanço.'],
      ['Incêndio após a data do balanço', 'Não ajusta; divulga em nota, se relevante.'],
    ],
    questoes: [
      {
        enunciado: 'Após 31/12/X5 e antes da autorização para emissão das demonstrações, uma plataforma de petróleo da empresa pegou fogo, causando danos significativos. Segundo a NBC TG 24 (R2), o incêndio',
        alternativas: ['deve ser desconsiderado, pois ocorreu fora do período.', 'exige ajuste nas demonstrações, pois evidencia condição existente na data-base.', 'é evento subsequente que não origina ajuste, devendo ser divulgado em nota explicativa.', 'deve ser desconsiderado até a baixa da plataforma.'],
        correta: 2,
        comentario: 'A condição (o incêndio) surgiu após a data do balanço: não ajusta, mas, sendo relevante, é divulgado.',
      },
    ],
  },
  {
    id: 'nbc-segmentos',
    titulo: 'Informações por segmento (NBC TG 22)',
    resumo: 'Os testes dos 10%.',
    tempo: 6,
    blocos: [
      { t: 'p', x: 'Segmento operacional é um componente cujos resultados são revisados regularmente pelo principal tomador de decisões (CODM).' },
      { t: 'formula', titulo: 'Segmento reportável (basta UM critério)', f: 'Receita ≥ 10% OU |Lucro/prejuízo| ≥ 10% OU Ativos ≥ 10% do total combinado', legenda: 'Os segmentos reportáveis devem somar pelo menos 75% da receita externa total.' },
      { t: 'exemplo', titulo: 'Bebidas S.A.', linhas: ['Cervejas: 12% da receita → reportável.', 'Refrigerantes: 9% da receita, mas 11% dos ativos → reportável (basta um critério).'] },
      { t: 'pegadinha', x: 'Não é preciso atender aos três critérios ao mesmo tempo — basta um.' },
    ],
    cards: [['Critérios quantitativos do TG 22', '10% de receita, de lucro/prejuízo ou de ativos — basta um.']],
    questoes: [
      {
        enunciado: 'Uma companhia tem os segmentos A (11% da receita combinada) e B (8% da receita, mas 12% dos ativos combinados), ambos revisados regularmente pelo CODM. Segundo a NBC TG 22, deve(m) ser divulgado(s) separadamente',
        alternativas: ['apenas A.', 'apenas B.', 'A e B.', 'nenhum, pois é preciso atender aos três critérios.'],
        correta: 2,
        comentario: 'A atende ao critério de receita; B, ao de ativos. Basta um critério para ser reportável.',
      },
    ],
  },
]
