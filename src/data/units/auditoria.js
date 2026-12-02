// Auditoria Contábil + Perícia Contábil
export const auditoria = [
  {
    id: 'au-conceitos',
    titulo: 'O que é auditoria e qual é o seu objetivo',
    resumo: 'Externa × interna, segurança razoável e ceticismo.',
    tempo: 9,
    blocos: [
      { t: 'compara', a: { titulo: 'Auditoria EXTERNA (independente)', itens: ['Feita por auditor independente da entidade', 'Emite opinião sobre as demonstrações contábeis', 'Usuários externos (investidores, credores)', 'Normas NBC TA'] }, b: { titulo: 'Auditoria INTERNA', itens: ['Ligada à própria entidade (empregado ou terceirizado)', 'Avalia controles, riscos e processos', 'Serve à administração e à governança', 'Norma NBC TI 01'] } },
      { t: 'formula', titulo: 'Objetivo geral do auditor (NBC TA 200)', f: 'Obter segurança RAZOÁVEL de que as demonstrações, COMO UM TODO, estão livres de distorção RELEVANTE, seja por fraude ou erro, e emitir relatório com sua opinião.', legenda: 'Segurança razoável é alta, mas não absoluta.' },
      { t: 'lista', itens: ['**Ceticismo profissional**: postura questionadora, alerta a sinais de distorção.', '**Julgamento profissional**: aplicar conhecimento e experiência às decisões da auditoria.', 'A responsabilidade por elaborar as demonstrações é da **administração**, não do auditor.'] },
      { t: 'pegadinha', x: 'A auditoria NÃO tem como objetivo principal achar fraudes nem garantir a continuidade do negócio. E auditor externo não elabora as demonstrações do cliente.' },
    ],
    cards: [
      ['Objetivo da auditoria (TA 200)', 'Segurança razoável de que as demonstrações como um todo estão livres de distorção relevante, por fraude ou erro.'],
      ['Ceticismo profissional', 'Postura questionadora e alerta a condições que indiquem distorção.'],
    ],
    questoes: [
      {
        enunciado: 'O presidente de uma varejista esperava que a auditoria independente desse mais credibilidade às demonstrações, aumentando o grau de confiança dos usuários. Considerando a NBC TA 200 (R1), o presidente está',
        alternativas: ['errado, pois a auditoria visa assegurar a continuidade do negócio.', 'certo, pois a auditoria visa principalmente detectar fraudes e erros.', 'certo, pois o objetivo é obter segurança razoável de que as demonstrações como um todo estão livres de distorção relevante.', 'errado, pois cabe à auditoria auxiliar na elaboração das demonstrações.'],
        correta: 2,
        comentario: 'A auditoria aumenta o grau de confiança dos usuários ao fornecer segurança razoável sobre as demonstrações como um todo.',
      },
    ],
  },
  {
    id: 'au-asseguracao',
    titulo: 'Trabalhos de asseguração',
    resumo: 'Razoável × limitada, atestação × direto.',
    tempo: 7,
    blocos: [
      { t: 'p', x: 'Asseguração é quando um profissional independente expressa uma conclusão que aumenta a confiança de usuários sobre um objeto (ex.: demonstrações contábeis). Envolve **três partes**: o auditor, a parte responsável e os usuários previstos.' },
      { t: 'compara', a: { titulo: 'Asseguração RAZOÁVEL', itens: ['Risco reduzido a nível aceitavelmente baixo', 'Conclusão na forma POSITIVA ("apresentam adequadamente")', 'Ex.: auditoria'] }, b: { titulo: 'Asseguração LIMITADA', itens: ['Risco aceitável, maior que no razoável', 'Conclusão na forma NEGATIVA ("nada chegou ao nosso conhecimento…")', 'Ex.: revisão'] } },
      { t: 'p', x: '**Atestação**: outra parte mede o objeto e o auditor conclui sobre essa informação. **Trabalho direto**: o próprio auditor mede ou avalia o objeto.' },
      { t: 'pegadinha', x: 'Os dois TIPOS de asseguração são razoável e limitada. Atestação e direto são FORMAS de trabalho.' },
    ],
    cards: [
      ['Tipos de trabalho de asseguração', 'Asseguração razoável e asseguração limitada.'],
      ['Conclusão na asseguração limitada', 'Forma negativa.'],
    ],
    questoes: [
      {
        enunciado: 'Segundo a Estrutura Conceitual para Trabalhos de Asseguração, os dois tipos de trabalho de asseguração são',
        alternativas: ['direto e indireto.', 'limitado e direto.', 'razoável e indireto.', 'limitado e razoável.'],
        correta: 3,
        comentario: 'Os tipos são asseguração razoável e limitada.',
      },
    ],
  },
  {
    id: 'au-planejamento',
    titulo: 'Planejamento e materialidade',
    resumo: 'Estratégia global, plano de auditoria e materialidade.',
    tempo: 8,
    blocos: [
      { t: 'p', x: 'Pela NBC TA 300, o planejamento define a **estratégia global** (alcance, época, direção) e o **plano de auditoria** (natureza, época e extensão dos procedimentos). É um processo contínuo, não uma fase isolada.' },
      { t: 'lista', itens: ['O sócio e outros membros-chave participam do planejamento: incorporam **experiência e pontos de vista**, melhorando **eficácia e eficiência**.', 'Atividades preliminares: avaliar independência e ética, aceitar/continuar o cliente e firmar os termos do trabalho (TA 210).', 'Auditoria inicial: atenção aos **saldos iniciais** (TA 510) e contato com o auditor antecessor.'] },
      { t: 'p', x: '**Materialidade** (TA 320): valor acima do qual uma distorção pode influenciar decisões. Há a materialidade das demonstrações como um todo e a **materialidade para execução** (menor, para dar margem de segurança).' },
      { t: 'pegadinha', x: 'Admiração, sinergia ou proximidade com a equipe NÃO são as razões normativas para o sócio participar do planejamento.' },
    ],
    cards: [
      ['Por que o sócio participa do planejamento (TA 300)?', 'Incorpora experiência e visão, otimizando eficácia e eficiência.'],
      ['Materialidade para execução', 'Valor menor que a materialidade global, usado para reduzir o risco de distorções não detectadas.'],
    ],
    questoes: [
      {
        enunciado: 'De acordo com a NBC TA 300 (R1), o envolvimento do sócio do trabalho e de outros membros-chave da equipe no planejamento da auditoria',
        alternativas: ['garante o controle das etapas e dá agilidade ao processo.', 'incorpora sua experiência e seus pontos de vista, otimizando a eficácia e a eficiência do planejamento.', 'aumenta a admiração e o respeito da equipe.', 'melhora o relacionamento com a equipe.'],
        correta: 1,
        comentario: 'É a redação da norma: experiência e visão para planejamento mais eficaz e eficiente.',
      },
    ],
  },
  {
    id: 'au-risco',
    titulo: 'Risco de auditoria',
    resumo: 'Inerente, de controle e de detecção.',
    tempo: 8,
    blocos: [
      { t: 'formula', titulo: 'Risco de auditoria', f: 'Risco de auditoria = Risco de distorção relevante (inerente × controle) × Risco de detecção', legenda: 'É a possibilidade de o auditor emitir opinião inadequada sobre demonstrações que contenham distorção relevante não detectada.' },
      { t: 'tabela', cab: ['Componente', 'O que é', 'O auditor controla?'], linhas: [['Inerente', 'Suscetibilidade da conta a distorção, antes dos controles', 'Não'], ['De controle', 'O controle interno não evitar/detectar a distorção', 'Não'], ['De detecção', 'Os procedimentos do auditor não detectarem a distorção', 'Sim']] },
      { t: 'dica', x: 'Relação inversa: se o risco de distorção relevante é ALTO, o auditor precisa de um risco de detecção BAIXO → mais testes substantivos, amostras maiores, procedimentos mais perto da data do balanço.' },
      { t: 'pegadinha', x: 'Risco de auditoria não é "erro natural do processo contábil" nem "falha nos controles": é emitir opinião INADEQUADA.' },
    ],
    cards: [
      ['Risco de auditoria', 'Possibilidade de opinião inadequada sobre demonstrações com distorção relevante.'],
      ['Componente que o auditor controla', 'Risco de detecção.'],
    ],
    questoes: [
      {
        enunciado: 'Um instrutor explicou que, mesmo com procedimentos adequados, pode haver emissão de opinião inadequada sobre as demonstrações. Esse conceito, chamado risco de auditoria, é definido como',
        alternativas: ['julgamento técnico sujeito a interpretações.', 'erro natural do processo contábil, sem intenção.', 'probabilidade de falha nos controles internos.', 'possibilidade de o auditor emitir opinião inadequada sobre demonstrações que contenham distorções relevantes não detectadas.'],
        correta: 3,
        comentario: 'Definição da NBC TA 200 para risco de auditoria.',
      },
    ],
  },
  {
    id: 'au-controle',
    titulo: 'Controle interno e comunicação de deficiências',
    resumo: 'Componentes do controle e a NBC TA 265.',
    tempo: 7,
    blocos: [
      { t: 'p', x: 'Controle interno é o processo da administração para dar segurança razoável sobre a confiabilidade das informações, a eficiência das operações e o cumprimento de leis.' },
      { t: 'lista', itens: ['Componentes: ambiente de controle, processo de avaliação de riscos, sistema de informação e comunicação, atividades de controle e monitoramento.', 'Exemplos de atividades de controle: segregação de funções, autorizações, conciliações, controles físicos.'] },
      { t: 'formula', titulo: 'NBC TA 265', f: 'Deficiência SIGNIFICATIVA → comunicar POR ESCRITO, TEMPESTIVAMENTE, aos responsáveis pela governança (e à administração).', legenda: 'Outras deficiências relevantes podem ser comunicadas à administração.' },
      { t: 'pegadinha', x: 'O auditor não "declara isenção" nem só registra em ata no fim: comunica por escrito e no tempo certo.' },
    ],
    cards: [['Deficiência significativa de controle (TA 265)', 'Comunicada por escrito e tempestivamente aos responsáveis pela governança.']],
    questoes: [
      {
        enunciado: 'Um auditor constatou deficiências significativas no controle interno da entidade. Segundo a NBC TA 265, ele deve',
        alternativas: ['declarar isenção, por se tratar de assunto interno.', 'confrontar diretamente o setor de controle interno.', 'comunicar por escrito, tempestivamente, as deficiências significativas aos responsáveis pela governança.', 'registrar em ata e divulgar apenas ao término da auditoria.'],
        correta: 2,
        comentario: 'A TA 265 exige comunicação escrita e tempestiva das deficiências significativas.',
      },
    ],
  },
  {
    id: 'au-evidencia',
    titulo: 'Evidência de auditoria e uso de especialistas',
    resumo: 'Procedimentos, confiabilidade e responsabilidade do auditor.',
    tempo: 9,
    blocos: [
      { t: 'p', x: 'A evidência precisa ser **apropriada** (qualidade: relevante e confiável) e **suficiente** (quantidade) — NBC TA 500.' },
      { t: 'tabela', cab: ['Procedimento', 'O que é', 'Exemplo'], linhas: [['Inspeção', 'Examinar documentos ou ativos', 'Ver a nota fiscal da compra'], ['Observação', 'Ver um processo sendo executado', 'Acompanhar a contagem do estoque'], ['Confirmação externa', 'Resposta direta de terceiro', 'Carta ao banco ou ao cliente'], ['Recálculo', 'Conferir a exatidão matemática', 'Refazer a depreciação mensal'], ['Reexecução', 'Executar de novo um controle', 'Refazer a conciliação bancária'], ['Procedimentos analíticos', 'Comparar relações e tendências', 'Margem bruta vs. ano anterior'], ['Indagação', 'Perguntar a pessoas informadas', 'Entrevistar o gerente']] },
      { t: 'lista', itens: ['Evidência **externa**, obtida **diretamente pelo auditor**, **documentada** e **original** é mais confiável.', 'Indagação sozinha não basta.', '**Especialista** (TA 620): o auditor continua sendo o **único responsável** pela opinião; o uso do especialista não reduz essa responsabilidade.'] },
      { t: 'pegadinha', x: 'Confirmar se os valores de depreciação estão matematicamente corretos = RECÁLCULO (não inspeção nem confirmação).' },
    ],
    cards: [
      ['Evidência apropriada e suficiente', 'Apropriada = qualidade (relevância e confiabilidade); suficiente = quantidade.'],
      ['Conferir cálculo da depreciação', 'Recálculo.'],
      ['Responsabilidade com uso de especialista', 'É só do auditor e não diminui.'],
    ],
    questoes: [
      {
        enunciado: 'Na auditoria, constatou-se que a empresa usa depreciação linear, lançada mensalmente. Pela NBC TA 500 (R1), o procedimento para confirmar a exatidão dos valores lançados é',
        alternativas: ['a confirmação externa.', 'a inspeção.', 'o recálculo.', 'a indagação.'],
        correta: 2,
        comentario: 'Exatidão matemática se verifica por recálculo.',
      },
      {
        enunciado: 'Uma firma de auditoria usou o trabalho de um especialista em TI, considerado adequado. Segundo a NBC TA 620, quanto à opinião emitida,',
        alternativas: ['a responsabilidade é dividida entre auditor e especialista.', 'o auditor é o único responsável pela opinião, e essa responsabilidade não é reduzida pelo uso do especialista.', 'o auditor responde pela parte contábil e o especialista pela de TI.', 'a responsabilidade passa ao especialista nos pontos que ele analisou.'],
        correta: 1,
        comentario: 'A TA 620 é clara: a responsabilidade pela opinião é exclusiva do auditor.',
      },
    ],
  },
  {
    id: 'au-fraude',
    titulo: 'Fraude na auditoria (NBC TA 240)',
    resumo: 'Fraude × erro e o que fazer ao encontrar fraude.',
    tempo: 8,
    blocos: [
      { t: 'compara', a: { titulo: 'FRAUDE', itens: ['Ato INTENCIONAL', 'Informação contábil fraudulenta (ex.: vendas fictícias)', 'Apropriação indébita de ativos (desvio)'] }, b: { titulo: 'ERRO', itens: ['Ato NÃO intencional', 'Ex.: lançamento na conta errada, cálculo equivocado'] } },
      { t: 'lista', itens: ['Responsabilidade **primária** pela prevenção e detecção: **governança e administração**.', 'O auditor busca segurança razoável e mantém ceticismo durante todo o trabalho.', 'Ao identificar fraude: comunicar tempestivamente ao nível apropriado da administração.', 'Se envolver a administração, empregados com papel relevante no controle interno ou causar distorção relevante: comunicar aos **responsáveis pela governança** (ex.: conselho de administração).', 'Pode ser necessário comunicar autoridades reguladoras, conforme a lei.'] },
      { t: 'pegadinha', x: 'Denúncia anônima à polícia ou renúncia imediata não são a primeira resposta prevista. A comunicação à governança, sim.' },
    ],
    cards: [
      ['Diferença entre fraude e erro', 'Fraude é intencional; erro não.'],
      ['Responsabilidade primária por prevenir fraude', 'Governança e administração da entidade.'],
    ],
    questoes: [
      {
        enunciado: 'Um auditor constatou que um funcionário do setor financeiro registrou vendas fictícias para inflar as receitas, distorcendo relevantemente o resultado. Frente à gravidade, segundo a norma que trata de fraude, o auditor deve',
        alternativas: ['procurar ajuda de especialistas.', 'renunciar ao trabalho.', 'fazer denúncia anônima à Polícia Federal.', 'relatar aos responsáveis pela governança, como o Conselho de Administração.'],
        correta: 3,
        comentario: 'Fraude que causa distorção relevante deve ser comunicada tempestivamente aos responsáveis pela governança.',
      },
    ],
  },
  {
    id: 'au-relatorio',
    titulo: 'Relatório do auditor: opiniões, ênfase e outros assuntos',
    resumo: 'Ressalva, adversa, abstenção e quando usar ênfase.',
    tempo: 12,
    blocos: [
      { t: 'tabela', cab: ['Natureza do problema', 'Relevante, mas NÃO generalizado', 'Relevante E generalizado'], linhas: [['Demonstrações com distorção', 'Opinião COM RESSALVA', 'Opinião ADVERSA'], ['Não conseguiu evidência suficiente', 'Opinião COM RESSALVA', 'ABSTENÇÃO de opinião']] },
      { t: 'p', x: 'Sem problemas relevantes → **opinião não modificada** (sem ressalva).' },
      { t: 'compara', a: { titulo: 'Parágrafo de ÊNFASE (TA 706)', itens: ['Assunto JÁ apresentado/divulgado corretamente nas demonstrações', 'De importância fundamental para o entendimento', 'NÃO modifica a opinião', 'Ex.: adesão a refinanciamento de tributos, catástrofe relevante'] }, b: { titulo: 'Parágrafo de OUTROS ASSUNTOS', itens: ['Assunto NÃO apresentado nas demonstrações', 'Relevante para entender a auditoria ou o relatório', 'Ex.: demonstrações do ano anterior auditadas por outro auditor'] } },
      { t: 'h', x: 'Continuidade operacional (TA 570)' },
      { t: 'tabela', cab: ['Situação', 'Relatório'], linhas: [['Incerteza relevante ADEQUADAMENTE divulgada', 'Opinião não modificada + seção chamando atenção para a incerteza (a FGV tem tratado como parágrafo de ênfase)'], ['Incerteza relevante NÃO divulgada adequadamente', 'Ressalva ou adversa']] },
      { t: 'lista', itens: ['**Principais Assuntos de Auditoria (PAA)** (TA 701): obrigatórios para companhias abertas.', 'Ao prever opinião modificada (TA 705), o auditor comunica antes aos responsáveis pela governança, para que possam fornecer informações e explicações adicionais.'] },
      { t: 'pegadinha', x: 'Prejuízo grande ou passivo circulante maior que o ativo NÃO geram, por si sós, opinião adversa ou abstenção. Se tudo estiver divulgado, a opinião continua não modificada.' },
    ],
    cards: [
      ['Distorção relevante e generalizada', 'Opinião adversa.'],
      ['Falta de evidência com efeito relevante e generalizado', 'Abstenção de opinião.'],
      ['Parágrafo de ênfase modifica a opinião?', 'Não.'],
      ['Comunicação prévia de opinião modificada (TA 705)', 'Permite à governança fornecer informações e explicações adicionais.'],
    ],
    questoes: [
      {
        enunciado: 'Uma empresa aderiu a um programa de refinanciamento de tributos, fato apropriadamente divulgado nas demonstrações. O auditor julgou o assunto de importância fundamental para o entendimento dos usuários. Ele incluirá no relatório',
        alternativas: ['uma ressalva.', 'um fato relevante.', 'um parágrafo de ênfase.', 'um parágrafo de outros assuntos.'],
        correta: 2,
        comentario: 'Assunto corretamente divulgado e fundamental para o entendimento → ênfase, sem modificar a opinião.',
      },
      {
        enunciado: 'O auditor concluiu que as demonstrações contêm distorções relevantes e generalizadas. A opinião adequada é',
        alternativas: ['com ressalva.', 'adversa.', 'abstenção de opinião.', 'não modificada com parágrafo de ênfase.'],
        correta: 1,
        comentario: 'Distorção relevante e generalizada → opinião adversa.',
      },
      {
        enunciado: 'A companhia teve prejuízo relevante e passivo circulante superior ao ativo circulante, indicando incerteza relevante sobre a continuidade. Tudo está adequadamente divulgado em nota explicativa, inclusive os planos da administração. O relatório deve conter',
        alternativas: ['opinião com ressalva, pela deterioração financeira.', 'opinião adversa, pelo prejuízo.', 'abstenção de opinião, pela incerteza.', 'opinião não modificada, chamando a atenção para a nota que descreve a incerteza sobre a continuidade.'],
        correta: 3,
        comentario: 'Com divulgação adequada, a opinião não é modificada; o auditor chama a atenção para a incerteza (abordagem cobrada pela FGV como parágrafo de ênfase).',
      },
    ],
  },
]

