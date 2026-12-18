// Language switch (PT / EN).
//
// The pages are written in English. This script adds a PT | EN switch to the
// navigation and, in Portuguese, replaces each English text with its
// translation from the list below. The choice is remembered on the device; a
// first visit follows the browser's language.
//
// How a text is matched: its words, with spaces and line breaks collapsed.
//  - A plain text (a heading, a link, a label) is translated as plain text.
//  - A paragraph that mixes text with <strong>, <em>, <a>, <span> or <code> is
//    matched on its whole text, and its Portuguese is written as HTML, so the
//    bold words and links are kept.
// If you change an English text in a page, change its key here too: a text
// with no translation simply stays in English.
(function () {
  var STORE = "lang";

  var PT = new Map([
    // ---------- Shared: navigation, footer ----------
    [`Home`, `Início`],
    [`Portfolio`, `Portefólio`],
    [`Services`, `Serviços`],
    [`About`, `Sobre`],
    [`Contact`, `Contactos`],
    [`Suggestions`, `Sugestões`],
    [`Community`, `Comunidade`],
    [`Get a Quote`, `Pedir Orçamento`],
    [`© 2026 SrNando Company — Fernando Gonçalves. All rights reserved.`, `© 2026 SrNando Company — Fernando Gonçalves. Todos os direitos reservados.`],
    [`Lisbon, Portugal ·`, `Lisboa, Portugal ·`],
    [`Lisbon, Portugal`, `Lisboa, Portugal`],
    [`Name`, `Nome`],
    [`Skip to content`, `Saltar para o conteúdo`],

    // ---------- Home ----------
    [`SrNando Company | Full-Stack Web & SaaS Development`, `SrNando Company | Desenvolvimento Full-Stack Web e SaaS`],
    [`SrNando Company is the independent studio of Fernando Gonçalves, a full-stack developer building web apps and SaaS products with React and Supabase.`, `A SrNando Company é o estúdio independente de Fernando Gonçalves, programador full-stack que cria aplicações web e produtos SaaS com React e Supabase.`],
    [`Full-Stack Web & SaaS Development`, `Desenvolvimento <span class="nowrap">Full-Stack</span> Web e SaaS`],
    [`I'm Fernando Gonçalves, founder of SrNando Company. I build complete web applications and SaaS products — from the React interface to authentication, databases, payments and integrations.`, `Sou o Fernando Gonçalves, fundador da SrNando Company. Desenvolvo aplicações web e produtos SaaS completos — da interface em React à autenticação, bases de dados, pagamentos e integrações.`],
    [`Request a Quote`, `Pedir Orçamento`],
    [`View My Work`, `Ver o Meu Trabalho`],
    [`What I do`, `O que faço`],
    [`I take projects from idea to a working, deployed product — front end, back end and everything in between.`, `Levo projetos da ideia a um produto funcional e publicado — front-end, back-end e tudo o que fica pelo meio.`],
    [`Full-Stack Web Apps`, `Aplicações Web Full-Stack`],
    [`Fast, responsive React front ends backed by real databases, secure authentication and APIs.`, `Front-ends em React rápidos e responsivos, apoiados em bases de dados reais, autenticação segura e APIs.`],
    [`SaaS Products`, `Produtos SaaS`],
    [`User accounts, subscription payments, dashboards and per-user data — the full machinery a real product needs.`, `Contas de utilizador, pagamentos por subscrição, painéis e dados por utilizador — toda a engrenagem de que um produto real precisa.`],
    [`APIs, Integrations & AI`, `APIs, Integrações e IA`],
    [`Third-party API integrations, webhooks, serverless functions and LLM-powered features.`, `Integrações com APIs de terceiros, webhooks, funções serverless e funcionalidades com LLMs.`],
    [`Recent work`, `Trabalho recente`],
    [`I designed and built CriptoRadar, a crypto-tracking SaaS — with Supabase authentication, row-level security, subscription payments via signed webhooks, scheduled email alerts and an AI analysis feature. Built end to end, solo.`, `Desenhei e desenvolvi o <strong>CriptoRadar</strong>, um SaaS de acompanhamento de criptomoedas — com autenticação Supabase, segurança ao nível da linha, pagamentos por subscrição via webhooks assinados, alertas agendados por email e uma funcionalidade de análise com IA. Feito de ponta a ponta, sozinho.`],
    [`See the project`, `Ver o projeto`],

    // ---------- Services ----------
    [`Services | SrNando Company`, `Serviços | SrNando Company`],
    [`Flexible engagement models so we can pick the one that fits your project and budget:`, `Modelos de colaboração flexíveis, para escolhermos o que melhor se adapta ao seu projeto e orçamento:`],
    [`Turnkey Project`, `Projeto Chave na Mão`],
    [`A project with a limited, well-defined scope, delivered for a single fixed price — ideal for specific needs and quick deliveries.`, `Um projeto com âmbito limitado e bem definido, entregue por um preço fixo único — ideal para necessidades específicas e entregas rápidas.`],
    [`Fixed Price per Milestone`, `Preço Fixo por Etapa`],
    [`The project is split into milestones, each with its own scope and price, giving you clarity and predictable costs.`, `O projeto é dividido em etapas, cada uma com o seu âmbito e preço, o que lhe dá clareza e custos previsíveis.`],
    [`Time & Material`, `Tempo e Materiais`],
    [`Billing based on hours actually worked — total flexibility for evolving scope and continuous improvement.`, `Faturação com base nas horas efetivamente trabalhadas — total flexibilidade para um âmbito em evolução e melhoria contínua.`],
    [`Hybrid (Fixed MVP + T&M)`, `Híbrido (MVP Fixo + T&M)`],
    [`A fixed price to build the initial MVP, then hourly billing for adjustments, improvements and new features after approval.`, `Um preço fixo para construir o MVP inicial e, depois, faturação à hora para ajustes, melhorias e novas funcionalidades após aprovação.`],
    [`Monthly Retainer`, `Avença Mensal`],
    [`A monthly package of dedicated hours for maintenance, support and small improvements, with priority response.`, `Um pacote mensal de horas dedicadas para manutenção, suporte e pequenas melhorias, com resposta prioritária.`],

    // ---------- About ----------
    [`About | SrNando Company`, `Sobre | SrNando Company`],
    [`SrNando Company is the independent studio of Fernando Gonçalves, a full-stack developer based in Lisbon, Portugal. I build web applications and SaaS products end to end — front end, back end, database, payments and integrations.`, `A SrNando Company é o estúdio independente de <strong>Fernando Gonçalves</strong>, programador full-stack sediado em Lisboa, Portugal. Desenvolvo aplicações web e produtos SaaS de ponta a ponta — front-end, back-end, base de dados, pagamentos e integrações.`],
    [`I work mainly with React and Supabase, and I enjoy the parts of a product that actually make it work: secure authentication, payment flows, third-party integrations and automation.`, `Trabalho sobretudo com <strong>React</strong> e <strong>Supabase</strong>, e gosto das partes de um produto que o fazem realmente funcionar: autenticação segura, fluxos de pagamento, integrações com terceiros e automação.`],
    [`How I work`, `Como trabalho`],
    [`Clear scope first. Before writing code, we agree on what the project includes, a timeline and a price — no surprises.`, `<strong>Primeiro, um âmbito claro.</strong> Antes de escrever código, acordamos o que o projeto inclui, um prazo e um preço — sem surpresas.`],
    [`Honest communication. You always know where the project stands. I reply quickly and in plain language (English or Portuguese).`, `<strong>Comunicação honesta.</strong> Sabe sempre em que ponto está o projeto. Respondo depressa e numa linguagem simples (português ou inglês).`],
    [`Real, working software. I deliver products that are deployed and run in production, not just demos.`, `<strong>Software real e funcional.</strong> Entrego produtos publicados e a correr em produção, não apenas demonstrações.`],
    [`Who I am`, `Quem sou`],
    [`Founder & Developer`, `Fundador e Programador`],
    [`Full-stack developer. Lisbon, Portugal.`, `Programador full-stack. Lisboa, Portugal.`],

    // ---------- Portfolio ----------
    [`Portfolio | SrNando Company`, `Portefólio | SrNando Company`],
    [`Selected projects I designed and built end to end.`, `Projetos selecionados que desenhei e desenvolvi de ponta a ponta.`],
    [`CriptoRadar — Crypto-Tracking SaaS`, `CriptoRadar — SaaS de Acompanhamento de Criptomoedas`],
    [`A full-stack SaaS that tracks cryptocurrency prices in real time, with watchlists, price alerts and an AI market-analysis feature. Built solo: Supabase auth (email + Google OAuth) with row-level security, subscription payments via HMAC-verified webhooks, and a serverless Edge Function that emails alerts on a cron schedule.`, `Um SaaS full-stack que acompanha os preços das criptomoedas em tempo real, com listas de observação, alertas de preço e uma funcionalidade de análise de mercado com IA. Feito sozinho: autenticação Supabase (email + Google OAuth) com segurança ao nível da linha, pagamentos por subscrição via webhooks verificados com HMAC e uma Edge Function serverless que envia alertas por email segundo um agendamento cron.`],
    [`View live app →`, `Ver a aplicação →`],
    [`SummaryAI — AI Text Summarizer (Android)`, `SummaryAI — Resumidor de Texto com IA (Android)`],
    [`A native Android app that summarizes any text using AI. Pick a summary style (short, normal, detailed) and get the result in seconds. Built with Jetpack Compose and a Node.js/Express backend that calls an LLM (GPT-4o mini) through OpenRouter. The backend also has an audio-transcription endpoint, not yet used by the app.`, `Uma aplicação Android nativa que resume qualquer texto com IA. Escolha o estilo de resumo (curto, normal, detalhado) e obtenha o resultado em segundos. Feita com Jetpack Compose e um backend Node.js/Express que chama um LLM (GPT-4o mini) através do OpenRouter. O backend tem também um endpoint de transcrição de áudio, ainda não usado pela aplicação.`],
    [`Android app · demo available on request`, `Aplicação Android · demonstração disponível a pedido`],
    [`Aviation Fuel Calculator (iOS & Android)`, `Calculadora de Combustível de Aviação (iOS e Android)`],
    [`A cross-platform app for airline ground operations that reconciles aircraft fuel. It converts between pounds, gallons and litres using fuel density, computes the uplift across multiple tanks, and checks the discrepancy against fleet-specific tolerances (A320, B737, B777 and more) — with a step-by-step "fill helper" that shows every formula. Per-airline calculators (Delta, United, Air Canada…).`, `Uma aplicação multiplataforma para operações de terra de companhias aéreas que reconcilia o combustível das aeronaves. Converte entre libras, galões e litros usando a densidade do combustível, calcula o abastecimento em vários tanques e verifica a discrepância face às tolerâncias de cada frota (A320, B737, B777 e outras) — com um "assistente de abastecimento" passo a passo que mostra cada fórmula. Calculadoras por companhia aérea (Delta, United, Air Canada…).`],
    [`Cross-platform`, `Multiplataforma`],
    [`Mobile app · demo available on request`, `Aplicação móvel · demonstração disponível a pedido`],
    [`Accident Report — Incident Reporting System`, `Accident Report — Sistema de Registo de Incidentes`],
    [`A complete full-stack system for workplace incident reporting, running on web, Android and iOS from a single codebase. Users authenticate (JWT), create detailed reports with vehicles, employers, photo/document uploads and root-cause analysis, save drafts, view statistics, and export finished reports to DOCX/PDF. Backed by a Node/Express REST API and a MySQL database.`, `Um sistema full-stack completo para o registo de incidentes laborais, que corre na web, Android e iOS a partir de uma única base de código. Os utilizadores autenticam-se (JWT), criam relatórios detalhados com veículos, entidades empregadoras, envio de fotos/documentos e análise de causa raiz, guardam rascunhos, consultam estatísticas e exportam os relatórios finalizados para DOCX/PDF. Suportado por uma API REST em Node/Express e uma base de dados MySQL.`],
    [`JWT Auth`, `Autenticação JWT`],
    [`LLM / AI`, `LLM / IA`],
    [`View project details →`, `Ver detalhes do projeto →`],
    [`View live demo →`, `Ver demo ao vivo →`],
    [`Demo login: operator@demo.invalid · Demo-Accident-2026 (fictional data, reset nightly)`, `Login da demo: operator@demo.invalid · Demo-Accident-2026 (dados fictícios, repostos todas as noites)`],
    [`More soon`, `Mais em breve`],
    [`Your project here`, `O seu projeto aqui`],
    [`I'm currently taking on new web & SaaS projects. Have something in mind? Let's talk about it.`, `Estou a aceitar novos projetos web e SaaS. Tem algo em mente? Vamos falar sobre isso.`],
    [`Request a quote →`, `Pedir orçamento →`],

    // ---------- Get a Quote ----------
    [`Get a Quote | SrNando Company`, `Pedir Orçamento | SrNando Company`],
    [`Request a quote`, `Pedir um orçamento`],
    [`Tell me about your project and I'll get back to you with a firm quote and timeline — usually within a day.`, `Fale-me do seu projeto e respondo com um orçamento fechado e um prazo — normalmente no espaço de um dia.`],
    [`Project type`, `Tipo de projeto`],
    [`Basic website`, `Website básico`],
    [`Intermediate web app`, `Aplicação web intermédia`],
    [`Advanced / SaaS app`, `Aplicação avançada / SaaS`],
    [`Mobile app`, `Aplicação móvel`],
    [`Not sure yet`, `Ainda não sei`],
    [`Timeframe (months)`, `Prazo (meses)`],
    [`Features`, `Funcionalidades`],
    [`About / company page`, `Página Sobre / empresa`],
    [`Location / map`, `Localização / mapa`],
    [`Photo gallery`, `Galeria de fotos`],
    [`E-commerce`, `Loja online`],
    [`Admin / internal dashboard`, `Painel de administração / interno`],
    [`News / blog`, `Notícias / blog`],
    [`Social media integration`, `Integração com redes sociais`],
    [`Project details`, `Detalhes do projeto`],
    [`Describe what you need, your goals, and anything relevant…`, `Descreva o que precisa, os seus objetivos e tudo o que for relevante…`],
    [`Send request`, `Enviar pedido`],

    // ---------- Contact ----------
    [`Contact | SrNando Company`, `Contactos | SrNando Company`],
    [`Tell me about your project and I'll get back to you, usually within a day. Prefer to talk it through? Request a meeting.`, `Fale-me do seu projeto e respondo, normalmente no espaço de um dia. Prefere conversar? <a href="#meeting">Peça uma reunião</a>.`],
    [`Subject`, `Assunto`],
    [`Message`, `Mensagem`],
    [`Send message`, `Enviar mensagem`],
    [`Get in touch`, `Fale comigo`],
    [`📍 Lisbon, Portugal`, `📍 Lisboa, Portugal`],
    [`🕒 Available for remote work worldwide`, `🕒 Disponível para trabalho remoto em todo o mundo`],
    [`Request a meeting`, `Pedir uma reunião`],
    [`Meetings are video calls. Pick a day and a time that suit you and send the request. Nothing is booked yet: I review each request and reply by email, either with a calendar invite and the video link, or with another time if that one doesn't work.`, `As reuniões são por videochamada. Escolha o dia e a hora que lhe convêm e envie o pedido. Nada fica marcado de imediato: analiso cada pedido e respondo por email, com um convite de calendário e o link da videochamada, ou com outra hora se essa não for possível.`],
    [`Day`, `Dia`],
    [`Time (Lisbon)`, `Hora <span class="legend-note">(Lisboa)</span>`],
    [`How long?`, `Quanto tempo?`],
    [`What would you like to discuss?`, `Sobre o que gostaria de falar?`],
    [`A line or two is enough: the project, the problem, or the question…`, `Uma ou duas linhas chegam: o projeto, o problema ou a pergunta…`],
    [`Send meeting request`, `Enviar pedido de reunião`],
    [`The time is only held once I approve it. You'll get an email either way, usually within a day.`, `A hora só fica reservada depois de eu a aprovar. Recebe um email em qualquer dos casos, normalmente no espaço de um dia.`],

    // ---------- Community ----------
    [`Community | SrNando Company`, `Comunidade | SrNando Company`],
    [`Each project has its own Telegram community. Join to get updates, share feedback, request features and talk directly with me.`, `Cada projeto tem a sua própria comunidade no Telegram. Junte-se para receber novidades, dar feedback, pedir funcionalidades e falar diretamente comigo.`],
    [`Real-time crypto tracking, price alerts and AI market analysis. Updates, feature requests and crypto chat.`, `Acompanhamento de criptomoedas em tempo real, alertas de preço e análise de mercado com IA. Novidades, pedidos de funcionalidades e conversa sobre cripto.`],
    [`Join on Telegram →`, `Entrar no Telegram →`],
    [`AI text summarizer for Android. Tips, updates and feature ideas.`, `Resumidor de texto com IA para Android. Dicas, novidades e ideias de funcionalidades.`],
    [`Aviation Fuel Calculator`, `Calculadora de Combustível de Aviação`],
    [`Fuel reconciliation for airline ground ops. Suggest fleets, tolerances and improvements.`, `Reconciliação de combustível para operações de terra. Sugira frotas, tolerâncias e melhorias.`],
    [`Coming soon`, `Em breve`],
    [`Incident reporting on web & mobile. Feedback, updates and feature requests.`, `Registo de incidentes na web e no telemóvel. Feedback, novidades e pedidos de funcionalidades.`],
    [`Don't have Telegram yet? It's free — get it at telegram.org.`, `Ainda não tem Telegram? É gratuito — instale-o em <a href="https://telegram.org" target="_blank" rel="noopener">telegram.org</a>.`],

    // ---------- Suggestions ----------
    [`Suggestions | SrNando Company`, `Sugestões | SrNando Company`],
    [`Have an idea? Suggest a brand-new project, or a feature for one of my existing projects. I read every suggestion.`, `Tem uma ideia? Sugira um projeto totalmente novo ou uma funcionalidade para um dos meus projetos atuais. Leio todas as sugestões.`],
    [`Suggestion type`, `Tipo de sugestão`],
    [`New project idea`, `Ideia para um novo projeto`],
    [`Feature for an existing project`, `Funcionalidade para um projeto existente`],
    [`Which project?`, `Qual projeto?`],
    [`Your suggestion`, `A sua sugestão`],
    [`Describe your idea or the feature you'd like to see…`, `Descreva a sua ideia ou a funcionalidade que gostaria de ver…`],
    [`Name (optional)`, `Nome (opcional)`],
    [`Email (optional — if you'd like a reply)`, `Email (opcional — se quiser resposta)`],
    [`Send suggestion`, `Enviar sugestão`],

    // ---------- Accident Report: project details (technical.html) ----------
    [`Accident Report — Project Details | SrNando Company`, `Accident Report — Detalhes do Projeto | SrNando Company`],
    [`Technical overview and plain-language glossary of the technologies, architecture and engineering decisions behind SrNando Company's Accident Report platform — written for recruiters and clients.`, `Visão técnica e glossário em linguagem simples das tecnologias, arquitetura e decisões de engenharia por trás da plataforma Accident Report da SrNando Company — escrito para recrutadores e clientes.`],
    [`Portfolio · Accident Report`, `Portefólio · Accident Report`],
    [`What's under the hood — explained so anyone can follow`, `O que está por baixo do capô — explicado para qualquer pessoa perceber`],
    [`A guided tour of the architecture, technologies and engineering decisions behind Accident Report, a production-style incident-management platform I built end to end. Every term has a plain-language explanation and a pointer to where it is used in the real code.`, `Uma visita guiada à arquitetura, às tecnologias e às decisões de engenharia por trás do <strong>Accident Report</strong>, uma plataforma de gestão de incidentes de nível de produção que desenvolvi de ponta a ponta. Cada termo tem uma explicação em linguagem simples e uma indicação de onde é usado no código real.`],
    [`← Back to Portfolio`, `← Voltar ao Portefólio`],
    [`▶ Live demo`, `▶ Demo ao vivo`],
    [`Jump to the glossary`, `Ir para o glossário`],
    [`Download the user manual (PDF)`, `Descarregar o manual do utilizador (PDF)`],
    [`The project at a glance`, `O projeto num relance`],
    [`Accident Report lets transport and airside-operations companies record, review and archive incident investigations — from a phone on the apron or a PC in the office — replacing paper forms and scattered files.`, `O Accident Report permite a empresas de transporte e de operações aeroportuárias registar, rever e arquivar investigações de incidentes — a partir de um telemóvel na placa ou de um PC no escritório — substituindo formulários em papel e ficheiros dispersos.`],
    [`codebase → web + Android`, `base de código → web + Android`],
    [`user roles + a platform owner`, `perfis de utilizador + um dono da plataforma`],
    [`REST API modules`, `módulos de API REST`],
    [`export formats: PDF, Word, Excel, ZIP`, `formatos de exportação: PDF, Word, Excel, ZIP`],
    [`customers on one install (multi-tenant)`, `clientes numa só instalação (multi-tenant)`],
    [`How the pieces fit together`, `Como as peças se encaixam`],
    [`A request travels left to right. Each box has one job.`, `Um pedido viaja da esquerda para a direita. Cada caixa tem uma só função.`],
    [`Architecture: client app to Caddy web server to Node API to MariaDB database and file storage`, `Arquitetura: aplicação cliente, servidor web Caddy, API Node, base de dados MariaDB e armazenamento de ficheiros`],
    [`Client`, `Cliente`],
    [`Server`, `Servidor`],
    [`Storage`, `Armazenamento`],
    [`The screens people use. Same code runs as a website and as an Android app.`, `Os ecrãs que as pessoas usam. O mesmo código corre como website e como aplicação Android.`],
    [`Serves the website, forwards /api calls, and handles HTTPS certificates automatically.`, `Serve o website, encaminha as chamadas <span class="mono">/api</span> e trata dos certificados HTTPS automaticamente.`],
    [`Node.js + Express API`, `API Node.js + Express`],
    [`Checks who you are, what you may do, then reads or writes data. Generates documents.`, `Verifica quem é e o que pode fazer, e depois lê ou escreve dados. Gera documentos.`],
    [`MariaDB + uploads`, `MariaDB + ficheiros`],
    [`Relational database for records; a persistent volume for photos and documents.`, `Base de dados relacional para os registos; um volume persistente para fotos e documentos.`],
    [`Safety net: a nightly script dumps the database and uploads, encrypts them, and copies them to a separate Hetzner Storage Box — so losing the server does not mean losing the data.`, `<strong>Rede de segurança:</strong> um script noturno exporta a base de dados e os ficheiros, <em>encripta-os</em> e copia-os para uma Hetzner Storage Box separada — perder o servidor não significa perder os dados.`],
    [`Technology stack`, `Stack tecnológica`],
    [`Layer`, `Camada`],
    [`Technologies`, `Tecnologias`],
    [`Client (Android + web)`, `Cliente (Android + web)`],
    [`Database`, `Base de dados`],
    [`MySQL / MariaDB with a versioned schema and migrations`, `MySQL / MariaDB com esquema versionado e migrações`],
    [`pdf-lib, docx, jszip, jspdf, Excel (.xlsx) export`, `pdf-lib, docx, jszip, jspdf, exportação Excel (.xlsx)`],
    [`Infrastructure`, `Infraestrutura`],
    [`Docker Compose, Caddy (automatic HTTPS), Hetzner VPS, encrypted offsite backups`, `Docker Compose, Caddy (HTTPS automático), VPS Hetzner, backups encriptados fora do servidor`],
    [`Try the live demo`, `Experimente a demo ao vivo`],
    [`A public copy of Accident Report with fictional data (12 people, 10 vehicles, 30 reports and 4 drafts), running on its own server and database, completely separate from any real system. Sign in with any of the accounts below.`, `Uma cópia pública do Accident Report com <strong>dados fictícios</strong> (12 pessoas, 10 veículos, 30 relatórios e 4 rascunhos), a correr no seu próprio servidor e base de dados, totalmente separada de qualquer sistema real. Entre com qualquer uma das contas abaixo.`],
    [`Operator`, `Operador`],
    [`Admin`, `Administrador`],
    [`Password`, `Palavra-passe`],
    [`You land on`, `Ecrã inicial`],
    [`Vehicle picker`, `Escolha do veículo`],
    [`Shift picker (A / B / C)`, `Escolha do turno (A / B / C)`],
    [`Admin dashboard`, `Painel de administração`],
    [`Try: pick a vehicle to start a report, continue a draft, open completed reports (each downloads as a ZIP with its PDF).`, `<strong>Experimente:</strong> escolha um veículo para iniciar um relatório, continue um rascunho, abra relatórios concluídos (cada um é descarregado como ZIP com o respetivo PDF).`],
    [`Try: open a shift, then approve or reject its pending reports (a rejection asks for a reason).`, `<strong>Experimente:</strong> abra um turno e aprove ou rejeite os relatórios pendentes (uma rejeição pede um motivo).`],
    [`Try: statistics, Users, Employers, Vehicles, Reports, Mitigation Measures and the Excel export of the database.`, `<strong>Experimente:</strong> as estatísticas, Users, Employers, Vehicles, Reports, Mitigation Measures e a exportação da base de dados para Excel.`],
    [`Good to know: everything is fictional — please do not type real names, plates or personal data. The demo resets every night (about 04:00 UTC), so anything you create disappears. The accounts and shared password are public on purpose, and the .invalid e-mail domain never exists on the internet, so nothing is ever delivered. The three accounts share one database: what you approve as Supervisor shows up for the Admin right away.`, `<strong>Bom saber:</strong> tudo é fictício — por favor não escreva nomes, matrículas ou dados pessoais reais. A demo é reposta todas as noites (por volta das 04:00 UTC), por isso tudo o que criar desaparece. As contas e a palavra-passe partilhada são públicas de propósito, e o domínio de e-mail <span class="mono">.invalid</span> não existe na internet, por isso nada é entregue. As três contas partilham a mesma base de dados: o que aprovar como Supervisor aparece de imediato ao Admin.`],
    [`▶ Open the live demo`, `▶ Abrir a demo ao vivo`],
    [`Glossary of technical terms`, `Glossário de termos técnicos`],
    [`Search or filter by area. Each card explains the term in plain words and shows how it is used in this project.`, `Pesquise ou filtre por área. Cada cartão explica o termo em palavras simples e mostra como é usado neste projeto.`],
    [`Search terms… (e.g. JWT, Docker, multi-tenant)`, `Pesquisar termos… (ex.: JWT, Docker, multi-tenant)`],
    [`Search glossary`, `Pesquisar no glossário`],
    [`All`, `Todos`],
    [`Front end`, `Front-end`],
    [`Back end`, `Back-end`],
    [`Data`, `Dados`],
    [`Security`, `Segurança`],
    [`Documents`, `Documentos`],
    [`Domain`, `Domínio`],
    [`Other projects`, `Outros projetos`],
    [`In this project:`, `Neste projeto:`],
    [`In CriptoRadar:`, `No CriptoRadar:`],
    [`In SummaryAI:`, `No SummaryAI:`],

    // Glossary: front end
    [`A framework that lets you build real mobile apps using JavaScript and React, instead of writing separate Android and iOS apps.`, `Uma framework que permite criar aplicações móveis reais com JavaScript e React, em vez de escrever aplicações Android e iOS separadas.`],
    [`In this project: every screen — login, the multi-step investigation form, the dashboards — is a React Native component (v0.79).`, `<strong>Neste projeto:</strong> cada ecrã — login, o formulário de investigação em vários passos, os painéis — é um componente React Native (v0.79).`],
    [`A toolkit around React Native that handles building, running and packaging the app, so you spend time on features rather than tooling.`, `Um conjunto de ferramentas à volta do React Native que trata de compilar, correr e empacotar a aplicação, para o tempo ir para as funcionalidades e não para as ferramentas.`],
    [`In this project: Expo 53 runs the dev server, exports the web build, and produces the Android build through EAS Build.`, `<strong>Neste projeto:</strong> o Expo 53 corre o servidor de desenvolvimento, exporta a versão web e produz a versão Android através do EAS Build.`],
    [`Cross-platform / single codebase`, `Multiplataforma / base de código única`],
    [`Writing the app once and shipping it on several platforms. Less code to maintain, and every platform gets new features at the same time.`, `Escrever a aplicação uma vez e publicá-la em várias plataformas. Menos código para manter, e todas as plataformas recebem as novidades ao mesmo tempo.`],
    [`In this project: one codebase becomes the website and the Android app using react-native-web.`, `<strong>Neste projeto:</strong> uma única base de código dá origem ao website <em>e</em> à aplicação Android, com react-native-web.`],
    [`Client-side routing`, `Navegação no cliente (client-side routing)`],
    [`Moving between screens without reloading the whole page, while keeping a "back" history — exactly how a native app feels.`, `Mudar de ecrã sem recarregar a página inteira, mantendo um histórico para "voltar" — tal como numa aplicação nativa.`],
    [`In this project: React Navigation stack with 20+ screens for the form sections, driver data and reports lists.`, `<strong>Neste projeto:</strong> uma stack do React Navigation com mais de 20 ecrãs para as secções do formulário, os dados do condutor e as listas de relatórios.`],
    [`Role-aware UI`, `Interface adaptada ao perfil`],
    [`The interface changes depending on who is logged in: each person only sees the menu entries that make sense for their job.`, `A interface muda consoante quem tem sessão iniciada: cada pessoa só vê as opções de menu que fazem sentido para a sua função.`],
    [`In this project: Operators, Supervisors and Admins each get their own menu and landing screen.`, `<strong>Neste projeto:</strong> Operadores, Supervisores e Administradores têm cada um o seu menu e ecrã inicial.`],
    [`Responsive & safe-area layout`, `Layout responsivo e com safe area`],
    [`Layouts that adapt to phone, tablet and desktop, and avoid notches, system bars and the on-screen keyboard.`, `Layouts que se adaptam a telemóvel, tablet e computador, e evitam notches, barras do sistema e o teclado no ecrã.`],
    [`In this project: keyboard-aware forms and safe-area handling were added specifically for the Android build; the admin sidebar stays open on wide screens.`, `<strong>Neste projeto:</strong> formulários que respeitam o teclado e o tratamento da safe area foram adicionados especificamente para a versão Android; a barra lateral de administração fica aberta em ecrãs largos.`],
    [`Data visualisation`, `Visualização de dados`],
    [`Turning raw numbers into charts people can read at a glance.`, `Transformar números brutos em gráficos que se leem num relance.`],
    [`In this project: admin statistics — reports per day, per severity level, rejection reasons, team performance — drawn with recharts and chart-kit.`, `<strong>Neste projeto:</strong> estatísticas de administração — relatórios por dia, por nível de gravidade, motivos de rejeição, desempenho das equipas — desenhadas com recharts e chart-kit.`],

    // Glossary: back end
    [`REST API`, `API REST`],
    [`A set of web addresses (endpoints) the app calls to fetch or change data, using standard verbs like GET, POST, PATCH and DELETE. It is the contract between the app and the server.`, `Um conjunto de endereços web (endpoints) que a aplicação chama para obter ou alterar dados, com verbos padrão como GET, POST, PATCH e DELETE. É o contrato entre a aplicação e o servidor.`],
    [`In this project: 12 route modules — auth, users, vehicles, employers, reports, drafts, uploads, stats, mitigation, tenant, platform and admin export.`, `<strong>Neste projeto:</strong> 12 módulos de rotas — auth, users, vehicles, employers, reports, drafts, uploads, stats, mitigation, tenant, platform e admin export.`],
    [`Node.js & Express`, `Node.js e Express`],
    [`Node.js runs JavaScript on the server; Express is the minimal framework used to define routes and handle requests.`, `O Node.js corre JavaScript no servidor; o Express é a framework minimalista usada para definir rotas e tratar pedidos.`],
    [`In this project: Express 4 powers the whole API, packaged in a Docker image.`, `<strong>Neste projeto:</strong> o Express 4 suporta toda a API, empacotada numa imagem Docker.`],
    [`Small checkpoints that every request passes through before reaching the real logic — like security guards at a door, each checking one thing.`, `Pequenos pontos de controlo por onde passa cada pedido antes de chegar à lógica principal — como seguranças à porta, cada um a verificar uma coisa.`],
    [`In this project: authentication, "admin only" checks, rate limiting, tenant resolution and storage-quota enforcement are all middleware.`, `<strong>Neste projeto:</strong> autenticação, verificações "só para administradores", limitação de pedidos, identificação do cliente (tenant) e controlo da quota de armazenamento são todos middleware.`],
    [`File upload handling`, `Tratamento do envio de ficheiros`],
    [`Receiving photos and documents from the app, validating them and storing them safely on the server.`, `Receber fotos e documentos da aplicação, validá-los e guardá-los em segurança no servidor.`],
    [`In this project: multer handles multipart uploads; files are filed per customer and per report, and the quota is checked before accepting each one.`, `<strong>Neste projeto:</strong> o multer trata os envios multipart; os ficheiros são arquivados por cliente e por relatório, e a quota é verificada antes de aceitar cada um.`],
    [`Server-side drafts`, `Rascunhos no servidor`],
    [`Unfinished work is saved on the server, not just on the device, so it survives a phone swap, a crash or switching between phone and PC.`, `O trabalho por terminar fica guardado no servidor, e não só no dispositivo, por isso sobrevive a uma troca de telemóvel, a uma falha ou à passagem do telemóvel para o PC.`],
    [`In this project: the "Save Draft" button stores the form on the API; drafts can be resumed later or finalised into a report.`, `<strong>Neste projeto:</strong> o botão "Save Draft" guarda o formulário na API; os rascunhos podem ser retomados mais tarde ou finalizados num relatório.`],
    [`Statistics aggregation`, `Agregação de estatísticas`],
    [`Letting the database do the counting and grouping, so the dashboard receives small ready-made summaries instead of thousands of rows.`, `Deixar a base de dados fazer as contagens e os agrupamentos, para o painel receber pequenos resumos já prontos em vez de milhares de linhas.`],
    [`In this project: dedicated endpoints for reports by day, by state, by severity bin, rejection reasons, validators and draft ageing.`, `<strong>Neste projeto:</strong> endpoints dedicados para relatórios por dia, por estado, por escalão de gravidade, motivos de rejeição, validadores e antiguidade dos rascunhos.`],

    // Glossary: data
    [`Relational database (MySQL / MariaDB)`, `Base de dados relacional (MySQL / MariaDB)`],
    [`Data stored in linked tables (users, vehicles, reports…) with rules that keep it consistent. Ideal when records relate to each other.`, `Dados guardados em tabelas ligadas entre si (utilizadores, veículos, relatórios…) com regras que os mantêm consistentes. Ideal quando os registos se relacionam uns com os outros.`],
    [`In this project: MariaDB 10.11, created from a committed schema.sql plus migration files.`, `<strong>Neste projeto:</strong> MariaDB 10.11, criada a partir de um <span class="mono">schema.sql</span> versionado e de ficheiros de migração.`],
    [`Schema & migrations`, `Esquema e migrações`],
    [`The schema is the blueprint of the tables; migrations are small scripts that evolve that blueprint safely as the product grows.`, `O esquema é a planta das tabelas; as migrações são pequenos scripts que fazem evoluir essa planta em segurança à medida que o produto cresce.`],
    [`In this project: BackEnd/db/schema.sql bootstraps a fresh install; migrations upgrade existing ones.`, `<strong>Neste projeto:</strong> o <span class="mono">BackEnd/db/schema.sql</span> cria uma instalação de raiz; as migrações atualizam as existentes.`],
    [`Multi-tenancy`, `Multi-tenancy (vários clientes)`],
    [`One running installation serving many separate customers whose data never mixes — the model behind most SaaS products.`, `Uma única instalação a servir muitos clientes separados, cujos dados nunca se misturam — o modelo por trás da maioria dos produtos SaaS.`],
    [`In this project: every record carries a tenant_id; users, data and uploads are isolated per customer.`, `<strong>Neste projeto:</strong> cada registo tem um <span class="mono">tenant_id</span>; utilizadores, dados e ficheiros ficam isolados por cliente.`],
    [`Quotas & usage limits`, `Quotas e limites de utilização`],
    [`Caps on how much a customer may use — here, number of active users and storage in GB — enforced by the server, not just displayed.`, `Limites ao que um cliente pode usar — aqui, o número de utilizadores ativos e o armazenamento em GB — aplicados pelo servidor, e não apenas mostrados.`],
    [`In this project: set per customer from the Platform dashboard and applied on the very next request; storage is measured from disk.`, `<strong>Neste projeto:</strong> definidos por cliente no painel da Plataforma e aplicados logo no pedido seguinte; o armazenamento é medido no disco.`],
    [`Audit history`, `Histórico de auditoria`],
    [`A permanent record of who changed what, when and why — essential for billing disputes and compliance.`, `Um registo permanente de quem alterou o quê, quando e porquê — essencial para litígios de faturação e conformidade.`],
    [`In this project: every limit or contract change is logged with before/after values, author, date and reason.`, `<strong>Neste projeto:</strong> cada alteração de limites ou de contrato fica registada com os valores antes/depois, o autor, a data e o motivo.`],

    // Glossary: security
    [`A signed digital "pass" the server gives you after login. The app shows it with each request to prove who you are, without sending your password again.`, `Um "passe" digital assinado que o servidor entrega após o login. A aplicação apresenta-o em cada pedido para provar quem é, sem voltar a enviar a palavra-passe.`],
    [`In this project: sessions use JWTs signed with a secret that is generated per deployment and never committed.`, `<strong>Neste projeto:</strong> as sessões usam JWTs assinados com um segredo gerado em cada instalação e nunca guardado no repositório.`],
    [`Password hashing (bcrypt)`, `Hashing de palavras-passe (bcrypt)`],
    [`Passwords are never stored as text. They are scrambled with a one-way, deliberately slow algorithm, so even a database leak does not reveal them.`, `As palavras-passe nunca são guardadas em texto. São baralhadas com um algoritmo irreversível e propositadamente lento, por isso nem uma fuga da base de dados as revela.`],
    [`In this project: bcrypt hashes for all accounts; the admin export strips the hash columns entirely.`, `<strong>Neste projeto:</strong> hashes bcrypt em todas as contas; a exportação de administração remove por completo as colunas de hash.`],
    [`RBAC — role-based access control`, `RBAC — controlo de acesso baseado em perfis`],
    [`Permissions are tied to roles (investigator, supervisor, admin) rather than to individuals, so access is predictable and auditable.`, `As permissões estão ligadas a perfis (investigador, supervisor, administrador) e não a pessoas, por isso o acesso é previsível e auditável.`],
    [`In this project: roles AERO, SUP, ADMIN, plus a separate platform owner — and the role is re-checked against the database on every request, so deactivating a user takes effect immediately.`, `<strong>Neste projeto:</strong> perfis <span class="mono">AERO</span>, <span class="mono">SUP</span> e <span class="mono">ADMIN</span>, mais um dono da plataforma à parte — e o perfil é <em>verificado de novo na base de dados em cada pedido</em>, por isso desativar um utilizador tem efeito imediato.`],
    [`Rate limiting`, `Limitação de pedidos (rate limiting)`],
    [`Restricting how many attempts one client can make in a given time, which blocks password-guessing attacks.`, `Restringir quantas tentativas um cliente pode fazer num dado período, o que bloqueia ataques de adivinhação de palavras-passe.`],
    [`In this project: express-rate-limit protects the login endpoint.`, `<strong>Neste projeto:</strong> o express-rate-limit protege o endpoint de login.`],
    [`HTTP security headers (Helmet)`, `Cabeçalhos de segurança HTTP (Helmet)`],
    [`Extra instructions sent to browsers that switch off common attack tricks such as clickjacking and content sniffing.`, `Instruções extra enviadas aos browsers que desativam truques de ataque comuns, como clickjacking e content sniffing.`],
    [`In this project: helmet is enabled on the API.`, `<strong>Neste projeto:</strong> o helmet está ativo na API.`],
    [`A browser rule deciding which websites may call the API. Locking it down stops other sites from using a visitor's session.`, `Uma regra do browser que decide que websites podem chamar a API. Restringi-la impede outros sites de usar a sessão de um visitante.`],
    [`In this project: allowed origins are configurable per deployment.`, `<strong>Neste projeto:</strong> as origens permitidas são configuráveis em cada instalação.`],
    [`Encrypts traffic between the user and the server so nobody on the network can read or alter it (the padlock in the browser).`, `Encripta o tráfego entre o utilizador e o servidor para que ninguém na rede o possa ler ou alterar (o cadeado no browser).`],
    [`In this project: Caddy obtains and renews certificates automatically.`, `<strong>Neste projeto:</strong> o Caddy obtém e renova os certificados automaticamente.`],
    [`Encrypted offsite backups`, `Backups encriptados fora do servidor`],
    [`Backup copies are encrypted before leaving the server and stored in a different data centre, so a stolen or failed machine cannot expose or lose the data.`, `As cópias de segurança são encriptadas <em>antes</em> de sair do servidor e guardadas noutro centro de dados, por isso uma máquina roubada ou avariada não pode expor nem perder os dados.`],
    [`In this project: age encryption + rsync over SSH to a Hetzner Storage Box; 14-day retention.`, `<strong>Neste projeto:</strong> encriptação com <span class="mono">age</span> + rsync por SSH para uma Hetzner Storage Box; retenção de 14 dias.`],
    [`Safe-by-default demo seeding`, `Dados de demo seguros por omissão`],
    [`Scripts that can destroy data are given guards that make accidental misuse impossible.`, `Os scripts que podem destruir dados recebem salvaguardas que tornam impossível um uso acidental.`],
    [`In this project: the demo-data script refuses to run unless DEMO_MODE=1, the database name contains "demo", and no real users exist.`, `<strong>Neste projeto:</strong> o script de dados de demonstração recusa-se a correr a menos que <span class="mono">DEMO_MODE=1</span>, o nome da base de dados contenha "demo" e não existam utilizadores reais.`],

    // Glossary: DevOps
    [`Docker & Docker Compose`, `Docker e Docker Compose`],
    [`Packages each part of the system (database, API, web server) into an isolated container, so it runs identically on any machine. Compose starts them all together with one command.`, `Empacota cada parte do sistema (base de dados, API, servidor web) num contentor isolado, para correr de forma idêntica em qualquer máquina. O Compose arranca-os todos juntos com um só comando.`],
    [`In this project: docker compose up -d --build launches MariaDB, the API and Caddy.`, `<strong>Neste projeto:</strong> <span class="mono">docker compose up -d --build</span> arranca a MariaDB, a API e o Caddy.`],
    [`Reverse proxy (Caddy)`, `Proxy inverso (Caddy)`],
    [`A front door that receives all traffic and routes it: website files to the browser, /api calls to the API.`, `Uma porta de entrada que recebe todo o tráfego e o encaminha: os ficheiros do website para o browser, as chamadas <span class="mono">/api</span> para a API.`],
    [`In this project: web and API share one domain, which also avoids cross-origin complications.`, `<strong>Neste projeto:</strong> a web e a API partilham um domínio, o que também evita complicações de cross-origin.`],
    [`VPS hosting & server hardening`, `Alojamento VPS e proteção do servidor`],
    [`Renting a virtual server and securing it: non-root user, SSH keys only, firewall, automatic security updates.`, `Alugar um servidor virtual e protegê-lo: utilizador sem privilégios de root, apenas chaves SSH, firewall e atualizações de segurança automáticas.`],
    [`In this project: Hetzner Ubuntu server, UFW allowing only SSH/80/443, unattended-upgrades enabled.`, `<strong>Neste projeto:</strong> servidor Ubuntu na Hetzner, UFW a permitir apenas SSH/80/443, unattended-upgrades ativo.`],
    [`Backup & restore`, `Backup e reposição`],
    [`A backup you have never restored is only a hope. Scripts must do both directions and be tested.`, `Um backup que nunca foi reposto é só uma esperança. Os scripts têm de fazer os dois sentidos e ser testados.`],
    [`In this project: backup.sh, restore.sh and update.sh in deploy/, scheduled with cron.`, `<strong>Neste projeto:</strong> <span class="mono">backup.sh</span>, <span class="mono">restore.sh</span> e <span class="mono">update.sh</span> em <span class="mono">deploy/</span>, agendados com cron.`],
    [`Environment variables & secrets`, `Variáveis de ambiente e segredos`],
    [`Passwords and keys live in a configuration file outside the code, different for every environment, never in Git.`, `Palavras-passe e chaves ficam num ficheiro de configuração fora do código, diferente em cada ambiente, e nunca no Git.`],
    [`In this project: .env files, with generated random secrets for the database and JWT.`, `<strong>Neste projeto:</strong> ficheiros <span class="mono">.env</span>, com segredos aleatórios gerados para a base de dados e o JWT.`],
    [`Isolated demo environment`, `Ambiente de demonstração isolado`],
    [`A public copy of the product with fake data, fully separate from the real system, so prospects can try it with zero risk.`, `Uma cópia pública do produto com dados falsos, totalmente separada do sistema real, para que potenciais clientes o experimentem sem qualquer risco.`],
    [`In this project: its own database, API, uploads and secrets on a subdomain; resets itself nightly.`, `<strong>Neste projeto:</strong> base de dados, API, ficheiros e segredos próprios num subdomínio; repõe-se todas as noites.`],

    // Glossary: documents
    [`PDF generation from a template`, `Geração de PDF a partir de um modelo`],
    [`Filling an official, pre-designed PDF with the data from a report, so output matches the layout the client already uses.`, `Preencher um PDF oficial já desenhado com os dados de um relatório, para o resultado seguir o layout que o cliente já usa.`],
    [`In this project: pdf-lib fills the company template; the result is a paper-ready investigation report.`, `<strong>Neste projeto:</strong> o pdf-lib preenche o modelo da empresa; o resultado é um relatório de investigação pronto a imprimir.`],
    [`PDF stamping`, `Carimbo em PDF`],
    [`Writing extra information onto an existing PDF after the fact — such as an approval stamp.`, `Escrever informação extra num PDF já existente — como um carimbo de aprovação.`],
    [`In this project: when a supervisor approves a report, the PDF receives the "Validated by / Referenced / Reported by" stamp.`, `<strong>Neste projeto:</strong> quando um supervisor aprova um relatório, o PDF recebe o carimbo "Validated by / Referenced / Reported by".`],
    [`Word & Excel export`, `Exportação para Word e Excel`],
    [`Producing editable files that office staff can open, adjust and send on.`, `Produzir ficheiros editáveis que a equipa do escritório pode abrir, ajustar e reencaminhar.`],
    [`In this project: docx builds Word reports; admin tables and the whole database export to .xlsx (one sheet per table).`, `<strong>Neste projeto:</strong> o <span class="mono">docx</span> gera relatórios Word; as tabelas de administração e toda a base de dados exportam para .xlsx (uma folha por tabela).`],
    [`ZIP bundling`, `Agrupamento em ZIP`],
    [`Packaging a report with its evidence into one download.`, `Juntar um relatório e as suas provas num único download.`],
    [`In this project: each completed report downloads as a ZIP containing the PDF and its attachments, organised in numbered folders.`, `<strong>Neste projeto:</strong> cada relatório concluído é descarregado como um ZIP com o PDF e os anexos, organizados em pastas numeradas.`],

    // Glossary: domain
    [`Incident investigation workflow`, `Fluxo de investigação de incidentes`],
    [`A structured process: record what happened, analyse why, decide actions, then have a supervisor review and approve.`, `Um processo estruturado: registar o que aconteceu, analisar porquê, decidir ações e, por fim, um supervisor rever e aprovar.`],
    [`In this project: operator drafts → submits → supervisor approves or rejects (with a reason) → admin analyses trends.`, `<strong>Neste projeto:</strong> o operador faz o rascunho → submete → o supervisor aprova ou rejeita (com motivo) → o administrador analisa tendências.`],
    [`Root-cause analysis`, `Análise de causa raiz`],
    [`Looking past the visible event to find the underlying reason, so the same incident does not happen again.`, `Olhar para além do evento visível para encontrar a razão de fundo, para que o mesmo incidente não volte a acontecer.`],
    [`In this project: a dedicated step with type → category → subcategory pickers and a free-text description of contributing factors.`, `<strong>Neste projeto:</strong> um passo dedicado com seletores tipo → categoria → subcategoria e uma descrição em texto livre dos fatores contributivos.`],
    [`Risk matrix`, `Matriz de risco`],
    [`Rating an event by multiplying how severe it is by how often it happens, giving a single comparable number.`, `Classificar um evento multiplicando a sua gravidade pela frequência com que acontece, obtendo um único número comparável.`],
    [`In this project: severity (1–5) × frequency (1–5) = risk level 1–25, which drives the Critical Alerts view.`, `<strong>Neste projeto:</strong> gravidade (1–5) × frequência (1–5) = nível de risco 1–25, que alimenta a vista Critical Alerts.`],
    [`Mitigation measures`, `Medidas de mitigação`],
    [`The actions chosen to reduce a risk. A shared, growing library avoids re-typing the same measures.`, `As ações escolhidas para reduzir um risco. Uma biblioteca partilhada e sempre a crescer evita escrever as mesmas medidas várias vezes.`],
    [`In this project: pick an existing measure or create a new one; admins maintain the list and see frequency per employer.`, `<strong>Neste projeto:</strong> escolhe-se uma medida existente ou cria-se uma nova; os administradores mantêm a lista e veem a frequência por entidade empregadora.`],
    [`SMS score`, `Pontuação SMS`],
    [`A running safety-management score per employee that grows with the risk level of the incidents they are involved in.`, `Uma pontuação contínua de gestão de segurança por trabalhador, que cresce com o nível de risco dos incidentes em que está envolvido.`],
    [`In this project: approved reports raise it; the dashboard ranks the top employees and groups by region.`, `<strong>Neste projeto:</strong> os relatórios aprovados fazem-na subir; o painel classifica os trabalhadores com pontuação mais alta e agrupa-os por região.`],
    [`Document validity tracking`, `Controlo da validade de documentos`],
    [`Keeping expiry dates of licences and permits and renewing them with a history.`, `Guardar as datas de validade de licenças e autorizações e renová-las com histórico.`],
    [`In this project: employer validity fields with Renew Validity and Validity History actions.`, `<strong>Neste projeto:</strong> campos de validade das entidades empregadoras, com as ações <em>Renew Validity</em> e <em>Validity History</em>.`],

    // Glossary: other projects
    [`A hosted back end made of PostgreSQL, authentication, storage and serverless functions — a fast route to a secure SaaS.`, `Um back-end alojado composto por PostgreSQL, autenticação, armazenamento e funções serverless — um caminho rápido para um SaaS seguro.`],
    [`In CriptoRadar: email + Google OAuth sign-in and the database.`, `<strong>No CriptoRadar:</strong> login por email + Google OAuth e a base de dados.`],
    [`Row-level security (RLS)`, `Segurança ao nível da linha (RLS)`],
    [`Rules inside the database that decide, row by row, which records each user may read or change — even if the app code has a bug.`, `Regras dentro da base de dados que decidem, linha a linha, que registos cada utilizador pode ler ou alterar — mesmo que o código da aplicação tenha um erro.`],
    [`In CriptoRadar: each user can only touch their own watchlists and alerts.`, `<strong>No CriptoRadar:</strong> cada utilizador só pode mexer nas suas próprias listas de observação e alertas.`],
    [`Webhooks & HMAC signatures`, `Webhooks e assinaturas HMAC`],
    [`A webhook is a message another service sends you when something happens (e.g. a payment). An HMAC signature proves the message is genuine and untampered.`, `Um webhook é uma mensagem que outro serviço envia quando algo acontece (por ex., um pagamento). Uma assinatura HMAC prova que a mensagem é genuína e não foi adulterada.`],
    [`In CriptoRadar: subscription payments are confirmed through HMAC-verified webhooks.`, `<strong>No CriptoRadar:</strong> os pagamentos de subscrição são confirmados através de webhooks verificados com HMAC.`],
    [`Edge / serverless functions`, `Funções edge / serverless`],
    [`Small pieces of server code that run on demand, with no server to manage — good for scheduled jobs.`, `Pequenos pedaços de código de servidor que correm a pedido, sem servidor para gerir — ideais para tarefas agendadas.`],
    [`In CriptoRadar: a function emails price alerts on a cron schedule.`, `<strong>No CriptoRadar:</strong> uma função envia alertas de preço por email segundo um agendamento cron.`],
    [`LLM integration`, `Integração de LLMs`],
    [`Calling a large language model from your own product to summarise, analyse or transcribe.`, `Chamar um grande modelo de linguagem a partir do próprio produto para resumir, analisar ou transcrever.`],
    [`In SummaryAI: Node/Express backend calling GPT-4o via OpenRouter; in CriptoRadar: AI market analysis.`, `<strong>No SummaryAI:</strong> backend Node/Express que chama o GPT-4o através do OpenRouter; <strong>no CriptoRadar:</strong> análise de mercado com IA.`],
    [`Native Android (Kotlin, Jetpack Compose)`, `Android nativo (Kotlin, Jetpack Compose)`],
    [`Building an Android app in the platform's own language and UI toolkit, for the most native feel.`, `Criar uma aplicação Android na linguagem e no kit de interface da própria plataforma, para a experiência mais nativa possível.`],
    [`In SummaryAI: Compose UI with Retrofit for networking.`, `<strong>No SummaryAI:</strong> interface em Compose, com Retrofit para a comunicação de rede.`],

    [`No terms match your search. Try another word or clear the filter.`, `Nenhum termo corresponde à pesquisa. Experimente outra palavra ou limpe o filtro.`],
    [`Engineering decisions worth noting`, `Decisões de engenharia a destacar`],
    [`Choices that show how the system was designed, not just which libraries were installed.`, `Escolhas que mostram como o sistema foi desenhado, e não só que bibliotecas foram instaladas.`],
    [`Trust the database, not the token`, `Confiar na base de dados, não no token`],
    [`A JWT can outlive a user's access. The API re-reads the user's role and status from the database on every request, so removing someone is instant.`, `Um JWT pode durar mais do que o acesso de um utilizador. A API volta a ler o perfil e o estado do utilizador na base de dados em cada pedido, por isso remover alguém é instantâneo.`],
    [`Enforce limits on the server`, `Aplicar os limites no servidor`],
    [`User and storage quotas are checked by the API at the moment of the action. Hiding a button in the UI would be cosmetic; this cannot be bypassed.`, `As quotas de utilizadores e de armazenamento são verificadas pela API no momento da ação. Esconder um botão na interface seria cosmético; isto não pode ser contornado.`],
    [`One codebase, honest platform limits`, `Uma base de código, limites de plataforma assumidos`],
    [`Admin tooling is deliberately web-only; the Android app shows a clear notice instead of a cramped dashboard. Fewer screens to maintain, a better experience on each device.`, `As ferramentas de administração são propositadamente só para a web; a aplicação Android mostra um aviso claro em vez de um painel apertado. Menos ecrãs para manter e uma experiência melhor em cada dispositivo.`],
    [`Drafts live on the server`, `Os rascunhos ficam no servidor`],
    [`Investigations take time and happen in the field. Server-side drafts mean no lost work and the ability to continue on another device.`, `As investigações levam tempo e acontecem no terreno. Com os rascunhos no servidor, nenhum trabalho se perde e é possível continuar noutro dispositivo.`],
    [`Backups that survive losing the server`, `Backups que sobrevivem à perda do servidor`],
    [`Local backups are not enough. Encrypted copies go to a different data centre, and the restore path is scripted and meant to be tested.`, `Backups locais não chegam. As cópias encriptadas vão para outro centro de dados, e a reposição está automatizada em scripts e pensada para ser testada.`],
    [`Demo that cannot touch production`, `Uma demo que não pode tocar na produção`],
    [`A separate stack with fictional data, reset nightly, and a seeding script with triple safety guards — so showing the product never risks real records.`, `Uma stack separada com dados fictícios, reposta todas as noites, e um script de dados com tripla salvaguarda — mostrar o produto nunca põe em risco registos reais.`],
    [`Want to see it working?`, `Quer vê-lo a funcionar?`],
    [`The user manual walks through every screen and workflow. Or get in touch and I'll show you a live demo.`, `O manual do utilizador percorre cada ecrã e cada fluxo de trabalho. Ou entre em contacto e mostro-lhe uma demo ao vivo.`],
    [`Open the user manual (PDF)`, `Abrir o manual do utilizador (PDF)`],
    [`Contact me`, `Fale comigo`],
  ]);

  // ------------------------------------------------------------------ engine
  var INLINE = { STRONG: 1, EM: 1, B: 1, I: 1, A: 1, SPAN: 1, CODE: 1, SMALL: 1, BR: 1, ABBR: 1, KBD: 1 };
  var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, IFRAME: 1, SVG: 1, TEMPLATE: 1 };
  var ATTRS = ["placeholder", "aria-label", "title", "alt"];
  var undo = []; // how to put each changed text back in English
  var lang = "en";

  function norm(s) {
    return s.replace(/\s+/g, " ").trim();
  }

  // Text mixed with inline tags only (<strong>, <a>...): translated as a whole
  function isMixed(el) {
    var hasText = false;
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3 && n.data.trim()) hasText = true;
    }
    if (!hasText) return false;
    var all = el.getElementsByTagName("*");
    for (var i = 0; i < all.length; i++) {
      if (!INLINE[all[i].tagName]) return false;
    }
    return all.length > 0;
  }

  function translateAttrs(el) {
    ATTRS.forEach(function (name) {
      var en = el.getAttribute(name);
      if (!en) return;
      var pt = PT.get(norm(en));
      if (pt === undefined) return;
      el.setAttribute(name, pt);
      undo.push(function () {
        el.setAttribute(name, en);
      });
    });
  }

  function walk(el) {
    translateAttrs(el);
    if (isMixed(el)) {
      var whole = PT.get(norm(el.textContent));
      if (whole !== undefined) {
        var html = el.innerHTML;
        el.innerHTML = whole;
        undo.push(function () {
          el.innerHTML = html;
        });
        return;
      }
    }
    for (var n = el.firstChild; n; n = n.nextSibling) {
      if (n.nodeType === 3) translateText(n);
      else if (n.nodeType === 1 && !n.hasAttribute("data-no-i18n")) {
        if (SKIP[n.tagName]) translateAttrs(n);
        else walk(n);
      }
    }
  }

  function translateText(node) {
    var en = node.data;
    var pt = PT.get(norm(en));
    if (pt === undefined) return;
    var lead = en.match(/^\s*/)[0];
    var trail = en.match(/\s*$/)[0];
    node.data = lead + pt + trail;
    undo.push(function () {
      node.data = en;
    });
  }

  function translateHead() {
    var title = document.title;
    var pt = PT.get(norm(title));
    if (pt !== undefined) {
      document.title = pt;
      undo.push(function () {
        document.title = title;
      });
    }
    var meta = document.querySelector('meta[name="description"]');
    if (meta) {
      var en = meta.getAttribute("content");
      var ptd = PT.get(norm(en));
      if (ptd !== undefined) {
        meta.setAttribute("content", ptd);
        undo.push(function () {
          meta.setAttribute("content", en);
        });
      }
    }
  }

  // PT | EN switch, added as the last item of the navigation
  function addSwitch() {
    var list = document.querySelector("header nav ul");
    if (!list) return;
    var li = document.createElement("li");
    li.className = "lang-switch";
    li.setAttribute("data-no-i18n", "");
    li.setAttribute("role", "group");
    ["pt", "en"].forEach(function (code) {
      var b = document.createElement("button");
      b.type = "button";
      b.lang = code === "pt" ? "pt-PT" : "en";
      b.setAttribute("data-lang", code);
      b.textContent = code.toUpperCase();
      b.title = code === "pt" ? "Português" : "English";
      b.addEventListener("click", function () {
        setLang(code);
      });
      li.appendChild(b);
    });
    list.appendChild(li);
  }

  function updateSwitch() {
    var li = document.querySelector(".lang-switch");
    if (!li) return;
    li.setAttribute("aria-label", lang === "pt" ? "Idioma" : "Language");
    li.querySelectorAll("button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
  }

  // Tell the form emails which language the visitor was reading in
  function tagForms() {
    document.querySelectorAll('form[action*="formsubmit.co"]').forEach(function (form) {
      var field = form.querySelector('input[name="Language"]');
      if (!field) {
        field = document.createElement("input");
        field.type = "hidden";
        field.name = "Language";
        form.appendChild(field);
      }
      field.value = lang === "pt" ? "Português" : "English";
    });
  }

  function setLang(next) {
    lang = next === "pt" ? "pt" : "en";
    for (var i = undo.length - 1; i >= 0; i--) undo[i]();
    undo = [];
    if (lang === "pt") {
      translateHead();
      walk(document.body);
    }
    document.documentElement.lang = lang === "pt" ? "pt-PT" : "en";
    try {
      localStorage.setItem(STORE, lang);
    } catch (e) {}
    updateSwitch();
    tagForms();
    document.dispatchEvent(new CustomEvent("i18n:change", { detail: { lang: lang } }));
  }

  function firstLang() {
    try {
      var saved = localStorage.getItem(STORE);
      if (saved === "pt" || saved === "en") return saved;
    } catch (e) {}
    var langs = navigator.languages || [navigator.language || ""];
    return /^pt\b/i.test(langs[0] || "") ? "pt" : "en";
  }

  // For other scripts: i18n.lang, i18n.t("English", "Português")
  window.i18n = {
    get lang() {
      return lang;
    },
    t: function (en, pt) {
      return lang === "pt" ? pt : en;
    },
    set: setLang,
  };

  addSwitch();
  setLang(firstLang());
})();
