// Questões extras — Contabilidade de Custos e Gerencial
export default {
  'cu-terminologia': [
    {
      enunciado: 'Em uma indústria, a depreciação das máquinas utilizadas na linha de produção é classificada como',
      alternativas: ['despesa.', 'custo.', 'perda.', 'investimento.'],
      correta: 1,
      comentario: 'Gastos com bens usados na produção são custos e vão para o produto. A depreciação do escritório administrativo, por outro lado, seria despesa.',
    },
    {
      enunciado: 'Mercadorias destruídas em um incêndio, sem cobertura de seguro, representam, na terminologia de custos,',
      alternativas: ['custo de produção.', 'despesa operacional.', 'investimento.', 'perda.'],
      correta: 3,
      comentario: 'Perda é o gasto anormal e involuntário, que não gera receita. Vai direto para o resultado, sem passar pelo custo dos produtos.',
    },
    {
      enunciado: 'A compra de matéria-prima a prazo, que fica estocada para uso futuro, representa, no momento da aquisição,',
      alternativas: ['custo de produção.', 'despesa do período.', 'investimento.', 'perda.'],
      correta: 2,
      comentario: 'O gasto fica "guardado" no ativo (estoque) para benefício futuro: é investimento. Só vira custo quando a matéria-prima é consumida na produção.',
    },
  ],
  'cu-classificacao': [
    {
      enunciado: 'Os custos fixos de uma fábrica somam R$ 40.000,00 por mês. Se a produção passar de 1.000 para 2.000 unidades, dentro da capacidade instalada,',
      alternativas: ['o custo fixo total dobrará para R$ 80.000,00.', 'o custo fixo total permanecerá em R$ 40.000,00, e o custo fixo por unidade cairá de R$ 40,00 para R$ 20,00.', 'o custo fixo por unidade permanecerá em R$ 40,00.', 'o custo fixo se tornará variável.'],
      correta: 1,
      comentario: 'Custo fixo não muda no total dentro da faixa relevante. Como ele se dilui por mais unidades, o fixo unitário cai: 40.000 ÷ 2.000 = 20.',
    },
    {
      enunciado: 'Uma indústria apresentou: matéria-prima consumida R$ 30.000,00; mão de obra direta R$ 20.000,00; custos indiretos de fabricação R$ 15.000,00. O custo de transformação foi de',
      alternativas: ['R$ 50.000,00.', 'R$ 65.000,00.', 'R$ 35.000,00.', 'R$ 45.000,00.'],
      correta: 2,
      comentario: 'Custo de transformação = MOD + CIF = 20.000 + 15.000 = 35.000. O custo primário seria MP + MOD = 50.000.',
    },
    {
      enunciado: 'O salário mensal do supervisor de produção, que acompanha a fabricação de todos os produtos da fábrica, é classificado como custo',
      alternativas: ['direto e variável.', 'direto e fixo.', 'indireto e variável.', 'indireto e fixo.'],
      correta: 3,
      comentario: 'É indireto porque não dá para identificar quanto vai para cada produto sem rateio, e fixo porque não varia com o volume produzido.',
    },
  ],
  'cu-rateio': [
    {
      enunciado: 'O aluguel da fábrica, de R$ 30.000,00, é rateado pela área ocupada: Corte 200 m², Costura 300 m² e Acabamento 500 m². A parcela do departamento de Costura é de',
      alternativas: ['R$ 9.000,00.', 'R$ 10.000,00.', 'R$ 15.000,00.', 'R$ 6.000,00.'],
      correta: 0,
      comentario: 'Área total = 1.000 m². Costura = 30.000 × 300 ÷ 1.000 = 9.000.',
    },
    {
      enunciado: 'Na departamentalização, os custos dos departamentos de serviço (como manutenção e almoxarifado) são',
      alternativas: ['lançados diretamente como despesa do período.', 'transferidos aos departamentos de produção e, destes, aos produtos.', 'atribuídos apenas ao produto de maior volume.', 'excluídos do custo dos produtos.'],
      correta: 1,
      comentario: 'Departamentos de serviço não trabalham diretamente os produtos. Seus custos são distribuídos aos departamentos produtivos, que depois os alocam aos produtos.',
    },
    {
      enunciado: 'Para ratear o custo de manutenção das máquinas da fábrica entre os produtos, a base mais adequada, em regra, é',
      alternativas: ['a área ocupada por cada setor.', 'o número de empregados administrativos.', 'o faturamento de cada produto.', 'as horas-máquina consumidas por cada produto.'],
      correta: 3,
      comentario: 'A base de rateio deve refletir o consumo do recurso. Manutenção de máquinas está ligada ao uso das máquinas, ou seja, às horas-máquina.',
    },
  ],
  'cu-metodos': [
    {
      enunciado: 'Sobre o custeio por absorção e o custeio variável, é correto afirmar que',
      alternativas: ['o custeio variável é o método exigido pela legislação societária e fiscal.', 'no custeio por absorção, os custos fixos são lançados integralmente no resultado do período.', 'o custeio por absorção é aceito pelas normas contábeis e pelo fisco, e o variável é usado para fins gerenciais.', 'os dois métodos sempre geram o mesmo lucro.'],
      correta: 2,
      comentario: 'A absorção leva todos os custos de produção ao produto e é o método aceito para fins societários e fiscais. O variável manda os custos fixos direto ao resultado e serve à gestão (margem de contribuição).',
    },
    {
      enunciado: 'Uma indústria, sem estoque inicial, produziu 10.000 unidades e vendeu 6.000. Os custos fixos de produção foram de R$ 50.000,00. Comparado ao custeio variável, o lucro pelo custeio por absorção será',
      alternativas: ['maior em R$ 20.000,00.', 'menor em R$ 20.000,00.', 'igual.', 'maior em R$ 50.000,00.'],
      correta: 0,
      comentario: 'Custo fixo por unidade = 5. Na absorção, as 4.000 unidades em estoque carregam 20.000 de custo fixo que não passa pelo resultado. No variável, os 50.000 vão todos ao resultado. Diferença: 20.000 a mais de lucro na absorção.',
    },
    {
      enunciado: 'Uma indústria produziu 12.000 unidades e vendeu 9.000, sem estoque inicial. O custo variável é de R$ 15,00 por unidade e os custos fixos de produção são de R$ 60.000,00. Pelo custeio variável, o estoque final de produtos acabados é de',
      alternativas: ['R$ 60.000,00.', 'R$ 45.000,00.', 'R$ 15.000,00.', 'R$ 105.000,00.'],
      correta: 1,
      comentario: 'No custeio variável, o estoque só leva custo variável: 3.000 × 15 = 45.000. Na absorção seria 3.000 × (15 + 5) = 60.000.',
    },
  ],
  'cu-abc': [
    {
      enunciado: 'No Custeio Baseado em Atividades (ABC), o direcionador de custos é',
      alternativas: ['o critério fiscal de apropriação dos custos fixos.', 'o preço de venda do produto.', 'a margem de contribuição unitária.', 'o fator que causa a ocorrência do custo de uma atividade e mede o seu consumo pelos produtos.'],
      correta: 3,
      comentario: 'O direcionador explica por que a atividade consome recursos (direcionador de recursos) e quanto cada produto consome da atividade (direcionador de atividade), como número de setups ou de pedidos.',
    },
    {
      enunciado: 'A atividade de compras custou R$ 24.000,00 no mês e tem como direcionador o número de pedidos: o produto A gerou 40 pedidos e o produto B, 80. Pelo ABC, o custo de compras atribuído ao produto B é de',
      alternativas: ['R$ 12.000,00.', 'R$ 8.000,00.', 'R$ 16.000,00.', 'R$ 24.000,00.'],
      correta: 2,
      comentario: 'Custo por pedido = 24.000 ÷ 120 = 200. Produto B: 80 × 200 = 16.000.',
    },
    {
      enunciado: 'Em comparação com o rateio tradicional por volume (por exemplo, horas de mão de obra), o ABC tende a',
      alternativas: ['atribuir mais custos indiretos a produtos de baixo volume e alta complexidade.', 'atribuir menos custos a produtos complexos.', 'eliminar os custos indiretos.', 'transformar custos fixos em variáveis.'],
      correta: 0,
      comentario: 'Produtos de baixo volume e muita complexidade (vários setups, inspeções, pedidos) consomem mais atividades do que o volume sugere. O rateio por volume subsidia esses produtos, e o ABC corrige essa distorção.',
    },
    {
      enunciado: 'Assinale a afirmativa correta sobre o Custeio Baseado em Atividades.',
      alternativas: ['Aloca apenas custos variáveis aos produtos.', 'Rastreia os custos indiretos às atividades e, das atividades, aos produtos, conforme o consumo.', 'Dispensa a identificação das atividades da empresa.', 'É idêntico ao custeio variável.'],
      correta: 1,
      comentario: 'O ABC primeiro atribui os recursos às atividades e depois as atividades aos produtos, pelos direcionadores, o que reduz a arbitrariedade do rateio.',
    },
  ],
  'cu-acumulacao': [
    {
      enunciado: 'O sistema de acumulação de custos por processo (produção contínua) é o mais adequado para',
      alternativas: ['um estaleiro que constrói navios sob encomenda.', 'uma marcenaria de móveis planejados.', 'uma refinaria de petróleo.', 'uma gráfica que imprime livros por pedido.'],
      correta: 2,
      comentario: 'Produção contínua de itens iguais, como combustíveis, cimento e bebidas, acumula custos por processo ou departamento. Encomendas diferenciadas usam custeio por ordem.',
    },
    {
      enunciado: 'Um departamento iniciou 500 unidades no mês, concluiu 400 e ficou com 100 em processo, 40% acabadas. Os custos do mês, incorridos uniformemente, foram de R$ 44.000,00. O custo da produção acabada é de',
      alternativas: ['R$ 44.000,00.', 'R$ 35.200,00.', 'R$ 40.000,00.', 'R$ 36.000,00.'],
      correta: 2,
      comentario: 'Equivalente de produção = 400 + 100 × 40% = 440. Custo por unidade equivalente = 44.000 ÷ 440 = 100. Produção acabada: 400 × 100 = 40.000 (os 4.000 restantes ficam no estoque em processo).',
    },
    {
      enunciado: 'Um processo gera dois coprodutos com custo conjunto de R$ 60.000,00. O coproduto A rende 1.000 kg vendidos a R$ 30,00/kg; o B, 2.000 kg vendidos a R$ 45,00/kg. Pelo critério do valor de mercado, o custo conjunto atribuído a A é de',
      alternativas: ['R$ 20.000,00.', 'R$ 30.000,00.', 'R$ 45.000,00.', 'R$ 15.000,00.'],
      correta: 3,
      comentario: 'Valor de mercado: A = 30.000; B = 90.000; total 120.000. A recebe 30.000 ÷ 120.000 = 25% de 60.000 = 15.000.',
    },
    {
      enunciado: 'Restos de produção sem valor de venda relevante e venda esporádica (sucata) têm o seguinte tratamento contábil:',
      alternativas: ['não recebem custo, e o valor obtido em eventual venda é reconhecido como receita.', 'recebem parte do custo conjunto, proporcional ao peso.', 'são registrados no estoque pelo custo de produção.', 'reduzem o custo dos produtos vendidos de exercícios anteriores.'],
      correta: 0,
      comentario: 'Sucatas não recebem custo nem são estocadas a valor de custo. Quando vendidas, geram receita não operacional (outras receitas). Subprodutos, de venda normal, costumam ter a receita deduzida do custo da produção.',
    },
  ],
  'cu-padrao': [
    {
      enunciado: 'O padrão de matéria-prima é de 5 kg por unidade a R$ 8,00/kg. No mês, foram produzidas 1.000 unidades, consumindo exatamente 5.000 kg, comprados a R$ 8,40/kg. A variação de preço da matéria-prima foi de',
      alternativas: ['R$ 2.000,00 favorável.', 'R$ 2.000,00 desfavorável.', 'R$ 4.200,00 desfavorável.', 'R$ 400,00 desfavorável.'],
      correta: 1,
      comentario: 'Variação de preço = (8,40 − 8,00) × 5.000 kg = 2.000. Como o preço real foi maior que o padrão, a variação é desfavorável.',
    },
    {
      enunciado: 'O tipo de custo padrão que representa uma meta exigente, porém alcançável, considerando as deficiências reais que a empresa não consegue sanar no curto prazo, é o custo padrão',
      alternativas: ['corrente.', 'ideal.', 'estimado.', 'histórico.'],
      correta: 0,
      comentario: 'O padrão ideal supõe perfeição; o estimado é uma média do passado; o corrente é a meta realista e desafiadora, a mais usada.',
    },
    {
      enunciado: 'O padrão de mão de obra direta é de 2 horas por unidade a R$ 15,00/hora. Foram produzidas 500 unidades, usando 1.080 horas pagas a R$ 16,00/hora. A variação de eficiência (quantidade) da mão de obra foi de',
      alternativas: ['R$ 1.280,00 desfavorável.', 'R$ 1.000,00 favorável.', 'R$ 1.200,00 desfavorável.', 'R$ 80,00 desfavorável.'],
      correta: 2,
      comentario: 'Horas padrão = 500 × 2 = 1.000. Eficiência = (1.080 − 1.000) × 15 = 1.200, desfavorável porque foram usadas mais horas que o padrão.',
    },
  ],
  'ge-cvl': [
    {
      enunciado: 'Uma empresa tem custos e despesas fixos de R$ 120.000,00 por mês. Seu produto é vendido por R$ 50,00, com custos e despesas variáveis de R$ 30,00 por unidade. O ponto de equilíbrio contábil é de',
      alternativas: ['4.000 unidades.', '2.400 unidades.', '6.000 unidades.', '3.000 unidades.'],
      correta: 2,
      comentario: 'Margem de contribuição unitária = 50 − 30 = 20. PEC = 120.000 ÷ 20 = 6.000 unidades.',
    },
    {
      enunciado: 'Uma empresa vende 10.000 unidades por mês e seu ponto de equilíbrio contábil é de 6.000 unidades. A margem de segurança operacional é de',
      alternativas: ['60%.', '40%.', '66,7%.', '4.000%.'],
      correta: 1,
      comentario: 'Margem de segurança = (vendas − PE) ÷ vendas = (10.000 − 6.000) ÷ 10.000 = 40%. As vendas podem cair 40% antes de a empresa ter prejuízo.',
    },
  ],
  'ge-decisoes': [
    {
      enunciado: 'Uma fábrica produz uma peça com custo variável de R$ 30,00 por unidade. Seus custos fixos de R$ 50.000,00 continuarão existindo mesmo se ela passar a comprar a peça. Um fornecedor oferece a peça por R$ 35,00. Considerando apenas aspectos financeiros, a empresa deve',
      alternativas: ['comprar, pois o custo total unitário de fabricação supera R$ 35,00.', 'comprar, pois elimina os custos fixos.', 'ser indiferente entre as alternativas.', 'continuar fabricando, pois o custo relevante (R$ 30,00) é menor que o preço de compra.'],
      correta: 3,
      comentario: 'Custos fixos que não mudam entre as alternativas são irrelevantes. Compara-se o custo diferencial: fabricar custa 30 a mais por unidade; comprar custa 35. Fabricar é melhor.',
    },
    {
      enunciado: 'Na decisão de substituir uma máquina antiga, o valor pago por ela há dois anos é um',
      alternativas: ['custo perdido (afundado), irrelevante para a decisão.', 'custo diferencial, decisivo para a escolha.', 'custo de oportunidade.', 'custo variável.'],
      correta: 0,
      comentario: 'O que já foi gasto não muda com nenhuma alternativa futura: é custo perdido e não deve influenciar a decisão. O valor de venda atual da máquina, sim, é relevante.',
    },
    {
      enunciado: 'Uma empresa com capacidade ociosa recebe pedido especial de 1.000 unidades a R$ 25,00, sem afetar suas vendas normais. O custo variável é de R$ 20,00 por unidade e o custo total médio, de R$ 28,00. Os custos fixos não mudarão. A empresa deve',
      alternativas: ['recusar, pois o preço é menor que o custo total médio.', 'recusar, pois gerará prejuízo de R$ 3.000,00.', 'aceitar, pois o pedido gera margem de contribuição de R$ 5.000,00.', 'aceitar somente se o preço superar R$ 28,00.'],
      correta: 2,
      comentario: 'Com capacidade ociosa e fixos inalterados, o pedido só adiciona receita e custo variável: (25 − 20) × 1.000 = 5.000 de margem de contribuição, que aumenta o lucro.',
    },
  ],
  'ge-indices': [
    {
      enunciado: 'Uma empresa apresenta ativo circulante de R$ 200.000,00, dos quais R$ 80.000,00 são estoques, e passivo circulante de R$ 100.000,00. O índice de liquidez seca é de',
      alternativas: ['2,00.', '0,80.', '1,20.', '1,80.'],
      correta: 2,
      comentario: 'Liquidez seca = (AC − estoques) ÷ PC = 120.000 ÷ 100.000 = 1,20. A liquidez corrente seria 2,00.',
    },
    {
      enunciado: 'Uma empresa obteve lucro líquido de R$ 90.000,00, com patrimônio líquido de R$ 600.000,00. O retorno sobre o patrimônio líquido (ROE) é de',
      alternativas: ['15%.', '9%.', '6,7%.', '20%.'],
      correta: 0,
      comentario: 'ROE = lucro líquido ÷ PL = 90.000 ÷ 600.000 = 15%.',
    },
    {
      enunciado: 'Uma empresa tem passivo circulante de R$ 300.000,00, passivo não circulante de R$ 200.000,00 e patrimônio líquido de R$ 500.000,00. O índice de participação de capitais de terceiros sobre os recursos próprios (CT/PL) é de',
      alternativas: ['1,00.', '0,50.', '2,00.', '0,60.'],
      correta: 0,
      comentario: 'Capitais de terceiros = 300.000 + 200.000 = 500.000. CT/PL = 500.000 ÷ 500.000 = 1,00: para cada real próprio, há um real de terceiros.',
    },
  ],
  'ge-analise': [
    {
      enunciado: 'As vendas de uma empresa foram de R$ 400.000,00 em X1 e de R$ 500.000,00 em X2. Pela análise horizontal, com X1 como base, as vendas cresceram',
      alternativas: ['20%.', '25%.', '80%.', '125%.'],
      correta: 1,
      comentario: 'Índice X2 = 500.000 ÷ 400.000 × 100 = 125, ou seja, crescimento de 25% sobre o ano-base.',
    },
    {
      enunciado: 'Uma empresa teve receita líquida de R$ 400.000,00 e despesas administrativas de R$ 60.000,00. Na análise vertical da DRE, as despesas administrativas representam',
      alternativas: ['15% da receita líquida.', '6,67% da receita líquida.', '25% da receita líquida.', '40% da receita líquida.'],
      correta: 0,
      comentario: 'Na análise vertical da DRE, a base é a receita líquida: 60.000 ÷ 400.000 = 15%.',
    },
    {
      enunciado: 'Na análise vertical do Balanço Patrimonial, cada conta do ativo é comparada com',
      alternativas: ['o patrimônio líquido.', 'o mesmo item do ano anterior.', 'a receita líquida.', 'o total do ativo.'],
      correta: 3,
      comentario: 'A análise vertical mede o peso de cada item no total do mesmo período: ativo total para contas do ativo, e passivo mais PL para as do lado direito.',
    },
    {
      enunciado: 'Na análise horizontal com ano-base igual a 100, um item que apresenta índice 150 no terceiro ano indica que',
      alternativas: ['o item representa 150% do ativo total.', 'o item caiu 50% em relação ao ano-base.', 'o item cresceu 50% em relação ao ano-base.', 'o item cresceu 150% em relação ao ano anterior.'],
      correta: 2,
      comentario: 'Índice 150 sobre base 100 significa aumento de 50% em relação ao ano-base, e não ao ano imediatamente anterior.',
    },
  ],
  'ge-ciclos': [
    {
      enunciado: 'Uma empresa tem prazo médio de renovação dos estoques de 30 dias, prazo médio de recebimento de vendas de 45 dias e prazo médio de pagamento de compras de 25 dias. O ciclo financeiro é de',
      alternativas: ['100 dias.', '75 dias.', '50 dias.', '20 dias.'],
      correta: 2,
      comentario: 'Ciclo operacional = 30 + 45 = 75 dias. Ciclo financeiro = 75 − 25 = 50 dias.',
    },
    {
      enunciado: 'Uma empresa tem estoque médio de R$ 60.000,00 e CMV anual de R$ 360.000,00. Considerando o ano comercial de 360 dias, o prazo médio de renovação dos estoques é de',
      alternativas: ['60 dias.', '6 dias.', '30 dias.', '90 dias.'],
      correta: 0,
      comentario: 'PMRE = estoque médio ÷ CMV × 360 = 60.000 ÷ 360.000 × 360 = 60 dias. O estoque gira 6 vezes por ano.',
    },
    {
      enunciado: 'O saldo médio de clientes de uma empresa é de R$ 90.000,00 e suas vendas a prazo anuais somam R$ 540.000,00. Considerando 360 dias, o prazo médio de recebimento de vendas é de',
      alternativas: ['90 dias.', '30 dias.', '45 dias.', '60 dias.'],
      correta: 3,
      comentario: 'PMRV = clientes ÷ vendas a prazo × 360 = 90.000 ÷ 540.000 × 360 = 60 dias.',
    },
    {
      enunciado: 'Mantidos os demais prazos, se uma empresa conseguir aumentar o prazo médio de pagamento aos fornecedores, o seu ciclo financeiro',
      alternativas: ['aumentará.', 'diminuirá, reduzindo a necessidade de capital de giro.', 'não se altera, pois só depende de estoques e clientes.', 'se iguala ao ciclo operacional.'],
      correta: 1,
      comentario: 'Ciclo financeiro = ciclo operacional − PMPC. Mais prazo com fornecedores significa menos dias financiando a operação com recursos próprios.',
    },
  ],
}
