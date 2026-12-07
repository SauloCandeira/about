# Contexto pessoal: Saulo Candeira

Documento-base para a landing page / portfólio. É a **fonte única da verdade** para textos do site, currículo, LinkedIn e materiais de divulgação.

> **Regra:** só fatos reais. Usar exatamente o que está aqui; nunca inventar números, ferramentas ou experiência.
>
> **Legenda:** ❓ = lacuna que só o Saulo pode preencher. ⚠️ = conflito ou ponto a confirmar.
>
> **Fontes:** perfil enviado pelo Saulo (dez/2026), TCC de Agrimensura (PDF, nov/2026), currículos antigos em `src/assets/` (2024) e textos do site.

---

## 1. Resumo

- **Nome:** Saulo Luiz Silva Candeira (nome público: Saulo Candeira), brasileiro, 27 anos.
- **Local:** Valparaíso de Goiás, ao lado de Brasília. Fuso GMT-3, disponível também no horário dos EUA.
- **Profissão:** Desenvolvedor Full Stack, cerca de 6 anos de experiência (incluindo estágios). Hoje 100% remoto na G4F.
- **Inglês:** intermediário. Lê e escreve muito bem; a conversação melhora a cada dia.
- **Objetivo de carreira:** crescer como engenheiro em software, dados e IA, em produtos com usuários reais, numa posição de longo prazo com um time dos EUA.
- **Jeito de trabalhar:** mão na massa. Gosta de testar e ver resultado real.

---

## 2. Contato e presença online

| Canal | Valor | Status |
|---|---|---|
| Site | https://saulocandeira.com.br | ✅ |
| GitHub | https://github.com/SauloCandeira | ✅ |
| LinkedIn | https://www.linkedin.com/in/saulocandeira | ❓ confirmar URL |
| WhatsApp / telefone | +55 (61) 98137-4279 | ❓ confirmar se é o número comercial |
| E-mail | saulocandeira@hotmail.com | ❓ manter ou criar contato@saulocandeira.com.br? |

---

## 3. Experiência profissional

### G4F — Desenvolvedor Full Stack (dez/2024 – atual)
- Sistemas para o governo brasileiro. C#, .NET, Angular, PHP, PostgreSQL, SQL Server; apps mobile com Ionic.
- Scrum, code review, pull requests pequenos, feedback cedo.
- Migrou um sistema PHP legado para PHP 8 (concluído).
- Otimizou consultas e relatórios lentos; criou novos relatórios SQL.
- Dados pessoais sensíveis todos os dias: campos criptografados, políticas de acesso, nenhum dado pessoal em logs.

### Condomínio Dedicado — Programador Full Stack (jun/2021 – jan/2025)
- Promovido de estagiário de suporte de TI a desenvolvedor; cerca de 3 anos como desenvolvedor. **Nunca usar "júnior" nos textos (só os PDFs dos currículos mantêm).**
- Experiência principal: PHP e Laravel (~3 anos). APIs REST e microsserviços na AWS com Laravel, PostgreSQL e Node.js.
- Sistema de controle de acesso para condomínios: uma API Laravel alimentava web e mobile; serviços no servidor de cada cliente enviavam eventos de acesso à API; a API os colocava numa fila AWS SQS; uma função Lambda lia a fila e enviava notificações aos usuários. Atuou principalmente na API e no sistema de sincronização.
- Integrou um leitor de acesso que usa a foto da pessoa: novo fluxo quando o servidor do cliente usava esse equipamento, com a mesma foto sincronizada em todos os sistemas, a partir do servidor do cliente ou da web.
- Redesenhou um sistema com visual moderno: protótipo no Figma com o designer, depois desenvolvido do zero; escolheu as tecnologias e conduziu todo o processo.
- Incidente em produção: serviços pararam porque a instância AWS parou; depurou as causas; a correção foi escalar banco e servidor.
- Autenticação por token no Laravel; rotas sensíveis protegidas por policies.
- Front-end web em React; app React Native da empresa (iOS e Android, TypeScript) consumindo a API Laravel.
- Testes: alguns em PHPUnit; fluxos principais testados com cuidado antes de cada release. **Nunca afirmar uma suíte automatizada grande.**

### CGDF — Estagiário de TI (out/2019 – set/2021)
- Dashboards com Python e SQL Server; suporte de TI.

---

## 4. Produtos e projetos próprios

Construídos sozinho, com agentes de IA para código; o Saulo cuida do design, da revisão e do deploy.

