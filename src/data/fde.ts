import type { Locale } from "@/lib/i18n";
import { YEARS_OF_EXPERIENCE } from "@/lib/constants";

export interface FdeContent {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  h1Accent: string;
  intro: string;
  facts: string[];
  /** Keyword chips in the hero, each linking to a service area on the page. */
  keywords: { label: string; href: string }[];
  primaryCta: string;
  secondaryCta: string;
  bookingNote?: string;
  definition: { title: string; paragraphs: string[] };
  when: { title: string; items: { title: string; text: string }[] };
  areas: { title: string; intro: string; items: { id: string; tag: string; title: string; text: string; article?: string }[] };
  /** `article` = folder id in content/articles; the card links to its translation. */
  scope: { title: string; intro: string; items: { title: string; text: string; article?: string }[]; readMore: string };
  stack: { title: string; items: string[] };
  process: { title: string; steps: { title: string; text: string }[] };
  why: { title: string; items: { title: string; text: string }[]; portfolioLink: string };
  engagement: { title: string; items: { title: string; text: string }[]; terms: string };
  faq: { title: string; items: { question: string; answer: string }[] };
  cta: { title: string; text: string; email: string; reveal: string };
  articlesTitle: string;
}

const STACK = [
  "LLM-APIs",
  "RAG",
  "MCP",
  "Python",
  "TypeScript",
  "Java / Spring Boot",
  "Kubernetes",
  "Docker",
  "AWS",
  "Cloudflare",
  "PostgreSQL",
  "Kafka",
];

