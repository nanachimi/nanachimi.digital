---
title: "Applications LLM en entreprise : RAG, tool calling, MCP et agents IA expliqués simplement"
description: "Quelles applications LLM construire, et comment : RAG, assistants IA avec tool calling, serveurs MCP et agents — tableau comparatif et risques."
slug: applications-llm-rag-mcp-agents
date: 2026-12-11
category: technologie
tags: [applications LLM, RAG, MCP, agents IA, intégration IA, développement IA, Forward Deployed Engineer]
---

**Une application LLM est un logiciel qui relie un grand modèle de langage (Large Language Model) aux données et aux systèmes d'une entreprise.** Quatre briques reviennent sans cesse : le RAG pour interroger les connaissances internes, le tool calling pour agir dans d'autres systèmes, MCP comme standard ouvert pour ces connexions, et les agents pour les tâches en plusieurs étapes — sachant que, dans la plupart des cas, une brique simple suffit largement.

## Qu'est-ce qu'une application LLM ?

Seul, un modèle de langage ne connaît ni vos contrats, ni votre outil de ticketing, ni vos stocks : il ne sait que ce qui figurait dans ses données d'entraînement. Une application LLM comble cet écart : elle fournit au modèle les bonnes informations au bon moment et, quand c'est pertinent, la possibilité d'agir.

Quelques exemples courants :

- un assistant interne qui répond aux questions sur les procédures, les manuels ou les fiches produits,
- un premier tri des e-mails ou des tickets entrants,
- l'extraction de données structurées à partir de documents comme des factures ou des formulaires,
- un assistant qui consulte le CRM, crée un rendez-vous ou prépare un brouillon.

