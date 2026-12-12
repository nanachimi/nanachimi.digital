---
title: "Intégrer l'IA aux systèmes existants : API, SAP, Kafka et RGPD en pratique"
description: "Intégration IA : comment connecter une application d'IA aux API, bases de données, Kafka, SAP et boîtes mail — avec droits d'accès, RGPD et traçabilité."
slug: integrer-l-ia-aux-systemes-existants
date: 2026-12-11
category: technologie
tags: [intégration IA, intégration de systèmes, SAP, Kafka, RGPD, Forward Deployed Engineer]
---

**L'intégration de l'IA aux systèmes existants consiste à connecter une application d'IA aux API, bases de données, flux d'événements, ERP comme SAP et boîtes mail de l'entreprise, pour qu'elle travaille sur des données réelles — en respectant les droits d'accès, le RGPD et la traçabilité.** C'est cette intégration qui transforme une démo convaincante en outil réellement utile au quotidien.

## Pourquoi tant de projets d'IA bloquent-ils à l'intégration ?

Un grand modèle de langage (LLM) sait comprendre et résumer un texte, ou préparer une décision. Mais il ne connaît ni vos commandes, ni vos stocks, ni vos contrats. Ces informations vivent dans des systèmes construits au fil des années : ERP, gestion électronique de documents (GED), bases de données, boîtes mail.

Dans un prototype, on exporte souvent ces données à la main. En production, apparaissent des questions qui relèvent moins de l'IA que de l'intégration de systèmes :

- Comment l'IA accède-t-elle à des données à jour sans surcharger les systèmes sources ?
- Qui a le droit de voir quelles données — et cela vaut-il aussi pour l'IA ?
- Que se passe-t-il si un système connecté est indisponible ?
- Comment retrouver, a posteriori, sur quelle base l'IA a produit une réponse ?

Y répondre tôt évite des refontes coûteuses juste avant la mise en production.

## Quels systèmes une IA doit-elle généralement connecter ?

| Système | Rôle typique pour l'IA | Points d'attention |
|---|---|---|
| **API REST et GraphQL** | interroger des données, déclencher des actions | authentification, quotas, gestion des erreurs |
| **Bases de données** (PostgreSQL, Oracle…) | données de référence, historique, indicateurs | accès en lecture, vues plutôt qu'accès complet, charge |
| **Flux d'événements** (Apache Kafka…) | réagir aux nouveaux événements | ordre, rejeux, idempotence |
| **ERP comme SAP** | commandes, factures, articles | interfaces officielles (OData, BAPI…), concept d'habilitations |
| **GED et archives** | contrats, manuels, dossiers comme base de connaissances | versions, durées de conservation, droits d'accès |
| **E-mail et boîtes de réception numériques** | classer les demandes, préparer des réponses | données personnelles, pièces jointes, escalade vers un humain |
| **Systèmes historiques** | données disponibles nulle part ailleurs | souvent sans API : export, échange de fichiers ou adaptateur |

L'application d'IA accède rarement à tout directement. Une approche éprouvée : une fine couche d'intégration, faite de services ou d'outils aux fonctions clairement définies, que l'IA a le droit d'appeler. Le Model Context Protocol (MCP) est un standard pour exposer ces outils aux modèles de langage — voir l'article sur les [applications LLM : RAG, MCP et agents](/fr/articles/applications-llm-rag-mcp-agents/).

## Quel modèle d'intégration choisir ?

Toutes les fonctions d'IA n'ont pas besoin du temps réel. Le modèle d'intégration détermine temps de réponse, robustesse et coûts.

