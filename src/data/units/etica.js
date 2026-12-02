// Legislação e Ética Profissional + Noções de Direito
export const etica = [
  {
    id: 'et-fundamentos',
    titulo: 'Ética, papel social e princípios fundamentais',
    resumo: 'NBC PG 100: integridade, objetividade, ameaças e independência.',
    tempo: 10,
    blocos: [
      { t: 'p', x: '**Moral** são os costumes e regras de um grupo; **ética** é a reflexão sobre essas regras. A ética profissional é o conjunto de deveres de quem exerce uma profissão.' },
      { t: 'p', x: 'A Contabilidade tem **função social**: produzir informação útil, fidedigna e transparente para os vários usuários, preservando o **interesse público** e a confiança na profissão. Ela atua como mecanismo de **controle**.' },
      { t: 'tabela', cab: ['Princípio fundamental (NBC PG 100)', 'Em uma frase'], linhas: [['Integridade', 'Ser franco e honesto em todas as relações.'], ['Objetividade', 'Não deixar viés, conflito ou influência indevida afetar o julgamento.'], ['Competência profissional e devido zelo', 'Manter conhecimento atualizado e agir com diligência.'], ['Sigilo profissional', 'Não divulgar informações obtidas no trabalho sem autorização.'], ['Comportamento profissional', 'Cumprir leis e evitar condutas que desacreditem a profissão.']] },
      { t: 'tabela', cab: ['Ameaça', 'Exemplo'], linhas: [['Interesse próprio', 'Honorários dependentes do resultado do cliente'], ['Autorrevisão', 'Auditar um trabalho que a própria firma fez'], ['Defesa de interesse', 'Defender a posição do cliente em litígio'], ['Familiaridade', 'Relação longa ou parentesco com o cliente'], ['Intimidação', 'Pressão para mudar uma conclusão']] },
      { t: 'dica', x: 'Firma que audita/assegura não pode assumir **responsabilidade de gestão** do cliente: gera ameaça de autorrevisão e compromete a independência.' },
      { t: 'p', x: 'Habilidades profissionais também contam: comunicar com **clareza** é parte da competência quando o cliente não entende os números.' },
      { t: 'pegadinha', x: 'Confiança entre auditor e administração NÃO relativiza a independência. Ausência de impacto financeiro NÃO autoriza assumir gestão.' },
    ],
    cards: [
      ['Princípios fundamentais (NBC PG 100)', 'Integridade, objetividade, competência e zelo, sigilo e comportamento profissional.'],
      ['Ameaça de autorrevisão', 'Avaliar um trabalho feito pela própria firma ou pela própria pessoa.'],
      ['Função social da Contabilidade', 'Informação útil, fidedigna e transparente, preservando o interesse público.'],
    ],
    questoes: [
      {
        enunciado: 'Uma firma contratada para emitir relatório de asseguração sobre as informações financeiras de uma entidade aceitou, no mesmo exercício, assumir decisões administrativas relacionadas à elaboração dessas informações. À luz da NBC PG 100 (R1) e da NBC PG 01, a atuação adequada deve refletir que',
        alternativas: ['a independência pode ser relativizada se houver confiança mútua.', 'assumir responsabilidade gerencial é aceitável sem impacto financeiro relevante.', 'a firma pode assumir funções administrativas se depois revisar tecnicamente o próprio trabalho.', 'a firma não deve assumir responsabilidade de gestão, pois isso ameaça a independência e o interesse público.'],
        correta: 3,
        comentario: 'Assumir gestão e depois assegurar o próprio trabalho é autorrevisão: a firma não deve fazê-lo.',
      },
      {
        enunciado: 'Gestores de uma empresa em dificuldade pedem ao contador demonstrações "menos detalhadas" para evitar questionamentos de credores. A conduta adequada reflete o princípio de que a Contabilidade',
        alternativas: ['serve exclusivamente ao controle gerencial interno.', 'atende prioritariamente aos administradores.', 'deve ajustar a transparência à conveniência da administração.', 'tem a função social de produzir informações úteis, fidedignas e transparentes para os diversos usuários.'],
        correta: 3,
        comentario: 'A função social e o interesse público prevalecem sobre a conveniência dos gestores.',
      },
    ],
  },
  {
    id: 'et-codigo',
    titulo: 'Código de Ética Profissional do Contador (NBC PG 01)',
    resumo: 'Deveres, vedações, publicidade e honorários.',
    tempo: 13,
    blocos: [
      { t: 'p', x: 'A NBC PG 01 fixa a conduta do contador no exercício da profissão e nos assuntos da classe. Aplica-se também ao **técnico em contabilidade**.' },
      { t: 'compara', a: { titulo: 'O contador DEVE', itens: ['Exercer a profissão com zelo, diligência, honestidade e capacidade técnica', 'Guardar sigilo', 'Recusar serviço para o qual não esteja capacitado', 'Manter a escrituração conforme as normas, mesmo sob pressão', 'Comunicar ao cliente riscos e eventual renúncia'] }, b: { titulo: 'O contador NÃO PODE', itens: ['Fazer afirmações desproporcionais sobre seus serviços', 'Apropriar-se de trabalho de colegas', 'Usar cargo em entidade de classe para benefício próprio', 'Assinar documento que não elaborou ou revisou', 'Prometer redução de tributos sem base técnica', 'Divulgar clientes sem autorização'] } },
      { t: 'h', x: 'Publicidade permitida' },
      { t: 'p', x: 'Pode divulgar títulos, especializações, serviços, trabalhos realizados e a **relação de clientes, quando autorizada por eles**. Também pode publicar artigos e estudos técnicos.' },
      { t: 'h', x: 'Honorários: proposta por escrito considerando' },
      { t: 'lista', itens: ['Relevância, vulto, complexidade, custo e dificuldade do serviço;', 'Tempo a ser consumido;', 'Possibilidade de ficar impedido de fazer outros serviços;', 'Resultado lícito favorável que o cliente terá;', 'Peculiaridade de o cliente ser eventual, habitual ou permanente;', 'Local em que o serviço será prestado.'] },
      { t: 'pegadinha', x: '"Cliente imprevisto" não é critério: o código fala em cliente EVENTUAL, habitual ou permanente.' },
    ],
    cards: [
      ['O Código de Ética se aplica também ao…', 'Técnico em contabilidade.'],
      ['Pode divulgar a relação de clientes?', 'Sim, se eles autorizarem.'],
      ['Pressão para adiar uma despesa e melhorar o resultado', 'Manter a escrituração conforme as normas, preservando integridade e objetividade.'],
    ],
    questoes: [
      {
        enunciado: 'Com base na NBC PG 01, o contador pode',
        alternativas: ['usar sua posição em entidade de classe em proveito pessoal.', 'fazer afirmações desproporcionais sobre sua experiência.', 'apresentar como seus trabalhos de colegas.', 'indicar, em qualquer veículo, títulos, especializações, serviços e a relação de clientes, quando autorizada por eles.'],
        correta: 3,
        comentario: 'A divulgação de títulos, serviços e clientes (com autorização) é publicidade permitida. As demais são vedações.',
      },
      {
        enunciado: 'No encerramento do exercício, a administração pressionou o contador a postergar o reconhecimento de uma despesa relevante para melhorar o resultado. Pela NBC PG 01, a conduta adequada é',
        alternativas: ['atender, se não houver impacto tributário relevante.', 'ajustar o resultado se a administração assumir a responsabilidade por escrito.', 'negociar a postergação para o exercício seguinte.', 'manter a escrituração conforme as normas vigentes, preservando a integridade e a objetividade.'],
        correta: 3,
        comentario: 'Nenhuma autorização ou negociação justifica distorcer as demonstrações.',
      },
    ],
  },
  {
    id: 'et-penalidades',
    titulo: 'Penalidades éticas e disciplinares',
    resumo: 'Advertência, censura e as sanções do Decreto-Lei 9.295/46.',
    tempo: 7,
    blocos: [
      { t: 'tabela', cab: ['Penalidades ÉTICAS (Código de Ética)', ''], linhas: [['Advertência reservada', 'A mais leve'], ['Censura reservada', 'Intermediária'], ['Censura pública', 'A mais grave das éticas']] },
      { t: 'p', x: 'Na aplicação, consideram-se a gravidade da infração e atenuantes como: falta cometida em defesa de prerrogativa profissional, ausência de punição ética anterior e prestação de relevantes serviços à Contabilidade.' },
      { t: 'p', x: '**Penalidades disciplinares** (Decreto-Lei 9.295/46, com alterações): multa, advertência reservada, censura reservada, censura pública, suspensão do exercício profissional e cassação do exercício profissional.' },
      { t: 'pegadinha', x: 'NÃO existe "advertência pública" no Código de Ética.' },
    ],
    cards: [['Penalidades do Código de Ética', 'Advertência reservada, censura reservada e censura pública.']],
    questoes: [
      {
        enunciado: 'Avalie se o Código de Ética Profissional do Contador prevê as seguintes penalidades:\nI. Advertência reservada;\nII. Advertência pública;\nIII. Censura reservada;\nIV. Censura pública.\nEstão corretos os itens',
        alternativas: ['I e II, apenas.', 'I, III e IV, apenas.', 'I, II e III, apenas.', 'II, III e IV, apenas.'],
        correta: 1,
        comentario: 'As penalidades éticas são advertência reservada, censura reservada e censura pública. Não existe advertência pública.',
      },
    ],
  },
  {
    id: 'et-conselhos',
    titulo: 'CFC, CRCs e responsabilidade técnica',
    resumo: 'Decreto-Lei 9.295/46 e o Regulamento Geral (Res. 1.612/21).',
    tempo: 8,
    blocos: [
      { t: 'lista', itens: ['**Decreto-Lei 9.295/1946**: cria o CFC e os CRCs, define as atribuições do contador e exige registro no CRC para exercer a profissão. A Lei 12.249/2010 incluiu o Exame de Suficiência como requisito.', '**Decreto-Lei 1.040/1969**: trata da composição dos conselhos e das eleições.', '**Resolução CFC 1.612/2021**: Regulamento Geral dos Conselhos de Contabilidade.', 'CFC fica em Brasília; há um CRC em cada estado e no DF.'] },
      { t: 'p', x: 'Para exercer: bacharelado em Ciências Contábeis + aprovação no Exame de Suficiência + registro ativo no CRC.' },
      { t: 'p', x: 'A **responsabilidade técnica é pessoal e indelegável**: exige supervisão efetiva, observância das normas e cooperação com a fiscalização, preservando o interesse público. Não se limita ao contrato com o cliente.' },
      { t: 'pegadinha', x: 'Delegar todo o serviço a não registrados e só assinar sem revisar é infração — a responsabilidade não é "apenas contratual".' },
    ],
    cards: [
      ['Lei que cria CFC e CRCs', 'Decreto-Lei 9.295/1946.'],
      ['Responsabilidade técnica do contador', 'Pessoal e indelegável.'],
    ],
    questoes: [
      {
        enunciado: 'Na fiscalização do CRC, verificou-se que um contador delegava integralmente os serviços a terceiros não registrados e assinava as demonstrações sem revisão técnica, alegando responsabilidade apenas contratual. A conduta adequada reconhece que a responsabilidade técnica é',
        alternativas: ['pessoal e delegável, com supervisão seletiva.', 'impessoal e delegável, sem necessidade de cooperar com a fiscalização.', 'pessoal e indelegável, limitada ao vínculo contratual com o cliente.', 'pessoal e indelegável, exigindo supervisão efetiva, observância das normas e cooperação com a fiscalização.'],
        correta: 3,
        comentario: 'A responsabilidade técnica é pessoal, indelegável e vai além do contrato: envolve o interesse público.',
      },
    ],
  },
  {
    id: 'et-epc',
    titulo: 'Educação Profissional Continuada (NBC PG 12)',
    resumo: 'Quem é obrigado, quantos pontos e qual o prazo.',
    tempo: 6,
    blocos: [
      { t: 'p', x: 'A EPC mantém o profissional atualizado. É **obrigatória** para, entre outros:' },
      { t: 'lista', itens: ['Auditores inscritos no Cadastro Nacional de Auditores Independentes (CNAI);', 'Peritos inscritos no Cadastro Nacional de Peritos Contábeis (CNPC);', 'Responsáveis técnicos por demonstrações de entidades reguladas e de grande porte, conforme a norma.'] },
      { t: 'lista', itens: ['Cumprimento mínimo de **40 pontos** por ano-calendário.', 'Comprovação das atividades até **31 de janeiro** do ano seguinte.'] },
      { t: 'pegadinha', x: 'Perito inscrito no CNPC TAMBÉM é obrigado — não é só auditor.' },
    ],
    cards: [['EPC: pontuação mínima anual', '40 pontos, comprovados até 31 de janeiro do ano seguinte.']],
    questoes: [
      {
        enunciado: 'Um contador inscrito no Cadastro Nacional de Peritos Contábeis (CNPC) entendeu que a Educação Profissional Continuada seria facultativa para ele, por ser exigida apenas de auditores. Com base na NBC PG 12, essa interpretação está',
        alternativas: ['correta, pois a EPC é exclusiva de auditores do CNAI.', 'correta, pois a EPC é voluntária para todos.', 'incorreta, pois peritos inscritos no CNPC também estão obrigados à EPC.', 'incorreta, pois a EPC é obrigatória apenas para técnicos em contabilidade.'],
        correta: 2,
        comentario: 'A NBC PG 12 inclui os peritos do CNPC entre os obrigados à EPC.',
      },
    ],
  },
]