### PlanetGeo (produto próprio)
- Georreferenciamento e análise ambiental de imóveis rurais com drone, satélite e IA. Projetado e construído sozinho, da ideia à produção.
- Licenciou uma versão para uma consultoria ambiental (**KL Ambiental**), que usa em produção no próprio servidor. A equipe pergunta no ChatGPT ou no Claude (por um plugin MCP que o Saulo construiu) e recebe mapas ambientais e análise de sobreposição fundiária (CAR x SIGEF).
- Antes, um mapa levava horas de trabalho manual; agora leva minutos.
- Versão própria em evolução: sobreposição com bases públicas (CAR, SIGEF, IBGE, desmatamento, áreas protegidas), indicadores de cerca e uso do solo com imagens Sentinel-2, perímetros a partir de pontos GPS e CAD (DXF).
- Python, Flask, FastAPI, PyQGIS, GDAL, Docker.
- ⚠️ Dados, mapas e marca da KL Ambiental pertencem a ela. Nunca divulgar dados ou detalhes do cliente além disto.

### OrkestrAI
- Plataforma de ciência de dados e IA agêntica (projeto de pesquisa em nível de mestrado).
- Grafo de conhecimento em Neo4j (~53 mil nós, ~112 mil relações) com busca híbrida (vetorial + texto completo em português + grafo) para RAG; workflows com LangGraph.
- Python, FastAPI, pytest, Docker, GitHub Actions (deploy automático).

### Rola Depois
- App de estudos para concursos públicos. 4.500 questões ligadas a 48.000 dispositivos legais e ao edital.
- Flutter, NestJS, Prisma, PostgreSQL, admin em React, Python/DuckDB para dados.

### Infraestrutura
- Mantém a própria VPS Linux (Docker Compose, Nginx como proxy reverso com SSL, PostgreSQL compartilhado, CI/CD, limites de recursos, monitoramento).
- Configurou o servidor dedicado do cliente para o PlanetGeo (chaves SSH, hardening, Docker, proxy reverso).

### Hobby (nunca negócio ou trabalho pago)
- Rastreador de gado com ESP32 e sensores LoRa.

### Projetos que estão no site hoje
| Projeto | No site | Situação |
|---|---|---|
| HKTEC | "Software as a Service", link para `como-criar-um-website-v2` | ❓ ainda existe? |
| IHK | "Plataforma de Crowdfunding", link `example.com` | ❓ remover ou detalhar |
| Orange Eletrics | "Mobilidade", link `example.com` | ❓ remover ou detalhar |

---

## 5. Histórias curtas (formato STAR)

Versões completas em `stories.md` (❓ arquivo ainda não está no repo).

- **Bug de memória (OrkestrAI):** 52 mil embeddings estouravam a memória; lote reduzido de 128 para 16 e o job foi para um container próprio. Todos os vetores em ~55 minutos, sem afetar o site.
- **Validação de dados (PlanetGeo):** valores de índice de satélite acima de 1 eram fisicamente impossíveis; causa rastreada até um offset de reflectância errado e corrigida antes de mostrar qualquer resultado.
- **Menor privilégio (OrkestrAI):** usuário de banco somente leitura limitado a 7 tabelas; segredos só no ambiente do servidor.
- **Do produto ao cliente (PlanetGeo):** da ideia ao produto, licenciado a um cliente pagante, implantado no servidor dele, conectado ao ChatGPT e ao Claude via MCP.
- **Legado (G4F):** migração para PHP 8 em passos pequenos, produção estável.
- **Integração de leitor (Condomínio Dedicado):** novo fluxo para leitor de acesso por foto, mesma foto sincronizada em todos os sistemas.
- **Redesign (Condomínio Dedicado):** protótipo no Figma com o designer, depois construído do zero; escolheu a stack.
- **Incidente AWS (Condomínio Dedicado):** instância parou, causas depuradas, banco e servidor escalados.

---

## 6. Habilidades

- **Linguagens:** Python (favorita), PHP, C#, TypeScript, JavaScript, SQL.
- **Anos (usar só estes números):** PHP/Laravel ~3 (Condomínio Dedicado) + PHP na G4F hoje; React Native ~3; Python ~2.
- **Back-end:** Laravel, .NET, FastAPI, Flask, NestJS, Node.js.
- **Front / mobile:** React, React Native, Expo (projetos pessoais), Angular, Ionic, Flutter.
- **Dados e IA:** LLMs, RAG, embeddings, agentes de IA (LangGraph), MCP, Neo4j, pandas, ETL, BI.
- **Geo:** QGIS/PyQGIS, GDAL, Sentinel-2, NDVI, WebODM, AutoCAD (planta), fotogrametria com drone.
- **Infra:** AWS (SQS, Lambda), Docker, CI/CD, GitHub Actions, Nginx, Linux, PHPUnit, pytest.
- **Maker:** eletrônica (ESP32, LoRa, placas próprias), impressão 3D (FDM e resina), drones, pequenos trabalhos em metal.

