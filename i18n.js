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
    [`LLM / AI`, `LLM / IA`],
    [`View project details →`, `Ver detalhes do projeto →`],
    [`View live demo →`, `Ver demo ao vivo →`],
    [`Demo login: operator@demo.invalid · Demo-Accident-2026 (fictional data, reset nightly)`, `Login da demo: operator@demo.invalid · Demo-Accident-2026 (dados fictícios, repostos todas as noites)`],
    [`Plane Insane — The One-Finger Flying Game (Android)`, `Plane Insane — O Jogo de Aviões de Um Só Dedo (Android)`],
    [`A fast, chaotic arcade game for Android, played with a single finger. Hold the screen to keep the engine running, slide up and down to choose your altitude, and let go to watch the plane drop like a rock. Weave between buildings and storm clouds while the speed keeps climbing, dodge pigeons and surprise obstacles, and enjoy the crashes — there are four different ones. Collect coins to unlock new planes, and try to beat your own record.`, `Um jogo arcade rápido e caótico para Android, jogado com um só dedo. Mantém o dedo no ecrã para o motor continuar a trabalhar, desliza para cima e para baixo para escolher a altitude e levanta-o para ver o avião cair a pique. Passa entre prédios e nuvens de tempestade enquanto a velocidade não pára de aumentar, desvia-te de pombos e de obstáculos surpresa e diverte-te com as quedas — são quatro diferentes. Apanha moedas para desbloquear novos aviões e tenta bater o teu próprio recorde.`],
    [`Inspired by the world of aviation: the aircraft are modelled on real airplanes, in both name and look, and every other element of the game is based on a real-world counterpart, with its real name and a faithful look.`, `Inspirado no mundo da aviação: as aeronaves são baseadas em aviões reais, tanto no nome como na estética, e todos os outros elementos do jogo têm por base componentes reais, com a sua designação real e um aspeto fiel.`],
    [`Android game`, `Jogo Android`],
    [`Arcade`, `Arcade`],
    [`One-finger control`, `Controlo com um dedo`],
    [`Hand-drawn art`, `Arte desenhada à mão`],
    [`Android game · Google Play release in preparation`, `Jogo Android · lançamento na Google Play em preparação`],
    // ---------- Plane Insane: game page (planeinsane.html) ----------
    [`View the game page →`, `Ver a página do jogo →`],
    [`Plane Insane — One-Finger Flying Game for Android | SrNando Company`, `Plane Insane — Jogo de Aviões de Um Só Dedo para Android | SrNando Company`],
    [`Plane Insane is a fast, chaotic one-finger flying game for Android. Hold to fly, slide to steer, dodge buildings, storms and pigeons. Coming soon to Google Play.`, `O Plane Insane é um jogo de aviões rápido e caótico, para Android, jogado com um só dedo. Mantém o dedo para voar, desliza para guiar e desvia-te de prédios, tempestades e pombos. Em breve na Google Play.`],
    [`Portfolio · Android game`, `Portefólio · Jogo Android`],
    [`Hold to fly. Slide to steer. Let go and drop like a rock.`, `Mantém para voar. Desliza para guiar. Larga e cais a pique.`],
    [`A fast, chaotic arcade game played with a single finger. Thread the gaps between buildings and storm clouds while the speed keeps climbing — and see how far you can fly before it all goes insane.`, `Um jogo arcade rápido e caótico, jogado com um só dedo. Passa pelas aberturas entre prédios e nuvens de tempestade enquanto a velocidade não pára de aumentar — e vê até onde consegues voar antes de tudo ficar insano.`],
    [`Coming soon to Google Play`, `Em breve na Google Play`],
    [`Free to play`, `Grátis`],
    [`No account needed`, `Sem conta`],
    [`▶ Watch the gameplay`, `▶ Ver o jogo em ação`],
    [`Get notified at launch`, `Avisem-me no lançamento`],
    [`One finger. That's the whole game.`, `Um dedo. É este o jogo todo.`],
    [`No buttons, no virtual joystick. The control is continuous, so it takes ten seconds to learn and a lot longer to master.`, `Sem botões nem joystick virtual. O controlo é contínuo: aprende-se em dez segundos e demora muito mais a dominar.`],
    [`Hold to run the engine`, `Mantém para ligar o motor`],
    [`Keep your finger on the screen and the engine keeps running.`, `Mantém o dedo no ecrã e o motor continua a trabalhar.`],
    [`Slide to choose your altitude`, `Desliza para escolher a altitude`],
    [`Move up and down and the plane follows your finger.`, `Move o dedo para cima e para baixo e o avião segue-o.`],
    [`Let go and fall`, `Larga e cai`],
    [`Lift your finger and the engine cuts out. The plane drops like a rock.`, `Levanta o dedo e o motor desliga-se. O avião cai a pique.`],
    [`finger is all you need`, `dedo é tudo o que precisas`],
    [`different crash animations`, `animações de queda diferentes`],
    [`real planes to fly, more on the way`, `aviões reais para pilotar, mais a caminho`],
    [`accounts or sign-ups`, `contas ou registos`],
    [`What's in the sky`, `O que há no céu`],
    [`Short runs, rising speed and a few surprises along the way — made for a quick break that turns into "one more try".`, `Partidas curtas, velocidade crescente e algumas surpresas pelo caminho — feito para uma pausa rápida que se transforma em «mais uma tentativa».`],
    [`Speed that keeps climbing`, `Velocidade sempre a subir`],
    [`The higher your score, the faster the city rushes past. The engine note rises with the speed, so you can hear the plane reaching its limit.`, `Quanto maior a pontuação, mais depressa a cidade passa. O som do motor sobe com a velocidade, por isso ouve-se o avião a chegar ao limite.`],
    [`Storms, buildings and pigeons`, `Tempestades, prédios e pombos`],
    [`Fly between skyscrapers and lightning bolts under a rainy sky. Watch out for bird strikes and a clothesline that wasn't there a second ago.`, `Voa entre arranha-céus e relâmpagos, sob um céu de chuva. Cuidado com os pombos e com um estendal de roupa que há um segundo não estava lá.`],
    [`Four ways to crash`, `Quatro maneiras de cair`],
    [`Every crash is a show. There are four different animations — you will see them all, and you'll keep trying to find the next one.`, `Cada queda é um espetáculo. Há quatro animações diferentes — vais vê-las todas e vais continuar a tentar descobrir a próxima.`],
    [`Coins and a plane store`, `Moedas e uma loja de aviões`],
    [`Collect coins mid-flight and spend them in the store to unlock new planes, like the Airbus A320.`, `Apanha moedas em pleno voo e gasta-as na loja para desbloquear novos aviões, como o Airbus A320.`],
    [`Every plane, building and cloud is drawn as vector art, with a chunky, readable look that works on any phone screen.`, `Cada avião, prédio e nuvem é desenhado em arte vetorial, com um aspeto grosso e legível que funciona em qualquer ecrã de telemóvel.`],
    [`Beat your own record`, `Bate o teu recorde`],
    [`Your high score and your coins are saved on your phone. No account, nothing to set up — just tap and fly.`, `A tua melhor pontuação e as tuas moedas ficam guardadas no telemóvel. Sem conta, sem configurações — é só tocar e voar.`],
    [`Screenshots`, `Capturas de ecrã`],
    [`Straight from the game, captured on a phone.`, `Diretamente do jogo, captadas num telemóvel.`],
    [`Main menu`, `Menu principal`],
    [`Threading the skyline`, `A passar entre os prédios`],
    [`The clothesline gag`, `O estendal de roupa`],
    [`Bird strike!`, `Choque com um pombo!`],
    [`One of the four crashes`, `Uma das quatro quedas`],
    [`The plane store`, `A loja de aviões`],
    [`Airbus A320 on the loose`, `Airbus A320 à solta`],
    [`Main menu with the red Cessna flying in the rain`, `Menu principal com o Cessna vermelho a voar à chuva`],
    [`Flying past a skyscraper with lightning overhead`, `A voar junto a um arranha-céus, com um relâmpago por cima`],
    [`A clothesline on top of a building, right in the flight path`, `Um estendal de roupa no topo de um prédio, mesmo na rota do avião`],
    [`Bird strike! The plane is hit by a pigeon`, `Choque com um pombo! O avião é atingido por um pombo`],
    [`A building explodes into debris after a crash`, `Um prédio desfaz-se em destroços depois de uma queda`],
    [`The plane store showing the Airbus A320`, `A loja de aviões a mostrar o Airbus A320`],
    [`The Airbus A320 flying through the storm`, `O Airbus A320 a voar na tempestade`],
    [`Plane Insane app icon: a red airplane`, `Ícone da app Plane Insane: um avião vermelho`],
    [`Plane Insane gameplay video`, `Vídeo de jogo do Plane Insane`],
    [`Plane Insane screenshots`, `Capturas de ecrã do Plane Insane`],
    [`Inspired by real aviation`, `Inspirado na aviação real`],
    [`The aircraft are modelled on real airplanes, in both name and look: a red Cessna to start with, and an Airbus A320 to save up for.`, `As aeronaves são baseadas em aviões reais, no nome e no aspeto: um Cessna vermelho para começar e um Airbus A320 para poupar moedas.`],
    [`Every other element of the game is based on a real-world counterpart too, with its real name and a faithful look.`, `Todos os outros elementos do jogo também se baseiam em componentes reais, com a sua designação real e um aspeto fiel.`],
    [`Cessna in the plane store`, `Cessna na loja de aviões`],
    [`Airbus A320 in flight`, `Airbus A320 em voo`],
    [`Cessna`, `Cessna`],
    [`Airbus A320`, `Airbus A320`],
    [`Behind the game`, `Por trás do jogo`],
    [`Plane Insane is designed, drawn and programmed end to end by one person at SrNando Company.`, `O Plane Insane é desenhado, ilustrado e programado de ponta a ponta por uma só pessoa, na SrNando Company.`],
    [`Android · ARM64`, `Android · ARM64`],
    [`Vector art (Illustrator)`, `Arte vetorial (Illustrator)`],
    [`Want to play it first?`, `Queres jogar primeiro?`],
    [`The game is being prepared for Google Play. Send me a message and I'll let you know the day it goes live — or ask for a test build.`, `O jogo está a ser preparado para a Google Play. Envia-me uma mensagem e aviso-te no dia em que sair — ou pede uma versão de teste.`],
    [`Email me`, `Envia-me um email`],
    [`Contact page`, `Página de contactos`],
    [`Have a game or app idea of your own? Request a quote →`, `Tens uma ideia de jogo ou app? <a href="budget.html">Pede um orçamento →</a>`],

    [`Where Plane Insane could fly next`, `Para onde o Plane Insane pode voar a seguir`],
    [`The first version is just the start. These are the ideas on the drawing board — plans, not promises, and the order may change.`, `A primeira versão é só o começo. Estas são as ideias em cima da mesa — planos, não promessas, e a ordem pode mudar.`],
    [`Planes`, `Aviões`],
    [`Game modes`, `Modos de jogo`],
    [`Maps`, `Mapas`],
    [`Features`, `Funcionalidades`],
    [`Economy`, `Economia`],
    [`A whole hangar of aircraft`, `Um hangar inteiro de aeronaves`],
    [`Beyond the Cessna and the A320, the idea is to fly a full range of real aircraft, each one with its own skins.`, `Além do Cessna e do A320, a ideia é voar uma gama completa de aeronaves reais, cada uma com as suas skins.`],
    [`Light plane`, `Avioneta`],
    [`Airbus A321`, `Airbus A321`],
    [`Airbus A330`, `Airbus A330`],
    [`Embraer E190/E195`, `Embraer E190/E195`],
    [`Helicopter`, `Helicóptero`],
    [`Jet`, `Avião a jato`],
    [`Military aircraft`, `Aviões militares`],
    [`Build your plane, part by part`, `Monta o teu avião, peça a peça`],
    [`Assemble your own aircraft from separate parts. Each part has its own health bar: it loses health when you hit obstacles and recovers with a special feature.`, `Monta a tua própria aeronave com peças separadas. Cada peça tem a sua barra de vida: perde vida quando bates em obstáculos e recupera com uma funcionalidade especial.`],
    [`Wings`, `Asas`],
    [`Engines`, `Motores`],
    [`Tail`, `Cauda`],
    [`Body`, `Corpo`],
    [`Nose`, `Cabeça`],
    [`Three ways to play`, `Três maneiras de jogar`],
    [`Skyline`, `Skyline`],
    [`The classic city run, made for farming coins.`, `A corrida clássica pela cidade, feita para juntar moedas.`],
    [`Countries`, `Países`],
    [`Fly over maps based on real countries and earn XP in flight hours.`, `Voa em mapas baseados em países reais e ganha XP em horas de voo.`],
    [`Online`, `Online`],
    [`Compete to climb the tiers: head-to-head 1 vs 1 duels or a 5-player race.`, `Compete para subir de nível: duelos 1 contra 1 ou uma corrida de 5 jogadores.`],
    [`Fly around the world`, `Voa à volta do mundo`],
    [`Maps based on countries, in the same spirit as the real-world look of the game.`, `Mapas baseados em países, no mesmo espírito do aspeto fiel à realidade do jogo.`],
    [`Comic and special features`, `Funcionalidades cómicas e especiais`],
    [`More comic gags along the way, plus special abilities that show up on the maps and give a small advantage if you manage to grab them.`, `Mais gags cómicos pelo caminho e habilidades especiais que vão aparecendo nos mapas e dão uma pequena vantagem se conseguires apanhá-las.`],
    [`Coins that matter`, `Moedas que contam`],
    [`Coins stay at the heart of the game, to unlock planes, skins and parts as the hangar grows.`, `As moedas continuam no centro do jogo, para desbloquear aviões, skins e peças à medida que o hangar cresce.`],
    [`Your ideas for Plane Insane`, `As tuas ideias para o Plane Insane`],
    [`Got an idea for a plane, a map, a crash or a game mode? Share it here. Ideas are read before they go up, and the good ones end up on the wall below.`, `Tens uma ideia para um avião, um mapa, uma queda ou um modo de jogo? Partilha-a aqui. As ideias são lidas antes de subirem e as boas vão parar ao mural ao lado.`],
    [`Name or nickname`, `Nome ou pseudónimo`],
    [`e.g. Ana or SkyPilot42`, `ex.: Ana ou PilotoDoCeu42`],
    [`Your idea`, `A tua ideia`],
    [`Describe your idea in a few lines…`, `Descreve a tua ideia em poucas linhas…`],
    [`You can use your real name or a nickname. By sending, you agree that this name and your idea may be shown publicly on this page.`, `Podes usar o teu nome verdadeiro ou um pseudónimo. Ao enviar, aceitas que este nome e a tua ideia possam ser mostrados publicamente nesta página.`],
    [`Send my idea`, `Enviar a minha ideia`],
    [`The idea wall`, `O mural de ideias`],
    [`No ideas on the wall yet. Be the first!`, `Ainda não há ideias no mural. Sê o primeiro!`],
    [`Player reviews`, `Opiniões dos jogadores`],
    [`Tried Plane Insane? Tell other pilots what you think. Reviews are read before they go up.`, `Experimentaste o Plane Insane? Diz aos outros pilotos o que achas. As opiniões são lidas antes de subirem.`],
    [`Your rating`, `A tua classificação`],
    [`5 stars`, `5 estrelas`],
    [`4 stars`, `4 estrelas`],
    [`3 stars`, `3 estrelas`],
    [`2 stars`, `2 estrelas`],
    [`1 star`, `1 estrela`],
    [`Your review`, `A tua opinião`],
    [`What did you like? What could be better?`, `Do que gostaste? O que podia ser melhor?`],
    [`You can use your real name or a nickname. By sending, you agree that this name and your review may be shown publicly on this page.`, `Podes usar o teu nome verdadeiro ou um pseudónimo. Ao enviar, aceitas que este nome e a tua opinião possam ser mostrados publicamente nesta página.`],
    [`Send my review`, `Enviar a minha opinião`],
    [`No reviews yet`, `Ainda sem opiniões`],
    [`Join the testers and play Plane Insane before it goes public on Google Play. No invite needed — you need an Android phone and a Google account.`, `Junta-te aos testadores e joga o Plane Insane antes de sair na Google Play. Não precisas de convite — só de um telemóvel Android e de uma conta Google.`],
    [`Join the Google Group`, `Entra no grupo do Google`],
    [`Use the same Google account as the Play Store on your phone.`, `Usa a mesma conta Google da Play Store do teu telemóvel.`],
    [`Join the group`, `Entrar no grupo`],
    [`Become a tester`, `Ser testador`],
    [`Open the test page with that account and tap "Become a tester".`, `Abre a página do teste com essa conta e carrega em «Tornar-me testador».`],
    [`Open the test page`, `Abrir a página do teste`],
    [`Install from Google Play`, `Instala pela Google Play`],
    [`It can take a few minutes to show up after you become a tester.`, `Depois de seres testador, pode demorar alguns minutos a aparecer.`],
    [`Get the game`, `Obter o jogo`],
    [`Play and tell me what you think`, `Joga e diz-me o que achas`],
    [`Keep the game installed for at least 14 days, then send me your bugs and ideas.`, `Mantém o jogo instalado pelo menos 14 dias e envia-me os erros que encontrares e as tuas ideias.`],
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

    // ---------- Accident Report: landing page (technical.html + portfolio card) ----------
    [`Accident Report — Incident Reporting Software | SrNando Company`, `Accident Report — Software de Registo de Incidentes | SrNando Company`],
    [`Accident Report is internal software for a company in the aviation sector, on Android and web: record incidents, attach photos, approve reports and follow safety trends.`, `O Accident Report é um software interno para uma empresa do setor da aviação, em Android e web: registe incidentes, anexe fotografias, aprove relatórios e acompanhe tendências de segurança.`],
    [`Internal software · Aviation · Android and Web`, `Software interno · Aviação · Android e Web`],
    [`Report an incident on the spot, not at the end of the day`, `Registe o incidente no local, e não só no fim do dia`],
    [`Accident Report is internal software built for a company in the aviation sector. The team records each incident on a phone or a computer, adds the photos, and follows it until it is approved and filed.`, `O Accident Report é um software interno desenvolvido para uma empresa do setor da aviação. A equipa regista cada incidente no telemóvel ou no computador, junta as fotografias e acompanha-o até ser aprovado e arquivado.`],
    [`Try the demo`, `Experimentar a demo`],
    [`See the features`, `Ver as funcionalidades`],
    [`← Back to Portfolio`, `← Voltar ao Portefólio`],
    [`What it makes easier`, `O que o software facilita`],
    [`Paper forms, loose photos and files spread across e-mails give way to one place where every report is complete and easy to find.`, `Formulários em papel, fotografias soltas e ficheiros espalhados por e-mails dão lugar a um único sítio onde cada relatório está completo e é fácil de encontrar.`],
    [`Less paper`, `Menos papel`],
    [`The whole report is filled in on screen, with guided steps that show what is still missing.`, `Todo o relatório é preenchido no ecrã, com passos guiados que mostram o que ainda falta.`],
    [`Photos on the spot`, `Fotografias no local`],
    [`Take a picture with the phone or attach a document, and it stays together with its report.`, `Tire uma fotografia com o telemóvel ou anexe um documento, e fica tudo junto ao respetivo relatório.`],
    [`Nothing gets lost`, `Nada se perde`],
    [`Save a draft and finish later, even on another device.`, `Guarde um rascunho e termine mais tarde, mesmo noutro dispositivo.`],
    [`Everyone knows where it stands`, `Todos sabem em que ponto está`],
    [`Each report is pending, approved or rejected, and a rejection always comes with its reason.`, `Cada relatório está pendente, aprovado ou rejeitado, e uma rejeição vem sempre com o motivo.`],
    [`Android and Web`, `Android e Web`],
    [`The same system and the same information, wherever the work is.`, `O mesmo sistema e a mesma informação, onde quer que o trabalho esteja.`],
    [`Android app`, `Aplicação Android`],
    [`For operators and supervisors on the move: fill in reports and take photos right where it happens.`, `Para operadores e supervisores em movimento: preencha relatórios e tire fotografias no próprio local.`],
    [`In any browser at the office, with everything above plus the management area.`, `Em qualquer browser no escritório, com tudo o que está acima e ainda a área de gestão.`],
    [`A public copy with made-up data, separate from the real system. Pick a profile and sign in.`, `Uma cópia pública com dados inventados, separada do sistema real. Escolha um perfil e entre.`],
    [`Operator`, `Operador`],
    [`Admin`, `Administrador`],
    [`Password`, `Palavra-passe`],
    [`Create a report or continue a draft.`, `Crie um relatório ou continue um rascunho.`],
    [`Choose a shift and review its pending reports.`, `Escolha um turno e reveja os relatórios pendentes.`],
    [`Explore the charts and the management area.`, `Explore os gráficos e a área de gestão.`],
    [`Good to know: please do not type real names, plates or personal data. The demo starts again from zero every night.`, `<strong>Bom saber:</strong> não escreva nomes, matrículas ou dados pessoais reais. A demo recomeça do zero todas as noites.`],
    [`▶ Open the live demo`, `▶ Abrir a demo ao vivo`],
    [`Need something like this for your team?`, `Precisa de algo assim para a sua equipa?`],
    [`Tell me how your team works today and I'll show you how software can make it simpler.`, `Conte-me como a sua equipa trabalha hoje e mostro-lhe como o software pode simplificar.`],
    [`Contact me`, `Fale comigo`],
    [`Download the user manual (PDF)`, `Descarregar o manual do utilizador (PDF)`],
    [`Internal software for a company in the aviation sector, on Android and web. The team records incidents with photos and documents, supervisors approve them, and management follows safety trends.`, `Software interno para uma empresa do setor da aviação, em Android e web. A equipa regista incidentes com fotografias e documentos, os supervisores aprovam-nos e a gestão acompanha as tendências de segurança.`],
    [`Internal software`, `Software interno`],
    [`Aviation`, `Aviação`],
    [`Guided report`, `Relatório guiado`],
    [`People, vehicles and damage`, `Pessoas, veículos e danos`],
    [`Photos and documents`, `Fotografias e documentos`],
    [`Causes and risk level`, `Causas e nível de risco`],
    [`Preventive measures`, `Medidas preventivas`],
    [`Drafts`, `Rascunhos`],
    [`Pending approvals`, `Aprovações pendentes`],
    [`Critical alerts`, `Alertas críticos`],
    [`Team performance`, `Desempenho da equipa`],
    [`Staff records`, `Fichas dos colaboradores`],
    [`Vehicle fleet`, `Frota de veículos`],
    [`Excel export`, `Exportação para Excel`],
    [`How a report is generated`, `Como é gerado um relatório`],
    [`The operator fills in a form and the software builds the official document. Nobody has to lay out or retype anything.`, `O operador preenche um formulário e o software constrói o documento oficial. Ninguém tem de paginar ou voltar a escrever nada.`],
    [`Numbering`, `Numeração`],
    [`Each new report receives its number automatically, such as RPT-001, printed on every page.`, `Cada novo relatório recebe o número automaticamente, por exemplo RPT-001, impresso em todas as páginas.`],
    [`Filling in`, `Preenchimento`],
    [`The sections turn green as they are completed. The work can be saved as a draft at any point.`, `As secções ficam verdes à medida que são concluídas. O trabalho pode ser guardado como rascunho a qualquer momento.`],
    [`Generate Document`, `Gerar o documento`],
    [`One button fills the company's report template, builds the PDF and packs it together with the photos and documents, sorted into folders.`, `Um botão preenche o modelo de relatório da empresa, cria o PDF e junta-o às fotografias e documentos, organizados em pastas.`],
    [`Validation`, `Validação`],
    [`The report is pending until a supervisor approves it or rejects it with a reason.`, `O relatório fica pendente até um supervisor o aprovar ou o rejeitar com um motivo.`],
    [`Revision, when needed`, `Revisão, quando necessário`],
    [`An administrator can correct a pending or rejected report. It keeps the same number with a revision mark (RPT-001 RV1) and the earlier versions stay in the history.`, `Um administrador pode corrigir um relatório pendente ou rejeitado. Mantém o mesmo número com a indicação da revisão (RPT-001 RV1) e as versões anteriores ficam no histórico.`],
    [`Final`, `Versão final`],
    [`An approved report is locked and can no longer be changed. Only then does it count for safety scores and preventive measures.`, `Um relatório aprovado fica bloqueado e já não pode ser alterado. Só então conta para as pontuações de segurança e as medidas preventivas.`],
    [`Stamps and signatures`, `Carimbos e assinaturas`],
    [`The document itself shows where the report stands, so a copy can never be mistaken for the validated one.`, `O próprio documento mostra em que ponto está o relatório, para que uma cópia nunca se confunda com a versão validada.`],
    [`Waiting for validation`, `A aguardar validação`],
    [`A copy downloaded before validation carries a large stamp across every page.`, `Uma cópia descarregada antes da validação leva um carimbo grande em todas as páginas.`],
    [`Rejected`, `Rejeitado`],
    [`The stamp changes, and the author can read the reason in the app.`, `O carimbo muda, e o autor pode consultar o motivo na aplicação.`],
    [`Approved`, `Aprovado`],
    [`No stamp across the pages: a clean document, signed off on the last page.`, `Sem carimbo sobre as páginas: um documento limpo, assinado na última página.`],
    [`When a supervisor or administrator decides, the signature block on the last page is filled in automatically with three names:`, `Quando um supervisor ou administrador decide, o bloco de assinaturas na última página é preenchido automaticamente com três nomes:`],
    [`Who approved or rejected the report`, `Quem aprovou ou rejeitou o relatório`],
    [`The employee referred to in the incident`, `O colaborador referido no incidente`],
    [`Who wrote the report`, `Quem redigiu o relatório`],
    [`Each person signs in and sees only what their role needs.`, `Cada pessoa inicia sessão e vê apenas o que o seu perfil precisa.`],
    [`10 features · phone or computer`, `10 funcionalidades · telemóvel ou computador`],
    [`Vehicle selection`, `Escolha do veículo`],
    [`Starts the report by picking the vehicle involved from the fleet list.`, `Começa o relatório escolhendo o veículo envolvido na lista da frota.`],
    [`Six sections, filled in any order. The document can only be generated once nothing is missing.`, `Seis secções, preenchidas por qualquer ordem. O documento só pode ser gerado quando nada falta.`],
    [`Incident classification`, `Classificação do incidente`],
    [`What was involved (aircraft, ground vehicle, person or other) and what kind of damage it caused.`, `O que esteve envolvido (aeronave, veículo de terra, pessoa ou outro) e que tipo de danos causou.`],
    [`Date, time and place, drivers and vehicles, description of the damage and its estimated cost.`, `Data, hora e local, condutores e veículos, descrição dos danos e custo estimado.`],
    [`Take a photo with the phone or attach a file. Each item can be renamed or removed.`, `Tire uma fotografia com o telemóvel ou anexe um ficheiro. Cada item pode ser renomeado ou removido.`],
    [`Why it happened, how serious it is and how often it happens. The risk level is worked out automatically.`, `Porque aconteceu, qual a gravidade e com que frequência acontece. O nível de risco é calculado automaticamente.`],
    [`Choose a measure from the shared list or add a new one.`, `Escolha uma medida da lista partilhada ou acrescente uma nova.`],
    [`Stop and carry on later, even on another device.`, `Pare e continue depois, mesmo noutro dispositivo.`],
    [`Document generation`, `Geração do documento`],
    [`One button creates the report and sends it to the supervisor.`, `Um botão cria o relatório e envia-o ao supervisor.`],
    [`My reports`, `Os meus relatórios`],
    [`Follow the state of each report, see who validated it or why it was rejected, and download it.`, `Acompanhe o estado de cada relatório, veja quem o validou ou porque foi rejeitado, e descarregue-o.`],
    [`Supervisor`, `Supervisor`],
    [`8 features · phone or computer`, `8 funcionalidades · telemóvel ou computador`],
    [`Shift selection`, `Escolha do turno`],
    [`Sees the reports of the chosen shift.`, `Vê os relatórios do turno escolhido.`],
    [`Team reports`, `Relatórios da equipa`],
    [`All the reports made by the team, with their state and risk level.`, `Todos os relatórios feitos pela equipa, com o estado e o nível de risco.`],
    [`The reports waiting for a decision, ready to open and read.`, `Os relatórios que aguardam decisão, prontos a abrir e ler.`],
    [`Approve`, `Aprovar`],
    [`Validates the report, fills in the signature block and makes it final.`, `Valida o relatório, preenche o bloco de assinaturas e torna-o definitivo.`],
    [`Reject with a reason`, `Rejeitar com motivo`],
    [`A short explanation is mandatory, so the author knows what is wrong.`, `É obrigatória uma explicação curta, para o autor saber o que está errado.`],
    [`Pending cases with a high risk level are highlighted in red, to be dealt with first.`, `Os casos pendentes com nível de risco elevado aparecem a vermelho, para serem tratados primeiro.`],
    [`Charts of the team's reports over the last 7, 14 or 30 days.`, `Gráficos dos relatórios da equipa nos últimos 7, 14 ou 30 dias.`],
    [`Own reports`, `Relatórios próprios`],
    [`Can also report incidents, with the same steps as an operator.`, `Também pode registar incidentes, com os mesmos passos de um operador.`],
    [`12 features · web only`, `12 funcionalidades · apenas na web`],
    [`Statistics dashboard`, `Painel de estatísticas`],
    [`Totals and charts by day, state, risk level, vehicle and reason for rejection.`, `Totais e gráficos por dia, estado, nível de risco, veículo e motivo de rejeição.`],
    [`Notifications`, `Notificações`],
    [`A bell warns of new, approved and rejected reports, forgotten drafts and deadlines or licences about to expire.`, `Um sino avisa de relatórios novos, aprovados e rejeitados, rascunhos esquecidos e prazos ou licenças quase a terminar.`],
    [`Report revision`, `Revisão de relatórios`],
    [`Corrects a pending or rejected report, notes what changed and keeps the history of versions.`, `Corrige um relatório pendente ou rejeitado, regista o que mudou e guarda o histórico das versões.`],
    [`Final validation`, `Validação final`],
    [`A revised report can only be approved or rejected by an administrator.`, `Um relatório revisto só pode ser aprovado ou rejeitado por um administrador.`],
    [`Drafts overview`, `Rascunhos em curso`],
    [`Shows what was started but not yet sent, and for how long.`, `Mostra o que foi começado mas ainda não enviado, e há quanto tempo.`],
    [`Users`, `Utilizadores`],
    [`Creates accounts, sets each person's role and removes access immediately when someone leaves.`, `Cria contas, define o perfil de cada pessoa e retira o acesso de imediato quando alguém sai.`],
    [`Details, safety score, licence validity and renewal history, plus a PDF with everything about one person.`, `Dados, pontuação de segurança, validade das licenças e histórico de renovações, além de um PDF com tudo sobre uma pessoa.`],
    [`Keeps the list of vehicles and shows how often each one is involved in incidents.`, `Mantém a lista de veículos e mostra com que frequência cada um está envolvido em incidentes.`],
    [`Shifts and case types`, `Turnos e tipos de caso`],
    [`Adjusts the lists the team chooses from, without needing a new version of the software.`, `Ajusta as listas onde a equipa escolhe, sem ser preciso uma nova versão do software.`],
    [`Preventive measures follow-up`, `Seguimento das medidas preventivas`],
    [`Sets deadlines, records when each measure was put in place and by whom.`, `Define prazos e regista quando cada medida foi aplicada e por quem.`],
    [`Takes any table, or all the information, to Excel.`, `Leva qualquer tabela, ou toda a informação, para o Excel.`],
    [`Built-in user guide`, `Guia de utilização integrado`],
    [`Simple flow charts that explain each role's day-to-day, also available as a PDF.`, `Esquemas simples que explicam o dia a dia de cada perfil, também disponíveis em PDF.`],
    [`For every role: passwords are renewed every 90 days, with a warning beforehand.`, `Para todos os perfis: a palavra-passe é renovada a cada 90 dias, com aviso antecipado.`],
    [`Built from scratch, 100% made to measure`, `Desenvolvido do zero, 100% à medida`],
    [`This is not an off-the-shelf product. Accident Report was developed from zero and fully customised to the client: their report template, their way of working, their teams and their approval rules.`, `Não é um produto de prateleira. O Accident Report foi desenvolvido do zero e é 100% personalizado e adaptado ao cliente: o seu modelo de relatório, a sua forma de trabalhar, as suas equipas e as suas regras de aprovação.`],
    // ---------- CriptoRadar: landing page (criptoradar.html) ----------
    [`CriptoRadar — Crypto Price Monitor | SrNando Company`, `CriptoRadar — Monitor de Preços de Criptomoedas | SrNando Company`],
    [`Follow cryptocurrency prices, keep a watchlist and a portfolio, get price alerts and an AI trend reading.`, `Acompanhe os preços das criptomoedas, guarde uma watchlist e um portefólio, receba alertas de preço e uma leitura de tendência por IA.`],
    [`Own product · Web · Beta`, `Produto próprio · Web · Beta`],
    [`The crypto market on one screen, with a warning when it matters`, `O mercado cripto num só ecrã, com aviso quando interessa`],
    [`CriptoRadar follows cryptocurrency prices, keeps your favourite coins and your portfolio together and lets you know when a price reaches your target.`, `O CriptoRadar acompanha os preços das criptomoedas, junta as suas moedas favoritas e o seu portefólio e avisa quando um preço atinge o seu objetivo.`],
    [`▶ Open the app`, `▶ Abrir a aplicação`],
    [`CriptoRadar dashboard with market totals and the Bitcoin chart`, `Painel do CriptoRadar com os totais do mercado e o gráfico da Bitcoin`],
    [`Designed and built from scratch`, `Desenhado e desenvolvido do zero`],
    [`CriptoRadar is a SrNando Company product, created end to end: the idea, the design, the accounts, the subscriptions and the alerts.`, `O CriptoRadar é um produto da SrNando Company, criado de ponta a ponta: a ideia, o desenho, as contas, as subscrições e os alertas.`],
    [`No need to keep several sites open or to watch prices all day.`, `Deixa de ser preciso ter vários sites abertos ou passar o dia a olhar para os preços.`],
    [`Everything in one place`, `Tudo num só sítio`],
    [`Market totals, prices, charts, favourites and portfolio in the same app.`, `Totais do mercado, preços, gráficos, favoritas e portefólio na mesma aplicação.`],
    [`Alerts instead of watching`, `Alertas em vez de vigiar`],
    [`Set a target price once and get a notification when it is reached.`, `Defina um preço-alvo uma vez e receba um aviso quando for atingido.`],
    [`Know where you stand`, `Saber como está`],
    [`The portfolio shows what you invested, what it is worth now and the profit or loss.`, `O portefólio mostra o que investiu, quanto vale agora e o lucro ou prejuízo.`],
    [`Try it without an account`, `Experimentar sem conta`],
    [`The dashboard opens straight away, and you can sign up later.`, `O painel abre de imediato e pode criar conta mais tarde.`],
    [`How a price alert works`, `Como funciona um alerta de preço`],
    [`Pick a coin`, `Escolher a moeda`],
    [`Press the bell next to any coin.`, `Carregue no sino ao lado de qualquer moeda.`],
    [`Set the target`, `Definir o objetivo`],
    [`Above or below a price, typed by hand or with the +5%, +10%, -5% and -10% shortcuts. You can add a note.`, `Acima ou abaixo de um preço, escrito à mão ou com os atalhos +5%, +10%, -5% e -10%. Pode juntar uma nota.`],
    [`Follow the progress`, `Acompanhar o progresso`],
    [`The alerts page shows the current price and how close it is to the target.`, `A página de alertas mostra o preço atual e quão perto está do objetivo.`],
    [`Get notified`, `Receber o aviso`],
    [`A browser notification with the app open and, on the Pro and Trader plans, an email even with the app closed.`, `Uma notificação no browser com a aplicação aberta e, nos planos Pro e Trader, um email mesmo com a aplicação fechada.`],
    [`AI trend`, `Tendência IA`],
    [`On the Pro and Trader plans, one button gives a reading of the chosen coin for three horizons.`, `Nos planos Pro e Trader, um botão dá uma leitura da moeda escolhida para três horizontes.`],
    [`Short term`, `Curto prazo`],
    [`Days: buy, sell or neutral, with a reference price.`, `Dias: compra, venda ou neutro, com um preço de referência.`],
    [`Medium term`, `Médio prazo`],
    [`Weeks: the same reading over a wider window.`, `Semanas: a mesma leitura numa janela mais alargada.`],
    [`Long term`, `Longo prazo`],
    [`Months, with a one-line summary of the picture.`, `Meses, com um resumo numa frase.`],
    [`The trend is informative and generated automatically from recent price changes. It is not financial advice.`, `A tendência é informativa e gerada automaticamente a partir das variações recentes de preço. Não é aconselhamento financeiro.`],
    [`Three plans: each one includes what comes before it.`, `Três planos: cada um inclui o que está nos anteriores.`],
    [`Market overview`, `Visão do mercado`],
    [`Total market value, volume over 24 hours and the weight of Bitcoin and Ethereum.`, `Valor total do mercado, volume das últimas 24 horas e o peso da Bitcoin e da Ethereum.`],
    [`Top 20 coins`, `Top 20 de moedas`],
    [`Price, change over 24 hours, change since the last update and market value, refreshed every 60 seconds.`, `Preço, variação em 24 horas, variação desde a última atualização e valor de mercado, atualizados a cada 60 segundos.`],
    [`Price chart`, `Gráfico de preço`],
    [`History of the last day or the last 7 days for the selected coin.`, `Histórico do último dia ou dos últimos 7 dias da moeda escolhida.`],
    [`Watchlist`, `Watchlist`],
    [`Up to 5 favourite coins on their own page. Needs an account.`, `Até 5 moedas favoritas numa página própria. Requer conta.`],
    [`Up to 3 entries, with current value and profit or loss.`, `Até 3 registos, com valor atual e lucro ou prejuízo.`],
    [`Price alerts`, `Alertas de preço`],
    [`Notifications in the browser while the app is open.`, `Notificações no browser enquanto a aplicação está aberta.`],
    [`Account and sync`, `Conta e sincronização`],
    [`Sign in with email or Google and find your watchlist, portfolio and alerts on any device.`, `Entre com email ou Google e encontre a sua watchlist, portefólio e alertas em qualquer dispositivo.`],
    [`Top 250 coins`, `Top 250 de moedas`],
    [`A much wider market, refreshed every 10 seconds.`, `Um mercado muito mais alargado, atualizado a cada 10 segundos.`],
    [`Longer history`, `Histórico alargado`],
    [`Charts of 30 days, 90 days and 1 year.`, `Gráficos de 30 dias, 90 dias e 1 ano.`],
    [`Intraday charts`, `Gráficos intradiários`],
    [`Movement over the last 30 seconds, 1 minute or 30 minutes.`, `O movimento dos últimos 30 segundos, 1 minuto ou 30 minutos.`],
    [`No limits`, `Sem limites`],
    [`Watchlist and portfolio with as many coins as you like.`, `Watchlist e portefólio com as moedas que quiser.`],
    [`Alerts by email`, `Alertas por email`],
    [`The warning arrives even with the app closed.`, `O aviso chega mesmo com a aplicação fechada.`],
    [`The short, medium and long term reading of any coin on screen.`, `A leitura de curto, médio e longo prazo de qualquer moeda no ecrã.`],
    [`Live prices`, `Preços ao vivo`],
    [`Prices that move second by second.`, `Preços que mexem segundo a segundo.`],
    [`Search any coin`, `Pesquisar qualquer moeda`],
    [`Find more than 17,000 cryptocurrencies, well beyond the top list.`, `Encontre mais de 17 000 criptomoedas, muito além da lista principal.`],
    [`Import transactions`, `Importar transações`],
    [`Load purchases from a CSV file, including Binance exports, with other currencies converted to dollars.`, `Carregue compras a partir de um ficheiro CSV, incluindo exportações da Binance, com outras moedas convertidas para dólares.`],
    [`Want to see it working?`, `Quer vê-lo a funcionar?`],
    [`Open the app and follow the market.`, `Abra a aplicação e acompanhe o mercado.`],
    // ---------- SummaryAI: landing page (summaryai.html) ----------
    [`SummaryAI — AI Text Summaries on Android | SrNando Company`, `SummaryAI — Resumos de Texto com IA em Android | SrNando Company`],
    [`Paste a long text on your Android phone, choose the level of detail and get an AI summary in seconds.`, `Cole um texto longo no telemóvel Android, escolha o nível de detalhe e receba um resumo feito por IA em segundos.`],
    [`Own product · Android · Artificial intelligence`, `Produto próprio · Android · Inteligência artificial`],
    [`Long texts, summed up in seconds`, `Textos longos, resumidos em segundos`],
    [`SummaryAI is an Android app that turns a long text into a summary. Paste it, choose how much detail you want and read the result.`, `O SummaryAI é uma aplicação Android que transforma um texto longo num resumo. Cole o texto, escolha o detalhe que quer e leia o resultado.`],
    [`Ask for a demo`, `Pedir uma demonstração`],
    [`SummaryAI logo`, `Logótipo do SummaryAI`],
    [`SummaryAI is a SrNando Company product: the Android app and the service behind it were both created in house.`, `O SummaryAI é um produto da SrNando Company: a aplicação Android e o serviço que a suporta foram ambos criados por nós.`],
    [`For anyone with more to read than time to read it.`, `Para quem tem mais para ler do que tempo para o fazer.`],
    [`Read less`, `Ler menos`],
    [`Get the main ideas before deciding whether to read the whole text.`, `Fique com as ideias principais antes de decidir se lê o texto todo.`],
    [`Study faster`, `Estudar mais depressa`],
    [`Turn class notes and long articles into something you can revise.`, `Transforme apontamentos e artigos longos em algo que se consegue rever.`],
    [`You choose the detail`, `O detalhe é seu`],
    [`From a quick idea to a fuller version, with one tap.`, `De uma ideia rápida a uma versão mais completa, com um toque.`],
    [`Nothing to learn`, `Nada para aprender`],
    [`A single screen: text in, summary out.`, `Um único ecrã: entra o texto, sai o resumo.`],
    [`How it works`, `Como funciona`],
    [`Paste the text`, `Colar o texto`],
    [`An article, an email, notes or any other text.`, `Um artigo, um email, apontamentos ou outro texto qualquer.`],
    [`Choose the mode`, `Escolher o modo`],
    [`Short, normal or detailed.`, `Curto, normal ou detalhado.`],
    [`Summarize`, `Resumir`],
    [`One button sends the text to the AI.`, `Um botão envia o texto para a IA.`],
    [`Read the result`, `Ler o resultado`],
    [`The summary appears on the same screen.`, `O resumo aparece no mesmo ecrã.`],
    [`Text box`, `Caixa de texto`],
    [`Paste or type the content you want to summarize.`, `Cole ou escreva o conteúdo que quer resumir.`],
    [`Three summary modes`, `Três modos de resumo`],
    [`Short for the central idea, normal for a balanced summary, detailed for more points.`, `Curto para a ideia central, normal para um resumo equilibrado, detalhado para mais pontos.`],
    [`Summary by artificial intelligence`, `Resumo por inteligência artificial`],
    [`The text is processed by a language model through the SrNando Company server, so it needs an internet connection.`, `O texto é tratado por um modelo de linguagem através do servidor da SrNando Company, pelo que precisa de ligação à internet.`],
    [`Clear feedback`, `Estado sempre visível`],
    [`A progress indicator while the summary is being written and a message if something fails.`, `Um indicador enquanto o resumo está a ser escrito e uma mensagem se algo falhar.`],
    [`AI summaries can miss or distort details. Check the original text before relying on them.`, `Os resumos feitos por IA podem omitir ou distorcer pormenores. Confirme no texto original antes de se basear neles.`],
    [`PDF summaries`, `Resumos de PDF`],
    [`Send a document and receive its summary.`, `Enviar um documento e receber o resumo.`],
    [`Account and history`, `Conta e histórico`],
    [`Web and iOS`, `Web e iOS`],
    [`The same tool beyond Android.`, `A mesma ferramenta para além do Android.`],
    [`A demonstration of the Android app is available on request.`, `A demonstração da aplicação Android está disponível a pedido.`],
    [`Where the project is heading`, `O rumo do projeto`],
    [`From a text summarizer to a study companion. What follows is planned and not yet in the app.`, `De um resumidor de texto a um companheiro de estudo. O que se segue está planeado e ainda não está na aplicação.`],
    [`Sign in to keep your summaries and go back to them whenever you need.`, `Iniciar sessão para guardar os resumos e voltar a eles quando precisar.`],
    [`Audio to PDF`, `Áudio para PDF`],
    [`A recording, such as a class, turned into text organised by topics in a PDF.`, `Uma gravação, como uma aula, transformada em texto organizado por tópicos num PDF.`],
    [`Credits`, `Créditos`],
    [`The more demanding features will use credits, which can be bought in packs or earned by watching ads.`, `As funcionalidades mais exigentes vão usar créditos, que se podem adquirir em pacotes ou ganhar ao ver anúncios.`],
    [`Pro subscription`, `Subscrição Pro`],
    [`Monthly or yearly, with credits every month and priority.`, `Mensal ou anual, com créditos todos os meses e prioridade.`],
    // ---------- Fuel Calculator: landing page (fuelcalculator.html) ----------
    [`Aviation Fuel Calculator — Android and iOS | SrNando Company`, `Calculadora de Combustível para Aviação — Android e iOS | SrNando Company`],
    [`A mobile calculator for aircraft fuelling: unit conversions, tank by tank figures and an immediate tolerance check.`, `Uma calculadora móvel para o abastecimento de aeronaves: conversões de unidades, valores tanque a tanque e verificação imediata da tolerância.`],
    [`Aviation · Android and iOS`, `Aviação · Android e iOS`],
    [`The fuelling maths, done and checked on the spot`, `As contas do abastecimento, feitas e verificadas no local`],
    [`Fuel Calculator is a mobile app for ground operations. It converts units, adds up the tanks and shows straight away whether the figures are within tolerance.`, `O Fuel Calculator é uma aplicação móvel para operações em terra. Converte unidades, soma os tanques e mostra logo se os valores estão dentro da tolerância.`],
    [`Fuel Calculator logo`, `Logótipo do Fuel Calculator`],
    [`Built from scratch, around real procedures`, `Feito do zero, à medida dos procedimentos`],
    [`Each calculator follows the way a specific airline operation works: its units, its tanks and its tolerances. There are five so far.`, `Cada calculadora segue a forma de trabalhar de uma operação aérea específica: as suas unidades, os seus tanques e as suas tolerâncias. Para já são cinco.`],
    [`Less mental arithmetic and less paper next to the aircraft.`, `Menos contas de cabeça e menos papel junto à aeronave.`],
    [`No manual conversions`, `Sem conversões à mão`],
    [`Pounds, kilos, litres and US gallons are converted for you.`, `Libras, quilos, litros e galões americanos são convertidos automaticamente.`],
    [`Errors show up at once`, `Os erros aparecem logo`],
    [`Green or red tells you whether the difference is acceptable.`, `Verde ou vermelho indica se a diferença é aceitável.`],
    [`Every step visible`, `Cada passo à vista`],
    [`The fill helper shows how each number was reached.`, `O assistente de preenchimento mostra como se chegou a cada número.`],
    [`Works without a network`, `Funciona sem rede`],
    [`The calculations are done on the phone.`, `Os cálculos são feitos no próprio telemóvel.`],
    [`Choose the operation`, `Escolher a operação`],
    [`Each airline has its own calculator.`, `Cada companhia tem a sua calculadora.`],
    [`Enter the figures`, `Introduzir os valores`],
    [`Fuel per tank, density and, where needed, aircraft family.`, `Combustível por tanque, densidade e, quando necessário, a família da aeronave.`],
    [`Totals and the quantity added appear as you type.`, `Os totais e a quantidade abastecida aparecem à medida que escreve.`],
    [`Confirm`, `Confirmar`],
    [`Check the tolerance indicator and use the values to fill in the paperwork.`, `Veja o indicador de tolerância e use os valores para preencher a documentação.`],
    [`Fuel reconciliation`, `Conferência do abastecimento`],
    [`Tank by tank`, `Tanque a tanque`],
    [`Fuel on arrival, requested and on departure for each tank, with tanks added or removed as needed.`, `Combustível à chegada, pedido e à partida em cada tanque, podendo acrescentar ou retirar tanques.`],
    [`Density and units`, `Densidade e unidades`],
    [`Uses the density of the fuel to convert between weight and volume.`, `Usa a densidade do combustível para converter entre peso e volume.`],
    [`Tolerance by aircraft`, `Tolerância por aeronave`],
    [`Limits for families such as A320, B737 or B777, according to the operation.`, `Limites para famílias como A320, B737 ou B777, conforme a operação.`],
    [`Litres pumped`, `Litros abastecidos`],
    [`Compares the litres delivered with the calculated figure and shows the discrepancy.`, `Compara os litros entregues com o valor calculado e mostra a discrepância.`],
    [`Fill helper`, `Assistente de preenchimento`],
    [`A step by step summary with every formula, ready to copy to the form.`, `Um resumo passo a passo com todas as fórmulas, pronto a passar para o formulário.`],
    [`Fuel distribution`, `Distribuição de combustível`],
    [`Automatic split`, `Divisão automática`],
    [`Type the total and the app shares it between the wing and centre tanks.`, `Escreva o total e a aplicação reparte-o pelos tanques das asas e central.`],
    [`Manual adjustment`, `Ajuste manual`],
    [`Each tank can also be filled in by hand, with the distributed total always in view.`, `Cada tanque também pode ser preenchido à mão, com o total distribuído sempre visível.`],
    [`Access`, `Acesso`],
    [`Licence activation`, `Ativação por licença`],
    [`The app is activated with a licence issued for each client and location.`, `A aplicação é ativada com uma licença emitida para cada cliente e local.`],
    [`Offline check`, `Verificação sem servidor`],
    [`The licence is validated on the device and can be exported as a backup.`, `A licença é validada no próprio aparelho e pode ser exportada como cópia de segurança.`],
    [`A support tool: it does not replace the official procedures and documents of each operator.`, `Uma ferramenta de apoio: não substitui os procedimentos e documentos oficiais de cada operador.`],
    [`A demonstration of the app is available on request.`, `A demonstração da aplicação está disponível a pedido.`],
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
