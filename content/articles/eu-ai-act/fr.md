---
title: "Mettre en œuvre le règlement sur l'IA (AI Act) : niveaux de risque, échéances, transparence et contrôle humain en pratique"
description: "Mettre en œuvre l'AI Act techniquement : rôles et niveaux de risque, échéances après l'omnibus numérique, transparence, journalisation, contrôle humain."
slug: ai-act-mettre-en-oeuvre-reglement-ia
date: 2026-12-13
category: technologie
tags: [AI Act, règlement sur l'IA, niveaux de risque, IA à haut risque, obligations de transparence, contrôle humain, maîtrise de l'IA, omnibus numérique, Forward Deployed Engineer]
---

**Mettre en œuvre le règlement européen sur l'IA (AI Act) consiste, pour la plupart des entreprises, à recenser chaque application d'IA, à déterminer leur rôle et le niveau de risque, puis à ancrer techniquement les obligations qui en découlent : mentions de transparence, marquage des contenus, journalisation, contrôle humain, tests et maîtrise de l'IA dans les équipes.** Depuis le 2 août 2026, le règlement s'applique pour l'essentiel ; les obligations relatives aux systèmes d'IA à haut risque de l'annexe III ne s'appliqueront, après l'omnibus numérique sur l'IA, qu'à partir du 2 décembre 2027.

Cet article s'adresse aux entreprises qui utilisent ou développent des applications fondées sur de grands modèles de langage (LLM). Il décrit la mise en œuvre technique, en complément de votre conseil juridique — il ne le remplace pas. Informations à jour au 13 décembre 2026.

## Que régit le règlement sur l'IA (AI Act) ?

Le [règlement (UE) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689/oj/fra) s'applique directement dans tous les États membres. Il encadre l'IA selon son niveau de risque : plus le préjudice possible pour la santé, la sécurité et les droits fondamentaux est grand, plus les obligations sont strictes.

Un **système d'IA** est, selon l'article 3, point 1, un système automatisé qui déduit, à partir des entrées qu'il reçoit, la manière de générer des sorties telles que des prédictions, du contenu, des recommandations ou des décisions. Presque toute application LLM en relève : le chatbot du site web, l'assistant qui trie le courrier entrant, la recherche documentaire sur l'intranet. Le règlement traite séparément les **modèles d'IA à usage général** (General-Purpose AI, GPAI), c'est-à-dire les modèles de langage eux-mêmes.

Vos obligations dépendent de deux questions : **quel est le rôle de votre entreprise** et **quel est le niveau de risque de l'application ?**

## Quelles échéances s'appliquent — et qu'a changé l'omnibus numérique ?

| Date | Ce qui s'applique |
|---|---|
| 1er août 2024 | Entrée en vigueur du règlement sur l'IA |
| 2 février 2025 | Pratiques interdites (art. 5) et maîtrise de l'IA (art. 4) |
| 2 août 2025 | Obligations des modèles GPAI (chapitre V), gouvernance, sanctions (art. 99) |
| 27 juillet 2026 | Entrée en vigueur du règlement omnibus (UE) 2026/1744 ; nouvelle rédaction de l'art. 4, entre autres |
| 29 juillet 2026 | Entrée en vigueur de la loi d'application allemande KI-MIG |
| 2 août 2026 | Application générale, dont les obligations de transparence de l'art. 50 |
| 2 décembre 2026 | Nouvelles interdictions (art. 5, par. 1, points ba et bb) ; fin du délai transitoire pour le marquage (art. 50, par. 2) des systèmes génératifs déjà sur le marché avant le 2 août 2026 |
| 2 août 2027 | Les modèles GPAI mis sur le marché avant le 2 août 2025 doivent être conformes |
| 2 décembre 2027 | IA à haut risque selon l'art. 6, par. 2, et l'annexe III (emploi, crédit, éducation, etc.) |
| 2 août 2028 | IA à haut risque selon l'art. 6, par. 1, et l'annexe I (IA intégrée à des produits réglementés) |

### Qu'a changé le règlement omnibus numérique sur l'IA ?