### Como usa IA
- Claude Code e LLMs todos os dias: planejar, codar, testar, revisar, refatorar, documentar.
- Saída de IA é rascunho: lê cada mudança, roda os testes, escreve testes antes para lógica crítica, confere consultas, segurança e acesso a dados. Pull requests pequenos.
- Constrói produtos de IA (RAG, agentes, MCP), então sabe onde LLMs falham.

### Como responde a lacunas (começar pelo que fez ou como faria; nunca "não tenho")
- **Expo:** sim, em projetos pessoais; EAS/OTA: estudando, nunca afirmar produção.
- **Fintech:** na G4F, sistemas de governo com dados pessoais sensíveis; segurança é rotina.
- **Modernização:** um módulo por vez, testes em volta primeiro, feature flags, medir antes e depois.
- **Performance:** logs/EXPLAIN, índices, evitar N+1 (eager loading), filas para trabalho pesado, cache, medir de novo.
- **Integrações:** timeouts, retries com fila, chaves de idempotência, log de cada chamada, feature flags.
- **Segurança:** policies/gates do Laravel, Sanctum/Passport, campos criptografados, segredos em env/Secrets Manager, menor privilégio, nenhum dado pessoal em logs.

---

## 7. Formação

Fonte: currículos 2027 (PT e EN), confirmados um contra o outro.

| Curso | Instituição | Período | Status |
|---|---|---|---|
| Bacharelado em Engenharia de Software | UniFCV | 2026–2028 | Cursando |
| Tecnólogo em Análise e Desenvolvimento de Sistemas | Universidade Positivo | 2022–2024 | Concluído |
| Tecnólogo em Gestão de Negócios Imobiliários | Estácio | 2019–2021 | Concluído |
| Pós-graduação em Engenharia de Dados e IA | Focus | 2026–2027 | Cursando |
| Pós-graduação em BI, Big Data e IA | Focus | 2026–2027 | Cursando |
| Pós-graduação em Engenharia de Software | Focus | 2022 | Concluída |
| Técnico em Eletrotécnica | CPET | 2027 | Previsto/cursando |
| Técnico em Agrimensura | CPET | 2025–2026 | TCC apresentado em 09/11/2026 |
| Técnico em Eletrônica | ETB – Escola Técnica de Brasília | 2024–2025 | Concluído |
| Técnico em Contabilidade | Senac | 2021–2022 | Concluído |
| Idiomas | — | — | Português nativo; inglês intermediário |

---|---|---|---|
| Bacharelado em Engenharia de Software | UniFCV | — | Em andamento |
| Tecnólogo em Análise e Desenvolvimento de Sistemas | Universidade Positivo | 2022–2024 | Concluído |
| Pós-graduação em Engenharia de Software | Universidade Focus | 2022 | Concluída |
| Pós-graduação em Engenharia de Dados e IA | ❓ | — | Em andamento |
| Pós-graduação em BI, Big Data e IA | ❓ | — | Em andamento |
| Técnico em Agrimensura | Centro de Profissionalização e Educação Técnica (CPET), Brasília | TCC apresentado em 09/11/2026 | Em andamento ❓ diploma já saiu? |
| Técnico em Eletrônica | ETB – Escola Técnica de Brasília | 2024–2025 | ❓ concluído? |
| Técnico em Contabilidade | Senac | 2021–2022 | Concluído |
| Tecnólogo em Gestão de Negócios Imobiliários | Estácio de Sá | 2019–2021 | ⚠️ está no currículo de 2024, mas não no perfil novo. Manter no site? |
| Inglês | CILT | 2022–2024 | Nível atual: intermediário |

---

## 8. TCC

**Único TCC:** Técnico em Agrimensura (CPET, Brasília, 2026).

**Título:** *Fotogrametria com drone de baixo custo e GPS de navegação no levantamento preliminar de pequena propriedade rural: estudo de caso da Chácara 1-A*

- **Orientação:** Adriana Morais (orientadora) e Marcia Cristiane (coorientadora). Apresentado em 9 de novembro de 2026.
- **Objetivo:** avaliar o uso de um drone DJI Mini 2, de um GPS Garmin eTrex 20 e de ferramentas de geoprocessamento para representar a Chácara 1-A, em Santo Antônio do Descoberto (GO).
- **Método:** análise da planta no AutoCAD, sobreposição do desenho à imagem de satélite no QGIS, polígono de planejamento para o campo; 5 pontos coletados com o eTrex 20 e 170 fotos aéreas em diferentes alturas; processamento no WebODM gerando 3 ortomosaicos (~35 m, ~60 m e conjunto misto), georreferenciados só pelo GPS do drone.
- **Resultados:**
  - A conferência da planta mostrou que o limite superior anotado como 133,85 m mede 123,94 m no traçado; área desenhada de 5.430,27 m², 0,09% menor que a área escrita.
  - No ortomosaico de 60 m (2,13 cm/pixel), os 5 alvos ficaram a 1,51 m–3,12 m das coordenadas registradas.
  - O perímetro pelos pontos do eTrex deu 5.886,37 m²; a maior diferença em relação à planta veio da posição do alvo do canto noroeste.