| Modèle | Fonctionnement | Adapté à |
|---|---|---|
| **Appel d'API synchrone** | une requête, une réponse, l'utilisateur attend | assistant conversationnel, recherche, renseignements courts |
| **Asynchrone via événements ou files** | un événement (« nouvelle facture reçue ») déclenche le traitement, le résultat arrive plus tard | traitement de documents, classification, processus longs |
| **Batch** | traitement périodique de gros volumes, par exemple la nuit | analyses, nettoyage de données, construction d'un index de recherche |
| **Validation humaine (human-in-the-loop)** | l'IA propose, une personne vérifie et valide | tout ce qui sort de l'entreprise ou engage argent, contrats ou personnes |

En pratique, ces modèles se combinent. Exemple : les e-mails entrants sont publiés dans Kafka, un service les classe de manière asynchrone et propose une réponse — qu'une collaboratrice valide ou corrige en un clic. Le modèle ne tranche rien ; il fait gagner du temps.

Autre avantage de l'asynchrone : les modèles de langage sont plus lents et moins prévisibles que des services classiques. Une file absorbe les pics de charge et les pannes passagères du fournisseur.

## Lire, proposer, agir : élargir l'accès par étapes

Une démarche sûre consiste à élargir les droits de l'IA progressivement :

1. **Lire :** l'IA répond à des questions à partir des données existantes.
2. **Proposer :** l'IA prépare des brouillons — une réponse, une écriture, une commande — qu'une personne valide.
3. **Agir :** l'IA exécute elle-même des actions strictement limitées, avec plafonds, journalisation et possibilité d'annulation.

Chaque étape n'est ouverte que lorsque la précédente fonctionne de façon mesurablement fiable. La manière de le mesurer est décrite dans l'article sur l'[évaluation et les tests des LLM](/fr/articles/evaluation-et-tests-des-llm/).

## Droits d'accès : l'IA ne voit que ce que l'utilisateur a le droit de voir

C'est le principe le plus important de l'intégration IA, et l'erreur la plus fréquente. Branchée avec un compte technique qui peut tout lire, l'IA peut montrer à un collaborateur des dossiers RH ou des dossiers clients qui ne le concernent pas — simplement parce que rien ne l'en empêche.

Règles éprouvées :

- **Propager l'identité :** l'IA interroge les données au nom de l'utilisateur connecté (via OAuth 2.0 ou l'authentification unique existante), pas avec un passe-partout.
- **Filtrer à la recherche :** lorsque des documents sont indexés pour une recherche sémantique (RAG), leurs droits d'accès sont stockés avec eux et appliqués à chaque requête.
- **Moindre privilège pour les outils :** chaque outil que l'IA peut appeler reçoit exactement les droits nécessaires, pas davantage.
- **Se méfier des contenus :** un e-mail ou un document peut contenir des instructions cachées (prompt injection). Une action critique ne doit jamais dépendre uniquement de ce qui est écrit dans un texte.

## Protection des données : ce que le RGPD implique pour l'intégration

Dès que des données personnelles sont traitées — presque toujours le cas avec des e-mails ou des demandes clients —, le RGPD s'applique. Pour l'architecture :

- **Sous-traitance :** avec chaque prestataire qui traite des données, y compris le fournisseur du modèle, un contrat de sous-traitance conforme à l'article 28 du RGPD est nécessaire.
- **Localisation :** de nombreux fournisseurs de modèles et plateformes cloud proposent un traitement dans des centres de données situés dans l'UE. On peut aussi héberger soi-même des modèles ouverts.
- **Minimisation :** n'envoyer au modèle que les données nécessaires à la tâche. Noms, adresses ou numéros de compte peuvent souvent être pseudonymisés avant l'appel, puis réinsérés dans la réponse.
- **Durée de conservation :** vérifier si les entrées et sorties sont conservées par le fournisseur ou utilisées pour l'entraînement, et fixer des délais de suppression pour vos propres journaux.

Ce sont des garde-fous techniques, pas un conseil juridique. L'analyse juridique revient à votre service juridique ou à votre délégué à la protection des données (DPO) — idéalement dès le début du projet.

## Traçabilité : prévoir la journalisation dès la conception