La Commission européenne a proposé le 19 novembre 2025 de simplifier la mise en œuvre de l'AI Act ([COM(2025) 836](https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:52025PC0836)). La proposition a depuis été adoptée : c'est le [règlement (UE) 2026/1744](https://eur-lex.europa.eu/eli/reg/2026/1744/oj/fra) du 8 juillet 2026 (« train de mesures omnibus numérique sur l'IA »), publié au Journal officiel le 24 juillet 2026 et en vigueur depuis le 27 juillet 2026. Pour les entreprises, les points essentiels sont les suivants :

- **Report des obligations haut risque :** annexe III à partir du 2 décembre 2027 au lieu du 2 août 2026, annexe I à partir du 2 août 2028 au lieu du 2 août 2027. Motif : les normes harmonisées et les lignes directrices n'étaient pas prêtes à temps.
- **Systèmes existants :** les systèmes à haut risque mis sur le marché avant ces dates ne sont soumis aux obligations que si leur conception est ensuite modifiée de manière importante. Les systèmes destinés aux autorités publiques doivent être mis en conformité d'ici le 2 août 2030.
- **Maîtrise de l'IA réécrite :** fournisseurs et déployeurs doivent désormais « prendre des mesures pour favoriser le développement de la maîtrise de l'IA par leur personnel » ; ils n'ont pas à garantir un niveau précis. La proposition de la Commission voulait transférer l'essentiel de l'obligation à la Commission et aux États membres — le texte adopté la maintient auprès des entreprises.
- **Nouvelles interdictions à partir du 2 décembre 2026 :** systèmes d'IA générant sans consentement des représentations intimes réalistes de personnes identifiables, et systèmes générant des contenus pédopornographiques.
- **Transparence non reportée :** l'art. 50 s'applique depuis le 2 août 2026. Seuls les fournisseurs de systèmes génératifs déjà sur le marché avant cette date avaient jusqu'au 2 décembre 2026 pour le marquage lisible par machine.
- **Allègements pour les PME et les petites entreprises à moyenne capitalisation :** documentation technique simplifiée via un formulaire de la Commission, gestion de la qualité proportionnée et prise en compte de leur viabilité économique pour les amendes.
- **Moins de doublons :** l'analyse d'impact sur les droits fondamentaux peut renvoyer à l'analyse d'impact relative à la protection des données (AIPD). Un nouvel art. 4a encadre le traitement de catégories particulières de données personnelles pour détecter et corriger les biais.

En bref : qui avait planifié les obligations haut risque pour août 2026 gagne du temps. Mais les interdictions, la maîtrise de l'IA et les obligations de transparence s'appliquent déjà.

## Fournisseur ou déployeur : quel est le rôle de votre entreprise ?

| Rôle | Définition (art. 3) | Exemple type |
|---|---|---|
| **Fournisseur** (provider) | Point 3 : développe un système d'IA ou le fait développer et le met sur le marché ou en service sous son propre nom | Éditeur d'un produit d'IA ; entreprise ayant développé son propre assistant |
| **Déployeur** (deployer) | Point 4 : utilise un système d'IA sous sa propre autorité, sauf usage personnel non professionnel | Entreprise qui utilise un assistant IA au service client |
| **Importateur** | Point 6 : établi dans l'Union, met sur le marché un système d'IA d'un fournisseur établi dans un pays tiers | Filiale commerciale d'un produit américain |
| **Distributeur** | Point 7 : met un système d'IA à disposition dans la chaîne d'approvisionnement, sans être fournisseur ni importateur | Revendeur, intégrateur |

Pour les applications LLM, cela signifie en général :

- **Vous utilisez un outil prêt à l'emploi** — un assistant conversationnel ou un copilote intégré à votre suite bureautique : vous êtes **déployeur**.
- **Vous construisez votre propre application sur un modèle via API** et l'utilisez sous votre nom, même en interne : vous êtes **fournisseur** de ce système d'IA — la « mise en service » couvre aussi l'usage propre (art. 3, point 11) — et en même temps déployeur.
- **L'éditeur du modèle de langage** est le fournisseur du modèle GPAI. Un fine-tuning ne fait en général pas de vous un fournisseur de modèle : les [lignes directrices de la Commission](https://digital-strategy.ec.europa.eu/en/faqs/guidelines-obligations-general-purpose-ai-providers) retiennent comme critère indicatif une puissance de calcul consacrée à la modification supérieure à un tiers de celle de l'entraînement initial.

### Quand devenez-vous fournisseur d'un système à haut risque ?

L'art. 25, par. 1, prévoit trois cas dans lesquels un déployeur, un distributeur ou un importateur assume les obligations du fournisseur :

1. Il appose **son nom ou sa marque** sur un système à haut risque.
2. Il apporte une **modification substantielle** à un système à haut risque, qui reste à haut risque.
3. Il **modifie la destination** d'un système — y compris d'un système d'IA à usage général — de sorte qu'il devient à haut risque.

Pour les LLM, le troisième cas est le plus important. Utiliser un assistant conversationnel généraliste pour présélectionner des candidatures, c'est l'employer à une fin de l'annexe III — et en assumer les obligations de fournisseur. Depuis l'omnibus, le fournisseur initial doit alors aider avec la documentation, les limites connues et un accès pour les tests, sauf s'il a expressément exclu l'usage à haut risque.

## Quel est le niveau de risque de votre application d'IA ?

| Niveau | Base | Exemples | Conséquence |
|---|---|---|---|
| **Interdit** | Art. 5 | Manipulation causant un préjudice important ; notation sociale ; reconnaissance des émotions au travail et dans l'enseignement (sauf raisons médicales ou de sécurité) ; moissonnage non ciblé d'images faciales ; catégorisation biométrique selon des caractéristiques sensibles | interdit depuis le 2 février 2025 |
| **Haut risque** | Art. 6 avec annexes I et III | Recrutement et évaluation des salariés, solvabilité des personnes physiques, risque et tarification en assurance vie et santé, accès à l'éducation, examen de prestations publiques | gestion des risques, qualité des données, documentation, journaux, contrôle humain, évaluation de la conformité ; à partir du 2 décembre 2027 ou du 2 août 2028 |
| **Obligations de transparence** | Art. 50 | Chatbots, textes, images, audio et vidéos générés par IA, hypertrucages (deepfakes), reconnaissance des émotions | obligations d'information et de marquage depuis le 2 août 2026 |
| **Risque minimal** | — | Filtres anti-spam, traduction, résumés internes, assistant de programmation | pas d'obligation particulière hormis la maîtrise de l'IA (art. 4) |
| **Modèles GPAI** (voie distincte) | Art. 51 et suivants | les modèles de langage des éditeurs | documentation technique, politique en matière de droit d'auteur, résumé des données d'entraînement ; obligations supplémentaires en cas de risque systémique (présumé au-delà de 10²⁵ FLOP d'entraînement) |

Ces niveaux ne s'excluent pas : un système à haut risque qui dialogue avec des personnes doit aussi respecter les obligations de transparence. Pour les fournisseurs de modèles GPAI, un [code de bonnes pratiques](https://digital-strategy.ec.europa.eu/en/policies/contents-code-gpai) volontaire existe depuis le 10 juillet 2025 ; la Commission et le Comité IA l'ont reconnu comme un moyen adéquat de démontrer la conformité.

### Quand un système de l'annexe III n'est-il pas à haut risque ?

L'art. 6, par. 3, prévoit une dérogation lorsqu'un système ne présente pas de risque important et n'influence pas de manière significative le résultat d'une décision — par exemple parce qu'il accomplit une tâche procédurale étroite, améliore le résultat d'une activité humaine déjà réalisée, détecte des écarts par rapport à des schémas décisionnels antérieurs sans remplacer l'évaluation humaine, ou exécute une tâche préparatoire. **Le profilage de personnes physiques est toujours à haut risque.** Le fournisseur qui invoque la dérogation doit documenter son évaluation et enregistrer le système (art. 6, par. 4, et art. 49, par. 2). La Commission a publié le 19 mai 2026 un [projet de lignes directrices](https://digital-strategy.ec.europa.eu/en/library/draft-commission-guidelines-classification-high-risk-ai-systems) avec des exemples concrets.

### Applications LLM courantes — un premier classement

| Application | Classement habituel | À faire |
|---|---|---|
| Chatbot sur le site web pour les questions clients | Transparence (art. 50, par. 1) | Indiquer qu'une IA répond ; possibilité de passer à un humain |
| Assistant documentaire (RAG) interne | Risque minimal | Maîtrise de l'IA, droits d'accès, tests |
| Tri et résumé du courrier entrant | Le plus souvent risque minimal | Vérifier si les résultats décident de quelque chose concernant des personnes |
| Images, audio ou vidéos générés pour le marketing | Transparence (art. 50, par. 2 et 4) | Marquage lisible par machine (fournisseur) ; signaler les deepfakes (déployeur) |
| Présélection ou évaluation de candidatures | **Haut risque** (annexe III, point 4) | Obligations haut risque complètes à partir du 2 décembre 2027 |
| Évaluation de la solvabilité de clients particuliers | **Haut risque** (annexe III, point 5 b) | En plus, analyse d'impact sur les droits fondamentaux |
| Reconnaissance des émotions des salariés | **Interdit** (art. 5, par. 1, point f) | Ne pas utiliser |

Ce tableau est un point de départ, pas une analyse au cas par cas. Ce qui compte, c'est la destination concrète — comme pour le courrier entrant d'une [boîte aux lettres numérique](/fr/articles/boite-aux-lettres-numerique-courrier-entrant-ia/) : trier n'est pas décider d'une demande.

## Que doivent faire les déployeurs d'IA à haut risque ?

À partir du 2 décembre 2027 (annexe III), l'art. 26 impose notamment aux déployeurs :

- d'utiliser le système conformément à la **notice d'utilisation** du fournisseur ;
- de confier le **contrôle humain** à des personnes disposant des compétences, de la formation et de l'autorité nécessaires ;
- dans la mesure où ils contrôlent les données d'entrée, de veiller à ce qu'elles soient **pertinentes et suffisamment représentatives** ;
- de **surveiller** le fonctionnement, d'informer le fournisseur et l'autorité de surveillance du marché en cas de risque et de suspendre l'utilisation ; de signaler immédiatement les incidents graves ;
- de conserver les **journaux générés automatiquement pendant au moins six mois**, dans la mesure où ils sont sous leur contrôle ;
- d'**informer les représentants du personnel et les salariés** avant toute utilisation sur le lieu de travail ;
- d'informer les personnes concernées par des décisions prises ou préparées par le système (art. 26, par. 11).

Les organismes de droit public, les entités privées fournissant des services publics ainsi que les déployeurs de systèmes d'évaluation de la solvabilité et d'évaluation des risques en assurance vie et santé doivent réaliser au préalable une **analyse d'impact sur les droits fondamentaux** (art. 27). Toute personne concernée par une décision fondée sur un système à haut risque dispose d'un **droit à l'explication** (art. 86).

## Qu'exigent techniquement les articles 12, 14 et 15 ?

Ces exigences s'adressent aux fournisseurs de systèmes à haut risque. Elles constituent pourtant un bon repère pour toute application d'IA :

- **Journalisation (art. 12) :** le système enregistre automatiquement les événements tout au long de son cycle de vie, de sorte que son fonctionnement soit traçable. Les fournisseurs conservent les journaux au moins six mois (art. 19), les déployeurs aussi (art. 26, par. 6).
- **Contrôle humain (art. 14) :** les personnes chargées du contrôle doivent comprendre les capacités et les limites du système, rester conscientes du **biais d'automatisation** — la tendance à reprendre les sorties sans les vérifier —, interpréter correctement les sorties, pouvoir les ignorer ou les inverser au cas par cas et arrêter le système de manière sûre au moyen d'un « bouton d'arrêt » ou d'une procédure similaire.
- **Exactitude, robustesse, cybersécurité (art. 15) :** des performances appropriées et constantes tout au long du cycle de vie, une résilience face aux erreurs et aux tentatives de manipulation — le texte cite expressément l'empoisonnement des données, l'empoisonnement de modèles et les exemples contradictoires. Pour les applications LLM, l'injection de prompt (prompt injection) relève de la même famille.

## Comment mettre en œuvre l'AI Act techniquement ?

### 1. Établir un inventaire de l'IA

Sans vue d'ensemble, pas de classement. Un registre de l'IA consigne pour chaque application :

| Champ | Exemple |
|---|---|
| Nom, finalité, responsable | « Assistant courrier », classe le courrier entrant, responsable du service de gestion |
| Rôle | Fournisseur (développement interne) et déployeur |
| Modèle et version | Nom du modèle et numéro de version fixe de l'éditeur |
| Données | Entrées, données personnelles, lieu de stockage |
| Personnes concernées | Salariés, clients, candidats |
| Niveau de risque et justification | Risque minimal ; aucune décision concernant des personnes |
| Mesures | Mention de transparence, journaux, étape de validation, jeu de tests |
| Dernière revue | Date, motif |

L'inventaire couvre aussi les outils achetés et les fonctions d'IA intégrées aux logiciels existants — c'est là que naît souvent l'« IA fantôme ».

### 2. Le classement comme processus, pas comme expertise ponctuelle

Le classement suit toujours les mêmes questions : s'agit-il d'un système d'IA ? Quel est notre rôle ? Relève-t-il de l'art. 5 ? De l'annexe I ou III ? La dérogation de l'art. 6, par. 3, s'applique-t-elle ? Quelles obligations de transparence s'appliquent ? Le résultat est enregistré dans le registre avec sa justification. Tout changement de finalité, de modèle ou de public déclenche une nouvelle revue — comme champ obligatoire du processus de changement, pas comme rappel dans un agenda.

### 3. La transparence dans l'interface

Toute personne qui interagit avec une IA doit pouvoir le reconnaître clairement au plus tard lors de la première interaction, et l'information doit être accessible (art. 50, par. 1 et 5). En pratique : une mention visible dans la fenêtre de chat, un expéditeur identifiable pour les e-mails générés par IA et un moyen simple de joindre un humain.

### 4. Marquer les contenus générés

Les fournisseurs de systèmes génératifs doivent marquer les sorties dans un format **lisible par machine** comme générées artificiellement (art. 50, par. 2) — par exemple au moyen de métadonnées et de filigranes. Les déployeurs doivent signaler les deepfakes ainsi que les textes générés par IA publiés pour informer le public sur des questions d'intérêt public, sauf si un humain les a relus et en assume la responsabilité éditoriale (art. 50, par. 4). Le [code de bonnes pratiques sur le marquage et l'étiquetage des contenus générés par IA](https://digital-strategy.ec.europa.eu/en/news/commission-publishes-code-practice-marking-and-labelling-ai-generated-content), volontaire et publié le 10 juin 2026, apporte une aide concrète.

### 5. Journalisation et traçabilité

Chaque requête doit pouvoir être suivie de l'entrée jusqu'à son effet. Une entrée de journal peut ressembler à ceci :

```json
{
  "horodatage": "2026-12-13T09:41:07Z",
  "systeme": "assistant-courrier",
  "version": { "app": "1.8.2", "modele": "<version de modèle fixe>", "prompt": "classification-v14" },
  "requete_id": "c1f3…",
  "utilisateur": "pseudonyme:7a92…",
  "sources": ["doc-4711"],
  "sortie_hash": "sha256:…",
  "decision": { "type": "validee", "par": "pseudonyme:51be…", "modifiee": true }
}
```

On peut ainsi prouver quelle version a fait quelle proposition et qui l'a validée. Les journaux contiennent des données personnelles : pseudonymiser, restreindre l'accès et automatiser la suppression à l'échéance.

### 6. Intégrer le contrôle humain

Le contrôle humain est une fonction du logiciel, pas seulement une ligne dans une politique interne :

- **Étapes de validation** avant tout effet vers l'extérieur ou sur des personnes — avec les sources et la justification à côté de la proposition.
- **Faciliter le désaccord :** corriger ou rejeter ne doit pas demander plus de clics que confirmer ; sinon, le biais d'automatisation s'installe.
- **Contrôles par échantillonnage**, y compris sur les cas traités automatiquement.
- **Arrêt** par feature flag ou retour au processus manuel, testé et documenté.

### 7. Évaluation et tests

L'exactitude et la robustesse ne se démontrent que par des tests : un golden set de cas réels, des métriques avec des seuils, la recherche de biais entre groupes de personnes, des tests d'attaque contre l'injection de prompt et une régression à chaque changement de modèle ou de prompt. L'article [Évaluation et tests des LLM](/fr/articles/evaluation-et-tests-des-llm/) détaille la démarche.

### 8. Documentation

Pour les systèmes à haut risque, l'annexe IV exige une documentation technique complète, sous forme simplifiée pour les PME et les petites entreprises à moyenne capitalisation. Pour tous les autres systèmes, une courte fiche descriptive est utile : finalité, limites, flux de données, versions des modèles, résultats des tests, mesures de contrôle. Elle se tient idéalement dans le dépôt de code, mise à jour à chaque version.

### 9. Détecter et signaler les incidents

Les fournisseurs de systèmes à haut risque doivent signaler les incidents graves — au plus tard 15 jours après en avoir pris connaissance, plus rapidement dans les cas les plus graves (art. 73). Les déployeurs informent d'abord le fournisseur. Techniquement, il faut une supervision avec des seuils, un circuit de signalement et un runbook. Pour l'exploitation, voir l'article [Mettre l'IA en production](/fr/articles/mettre-l-ia-en-production-deploiement-exploitation/).

### 10. Développer la maîtrise de l'IA dans les équipes

L'art. 4 exige des mesures adaptées au rôle et au contexte d'utilisation : un gestionnaire n'a pas besoin des mêmes connaissances qu'un développeur ou qu'un manager. Les contenus utiles : limites des modèles de langage, réponses inventées, protection des données, injection de prompt et usage des étapes de validation. L'autorité allemande Bundesnetzagentur recommande, dans ses [indications sur la maîtrise de l'IA](https://www.bundesnetzagentur.de/DE/Fachthemen/Digitales/KI/7_Kompetenz/start.html) (juin 2025, avant la nouvelle rédaction), de documenter les mesures ; ni certificat ni référent IA ne sont exigés.

## Qui contrôle l'application de l'AI Act en Allemagne ?

La [loi allemande sur la surveillance du marché et la promotion de l'innovation en matière d'IA (KI-MIG)](https://www.gesetze-im-internet.de/ki-mig/) du 22 juillet 2026 (BGBl. 2026 I n° 223) est en vigueur depuis le 29 juillet 2026 :

- la **Bundesnetzagentur** (Agence fédérale des réseaux) est l'autorité centrale de surveillance du marché (§ 2, al. 1), le point de contact unique et le guichet des plaintes ; en son sein, une **chambre de surveillance du marché de l'IA** indépendante est compétente pour des domaines à haut risque particulièrement sensibles comme l'application de la loi, la migration et la justice ;
- la **BaFin** pour les systèmes d'IA directement liés aux activités financières réglementées des entreprises qu'elle supervise ;
- les **autorités de surveillance des produits** existantes pour l'IA intégrée aux produits de l'annexe I, les **autorités des Länder** pour les organismes publics des Länder ;
- la Bundesnetzagentur doit mettre en place au moins un **bac à sable réglementaire de l'IA** (§ 13) ; depuis juillet 2025, elle propose aussi un [KI-Service Desk](https://www.bundesnetzagentur.de/SharedDocs/Pressemitteilungen/DE/2025/20250703_KI_ServiceDesk.html) d'information pour les entreprises.

En France et dans les autres États membres, ce sont les autorités désignées par chaque pays qui contrôlent ; les plafonds d'amendes, eux, sont fixés par le règlement (art. 99). Le montant le plus élevé s'applique, le plus faible pour les PME et les petites entreprises à moyenne capitalisation :

| Infraction | Plafond |
|---|---|
| Pratiques interdites (art. 5) | 35 millions d'euros ou 7 % du chiffre d'affaires annuel mondial |
| Obligations des fournisseurs, déployeurs, importateurs, distributeurs ; transparence (art. 50) | 15 millions d'euros ou 3 % |
| Informations inexactes ou incomplètes fournies aux autorités | 7,5 millions d'euros ou 1 % |
| En complément en Allemagne (§ 15 KI-MIG), notamment absence d'analyse d'impact sur les droits fondamentaux ou d'explication selon l'art. 86 | jusqu'à 50 000 euros |

## Quel lien entre l'AI Act et le RGPD ?

Le règlement sur l'IA n'affecte pas le RGPD (art. 2, par. 7). Dès que des données personnelles sont traitées, les deux s'appliquent en parallèle :

- L'analyse d'impact relative à la protection des données (art. 35 RGPD) s'appuie sur les informations du fournisseur (art. 26, par. 9) ; l'analyse d'impact sur les droits fondamentaux peut y renvoyer.
- Les décisions fondées exclusivement sur un traitement automatisé et produisant des effets juridiques ne sont admises que de manière limitée (art. 22 RGPD) — une raison de plus pour de véritables étapes de validation.
- Journaux et données de test sont des données personnelles : minimisation, lieu de stockage et délais de suppression s'appliquent aussi à eux.

Pour concevoir des applications d'IA conformes au RGPD, lisez l'article [RGPD et applications d'IA](/fr/articles/rgpd-applications-ia-protection-des-donnees/) ; un aperçu rapide figure dans la section [Protection des données et AI Act](/fr/articles/mettre-l-ia-en-production-deploiement-exploitation/#protection-des-donnees-et-ai-act) de l'article sur l'IA en production.

## Pourquoi les tests et la vérification humaine sont la meilleure préparation

Une grande partie de l'AI Act relève de la gestion classique de la qualité : prouver qu'un système fait ce qu'il doit faire, connaître ses limites, repérer les erreurs, pouvoir intervenir. C'est précisément ce qu'apportent des tests systématiques et des étapes de validation bien conçues. Plus l'IA s'installe dans les processus, plus la vérification humaine compte — non comme une formalité, mais comme un contrôle délibérément construit, à l'effet mesurable.

Je développe des systèmes distribués depuis 2015, notamment comme ingénieur chez SAP et comme consultant chez Accenture. Ingénieur en automatisation des tests certifié ISTQB et Certified Kubernetes Application Developer (CKAD), je conçois des applications d'IA dans lesquelles jeu de tests, journalisation et contrôle humain font partie de l'architecture dès le départ.

## Questions fréquentes

### Un chatbot sur mon site web est-il à haut risque ?

En règle générale, non. Un chatbot qui répond aux questions des clients relève de l'obligation de transparence de l'art. 50, par. 1 : les utilisateurs doivent savoir qu'ils échangent avec une IA. Il ne devient à haut risque que s'il est utilisé à une fin de l'annexe III, par exemple pour décider de candidatures ou de crédits.

### Devenons-nous fournisseur si nous utilisons un modèle de langage via API ?

Si vous en faites votre propre application et l'utilisez sous votre nom : oui, fournisseur de ce système d'IA — pas du modèle. Pour les applications à risque minimal ou soumises à transparence, les obligations du fournisseur restent limitées ; elles deviennent étendues pour les systèmes à haut risque.

### L'AI Act s'applique-t-il aussi aux petites entreprises ?

Oui, il n'existe pas de seuil de taille. Les PME et les petites entreprises à moyenne capitalisation bénéficient d'allègements, comme une documentation technique simplifiée et des plafonds d'amende plus bas. La maîtrise de l'IA et les obligations de transparence s'appliquent à tous.

### À partir de quand s'appliquent les obligations haut risque ?

Après l'omnibus numérique sur l'IA : à partir du 2 décembre 2027 pour les systèmes de l'annexe III et du 2 août 2028 pour l'IA intégrée aux produits de l'annexe I. La préparation — inventaire, classement, journaux, tests — prend en pratique plus de temps que prévu.

### Une charte d'utilisation de l'IA suffit-elle ?

Comme point de départ, oui ; comme mise en œuvre, non. Mentions de transparence, marquage, journalisation et étapes de validation doivent exister dans le logiciel et être testés. Une charte décrit ce qui doit s'appliquer — la technique garantit que cela s'applique.

---

**Vous voulez classer vos applications d'IA selon l'AI Act et mettre en œuvre les obligations techniquement ?** Je m'en charge en freelance : inventaire de l'IA, classement par niveau de risque, mentions de transparence, journalisation, contrôle humain et tests — en complément de votre conseil juridique. Pour en savoir plus : [mettre en œuvre l'AI Act](/fr/forward-deployed-engineer/#ai-act), ou décrivez directement votre projet dans le [formulaire de projet](/fr/forward-deployed-engineer/#projekt).
