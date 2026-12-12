---
title: "Identifier et prioriser les cas d'usage IA : la phase de discovery d'un Forward Deployed Engineer"
description: "Comment un Forward Deployed Engineer identifie, évalue et priorise les cas d'usage IA en entreprise : critères, scoring simple, données et critères de succès."
slug: identifier-et-prioriser-les-cas-d-usage-ia
date: 2026-12-11
category: digitalisierung
tags: [cas d'usage IA, discovery, Forward Deployed Engineer, conseil IA, intégration IA]
---

**Les bons cas d'usage IA ne se trouvent pas en salle de réunion, mais dans le travail quotidien d'une entreprise : là où des personnes traitent chaque jour, de la même manière, des textes, des documents ou des données.** Un Forward Deployed Engineer (FDE) observe ces processus sur le terrain, évalue chaque cas d'usage possible selon sa valeur, sa faisabilité, l'état des données et le risque, puis seulement priorise — avant d'écrire la moindre ligne de code.

## Pourquoi la discovery passe avant le développement

Beaucoup de projets d'IA partent d'une technologie plutôt que d'un problème : « Il faudrait faire quelque chose avec les modèles de langage. » Résultat : une démo qui impressionne, mais aucun processus réel qui change.

La discovery inverse l'ordre : quelle tâche améliorer, pour qui, et à quoi reconnaîtra-t-on le succès ? Ensuite seulement, on décide si l'IA — ou une solution plus simple — est la bonne réponse. Un cas d'usage mal choisi coûte des semaines de développement ; un cas bien choisi en fait gagner.

## Comment identifier les cas d'usage IA dans une entreprise ?

Les meilleures pistes viennent de ceux qui font le travail, pas des documents de stratégie. Les approches qui fonctionnent :

- **Observer les postes de travail :** passer quelques heures avec le service client, l'administration ou les commerciaux pour voir comment les dossiers sont réellement traités.
- **Chercher la répétition :** « Quelle tâche faites-vous chaque jour de la même façon ? » et « Où recopiez-vous des informations d'un outil à un autre ? »
- **Repérer les goulets d'étranglement :** où les dossiers s'accumulent-ils ? Où les clients ou les collègues attendent-ils une réponse ?
- **Examiner documents et boîtes de réception :** e-mails entrants, formulaires, contrats, tickets — avec accord préalable et dans le respect de la protection des données.
- **Cartographier le système d'information :** quelles données se trouvent où, et quelles interfaces existent déjà ?

Les candidats typiques reposent sur du texte non structuré : classer et router des demandes, extraire des informations de documents, rédiger des réponses à partir de sources internes, résumer des dossiers longs. L'IA convient moins aux calculs exacts, ou aux tâches où chaque erreur serait grave et incontrôlable.

## Quels critères font un bon cas d'usage ?

Un bon cas d'usage IA réunit plusieurs conditions à la fois :

1. **Une valeur claire :** la tâche est fréquente, mobilise un temps notable ou retarde quelque chose d'important.
2. **Une faisabilité technique :** les modèles de langage actuels la traitent avec une qualité suffisante — ce que l'on vérifie vite sur de vrais exemples.
3. **Des données disponibles :** les informations nécessaires sont accessibles, exploitables et leur traitement est autorisé.
4. **Un risque maîtrisable :** les erreurs sont détectables et corrigibles, par exemple parce qu'une personne valide le résultat avant envoi.
5. **Une intégration possible :** la solution s'insère dans les systèmes et processus existants, au lieu d'être un outil de plus à côté.
6. **Une mesure possible :** on sait comment constater, après la mise en production, que la situation s'est améliorée.

## Un scoring simple pour prioriser

Pour prioriser, un tableau simple suffit le plus souvent. Chaque cas d'usage reçoit de 1 à 5 points par critère, en notant le risque et l'effort de sorte qu'une note élevée soit toujours favorable.

| Critère | Question clé | Note (1–5) |
|---|---|---|
| Valeur | Combien de temps, de qualité ou de satisfaction client sont en jeu ? | 5 = très élevée |
| Faisabilité | Un modèle traite-t-il la tâche correctement sur de vrais exemples ? | 5 = clairement oui |
| Données | Sont-elles accessibles, propres et utilisables juridiquement ? | 5 = utilisables tout de suite |
| Risque | Les erreurs sont-elles faciles à détecter et à rattraper ? | 5 = très facilement |
| Effort | Quel effort d'intégration et d'exploitation ? | 5 = faible |

La discussion autour des notes compte davantage que le chiffre exact : si le métier et l'IT notent un même cas très différemment, il faut regarder de plus près.

Une règle simple : un cas très faible sur les données ou le risque ne remonte pas, quelle que soit sa valeur. On commence ainsi souvent par un cas à valeur moyenne mais à forte faisabilité. C'est voulu : un premier succès en production crée la confiance et le socle technique pour la suite.

## Ne pas sauter la vérification des données

La plupart des mauvaises surprises d'un projet d'IA viennent des données. Avant toute décision, ces questions doivent avoir une réponse :

- **Où sont les données ?** Dans l'ERP, la GED, des boîtes e-mail, des fichiers Excel sur un partage réseau ?
- **Comment y accéder ?** Existe-t-il une API, un export — ou seulement un accès manuel ?
- **Quelle est leur qualité ?** Complètes, à jour, homogènes — ou pleines de doublons et de texte libre ?
- **Que peut-on traiter ?** Données personnelles, secrets d'affaires, exigences du RGPD et des règles internes — et donc quels modèles et quels lieux d'hébergement sont envisageables.
- **Existe-t-il des exemples dont on connaît le résultat ?** Les dossiers déjà traités sont précieux : ils serviront plus tard à mesurer la qualité de l'IA.

Un test rapide sur quelques dizaines d'exemples réels en dit plus long que toute hypothèse.

## Définir les critères de succès avant de construire

Avant le développement, il faut fixer par écrit la manière dont le succès sera mesuré. De bons critères sont concrets et vérifiables, par exemple :

- la part de demandes correctement classées, mesurée sur un jeu de test fixe,
- le temps de traitement par dossier avant et après la mise en place,
- la part de brouillons rédigés par l'IA repris sans modification de fond,
- des limites à ne jamais franchir — par exemple : aucune réponse sans source citée.

Ces critères deviennent ensuite la base de l'[évaluation et des tests](/fr/articles/evaluation-et-tests-des-llm/). Sans eux, toute discussion sur la qualité reste une affaire d'impression.

## Qui doit être autour de la table ?

Un cas d'usage échoue rarement pour des raisons purement techniques, bien plus souvent parce qu'un acteur clé arrive trop tard. Pendant la discovery, ces rôles doivent s'exprimer :

- **le métier :** les personnes qui font le travail aujourd'hui et utiliseront la solution demain,
- **le responsable hiérarchique :** il arbitre les priorités et les ressources,
- **l'IT et l'exploitation :** ils connaissent les systèmes, les interfaces et les règles de sécurité,
- **le DPO et, le cas échéant, les représentants du personnel :** à associer tôt, pas à la veille de la mise en production,
- **la sécurité des systèmes d'information :** surtout en cas de données sensibles ou de fournisseurs de modèles externes.

## Les erreurs typiques de la discovery

- **Partir de la technologie :** « Il nous faut un chatbot » n'est pas un cas d'usage.
- **Viser trop grand :** un cas qui touche cinq services et trois systèmes fait rarement un bon premier projet.
- **N'écouter que la direction :** qui ne fait pas le travail sous-estime les exceptions.
- **Supposer les données au lieu de les vérifier :** « Nous avons les données » signifie souvent : quelque part, sous un format quelconque.
- **Oublier les critères de succès :** impossible alors de décider proprement, après le pilote, s'il faut continuer.
- **L'IA à tout prix :** parfois, une règle métier, un meilleur formulaire ou une interface est la solution la plus simple et la plus robuste.

## Ce que livre une phase de discovery

La discovery est terminée lorsqu'une décision éclairée devient possible. Livrables typiques :

1. **Une liste priorisée de cas d'usage**, avec notes et justification.
2. **Une description du cas retenu :** processus actuel, processus cible, systèmes et interfaces concernés.
3. **Un état des lieux des données :** sources, modes d'accès, qualité, cadre juridique.
4. **Des critères de succès et un premier jeu de test** construit à partir d'exemples réels.
5. **Les risques connus et les questions ouvertes**, chacun avec un responsable.
6. **Une proposition pour l'étape suivante :** le plus souvent un [prototype IA avec des données réelles](/fr/articles/prototype-ia-avec-des-donnees-reelles/), parfois la recommandation honnête de ne pas (encore) démarrer avec l'IA.

## Conclusion

Les bons cas d'usage IA naissent d'une observation attentive : comprendre les processus sur le terrain, évaluer sans complaisance valeur, faisabilité, données et risque, et définir le succès à l'avance. C'est précisément le rôle d'un [Forward Deployed Engineer](/fr/articles/qu-est-ce-qu-un-forward-deployed-engineer/) : il allie conseil IA et développement, puis accompagne le cas d'usage retenu jusqu'en production.

Depuis 2015, je travaille sur des systèmes logiciels au sein de grandes organisations, notamment comme ingénieur chez SAP et consultant chez Accenture. Vous voulez savoir quel cas d'usage IA vaut vraiment la peine dans votre entreprise ? [Découvrez comment je travaille en tant que Forward Deployed Engineer freelance](/fr/forward-deployed-engineer/), ou [décrivez directement votre projet dans le formulaire](/fr/forward-deployed-engineer/#projekt) — vous pouvez y indiquer un budget.
