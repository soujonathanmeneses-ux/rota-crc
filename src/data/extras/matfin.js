// Questões extras — Matemática Financeira e Estatística, Investimentos e consolidação, Língua Portuguesa
export default {
  'mf-juros': [
    {
      enunciado: 'Um capital de R$ 5.000,00 foi aplicado a juros simples de 2% ao mês, durante 6 meses. O montante ao final do período é de',
      alternativas: ['R$ 5.600,00.', 'R$ 5.630,81.', 'R$ 6.000,00.', 'R$ 600,00.'],
      correta: 0,
      comentario: 'Juros simples: J = 5.000 × 0,02 × 6 = 600. Montante = 5.600. (A juros compostos seria 5.000 × 1,02⁶ ≈ 5.630,81.)',
    },
    {
      enunciado: 'A taxa anual equivalente, a juros compostos, a uma taxa de 1% ao mês é de, aproximadamente,',
      alternativas: ['12,00%.', '12,68%.', '11,36%.', '13,00%.'],
      correta: 1,
      comentario: 'Taxas equivalentes em juros compostos: (1,01)¹² − 1 ≈ 0,1268, ou 12,68% ao ano. A taxa de 12% seria a proporcional (juros simples).',
    },
    {
      enunciado: 'Um título de valor nominal de R$ 10.000,00 foi descontado 3 meses antes do vencimento, com desconto racional (por dentro) simples à taxa de 2% ao mês. O valor do desconto foi de, aproximadamente,',
      alternativas: ['R$ 600,00.', 'R$ 9.433,96.', 'R$ 9.400,00.', 'R$ 566,04.'],
      correta: 3,
      comentario: 'No desconto racional, o valor atual é A = N ÷ (1 + i × n) = 10.000 ÷ 1,06 ≈ 9.433,96. Desconto = 10.000 − 9.433,96 ≈ 566,04. (O desconto comercial seria 600,00.)',
    },
  ],
  'mf-inflacao': [
    {
      enunciado: 'Uma aplicação rendeu 21% em um ano em que a inflação foi de 10%. A taxa real de rendimento foi de',
      alternativas: ['11%.', '10%.', '31%.', '9,09%.'],
      correta: 1,
      comentario: '(1 + real) = 1,21 ÷ 1,10 = 1,10, ou seja, 10% de ganho real. Subtrair as taxas (21% − 10% = 11%) é o erro clássico.',
    },
    {
      enunciado: 'Um investidor exige taxa real de 5% ao ano. Se a inflação esperada é de 8%, a taxa aparente (nominal) mínima que ele deve exigir é de',
      alternativas: ['13,4%.', '13,0%.', '3,0%.', '12,6%.'],
      correta: 0,
      comentario: '(1 + aparente) = 1,05 × 1,08 = 1,134, ou 13,4% ao ano.',
    },
    {
      enunciado: 'Um índice de preços passou de 250 pontos para 300 pontos em um ano. A inflação medida por esse índice no período foi de',
      alternativas: ['50%.', '16,67%.', '20%.', '30%.'],
      correta: 2,
      comentario: 'Variação = 300 ÷ 250 − 1 = 0,20, ou 20%. Os 50 pontos de diferença precisam ser comparados com a base de 250.',
    },
    {
      enunciado: 'Uma aplicação rendeu 6% no ano em que a inflação foi de 8%. O ganho real do investidor foi de, aproximadamente,',
      alternativas: ['−2%.', '+2%.', '+14%.', '−1,85%.'],
      correta: 3,
      comentario: '(1 + real) = 1,06 ÷ 1,08 ≈ 0,9815. O investidor perdeu cerca de 1,85% de poder de compra.',
    },
  ],
  'mf-series': [
    {
      enunciado: 'O valor presente de uma série de 3 pagamentos mensais iguais de R$ 1.000,00, postecipados, à taxa de 10% ao mês, é de, aproximadamente,',
      alternativas: ['R$ 3.000,00.', 'R$ 2.486,85.', 'R$ 2.735,54.', 'R$ 2.700,00.'],
      correta: 1,
      comentario: 'PV = 1.000/1,1 + 1.000/1,21 + 1.000/1,331 ≈ 909,09 + 826,45 + 751,31 = 2.486,85. Se a série fosse antecipada, seria 2.735,54.',
    },
    {
      enunciado: 'Para um mesmo valor financiado, mesmo prazo e mesma taxa, comparada à série postecipada, a prestação da série antecipada (primeira parcela no ato) é',
      alternativas: ['menor, porque cada parcela é paga um período antes.', 'maior, porque inclui entrada.', 'igual, pois o prazo é o mesmo.', 'nula na primeira parcela.'],
      correta: 0,
      comentario: 'Na série antecipada, cada pagamento ocorre um período antes, acumulando menos juros. Por isso a prestação é menor: PMT antecipada = PMT postecipada ÷ (1 + i).',
    },
    {
      enunciado: 'Um empréstimo de R$ 10.000,00 será pago em 2 prestações anuais iguais e postecipadas, à taxa de 10% ao ano. O valor de cada prestação é de, aproximadamente,',
      alternativas: ['R$ 5.000,00.', 'R$ 5.500,00.', 'R$ 5.761,90.', 'R$ 6.050,00.'],
      correta: 2,
      comentario: 'PMT = PV × i ÷ [1 − (1 + i)⁻ⁿ] = 10.000 × 0,10 ÷ (1 − 0,8264) ≈ 1.000 ÷ 0,17355 ≈ 5.761,90. Na HP 12C: 10000 PV, 10 i, 2 n, PMT.',
    },
    {
      enunciado: 'Uma pessoa deposita R$ 1.000,00 ao final de cada mês, durante 3 meses, em aplicação que rende 1% ao mês. O saldo logo após o terceiro depósito é de',
      alternativas: ['R$ 3.000,00.', 'R$ 3.060,40.', 'R$ 3.090,90.', 'R$ 3.030,10.'],
      correta: 3,
      comentario: 'O 1º depósito rende 2 meses (1.020,10), o 2º rende 1 mês (1.010,00) e o 3º não rende (1.000,00). Total: 3.030,10.',
    },
  ],
  'mf-amortizacao': [
    {
      enunciado: 'No Sistema Francês de Amortização (Tabela Price), ao longo do financiamento,',
      alternativas: ['a amortização é constante e as parcelas são decrescentes.', 'os juros são crescentes e a amortização é decrescente.', 'as parcelas são constantes, os juros decrescem e a amortização cresce.', 'parcelas, juros e amortização são constantes.'],
      correta: 2,
      comentario: 'Na Price, a prestação é fixa. Como o saldo cai, os juros caem e a parte de amortização dentro da prestação aumenta. No SAC, a amortização é que é constante.',
    },
    {
      enunciado: 'Um financiamento de R$ 120.000,00 será pago pelo SAC em 12 parcelas mensais postecipadas, com juros de 2% ao mês. O valor da 1ª parcela é de',
      alternativas: ['R$ 10.000,00.', 'R$ 12.400,00.', 'R$ 12.000,00.', 'R$ 11.200,00.'],
      correta: 1,
      comentario: 'Amortização constante = 120.000 ÷ 12 = 10.000. Juros da 1ª parcela = 120.000 × 2% = 2.400. Parcela = 12.400.',
    },
    {
      enunciado: 'No mesmo financiamento de R$ 120.000,00 pelo SAC em 12 parcelas a 2% ao mês, os juros contidos na 5ª parcela são de',
      alternativas: ['R$ 1.600,00.', 'R$ 2.000,00.', 'R$ 1.800,00.', 'R$ 2.400,00.'],
      correta: 0,
      comentario: 'Antes da 5ª parcela, já foram amortizadas 4 parcelas de 10.000: saldo = 80.000. Juros = 80.000 × 2% = 1.600.',
    },
  ],
  'mf-investimentos': [
    {
      enunciado: 'Um projeto exige investimento de R$ 100.000,00 e gera entradas líquidas de R$ 30.000,00 por ano. O payback simples é de',
      alternativas: ['3 anos e 4 meses.', '3 anos.', '4 anos.', '2 anos e 6 meses.'],
      correta: 0,
      comentario: '100.000 ÷ 30.000 = 3,33 anos. Em 3 anos recupera 90.000; faltam 10.000, que levam 1/3 do 4º ano, ou 4 meses.',
    },
    {
      enunciado: 'Um projeto exige R$ 1.000,00 hoje e gera uma única entrada de R$ 1.100,00 daqui a 1 ano. Com taxa mínima de atratividade de 10% ao ano, o VPL do projeto é',
      alternativas: ['R$ 100,00.', 'zero.', '−R$ 100,00.', 'R$ 1.000,00.'],
      correta: 1,
      comentario: 'VP da entrada = 1.100 ÷ 1,10 = 1.000. VPL = 1.000 − 1.000 = 0: o projeto rende exatamente a TMA, e a TIR é igual a 10%.',
    },
    {
      enunciado: 'Em projetos convencionais (investimento inicial seguido de entradas), quando a TIR é maior que a taxa mínima de atratividade,',
      alternativas: ['o VPL é negativo.', 'o VPL é zero.', 'o payback é infinito.', 'o VPL calculado pela TMA é positivo.'],
      correta: 3,
      comentario: 'A TIR é a taxa que zera o VPL. Descontando por uma taxa menor (a TMA), os fluxos valem mais e o VPL fica positivo: o projeto é aceito.',
    },
  ],
  'mf-probabilidade': [
    {
      enunciado: 'Ao lançar um dado honesto de seis faces, a probabilidade de obter um número maior que 4 é de',
      alternativas: ['1/2.', '1/3.', '2/3.', '1/6.'],
      correta: 1,
      comentario: 'Casos favoráveis: 5 e 6 (2 casos) em 6 possíveis: 2/6 = 1/3.',
    },
    {
      enunciado: 'Lançando-se duas moedas honestas, a probabilidade de obter duas caras é de',
      alternativas: ['1/4.', '1/2.', '3/4.', '1/3.'],
      correta: 0,
      comentario: 'Eventos independentes: 1/2 × 1/2 = 1/4. Os resultados possíveis são CC, CK, KC e KK; só um é favorável.',
    },
    {
      enunciado: 'Uma moeda honesta é lançada 3 vezes. A probabilidade de saírem exatamente 2 caras é de',
      alternativas: ['1/8.', '1/4.', '1/2.', '3/8.'],
      correta: 3,
      comentario: 'Binomial: C(3,2) × (1/2)² × (1/2) = 3 × 1/8 = 3/8. As sequências favoráveis são CCK, CKC e KCC.',
    },
    {
      enunciado: 'Os eventos A e B são independentes, com P(A) = 0,5 e P(B) = 0,4. A probabilidade de ocorrer A ou B é de',
      alternativas: ['0,9.', '0,2.', '0,7.', '0,6.'],
      correta: 2,
      comentario: 'P(A ou B) = P(A) + P(B) − P(A e B) = 0,5 + 0,4 − 0,5 × 0,4 = 0,9 − 0,2 = 0,7.',
    },
  ],
  'mf-estatistica': [
    {
      enunciado: 'No conjunto de dados 4, 5, 5, 6, 7, 7, 7, 9, a moda é',
      alternativas: ['5.', '6.', '7.', '6,25.'],
      correta: 2,
      comentario: 'Moda é o valor que mais se repete: o 7 aparece três vezes. A média é 50 ÷ 8 = 6,25 e a mediana é (6 + 7) ÷ 2 = 6,5.',
    },
    {
      enunciado: 'Um conjunto de dados tem variância igual a 25 (reais ao quadrado). O desvio padrão é de',
      alternativas: ['R$ 625,00.', 'R$ 5,00.', 'R$ 12,50.', 'R$ 2,50.'],
      correta: 1,
      comentario: 'Desvio padrão é a raiz quadrada da variância: √25 = 5, na mesma unidade dos dados.',
    },
    {
      enunciado: 'Uma variável tem distribuição normal com média 100 e desvio padrão 10. A probabilidade aproximada de um valor ficar entre 90 e 110 é de',
      alternativas: ['68%.', '50%.', '95%.', '99,7%.'],
      correta: 0,
      comentario: 'Pela regra empírica, cerca de 68% dos valores ficam a 1 desvio padrão da média, 95% a 2 desvios e 99,7% a 3 desvios.',
    },
  ],
  'cg-tributos': [
    {
      enunciado: 'No mês, uma empresa comercial adquiriu mercadorias com ICMS recuperável de R$ 12.000,00 e vendeu mercadorias com ICMS destacado de R$ 20.000,00. O ICMS a recolher no mês é de',
      alternativas: ['R$ 20.000,00.', 'R$ 32.000,00.', 'R$ 8.000,00.', 'R$ 12.000,00.'],
      correta: 2,
      comentario: 'O ICMS é não cumulativo: o débito das vendas (20.000) é compensado com o crédito das compras (12.000). Saldo a recolher: 8.000.',
    },
    {
      enunciado: 'Uma empresa deduz, para fins fiscais, a depreciação de uma máquina mais rapidamente do que a reconhece na contabilidade. Segundo a NBC TG 32, essa diferença temporária gera',
      alternativas: ['passivo fiscal diferido.', 'ativo fiscal diferido.', 'redução do capital social.', 'despesa sem efeito em tributos diferidos.'],
      correta: 0,
      comentario: 'Hoje a empresa paga menos tributo (dedução fiscal maior); no futuro, pagará mais quando a depreciação fiscal acabar. Essa diferença tributável gera passivo fiscal diferido.',
    },
    {
      enunciado: 'Uma empresa reconheceu provisão de R$ 100.000,00 para contingências, indedutível agora e dedutível quando paga. Com alíquota de IR e CSLL de 34% e expectativa de lucros tributáveis futuros, o ativo fiscal diferido é de',
      alternativas: ['R$ 100.000,00.', 'R$ 66.000,00.', 'zero.', 'R$ 34.000,00.'],
      correta: 3,
      comentario: 'A despesa será dedutível no futuro, reduzindo o tributo a pagar: diferença temporária dedutível. Ativo fiscal diferido = 100.000 × 34% = 34.000.',
    },
  ],
  'cg-mep': [
    {
      enunciado: 'Pelo método da equivalência patrimonial, os dividendos declarados pela investida ao investidor devem ser registrados pelo investidor como',
      alternativas: ['receita de dividendos no resultado.', 'redução do valor do investimento.', 'aumento do patrimônio líquido do investidor, sem passar pelo resultado.', 'receita financeira.'],
      correta: 1,
      comentario: 'No MEP, o investidor já reconheceu sua parte no lucro da investida. Quando ela distribui dividendos, o PL dela cai e o investimento também: D – Dividendos a receber; C – Investimento.',
    },
    {
      enunciado: 'A Cia. A possui 30% da coligada B, cujo PL era de R$ 1.000.000,00. No ano, B teve lucro de R$ 200.000,00 e declarou dividendos de R$ 50.000,00. O saldo do investimento de A no fim do ano é de',
      alternativas: ['R$ 360.000,00.', 'R$ 300.000,00.', 'R$ 345.000,00.', 'R$ 315.000,00.'],
      correta: 2,
      comentario: 'Saldo inicial: 300.000. Equivalência: +30% × 200.000 = 60.000. Dividendos: −30% × 50.000 = 15.000. Saldo: 345.000.',
    },
    {
      enunciado: 'A coligada reconheceu, em outros resultados abrangentes, ajuste de conversão de investida no exterior. Pelo método da equivalência patrimonial, o investidor deve',
      alternativas: ['reconhecer sua parte também em outros resultados abrangentes, no próprio PL.', 'reconhecer sua parte como receita de equivalência no resultado.', 'ignorar o ajuste até a venda do investimento.', 'reconhecer o total do ajuste, independentemente da participação.'],
      correta: 0,
      comentario: 'As variações no PL da investida que não passam pelo resultado dela também não passam pelo resultado do investidor: ele reconhece sua parte em outros resultados abrangentes (NBC TG 18).',
    },
  ],
  'cg-combinacao': [
    {
      enunciado: 'Em uma combinação de negócios, o preço pago foi menor que o valor justo líquido dos ativos identificáveis adquiridos. Segundo a NBC TG 15, após revisar a mensuração dos valores, a adquirente deve',
      alternativas: ['reconhecer goodwill negativo no ativo.', 'reduzir o valor do imobilizado adquirido.', 'reconhecer a diferença como reserva de capital.', 'reconhecer a compra vantajosa como ganho no resultado.'],
      correta: 3,
      comentario: 'Depois de revisar se todos os ativos e passivos foram identificados e mensurados corretamente, a diferença restante (compra vantajosa) é ganho no resultado, na data da aquisição.',
    },
    {
      enunciado: 'A Cia. X adquiriu 100% da Cia. Y por R$ 500.000,00. Os ativos identificáveis de Y tinham valor justo de R$ 600.000,00 e os passivos assumidos, de R$ 200.000,00. O goodwill é de',
      alternativas: ['R$ 100.000,00.', 'zero.', 'R$ 500.000,00.', 'R$ 300.000,00.'],
      correta: 0,
      comentario: 'Valor justo líquido = 600.000 − 200.000 = 400.000. Goodwill = 500.000 − 400.000 = 100.000.',
    },
    {
      enunciado: 'Após o reconhecimento inicial, o ágio por expectativa de rentabilidade futura (goodwill) adquirido em combinação de negócios deve ser',
      alternativas: ['amortizado em até 10 anos.', 'baixado integralmente no ano seguinte.', 'mantido sem amortização e testado anualmente quanto ao valor recuperável.', 'reavaliado a valor justo a cada balanço.'],
      correta: 2,
      comentario: 'Pelas normas atuais, o goodwill não é amortizado. Ele é submetido a teste de impairment pelo menos uma vez por ano (NBC TG 01).',
    },
  ],
  'cg-consolidacao': [
    {
      enunciado: 'A controladora detém 70% de uma controlada cujo PL é de R$ 1.000.000,00. No balanço consolidado, a participação dos não controladores é',
      alternativas: ['de R$ 700.000,00, no passivo.', 'de R$ 300.000,00, dentro do patrimônio líquido consolidado, separada do PL dos controladores.', 'eliminada na consolidação.', 'de R$ 300.000,00, no passivo não circulante.'],
      correta: 1,
      comentario: 'Os não controladores têm 30% × 1.000.000 = 300.000. Esse valor é apresentado no PL consolidado, separado da parte atribuível aos controladores (NBC TG 36).',
    },
    {
      enunciado: 'A controladora tem a receber R$ 50.000,00 de sua controlada, que registra o mesmo valor a pagar. Na consolidação, esses saldos devem ser',
      alternativas: ['somados normalmente.', 'mantidos apenas no ativo.', 'reclassificados para o patrimônio líquido.', 'eliminados, pois são saldos intragrupo.'],
      correta: 3,
      comentario: 'O grupo é apresentado como uma única entidade e ninguém deve a si mesmo. Eliminam-se o ativo da controladora e o passivo da controlada, ambos de 50.000.',
    },
  ],
  'pt-interpretacao': [
    {
      enunciado: 'Em uma palestra, um gestor afirmou: "Quem não mede, não gerencia." A ideia central da frase é que',
      alternativas: ['toda empresa deve contratar um auditor.', 'a gestão depende apenas de intuição.', 'sem acompanhar indicadores, não há como gerir com eficácia.', 'medir é mais importante que agir.'],
      correta: 2,
      comentario: 'A frase relaciona medição e gestão: sem medir resultados, não é possível controlar nem melhorar. As outras opções extrapolam ou invertem o sentido.',
    },
    {
      enunciado: '"O balanço patrimonial está para a fotografia assim como a DRE está para o filme." Essa analogia significa que',
      alternativas: ['o balanço mostra a posição em uma data, e a DRE mostra o desempenho ao longo de um período.', 'o balanço é mais importante que a DRE.', 'a DRE é sempre elaborada antes do balanço.', 'as duas demonstrações mostram exatamente as mesmas informações.'],
      correta: 0,
      comentario: 'A fotografia registra um instante (posição patrimonial na data); o filme mostra uma sequência no tempo (receitas e despesas do período).',
    },
    {
      enunciado: 'Texto: "Muitos escritórios de contabilidade já usam sistemas em nuvem." A conclusão que pode ser tirada do texto, sem extrapolação, é:',
      alternativas: ['Todos os escritórios de contabilidade usam sistemas em nuvem.', 'Sistemas em nuvem são mais seguros que os locais.', 'Os escritórios que não usam nuvem vão fechar.', 'Há escritórios de contabilidade que usam sistemas em nuvem.'],
      correta: 3,
      comentario: '"Muitos" não é "todos", e o texto não fala de segurança nem de consequências. A única conclusão garantida é que existem escritórios que usam a nuvem.',
    },
  ],
  'pt-sentido': [
    {
      enunciado: 'Assinale a reescrita que MANTÉM o sentido de: "Embora as vendas tenham crescido, o lucro caiu."',
      alternativas: ['As vendas cresceram porque o lucro caiu.', 'Apesar de as vendas terem crescido, o lucro caiu.', 'As vendas cresceram; portanto, o lucro caiu.', 'Se as vendas crescerem, o lucro cairá.'],
      correta: 1,
      comentario: '"Embora" e "apesar de" expressam concessão: um fato que poderia impedir o outro, mas não impede. As demais trocam por causa, conclusão ou condição.',
    },
    {
      enunciado: 'Na frase "O prazo de entrega da declaração venceu; portanto, a empresa pagará multa", o conectivo "portanto" expressa',
      alternativas: ['causa.', 'concessão.', 'conclusão.', 'condição.'],
      correta: 2,
      comentario: '"Portanto" introduz a conclusão tirada do fato anterior, como "logo" e "por isso".',
    },
    {
      enunciado: 'Assinale a opção em que a substituição do conectivo MANTÉM o sentido de: "O cliente pagou a fatura, mas com atraso."',
      alternativas: ['O cliente pagou a fatura, porém com atraso.', 'O cliente pagou a fatura, pois com atraso.', 'O cliente pagou a fatura, logo com atraso.', 'O cliente pagou a fatura, caso com atraso.'],
      correta: 0,
      comentario: '"Mas" e "porém" são adversativas: expressam oposição ou ressalva. "Pois" indica explicação, "logo" conclusão e "caso" condição.',
    },
  ],
  'pt-gramatica': [
    {
      enunciado: 'Assinale a frase em que a concordância do verbo "haver" está correta.',
      alternativas: ['Houveram muitas reclamações no setor fiscal.', 'Haviam três notas fiscais sem lançamento.', 'Houve muitas reclamações no setor fiscal.', 'Devem haver erros no balancete.'],
      correta: 2,
      comentario: '"Haver" no sentido de existir é impessoal e fica no singular, inclusive como verbo principal de locução: "Deve haver erros".',
    },
    {
      enunciado: 'Assinale a frase em que o uso do acento grave indicativo de crase está correto.',
      alternativas: ['A empresa vendeu à prazo.', 'Entregamos o relatório à diretoria.', 'O contador começou à trabalhar cedo.', 'Fizemos o pagamento à vista e à crédito.'],
      correta: 1,
      comentario: '"Entregar algo a alguém" + "a diretoria" = "à diretoria". Não há crase antes de palavra masculina (prazo, crédito) nem antes de verbo (trabalhar). "À vista" leva acento por ser locução feminina.',
    },
    {
      enunciado: 'Assinale a frase em que o verbo está corretamente conjugado.',
      alternativas: ['O auditor interviu na reunião.', 'Se o fiscal ver o erro, haverá multa.', 'Quando a empresa propor o acordo, assinaremos.', 'O contador interveio na discussão sobre o balanço.'],
      correta: 3,
      comentario: '"Intervir" segue "vir": ele veio, ele interveio. "Ver" no futuro do subjuntivo é "vir" (se o fiscal vir), e "propor" segue "pôr" (quando a empresa propuser).',
    },
    {
      enunciado: 'Assinale a frase correta quanto ao uso do pronome.',
      alternativas: ['Ele trouxe o balanço para eu revisar.', 'Ele trouxe o balanço para mim revisar.', 'Entre eu e você não há divergência.', 'Isso é para mim fazer amanhã.'],
      correta: 0,
      comentario: 'Antes de verbo no infinitivo, quando o pronome é sujeito desse verbo, usa-se "eu": "para eu revisar". Depois de preposição sem verbo, usa-se "mim": "entre mim e você".',
    },
  ],
}