- **Conclusão:** o fluxo serviu para planejamento e representação preliminar da propriedade, mas não comprovou precisão topográfica nem ganho com pontos de controle, porque os pontos do eTrex não entraram como GCPs no processamento. Avaliar a exatidão exige referências independentes e medições complementares.
- **Palavras-chave:** fotogrametria com drone, agrimensura, ortomosaico, Garmin eTrex 20, QGIS.
- **Ligação com o PlanetGeo:** o tema (drone, GPS, CAD, QGIS em imóveis rurais) é a mesma área do produto.
- ❓ Pode publicar o PDF no site (ex.: `public/tcc/agrimensura.pdf`)?

---

## 9. Pessoal (curto e leve)

- O home office também é um pequeno laboratório maker: duas impressoras 3D (uma FDM preta e uma de resina com tampa UV laranja), peças e ferramentas de eletrônica e um quadro branco com metas.
- Hobbies: eletrônica (ESP32, LoRa, placas próprias), impressão 3D, drones, consertar coisas, pequenos trabalhos em metal (fez a própria churrasqueira).
- Pet: um hamster.
- **Não abordar:** relacionamentos, religião, política, saúde.

---

## 10. Diagnóstico do repositório: o que está desatualizado ou falta

### Conteúdo
1. ✅ Resolvido neste PR: os currículos de 2024 em imagem foram trocados pelos PDFs de 2027 (`public/curriculo-saulo-candeira-pt.pdf` e `public/resume-saulo-candeira-en.pdf`); o botão "Currículo" abre o PDF do idioma escolhido.
2. Título e bio do site ("Desenvolvedor de Software e Eletrônica") não refletem o foco atual em software, dados, IA e geo.
3. Não existe seção de Formação nem de TCC no site.
4. Portfólio mostra HKTEC, IHK e Orange Eletrics (dois com links `example.com` e datas vencidas) e não mostra PlanetGeo, OrkestrAI nem Rola Depois.
5. Serviços listados (eletrônica, baterias, imobiliário, MCMV) podem não refletir o que o Saulo quer vender hoje.
6. Sem seção de contato além do botão de WhatsApp; rodapé fixo em "© 2024"; bloco `realEstate` duplicado nas traduções; logos de HKTEC e IHK possivelmente trocados.

### Técnico / SEO
7. `README.md` ainda é o template do Vite.
8. `index.html` sem meta description, Open Graph, schema.org `Person`, sitemap ou robots.txt; `lang="en"`.
9. Idioma padrão do site é inglês. O site é para BR e exterior: detectar o idioma do navegador (pt → PT, demais → EN).
10. Deploy usa `actions/checkout@v2`, `setup-node@v1` e Node 16 (descontinuado).
11. Componentes não usados com conteúdo fictício: `Courses`, `Marketplace`, `ProductCard`, `HeaderTwo`.
12. Botões de relatório em `ProjectDetails` só disparam `alert()`; navegação do header comentada; sem analytics.

---

## 11. Perguntas em aberto para o Saulo

**Decidido:** o site é para o público do Brasil e do exterior, em PT e EN, com os dois currículos.

1. O site diz Brasília; o perfil diz Valparaíso de Goiás. Usar "Brasília, DF" (como nos currículos)?
2. Manter os serviços imobiliários e de eletrônica no site?
3. Pode publicar o PDF do TCC e links do PlanetGeo, OrkestrAI e Rola Depois (site, demo, vídeo)?
4. HKTEC, IHK e Orange Eletrics: remover ou atualizar?

---

## 12. Currículos 2027 (PT e EN)

Arquivos: `public/curriculo-saulo-candeira-pt.pdf` e `public/resume-saulo-candeira-en.pdf`.

Os dois têm o mesmo conteúdo (contato, habilidades, experiência, projetos, formação, idiomas), com estas diferenças:

| Ponto | PT | EN |
|---|---|---|
| Objetivo no resumo | não tem | "Goal: to become a specialist in software, data and AI, building solutions that combine automation, IoT and artificial intelligence." |
| Local | Brasília, DF · (61) 98137-4279 | Brasília, Brazil · +55 61 98137-4279 |

Pontos que divergem do perfil (seção 1–6) e precisam de decisão:
- **Decidido:** os PDFs continuam com "Júnior"/"Junior" como estão. Em todo o resto (textos do site, LinkedIn, bio, materiais) o Saulo **não** se apresenta mais como júnior.
- Os currículos citam C++, LoRaWAN, Parquet e R, que não aparecem no perfil. São fatos do próprio Saulo, então valem para o site.
- Os currículos trazem Técnico em Eletrotécnica (CPET, 2027), que não está no perfil.