export const fdeContent: Record<Locale, FdeContent> = {
  de: {
    metaTitle: "Leistungen: KI-Beratung, Entwicklung & Integration — Forward Deployed Engineer (FDE)",
    metaDescription:
      "Forward Deployed Engineer (Freelance): KI-Beratung, LLM-Entwicklung und Integration in Ihre Systeme — mit qualifizierter elektronischer Signatur (SigG/eIDAS), digitalem Postfach, DSGVO und EU AI Act.",
    eyebrow: "Leistungen · Forward Deployed Engineer (FDE)",
    h1: "KI-Beratung, Entwicklung & Integration",
    h1Accent: "als Forward Deployed Engineer.",
    intro:
      `Ich arbeite als Freelancer direkt in Ihrem Team — remote oder vor Ort — und bringe KI-Anwendungen vom ersten Anwendungsfall bis in den stabilen Betrieb. Mit über ${YEARS_OF_EXPERIENCE} Jahren Erfahrung in geschäftskritischen Systemen für SAP, Accenture, die Commerzbank und das BAMF.`,
    facts: [
      "Freelance: Projekt oder Einsatz auf Zeit",
      "Vor Ort von Frankfurt bis Freiburg, sonst remote",
      "Deutsch · English · Français",
      "CKAD- und ISTQB-zertifiziert",
    ],
    keywords: [
      { label: "Beratung", href: "#beratung" },
      { label: "FDE", href: "#fde" },
      { label: "Integration", href: "#integration" },
      { label: "AI", href: "#entwicklung" },
      { label: "Entwicklung", href: "#entwicklung" },
      { label: "LLM", href: "#entwicklung" },
      { label: "Qualifizierte Signatur (SigG / eIDAS)", href: "#qes" },
      { label: "Digitales Postfach", href: "#digitales-postfach" },
      { label: "DSGVO", href: "#dsgvo" },
      { label: "AI Act", href: "#ai-act" },
    ],
    primaryCta: "Projekt anfragen",
    secondaryCta: "Erstgespräch buchen",
    definition: {
      title: "Was ist ein Forward Deployed Engineer?",
      paragraphs: [
        "Ein Forward Deployed Engineer (FDE) ist ein Software-Ingenieur, der direkt beim Kunden arbeitet: Er versteht die Abläufe vor Ort, baut die technische Lösung, bindet sie an die bestehenden Systeme an und begleitet sie bis in den Produktivbetrieb. Geprägt wurde die Rolle von Palantir; heute setzen vor allem KI-Anbieter wie OpenAI und Anthropic FDEs ein, um KI-Modelle in echte Geschäftsprozesse zu bringen.",
        "Der Unterschied zur klassischen Beratung: Ein FDE liefert keine Folien, sondern laufende Software. Und anders als ein entferntes Entwicklungsteam arbeitet er dort, wo das Problem entsteht — mit Fachabteilung, IT und Betrieb am selben Tisch.",
      ],
    },
    when: {
      title: "Wann sich ein FDE-Einsatz lohnt",
      items: [
        {
          title: "Der KI-Prototyp überzeugt — aber er läuft nicht in Produktion.",
          text: "Integration, Datenqualität, Sicherheit, Kosten und Betrieb fehlen noch. Genau diese Lücke schließt ein FDE.",
        },
        {
          title: "Die Lösung muss in bestehende Systeme.",
          text: "SAP, Oracle, Kafka, eigene APIs oder Dokumentenarchive: KI bringt erst Nutzen, wenn sie an vorhandene Daten und Abläufe angebunden ist.",
        },
        {
          title: "Ihrem Team fehlt noch KI-Erfahrung.",
          text: "Ich setze um und befähige Ihr Team zugleich, die Lösung danach selbst weiterzuentwickeln.",
        },
        {
          title: "Datenschutz und Nachvollziehbarkeit zählen.",
          text: "DSGVO, Auftragsverarbeitung, EU-Rechenzentren und die Anforderungen des EU AI Act werden von Anfang an mitgedacht.",
        },
      ],
    },
    areas: {
      title: "Leistungsbereiche",
      intro:
        "Beratung, Entwicklung und Integration aus einer Hand — für Konzerne, Behörden, Mittelstand und Softwareteams.",
      items: [
        {
          id: "beratung",
          article: "ki-use-cases-finden",
          tag: "Beratung",
          title: "KI-Beratung & Strategie",
          text: "Anwendungsfälle finden und priorisieren, Nutzen, Aufwand und Risiken realistisch bewerten, Architektur- und Anbieterentscheidungen vorbereiten — herstellerunabhängig.",
        },
        {
          id: "fde",
          article: "was-ist-ein-forward-deployed-engineer",
          tag: "FDE",
          title: "Forward Deployed Engineering",
          text: "Ich arbeite direkt in Ihrem Team, verstehe die Abläufe vor Ort und bringe die Lösung vom Prototyp mit echten Daten bis in den stabilen Produktivbetrieb.",
        },
        {
          id: "entwicklung",
          article: "llm-anwendungen",
          tag: "AI · LLM · Entwicklung",
          title: "KI- & LLM-Entwicklung",
          text: "LLM-Anwendungen mit RAG, Tool-Calling, MCP-Servern und Agenten sowie die Software drumherum: Java/Spring Boot, TypeScript, Python — mit automatisierten Tests und CI/CD.",
        },
        {
          id: "integration",
          article: "ki-integration",
          tag: "Integration",
          title: "Integration in bestehende Systeme",
          text: "Anbindung an SAP und andere ERP-Systeme, Dokumentenmanagement, APIs, Datenbanken und Event-Streams wie Kafka — damit KI mit Ihren Daten und Abläufen arbeitet.",
        },
        {
          id: "qes",
          article: "qualifizierte-signatur-sigg-eidas",
          tag: "Qualifizierte Signatur",
          title: "Qualifizierte elektronische Signatur (QES)",
          text: "Einbindung der QES in digitale Abläufe wie Verträge, Anträge und Bescheide — über qualifizierte Vertrauensdiensteanbieter und Fernsignatur, inklusive Signaturprüfung. Rechtsgrundlage sind heute eIDAS-Verordnung und Vertrauensdienstegesetz (VDG), die 2017 das Signaturgesetz (SigG) abgelöst haben.",
        },
        {
          id: "digitales-postfach",
          article: "ki-integration",
          tag: "Digitales Postfach",
          title: "Digitales Postfach & Posteingang",
          text: "Eingehende Post digital empfangen, mit KI klassifizieren, Daten auslesen und an die richtige Stelle leiten — einschließlich der Anbindung elektronischer Postfächer wie eBO oder beBPo.",
        },
        {
          id: "dsgvo",
          article: "ki-integration",
          tag: "DSGVO",
          title: "Datenschutz nach DSGVO",
          text: "Privacy by Design: Datenflüsse, Auftragsverarbeitung, EU-Hosting, Pseudonymisierung und Löschkonzepte — technisch umgesetzt und mit Ihrem Datenschutzbeauftragten abgestimmt.",
        },
        {
          id: "ai-act",
          article: "ki-in-produktion",
          tag: "AI Act",
          title: "EU AI Act umsetzen",
          text: "Einordnung Ihrer KI-Anwendungen nach Risikoklassen, Transparenz- und Dokumentationspflichten, menschliche Aufsicht und KI-Kompetenz im Team — als technische Umsetzung, ergänzend zu Ihrer Rechtsberatung.",
        },
      ],
    },
    scope: {
      title: "Was ich als FDE übernehme",
      readMore: "Artikel lesen",
      intro: "Von der ersten Analyse bis zum stabilen Betrieb — in enger Abstimmung mit Ihrem Fachbereich und Ihrer IT.",
      items: [
        {
          title: "Discovery & Anwendungsfälle",
          text: "Abläufe vor Ort verstehen, Anwendungsfälle priorisieren, Nutzen und Risiken realistisch bewerten.",
          article: "ki-use-cases-finden",
        },
        {
          title: "Prototyp mit echten Daten",
          text: "Ein funktionsfähiger Prototyp in kurzer Zeit, getestet an echten Beispielen statt an Annahmen.",
          article: "ki-prototyp",
        },
        {
          title: "LLM-Anwendungen",
          text: "RAG über Unternehmenswissen, KI-Assistenten mit Tool-Calling, MCP-Server und Agenten — modellunabhängig.",
          article: "llm-anwendungen",
        },
        {
          title: "Integration",
          text: "Anbindung an APIs, Datenbanken, Event-Streams und Altsysteme — aus Erfahrung mit Microservices, Kafka und Spring Boot in Großprojekten.",
          article: "ki-integration",
        },
        {
          title: "Evaluierung & Tests",
          text: "Messbare Qualität: Testfälle aus der Praxis, automatisierte Evaluierung und Regressionstests nach ISTQB-Standards.",
          article: "llm-evaluierung",
        },
        {
          title: "Deployment & Betrieb",
          text: "Kubernetes, Docker, CI/CD und Cloud — mit Monitoring, Kostenkontrolle, Dokumentation und sauberer Übergabe.",
          article: "ki-in-produktion",
        },
      ],
    },
    stack: { title: "Technologien im Einsatz", items: STACK },
    process: {
      title: "So läuft ein Einsatz ab",
      steps: [
        {
          title: "Anfrage oder Erstgespräch",
          text: "Projektanfrage mit Budget und Zeitrahmen oder 30 Minuten im Gespräch. Danach wissen beide Seiten, ob es passt.",
        },
        {
          title: "Discovery",
          text: "Kurze Analysephase mit Fachbereich und IT: Anwendungsfall, Datenlage, Erfolgskriterien und Plan.",
        },
        {
          title: "Umsetzung in Iterationen",
          text: "Kurze Zyklen mit jeweils lauffähigem Stand und direktem Feedback aus dem Fachbereich.",
        },
        {
          title: "Produktion & Übergabe",
          text: "Go-live, Monitoring, Dokumentation und Wissenstransfer, damit Ihr Team selbstständig weiterarbeitet.",
        },
      ],
    },
    why: {
      title: "Warum mit mir",
      items: [
        {
          title: "Erfahrung aus Konzernen und Behörden",
          text: "SAP, Accenture, Commerzbank, Volkswagen, BAMF, GLS: Ich kenne Abstimmungswege, Sicherheitsanforderungen und Freigabeprozesse großer Organisationen.",
        },
        {
          title: "Eigene Produkte, selbst gebaut",
          text: "Mit Zoomlupe, LosMach, Kolekado und Cerebra entwickle ich eigene Plattformen — von Online-Zahlungen über MCP-Schnittstellen bis zu RAG-Pipelines.",
        },
        {
          title: "Zertifizierte Qualität",
          text: "Certified Kubernetes Application Developer (CKAD) und ISTQB Test Automation Engineer.",
        },
        {
          title: "Dreisprachig",
          text: "Deutsch, Englisch und Französisch — für Teams in Deutschland, Frankreich, Belgien, Luxemburg, der Schweiz und international.",
        },
      ],
      portfolioLink: "Referenzen ansehen",
    },
    engagement: {
      title: "Einsatzmodelle",
      items: [
        {
          title: "Projekt mit klarem Ziel",
          text: "Ein definierter Anwendungsfall bis zum Produktivgang, mit vereinbartem Umfang.",
        },
        {
          title: "Einsatz auf Zeit",
          text: "Feste Tage pro Woche in Ihrem Team, etwa zur Begleitung einer KI-Initiative.",
        },
        {
          title: "Remote oder vor Ort",
          text: "Remote als Standard; Vor-Ort-Termine für Discovery, Workshops und Go-live nach Absprache.",
        },
      ],
      terms: "Konditionen richten sich nach Umfang und Einsatzmodell — nennen Sie Ihr Budget gern direkt in der Projektanfrage.",
    },
    faq: {
      title: "Häufige Fragen zum FDE-Einsatz",
      items: [
        {
          question: "Was macht ein Forward Deployed Engineer?",
          answer:
            "Ein Forward Deployed Engineer arbeitet direkt beim Kunden, versteht die Abläufe vor Ort und bringt eine technische Lösung — heute meist eine KI-Anwendung — vom Anwendungsfall über Prototyp und Integration bis in den stabilen Produktivbetrieb.",
        },
        {
          question: "Worin unterscheidet sich ein FDE von einem Berater?",
          answer:
            "Ein Berater empfiehlt, ein FDE setzt um. Er schreibt den Code, bindet die Lösung an Ihre Systeme an, testet sie und bringt sie in Produktion — und übergibt sie anschließend an Ihr Team.",
        },
        {
          question: "Arbeiten Sie als Freelancer?",
          answer:
            "Ja. Ich arbeite als Freelancer, projektbezogen oder als Einsatz auf Zeit mit festen Tagen pro Woche. Konditionen und Verfügbarkeit klären wir im Erstgespräch oder auf Basis Ihrer Projektanfrage.",
        },
        {
          question: "Mit welchen KI-Modellen arbeiten Sie?",
          answer:
            "Modellunabhängig. Je nach Anforderungen an Qualität, Kosten und Datenschutz kommen Modelle von Anbietern wie Anthropic oder OpenAI, in der EU gehostete Angebote oder Open-Source-Modelle zum Einsatz.",
        },
        {
          question: "Ist ein Einsatz vollständig remote möglich?",
          answer:
            "Ja. Remote ist der Standard. Für Discovery, Workshops oder den Go-live komme ich nach Absprache auch vor Ort.",
        },
        {
          question: "In welchen Sprachen arbeiten Sie?",
          answer: "Auf Deutsch, Englisch und Französisch — in der Kommunikation ebenso wie in Dokumentation und Code-Reviews.",
        },
        {
          question: "Unterstützen Sie bei der qualifizierten Signatur nach SigG?",
          answer:
            "Ja. Das Signaturgesetz (SigG) wurde 2017 durch die eIDAS-Verordnung und das Vertrauensdienstegesetz (VDG) abgelöst. Die qualifizierte elektronische Signatur (QES) kann nach § 126a BGB die gesetzliche Schriftform ersetzen, soweit das Gesetz nichts anderes bestimmt. Ich binde die QES über qualifizierte Vertrauensdiensteanbieter in Ihre Abläufe ein — von der Signatur bis zur Prüfung.",
        },
        {
          question: "Helfen Sie bei DSGVO und EU AI Act?",
          answer:
            "Ja, bei der technischen Umsetzung: Datenflüsse, Hosting in der EU, Protokollierung, Dokumentation, menschliche Aufsicht und Transparenz. Die rechtliche Bewertung bleibt bei Ihrer Rechtsabteilung oder Ihrem Datenschutzbeauftragten — ich liefere die Umsetzung und die Unterlagen, die diese dafür brauchen.",
        },
        {
          question: "Was kostet ein Einsatz?",
          answer:
            "Das hängt von Umfang, Dauer und Einsatzmodell ab. Nennen Sie Ihr Budget und Ihren Zeitrahmen in der Projektanfrage — Sie erhalten eine ehrliche Einschätzung und ein konkretes Angebot.",
        },
        {
          question: "Arbeiten Sie auch für kleine Betriebe?",
          answer:
            "Ja. Für Kleingewerbe zwischen Frankfurt und Freiburg gibt es eigene Leistungen: vom kostenlosen Erstgespräch über die Automatisierung einzelner Abläufe bis zum KI-Assistenten für Kundenanfragen.",
        },
      ],
    },
    cta: {
      title: "Projekt anfragen",
      text: "Beschreiben Sie Ihr Vorhaben, Ihr Budget und Ihren Zeitrahmen — Sie erhalten in der Regel innerhalb eines Werktags eine Antwort. Lieber persönlich? Buchen Sie ein Erstgespräch.",
      email: "E-Mail",
      reveal: "E-Mail anzeigen",
    },
    articlesTitle: "Aktuelle Artikel",
  },

  fr: {
    metaTitle: "Forward Deployed Engineer (FDE) freelance : conseil, développement et intégration IA",
    metaDescription:
      "Forward Deployed Engineer freelance : conseil IA, développement LLM et intégration à vos systèmes — signature électronique qualifiée (eIDAS), boîte aux lettres numérique, RGPD et AI Act.",
    eyebrow: "Forward Deployed Engineer (FDE) · Freelance",
    h1: "Forward Deployed Engineer",
    h1Accent: "conseil, développement et intégration IA.",
    intro:
      `Je travaille en freelance directement dans votre équipe — à distance ou sur site — et j'amène vos applications d'IA du premier cas d'usage jusqu'à une exploitation stable. Avec plus de ${YEARS_OF_EXPERIENCE} ans d'expérience sur des systèmes critiques pour SAP, Accenture, la Commerzbank et le BAMF.`,
    facts: [
      "Freelance : projet ou mission à durée définie",
      "Sur site de Francfort à Fribourg-en-Brisgau, sinon à distance",
      "Français · English · Deutsch",
      "Certifié CKAD et ISTQB",
    ],
    keywords: [
      { label: "Conseil", href: "#beratung" },
      { label: "FDE", href: "#fde" },
      { label: "Intégration", href: "#integration" },
      { label: "IA", href: "#entwicklung" },
      { label: "Développement", href: "#entwicklung" },
      { label: "LLM", href: "#entwicklung" },
      { label: "Signature qualifiée (eIDAS)", href: "#qes" },
      { label: "Boîte aux lettres numérique", href: "#digitales-postfach" },
      { label: "RGPD", href: "#dsgvo" },
      { label: "AI Act", href: "#ai-act" },
    ],
    primaryCta: "Décrire mon projet",
    secondaryCta: "Réserver un premier échange",
    bookingNote: "Formulaire de réservation en allemand.",
    definition: {
      title: "Qu'est-ce qu'un Forward Deployed Engineer ?",
      paragraphs: [
        "Un Forward Deployed Engineer (FDE) est un ingénieur logiciel qui travaille directement chez le client : il comprend les processus sur le terrain, construit la solution technique, la connecte aux systèmes existants et l'accompagne jusqu'en production. Le rôle a été popularisé par Palantir ; aujourd'hui, ce sont surtout les éditeurs d'IA comme OpenAI et Anthropic qui font appel à des FDE pour intégrer leurs modèles dans de vrais processus métier.",
        "La différence avec le conseil classique : un FDE ne livre pas des slides, mais du logiciel qui tourne. Et contrairement à une équipe de développement éloignée, il travaille là où le problème se pose — avec le métier, l'IT et l'exploitation autour de la même table.",
      ],
    },
    when: {
      title: "Quand faire appel à un FDE",
      items: [
        {
          title: "Le prototype d'IA convainc — mais il n'est pas en production.",
          text: "Intégration, qualité des données, sécurité, coûts et exploitation manquent encore. C'est précisément ce que comble un FDE.",
        },
        {
          title: "La solution doit s'intégrer à l'existant.",
          text: "SAP, Oracle, Kafka, API internes ou archives documentaires : l'IA n'apporte de valeur que si elle est reliée à vos données et à vos processus.",
        },
        {
          title: "Votre équipe manque encore d'expérience en IA.",
          text: "Je réalise la solution tout en donnant à votre équipe les moyens de la faire évoluer ensuite.",
        },
        {
          title: "La protection des données compte.",
          text: "RGPD, sous-traitance, hébergement dans l'UE et exigences de l'AI Act européen sont pris en compte dès le départ.",
        },
      ],
    },
    areas: {
      title: "Domaines d'intervention",
      intro:
        "Conseil, développement et intégration par un seul interlocuteur — pour grands groupes, administrations, ETI et équipes logicielles.",
      items: [
        {
          id: "beratung",
          article: "ki-use-cases-finden",
          tag: "Conseil",
          title: "Conseil & stratégie IA",
          text: "Identifier et prioriser les cas d'usage, évaluer de façon réaliste bénéfices, effort et risques, préparer les choix d'architecture et de fournisseurs — en toute indépendance.",
        },
        {
          id: "fde",
          article: "was-ist-ein-forward-deployed-engineer",
          tag: "FDE",
          title: "Forward Deployed Engineering",
          text: "Je travaille directement dans votre équipe, je comprends les processus sur le terrain et j'amène la solution du prototype sur données réelles jusqu'à la production.",
        },
        {
          id: "entwicklung",
          article: "llm-anwendungen",
          tag: "IA · LLM · Développement",
          title: "Développement IA & LLM",
          text: "Applications LLM avec RAG, appels d'outils, serveurs MCP et agents, ainsi que le logiciel autour : Java/Spring Boot, TypeScript, Python — avec tests automatisés et CI/CD.",
        },
        {
          id: "integration",
          article: "ki-integration",
          tag: "Intégration",
          title: "Intégration aux systèmes existants",
          text: "Connexion à SAP et aux autres ERP, à la GED, aux API, bases de données et flux d'événements comme Kafka — pour que l'IA travaille avec vos données et vos processus.",
        },
        {
          id: "qes",
          article: "qualifizierte-signatur-sigg-eidas",
          tag: "Signature qualifiée",
          title: "Signature électronique qualifiée (QES)",
          text: "Intégration de la signature électronique qualifiée dans vos processus numériques — contrats, demandes, décisions — via des prestataires de services de confiance qualifiés et la signature à distance, vérification comprise. Cadre : règlement eIDAS (et, en Allemagne, le VDG qui a remplacé la loi SigG en 2017).",
        },
        {
          id: "digitales-postfach",
          article: "ki-integration",
          tag: "Boîte aux lettres numérique",
          title: "Boîte aux lettres numérique & courrier entrant",
          text: "Recevoir le courrier entrant sous forme numérique, le classer avec l'IA, en extraire les données et l'acheminer au bon service — y compris la connexion aux boîtes aux lettres électroniques officielles allemandes (eBO, beBPo).",
        },
        {
          id: "dsgvo",
          article: "ki-integration",
          tag: "RGPD",
          title: "Protection des données (RGPD)",
          text: "Privacy by design : flux de données, sous-traitance, hébergement dans l'UE, pseudonymisation et politiques de suppression — mis en œuvre techniquement, en accord avec votre DPO.",
        },
        {
          id: "ai-act",
          article: "ki-in-produktion",
          tag: "AI Act",
          title: "Mettre en œuvre l'AI Act européen",
          text: "Classification de vos applications d'IA par niveau de risque, obligations de transparence et de documentation, contrôle humain et culture IA des équipes — côté technique, en complément de votre conseil juridique.",
        },
      ],
    },
    scope: {
      title: "Ce que je prends en charge en tant que FDE",
      readMore: "Lire l'article",
      intro: "De la première analyse à l'exploitation stable — en lien étroit avec vos équipes métier et IT.",
      items: [
        {
          title: "Discovery & cas d'usage",
          text: "Comprendre les processus sur place, prioriser les cas d'usage, évaluer de façon réaliste bénéfices et risques.",
          article: "ki-use-cases-finden",
        },
        {
          title: "Prototype sur données réelles",
          text: "Un prototype fonctionnel en peu de temps, testé sur de vrais exemples plutôt que sur des hypothèses.",
          article: "ki-prototyp",
        },
        {
          title: "Applications LLM",
          text: "RAG sur la connaissance de l'entreprise, assistants IA avec appels d'outils, serveurs MCP et agents — indépendamment du modèle.",
          article: "llm-anwendungen",
        },
        {
          title: "Intégration",
          text: "Connexion aux API, bases de données, flux d'événements et systèmes historiques — avec l'expérience des microservices, de Kafka et de Spring Boot sur de grands projets.",
          article: "ki-integration",
        },
        {
          title: "Évaluation & tests",
          text: "Une qualité mesurable : cas de test issus du terrain, évaluation automatisée et tests de non-régression selon les standards ISTQB.",
          article: "llm-evaluierung",
        },
        {
          title: "Déploiement & exploitation",
          text: "Kubernetes, Docker, CI/CD et cloud — avec supervision, maîtrise des coûts, documentation et passation propre.",
          article: "ki-in-produktion",
        },
      ],
    },
    stack: { title: "Technologies utilisées", items: STACK },
    process: {
      title: "Déroulement d'une mission",
      steps: [
        {
          title: "Demande ou premier échange",
          text: "Une demande de projet avec budget et calendrier, ou 30 minutes d'échange. Ensuite, chacun sait si la collaboration a du sens.",
        },
        {
          title: "Discovery",
          text: "Courte phase d'analyse avec le métier et l'IT : cas d'usage, données disponibles, critères de succès et plan.",
        },
        {
          title: "Réalisation itérative",
          text: "Des cycles courts, chacun avec une version qui fonctionne et un retour direct du métier.",
        },
        {
          title: "Production & passation",
          text: "Mise en production, supervision, documentation et transfert de compétences pour que votre équipe soit autonome.",
        },
      ],
    },
    why: {
      title: "Pourquoi travailler avec moi",
      items: [
        {
          title: "Expérience en grands groupes et administrations",
          text: "SAP, Accenture, Commerzbank, Volkswagen, BAMF, GLS : je connais les circuits de validation, les exigences de sécurité et les processus des grandes organisations.",
        },
        {
          title: "Mes propres produits",
          text: "Avec Zoomlupe, LosMach, Kolekado et Cerebra, je développe mes propres plateformes — du paiement en ligne aux interfaces MCP et aux pipelines RAG.",
        },
        {
          title: "Une qualité certifiée",
          text: "Certified Kubernetes Application Developer (CKAD) et ISTQB Test Automation Engineer.",
        },
        {
          title: "Trilingue",
          text: "Français, anglais et allemand — pour des équipes en France, en Belgique, au Luxembourg, en Suisse, en Allemagne et à l'international.",
        },
      ],
      portfolioLink: "Voir les références (en allemand)",
    },
    engagement: {
      title: "Modes d'intervention",
      items: [
        {
          title: "Projet à objectif défini",
          text: "Un cas d'usage précis jusqu'à la mise en production, avec un périmètre convenu.",
        },
        {
          title: "Mission à durée définie",
          text: "Un nombre fixe de jours par semaine dans votre équipe, par exemple pour accompagner une initiative IA.",
        },
        {
          title: "À distance ou sur site",
          text: "À distance par défaut ; présence sur site pour la discovery, les ateliers et la mise en production selon les besoins.",
        },
      ],
      terms: "Les conditions dépendent du périmètre et du mode d'intervention — indiquez directement votre budget dans la demande de projet.",
    },
    faq: {
      title: "Questions fréquentes sur les missions FDE",
      items: [
        {
          question: "Que fait un Forward Deployed Engineer ?",
          answer:
            "Un Forward Deployed Engineer travaille directement chez le client, comprend les processus sur le terrain et amène une solution technique — aujourd'hui le plus souvent une application d'IA — du cas d'usage au prototype, à l'intégration puis à une exploitation stable.",
        },
        {
          question: "Quelle différence entre un FDE et un consultant ?",
          answer:
            "Le consultant recommande, le FDE réalise. Il écrit le code, connecte la solution à vos systèmes, la teste, la met en production — puis la transmet à votre équipe.",
        },
        {
          question: "Travaillez-vous en freelance ?",
          answer:
            "Oui. Je travaille en freelance, au projet ou en mission avec un nombre fixe de jours par semaine. Nous clarifions conditions et disponibilités lors du premier échange ou à partir de votre demande de projet.",
        },
        {
          question: "Avec quels modèles d'IA travaillez-vous ?",
          answer:
            "Indépendamment du modèle. Selon vos exigences de qualité, de coûts et de protection des données : modèles d'éditeurs comme Anthropic ou OpenAI, offres hébergées dans l'UE ou modèles open source.",
        },
        {
          question: "Une mission entièrement à distance est-elle possible ?",
          answer:
            "Oui, c'est le mode par défaut. Pour la discovery, des ateliers ou la mise en production, je peux aussi venir sur site.",
        },
        {
          question: "Dans quelles langues travaillez-vous ?",
          answer: "En français, en anglais et en allemand — à l'oral comme dans la documentation et les revues de code.",
        },
        {
          question: "Accompagnez-vous la mise en conformité RGPD et AI Act ?",
          answer:
            "Oui, sur le plan technique : flux de données, hébergement dans l'UE, journalisation, documentation, contrôle humain et transparence. L'analyse juridique reste du ressort de votre service juridique ou de votre DPO — je fournis la mise en œuvre et les éléments dont ils ont besoin.",
        },
        {
          question: "Combien coûte une mission ?",
          answer:
            "Cela dépend du périmètre, de la durée et du mode d'intervention. Indiquez votre budget et votre calendrier dans la demande de projet : vous recevez une évaluation honnête et une proposition concrète.",
        },
      ],
    },
    cta: {
      title: "Décrivez votre projet",
      text: "Présentez votre projet, votre budget et votre calendrier — vous recevez généralement une réponse sous un jour ouvré. Vous préférez en parler ? Réservez un premier échange.",
      email: "E-mail",
      reveal: "Afficher l'adresse e-mail",
    },
    articlesTitle: "Articles récents",
  },

  en: {
    metaTitle: "Freelance Forward Deployed Engineer (FDE): AI consulting, development & integration",
    metaDescription:
      "Freelance Forward Deployed Engineer: AI consulting, LLM development and integration into your systems — qualified electronic signatures (eIDAS), digital mailboxes, GDPR and the EU AI Act.",
    eyebrow: "Forward Deployed Engineer (FDE) · Freelance",
    h1: "Forward Deployed Engineer",
    h1Accent: "AI consulting, development & integration.",
    intro:
      `I work as a freelancer directly inside your team — remotely or on site — and take AI applications from the first use case to stable operation. With more than ${YEARS_OF_EXPERIENCE} years of experience building business-critical systems for SAP, Accenture, Commerzbank and the German Federal Office for Migration and Refugees (BAMF).`,
    facts: [
      "Freelance: project or time-boxed engagement",
      "On site from Frankfurt to Freiburg, otherwise remote",
      "English · Deutsch · Français",
      "CKAD and ISTQB certified",
    ],
    keywords: [
      { label: "Consulting", href: "#beratung" },
      { label: "FDE", href: "#fde" },
      { label: "Integration", href: "#integration" },
      { label: "AI", href: "#entwicklung" },
      { label: "Development", href: "#entwicklung" },
      { label: "LLM", href: "#entwicklung" },
      { label: "Qualified signature (eIDAS)", href: "#qes" },
      { label: "Digital mailbox", href: "#digitales-postfach" },
      { label: "GDPR", href: "#dsgvo" },
      { label: "AI Act", href: "#ai-act" },
    ],
    primaryCta: "Describe your project",
    secondaryCta: "Book an intro call",
    bookingNote: "The booking form is in German.",
    definition: {
      title: "What is a Forward Deployed Engineer?",
      paragraphs: [
        "A Forward Deployed Engineer (FDE) is a software engineer who works directly with the customer: they learn how the business actually operates, build the technical solution, connect it to existing systems and see it through to production. The role was popularized by Palantir; today AI companies such as OpenAI and Anthropic rely on FDEs to bring their models into real business processes.",
        "The difference from traditional consulting: an FDE delivers running software, not slide decks. And unlike a remote development team, an FDE works where the problem lives — with business, IT and operations at the same table.",
      ],
    },
    when: {
      title: "When an FDE engagement pays off",
      items: [
        {
          title: "Your AI prototype works — but it isn't in production.",
          text: "Integration, data quality, security, cost and operations are still missing. That is exactly the gap an FDE closes.",
        },
        {
          title: "The solution has to fit into existing systems.",
          text: "SAP, Oracle, Kafka, internal APIs or document archives: AI only creates value once it is connected to your data and workflows.",
        },
        {
          title: "Your team is new to AI.",
          text: "I build the solution and enable your team to evolve it on their own afterwards.",
        },
        {
          title: "Data protection and traceability matter.",
          text: "GDPR, data processing agreements, EU hosting and the requirements of the EU AI Act are built in from day one.",
        },
      ],
    },
    areas: {
      title: "Service areas",
      intro:
        "Consulting, development and integration from one person — for enterprises, public sector, mid-sized companies and software teams.",
      items: [
        {
          id: "beratung",
          article: "ki-use-cases-finden",
          tag: "Consulting",
          title: "AI consulting & strategy",
          text: "Find and prioritize use cases, assess value, effort and risk realistically, prepare architecture and vendor decisions — vendor-neutral.",
        },
        {
          id: "fde",
          article: "was-ist-ein-forward-deployed-engineer",
          tag: "FDE",
          title: "Forward Deployed Engineering",
          text: "I work directly inside your team, learn how things really run and take the solution from a prototype on real data to stable production.",
        },
        {
          id: "entwicklung",
          article: "llm-anwendungen",
          tag: "AI · LLM · Development",
          title: "AI & LLM development",
          text: "LLM applications with RAG, tool calling, MCP servers and agents, plus the software around them: Java/Spring Boot, TypeScript, Python — with automated tests and CI/CD.",
        },
        {
          id: "integration",
          article: "ki-integration",
          tag: "Integration",
          title: "Integration into existing systems",
          text: "Connections to SAP and other ERP systems, document management, APIs, databases and event streams such as Kafka — so AI works with your data and processes.",
        },
        {
          id: "qes",
          article: "qualifizierte-signatur-sigg-eidas",
          tag: "Qualified signature",
          title: "Qualified electronic signatures (QES)",
          text: "Embedding qualified electronic signatures in digital workflows — contracts, applications, official notices — via qualified trust service providers and remote signing, including validation. Legal basis: the eIDAS Regulation (in Germany together with the VDG, which replaced the Signature Act, SigG, in 2017).",
        },
        {
          id: "digitales-postfach",
          article: "ki-integration",
          tag: "Digital mailbox",
          title: "Digital mailbox & inbound mail",
          text: "Receive inbound mail digitally, classify it with AI, extract the data and route it to the right team — including connections to German electronic mailboxes for official communication (eBO, beBPo).",
        },
        {
          id: "dsgvo",
          article: "ki-integration",
          tag: "GDPR",
          title: "Data protection (GDPR)",
          text: "Privacy by design: data flows, processing agreements, EU hosting, pseudonymisation and deletion policies — implemented technically and aligned with your DPO.",
        },
        {
          id: "ai-act",
          article: "ki-in-produktion",
          tag: "AI Act",
          title: "Implementing the EU AI Act",
          text: "Classifying your AI applications by risk level, transparency and documentation duties, human oversight and AI literacy in your team — on the technical side, alongside your legal counsel.",
        },
      ],
    },
    scope: {
      title: "What I take on as an FDE",
      readMore: "Read the article",
      intro: "From the first analysis to stable operation — working closely with your business and IT teams.",
      items: [
        {
          title: "Discovery & use cases",
          text: "Understand processes on the ground, prioritize use cases and assess benefits and risks realistically.",
          article: "ki-use-cases-finden",
        },
        {
          title: "Prototype on real data",
          text: "A working prototype in a short time, tested on real examples rather than assumptions.",
          article: "ki-prototyp",
        },
        {
          title: "LLM applications",
          text: "RAG over company knowledge, AI assistants with tool calling, MCP servers and agents — model-agnostic.",
          article: "llm-anwendungen",
        },
        {
          title: "Integration",
          text: "Connections to APIs, databases, event streams and legacy systems — backed by experience with microservices, Kafka and Spring Boot in large programs.",
          article: "ki-integration",
        },
        {
          title: "Evaluation & testing",
          text: "Measurable quality: test cases from real usage, automated evaluation and regression testing to ISTQB standards.",
          article: "llm-evaluierung",
        },
        {
          title: "Deployment & operations",
          text: "Kubernetes, Docker, CI/CD and cloud — with monitoring, cost control, documentation and a clean handover.",
          article: "ki-in-produktion",
        },
      ],
    },
    stack: { title: "Technologies I use", items: STACK },
    process: {
      title: "How an engagement works",
      steps: [
        {
          title: "Request or intro call",
          text: "A project request with budget and timeline, or a 30-minute call. Afterwards both sides know whether it's a fit.",
        },
        {
          title: "Discovery",
          text: "A short analysis phase with business and IT: use case, data, success criteria and plan.",
        },
        {
          title: "Iterative delivery",
          text: "Short cycles, each ending with working software and direct feedback from the business.",
        },
        {
          title: "Production & handover",
          text: "Go-live, monitoring, documentation and knowledge transfer so your team can carry on independently.",
        },
      ],
    },
    why: {
      title: "Why work with me",
      items: [
        {
          title: "Enterprise and public-sector experience",
          text: "SAP, Accenture, Commerzbank, Volkswagen, BAMF, GLS: I know the approval paths, security requirements and release processes of large organizations.",
        },
        {
          title: "Products I build myself",
          text: "With Zoomlupe, LosMach, Kolekado and Cerebra I build my own platforms — from online payments to MCP interfaces and RAG pipelines.",
        },
        {
          title: "Certified quality",
          text: "Certified Kubernetes Application Developer (CKAD) and ISTQB Test Automation Engineer.",
        },
        {
          title: "Trilingual",
          text: "English, German and French — for teams in Germany, France, Belgium, Luxembourg, Switzerland and beyond.",
        },
      ],
      portfolioLink: "See references (in German)",
    },
    engagement: {
      title: "Engagement models",
      items: [
        {
          title: "Project with a clear goal",
          text: "One defined use case through to production, with an agreed scope.",
        },
        {
          title: "Time-boxed engagement",
          text: "Fixed days per week inside your team, for example to support an AI initiative.",
        },
        {
          title: "Remote or on site",
          text: "Remote by default; on-site time for discovery, workshops and go-live as agreed.",
        },
      ],
      terms: "Terms depend on scope and engagement model — feel free to state your budget directly in the project request.",
    },
    faq: {
      title: "FAQ about FDE engagements",
      items: [
        {
          question: "What does a Forward Deployed Engineer do?",
          answer:
            "A Forward Deployed Engineer works directly with the customer, learns how their processes really work and takes a technical solution — today usually an AI application — from use case to prototype, integration and stable production.",
        },
        {
          question: "How is an FDE different from a consultant?",
          answer:
            "A consultant recommends; an FDE delivers. They write the code, connect the solution to your systems, test it, put it into production — and then hand it over to your team.",
        },
        {
          question: "Do you work as a freelancer?",
          answer:
            "Yes. I work as a freelancer, per project or as a time-boxed engagement with fixed days per week. We clarify terms and availability in the intro call or based on your project request.",
        },
        {
          question: "Which AI models do you work with?",
          answer:
            "I'm model-agnostic. Depending on your quality, cost and data-protection requirements: models from providers such as Anthropic or OpenAI, EU-hosted offerings or open-source models.",
        },
        {
          question: "Can an engagement be fully remote?",
          answer: "Yes, remote is the default. For discovery, workshops or go-live I can also come on site.",
        },
        {
          question: "Which languages do you work in?",
          answer: "English, German and French — in meetings as well as in documentation and code reviews.",
        },
        {
          question: "Do you help with GDPR and the EU AI Act?",
          answer:
            "Yes, on the technical side: data flows, EU hosting, logging, documentation, human oversight and transparency. The legal assessment stays with your legal team or DPO — I deliver the implementation and the material they need.",
        },
        {
          question: "What does an engagement cost?",
          answer:
            "It depends on scope, duration and engagement model. State your budget and timeline in the project request and you'll get an honest assessment and a concrete proposal.",
        },
      ],
    },
    cta: {
      title: "Describe your project",
      text: "Tell me about your project, budget and timeline — you'll usually get an answer within one business day. Prefer to talk? Book an intro call.",
      email: "Email",
      reveal: "Show email address",
    },
    articlesTitle: "Latest articles",
  },
};
