// Questões extras (completam 5 por lição) — Contabilidade Geral 1
export default {
  'cg-patrimonio': [
    {
      enunciado: 'Ao final de um exercício, uma sociedade apresentava bens de R$ 30.000,00, direitos de R$ 20.000,00 e obrigações com terceiros de R$ 65.000,00. A situação patrimonial dessa sociedade é de',
      alternativas: ['situação líquida positiva de R$ 15.000,00.', 'situação líquida nula.', 'passivo a descoberto de R$ 15.000,00.', 'passivo a descoberto de R$ 65.000,00.'],
      correta: 2,
      comentario: 'Ativo = bens + direitos = 50.000. PL = Ativo − Passivo = 50.000 − 65.000 = −15.000. PL negativo é o passivo a descoberto: as obrigações superam o ativo em R$ 15.000,00.',
    },
    {
      enunciado: 'Uma empresa adquiriu um veículo por R$ 50.000,00, pagando 20% de entrada em dinheiro e financiando o restante. Considerando apenas essa operação, é correto afirmar que',
      alternativas: ['o ativo aumentou R$ 50.000,00, o passivo aumentou R$ 40.000,00 e o PL aumentou R$ 10.000,00.', 'o ativo aumentou R$ 40.000,00, o passivo aumentou R$ 40.000,00 e o PL não se alterou.', 'o ativo e o passivo aumentaram R$ 50.000,00 cada.', 'o ativo não se alterou e o passivo aumentou R$ 40.000,00.'],
      correta: 1,
      comentario: 'Entra o veículo (+50.000) e sai caixa (−10.000): ativo líquido +40.000. O financiamento aumenta o passivo em 40.000. É um fato permutativo/misto sem efeito no resultado, logo o PL não muda.',
    },
    {
      enunciado: 'O Ativo total da Cia. Prisma é de R$ 300.000,00 e o seu Patrimônio Líquido é de R$ 180.000,00. O montante de recursos de terceiros que financia o ativo da companhia é de',
      alternativas: ['R$ 480.000,00.', 'R$ 180.000,00.', 'R$ 300.000,00.', 'R$ 120.000,00.'],
      correta: 3,
      comentario: 'Pela equação fundamental, Ativo = Passivo + PL. As origens de terceiros são o passivo: 300.000 − 180.000 = 120.000. O PL representa as origens próprias (dos sócios).',
    },
  ],
  'cg-contas': [
    {
      enunciado: 'Assinale a opção que apresenta apenas contas de natureza devedora.',
      alternativas: ['Capital a integralizar, ações em tesouraria e despesas pagas antecipadamente.', 'Depreciação acumulada, fornecedores e clientes.', 'Perdas estimadas com créditos de liquidação duvidosa, reserva legal e estoques.', 'Adiantamento de clientes, caixa e salários a pagar.'],
      correta: 0,
      comentario: 'Capital a integralizar e ações em tesouraria são retificadoras do PL (devedoras); despesas antecipadas são ativo (devedora). Nas demais opções há contas credoras, como depreciação acumulada, fornecedores, PECLD, reserva legal, adiantamento de clientes e salários a pagar.',
    },
    {
      enunciado: 'Uma empresa recebeu R$ 5.000,00 em dinheiro de um cliente como adiantamento por mercadorias que serão entregues no mês seguinte. O lançamento contábil correto no recebimento é',
      alternativas: ['D – Adiantamento a fornecedores; C – Caixa.', 'D – Caixa; C – Adiantamento de clientes.', 'D – Caixa; C – Receita de vendas.', 'D – Clientes; C – Caixa.'],
      correta: 1,
      comentario: 'A mercadoria ainda não foi entregue, então não há receita. A empresa assume a obrigação de entregar o bem: passivo "Adiantamento de clientes" (credora), em contrapartida à entrada de caixa.',
    },
    {
      enunciado: 'Em relação às contas de resultado, ao final do exercício social, é correto afirmar que',
      alternativas: ['permanecem com saldo no Balanço Patrimonial como contas do ativo e do passivo.', 'são transferidas diretamente para a conta de capital social.', 'são encerradas, e o saldo líquido é transferido, via apuração do resultado, para o Patrimônio Líquido.', 'só são encerradas quando a empresa apura prejuízo.'],
      correta: 2,
      comentario: 'Receitas e despesas são contas temporárias: zeram no fim do exercício contra a conta de apuração do resultado, cujo saldo (lucro ou prejuízo) vai para o PL. Contas patrimoniais é que seguem para o balanço seguinte.',
    },
  ],
  'cg-escrituracao': [
    {
      enunciado: 'Uma empresa pagou uma duplicata de R$ 5.000,00 a um fornecedor, obtendo desconto de R$ 200,00 pelo pagamento antecipado. O registro dessa operação é um lançamento de',
      alternativas: ['1ª fórmula: um débito e um crédito.', '2ª fórmula: um débito e dois créditos.', '3ª fórmula: dois débitos e um crédito.', '4ª fórmula: dois débitos e dois créditos.'],
      correta: 1,
      comentario: 'D – Fornecedores 5.000; C – Caixa 4.800; C – Descontos obtidos 200. Uma conta debitada e duas creditadas caracterizam a 2ª fórmula.',
    },
    {
      enunciado: 'Um cliente quitou com atraso uma duplicata de R$ 6.000,00, pagando também R$ 150,00 de juros de mora, em dinheiro. O lançamento correto na empresa credora é',
      alternativas: ['D – Caixa 6.150,00; C – Clientes 6.150,00.', 'D – Clientes 6.000,00; D – Juros passivos 150,00; C – Caixa 6.150,00.', 'D – Caixa 6.000,00; C – Clientes 6.000,00, sem registro dos juros.', 'D – Caixa 6.150,00; C – Clientes 6.000,00; C – Receitas de juros 150,00.'],
      correta: 3,
      comentario: 'A duplicata baixa pelo valor original (6.000). Os juros recebidos são receita financeira (150). Entra no caixa o total de 6.150.',
    },
    {
      enunciado: 'O balancete de verificação de uma empresa apresentou total de débitos igual ao total de créditos. Diante disso, é correto afirmar que',
      alternativas: ['ainda podem existir erros, como a omissão de um lançamento inteiro ou o registro em conta trocada.', 'a escrituração está necessariamente livre de erros.', 'não houve nenhum lançamento em duplicidade no período.', 'todas as contas foram classificadas corretamente no balanço.'],
      correta: 0,
      comentario: 'A igualdade só prova que cada lançamento teve débito e crédito iguais. Omissões completas, duplicidades e contas trocadas (débito na conta errada, por exemplo) mantêm o balancete fechado.',
    },
  ],
  'cg-competencia': [
    {
      enunciado: 'Os salários de dezembro de X1, no valor de R$ 40.000,00, foram pagos em 5 de janeiro de X2. Pelo regime de competência, em 31/12/X1 a empresa deve registrar',
      alternativas: ['nada, pois o pagamento ocorrerá em X2.', 'D – Salários a pagar; C – Caixa.', 'D – Despesa com salários; C – Salários a pagar.', 'D – Despesa com salários; C – Caixa.'],
      correta: 2,
      comentario: 'A despesa pertence a dezembro, mês em que o trabalho foi prestado. Como o pagamento ainda não ocorreu, a contrapartida é um passivo (salários a pagar). Em janeiro, apenas se baixa o passivo contra o caixa.',
    },
    {
      enunciado: 'Em 01/11/X1, uma empresa recebeu R$ 6.000,00 por serviços de manutenção a serem prestados igualmente de novembro de X1 a abril de X2. Em 31/12/X1, ela deve apresentar',
      alternativas: ['receita de R$ 6.000,00 e nenhum passivo.', 'receita de R$ 2.000,00 e passivo de R$ 4.000,00.', 'receita zero e passivo de R$ 6.000,00.', 'receita de R$ 4.000,00 e passivo de R$ 2.000,00.'],
      correta: 1,
      comentario: 'São 6 meses de serviço, R$ 1.000,00 por mês. Em X1 foram prestados 2 meses (novembro e dezembro): receita de 2.000. Os 4 meses restantes são obrigação de prestar o serviço: passivo (receita diferida) de 4.000.',
    },
  ],
  'cg-balanco': [
    {
      enunciado: 'Uma construtora naval tem ciclo operacional de 30 meses. Os navios em construção, que serão entregues aos clientes em 20 meses, devem ser classificados no',
      alternativas: ['ativo circulante, pois serão realizados dentro do ciclo operacional.', 'ativo não circulante – imobilizado.', 'ativo não circulante – realizável a longo prazo, pois superam 12 meses.', 'ativo não circulante – investimentos.'],
      correta: 0,
      comentario: 'Quando o ciclo operacional é maior que 12 meses, a régua para classificar no circulante passa a ser a duração do ciclo (Lei 6.404, art. 179, parágrafo único, e NBC TG 26). Os estoques do ciclo ficam no circulante.',
    },
    {
      enunciado: 'A Cia. Beta concedeu um empréstimo de R$ 15.000,00 a um de seus diretores, que será quitado em 4 meses. Esse direito deve ser classificado no',
      alternativas: ['ativo circulante, por vencer em menos de 12 meses.', 'patrimônio líquido, como redutor do capital.', 'passivo circulante.', 'ativo não circulante – realizável a longo prazo.'],
      correta: 3,
      comentario: 'Pela Lei 6.404 (art. 179, II), créditos com diretores, acionistas e sociedades coligadas ou controladas que não sejam negócios usuais da empresa vão para o realizável a longo prazo, qualquer que seja o prazo.',
    },
    {
      enunciado: 'Um terreno adquirido por uma indústria e mantido apenas para valorização, sem uso nas operações, deve ser classificado no ativo não circulante, no subgrupo',
      alternativas: ['imobilizado.', 'intangível.', 'investimentos.', 'realizável a longo prazo.'],
      correta: 2,
      comentario: 'Imóvel mantido para valorização ou renda é propriedade para investimento (NBC TG 28) e fica em Investimentos. Imobilizado é o que se usa na atividade (fábrica, máquinas).',
    },
  ],
  'cg-pl': [
    {
      enunciado: 'A Cia. Sul tem capital social de R$ 500.000,00 e reserva legal de R$ 95.000,00. No exercício, apurou lucro líquido de R$ 200.000,00. O valor a ser destinado à reserva legal é de',
      alternativas: ['R$ 10.000,00.', 'R$ 5.000,00.', 'zero, pois a reserva já é obrigatória apenas uma vez.', 'R$ 20.000,00.'],
      correta: 1,
      comentario: 'A regra é 5% do lucro (10.000), mas a reserva legal não pode passar de 20% do capital (100.000). Como já há 95.000, só cabem mais 5.000 (Lei 6.404, art. 193).',
    },
    {
      enunciado: 'De acordo com a Lei nº 6.404/76, constitui reserva de capital',
      alternativas: ['a reserva estatutária.', 'a reserva de incentivos fiscais.', 'o ágio na emissão de ações.', 'a reserva para contingências.'],
      correta: 2,
      comentario: 'Reservas de capital não passam pelo resultado: ágio na emissão de ações, alienação de partes beneficiárias e de bônus de subscrição (art. 182, §1º). As demais opções são reservas de lucros.',
    },
    {
      enunciado: 'A Cia. Leste, cujo estatuto é omisso quanto aos dividendos, apurou lucro líquido de R$ 300.000,00 e destinou R$ 15.000,00 à reserva legal. Não houve outras reservas nem reversões. O dividendo mínimo obrigatório é de',
      alternativas: ['R$ 150.000,00.', 'R$ 75.000,00.', 'R$ 71.250,00.', 'R$ 142.500,00.'],
      correta: 3,
      comentario: 'Estatuto omisso: metade do lucro líquido ajustado (Lei 6.404, art. 202, I). Lucro ajustado = 300.000 − 15.000 de reserva legal = 285.000. Metade: 142.500.',
    },
  ],
  'cg-dre': [
    {
      enunciado: 'Uma empresa comercial apresentou: receita bruta de vendas de R$ 800.000,00; devoluções de vendas de R$ 20.000,00; ICMS sobre vendas de R$ 120.000,00; e descontos financeiros concedidos de R$ 5.000,00. A receita líquida de vendas foi de',
      alternativas: ['R$ 655.000,00.', 'R$ 660.000,00.', 'R$ 680.000,00.', 'R$ 640.000,00.'],
      correta: 1,
      comentario: 'Receita líquida = 800.000 − 20.000 − 120.000 = 660.000. O desconto financeiro concedido (por pagamento antecipado) é despesa financeira, não dedução da receita. Só o desconto incondicional reduz a receita.',
    },
    {
      enunciado: 'A Cia. Vega apurou receita líquida de R$ 660.000,00, CMV de R$ 380.000,00, despesas administrativas de R$ 70.000,00, despesas com vendas de R$ 40.000,00, receitas financeiras de R$ 10.000,00 e despesas financeiras de R$ 25.000,00. O resultado antes dos tributos sobre o lucro foi de',
      alternativas: ['R$ 155.000,00.', 'R$ 170.000,00.', 'R$ 145.000,00.', 'R$ 280.000,00.'],
      correta: 0,
      comentario: 'Lucro bruto = 660.000 − 380.000 = 280.000. Menos despesas operacionais (110.000) = 170.000. Resultado financeiro líquido: +10.000 − 25.000 = −15.000. Resultado antes dos tributos: 155.000.',
    },
    {
      enunciado: 'De acordo com a NBC TG 26, um item que compõe os outros resultados abrangentes, e não a demonstração do resultado do período, é',
      alternativas: ['a perda por redução ao valor recuperável de estoques.', 'a receita de equivalência patrimonial.', 'o ajuste acumulado de conversão de operação no exterior.', 'a despesa com depreciação de máquinas.'],
      correta: 2,
      comentario: 'Variações cambiais de conversão de investida no exterior vão para outros resultados abrangentes (ajustes de avaliação patrimonial no PL). As demais opções afetam o resultado do período.',
    },
  ],
  'cg-dmpl': [
    {
      enunciado: 'Assinale a opção que apresenta uma movimentação que NÃO altera o total do Patrimônio Líquido.',
      alternativas: ['Lucro líquido do exercício.', 'Declaração de dividendos a pagar.', 'Aquisição de ações da própria companhia.', 'Aumento de capital com incorporação de reservas.'],
      correta: 3,
      comentario: 'Capitalizar reservas apenas transfere valor de uma conta do PL para outra. Lucro aumenta o PL; dividendos declarados saem para o passivo; ações em tesouraria reduzem o PL.',
    },
    {
      enunciado: 'Sobre a Demonstração de Lucros ou Prejuízos Acumulados (DLPA), prevista na Lei nº 6.404/76, é correto afirmar que',
      alternativas: ['substitui a Demonstração do Resultado do Exercício.', 'pode ser incluída na Demonstração das Mutações do Patrimônio Líquido, se a companhia elaborar e publicar esta.', 'é obrigatória apenas para empresas que apuram prejuízo.', 'evidencia a movimentação de todas as contas do Patrimônio Líquido.'],
      correta: 1,
      comentario: 'A lei admite que a DLPA seja incluída na DMPL (art. 186, §2º). Quem mostra todas as contas do PL é a DMPL; a DLPA mostra só lucros ou prejuízos acumulados.',
    },
    {
      enunciado: 'O PL inicial da Cia. Theta era de R$ 500.000,00. No ano, houve: lucro líquido de R$ 120.000,00; constituição de reserva legal de R$ 6.000,00; dividendos declarados de R$ 40.000,00; e aumento de capital em dinheiro de R$ 60.000,00. O PL final foi de',
      alternativas: ['R$ 646.000,00.', 'R$ 680.000,00.', 'R$ 640.000,00.', 'R$ 634.000,00.'],
      correta: 2,
      comentario: '500.000 + 120.000 − 40.000 + 60.000 = 640.000. A reserva legal só move valor dentro do PL e não altera o total.',
    },
  ],
  'cg-dfc': [
    {
      enunciado: 'Uma empresa apurou lucro líquido de R$ 100.000,00. No período, houve depreciação de R$ 20.000,00, ganho na venda de imobilizado de R$ 5.000,00, aumento de clientes de R$ 15.000,00 e aumento de fornecedores de R$ 8.000,00. Pelo método indireto, o caixa líquido das atividades operacionais foi de',
      alternativas: ['R$ 118.000,00.', 'R$ 108.000,00.', 'R$ 98.000,00.', 'R$ 113.000,00.'],
      correta: 1,
      comentario: '100.000 + 20.000 (depreciação não é saída de caixa) − 5.000 (ganho de venda de imobilizado vai para investimento) − 15.000 (aumento de clientes) + 8.000 (aumento de fornecedores) = 108.000.',
    },
    {
      enunciado: 'Na Demonstração dos Fluxos de Caixa, o pagamento à vista na aquisição de uma máquina para a produção deve ser classificado como fluxo das atividades',
      alternativas: ['operacionais.', 'de financiamento.', 'operacionais ou de financiamento, à escolha da entidade.', 'de investimento.'],
      correta: 3,
      comentario: 'Compra e venda de ativos de longo prazo, como imobilizado, são atividades de investimento (NBC TG 03).',
    },
  ],
  'cg-dva': [
    {
      enunciado: 'De acordo com a Lei nº 6.404/76, a Demonstração do Valor Adicionado é obrigatória para',
      alternativas: ['as companhias abertas.', 'todas as sociedades anônimas, abertas ou fechadas.', 'todas as sociedades empresárias.', 'as microempresas optantes pelo Simples Nacional.'],
      correta: 0,
      comentario: 'A DVA é exigida das companhias abertas (art. 176, V). Para as demais é facultativa, embora recomendada.',
    },
    {
      enunciado: 'Uma empresa apresentou: receitas de R$ 1.000.000,00; insumos adquiridos de terceiros de R$ 600.000,00; depreciação de R$ 50.000,00; receitas financeiras de R$ 30.000,00; e resultado de equivalência patrimonial de R$ 20.000,00. O valor adicionado total a distribuir foi de',
      alternativas: ['R$ 350.000,00.', 'R$ 400.000,00.', 'R$ 450.000,00.', 'R$ 380.000,00.'],
      correta: 1,
      comentario: 'Valor adicionado bruto: 1.000.000 − 600.000 = 400.000. Menos depreciação: 350.000 (líquido produzido). Mais valor recebido em transferência (30.000 + 20.000): 400.000 a distribuir.',
    },
    {
      enunciado: 'Na Demonstração do Valor Adicionado, os juros sobre o capital próprio pagos aos acionistas são apresentados na distribuição como',
      alternativas: ['pessoal.', 'impostos, taxas e contribuições.', 'remuneração de capitais próprios.', 'remuneração de capitais de terceiros.'],
      correta: 2,
      comentario: 'Juros sobre capital próprio remuneram os sócios, assim como dividendos e lucros retidos: entram em remuneração de capitais próprios (NBC TG 09).',
    },
  ],
  'cg-notas': [
    {
      enunciado: 'De acordo com a NBC TG 26, as notas explicativas NÃO se prestam a',
      alternativas: ['apresentar a base de elaboração das demonstrações contábeis.', 'divulgar as políticas contábeis significativas adotadas.', 'fornecer informação adicional que não é apresentada nas demonstrações.', 'retificar uma política contábil inadequada aplicada nas demonstrações.'],
      correta: 3,
      comentario: 'Política contábil inadequada não é corrigida por divulgação nem por nota explicativa: os números é que devem ser corrigidos. As demais opções são funções típicas das notas.',
    },
    {
      enunciado: 'Uma empresa responde a uma ação trabalhista de R$ 300.000,00, cuja probabilidade de perda foi avaliada como possível pelos advogados. Segundo a NBC TG 25, a empresa deve',
      alternativas: ['divulgar o passivo contingente em nota explicativa, sem reconhecer provisão.', 'reconhecer provisão de R$ 300.000,00 no passivo.', 'reconhecer provisão de 50% do valor da causa.', 'não divulgar nada, por se tratar de evento incerto.'],
      correta: 0,
      comentario: 'Perda provável → provisão. Perda possível → só divulgação em nota (passivo contingente). Perda remota → nada.',
    },
    {
      enunciado: 'Após a data do balanço, mas antes da autorização para emissão das demonstrações, um incêndio destruiu um galpão relevante da empresa. Segundo a NBC TG 24, o evento deve ser',
      alternativas: ['ajustado nas demonstrações, reduzindo o imobilizado na data do balanço.', 'ignorado, por ter ocorrido após a data do balanço.', 'divulgado em nota explicativa, sem ajuste nos valores na data do balanço.', 'registrado como erro de exercício anterior.'],
      correta: 2,
      comentario: 'O incêndio não existia na data do balanço: é evento subsequente que não origina ajuste. Se for relevante, divulga-se natureza e estimativa do efeito em nota.',
    },
    {
      enunciado: 'A Cia. Filha vendeu mercadorias à sua controladora em condições diferentes das praticadas com terceiros. Segundo a NBC TG 05, essas transações',
      alternativas: ['só precisam ser divulgadas se houver lucro na operação.', 'devem ser divulgadas como transações com partes relacionadas, incluindo a natureza do relacionamento e os saldos.', 'não precisam de divulgação, pois são eliminadas na consolidação.', 'devem ser excluídas das demonstrações individuais.'],
      correta: 1,
      comentario: 'Transações com partes relacionadas (controladora, controladas, pessoal-chave) exigem divulgação da natureza do relacionamento, das transações e dos saldos, mesmo sem preço ou sem lucro.',
    },
  ],
}
