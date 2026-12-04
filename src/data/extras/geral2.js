// Questões extras — Contabilidade Geral 2 (ativos, passivos e transações)
export default {
  'cg-estoques': [
    {
      enunciado: 'Uma comercial adquiriu mercadorias para revenda por R$ 50.000,00, com ICMS recuperável de R$ 9.000,00 incluído no preço. Pagou também frete de R$ 2.000,00 e seguro do transporte de R$ 500,00, ambos sem direito a crédito. O custo de aquisição do estoque é de',
      alternativas: ['R$ 41.000,00.', 'R$ 43.500,00.', 'R$ 52.500,00.', 'R$ 50.000,00.'],
      correta: 1,
      comentario: 'Custo = 50.000 − 9.000 (ICMS recuperável vai para o ativo "ICMS a recuperar") + 2.000 + 500 = 43.500. Frete e seguro até o estabelecimento integram o custo (NBC TG 16).',
    },
    {
      enunciado: 'Uma empresa prestadora de serviços, que não tem direito a crédito de ICMS, comprou materiais por R$ 10.000,00, com ICMS destacado de R$ 1.200,00 já incluso no preço. O custo dos materiais é de',
      alternativas: ['R$ 10.000,00.', 'R$ 8.800,00.', 'R$ 11.200,00.', 'R$ 9.400,00.'],
      correta: 0,
      comentario: 'Sem direito a crédito, o imposto não é recuperável e faz parte do custo. O material entra pelo valor total pago: R$ 10.000,00.',
    },
    {
      enunciado: 'Um item do estoque tem custo de R$ 80.000,00. O preço de venda estimado é de R$ 85.000,00 e as despesas necessárias para vendê-lo são estimadas em R$ 9.000,00. Segundo a NBC TG 16, o estoque deve ser apresentado por',
      alternativas: ['R$ 80.000,00.', 'R$ 85.000,00.', 'R$ 76.000,00.', 'R$ 71.000,00.'],
      correta: 2,
      comentario: 'Estoques são mensurados pelo menor entre custo e valor realizável líquido. VRL = 85.000 − 9.000 = 76.000, menor que o custo: reconhece-se perda de 4.000.',
    },
  ],
  'cg-inventario': [
    {
      enunciado: 'Uma empresa tinha 100 unidades em estoque a R$ 10,00 cada. Comprou mais 100 unidades a R$ 14,00 cada e, em seguida, vendeu 150 unidades. Pelo método PEPS, o custo das mercadorias vendidas foi de',
      alternativas: ['R$ 2.100,00.', 'R$ 1.800,00.', 'R$ 1.950,00.', 'R$ 1.700,00.'],
      correta: 3,
      comentario: 'PEPS: saem primeiro as mais antigas. 100 × 10 = 1.000 + 50 × 14 = 700 → CMV 1.700. (Pela média ponderada seriam 150 × 12 = 1.800.)',
    },
    {
      enunciado: 'Em um período de aumento contínuo dos preços de compra, comparado ao custo médio ponderado, o método PEPS produz',
      alternativas: ['CMV menor, lucro bruto maior e estoque final maior.', 'CMV maior, lucro bruto menor e estoque final menor.', 'CMV e estoque final iguais aos do custo médio.', 'CMV maior e estoque final maior.'],
      correta: 0,
      comentario: 'No PEPS, o CMV carrega os custos antigos (mais baratos) e o estoque final fica com os mais recentes (mais caros). Por isso o CMV é menor e o lucro e o estoque final são maiores.',
    },
  ],
  'cg-imobilizado': [
    {
      enunciado: 'Segundo a NBC TG 27, em relação aos gastos posteriores com o imobilizado, é correto afirmar que',
      alternativas: ['todo gasto com manutenção deve ser incorporado ao custo do ativo.', 'a substituição de um componente nunca pode ser capitalizada.', 'os gastos com reparos rotineiros aumentam a vida útil e, por isso, são ativados.', 'a manutenção do dia a dia é despesa, e a substituição de componente significativo que atende aos critérios de reconhecimento é ativada, com baixa da parte substituída.'],
      correta: 3,
      comentario: 'Reparos e manutenção diária vão para o resultado. Peças relevantes substituídas em intervalos (motor, revestimento de forno) podem ser reconhecidas no ativo, baixando o valor contábil da peça trocada.',
    },
    {
      enunciado: 'Uma empresa mantém um imóvel alugado a terceiros e adota o método do valor justo previsto na NBC TG 28. A valorização do imóvel no período deve ser reconhecida',
      alternativas: ['diretamente no patrimônio líquido, como ajuste de avaliação patrimonial.', 'no resultado do período.', 'apenas em nota explicativa.', 'como reserva de reavaliação.'],
      correta: 1,
      comentario: 'Pelo método do valor justo, a propriedade para investimento não é depreciada e as variações de valor justo vão para o resultado do período em que ocorrem.',
    },
    {
      enunciado: 'Uma mineradora instalou equipamentos em área arrendada e terá a obrigação de desmontá-los e recuperar o local ao fim do uso. Segundo a NBC TG 27, a estimativa inicial desses custos deve',
      alternativas: ['ser reconhecida como despesa apenas quando ocorrer a desmontagem.', 'ser apenas divulgada em nota explicativa.', 'integrar o custo do imobilizado, em contrapartida a uma provisão.', 'ser lançada como redução do patrimônio líquido.'],
      correta: 2,
      comentario: 'A estimativa de desmontagem, remoção e restauração faz parte do custo do imobilizado quando existe a obrigação. A contrapartida é uma provisão (NBC TG 25), e o custo é depreciado junto com o ativo.',
    },
  ],
  'cg-depreciacao': [
    {
      enunciado: 'Em 01/04/X1, uma empresa adquiriu uma máquina por R$ 90.000,00, disponível para uso na mesma data. A vida útil estimada é de 8 anos e o valor residual, de R$ 10.000,00. Pelo método linear, a despesa de depreciação em X1 foi de',
      alternativas: ['R$ 10.000,00.', 'R$ 7.500,00.', 'R$ 11.250,00.', 'R$ 8.437,50.'],
      correta: 1,
      comentario: 'Depreciação anual = (90.000 − 10.000) ÷ 8 = 10.000. Em X1 foram 9 meses (abril a dezembro): 10.000 × 9/12 = 7.500.',
    },
    {
      enunciado: 'Um equipamento custou R$ 200.000,00, sem valor residual e com vida útil de 10 anos. Após 4 anos de uso, a empresa revisou as estimativas: restam 5 anos de vida útil e o valor residual passou a ser R$ 20.000,00. A nova depreciação anual é de',
      alternativas: ['R$ 20.000,00.', 'R$ 24.000,00.', 'R$ 16.000,00.', 'R$ 12.000,00.'],
      correta: 0,
      comentario: 'Valor contábil após 4 anos: 200.000 − 80.000 = 120.000. Revisão de estimativa é prospectiva: (120.000 − 20.000) ÷ 5 = 20.000 por ano.',
    },
    {
      enunciado: 'Uma empresa vendeu à vista, por R$ 50.000,00, uma máquina com custo de R$ 100.000,00 e depreciação acumulada de R$ 60.000,00. O resultado dessa venda foi',
      alternativas: ['perda de R$ 50.000,00.', 'ganho de R$ 50.000,00.', 'ganho de R$ 10.000,00.', 'perda de R$ 10.000,00.'],
      correta: 2,
      comentario: 'Valor contábil = 100.000 − 60.000 = 40.000. Venda por 50.000 gera ganho de 10.000, apresentado como outras receitas operacionais.',
    },
  ],
  'cg-impairment': [
    {
      enunciado: 'Um ativo tem valor contábil de R$ 500.000,00, valor justo líquido de despesas de venda de R$ 420.000,00 e valor em uso de R$ 450.000,00. A perda por redução ao valor recuperável a ser reconhecida é de',
      alternativas: ['R$ 80.000,00.', 'R$ 30.000,00.', 'zero.', 'R$ 50.000,00.'],
      correta: 3,
      comentario: 'Valor recuperável é o maior entre valor justo líquido (420.000) e valor em uso (450.000): 450.000. Perda = 500.000 − 450.000 = 50.000.',
    },
    {
      enunciado: 'Segundo a NBC TG 01, a perda por redução ao valor recuperável reconhecida no ágio por expectativa de rentabilidade futura (goodwill)',
      alternativas: ['pode ser revertida integralmente em exercícios seguintes.', 'não pode ser revertida.', 'pode ser revertida até o limite de 50% da perda.', 'é revertida automaticamente após cinco anos.'],
      correta: 1,
      comentario: 'A perda reconhecida para o goodwill não é revertida em períodos posteriores. Para os demais ativos, a reversão é possível dentro de limites.',
    },
    {
      enunciado: 'Uma perda por redução ao valor recuperável de um equipamento foi reconhecida em X1. Em X3, o valor recuperável aumentou. Segundo a NBC TG 01, a reversão',
      alternativas: ['está limitada ao valor contábil que o ativo teria, líquido de depreciação, se nenhuma perda tivesse sido reconhecida.', 'pode levar o ativo ao novo valor recuperável, sem limite.', 'é proibida para qualquer ativo imobilizado.', 'deve ser lançada diretamente no capital social.'],
      correta: 0,
      comentario: 'A reversão não pode elevar o ativo acima do valor contábil que existiria, já depreciado, sem a perda. Para ativos ao custo, a reversão vai para o resultado.',
    },
  ],
  'cg-intangivel': [
    {
      enunciado: 'Segundo a NBC TG 04, uma marca gerada internamente pela própria empresa deve ser',
      alternativas: ['reconhecida como intangível pelo valor de mercado estimado.', 'reconhecida pelo custo das campanhas publicitárias.', 'não reconhecida como ativo; os gastos são despesa.', 'reconhecida no imobilizado.'],
      correta: 2,
      comentario: 'Marcas, títulos de publicações, listas de clientes e itens semelhantes gerados internamente não são reconhecidos como intangível: não dá para separar esses gastos do custo de desenvolver o negócio como um todo.',
    },
    {
      enunciado: 'Em 01/07/X1, uma empresa adquiriu licença de software por R$ 60.000,00, com vida útil definida de 5 anos e sem valor residual. A amortização reconhecida em X1, pelo método linear, foi de',
      alternativas: ['R$ 12.000,00.', 'R$ 6.000,00.', 'R$ 5.000,00.', 'zero, pois intangível não é amortizado.'],
      correta: 1,
      comentario: 'Amortização anual = 60.000 ÷ 5 = 12.000. Em X1 foram 6 meses: 6.000. Intangível com vida útil definida é amortizado; o de vida indefinida passa por teste de impairment.',
    },
    {
      enunciado: 'Sobre o ágio por expectativa de rentabilidade futura (goodwill) gerado internamente, é correto afirmar, segundo a NBC TG 04, que',
      alternativas: ['é reconhecido pelo valor justo estimado da empresa.', 'é reconhecido somente pelas companhias abertas.', 'é amortizado em até 10 anos.', 'não deve ser reconhecido como ativo.'],
      correta: 3,
      comentario: 'Goodwill gerado internamente não é recurso identificável controlado nem mensurável com confiabilidade pelo custo. Só se reconhece goodwill em combinação de negócios.',
    },
  ],
  'cg-mantido-venda': [
    {
      enunciado: 'Segundo a NBC TG 31, NÃO é condição para classificar um ativo não circulante como mantido para venda:',
      alternativas: ['estar disponível para venda imediata em sua condição atual.', 'ter venda altamente provável.', 'haver expectativa de conclusão da venda em até um ano, em regra.', 'estar totalmente depreciado.'],
      correta: 3,
      comentario: 'Os requisitos envolvem disponibilidade imediata, venda altamente provável (plano da administração, busca de comprador, preço razoável) e conclusão esperada em até 12 meses. O grau de depreciação não importa.',
    },
    {
      enunciado: 'Uma empresa deixou de atender aos critérios de ativo mantido para venda e desistiu de vender um equipamento. Segundo a NBC TG 31, o ativo deve ser reclassificado e mensurado pelo',
      alternativas: ['menor entre o valor contábil antes da classificação, ajustado pela depreciação que teria sido reconhecida, e o valor recuperável na data da decisão.', 'valor justo menos despesas de venda.', 'custo original de aquisição, sem depreciação.', 'maior entre o valor contábil e o valor justo.'],
      correta: 0,
      comentario: 'É como se o ativo nunca tivesse saído do imobilizado: valor contábil ajustado pela depreciação do período, limitado ao valor recuperável.',
    },
    {
      enunciado: 'Um imóvel com valor contábil de R$ 300.000,00 foi classificado como mantido para venda. Seu valor justo é de R$ 280.000,00 e as despesas de venda são estimadas em R$ 10.000,00. A perda a reconhecer na classificação é de',
      alternativas: ['R$ 20.000,00.', 'R$ 10.000,00.', 'R$ 30.000,00.', 'zero.'],
      correta: 2,
      comentario: 'Mensura-se pelo menor entre valor contábil (300.000) e valor justo menos despesas de venda (270.000). Perda = 30.000.',
    },
  ],
  'cg-provisoes': [
    {
      enunciado: 'Em 20/12/X1, o conselho de administração aprovou o fechamento de uma fábrica, mas o plano só foi comunicado aos empregados e clientes em fevereiro de X2. Segundo a NBC TG 25, em 31/12/X1',
      alternativas: ['deve ser reconhecida provisão para reestruturação, pois a decisão foi tomada.', 'não há provisão, pois não existia obrigação não formalizada: o plano ainda não tinha gerado expectativa válida nos afetados.', 'deve ser reconhecida provisão pela metade dos custos estimados.', 'os custos devem ser reconhecidos como redução do imobilizado.'],
      correta: 1,
      comentario: 'Uma decisão interna não comunicada não cria obrigação. É preciso plano formal detalhado e expectativa válida nos afetados (início da implementação ou anúncio) até a data do balanço.',
    },
    {
      enunciado: 'Uma empresa move ação de indenização contra um fornecedor, e seus advogados avaliam o ganho como provável, mas não praticamente certo. Segundo a NBC TG 25, a empresa deve',
      alternativas: ['reconhecer um ativo e uma receita pelo valor pedido.', 'reconhecer metade do valor pedido como ativo.', 'não reconhecer nem divulgar, por prudência.', 'divulgar o ativo contingente em nota explicativa, sem reconhecê-lo.'],
      correta: 3,
      comentario: 'Ativo contingente com entrada provável é apenas divulgado. Só quando a realização é praticamente certa o ativo deixa de ser contingente e é reconhecido.',
    },
  ],
  'cg-receita': [
    {
      enunciado: 'Uma empresa vendeu por R$ 1.200,00 um pacote com um aparelho (preço de venda isolado de R$ 1.000,00) e 12 meses de suporte técnico (preço isolado de R$ 500,00). Segundo a NBC TG 47, a receita alocada ao aparelho é de',
      alternativas: ['R$ 1.000,00.', 'R$ 800,00.', 'R$ 1.200,00.', 'R$ 700,00.'],
      correta: 1,
      comentario: 'O preço é alocado pela proporção dos preços isolados: 1.200 × 1.000 ÷ 1.500 = 800 ao aparelho (reconhecido na entrega) e 400 ao suporte (reconhecido ao longo dos 12 meses).',
    },
    {
      enunciado: 'Uma indústria remeteu mercadorias em consignação a uma loja, que só pagará o que vender. Segundo a NBC TG 47, a indústria deve reconhecer a receita',
      alternativas: ['quando a loja vender as mercadorias ao cliente final, pois só então o controle é transferido.', 'na remessa das mercadorias à loja.', 'na emissão da nota fiscal de remessa.', 'somente ao final do contrato de consignação, pelo total remetido.'],
      correta: 0,
      comentario: 'Na consignação, a loja não obtém o controle na remessa: a indústria continua dona das mercadorias. A receita surge quando o controle passa ao cliente final.',
    },
    {
      enunciado: 'Em 01/10/X1, uma empresa firmou contrato de consultoria de R$ 120.000,00 a ser prestada uniformemente durante 12 meses. O cliente pagou tudo antecipadamente. A receita reconhecida em X1 é de',
      alternativas: ['R$ 120.000,00.', 'zero.', 'R$ 40.000,00.', 'R$ 30.000,00.'],
      correta: 3,
      comentario: 'Obrigação satisfeita ao longo do tempo: a receita acompanha a prestação. Em X1 foram 3 meses: 120.000 × 3/12 = 30.000. O restante (90.000) é passivo de contrato.',
    },
  ],
  'cg-arrendamento': [
    {
      enunciado: 'Uma empresa firmou contrato de arrendamento de 3 anos, com parcelas anuais de R$ 10.000,00. O valor presente das parcelas é de R$ 25.000,00. Segundo a NBC TG 06 (R3), no início do contrato o arrendatário reconhece',
      alternativas: ['despesa de aluguel de R$ 30.000,00.', 'apenas nota explicativa, pois o bem é do arrendador.', 'ativo de direito de uso e passivo de arrendamento de R$ 25.000,00.', 'imobilizado de R$ 30.000,00 e passivo de R$ 25.000,00.'],
      correta: 2,
      comentario: 'O arrendatário reconhece o direito de uso e o passivo pelo valor presente dos pagamentos (25.000). A diferença para o total nominal (5.000) será despesa financeira ao longo do prazo.',
    },
    {
      enunciado: 'Para arrendamentos de ativos de baixo valor, a NBC TG 06 (R3) permite que o arrendatário',
      alternativas: ['reconheça os pagamentos como despesa, de forma linear ao longo do prazo, sem registrar direito de uso e passivo.', 'deixe de registrar os pagamentos.', 'registre o bem como imobilizado próprio.', 'reconheça receita financeira sobre os pagamentos.'],
      correta: 0,
      comentario: 'Arrendamentos de curto prazo (até 12 meses) e de ativos de baixo valor têm isenção opcional: os pagamentos viram despesa, geralmente linear, sem ativo e passivo.',
    },
    {
      enunciado: 'Na contabilidade do arrendatário, um contrato reconhecido no balanço segundo a NBC TG 06 (R3) gera, no resultado,',
      alternativas: ['despesa de aluguel igual às parcelas pagas.', 'apenas despesa financeira.', 'receita financeira e despesa de aluguel.', 'despesa de depreciação do direito de uso e despesa financeira sobre o passivo de arrendamento.'],
      correta: 3,
      comentario: 'O direito de uso é depreciado e o passivo gera juros. Por isso, no início do contrato, a despesa total costuma ser maior que a parcela.',
    },
    {
      enunciado: 'O passivo de arrendamento de uma empresa era de R$ 100.000,00 no início do ano, com taxa de juros de 10% ao ano. No fim do ano, foi paga uma parcela de R$ 30.000,00. O saldo do passivo após o pagamento é de',
      alternativas: ['R$ 70.000,00.', 'R$ 90.000,00.', 'R$ 80.000,00.', 'R$ 100.000,00.'],
      correta: 2,
      comentario: 'Juros do ano: 100.000 × 10% = 10.000, que aumentam o passivo para 110.000. O pagamento de 30.000 reduz para 80.000.',
    },
  ],
  'cg-avp': [
    {
      enunciado: 'Uma empresa vendeu mercadorias por R$ 110.000,00 para recebimento em 12 meses. À vista, o preço seria de R$ 100.000,00. Aplicando o ajuste a valor presente, a receita de vendas reconhecida na data da venda é de',
      alternativas: ['R$ 100.000,00.', 'R$ 110.000,00.', 'R$ 10.000,00.', 'R$ 105.000,00.'],
      correta: 0,
      comentario: 'A receita de venda é o valor presente (100.000). Os 10.000 de juros embutidos são receita financeira, apropriada ao longo dos 12 meses.',
    },
    {
      enunciado: 'Uma empresa comprou mercadorias por R$ 50.000,00 para pagamento em 10 meses; o valor presente da obrigação é de R$ 46.000,00. Na data da compra, o registro correto é',
      alternativas: ['D – Estoques 50.000,00; C – Fornecedores 50.000,00.', 'D – Estoques 46.000,00; D – Despesa financeira 4.000,00; C – Fornecedores 50.000,00.', 'D – Estoques 50.000,00; C – Fornecedores 46.000,00; C – Receita financeira 4.000,00.', 'D – Estoques 46.000,00; D – Encargos financeiros a transcorrer 4.000,00; C – Fornecedores 50.000,00.'],
      correta: 3,
      comentario: 'O estoque entra pelo valor presente. A diferença vai para "encargos financeiros a transcorrer", retificadora do passivo, e vira despesa financeira ao longo do prazo, não no dia da compra.',
    },
    {
      enunciado: 'Na venda a prazo com ajuste a valor presente, a conta "juros a apropriar" (ou "ajuste a valor presente de clientes") é classificada como',
      alternativas: ['passivo circulante.', 'receita financeira do período.', 'conta redutora de clientes, no ativo.', 'reserva de lucros a realizar.'],
      correta: 2,
      comentario: 'É retificadora do ativo: clientes ficam pelo valor nominal menos os juros ainda não apropriados, resultando no valor presente. A conta é baixada contra receita financeira ao longo do tempo.',
    },
    {
      enunciado: 'De acordo com a Lei nº 6.404/76 e a NBC TG 12, o ajuste a valor presente é aplicável',
      alternativas: ['somente a vendas à vista.', 'aos ativos e passivos de longo prazo e, quando o efeito for relevante, também aos de curto prazo.', 'exclusivamente a contas do patrimônio líquido.', 'apenas a empresas financeiras.'],
      correta: 1,
      comentario: 'A lei manda ajustar a valor presente os elementos de longo prazo; os de curto prazo também, quando houver efeito relevante (NBC TG 12).',
    },
  ],
  'cg-folha': [
    {
      enunciado: 'A folha de uma empresa apresentou: salários brutos R$ 80.000,00; INSS retido dos empregados R$ 7.000,00; IRRF retido R$ 3.000,00; INSS patronal R$ 16.000,00; FGTS R$ 6.400,00. A despesa total com pessoal é de',
      alternativas: ['R$ 80.000,00.', 'R$ 109.400,00.', 'R$ 102.400,00.', 'R$ 96.400,00.'],
      correta: 2,
      comentario: 'Despesa = salário bruto + encargos da empresa: 80.000 + 16.000 + 6.400 = 102.400. As retenções (INSS e IRRF do empregado) saem do bruto e não são despesa adicional.',
    },
    {
      enunciado: 'Um empregado recebe salário mensal de R$ 3.600,00. Sem considerar encargos, o valor mensal a ser provisionado para férias, incluído o adicional de 1/3, é de',
      alternativas: ['R$ 300,00.', 'R$ 400,00.', 'R$ 1.200,00.', 'R$ 4.800,00.'],
      correta: 1,
      comentario: 'A cada mês o empregado adquire 1/12 das férias: 3.600 ÷ 12 = 300. Mais o terço constitucional: 300 ÷ 3 = 100. Total 400 por mês.',
    },
    {
      enunciado: 'Um empregado admitido em janeiro recebe salário de R$ 6.000,00. Pelo regime de competência, sem considerar encargos, o saldo da provisão de 13º salário em 30 de junho, sem adiantamentos pagos, é de',
      alternativas: ['R$ 3.000,00.', 'R$ 6.000,00.', 'R$ 500,00.', 'R$ 1.500,00.'],
      correta: 0,
      comentario: 'O 13º é apropriado à razão de 1/12 por mês: 6.000 ÷ 12 = 500 por mês. De janeiro a junho, 6 meses: 3.000.',
    },
  ],
}