export const direito = [
  {
    id: 'dir-administrativo',
    titulo: 'Direito Administrativo e licitações',
    resumo: 'LIMPE, administração indireta, atos e Lei 14.133.',
    tempo: 13,
    blocos: [
      { t: 'formula', titulo: 'Princípios expressos da Administração (art. 37, CF)', f: 'L.I.M.P.E. = Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência', legenda: 'A eficiência entrou pela EC 19/1998 (administração gerencial).' },
      { t: 'tabela', cab: ['Entidade da administração indireta', 'Natureza', 'Como nasce'], linhas: [['Autarquia', 'Direito PÚBLICO', 'CRIADA por lei específica'], ['Fundação pública', 'Público ou privado', 'Lei específica cria ou autoriza'], ['Empresa pública', 'Direito PRIVADO', 'Criação AUTORIZADA por lei'], ['Sociedade de economia mista', 'Direito PRIVADO', 'Criação AUTORIZADA por lei']] },
      { t: 'tabela', cab: ['Elemento do ato administrativo', 'Pergunta'], linhas: [['Competência', 'Quem pode praticar?'], ['Finalidade', 'Para que (interesse público)?'], ['Forma', 'Como se exterioriza?'], ['Motivo', 'Por quê? (o fato que justifica — ex.: a infração cometida)'], ['Objeto', 'O que o ato produz? (ex.: a suspensão)']] },
      { t: 'h', x: 'Lei 14.133/2021 (licitações e contratos)' },
      { t: 'lista', itens: ['Princípios do art. 5º incluem: legalidade, impessoalidade, moralidade, publicidade, eficiência, interesse público, probidade administrativa, igualdade, planejamento, transparência, eficácia, segregação de funções, motivação, vinculação ao edital, julgamento objetivo, segurança jurídica, razoabilidade, competitividade, proporcionalidade, celeridade, economicidade e desenvolvimento nacional sustentável.', '"Livre concorrência" e "racionalidade econômica" NÃO estão nessa lista.', 'Cláusulas exorbitantes: a Administração pode **alterar unilateralmente** o contrato, respeitados os direitos do contratado.', 'Órgãos federais **não podem aderir** a atas de registro de preços de estados ou municípios.'] },
      { t: 'p', x: '**Concessões (Lei 8.987/95)**: não é descontinuidade a interrupção em situação de emergência ou, após aviso prévio, por razões técnicas ou inadimplemento do usuário.' },
      { t: 'pegadinha', x: 'Autarquia é CRIADA por lei; empresa pública e SEM têm a criação AUTORIZADA por lei. A FGV troca essas palavras.' },
    ],
    cards: [
      ['LIMPE', 'Legalidade, impessoalidade, moralidade, publicidade e eficiência.'],
      ['Autarquia', 'Pessoa jurídica de direito público, da administração indireta, criada por lei específica.'],
      ['Motivo do ato punitivo', 'A infração funcional praticada.'],
    ],
    questoes: [
      {
        enunciado: 'A autarquia Alfa publicou edital de licitação para prestação de serviços públicos de forma descentralizada. Considerando a Constituição e a doutrina dominante, a autarquia Alfa é pessoa jurídica de direito',
        alternativas: ['privado, integrante da administração direta, com criação autorizada por lei.', 'público, integrante da administração direta, com criação autorizada por lei.', 'público, integrante da administração indireta, criada por lei específica.', 'privado, integrante da administração indireta, criada por lei específica.'],
        correta: 2,
        comentario: 'Autarquia: direito público, administração indireta, criada diretamente por lei específica.',
      },
      {
        enunciado: 'Após processo com contraditório e ampla defesa, a autoridade aplicou suspensão a um servidor pela infração funcional que ele cometeu. A infração funcional corresponde ao seguinte elemento do ato administrativo:',
        alternativas: ['finalidade.', 'motivo.', 'objeto.', 'forma.'],
        correta: 1,
        comentario: 'O motivo é o fato que justifica o ato (a infração). O objeto é a própria suspensão.',
      },
      {
        enunciado: 'Durante a execução de um contrato de obra, a Administração identificou a necessidade de modificá-lo para melhor atender ao interesse público. Pela Lei nº 14.133/2021, a Administração',
        alternativas: ['não pode modificá-lo, pois o contrato faz lei entre as partes.', 'pode modificá-lo apenas com concordância do contratado.', 'pode modificá-lo unilateralmente, respeitados os direitos do contratado.', 'só pode modificá-lo com autorização judicial.'],
        correta: 2,
        comentario: 'A alteração unilateral é uma cláusula exorbitante, com respeito aos direitos do contratado (equilíbrio econômico-financeiro).',
      },
    ],
  },
  {
    id: 'dir-tributario',
    titulo: 'Direito Tributário, Simples Nacional e Reforma',
    resumo: 'Tributo, princípios, obrigação, crédito, LC 123 e IBS/CBS.',
    tempo: 14,
    blocos: [
      { t: 'formula', titulo: 'Tributo (art. 3º do CTN)', f: 'Prestação pecuniária COMPULSÓRIA, em MOEDA ou cujo valor nela se possa exprimir, que NÃO constitua sanção de ato ilícito, instituída em LEI e cobrada mediante atividade administrativa PLENAMENTE VINCULADA.', legenda: 'Multa não é tributo (é sanção).' },
      { t: 'p', x: '**Espécies**: impostos, taxas e contribuições de melhoria (CTN) + empréstimos compulsórios e contribuições especiais (STF: teoria pentapartida).' },
      { t: 'tabela', cab: ['Princípio', 'Ideia'], linhas: [['Legalidade', 'Criar ou aumentar tributo só por lei (em regra, ordinária).'], ['Anterioridade anual', 'Não cobra no mesmo exercício da lei que criou/aumentou.'], ['Noventena', '90 dias da publicação (contribuições da seguridade: só a noventena).'], ['Irretroatividade', 'Não alcança fatos anteriores — salvo lei interpretativa e penalidades mais benéficas.'], ['Isonomia', 'Proíbe distinção por ocupação profissional ou função.'], ['Não confisco', 'Tributo não pode ter efeito de confisco.']] },
      { t: 'compara', a: { titulo: 'Obrigação PRINCIPAL', itens: ['Pagar tributo ou multa', 'Nasce com o fato gerador'] }, b: { titulo: 'Obrigação ACESSÓRIA', itens: ['Fazer ou não fazer: emitir nota, entregar declarações, escriturar livros', 'Se descumprida, vira principal (multa)'] } },
      { t: 'tabela', cab: ['Crédito tributário', 'Hipóteses'], linhas: [['Suspensão ("MODERE CARO")', 'Moratória, Depósito integral, Reclamações e recursos, Concessão de liminar em MS, Concessão de tutela, Parcelamento'], ['Exclusão', 'Isenção e anistia'], ['Extinção', 'Pagamento, compensação, transação, remissão, prescrição, decadência, conversão de depósito, etc.']] },
      { t: 'lista', itens: ['Competência: ICMS → estados; ISS → municípios; IR e IPI → União.', 'IR é tributo direto; ICMS é indireto (repassado no preço).', 'Decisões administrativas com eficácia normativa entram em vigor **30 dias** após a publicação, salvo disposição em contrário (art. 103 do CTN).'] },
      { t: 'tabela', cab: ['LC 123/2006', 'Receita bruta anual'], linhas: [['Microempresa (ME)', 'Até R$ 360.000,00'], ['Empresa de Pequeno Porte (EPP)', 'Acima de R$ 360.000,00 até R$ 4.800.000,00']] },
      { t: 'h', x: 'Reforma Tributária (EC 132/2023 e LC 214/2025)' },
      { t: 'lista', itens: ['**CBS** (Contribuição sobre Bens e Serviços) — federal, substitui PIS e Cofins.', '**IBS** (Imposto sobre Bens e Serviços) — estados e municípios, substitui ICMS e ISS; gerido pelo Comitê Gestor do IBS.', '**IS** (Imposto Seletivo) — federal, sobre bens e serviços prejudiciais à saúde ou ao meio ambiente.', 'Transição gradual a partir de 2026 até 2033.'] },
      { t: 'pegadinha', x: 'Legalidade exige LEI (em regra ordinária), não "lei complementar" para todo tributo. E a noventena NÃO isenta as contribuições sociais — elas só ficam livres da anterioridade anual.' },
    ],
    cards: [
      ['Definição de tributo (CTN)', 'Prestação pecuniária compulsória, em moeda, que não é sanção de ato ilícito, instituída em lei e cobrada por atividade plenamente vinculada.'],
      ['Limite da ME (LC 123)', 'Receita bruta anual até R$ 360 mil.'],
      ['Limite da EPP (LC 123)', 'Acima de R$ 360 mil até R$ 4,8 milhões.'],
      ['Exclusão do crédito tributário', 'Isenção e anistia.'],
      ['CBS substitui…', 'PIS e Cofins.'],
      ['IBS substitui…', 'ICMS e ISS.'],
    ],
    questoes: [
      {
        enunciado: 'De acordo com o Código Tributário Nacional, tributo é toda prestação pecuniária',
        alternativas: ['voluntária, em moeda, instituída por medida provisória e cobrada com discricionariedade.', 'compulsória, em moeda ou cujo valor nela se possa exprimir, que não constitua sanção de ato ilícito, instituída em lei e cobrada mediante atividade administrativa plenamente vinculada.', 'compulsória, em bens ou serviços, instituída por qualquer ato normativo.', 'que constitua sanção de ato ilícito, instituída em lei.'],
        correta: 1,
        comentario: 'É a redação do art. 3º do CTN. Cuidado com "voluntária", "discricionária" e "sanção de ato ilícito".',
      },
      {
        enunciado: 'Segundo a LC 123/2006, considera-se Microempresa a que aufere, em cada ano-calendário, receita bruta',
        alternativas: ['igual ou inferior a R$ 120.000,00.', 'igual ou inferior a R$ 81.000,00.', 'igual ou inferior a R$ 360.000,00.', 'superior a R$ 360.000,00 e até R$ 4.800.000,00.'],
        correta: 2,
        comentario: 'ME: até R$ 360 mil. Acima disso até R$ 4,8 milhões é EPP. R$ 81 mil é o limite do MEI.',
      },
      {
        enunciado: 'Uma indústria apurou ICMS, ISS e IRPJ devidos. Sobre obrigação tributária e tributos, assinale a afirmativa correta.',
        alternativas: ['ICMS e ISS são de competência estadual.', 'A obrigação principal é pagar o tributo; a acessória envolve deveres como emitir notas e entregar declarações.', 'O IRPJ é tributo indireto, pois o ônus é repassado ao consumidor.', 'O fato gerador do ICMS é a apuração do lucro anual.'],
        correta: 1,
        comentario: 'ICMS é estadual e ISS municipal; IR é direto; o fato gerador do ICMS é a circulação da mercadoria.',
      },
    ],
  },
  {
    id: 'dir-civil',
    titulo: 'Direito Civil: pessoas, prescrição e contratos',
    resumo: 'Personalidade, capacidade, comoriência e prescrição × decadência.',
    tempo: 10,
    blocos: [
      { t: 'lista', itens: ['**Personalidade civil**: começa com o nascimento com vida (a lei protege os direitos do nascituro).', '**Absolutamente incapaz**: menor de 16 anos.', '**Relativamente incapaz**: entre 16 e 18, ébrios habituais, viciados em tóxicos, pródigos e quem não puder exprimir sua vontade.', '**Comoriência** (art. 8º): se duas pessoas morrem na mesma ocasião sem se saber quem morreu primeiro, presume-se que morreram **simultaneamente**.'] },
      { t: 'compara', a: { titulo: 'PRESCRIÇÃO', itens: ['Perda da pretensão (do direito de cobrar)', 'Prazo geral: 10 anos', 'Pode ser renunciada só DEPOIS de consumada, expressa ou tacitamente, sem prejuízo de terceiro', 'Prazos não podem ser alterados por acordo'] }, b: { titulo: 'DECADÊNCIA', itens: ['Perda do próprio direito (potestativo)', 'Decadência legal não pode ser renunciada', 'Em regra, não se suspende nem se interrompe'] } },
      { t: 'p', x: '**Pessoas jurídicas de direito privado**: associações, sociedades, fundações, organizações religiosas e partidos políticos.' },
      { t: 'pegadinha', x: 'Prometer renunciar à prescrição ANTES de ela se consumar não vale. A renúncia só é possível depois de consumada.' },
    ],
    cards: [
      ['Comoriência', 'Presume-se morte simultânea quando não se sabe quem morreu primeiro.'],
      ['Renúncia à prescrição', 'Só após consumada, expressa ou tácita, sem prejuízo de terceiro.'],
      ['Absolutamente incapaz', 'Menor de 16 anos.'],
    ],
    questoes: [
      {
        enunciado: 'Dois sócios de uma sociedade faleceram no mesmo acidente, sem que se pudesse averiguar quem morreu primeiro. Pelo Código Civil, presume-se que',
        alternativas: ['o mais velho faleceu primeiro.', 'o mais jovem faleceu primeiro.', 'faleceram simultaneamente.', 'faleceu primeiro aquele cujo inventário foi aberto antes.'],
        correta: 2,
        comentario: 'Art. 8º do Código Civil (comoriência): presunção de morte simultânea.',
      },
      {
        enunciado: 'Um devedor prometeu ao credor que renunciaria à prescrição de uma dívida, antes de o prazo prescricional se consumar. Pelo Código Civil, essa renúncia',
        alternativas: ['é válida em qualquer momento.', 'deve ser expressa, sendo vedada a tácita.', 'só pode ser feita depois de consumada a prescrição.', 'não é admitida em nenhuma hipótese.'],
        correta: 2,
        comentario: 'Art. 191: a renúncia pode ser expressa ou tácita, mas só depois de consumada a prescrição e sem prejuízo de terceiro.',
      },
    ],
  },
  {
    id: 'dir-empresarial',
    titulo: 'Direito Empresarial e sociedades',
    resumo: 'Empresário, tipos societários e responsabilidade dos sócios.',
    tempo: 10,
    blocos: [
      { t: 'p', x: '**Empresário** (art. 966 do CC): quem exerce profissionalmente atividade econômica **organizada** para produção ou circulação de bens ou serviços. Quem exerce profissão intelectual, científica, literária ou artística não é empresário, salvo se isso for elemento de empresa.' },
      { t: 'tabela', cab: ['Sociedade', 'Característica-chave'], linhas: [['Em comum', 'Ainda sem registro; sócios respondem de forma solidária e ilimitada'], ['Em conta de participação', 'Sem personalidade jurídica; sócio ostensivo aparece perante terceiros, o participante fica oculto'], ['Limitada (LTDA)', 'Responsabilidade restrita ao valor das quotas, mas todos respondem solidariamente pela integralização do capital'], ['Anônima (S.A.)', 'Capital em ações; responsabilidade limitada ao preço de emissão das ações subscritas (Lei 6.404)'], ['Simples', 'Atividade não empresarial (ex.: intelectual); registro no Cartório de Registro Civil de Pessoas Jurídicas']] },
      { t: 'p', x: 'Sociedade **empresária** registra-se na **Junta Comercial**. Recuperação judicial e falência seguem a Lei 11.101/2005.' },
      { t: 'pegadinha', x: 'Sociedade em conta de participação NÃO tem personalidade jurídica, mesmo que o contrato seja registrado.' },
    ],
    cards: [
      ['Conceito de empresário (art. 966)', 'Exerce profissionalmente atividade econômica organizada para produção ou circulação de bens ou serviços.'],
      ['Responsabilidade na LTDA', 'Restrita ao valor das quotas, com solidariedade pela integralização.'],
    ],
    questoes: [
      {
        enunciado: 'Sobre os tipos societários, assinale a afirmativa correta.',
        alternativas: ['A sociedade em conta de participação adquire personalidade jurídica com o registro do contrato.', 'Na sociedade limitada, a responsabilidade de cada sócio é restrita ao valor de suas quotas, mas todos respondem solidariamente pela integralização do capital social.', 'Na sociedade anônima, os acionistas respondem ilimitadamente pelas dívidas.', 'A sociedade em comum é aquela já registrada na Junta Comercial.'],
        correta: 1,
        comentario: 'É a regra da LTDA (art. 1.052 do CC). A SCP não tem personalidade; na S.A. a responsabilidade é limitada; a sociedade em comum é a não registrada.',
      },
    ],
  },
  {
    id: 'dir-trabalho',
    titulo: 'Direito do Trabalho e Previdência',
    resumo: 'Empregado, férias, 13º, aviso prévio e FGTS.',
    tempo: 10,
    blocos: [
      { t: 'p', x: '**Empregado** (art. 3º da CLT): pessoa física que presta serviço **não eventual**, com **subordinação**, mediante **salário** e com **pessoalidade**.' },
      { t: 'tabela', cab: ['Direito', 'Regra básica'], linhas: [['Jornada', '8 horas diárias e 44 semanais'], ['Férias', '30 dias a cada 12 meses (período aquisitivo) + 1/3 constitucional'], ['Férias proporcionais', '1/12 por mês trabalhado (fração de 15 dias ou mais conta como mês)'], ['13º salário', '1/12 da remuneração por mês trabalhado'], ['Aviso prévio', '30 dias + 3 dias por ano completo, até 90 dias'], ['FGTS', '8% da remuneração, depositado pelo empregador; multa de 40% na dispensa sem justa causa'], ['Menor', 'Proibido trabalho a menores de 16, salvo aprendiz a partir de 14; noturno/insalubre proibido a menores de 18']] },
      { t: 'p', x: '**Previdência**: Regime Geral (INSS, para trabalhadores da iniciativa privada), Regime Próprio (servidores) e previdência complementar (privada, facultativa).' },
      { t: 'pegadinha', x: 'Em cálculo de férias na rescisão, some as férias VENCIDAS (períodos completos não gozados) às PROPORCIONAIS, desconte o que já foi gozado e acrescente 1/3.' },
    ],
    cards: [
      ['Requisitos do vínculo de emprego', 'Pessoa física, não eventualidade, subordinação, onerosidade e pessoalidade.'],
      ['Aviso prévio proporcional', '30 dias + 3 por ano trabalhado, até 90 dias.'],
    ],
    questoes: [
      {
        enunciado: 'Segundo a CLT, são requisitos da relação de emprego, entre outros:',
        alternativas: ['eventualidade e autonomia.', 'pessoalidade, não eventualidade, subordinação e onerosidade.', 'pessoa jurídica como prestadora e subordinação.', 'gratuidade e não eventualidade.'],
        correta: 1,
        comentario: 'O empregado é pessoa física que presta serviço não eventual, subordinado, oneroso e pessoal.',
      },
    ],
  },
]