Pour choisir parmi ces idées, voir [Identifier et prioriser les cas d'usage IA](/fr/articles/identifier-et-prioriser-les-cas-d-usage-ia/).

## Le RAG : comment l'IA répond-elle à partir de vos propres connaissances ?

La Retrieval-Augmented Generation (RAG, génération augmentée par la recherche) est le modèle le plus répandu. Avant que le modèle ne réponde, le système cherche les passages pertinents dans vos documents et les lui transmet. La réponse s'appuie alors sur ces sources, et non sur la mémoire du modèle.

Un pipeline RAG tient en quelques étapes, toutes décisives :

1. **Préparer les documents :** PDF, pages de wiki, tickets ou enregistrements de base de données sont importés et nettoyés.
2. **Découpage (chunking) :** les textes sont découpés en sections cohérentes. Trop longues, elles diluent la recherche ; trop courtes, elles perdent leur contexte.
3. **Embeddings :** chaque section est convertie en un vecteur numérique qui représente son sens. La recherche trouve ainsi des passages formulés autrement que la question.
4. **Base de données vectorielle :** les vecteurs sont stockés et indexés, par exemple dans PostgreSQL avec une extension vectorielle ou dans une base spécialisée comme Milvus.
5. **Recherche et réponse :** les passages les plus proches de la question sont retrouvés, souvent en combinant recherche sémantique et recherche par mots-clés, puis transmis au modèle.
6. **Citer les sources :** la réponse renvoie aux documents utilisés. Cela renforce la confiance et rend les erreurs visibles.

L'enseignement principal du terrain : la qualité d'une application RAG dépend moins du modèle que de la préparation des données. Documents obsolètes, versions en double et PDF mal structurés sont les causes les plus fréquentes de mauvaises réponses.

## Le tool calling : comment un assistant IA peut-il agir ?

Avec le tool calling (ou function calling), le modèle reçoit une liste de fonctions qu'il a le droit d'appeler : « rechercher un client », « consulter le statut d'une commande », « créer un rendez-vous ». À partir de la demande, il choisit la fonction et les paramètres adaptés. Mais c'est votre application qui exécute l'appel, pas le modèle.

C'est essentiel pour la sécurité : votre logiciel vérifie les droits, valide les entrées et décide si une action s'exécute directement ou après validation humaine. Lire est peu risqué ; écrire (envoyer un e-mail, modifier un enregistrement) doit être encadré.

## MCP : qu'est-ce que le Model Context Protocol ?

Le [Model Context Protocol (MCP)](https://modelcontextprotocol.io) est un standard ouvert présenté par Anthropic en novembre 2024. Il définit une manière uniforme de connecter des applications d'IA à des outils et à des sources de données.

En clair : au lieu de développer pour chaque application d'IA une connexion spécifique à votre CRM, à votre GED ou à votre base de données, vous exposez ces systèmes une seule fois sous forme de **serveur MCP**. Toute application d'IA compatible, le **client MCP**, peut ensuite utiliser les outils et les données que vous avez autorisés.

Pour une entreprise, MCP apporte trois avantages :

- **Réutilisation :** une connexion, plusieurs applications et plusieurs modèles.
- **Des limites claires :** le serveur MCP définit précisément quelles actions et quelles données sont accessibles.
- **Moins de dépendance :** l'interface n'est pas liée à un seul fournisseur d'IA.

MCP ne remplace pas une architecture solide. Authentification, droits d'accès et journalisation restent de votre responsabilité. L'article [Intégrer l'IA aux systèmes existants](/fr/articles/integrer-l-ia-aux-systemes-existants/) approfondit ce sujet.

## Les agents IA : quand sont-ils utiles, et quand ne le sont-ils pas ?

Un agent IA est une application LLM qui planifie et exécute elle-même plusieurs étapes : elle appelle un outil, évalue le résultat, décide de l'étape suivante et recommence jusqu'à ce que la tâche soit terminée.

Séduisant, mais pas universel : chaque étape supplémentaire peut introduire une erreur, coûte du temps et du calcul, et rend le comportement moins prévisible. Un agent se justifie lorsque

- le chemin vers la solution change réellement d'un cas à l'autre,
- plusieurs systèmes doivent être interrogés dans un ordre variable,
- les résultats intermédiaires doivent être vérifiés et corrigés.

Si le processus est toujours le même, un workflow fixe avec quelques étapes d'IA sera plus fiable, moins coûteux et plus facile à tester. Règle simple : commencer au plus simple et n'ajouter de l'autonomie que là où elle a fait ses preuves.

## RAG, tool calling, agent ou fine-tuning : que choisir ?

| Approche | Adaptée pour | Moins adaptée pour | Effort |
|---|---|---|---|
| **RAG** | questions sur les connaissances internes, réponses sourcées, contenus qui changent souvent | actions dans d'autres systèmes, calculs sur de grands volumes de données | moyen, surtout la préparation des données |
| **Tool calling** | consulter des données en temps réel, déclencher des actions bien définies | tâches ouvertes en plusieurs étapes sans déroulé fixe | faible à moyen |
| **Agent** | tâches variables en plusieurs étapes sur plusieurs systèmes | processus récurrents aux étapes fixes | élevé, surtout pour les tests et le contrôle |
| **Fine-tuning** | style imposé, format de sortie fixe, vocabulaire métier très spécifique | connaissances à jour, faits qui évoluent | élevé, nécessite de bonnes données d'entraînement |

En pratique, ces approches se combinent : un assistant utilise le RAG pour les questions et le tool calling pour les actions, et un serveur MCP met les outils à disposition. Le fine-tuning est rarement la première étape : la connaissance a sa place dans le contexte, pas dans les poids du modèle.

## Une architecture indépendante du modèle : pourquoi ne pas tout miser sur un seul LLM ?

Les modèles évoluent vite : nouvelles versions, nouveaux tarifs, nouvelles conditions. Une application LLM robuste garde donc le modèle remplaçable :

- **Une couche d'abstraction** entre l'application et l'API du modèle, pour qu'un changement ne signifie pas un nouveau développement.
- **Le libre choix de l'hébergement :** grands fournisseurs, modèles hébergés dans l'UE ou modèles open source sur votre propre infrastructure, selon vos exigences de protection des données.
- **Vos propres jeux de tests**, pour vérifier avant tout changement que le nouveau modèle fait au moins aussi bien sur vos tâches.

Ce dernier point est souvent sous-estimé. L'article [Évaluation et tests des LLM](/fr/articles/evaluation-et-tests-des-llm/) explique comment rendre la qualité mesurable.

## Quels sont les risques des applications LLM ?

- **Hallucinations :** un modèle peut produire une réponse convaincante mais fausse. Parades : RAG avec citation des sources, consignes claires, un « je ne sais pas » plutôt qu'une supposition, et des tests systématiques.
- **Droits d'accès :** un assistant ne doit voir que ce que l'utilisateur concerné a le droit de voir. Les droits se vérifient au moment de la recherche et à chaque appel d'outil, pas seulement dans l'interface.
- **Injection de prompt :** des instructions cachées dans un document ou un e-mail peuvent pousser le modèle à des actions indésirables. Il faut donc limiter les actions d'écriture et, si besoin, les soumettre à validation.
- **Protection des données :** RGPD, sous-traitance, lieu de stockage et durées de conservation doivent être clarifiés avant d'envoyer des données personnelles à un modèle. Selon le cas d'usage, l'AI Act européen impose aussi des exigences.
- **Coûts :** chaque requête consomme du calcul. Contextes longs, nombreuses étapes d'agent et absence de cache font grimper la facture. Un suivi des coûts par cas d'usage s'impose dès le départ.

## Comment naît une application LLM

Les projets qui aboutissent suivent généralement le même chemin : un cas d'usage bien délimité, un [prototype IA avec des données réelles](/fr/articles/prototype-ia-avec-des-donnees-reelles/), des critères de qualité mesurables, l'intégration aux systèmes existants, puis une exploitation stable avec supervision.

Ce parcours, de l'idée à la production, est précisément le rôle d'un [Forward Deployed Engineer](/fr/articles/qu-est-ce-qu-un-forward-deployed-engineer/). Je travaille depuis 2015 sur des systèmes distribués, notamment comme ingénieur chez SAP et consultant chez Accenture, et je construis moi-même des pipelines RAG et des interfaces MCP dans mes propres produits.

## Conclusion

Les applications LLM n'ont rien de magique, mais elles ne tournent pas toutes seules. RAG, tool calling, MCP et agents ont chacun leurs forces et leurs limites. Ce qui fait la différence, ce sont les données, l'intégration, les tests et l'exploitation — et la discipline de ne pas ajouter plus de complexité que nécessaire.

Vous préparez une application LLM ou souhaitez mettre un prototype existant en production ? [Découvrez comment je travaille comme Forward Deployed Engineer freelance.](/fr/forward-deployed-engineer/) Via le [formulaire de demande de projet](/fr/forward-deployed-engineer/#projekt), vous pouvez décrire votre projet et indiquer directement un budget.
