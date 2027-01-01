/* Contenuti dei case study, in italiano e inglese.
   L(it, en) restituisce il testo nella lingua attiva (vedi i18n.js).
   Ogni progetto è una sequenza di "blocchi" che main.js trasforma in markup:
   text · list · steps · stats · gallery · videos · highlight · palette · images. */
(function () {
  var L = window.I18N.L;

  window.PROJECTS = [
    {
      id: "buddyjob",
      name: "BuddyJob",
      tag: "Content Strategy · Creative Direction",
      color: "var(--lavender)",
      ink: "var(--mist)",
      cover: { src: "assets/buddyjob/brand/logo.webp", alt: L("Logo BuddyJob", "BuddyJob logo"), fit: "logo" },
      title: L("Parlare di lavoro senza far venire l'ansia.", "Talking about work without giving anyone anxiety."),
      // dato d'aggancio sotto il titolo della card
      hook: L("3,7M visualizzazioni · 2,6M account raggiunti", "3.7M views · 2.6M accounts reached"),
      desc: L(
        "Per BuddyJob seguo la comunicazione social dalla strategia all'esecuzione: ricerca, concept, copy, grafica e video, per far crescere la community e far conoscere i servizi di consulenza.",
        "For BuddyJob I run social communication from strategy to execution: research, concept, copy, design and video, to grow the community and make the career coaching services known."
      ),
      link: { href: "https://www.instagram.com/buddyjob_it/", label: "Instagram" },
      skills: ["Content Strategy", "Creative Direction", "Social Media Management", "Graphic Design", "Copywriting", "Video Editing", "Community Management", "Performance Analysis"],
      question: L("Far crescere una community.<br>E vendere consulenze, già che c'eravamo.", "Growing a community.<br>And selling coaching while we were at it."),
      // riga di sintesi sotto il titolo del case study
      meta: L("Content Marketing & Creative Direction · Career development · Team social di due persone",
        "Content Marketing & Creative Direction · Career development · Two-person social team"),
      // copertina del carosello red flags in evidenza nell'hero
      heroImg: { src: "assets/buddyjob/redflags/cover.webp", alt: L("Copertina del carosello 10 frasi che in un ambiente di lavoro sono red flags", "Cover of the carousel 10 phrases that are red flags in a workplace") },
      intro: [
        L("BuddyJob si occupa di orientamento e consulenza di carriera. Sui social parla a chi il lavoro lo sta cercando, cambiando o semplicemente vivendo: colloqui, stipendi, crescita, dinamiche aziendali. Temi leggerissimi, insomma.",
          "BuddyJob works in career guidance and coaching. On social it talks to people who are looking for work, changing it or simply living it: interviews, salaries, growth, office dynamics. Light topics, basically."),
        L("In un team social di due persone ho gestito in autonomia tutto il processo editoriale e creativo, dalla ricerca alla pubblicazione, contribuendo alla direzione creativa della comunicazione.",
          "In a two-person social team I ran the whole editorial and creative process on my own, from research to publishing, and helped shape the creative direction of the brand's communication.")
      ],
      blocks: [
        /* --- La sfida --- */
        { type: "text", kicker: L("La sfida", "The challenge"), title: L("Due obiettivi, un solo linguaggio.", "Two goals, one language."), paras: [
          L("Da una parte serviva visibilità: contenuti capaci di intercettare bisogni, conversazioni e trend del lavoro, e di costruire una community coinvolta. Dall'altra bisognava raccontare le consulenze di carriera e trasformare quell'attenzione in interesse per il servizio.",
            "On one side, the brand needed visibility: content that taps into the needs, conversations and trends of working life, and builds an engaged community. On the other, the career coaching had to be explained, turning that attention into interest in the service."),
          L("Ironia e attualità raggiungono tante persone; un servizio di consulenza chiede fiducia e approfondimento. Il mio lavoro è stato tenere insieme le due cose, senza sembrare né un meme ambulante né un manuale delle risorse umane.",
            "Irony and current events reach a lot of people; a coaching service asks for trust and depth. My job was to hold the two together, without sounding like either a walking meme or an HR handbook.")
        ] },
        { type: "highlight", html: L("Prima farsi notare. <em>Poi farsi scegliere.</em>", "Get noticed first. <em>Then get chosen.</em>") },

        /* --- Il mio ruolo --- */
        { type: "list", kicker: L("Il mio ruolo · dalla strategia all'esecuzione", "My role · from strategy to execution"), items: [
          ["Content Strategy", L("Target, ricerca su trend e dati, insight, piano editoriale, format e obiettivi di ogni contenuto.", "Audience, research on trends and data, insights, editorial plan, formats and the goal of each piece.")],
          ["Creative Direction", L("Concept, rubriche ricorrenti e linguaggio visivo, adattando l'identità del brand a ogni formato.", "Concepts, recurring series and visual language, adapting the brand identity to every format.")],
          ["Content Production", L("Caroselli, grafica, hook, caption e CTA, video e reel, meme e stories interattive.", "Carousels, design, hooks, captions and CTAs, videos and reels, memes and interactive stories.")],
          ["Community Management", L("Commenti, conversazioni e meccaniche interattive, con keyword e DM per distribuire risorse.", "Comments, conversations and interactive mechanics, using keywords and DMs to share resources.")],
          ["Performance & Optimization", L("Lettura di reach, visualizzazioni e interazioni per capire cosa funziona e migliorare hook, struttura e CTA.", "Reading reach, views and interactions to see what works and refine hooks, structure and CTAs.")]
        ] },

        /* --- I numeri --- */
        { type: "stats", kicker: L("I numeri", "The numbers"), items: [
          [36703, "", L("follower attuali", "current followers")],
          [3.7, "M", L("visualizzazioni", "views")],
          [2.6, "M", L("account raggiunti", "accounts reached")],
          [289, "K", L("interazioni", "interactions")],
          // in evidenza: la reach del carosello red flags (Case 05)
          [1.5, "M", L("reach di un singolo carosello", "reach of a single carousel"), "", true],
          [722, "", L("clic al link in bio", "link-in-bio clicks")]
        ],
          note: L("Follower aggiornati al 5 novembre 2026. Visualizzazioni, account raggiunti e interazioni vengono da rilevazioni precedenti; i clic al link in bio si riferiscono agli ultimi 90 giorni del periodo misurato.",
            "Followers as of November 5, 2026. Views, accounts reached and interactions come from earlier measurements; link-in-bio clicks refer to the last 90 days of the measured period.") },

        /* --- Ecosistema --- */
        { type: "list", kicker: L("Formati diversi, obiettivi diversi, una sola voce", "Different formats, different goals, one voice"), items: [
          [L("Dati e attualità", "Data & news"), L("Ricerche e notizie sul lavoro trasformate in caroselli chiari e condivisibili.", "Research and work news turned into clear, shareable carousels."), "case01"],
          [L("Intrattenimento", "Entertainment"), L("Meme e situazioni d'ufficio in cui riconoscersi e da mandare a un collega.", "Memes and office moments to recognize yourself in and send to a colleague."), "case02"],
          [L("Consigli di carriera", "Career advice"), L("Colloqui, aumenti, red flag e nuovi fenomeni: contenuti utili da salvare.", "Interviews, raises, red flags and new trends: useful content worth saving."), "case05"],
          [L("Servizi", "Services"), L("Problemi reali del pubblico come punto di partenza per raccontare la consulenza.", "People's real problems as the starting point for explaining coaching."), "case04"],
          [L("Stories e community", "Stories & community"), L("Domande e situazioni di lavoro, con l'articolo del blog inviato in DM a chi lo chiede.", "Questions and work situations, with the blog article sent by DM to whoever asks."), "community"]
        ] },

        /* --- Case 01 · Data Storytelling --- */
        { type: "text", anchor: "case01", kicker: "Case 01 · Data Storytelling", title: L("Gli italiani stanno scappando.", "Italians are leaving."), paras: [
          L("Un tema di cui si parla molto, ma quasi sempre per sentito dire. Sono partita dai dati ISTAT sugli italiani residenti all'estero e dal rapporto CNEL sui giovani expat, e ho scelto i numeri che raccontano davvero la storia: quanti partono, a che età, dove vanno, con quale formazione.",
            "A topic everyone talks about, but mostly on hearsay. I started from ISTAT data on Italians living abroad and the CNEL report on young expats, and picked the numbers that actually tell the story: how many leave, at what age, where they go and how educated they are."),
          L("Un dato per slide, numeri grandi, icone e mappe al posto delle tabelle, e la fonte sempre in basso: un tema denso diventa qualcosa che si legge in pochi secondi e si condivide.",
            "One figure per slide, big numbers, icons and maps instead of tables, and the source always at the bottom: a dense topic becomes something you can read in seconds and share.")
        ] },
        { type: "gallery", dir: "assets/buddyjob/data/", items: ["cover", "eta-media", "partenze-rientri", "europa", "formazione"] },

        /* --- Case 02 · Entertainment & Engagement --- */
        { type: "text", anchor: "case02", kicker: "Case 02 · Entertainment & Engagement", title: L("Non tutti i contenuti devono spiegare qualcosa.", "Not every piece of content has to explain something."), paras: [
          L("Dopo una settimana di contratti scaduti e potere d'acquisto, il feed ha bisogno di respirare. I meme partono da situazioni quotidiane, colloqui, manager, colleghi, e danno alla community qualcosa da mandare subito a qualcuno.",
            "After a week of expired contracts and purchasing power, the feed needs to breathe. The memes start from everyday situations, interviews, managers, colleagues, and give the community something to send to someone straight away.")
        ] },
        { type: "gallery", dir: "assets/buddyjob/meme/", items: ["drama", "work", "september"] },
        { type: "stats", small: true, items: [
          [223, "K", L("persone raggiunte", "people reached")], [29.6, "K", L("interazioni", "interactions")],
          // in evidenza: è il dato che conferma il testo (le condivisioni superano i like)
          [14.6, "K", L("condivisioni", "shares"), "", true],
          [13.1, "K", L("like/reazioni", "likes/reactions")], [1390, "", L("salvataggi", "saves")]
        ], note: L("Dati di un singolo meme.", "Figures for a single meme.") },
        { type: "text", small: true, paras: [L("Le condivisioni hanno superato i like: il contenuto non è stato solo apprezzato, è diventato qualcosa da mandare a un collega.",
          "Shares outpaced likes: the content wasn't just liked, it became something to send to a colleague.")] },

        /* --- Case 03 · Creative Campaign --- */
        { type: "text", kicker: "Case 03 · Creative Campaign", title: L("Un horror d'ufficio.", "An office horror."), paras: [
          L("Per Halloween le situazioni più temute della vita d'ufficio sono diventate locandine di film horror, con titolo, tagline e la stessa CTA: prenotare la prima call gratuita. Un format a struttura fissa, a cui si aggiungono nuovi titoli senza riprogettare nulla.",
            "For Halloween, the most dreaded moments of office life became horror movie posters, each with a title, a tagline and the same CTA: book your first free call. A fixed-structure format, where new titles can be added without redesigning anything."),
          '<a class="cb-link" href="#" data-next="horror" data-cursor="apri">' + L("Guarda la campagna completa", "See the full campaign") + " →</a>"
        ] },
        { type: "images", layout: "trio", ratio: "4/5", items: [
          { code: "The Ping", desc: L("L'hai letto. Ora non puoi più ignorarlo.", "You've read it. Now you can't ignore it."), src: "assets/buddyjob/halloween/the-ping.webp",
            alt: L("Locandina The Ping", "The Ping poster") },
          { code: "Smile", desc: L("Sorridi. Il manager ti sta guardando.", "Smile. Your manager is watching."), src: "assets/buddyjob/halloween/smile.webp",
            alt: L("Locandina Smile", "Smile poster") },
          { code: "Deadline", desc: L("Vuoi finire in tempo?", "Do you want to finish in time?"), src: "assets/buddyjob/halloween/deadline.webp",
            alt: L("Locandina Deadline", "Deadline poster") }
        ] },

        /* --- Case 04 · Product Communication --- */
        { type: "text", anchor: "case04", kicker: "Case 04 · Product Communication", title: L("Partire dal problema, non dal servizio.", "Start from the problem, not the service."), paras: [
          L("I contenuti sulle consulenze partono da difficoltà reali: una crescita che si blocca, un rapporto complicato con il manager, un cambio di carriera. Solo dopo arriva il ruolo della consulenza, con una narrazione autentica e coerente con il resto del profilo.",
            "The coaching content starts from real struggles: growth that stalls, a difficult relationship with a manager, a career change. Only then comes the role of coaching, told in a way that feels genuine and consistent with the rest of the profile.")
        ] },
        { type: "images", layout: "trio", ratio: "4/5", items: [
          { code: "BJ-04", desc: L("“Mi candido da mesi, ma non mi chiama nessuno.”", "“I've been applying for months, but nobody calls me back.”"), src: "assets/buddyjob/servizi/BJ-04.webp",
            alt: L("Carosello: “Mi candido da mesi, ma non mi chiama nessuno.”", "Carousel: “I've been applying for months, but nobody calls me back.”") },
          { code: "BJ-05", desc: L("Cosa facciamo in consulenza quando dici “So solo che così non posso continuare”", "What we do in coaching when you say “I just know I can't go on like this”"), src: "assets/buddyjob/servizi/BJ-05.webp",
            alt: L("Carosello: Cosa facciamo in consulenza quando dici “So solo che così non posso continuare”", "Carousel: What we do in coaching when you say “I just know I can't go on like this”") },
          { code: "BJ-06", desc: L("In quali momenti ti senti bravo nel tuo lavoro?", "When do you feel good at your job?"), src: "assets/buddyjob/servizi/BJ-06.webp",
            alt: L("Carosello: In quali momenti ti senti bravo nel tuo lavoro?", "Carousel: When do you feel good at your job?") }
        ] },

        /* --- Case 05 · Educational Storytelling --- */
        { type: "text", anchor: "case05", kicker: "Case 05 · Educational Storytelling", title: L("Leggere i commenti prima di scrivere il post.", "Reading the comments before writing the post."), paras: [
          L("Una notizia molto discussa aveva acceso una conversazione sui comportamenti normalizzati al lavoro. Invece di fermarmi alla notizia sono andata a leggere come ne parlavano le persone: nei commenti tornavano sempre le stesse frasi.",
            "A widely discussed news story had sparked a conversation about normalized behavior at work. Instead of stopping at the headline, I read how people were talking about it: the same phrases kept coming back in the comments.")
        ] },
        { type: "highlight", html: L("Da lì è nato: <em>“10 frasi che in un ambiente di lavoro sono red flags”</em>.", "That's where <em>“10 phrases that are red flags in a workplace”</em> came from.") },
        { type: "gallery", dir: "assets/buddyjob/redflags/", items: ["cover", "tutti-devono-saper-fare-tutto", "siamo-una-grande-famiglia", "io-non-faccio-pausa-pranzo", "ringrazia-di-avere-un-lavoro", "deve-essere-pronto-per-ieri", "puoi-rimanere-tanto", "ora-si-ricomincia", "faccio-questo-lavoro-da-20-anni", "sei-pagato-per-lavorare", "impegno-e-passione"] },
        { type: "stats", small: true, items: [
          [1.5, "M", L("persone raggiunte", "people reached"), "", true], [113, "K", L("interazioni", "interactions")], [29.4, "K", L("condivisioni", "shares")],
          [19.8, "K", L("salvataggi", "saves")]
        ], note: L("Un solo carosello, nessuna sponsorizzazione.", "One carousel, no paid promotion.") },
        { type: "text", title: L("Un fenomeno nuovo chiede una forma nuova.", "A new trend needs a new form."), paras: [
          L("Quando soft-on day e soft-off day sono entrati nella conversazione sul lavoro, ho approfondito il fenomeno e costruito un carosello che ne spiegasse significato e contesto. Fotografia, tipografia, collage e movimento cambiano lungo le slide seguendo il contenuto, invece di chiuderlo in un unico template.",
            "When soft-on days and soft-off days entered the conversation about work, I dug into the trend and built a carousel explaining what it means and where it comes from. Photography, type, collage and motion shift across the slides to follow the content, instead of locking it into a single template.")
        ] },
        { type: "gallery", dir: "assets/buddyjob/softdays/", items: ["cover", "switch", "pink", "equity", "animation-01.mp4", "soft-off-day", "fast-company", "non-sappiamo-ancora", "animation-02.mp4", "preferiresti"] },

        /* --- Video e community --- */
        { type: "text", anchor: "community", kicker: L("Video e community", "Video & community"), title: L("Alcune idee hanno bisogno di muoversi.", "Some ideas need to move."), paras: [
          L("Per i video scrivo lo script, giro e monto (e a volte ci metto pure la faccia). Il criterio è lo stesso dei caroselli: partire da quello che le persone vivono davvero al lavoro, a volte proprio dai loro commenti.",
            "For video I write the script, shoot and edit (and sometimes put my own face in it too). The approach is the same as the carousels: start from what people actually go through at work, sometimes straight from their comments."),
          L("Nelle stories la conversazione continua: domande e situazioni di lavoro a cui la community risponde, spesso collegate a un articolo del blog BuddyJob che arriva in DM a chi lo chiede con una keyword.",
            "In Stories the conversation keeps going: questions and work situations the community responds to, often linked to a BuddyJob blog article sent by DM to anyone who asks with a keyword.")
        ] },
        { type: "gallery", vertical: true, items: [
          { src: "assets/buddyjob/video/risposta-ai-commenti.mp4", poster: "assets/buddyjob/video/risposta-ai-commenti.webp" },
          { src: "assets/buddyjob/video/tutti-ci-lamentiamo.mp4", poster: "assets/buddyjob/video/tutti-ci-lamentiamo.webp" },
          { src: "assets/buddyjob/video/consulenza-di-carriera.mp4", poster: "assets/buddyjob/video/consulenza-di-carriera.webp" }
        ] },

        /* --- Processo --- */
        { type: "steps", kicker: L("Il processo", "The process"), items: [L("Ricerca", "Research"), "Insight", "Concept", "Design", L("Distribuzione", "Distribution"), L("Analisi", "Analysis")] },
        { type: "text", small: true, paras: [
          L("Ogni contenuto parte da un tema rilevante e da un insight trovato tra dati, notizie e conversazioni; poi angolo narrativo, format e direzione visiva, fino alla pubblicazione. I risultati decidono cosa migliorare nel contenuto successivo.",
            "Every piece starts from a relevant topic and an insight found in data, news and conversations; then the narrative angle, format and visual direction, all the way to publishing. The results decide what to improve in the next one."),
          L("Uso l'AI come supporto a ricerca, brainstorming e alcune fasi di produzione, mantenendo il controllo creativo e verificando ogni informazione. Strumenti: Illustrator, Photoshop, Premiere Pro, ChatGPT, Claude, Perplexity.",
            "I use AI to support research, brainstorming and some production steps, while keeping creative control and checking every piece of information. Tools: Illustrator, Photoshop, Premiere Pro, ChatGPT, Claude, Perplexity.")
        ] }
      ],
      closing: {
        title: L("Strategia e creatività,<br>nella stessa tazza.", "Strategy and creativity,<br>in the same mug."),
        text: L("Per BuddyJob ho lavorato sulla crescita della community e sulla comunicazione dei servizi, con contenuti pensati per obiettivi diversi. Dalla ricerca alla scrittura, dalla direzione creativa alla grafica e al video, fino alla lettura dei risultati: è così che mi piace lavorare. Tutto, e possibilmente bene.",
          "For BuddyJob I worked on both growing the community and communicating the services, with content built for different goals. From research to writing, from creative direction to design and video, all the way to reading the results: that's how I like to work. All of it, and preferably well.")
      }
    },
    {
      id: "epicode",
      name: "EPICODE",
      tag: "Social Media · Content Strategy",
      color: "var(--graphite)",
      ink: "var(--mist)",
      cover: { src: "assets/epicode/brand/logo-cover.webp", alt: L("Logo EPICODE", "EPICODE logo"), fit: "logo" },
      title: L("Capire il tech abbastanza da saperlo raccontare.", "Understanding tech well enough to explain it."),
      desc: L("Ricerca, contenuti e community management per costruire una voce tech competente, accessibile e riconoscibile.",
        "Research, content and community management to build a tech voice that's competent, accessible and recognizable."),
      link: { href: "https://www.instagram.com/epicode.official/", label: "Instagram" },
      skills: ["News Research", "Content Ideation", "Copywriting", "Editorial Design", "Publishing", "Community Management"],
      question: L("Come racconti il tech quando fino a ieri pensavi che Python fosse un serpente?", "How do you talk about tech when, until yesterday, you thought Python was a snake?"),
      intro: [
        L("Ho collaborato con il team marketing di EPICODE, realtà EdTech specializzata nella formazione tech, contribuendo alla comunicazione social del brand.",
          "I worked with the marketing team at EPICODE, an EdTech company specializing in tech education, contributing to the brand's social communication."),
        L("Il tech non era il mio settore (eufemismo): per questo ogni contenuto partiva dalla ricerca. Newsletter verticali, fonti di settore e confronto con il team mi servivano per capire prima di raccontare, e per trasformare temi spesso tecnici in contenuti comprensibili e attuali.",
          "Tech wasn't my field (understatement), so every piece of content started with research. Vertical newsletters, industry sources and back-and-forth with the team helped me understand before explaining, and turn often-technical topics into content that was clear and current."),
        L("Mi sono occupata dell'ideazione e produzione di contenuti per Instagram, tra caroselli, reel, stories interattive e format dedicati alla community. Ho lavorato sia su contenuti educational e di intrattenimento, sia sulla promozione di corsi, Master e Bachelor, adattando linguaggio, copy e visual ai diversi obiettivi di comunicazione.",
          "I came up with and produced content for Instagram: carousels, reels, interactive stories and community formats. I worked on educational and entertainment content as well as the promotion of courses, Master's and Bachelor's programs, adapting language, copy and visuals to each communication goal."),
        L("Ho seguito anche la gestione della community, soprattutto sui contenuti ADV, dove commenti, dubbi e obiezioni diventano parte del rapporto tra brand e pubblico. E ho contribuito al montaggio e all'adattamento dei video e alla valorizzazione delle testimonianze degli studenti, sempre in coerenza con l'identità visiva e il tone of voice del brand.",
          "I also handled community management, especially on ad content, where comments, doubts and objections become part of the relationship between brand and audience. And I helped edit and adapt videos and bring student testimonials to the fore, always in line with the brand's visual identity and tone of voice."),
        L("La direzione editoriale, sviluppata insieme al team, ruotava intorno a un concetto preciso: lo “zio tech”. Qualcuno che il settore lo conosce, ma te lo racconta senza mettersi in cattedra e senza dirti “ai miei tempi”.",
          "The editorial direction, developed with the team, revolved around one precise idea: the “tech uncle”. Someone who knows the field but explains it to you without lecturing, and without saying “back in my day”.")
      ],
      blocks: [
        { type: "highlight", html: L("Non dovevo sapere tutto. <em>Dovevo sapere dove cercare, cosa verificare e come renderlo comprensibile.</em>",
          "I didn't need to know everything. <em>I needed to know where to look, what to verify and how to make it understandable.</em>") },
        { type: "text", title: L("Prima capire. Poi tradurre.", "Understand first. Then translate."), paras: [
          L("Non arrivando dal settore tech, ho costruito una routine di ricerca che mi permettesse di orientarmi tra temi, linguaggi e notizie prima di trasformarli in contenuti.",
            "Not coming from the tech field, I built a research routine that let me navigate topics, languages and news before turning them into content."),
          L("Newsletter verticali, fonti di settore e approfondimenti diventano il punto di partenza. Il lavoro successivo consiste nel capire quale parte della storia è davvero interessante per la community e trovare il modo più semplice — ma non semplicistico — per raccontarla.",
            "Vertical newsletters, industry sources and deep dives became the starting point. The next step was understanding which part of the story was genuinely interesting for the community and finding the simplest — but not simplistic — way to tell it.")
        ] },
        { type: "steps", items: [L("Fonti", "Sources"), L("Ricerca", "Research"), L("Selezione", "Selection"), L("Angolo editoriale", "Editorial angle"), L("Contenuto", "Content")] },
        { type: "list", kicker: L("Una voce, più modi di farla vivere", "One voice, many ways to bring it to life"), items: [
          ["Relevance", L("News e cultura tech.", "Tech news and culture.")],
          ["Community", L("Meme, partecipazione e linguaggio condiviso.", "Memes, participation and shared language.")],
          ["Trust", L("Alumni e storie reali.", "Alumni and real stories.")]
        ] },
        { type: "text", kicker: L("Parte del sistema: Relevance", "Part of the system: Relevance"), title: L("Portare l'attualità tech dentro il feed, in modo comprensibile.", "Bringing tech current events into the feed, in an understandable way."), paras: [
          L("La ricerca partiva da newsletter e fonti verticali. Il lavoro non consisteva semplicemente nel riportare una notizia, ma nel capire quali temi potessero essere rilevanti per la community e trovare un angolo capace di renderli accessibili e interessanti.",
            "The research started from newsletters and vertical sources. The work wasn't just reporting a piece of news, but understanding which topics could be relevant to the community and finding an angle that made them accessible and interesting.")
        ] },
        { type: "highlight", html: L("Il post su Joseph Weizenbaum ed ELIZA parte dalla storia del primo chatbot per arrivare a una domanda contemporanea: <em>quale confine umano non dovrebbe mai superare l'intelligenza artificiale?</em>",
          "The post about Joseph Weizenbaum and ELIZA starts from the story of the first chatbot to arrive at a strikingly current question: <em>where is the human line that AI should never cross?</em>") },
        { type: "gallery", dir: "assets/epicode/eliza/", items: ["cover", "slide-2", "slide-3", "slide-4", "cta"] },
        { type: "stats", small: true, items: [[1067, "", L("interazioni nette", "net interactions")], [289, "", L("salvataggi", "saves")], [137, "", L("condivisioni", "shares")], [31, "", "follow"]] },
        { type: "text", kicker: L("Parte del sistema: Community", "Part of the system: Community"), title: L("Quando il contenuto lo sceglie anche la community.", "When the community picks the content too."), paras: [
          L("Ogni sabato il feed lasciava spazio ai meme creati dalla community EPICODE: parlare la lingua di chi il mondo tech lo vive davvero e creare un appuntamento riconoscibile.",
            "Every Saturday the feed made room for memes created by the EPICODE community: speaking the language of people who actually live in the tech world, and creating a recognizable weekly appointment."),
          L("Il format è poi diventato un vero torneo. Ogni martedì alcuni meme venivano messi in sfida nelle Stories: la community votava i preferiti e il risultato determinava anche l'ordine di pubblicazione.",
            "The format later became a real tournament. Every Tuesday a few memes were pitted against each other in Stories: the community voted for their favorites, and the vote also set the publishing order.")
        ] },
        { type: "gallery", dir: "assets/epicode/meme/", items: ["cybersecurity", "switch-compleanno", "token-ai", "windows-defender", "feature-produzione"] },
        { type: "highlight", html: L("Community crea.<br>Community vota.<br><em>Il brand rimette tutto in circolo.</em>", "Community creates.<br>Community votes.<br><em>The brand puts it all back into circulation.</em>") },
        { type: "gallery", dir: "assets/epicode/meme-tournament/", items: ["cover", "meme-1", "meme-2", "meme-3", "meme-4", "poll"] },
        { type: "stats", small: true, items: [
          [123963, "", L("visualizzazioni", "views")], [78.5, "K", L("persone raggiunte", "people reached")], [4875, "", L("interazioni", "interactions")],
          [1580, "", L("condivisioni", "shares")], [87, "", "follow"]
        ] },
        { type: "text", kicker: L("Parte del sistema: Trust", "Part of the system: Trust"), title: L("Far parlare il brand attraverso chi l'ha vissuto.", "Letting the brand speak through the people who lived it."), paras: [
          L("Le storie degli alumni rendono la promessa del brand più concreta attraverso persone, percorsi e lavori reali.",
            "Alumni stories ground the brand's promise in real people, real paths and real jobs."),
          L("Il format parte dalla persona, racconta cosa fa oggi, traduce il suo ruolo in attività comprensibili e ricostruisce il percorso che l'ha portata fin lì.",
            "The format starts from the person, tells what they do today, translates their role into understandable activities and retraces the path that got them there.")
        ] },
        { type: "gallery", dir: "assets/epicode/alumni/", items: ["cover", "linkedin-vs-davvero", "giornata-tipo", "panettiere-a-developer", "percorso-epicode", "lavoro-oggi", "cosa-ha-imparato", "final-story"] },
        { type: "text", title: L("A volte la risposta a un commento può diventare contenuto.", "Sometimes a reply to a comment can become content."), paras: [
          L("I video ADV di EPICODE generavano molti commenti: domande, dubbi, critiche. Insieme al team abbiamo trasformato alcune obiezioni ricorrenti in un set di Stories, con le persone di EPICODE a metterci la faccia.",
            "EPICODE's ad videos generated a lot of comments: questions, doubts, criticism. Together with the team we turned some recurring objections into a set of Stories, with the people of EPICODE putting their own faces to it.")
        ] },
        { type: "highlight", html: L("Dietro al logo, <em>persone riconoscibili.</em>", "Behind the logo, <em>recognizable people.</em>") },
        { type: "stats", kicker: L("Risultati generali · 1 giugno — 7 settembre 2026", "Overall results · June 1 — September 7, 2026"), items: [
          [36.3, "M", L("visualizzazioni", "views"), "+7,4%"],
          [4.9, "M", L("copertura", "reach"), "+16,8%"],
          [89.9, "K", L("interazioni con i contenuti", "content interactions"), "+54,7%"],
          [7661, "", L("nuovi follow", "new follows"), "+24,6%"],
          [148, "K", L("clic sul link", "link clicks"), "+15,2%"],
          [67, "K", L("visite al profilo", "profile visits"), "+36,3%"]
        ] },
        { type: "text", small: true, paras: [L("Alcuni contenuti sono stati supportati da campagne paid: le metriche generali comprendono distribuzione organica e a pagamento.",
          "Some content was supported by paid campaigns: the overall metrics include both organic and paid distribution.")] }
      ],
      closing: {
        title: L("Non serve appartenere a un settore per imparare a raccontarlo bene.", "You don't need to belong to an industry to learn how to tell its story well."),
        text: L("Su EPICODE ho imparato a costruire credibilità attraverso ricerca, ascolto e traduzione. Capire prima di scrivere, trovare fonti affidabili, scegliere l'angolo giusto e cambiare formato in base all'obiettivo.",
          "On EPICODE I learned to build credibility through research, listening and translation. Understanding before writing, finding reliable sources, choosing the right angle and changing format depending on the goal.")
      }
    },
    /* Suarez Company: i profili gestiti da novembre 2026. Le immagini usano il segnaposto (ph):
       finché un file manca resta il riquadro tratteggiato con codice e descrizione. */
    {
      id: "suarez",
      name: "Suarez Company",
      tag: "Social Media Strategy · Content Strategy",
      color: "var(--mist-3)",
      ink: "var(--graphite)",
      cover: { src: "assets/suarez/cover.webp", alt: L("Logo Suarez Company", "Suarez Company logo"), fit: "photo" },
      title: L("Cinque brand, una sedia sola.", "Five brands, one chair."),
      hook: L("5 brand, 1 persona: strategia, grafica, video e ADV", "5 brands, 1 person: strategy, design, video and ads"),
      desc: L("Da novembre racconto cinque brand di Suarez Company, dalla cura della casa ai profumi luxury: dal brainstorming al montaggio, senza cambiare sedia.",
        "Since November I've been telling the stories of five Suarez Company brands, from home care to luxury fragrances: from brainstorming to editing, without changing chairs."),
      secondary: L("Social Media Strategist · da novembre 2026", "Social Media Strategist · since November 2026"),
      link: { href: "https://www.suarezcompany.it/", label: "Suarez Company" },
      skills: ["Social Media Strategy", "Content Strategy", "Brand Positioning", "Graphic Design", "Video", "Influencer Marketing", "AI & Automation", "Email Marketing", "LinkedIn B2B", "Workflow Design"],
      question: L("Cinque brand, una persona sola.<br>Cosa potrebbe mai andare storto?", "Five brands, one person.<br>What could possibly go wrong?"),
      meta: L("Social Media Strategist · Suarez Company · da novembre 2026 · Eloderma, Nanì, Sweet Home, Sweet Car, Mhuar Parfum",
        "Social Media Strategist · Suarez Company · since November 2026 · Eloderma, Nanì, Sweet Home, Sweet Car, Mhuar Parfum"),
      intro: [
        L("A novembre sono entrata in Suarez Company come Social Media Strategist. In dotazione: cinque brand, cinque personalità e nessun libretto di istruzioni.",
          "In November I joined Suarez Company as Social Media Strategist. Standard equipment: five brands, five personalities and no instruction manual."),
        L("Da subito, due domande: come dare a ognuno la sua voce, e come non perdere il filo (né la testa).",
          "Two questions from day one: how to give each one its own voice, and how not to lose the thread (or my mind).")
      ],
      blocks: [
        /* --- In numeri --- */
        { type: "stats", kicker: L("Il lavoro in numeri", "The work in numbers"), items: [
          [5, "", L("brand", "brands")],
          [1, "", L("persona, cioè io", "person, meaning me")],
          [4, "", L("canali: Instagram, ADV, email, LinkedIn", "channels: Instagram, ads, email, LinkedIn")],
          [4, "", L("post a settimana per profilo, più le stories", "posts a week per profile, plus stories"), L("erano 3", "up from 3")],
          // in evidenza: il primo risultato concreto
          [15, "", L("ordini e-commerce dal primo Black Friday", "online orders from the first Black Friday"), "", true]
        ] },

        /* --- Come lavoro --- */
        { type: "text", kicker: L("Come lavoro", "How I work"), title: L("Dal brainstorming al montaggio, senza cambiare sedia.", "From brainstorming to editing, without changing chairs."), paras: [
          L("Strategia, grafiche, video e copy: lavoro praticamente da sola. Per stare dietro a cinque brand uso molto l'intelligenza artificiale e sto costruendo automazioni che mi fanno risparmiare tempo (e qualche caffè). Il piano editoriale di gennaio è già pronto.",
            "Strategy, graphics, video and copy: I work almost entirely on my own. To keep up with five brands I rely heavily on AI, and I'm building automations that save me time (and a few coffees). January's editorial plan is already done.")
        ] },
        { type: "list", kicker: L("Cosa seguo", "What I handle"), items: [
          [L("Strategia", "Strategy"), L("Posizionamento, tono di voce e piano editoriale per ogni brand.", "Positioning, tone of voice and editorial plan for every brand.")],
          [L("Contenuti", "Content"), L("Grafiche, caroselli, reel e copy, dall'idea alla pubblicazione.", "Graphics, carousels, reels and copy, from idea to publishing.")],
          [L("Campagne ADV", "Ad campaigns"), L("A partire dal Black Friday, per portare vendite sull'e-commerce.", "Starting with Black Friday, to drive sales to the online store.")],
          [L("Influencer marketing", "Influencer marketing"), L("Invii, collaborazioni e, per Mhuar, anche le fiere di settore.", "Product seeding, collaborations and, for Mhuar, trade fairs too.")],
          [L("Email marketing", "Email marketing"), L("Un'automazione per le comunicazioni email, in sviluppo.", "An automation for email communication, in development.")],
          [L("LinkedIn", "LinkedIn"), L("La parte B2B, soprattutto per Mhuar.", "The B2B side, especially for Mhuar.")],
          [L("Sistema di lavoro", "Workflow"), L("Notion e un gestionale costruito con Claude, per tenere tutto in ordine.", "Notion and a tracker built with Claude, to keep everything in order.")]
        ] },

        /* --- Black Friday: il primo obiettivo --- */
        { type: "text", kicker: L("Il primo obiettivo", "The first goal"), title: L("Portare le persone sull'e-commerce.", "Bringing people to the online store."), paras: [
          L("I prodotti Suarez si trovano nella grande distribuzione, ma c'è anche un e-commerce, e l'obiettivo che mi è stato dato fin dal primo giorno era far crescere le vendite lì. Sono arrivata a ridosso del Black Friday, che è un po' come entrare in cucina con il forno già acceso: ho lanciato subito una campagna su tutti i profili.",
            "Suarez products are sold in large retail chains, but there's also an online store, and from day one my goal was to grow sales there. I arrived right before Black Friday, which is a bit like walking into a kitchen with the oven already on: I launched a campaign across all profiles straight away.")
        ] },
        { type: "highlight", html: L("Lanciata venerdì 27 novembre e sponsorizzata per poco tempo: <em>15 ordini sull'e-commerce.</em>",
          "Launched on Friday, November 27 and promoted for just a short time: <em>15 orders on the online store.</em>") },

        /* --- I profili: una strategia per ognuno --- */
        { type: "text", kicker: L("I profili", "The profiles"), title: L("Una strategia per ogni profilo.", "A strategy for every profile."), paras: [
          L("Cinque brand, cinque caratteri diversi: prima di pubblicare ho deciso per ognuno cosa dire, con che tono e con quale linguaggio visivo. E una regola per tutti: meno prodotti, raccontati meglio.",
            "Five brands, five different characters: before publishing anything, I decided what each one should say, in what tone and with what visual language. And one rule for all of them: fewer products, told better.")
        ] },
        { type: "text", title: L("Eloderma", "Eloderma"), paras: [
          L("Quando sono arrivata, il feed era un insieme di prodotti senza una linea, ognuno con la sua grafica e il suo mondo: un po' come l'armadietto del bagno dopo un trasloco. Li ho raccolti in sottogruppi, con sei post ciascuno: le creme corpo, bagnoschiuma e shampoo di Eloderma Classic, la linea professionale Eloderma by ProViv. In mezzo, il Natale.",
            "When I arrived, the feed was a mix of products with no direction, each with its own graphics and world: a bit like a bathroom cabinet after a move. I grouped them into sub-ranges with six posts each: the body creams, the Eloderma Classic shower gels and shampoos, and the professional Eloderma by ProViv line. In between, Christmas."),
          L("Il tono è quello di una mamma per amica, caldo e familiare. “La mamma aveva ragione: la crema corpo va messa sempre.” La linea shower per uomo parla con la stessa vicinanza.",
            "The tone is that of a mom who's also your best friend, warm and familiar. “Mom was right: you should always put on body cream.” The men's shower line speaks with the same closeness."),
          '<a class="cb-link" href="https://www.instagram.com/eloderma.cleanser/" target="_blank" rel="noopener noreferrer" data-cursor="apri">@eloderma.cleanser ↗</a>'
        ] },
        { type: "list", kicker: L("Non solo prodotto", "Not just product"), items: [
          [L("Informativi", "Informative"), L("Come prendersi cura dei capelli, come si usa un prodotto e a cosa serve.", "How to care for your hair, how to use a product and what it's for.")],
          [L("Relatable", "Relatable"), L("Post da mandare a qualcuno, come i buoni propositi per il 2027: farsi la doccia con calma.", "Posts to send to someone, like the 2027 resolutions: take your time in the shower.")],
          [L("Estetici", "Aesthetic"), L("Immagini più curate, che fanno respirare il feed.", "More polished images that let the feed breathe.")]
        ] },
        { type: "images", layout: "pair", ratio: "4/7", items: [
          { code: "SZ-01", desc: L("Eloderma · feed prima", "Eloderma · feed before"), caption: L("Prima", "Before"), src: "assets/suarez/eloderma-prima.webp" },
          { code: "SZ-02", desc: L("Eloderma · feed dopo", "Eloderma · feed after"), caption: L("Dopo", "After"), src: "assets/suarez/eloderma-dopo.webp" }
        ] },
        { type: "text", title: L("Nanì", "Nanì"), paras: [
          L("Nanì profuma di dolci, e il feed doveva farlo capire al primo scroll. L'ho portato verso un'identità più giovane e bubbly: tanto rosa, un'estetica un po' brat, un tono simpatico. È un brand economico, e proprio per questo può parlare a tutti, dai 15 ai 60 anni.",
            "Nanì smells like dessert, and the feed had to say so at first scroll. I took it toward a younger, bubblier identity: lots of pink, a slightly brat aesthetic, a playful tone. It's an affordable brand, and that's exactly why it can speak to everyone, from 15 to 60."),
          L("Per Natale, niente catalogo completo: poche fragranze, raccontate tra video e grafiche pop, divertenti ed emozionali.",
            "For Christmas, no full catalog: just a few fragrances, told through videos and pop graphics that are fun and emotional."),
          L("Intanto è partito l'influencer marketing: prodotti inviati, tanti commenti positivi e persone che chiedono di collaborare. Piace, e si vede.",
            "Meanwhile influencer marketing kicked off: products sent, lots of positive comments and people asking to collaborate. People like it, and it shows."),
          '<a class="cb-link" href="https://www.instagram.com/nani_bysuarezcompany/" target="_blank" rel="noopener noreferrer" data-cursor="apri">@nani_bysuarezcompany ↗</a>'
        ] },
        { type: "images", layout: "pair", ratio: "4/7", items: [
          { code: "SZ-03", desc: L("Nanì · feed prima", "Nanì · feed before"), caption: L("Prima", "Before"), src: "assets/suarez/nani-prima.webp" },
          { code: "SZ-04", desc: L("Nanì · feed dopo", "Nanì · feed after"), caption: L("Dopo", "After"), src: "assets/suarez/nani-dopo.webp" }
        ] },
        { type: "text", title: L("Sweet Home", "Sweet Home"), paras: [
          L("Sweet Home parla di casa e bucato, e ha una missione: convincerti che il layering non si fa solo con crema e profumo, ma anche con il detersivo.",
            "Sweet Home is about home and laundry, and it's on a mission: to convince you that layering isn't just about body cream and perfume, but detergent too."),
          L("Per il calendario dell'avvento ho distribuito le promo su una decina di giorni, alternandole a stories interattive e consigli per la casa. Poi il feed ha cambiato look: più editoriale, più pulito, “profumato” anche solo a guardarlo.",
            "For the advent calendar I spread the promos over about ten days, alternating them with interactive stories and home tips. Then the feed got a new look: more editorial, cleaner, “fragrant” just to look at."),
          L("Da qui in avanti, sempre qualcosa di utile: una gift guide per Natale, come salvare il maglione preferito dopo le feste. Il prodotto è già sugli scaffali; il profilo serve a costruire fiducia.",
            "From here on, always something useful: a gift guide for Christmas, how to save your favorite sweater after the holidays. The product is already on the shelves; the profile is there to build trust."),
          '<a class="cb-link" href="https://www.instagram.com/sweethome_bysuarezcompany/" target="_blank" rel="noopener noreferrer" data-cursor="apri">@sweethome_bysuarezcompany ↗</a>'
        ] },
        { type: "highlight", html: L("Non voglio che lo compri perché è il più economico sullo scaffale. <em>Voglio che lo compri perché sappiamo il fatto nostro.</em>",
          "I don't want you to buy it because it's the cheapest on the shelf. <em>I want you to buy it because we know what we're doing.</em>") },
        { type: "images", layout: "pair", ratio: "4/7", items: [
          { code: "SZ-05", desc: L("Sweet Home · feed prima", "Sweet Home · feed before"), caption: L("Prima", "Before"), src: "assets/suarez/sweet-home-prima.webp" },
          { code: "SZ-06", desc: L("Sweet Home · feed dopo", "Sweet Home · feed after"), caption: L("Dopo", "After"), src: "assets/suarez/sweet-home-dopo.webp" }
        ] },
        { type: "text", title: L("Sweet Car", "Sweet Car"), paras: [
          L("È il profilo su cui pubblichiamo meno, ma ha un asso nella manica: Bubu, l'orsacchiotto che profuma la tua macchina. Il mio obiettivo? Farlo diventare il compagno di viaggio ufficiale dei travel blogger.",
            "It's the profile we post on least, but it has an ace up its sleeve: Bubu, the little teddy bear that makes your car smell good. My goal? To make him the official travel buddy of travel bloggers."),
          L("Così Bubu ha iniziato a parlare: vuole essere tuo amico e il tuo copilota. Nel feed sono arrivati elementi più simpatici e reel per costruire il suo mondo; per Natale, la capsule collection che dura solo una stagione.",
            "So Bubu started talking: he wants to be your friend and your co-pilot. The feed got more playful touches and reels to build his world; for Christmas, the capsule collection that only lasts one season."),
          L("Prossima tappa: la community. È lì che vedo più strada da fare (e Bubu è già in macchina).",
            "Next stop: the community. That's where I see the most road ahead (and Bubu is already in the car)."),
          '<a class="cb-link" href="https://www.instagram.com/sweetcar_bysuarezcompany/" target="_blank" rel="noopener noreferrer" data-cursor="apri">@sweetcar_bysuarezcompany ↗</a>'
        ] },
        { type: "images", layout: "pair", ratio: "4/7", items: [
          { code: "SZ-07", desc: L("Sweet Car · feed prima", "Sweet Car · feed before"), caption: L("Prima", "Before"), src: "assets/suarez/sweet-car-prima.webp" },
          { code: "SZ-08", desc: L("Sweet Car · feed dopo", "Sweet Car · feed after"), caption: L("Dopo", "After"), src: "assets/suarez/sweet-car-dopo.webp" }
        ] },
        { type: "text", title: "Mhuar Parfum", paras: [
          L("Mhuar è la linea di profumi luxury di Suarez, con un e-commerce e un pubblico internazionale tutti suoi. Per questo ha un progetto dedicato.",
            "Mhuar is Suarez's luxury fragrance line, with its own online store and international audience. That's why it has a project of its own."),
          '<a class="cb-link" href="#" data-next="mhuar" data-cursor="apri">' + L("Guarda il progetto Mhuar", "See the Mhuar project") + " →</a>"
        ] },

        /* --- Il sistema --- */
        { type: "text", kicker: L("Il sistema", "The system"), title: L("Cinque profili, un posto solo dove guardare.", "Five profiles, one place to look."), paras: [
          L("Cinque brand, più reparti coinvolti ed etichette che cambiano di continuo: serviva un posto dove tutto fosse in ordine prima di uscire. Così ho costruito un gestionale con Claude e un sistema di pagine su Notion.",
            "Five brands, several departments involved and labels that keep changing: I needed one place where everything was in order before going live. So I built a tracker with Claude and a system of pages in Notion.")
        ] },
        { type: "list", items: [
          [L("Gestionale dei contenuti", "Content tracker"), L("Ogni contenuto creato è tracciato, ordinato e facile da ritrovare per chiunque debba vederlo prima della pubblicazione.", "Every piece of content is tracked, organized and easy to find for anyone who needs to see it before it goes live.")],
          [L("Un calendario per profilo", "A calendar per profile"), L("Su Notion ogni profilo ha la sua pagina con il suo calendario, e un calendario condiviso li tiene insieme.", "In Notion each profile has its own page and calendar, and a shared calendar brings them together.")],
          [L("Anteprima del feed", "Feed preview"), L("Vedo il feed prima che venga pubblicato, così scelgo meglio l'ordine dei post.", "I can see the feed before it goes live, so I can choose the order of posts more carefully.")],
          [L("Competitor e influencer", "Competitors & influencers"), L("Il monitoraggio di competitor e influencer è raccolto nello stesso posto.", "Competitor and influencer monitoring lives in the same place.")],
          [L("Aperto agli altri reparti", "Open to other teams"), L("Gli altri reparti vedono cosa sto preparando e possono lasciare commenti prima della pubblicazione.", "Other departments can see what I'm preparing and leave comments before anything is published.")]
        ] },
        { type: "highlight", html: L("Quando etichette e prodotti cambiano di continuo, <em>controllare prima di pubblicare salva la giornata.</em>",
          "When labels and products keep changing, <em>checking before publishing saves the day.</em>") },
        { type: "images", layout: "pair", ratio: "5/4", items: [
          { code: "SZ-11", desc: L("Notion · la pagina principale: profili, oggi, questa settimana", "Notion · the main page: profiles, today, this week"), src: "assets/suarez/notion-profilo.webp",
            alt: L("Pagina Notion Suarezcompany con i cinque profili e i contenuti di oggi e della settimana", "Suarezcompany Notion page with the five profiles and today's and this week's content") },
          { code: "SZ-12", desc: L("Notion · i contenuti in uscita nei prossimi 7 giorni", "Notion · content going out in the next 7 days"), src: "assets/suarez/notion-calendario.webp",
            alt: L("Bacheca Notion dei contenuti in uscita nei prossimi 7 giorni, divisi per profilo", "Notion board of content going out in the next 7 days, grouped by profile") }
        ] },
        // TODO: screenshot competitor e influencer (SZ-14)
        { type: "images", layout: "pair", ratio: "4/3", items: [
          { code: "SZ-13", desc: L("Notion · la pagina di un profilo: anteprima del feed e calendario", "Notion · a profile page: feed preview and calendar"), src: "assets/suarez/anteprima-feed.webp",
            alt: L("Pagina Notion di Eloderma con l'anteprima del feed Instagram e il calendario di gennaio", "Eloderma's Notion page with the Instagram feed preview and the January calendar") },
          { code: "SZ-14", desc: L("Gestionale · competitor e influencer", "Tracker · competitors and influencers"), src: "assets/suarez/competitor.webp" }
        ] }
      ],
      closing: {
        title: L("Lavoro in corso.<br>Anche il caffè.", "Work in progress.<br>So is the coffee."),
        text: L("Ho iniziato a novembre: per ora posso mostrare le scelte, il sistema che le tiene insieme e il primo risultato del Black Friday. Gli altri numeri arriveranno, promesso.",
          "I started in November: for now I can show the choices, the system that holds them together and the first Black Friday result. The other numbers are coming, promise.")
      }
    },
    /* Mhuar: la linea luxury di Suarez, seguita da novembre 2026. Le immagini usano il segnaposto (ph). */
    {
      id: "mhuar",
      name: "Mhuar",
      tag: "Luxury Fragrance · Content Strategy",
      color: "#1f1a17",
      ink: "#efe3cf",
      // TODO: copertina MH-00
      cover: { fit: "photo", ph: { code: "MH-00", desc: L("Copertina Mhuar", "Mhuar cover"), src: "assets/mhuar/cover.webp" } },
      title: L("Far sentire un profumo, prima di mostrarlo.", "Making you feel a fragrance before you see it."),
      hook: L("6 fragranze, 3 contenuti per ognuna", "6 fragrances, 3 pieces of content each"),
      desc: L("Strategia e contenuti in inglese per Mhuar, la linea di profumi luxury di Suarez Company: un percorso che va dalla sensazione al prodotto.",
        "Strategy and English-language content for Mhuar, Suarez Company's luxury fragrance line: a journey from feeling to product."),
      secondary: L("Suarez Company · da novembre 2026", "Suarez Company · since November 2026"),
      link: { href: "https://www.instagram.com/mhuarparfum/", label: "Instagram" },
      skills: ["Luxury Brand Storytelling", "Content Strategy", "Creative Direction", "Copywriting (EN)", "Video", "Influencer Marketing", "LinkedIn B2B"],
      question: L("Come racconti un profumo che non si può annusare?", "How do you tell the story of a fragrance no one can smell?"),
      meta: L("Suarez Company · linea luxury · e-commerce dedicato · contenuti in inglese · da novembre 2026",
        "Suarez Company · luxury line · dedicated online store · English-language content · since November 2026"),
      intro: [
        L("Mhuar è la linea di profumi di alto livello di Suarez: fragranze da circa 150 €, un e-commerce dedicato e un pubblico internazionale. Per questo tutti i contenuti sono in inglese.",
          "Mhuar is Suarez's high-end fragrance line: perfumes at around €150, a dedicated online store and an international audience. That's why all the content is in English."),
        L("Il brief: raccontare meglio la collezione attuale, ispirata al mondo arabo. La mia risposta è un percorso in tre tappe, che porta chi guarda dalla sensazione al prodotto.",
          "The brief: tell the current collection, inspired by the Arab world, in a better way. My answer is a three-step journey that takes the viewer from feeling to product.")
      ],
      blocks: [
        { type: "text", kicker: L("Il concept", "The concept"), title: L("Tre contenuti per ogni profumo.", "Three pieces of content for every fragrance."), paras: [
          L("Sei fragranze, tre post ciascuna, sempre nello stesso ordine: prima la sensazione, poi il profumo, infine il prodotto.",
            "Six fragrances, three posts each, always in the same order: first the feeling, then the scent, and finally the product.")
        ] },
        { type: "steps", items: [L("La sensazione", "The feeling"), L("La piramide olfattiva", "The olfactory pyramid"), L("Il prodotto nel suo mondo", "The product in its world")] },
        { type: "list", items: [
          ["Reel", L("Cinematografico, come una pubblicità: racconta le sensazioni che dà indossare il profumo, senza mai mostrarlo.", "Cinematic, like an ad: it conveys how wearing the fragrance feels, without ever showing the bottle.")],
          [L("Carosello", "Carousel"), L("La piramide olfattiva, raccontata in modo emozionale invece che con il solito schema.", "The olfactory pyramid, told emotionally instead of with the usual diagram.")],
          [L("Statica", "Still"), L("Il profumo nel suo ambiente, finalmente ben visibile, con una frase d'impatto.", "The fragrance in its setting, finally in full view, with a striking line.")]
        ] },
        { type: "highlight", html: L("Prima lo senti. <em>Solo alla fine lo vedi.</em>", "First you feel it. <em>Only at the end do you see it.</em>") },
        // i reel della sensazione: partono muti quando entrano nello schermo, al clic si aprono con l'audio
        { type: "gallery", vertical: true, items: [
          { src: "assets/mhuar/darak-reel.mp4", poster: "assets/mhuar/darak-reel.webp" },
          { src: "assets/mhuar/najhar-reel.mp4", poster: "assets/mhuar/najhar-reel.webp" }
        ] },
        // TODO: carosello e statica di una fragranza (MH-02, MH-03)
        { type: "images", layout: "pair", ratio: "4/5", items: [
          { code: "MH-02", desc: L("Carosello · la piramide olfattiva", "Carousel · the olfactory pyramid"), src: "assets/mhuar/carosello.webp" },
          { code: "MH-03", desc: L("Statica · il prodotto nel suo mondo", "Still · the product in its world"), src: "assets/mhuar/statica.webp" }
        ] },
        { type: "text", kicker: L("Il piano editoriale", "The editorial plan"), title: L("Una fragranza alla volta.", "One fragrance at a time."), paras: [
          L("Il piano segue le fragranze una per una: prima Darak, Najhar e Calide, poi una pausa dal 20 al 25 dicembre con sei contenuti dedicati al Natale, sempre nel linguaggio di Mhuar, e infine le altre tre.",
            "The plan follows the fragrances one by one: first Darak, Najhar and Calide, then a pause from December 20 to 25 with six Christmas posts, still in Mhuar's language, and finally the other three.")
        ] },
        { type: "list", kicker: L("Oltre al feed", "Beyond the feed"), items: [
          ["Influencer marketing", L("Strategia in sviluppo, con creator coinvolti anche nelle fiere di settore a cui partecipa il brand.", "Strategy in development, with creators also involved in the trade fairs the brand attends.")],
          ["LinkedIn", L("Comunicazione B2B del brand.", "The brand's B2B communication.")]
        ] },
        { type: "images", layout: "pair", ratio: "4/7", kicker: L("Il feed", "The feed"), items: [
          { code: "MH-04", desc: L("Mhuar · feed prima", "Mhuar · feed before"), caption: L("Prima", "Before"), src: "assets/mhuar/prima.webp" },
          { code: "MH-05", desc: L("Mhuar · feed dopo", "Mhuar · feed after"), caption: L("Dopo", "After"), src: "assets/mhuar/dopo.webp" }
        ] }
      ],
      closing: {
        title: L("Un profumo si racconta<br>con quello che fa sentire.", "A fragrance is told<br>through how it makes you feel."),
        text: L("Il progetto è appena partito: i risultati li aggiungerò qui appena ci saranno.",
          "The project has just started: I'll add the results here as soon as they're in.")
      }
    },
    {
      id: "sinapss",
      name: "Video",
      tag: "Video Production · Motion",
      color: "var(--olive)",
      ink: "var(--mist)",
      cover: { src: "assets/sinapss/brand/veramente-cover.webp", alt: L("Logo Veramente · Abitudini Italiane", "Veramente · Abitudini Italiane logo"), fit: "logo" },
      title: L("Montare con la musica, non sopra.", "Editing with the music, not over it."),
      desc: L("Shooting, montaggio e motion per contenuti social sviluppati per brand e linguaggi diversi.",
        "Shooting, editing and motion for social content developed for different brands and languages."),
      secondary: L("Esperienza in agenzia · Sinapss", "Agency experience · Sinapss"),
      skills: ["Shooting List", "Shooting", "Editing", "Motion"],
      question: L("Il ritmo si costruisce prima ancora del montaggio.", "The rhythm is built before the edit even begins."),
      intro: [
        L("In Sinapss ho lavorato alla produzione e allo sviluppo di contenuti social per clienti molto diversi tra loro, con un focus particolare sul video.",
          "At Sinapss I worked on producing and developing social content for very different clients, with a particular focus on video."),
        L("Partivo dagli obiettivi di comunicazione per costruire le shooting list e trasformarli in sequenze visive coerenti con il linguaggio del brand. Seguivo poi direttamente riprese, inquadrature e montaggio finale.",
          "I started from communication goals to build shot lists and turn them into visual sequences consistent with the brand's language. I then handled filming, framing and final editing directly."),
        L("In alcuni progetti sono stata anche davanti alla camera, quando serviva una presenza più diretta e spontanea nel contenuto. Nessun Oscar, ma tanta naturalezza.",
          "On some projects I was also in front of the camera, when a more direct and spontaneous presence was needed in the content. No Oscar, but plenty of natural charm.")
      ],
      blocks: [
        { type: "list", kicker: L("Dal brief al video finito", "From brief to finished video"), items: [
          ["Shooting List", L("Dall'obiettivo alle scene da girare.", "From the goal to the scenes to shoot.")],
          ["Shooting", L("Riprese, inquadrature e costruzione del materiale.", "Filming, framing and building the material.")],
          ["Editing", L("Montaggio, timing e flusso narrativo.", "Editing, timing and narrative flow.")],
          ["Motion", L("Testi, transizioni e micro-animazioni.", "Text, transitions and micro-animations.")]
        ] },
        { type: "text", title: L("Non montare sulla musica. Montare con la musica.", "Don't edit to the music. Edit with the music."), paras: [
          L("Tagli, cambi di scala, testi, transizioni e micro-animazioni seguono il sound e contribuiscono a costruire il movimento del video.",
            "Cuts, scale changes, text, transitions and micro-animations follow the sound and help build the video's momentum."),
          L("A seconda del cliente il ritmo può diventare più veloce, più morbido o più elastico. Il punto non era applicare lo stesso stile a tutto, ma trovare ogni volta il movimento giusto.",
            "Depending on the client, the pace can become faster, softer or more elastic. The point was never applying the same style to everything, but finding the right movement every time.")
        ] },
        { type: "videos", items: [
          ["assets/sinapss/video-01.mp4", "Veramente", "Video reel", "Shooting · Editing · Beat Sync"],
          ["assets/sinapss/video-02.mp4", "Veramente", L("Reel dimostrazione shooting", "Shooting demo reel"), "Editing · Motion · After Effects"],
          ["assets/sinapss/video-03.mp4", "Bagni di Montecristo", L("Teasing apertura", "Opening teaser"), "Editing"],
          ["assets/sinapss/video-04.mp4", "Felicetta Bistrò", L("Intervista TikTok", "TikTok interview"), "Editing"],
          ["assets/sinapss/video-05.mp4", "Veramente", "Social video", "Editing"],
          ["assets/sinapss/video-06.mp4", "Veramente", "Social video", "Editing"],
          ["assets/sinapss/video-07.mp4", "Casamare", "Social video", "Editing"],
          ["assets/sinapss/video-08.mp4", "Alfredo", "Social video", "Editing"]
        ] },
        { type: "list", kicker: "Tools", items: [
          ["Adobe Premiere Pro", L("Montaggio, sound sync, timing e struttura.", "Editing, sound sync, timing and structure.")],
          ["Adobe After Effects", L("Motion graphics, testi animati, transizioni e micro-animazioni.", "Motion graphics, animated text, transitions and micro-animations.")]
        ] },
        { type: "text", title: L("Stesso processo. Ogni volta un linguaggio diverso.", "Same process. A different language every time."), paras: [
          L("Lavorare in agenzia significava passare rapidamente da un cliente all'altro, con identità, pubblici e obiettivi differenti.",
            "Working at an agency meant moving quickly from one client to another, each with different identities, audiences and goals."),
          L("Il mio lavoro non era portare lo stesso stile ovunque, ma capire quanto ritmo, movimento e presenza visiva servissero ogni volta.",
            "My job wasn't to bring the same style everywhere, but to understand how much rhythm, motion and visual presence each one needed.")
        ] }
      ],
      closing: { title: L("Ogni video ha il suo ritmo.<br>Il lavoro è trovarlo.", "Every video has its own rhythm.<br>The work is finding it.") }
    },
    {
      id: "horror",
      name: L("Un horror d'ufficio", "An Office Horror"),
      tag: "ADV · Concept · Copywriting",
      color: "#ff2d55",
      ink: "#141414",
      cover: { src: "assets/buddyjob/halloween/the-ping.webp", alt: L("Locandina The Ping della campagna Un horror d'ufficio", "The Ping poster from the An Office Horror campaign"), fit: "photo" },
      title: L("La tua carriera non deve essere un horror.", "Your career shouldn't be a horror movie."),
      hook: L("~320 lead e 74 acquisti a ~3,50 € per risultato", "~320 leads and 74 purchases at ~€3.50 per result"),
      desc: L("Campagna ADV di Halloween per BuddyJob: le situazioni più temute della vita d'ufficio diventano locandine di film horror, per far prenotare la prima call gratuita.",
        "A Halloween ad campaign for BuddyJob: the most dreaded moments of office life become horror movie posters, to get people to book their first free call."),
      secondary: L("BuddyJob · Campagna ADV di Halloween", "BuddyJob · Halloween ad campaign"),
      skills: ["Concept", "Copywriting", "Visual Design", "Meta Ads", "Social Media Management"],
      question: L("E se le paure d'ufficio fossero film horror?", "What if office fears were horror movies?"),
      meta: L("Meta Ads · feed Instagram e Facebook · Halloween · Concept, copy, creatività e gestione social",
        "Meta Ads · Instagram and Facebook feed · Halloween · Concept, copy, creative and social management"),
      // locandina in evidenza nell'hero
      heroImg: { src: "assets/buddyjob/halloween/the-ping.webp", alt: L("Locandina The Ping: L'hai letto. Ora non puoi più ignorarlo.", "The Ping poster: You've read it. Now you can't ignore it.") },
      blocks: [
        { type: "text", kicker: L("La sfida", "The challenge"), title: L("Parlare di disagio, senza pesare.", "Talking about discomfort, without the weight."), paras: [
          L("Feedback infiniti, recruiter che spariscono, reperibilità continua: il disagio lavorativo lo conoscono tutti, ma raccontarlo così com'è rischia di diventare pesante. E un servizio di coaching, nel feed, prima di tutto deve farsi notare.",
            "Endless feedback, recruiters who vanish, being reachable all the time: everyone knows what workplace discomfort feels like, but telling it straight can easily get heavy. And in the feed, a coaching service first has to get noticed.")
        ] },
        { type: "text", kicker: L("L'idea", "The idea"), title: L("Ogni frustrazione d'ufficio diventa un film horror.", "Every office frustration becomes a horror movie."), paras: [
          L("Basta un titolo e una tagline per ritrovarsi nella scena: il riconoscimento è immediato. E l'ironia abbassa la diffidenza verso un servizio di coaching, trasformando una paura in un sorriso e il sorriso in una call.",
            "A title and a tagline are all it takes to see yourself in the scene: recognition is instant. And the irony lowers people's guard toward a coaching service, turning a fear into a smile, and the smile into a call.")
        ] },
        { type: "highlight", html: L("La tua carriera non deve essere <em>un horror.</em>", "Your career shouldn't be <em>a horror movie.</em>") },
        { type: "stats", kicker: L("I risultati", "The results"), items: [
          [185, "K", L("persone raggiunte", "people reached")],
          [268, "K", L("visualizzazioni complessive", "total views")],
          [14, "K+", L("interazioni", "interactions")],
          // in evidenza: è il dato che conferma il commento sotto
          [8, "%", L("engagement rate", "engagement rate"), "", true],
          [320, "", "lead"],
          [74, "", L("acquisti", "purchases")],
          [3.5, " €", L("costo per risultato", "cost per result"), "", false, 2]
        ], note: L("Valori arrotondati.", "Rounded figures.") },
        { type: "text", small: true, paras: [
          L("Il tono ironico ha generato un engagement ben sopra la media del settore e ha convertito l'attenzione in lead e acquisti a un costo contenuto.",
            "The ironic tone drove engagement well above the industry average, and turned attention into leads and purchases at a low cost.")
        ] },
        { type: "images", layout: "trio", ratio: "4/5", kicker: L("Le locandine", "The posters"), items: [
          { code: "The Ping", desc: L("L'hai letto. Ora non puoi più ignorarlo.", "You've read it. Now you can't ignore it."), src: "assets/buddyjob/halloween/the-ping.webp",
            alt: L("Locandina The Ping: L'hai letto. Ora non puoi più ignorarlo.", "The Ping poster: You've read it. Now you can't ignore it.") },
          { code: "Smile", desc: L("Sorridi. Il manager ti sta guardando.", "Smile. Your manager is watching."), src: "assets/buddyjob/halloween/smile.webp",
            alt: L("Locandina Smile: Sorridi. Il manager ti sta guardando.", "Smile poster: Smile. Your manager is watching.") },
          { code: "Deadline", desc: L("Vuoi finire in tempo?", "Do you want to finish in time?"), src: "assets/buddyjob/halloween/deadline.webp",
            alt: L("Locandina Deadline: Vuoi finire in tempo?", "Deadline poster: Do you want to finish in time?") }
        ] },
        { type: "list", kicker: L("Il sistema", "The system"), items: [
          [L("Struttura fissa", "Fixed structure"), L("“:BUDDYJOB presenta · Un horror d'ufficio”, titolo grande, tagline e la stessa CTA su ogni locandina.", "“:BUDDYJOB presents · An office horror”, a big title, a tagline and the same CTA on every poster.")],
          [L("Palette del brand", "Brand palette"), L("Rosso corallo, giallo e nero tengono insieme la serie.", "Coral red, yellow and black hold the series together.")],
          [L("Un sottogenere per titolo", "One subgenre per title"), L("Ogni locandina ha un trattamento visivo diverso, preso da un filone horror diverso.", "Each poster gets its own visual treatment, borrowed from a different horror subgenre.")],
          [L("Format scalabile", "Scalable format"), L("Si aggiungono nuovi titoli senza riprogettare nulla.", "New titles can be added without redesigning anything.")]
        ] }
      ],
      closing: {
        title: L("La struttura resta.<br>Cambia solo la paura.", "The structure stays.<br>Only the fear changes."),
        text: L("Per questo il format funziona: chi vede una locandina riconosce subito la seconda, e ogni nuova frustrazione d'ufficio può diventare il prossimo film.",
          "That's why the format works: once you've seen one poster you recognize the next one instantly, and every new office frustration can become the next movie.")
      }
    },
    {
      id: "leonardis",
      name: L("Strategia", "Strategy"),
      tag: "Communication Strategy · Content · Video",
      color: "var(--mauve)",
      ink: "var(--mist)",
      cover: { src: "assets/leonardis/brand/preview.webp", alt: L("Enrica Leonardis · Architetto Interior Designer", "Enrica Leonardis · Architect Interior Designer"), fit: "whole" },
      title: L("Prima capire cosa dire. Poi decidere come.", "First understand what to say. Then decide how."),
      desc: L("Dall'analisi del posizionamento alla strategia social, fino alla produzione di un video corporate multicamera.",
        "From positioning analysis to social strategy, all the way to producing a multi-camera corporate video."),
      secondary: L("In team per Enrica Leonardis · Architetto Interior Designer", "Team project for Enrica Leonardis · Architect Interior Designer"),
      skills: ["Strategy", "Content System", "Visual Direction", "Video Production", "Video Editing"],
      question: L("Prima di comunicare, capire cosa vale davvero la pena raccontare.", "Before communicating, understand what's actually worth saying."),
      intro: [
        L("Il progetto nasce dalla necessità di rendere la comunicazione dello Studio Leonardis più riconoscibile, coerente e capace di trasmettere il suo metodo.",
          "The project was born out of the need to make Studio Leonardis's communication more recognizable, consistent and able to convey its method."),
        L("Abbiamo lavorato sull'identità del professionista, sui valori dello studio, sul target, sul posizionamento e sulla presenza digitale per costruire una strategia capace di raccontare non solo cosa fa, ma come lavora e cosa la rende diversa.",
          "We worked on the professional's identity, the studio's values, its target audience, positioning and digital presence to build a strategy able to tell not just what she does, but how she works and what sets her apart.")
      ],
      blocks: [
        { type: "steps", items: [L("Analisi", "Analysis"), L("Strategia", "Strategy"), L("Sistema editoriale", "Editorial system"), L("Produzione", "Production")] },
        { type: "text", title: L("Capire prima di costruire.", "Understand before building."), paras: [
          L("Prima di definire contenuti e formati abbiamo analizzato il contesto: competitor, target e buyer personas, valori e punti distintivi dello studio, mission, posizionamento e presenza digitale del settore.",
            "Before defining content and formats we analyzed the context: competitors, target audience and buyer personas, the studio's values and distinctive points, mission, positioning and the industry's digital presence.")
        ] },
        { type: "list", items: [
          ["Target", L("Capire cosa cerca davvero il cliente: ascolto, accompagnamento, affidabilità e un progetto che rispecchi la propria identità.",
            "Understanding what the client is really looking for: being heard, guided, and trusting a project that reflects their own identity.")],
          [L("Competitor", "Competitors"), L("Come il settore costruisce autorevolezza attraverso qualità visiva, contenuti educativi, rubriche, bio chiare, CTA e presenza coerente.",
            "How the industry builds authority through visual quality, educational content, recurring columns, clear bios, CTAs and a consistent presence.")],
          [L("Posizionamento", "Positioning"), L("Il punto distintivo non era proporre uno stile da imporre, ma costruire spazi insieme alle persone.",
            "The distinctive point wasn't imposing a style, but building spaces together with people.")]
        ] },
        { type: "highlight", html: L("“Non seguiamo uno stile. <em>Costruiamo il tuo.</em>”", "“We don't follow a style. <em>We build yours.</em>”") },
        { type: "gallery", dir: "assets/leonardis/strategia/", items: ["instagram-mockup"] },
        { type: "text", title: L("Trasformare il posizionamento in un sistema di contenuti.", "Turning positioning into a content system."), paras: [
          L("Dopo la fase di analisi abbiamo costruito una strategia social completa, definendo obiettivi, formati, rubriche e direzione visiva: un piano editoriale con rubriche ricorrenti capace di raccontare progetti, metodo, competenze, persona e processo.",
            "After the analysis phase we built a complete social strategy, defining goals, formats, recurring columns and visual direction: an editorial plan able to tell the story of projects, method, expertise, personality and process.")
        ] },
        { type: "list", kicker: L("Le rubriche", "The columns"), items: [
          [L("Prima / Dopo", "Before / After"), L("Case history sintetiche per mostrare la trasformazione degli spazi.", "Short case histories showing the transformation of a space.")],
          [L("Il Glossario dell'Architetto", "The Architect's Glossary"), L("Termini tecnici spiegati in modo accessibile.", "Technical terms explained in an accessible way.")],
          ["ArchitetTips", L("Consigli pratici su spazi, materiali e progettazione.", "Practical tips on spaces, materials and design.")],
          [L("Conosciamoci", "Let's meet"), L("Contenuti dedicati a Enrica, al team, ai valori e alla storia dello studio.", "Content dedicated to Enrica, the team, the studio's values and its story.")],
          [L("In viaggio con l'architetto", "Traveling with the architect"), L("Il modo in cui un architetto osserva e interpreta i luoghi.", "The way an architect observes and reads places.")]
        ] },
        { type: "text", title: L("Dal piano editoriale a un contenuto reale.", "From editorial plan to real content."), paras: [
          L("Uno dei contenuti sviluppati è stato un post dedicato alla trasformazione degli spazi, coerente con la rubrica Prima / Dopo.",
            "One of the pieces developed was a post dedicated to a space transformation, consistent with the Before / After column.")
        ] },
        { type: "gallery", dir: "assets/leonardis/post-prima-dopo/", items: ["slide-02", "slide-03", "slide-04", "slide-05", "slide-06", "slide-07", "slide-08", "slide-09"] },
        { type: "text", title: L("La strategia arriva sul set.", "The strategy reaches the set."), paras: [
          L("Il progetto si è concluso con la produzione di un video corporate emozionale di circa 4 minuti, con vere riprese multicamera e interviste.",
            "The project wrapped up with the production of an emotional corporate video, about 4 minutes long, with real multi-camera footage and interviews."),
          L("Mi sono occupata direttamente del montaggio finale: selezione delle interviste, alternanza delle camere, ritmo narrativo, musica e costruzione emotiva del video.",
            "I handled the final edit myself: selecting the interviews, alternating between cameras, narrative pacing, music and the video's emotional build.")
        ] },
        { type: "highlight", html: L("Dall'analisi al set.<br><em>Dalla strategia al racconto.</em>", "From analysis to set.<br><em>From strategy to storytelling.</em>") },
        { type: "list", kicker: L("Il mio contributo", "My contribution"), items: [
          [L("Strategy · in team", "Strategy · as a team"), L("Analisi, posizionamento, target e sviluppo della strategia insieme a una collega.", "Analysis, positioning, target audience and strategy development together with a colleague.")],
          [L("Content System · in team", "Content System · as a team"), L("Definizione di rubriche, formati e piano editoriale.", "Defining recurring columns, formats and the editorial plan.")],
          [L("Visual Direction · in team", "Visual Direction · as a team"), L("Scelta dei font, direzione grafica e adattamento dei contenuti.", "Choosing fonts, art direction and adapting content.")],
          [L("Video Production · in team", "Video Production · as a team"), L("Riprese multicamera e interviste.", "Multi-camera footage and interviews.")],
          [L("Video Editing · a mia cura", "Video Editing · my own work"), L("Montaggio completo del video corporate.", "Full edit of the corporate video.")]
        ] }
      ],
      closing: {
        title: L("Prima capire cosa rende un professionista diverso.<br>Poi trovare il modo di farlo percepire.",
          "First understand what makes a professional different.<br>Then find a way to make it felt."),
        text: L("La strategia funziona davvero quando riesce a diventare contenuto. Altrimenti resta un bellissimo PDF.", "Strategy really works when it manages to become content. Otherwise it's just a beautiful PDF.")
      }
    },
    {
      id: "fresko",
      name: "Fresko",
      tag: "Naming · Visual Identity · Product Concept",
      color: "#C8FF00",
      ink: "#0F2B1E",
      cover: { src: "assets/fresko/wordmark.webp", alt: L("Logo Fresko", "Fresko logo"), fit: "logo" },
      title: L("Fresco, ma con la K.", "Fresh, but with a K."),
      desc: L("Naming e identità visiva per una web app che aiuta a ricordare cosa c'è in frigo, monitorare le scadenze e utilizzare gli alimenti prima che vengano sprecati.",
        "Naming and visual identity for a web app that helps you remember what's in the fridge, track expiration dates and use food before it goes to waste."),
      secondary: L("Progetto freelance · Web app anti-spreco", "Freelance project · Anti-food-waste web app"),
      link: { href: "https://fresko-hazel.vercel.app/", label: "Web app" },
      skills: ["Naming", "Logo", "Mascot Design", "Visual Direction", "Brand Language", "Product Application"],
      question: L("Lo spreco non doveva essere il protagonista.<br>Il cibo sì.", "Waste wasn't meant to be the protagonist.<br>Food was."),
      intro: [
        L("Fresko nasce come web app anti-spreco pensata per aiutare le persone a sapere cosa hanno già in casa, tenere sotto controllo le scadenze e trovare modi per utilizzare gli alimenti prima che vengano dimenticati o buttati.",
          "Fresko was born as an anti-food-waste web app designed to help people know what they already have at home, keep track of expiration dates, and find ways to use ingredients before they're forgotten or thrown away."),
        L("L'obiettivo non era costruire una comunicazione moralista o troppo “green”, ma rendere il tema dello spreco alimentare più vicino, giovane e appetibile.",
          "The goal wasn't to build a preachy or overly “green” message, but to make food waste feel closer, younger and more appetizing.")
      ],
      blocks: [
        { type: "text", title: L("Fresco, ma con la K.", "Fresh, but with a K."), paras: [
          L("Il naming doveva essere breve, facile da ricordare, internazionale, giovane e coerente con un prodotto digitale legato al cibo.",
            "The name had to be short, easy to remember, international, young and consistent with a digital product tied to food."),
          L("Il nome richiama immediatamente il concetto di freschezza, mentre la K lo rende più distintivo, contemporaneo e riconoscibile (e sì, anche un po' più cool).",
            "The name immediately evokes freshness, while the K makes it more distinctive, contemporary and recognizable (and yes, a little cooler too).")
        ] },
        { type: "highlight", html: "KEEP IT <em>FRESKO.</em>" },
        { type: "gallery", bare: true, dir: "assets/fresko/", items: ["wordmark", "mascot"] },
        { type: "text", title: L("Dare un volto al brand.", "Giving the brand a face."), paras: [
          L("Il limone sostituisce visivamente la “O” di Fresko e da lui nasce anche la mascotte: cappellino e occhiali aggiungono personalità e trasformano il simbolo in un personaggio riconoscibile, giovane e informale.",
            "The lemon visually replaces the “O” in Fresko, and the mascot is born from it too: a cap and sunglasses add personality and turn the symbol into a recognizable, young and informal character.")
        ] },
        { type: "palette", items: [[L("Verde scuro", "Dark green"), "#0F2B1E"], [L("Verde secondario", "Secondary green"), "#1D4D34"], ["Lime", "#C8FF00"], ["Off-white", "#F2F2E9"], [L("Giallo", "Yellow"), "#FFD600"]] },
        { type: "text", title: L("L'identità entra nel prodotto.", "The identity moves into the product."), paras: [
          L("Logo, palette, tipografia, immagini food e tone of voice sono stati applicati alla web app per mantenere la stessa personalità anche nell'esperienza digitale.",
            "Logo, palette, typography, food imagery and tone of voice were all applied to the web app to keep the same personality in the digital experience too."),
          L("Un'interfaccia che parla di anti-spreco attraverso il desiderio di utilizzare il cibo, non attraverso il senso di colpa.",
            "An interface that talks about anti-waste through the desire to use food, not through guilt.")
        ] },
        { type: "gallery", wide: true, dir: "assets/fresko/", items: ["homepage", "mission-vision"] },
        { type: "list", kicker: L("Il mio contributo", "My contribution"), items: [
          ["Naming", L("Definizione del nome Fresko e del suo posizionamento verbale.", "Defining the name Fresko and its verbal positioning.")],
          ["Logo", L("Sviluppo del wordmark e utilizzo del limone come elemento distintivo.", "Developing the wordmark and using the lemon as a distinctive element.")],
          ["Mascot Design", L("Creazione della mascotte e del suo tono giovane e riconoscibile.", "Creating the mascot and defining its young, recognizable tone.")],
          ["Visual Direction", L("Palette, typography e linguaggio grafico.", "Palette, typography and graphic language.")],
          ["Brand Language", L("Payoff, mission e vision.", "Payoff, mission and vision.")],
          ["Product Application", L("Applicazione dell'identità alla web app.", "Applying the identity to the web app.")]
        ] }
      ],
      closing: { title: L("Far venire voglia di usare quello che hai già.", "Making you want to use what you already have.") }
    }
  ];

  // separatori dei gruppi di progetti (vedi Render.cardsHTML)
  window.PROJECT_GROUPS = {
    prove: {
      title: L("Prove di strategia", "Strategy trials"),
      text: L("Progetti nati per dei colloqui: brief reali, nessuna pubblicazione. Qui si vede soprattutto come ragiono.",
        "Projects born from job interviews: real briefs, nothing published. This is mostly where you see how I think.")
    }
  };
})();