Si une réponse de l'IA est fausse, vous devez pouvoir dire : quelle entrée a été reçue ? Quelles données ont été consultées ? Quel modèle, dans quelle version, a répondu ? Qui a validé le résultat ?

Il faut pour cela un journal structuré par opération, avec un identifiant commun à tous les systèmes concernés. On peut alors analyser les erreurs, en tirer des cas de test et suivre les coûts par cas d'usage. Attention aux données personnelles dans les journaux : mieux vaut stocker des références que des textes complets, avec des délais de suppression.

Une autre raison d'intégrer la traçabilité dès le départ est l'**AI Act européen**. Le règlement de l'UE sur l'intelligence artificielle est entré en vigueur en 2024 et s'applique par étapes. Il suit une approche fondée sur les risques : pour les systèmes à haut risque, il exige notamment une journalisation automatique et un contrôle humain ; pour d'autres systèmes, ce sont surtout des obligations de transparence. Quelles obligations s'appliquent à votre cas relève de l'analyse juridique. Mais un système qui journalise ses décisions et prévoit une validation humaine est mieux préparé, quel que soit le classement, qu'un système à corriger après coup.

La supervision et l'exploitation sont détaillées dans l'article [mettre l'IA en production : déploiement et exploitation](/fr/articles/mettre-l-ia-en-production-deploiement-exploitation/).

## Les erreurs les plus fréquentes

- **Accès complet direct aux bases de production :** charge les systèmes et contourne les droits. Mieux vaut des vues, des réplicas en lecture ou des interfaces dédiées.
- **Pas de gestion des erreurs :** les fournisseurs de modèles ont des pannes et des quotas. Sans nouvelles tentatives, délais d'expiration ni solution de repli, le processus s'arrête.
- **Pas d'idempotence sur les événements :** si un événement Kafka est traité deux fois, il ne doit pas en résulter deux écritures ou deux e-mails.
- **Index de recherche obsolète :** quand un contrat change dans la GED, l'index doit suivre — sinon l'IA répond avec l'ancienne version.
- **Sous-estimer SAP et les systèmes historiques :** interfaces, habilitations et circuits de validation demandent du temps et les bons interlocuteurs. À planifier dès le départ.
- **Aucun humain dans la boucle :** pour tout ce qui a un effet à l'extérieur, une étape de validation est presque toujours le bon point de départ.

## Qui réalise une intégration IA ?

L'intégration de l'IA demande de connaître les modèles de langage, mais surtout une solide pratique du génie logiciel dans des systèmes d'information existants. C'est précisément le rôle du [Forward Deployed Engineer](/fr/articles/qu-est-ce-qu-un-forward-deployed-engineer/) : un ingénieur qui travaille au sein de l'équipe du client, apprend ses systèmes sur le terrain et accompagne la solution jusqu'en exploitation — au lieu de livrer seulement un concept.

Je travaille depuis 2015 sur des systèmes distribués, notamment comme ingénieur chez SAP et consultant chez Accenture, dans de grands programmes basés sur des microservices, Kafka et Spring Boot. Dans les projets d'IA, cette expérience de l'intégration compte souvent davantage que le choix du modèle.

## Conclusion

Un modèle d'IA seul ne crée pas de valeur. La valeur vient de l'intégration : des interfaces propres vers les API, bases de données, Kafka, SAP et boîtes mail, le bon modèle d'intégration, des droits d'accès qui valent aussi pour l'IA, des flux conformes au RGPD et une journalisation qui rend chaque réponse traçable. Pensé dès le départ, cela met l'IA en production plus vite et plus sûrement.

Vous souhaitez connecter une application d'IA à vos systèmes existants ? [Découvrez comment je travaille comme Forward Deployed Engineer freelance](/fr/forward-deployed-engineer/) — ou décrivez directement votre projet dans le [formulaire de demande](/fr/forward-deployed-engineer/#projekt), où vous pouvez aussi indiquer un budget.