export const pericia = [
  {
    id: 'pe-conceito',
    titulo: 'Perícia contábil: conceito e tipos',
    resumo: 'NBC TP 01, objetivo, competência e planejamento.',
    tempo: 8,
    blocos: [
      { t: 'formula', titulo: 'Perícia contábil (NBC TP 01)', f: 'Conjunto de procedimentos técnico-científicos destinados a levar à instância decisória elementos de PROVA necessários a subsidiar a justa solução do litígio ou constatação de fato, mediante laudo e/ou parecer.', legenda: 'Não estabelece culpa: fornece prova técnica.' },
      { t: 'tabela', cab: ['Tipo', 'Onde ocorre'], linhas: [['Judicial', 'Determinada pelo juiz, dentro de um processo'], ['Extrajudicial', 'Fora do Judiciário, por vontade das partes'], ['Arbitral', 'No juízo arbitral'], ['Oficial / estatal', 'Exercida por órgãos do Estado']] },
      { t: 'lista', itens: ['É de competência exclusiva de **contador** em situação regular no CRC.', 'Laudo e parecer têm por **limite o objeto** da perícia deferida ou contratada.', 'Planejamento: etapa em que o perito estabelece as **diretrizes e a metodologia**.', 'Procedimentos: exame, vistoria, indagação, investigação, arbitramento, mensuração, avaliação e certificação.', 'Respostas aos quesitos: objetivas, completas e não lacônicas.'] },
      { t: 'pegadinha', x: 'Profissional de "notório conhecimento" sem registro de contador NÃO pode fazer perícia contábil.' },
    ],
    cards: [
      ['Objetivo da perícia contábil', 'Fornecer elementos de prova para a justa solução do litígio.'],
      ['Quem pode fazer perícia contábil?', 'Somente contador em situação regular no CRC.'],
      ['Limite do laudo e do parecer', 'O objeto da perícia deferida ou contratada.'],
    ],
    questoes: [
      {
        enunciado: 'De acordo com a NBC TP 01, o principal objetivo da perícia contábil, judicial ou extrajudicial, é',
        alternativas: ['avaliar o desempenho financeiro das empresas.', 'fornecer elementos de prova necessários para subsidiar a justa solução do litígio.', 'estabelecer a culpa das partes.', 'emitir pareceres para auditoria interna.'],
        correta: 1,
        comentario: 'A perícia fornece prova técnica; quem decide é a instância decisória.',
      },
      {
        enunciado: 'Considerando a NBC TP 01, avalie:\nI. A perícia contábil leva à instância decisória elementos de prova por meio de laudo e/ou parecer.\nII. O laudo e o parecer não têm por limite o objeto da perícia.\nIII. A perícia contábil pode ser realizada por profissional de notório conhecimento, mesmo sem registro de contador.\nIV. O planejamento é a etapa em que o perito estabelece diretrizes e metodologia.\nEstão corretas apenas',
        alternativas: ['I e II.', 'I e III.', 'II e III.', 'I e IV.'],
        correta: 3,
        comentario: 'II é falsa (o limite é o objeto) e III é falsa (exclusividade do contador regular).',
      },
    ],
  },
  {
    id: 'pe-perito',
    titulo: 'O perito: nomeação, impedimento, prazos e honorários',
    resumo: 'Perito do juízo × assistente técnico e o CPC.',
    tempo: 10,
    blocos: [
      { t: 'compara', a: { titulo: 'PERITO DO JUÍZO', itens: ['Nomeado pelo juiz', 'Sujeito a impedimento e suspeição', 'Elabora o LAUDO pericial', 'Deve ser imparcial'] }, b: { titulo: 'ASSISTENTE TÉCNICO', itens: ['Indicado e contratado pela parte', 'De confiança da parte (não se sujeita a impedimento/suspeição)', 'Elabora o PARECER pericial', 'Pode concordar ou discordar do laudo'] } },
      { t: 'tabela', cab: ['Prazo no CPC/2015', 'Regra'], linhas: [['Partes após nomeação (art. 465)', '15 dias para arguir impedimento/suspeição, indicar assistente e apresentar quesitos'], ['Perito após nomeação', '5 dias para proposta de honorários, currículo e contatos'], ['Prorrogação do laudo (art. 476)', 'O juiz PODE conceder, por uma vez, prorrogação pela METADE do prazo original, por motivo justificado'], ['Entrega do laudo', 'Pelo menos 20 dias antes da audiência de instrução']] },
      { t: 'lista', itens: ['Havendo impedimento ou suspeição, o perito deve declarar e se afastar — não pode continuar com consentimento das partes.', 'Honorários consideram relevância, vulto, risco, complexidade, horas estimadas, pessoal técnico, prazo, entre outros.', 'Perito que presta informações inverídicas responde pelos prejuízos e pode ficar inabilitado por 2 a 5 anos (art. 158 do CPC).'] },
      { t: 'exemplo', titulo: 'Prazo de 30 dias úteis inviável', linhas: ['Metade de 30 = 15 dias úteis.', 'O juiz PODERÁ (não "deverá") conceder 15 dias úteis, por uma vez, com motivo justificado.'] },
      { t: 'pegadinha', x: 'A prorrogação é FACULDADE do juiz ("poderá") e corresponde à METADE do prazo original.' },
    ],
    cards: [
      ['Perito do juízo × assistente técnico', 'Perito: nomeado pelo juiz, laudo. Assistente: indicado pela parte, parecer.'],
      ['Prorrogação do prazo do laudo (CPC)', 'Pode ser concedida uma vez, pela metade do prazo original.'],
      ['Prazo das partes após a nomeação', '15 dias (impedimento, assistente, quesitos).'],
    ],
    questoes: [
      {
        enunciado: 'O juiz fixou 30 dias úteis para entrega do laudo. Por dificuldades técnicas, o perito pediu prorrogação. Pelo CPC/2015, o juiz',
        alternativas: ['poderá conceder, por uma vez, mais 30 dias úteis, com motivo justificado.', 'deverá conceder, por uma vez, mais 15 dias úteis, com motivo justificado.', 'deverá conceder, por uma vez, mais 30 dias úteis.', 'poderá conceder, por uma vez, mais 15 dias úteis, com motivo justificado.'],
        correta: 3,
        comentario: 'Art. 476: o juiz poderá conceder, por uma vez, prorrogação pela metade do prazo originalmente fixado.',
      },
    ],
  },
  {
    id: 'pe-laudo',
    titulo: 'Laudo e parecer pericial',
    resumo: 'Estrutura mínima e o que o assistente não pode fazer.',
    tempo: 9,
    blocos: [
      { t: 'p', x: 'Concluídos os trabalhos, o **perito** apresenta o **laudo pericial contábil** e o **assistente técnico** oferece o **parecer pericial contábil**, nos prazos legais ou contratuais.' },
      { t: 'passos', titulo: 'Estrutura mínima do laudo (NBC TP 01)', itens: ['Identificação do processo e das partes.', 'Síntese do objeto e do objetivo da perícia.', 'Resumo dos autos / síntese do caso.', 'Fundamentação: método científico adotado e análise técnica e/ou científica.', 'Relato das diligências.', 'Transcrição dos quesitos e respostas.', 'Conclusão.', 'Anexos/apêndices, se houver.', 'Assinatura do perito com número de registro no CRC.'] },
      { t: 'lista', itens: ['O assistente técnico **não pode validar, ratificar ou subscrever** laudo feito por leigo ou profissional de outra área: deve oferecer seu próprio parecer.', 'Quem assina o laudo em conjunto assume responsabilidade solidária pelo documento.', 'Parecer pode analisar, comentar, concordar ou contestar o laudo — mas não julga a conduta pessoal do perito.'] },
      { t: 'pegadinha', x: 'Cronograma das diligências, ata de reuniões e contrato de prestação de serviços NÃO são elementos obrigatórios da estrutura mínima do laudo. A fundamentação é.' },
    ],
    cards: [
      ['Quem emite o laudo? E o parecer?', 'Laudo: perito. Parecer: assistente técnico.'],
      ['Assistente pode subscrever laudo de outra área?', 'Não. Deve oferecer seu próprio parecer.'],
      ['Elemento obrigatório frequentemente esquecido', 'Fundamentação (método científico e análise técnica).'],
    ],
    questoes: [
      {
        enunciado: 'Uma perita estruturou seu laudo com: identificação das partes; síntese do caso; síntese do objeto e objetivo; relato das diligências; quesitos e respostas; assinatura com número do CRC. A parte contrária apontou falta de elemento obrigatório da NBC TP 01. O elemento omitido foi',
        alternativas: ['o cronograma das diligências.', 'a fundamentação, com o método científico adotado e a análise técnica realizada.', 'a ata das reuniões com os assistentes.', 'o contrato de prestação de serviços.'],
        correta: 1,
        comentario: 'A fundamentação (metodologia e análise técnica) é parte da estrutura mínima.',
      },
      {
        enunciado: 'A avaliação de imóveis de uma perícia foi feita só por engenheiro, e o assistente técnico pretende subscrever esse laudo para validá-lo. Pela NBC TP 01, essa conduta é',
        alternativas: ['lícita, se declarar que responde só pela parte contábil.', 'lícita, se o objeto for multidisciplinar.', 'vedada: o assistente não pode validar laudo de profissional de outra área e deve oferecer seu próprio parecer.', 'vedada apenas antes da homologação judicial.'],
        correta: 2,
        comentario: 'É vedado ao assistente subscrever laudo de leigo ou de outra área.',
      },
    ],
  },
  {
    id: 'pe-haveres',
    titulo: 'Apuração de haveres',
    resumo: 'Quanto recebe o sócio que sai.',
    tempo: 9,
    blocos: [
      { t: 'p', x: 'Na **dissolução parcial** (retirada, exclusão ou falecimento de sócio), o perito apura quanto vale a parte do sócio. Usa-se o **balanço de determinação** (ou especial), com ativos e passivos a **valor de mercado** na data-base (ITP 01).' },
      { t: 'passos', titulo: 'Roteiro do cálculo', itens: ['Patrimônio a mercado = ativos a mercado − passivos.', 'Some intangíveis/goodwill se o contrato social mandar.', 'Aplique ajustes contratuais (ex.: deságio).', 'Multiplique pela participação do sócio.', 'Compense débitos do sócio com a sociedade.'] },
      { t: 'exemplo', titulo: 'Sócio com 20% sai da sociedade', linhas: ['Ativos a mercado 5.000.000 − passivos 2.000.000 = 3.000.000.', '+ goodwill 600.000 = 3.600.000.', '− deságio contratual de 5% = 3.420.000.', 'Haveres = 20% × 3.420.000 = 684.000.', '− empréstimo do sócio com a empresa 84.000 = 600.000 a receber.'] },
      { t: 'pegadinha', x: 'Dívida do sócio com a empresa é SUBTRAÍDA dos haveres, não somada.' },
    ],
    cards: [['Base da apuração de haveres', 'Balanço de determinação, com ativos e passivos a valor de mercado.']],
    questoes: [
      {
        enunciado: 'Uma LTDA tem ativos a valor de mercado de R$ 5.000.000,00 e passivos de R$ 2.000.000,00. O contrato manda incluir o goodwill, avaliado em R$ 600.000,00, e aplicar deságio de 5% sobre o total. Um sócio com 20% se retira e deve R$ 84.000,00 à sociedade. O valor líquido a receber é',
        alternativas: ['R$ 684.000,00.', 'R$ 600.000,00.', 'R$ 720.000,00.', 'R$ 768.000,00.'],
        correta: 1,
        comentario: '(3.000.000 + 600.000) × 95% = 3.420.000 × 20% = 684.000 − 84.000 = 600.000. A opção D somou a dívida em vez de subtrair.',
      },
    ],
  },
  {
    id: 'pe-calculos',
    titulo: 'Cálculos periciais: trabalhista e bancário',
    resumo: 'Férias na rescisão e juros em contratos.',
    tempo: 10,
    blocos: [
      { t: 'h', x: 'Férias na rescisão' },
      { t: 'passos', titulo: 'Roteiro', itens: ['Conte os períodos aquisitivos completos (12 meses = 30 dias de férias).', 'Some as proporcionais: 2,5 dias por mês do período incompleto (fração ≥ 15 dias conta como mês).', 'Desconte os dias já gozados.', 'Valor = dias × (salário ÷ 30), acrescido de 1/3.'] },
      { t: 'exemplo', titulo: 'Admitido em 01/02/X1, desligado em 31/05/X3, salário R$ 3.000, gozou 20 dias', linhas: ['Dois períodos completos = 60 dias + 4 meses proporcionais = 10 dias → 70 dias.', '70 − 20 gozados = 50 dias.', '50 × 100 = 5.000 + 1/3 = 6.666,67.'] },
      { t: 'h', x: 'Contratos bancários' },
      { t: 'lista', itens: ['Perícia verifica: taxa contratada × aplicada, capitalização de juros (simples × compostos), sistema de amortização (Price, SAC), encargos de mora.', 'Desapropriação: juros compensatórios (pela perda da posse) e moratórios (pelo atraso no pagamento).', 'Condomínio: conciliação bancária, fundo de reserva e inadimplência.'] },
      { t: 'pegadinha', x: 'Na Price, a parcela fixa já embute juros compostos: comparar com juros simples gera diferença — e é isso que a perícia mede.' },
    ],
    cards: [['Férias proporcionais por mês', '2,5 dias (30 ÷ 12), mais 1/3 no pagamento.']],
    questoes: [
      {
        enunciado: 'Um empregado admitido em 01/02/X1 foi desligado em 31/05/X3, com salário de R$ 3.000,00. No contrato, gozou 20 dias de férias. Desconsiderando a projeção do aviso prévio e usando meses de 30 dias, o saldo de férias com 1/3 é',
        alternativas: ['R$ 5.000,00.', 'R$ 6.666,67.', 'R$ 8.000,00.', 'R$ 4.000,00.'],
        correta: 1,
        comentario: '70 dias de direito − 20 gozados = 50 dias × R$ 100 = 5.000 + 1/3 = 6.666,67.',
      },
    ],
  },
]
