# Rota CRC

App de estudo para o **exame do CFC** (banca FGV).

- **Trilha** estilo Duolingo: 15 unidades, 93 lições cobrindo todo o edital, com exemplos ilustrados (razonetes, balanços, lançamentos, DRE).
- **Raio-x das provas**: as 250 questões das edições 2024.2 a 2026.2 classificadas por disciplina e assunto, com link para os cadernos oficiais.
- **Banco de questões**: 161 questões estilo FGV comentadas, por disciplina → lição, com busca, treino aleatório, só inéditas e sessões que continuam de onde parou.
- **246 flashcards** com revisão espaçada por disciplina e **caderno de erros** com análise (por disciplina, por assunto, reincidentes).
- **Níveis e conquistas**: escada de carreira (Calouro → Contador registrado), 23 conquistas e tabela de XP.
- **Anotações por lição**, **tempo de estudo semanal** com meta e aviso de **reta final**.
- **Simulados** (10, 25, 50 questões com cronômetro de 4h, por disciplina ou só erros).
- **Desempenho** (projeção de nota pelo peso de cada disciplina) e **plano de estudos** até a prova-alvo.
- Modo escuro/claro, progresso salvo no navegador (exportar/importar em Plano → Ajustes).

## Rodar localmente

```bash
npm install
npm run dev
```

## Publicar na Vercel

Importe o repositório na Vercel. Ela detecta Vite sozinha (build `npm run build`, saída `dist`).

## Onde editar o conteúdo

- `src/data/exams.js` — raio-x das provas (adicione a 2026.3 aqui quando sair).
- `src/data/units/*.js` — lições, questões e flashcards.
