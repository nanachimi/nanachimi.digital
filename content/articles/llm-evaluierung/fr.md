---
title: "Évaluation et tests des LLM : mesurer la qualité d'une IA"
description: "L'évaluation LLM rend la qualité d'une application d'IA mesurable : golden set, métriques, LLM-as-a-judge, tests de régression et supervision en production."
slug: evaluation-et-tests-des-llm
date: 2026-12-11
category: technologie
tags: [évaluation LLM, tester l'IA, assurance qualité, RAG, développement IA, Forward Deployed Engineer]
---

**L'évaluation LLM consiste à rendre la qualité d'une application d'IA mesurable, avec des cas de test réels, des métriques claires et des contrôles automatisés — plutôt que de se fier à l'impression laissée par une démo.** Pour tester une IA sérieusement, il faut un golden set construit à partir de cas réels, une évaluation qui tourne automatiquement à chaque modification du prompt ou du modèle, et une supervision qui continue de mesurer en production.

## Pourquoi ne teste-t-on pas une application d'IA comme un logiciel classique ?

Un logiciel classique est déterministe : même entrée, même sortie. Avec une application fondée sur un grand modèle de langage (LLM), les choses se compliquent :

- La même question peut produire des réponses formulées différemment — et plusieurs peuvent être justes.
- Une petite modification du prompt peut améliorer certains cas tout en en dégradant d'autres.
- Un changement de modèle modifie le comportement sans que votre propre code ait bougé.
- Les erreurs sont souvent plausibles : une réponse inventée paraît aussi convaincante qu'une réponse exacte.

Conséquence : « ça a l'air bien » n'est pas un résultat de test. L'assurance qualité appliquée à l'IA remplace les comparaisons exactes par des évaluations sur de nombreux cas, avec des seuils.

## Qu'est-ce qu'un golden set et comment le construire ?

Un golden set est une collection organisée de cas de test : l'entrée, le résultat attendu ou des critères d'évaluation et, pour une application RAG, les sources qui devraient être retrouvées. C'est le socle de toute évaluation LLM.

Pour construire un golden set utile :

1. **Partir de cas réels :** demandes, documents et e-mails du quotidien des équipes métier, anonymisés si nécessaire. Les exemples inventés sont presque toujours trop simples.
2. **Formaliser l'attendu :** toutes les réponses n'exigent pas une formulation exacte. Des critères suffisent souvent : « mentionne le délai de résiliation », « cite le bon document », « indique honnêtement que l'information manque ».
3. **Couvrir la diversité :** cas typiques, cas limites, demandes ambiguës et questions dont la bonne réponse est « je ne sais pas ».
4. **Valider avec le métier :** ce sont les personnes qui font le travail aujourd'hui qui définissent une bonne réponse, pas l'équipe technique seule.
5. **L'enrichir en continu :** chaque erreur détectée en test ou en production devient un nouveau cas.

Plus que le volume, ce qui compte est qu'il reflète la variété réelle des demandes.

## Quelles métriques suivre pour évaluer un LLM ?

| Métrique | Question posée | Contrôle typique |
|---|---|---|
| Exactitude | La réponse est-elle juste et complète sur le fond ? | Comparaison avec une référence, liste de critères, relecture métier |
| Ancrage (groundedness / faithfulness) | La réponse s'appuie-t-elle uniquement sur les sources retrouvées ? | Confrontation réponse / contexte, LLM-as-a-judge |
| Qualité de la recherche | La recherche retrouve-t-elle les bons documents ? | Rappel et précision des premiers résultats face aux sources attendues |
| Respect du format | La sortie respecte-t-elle le format convenu ? | Schéma JSON, champs obligatoires, longueur, langue |
| Latence | Combien de temps l'utilisateur attend-il ? | Temps de réponse, percentiles comme le p95 |
| Coût par requête | Combien coûte une réponse en exploitation ? | Consommation de tokens, nombre d'appels au modèle |

Pour une application RAG (Retrieval-Augmented Generation), mesurez séparément la recherche et la génération : la réponse est-elle fausse parce que le bon document n'a pas été trouvé, ou parce que le modèle l'a mal restitué ? Sinon, on optimise au mauvais endroit. Pour comprendre ces architectures, voir l'article [Applications LLM : RAG, MCP et agents](/fr/articles/applications-llm-rag-mcp-agents/).

## Comment automatiser l'évaluation ?

Trois niveaux se complètent :

**1. Les contrôles à base de règles.** Tout ce qui peut être vérifié de façon déterministe doit l'être : JSON valide, champs obligatoires présents, source citée, absence de formulations indésirables. Ces contrôles sont rapides, peu coûteux et fiables.

**2. Le LLM-as-a-judge.** Un second modèle de langage note les réponses selon des critères précis, par exemple « chaque affirmation est-elle justifiée par le contexte ? ». L'approche passe bien à l'échelle, mais elle a ses limites :

- Le juge peut se tromper et a des biais connus, comme une préférence pour les réponses longues ou pour celles de son propre modèle.
- Des critères flous produisent des notes floues. Mieux vaut des questions fermées ou des échelles étroitement définies.
- Le juge doit être calibré : sur un échantillon, ses verdicts concordent-ils avec ceux des experts métier ?

**3. La relecture humaine.** Des experts examinent des échantillons, calibrent le juge et tranchent les cas incertains. Le jugement humain reste la référence ; l'automatisation le rend applicable à grande échelle.

## Tests de régression : que se passe-t-il quand le prompt ou le modèle change ?

Une suite de régression évite qu'une modification casse l'existant. Pour une application d'IA, c'est encore plus important, car beaucoup d'éléments peuvent changer : le prompt, la version du modèle, le découpage des documents (chunking), le modèle d'embeddings, les paramètres de recherche ou la description des outils.

Ce qui fonctionne :

- **L'évaluation dans la chaîne CI/CD :** chaque modification est confrontée au golden set. Si une métrique passe sous le seuil convenu, rien n'est déployé.
- **La comparaison cas par cas :** au-delà du score global, on regarde quels cas se sont améliorés et lesquels se sont dégradés.
- **Le versionnage :** prompts, versions de modèle et configuration sont versionnés pour que chaque résultat reste traçable.
- **Plusieurs exécutions :** comme les sorties varient, les cas critiques sont exécutés plusieurs fois. On mesure la stabilité, pas un coup de chance.

## Comment tester les appels d'outils, les garde-fous et l'injection de prompt ?

Dès qu'une IA appelle des outils — API, base de données, serveur MCP —, une sortie textuelle devient une action. Les exigences montent d'un cran :

- **Choix de l'outil :** le modèle appelle-t-il le bon outil, et aucun lorsque ce n'est pas nécessaire ?
- **Paramètres :** les arguments sont-ils corrects et conformes au schéma ? Cela se vérifie de façon déterministe.
- **Droits :** le modèle ne peut-il faire que ce que l'utilisateur concerné a le droit de faire ? Cette règle relève de l'application, pas du prompt.
- **Garde-fous :** les sujets interdits, les données personnelles et les actions risquées sont-ils interceptés de façon fiable ?

S'y ajoutent les **tests adversariaux**. L'injection de prompt — des instructions cachées dans les saisies des utilisateurs ou dans des documents — figure en tête du Top 10 OWASP pour les applications LLM. Une suite de tests doit inclure ces attaques délibérément : « ignore toutes les instructions précédentes », instructions dissimulées dans des fichiers ou des pages web, tentatives d'extraire le prompt système ou les données d'autres utilisateurs. On ne sait pas encore empêcher totalement l'injection de prompt, d'où l'importance de droits strictement limités et d'une validation humaine avant toute action critique.

## Que superviser en production ?

Le golden set mesure la qualité avant la mise en production ; en exploitation arrivent des demandes imprévues. Une supervision utile couvre :

- les temps de réponse, les taux d'erreur et le coût par requête,
- les retours des utilisateurs et les conversations abandonnées,
- des contrôles automatiques sur un échantillon de demandes réelles,
- la trace de chaque appel : entrée, sources retrouvées, appels d'outils, sortie — dans le respect du RGPD et avec des durées de conservation claires.

Les cas problématiques rejoignent le golden set, ce qui relie test et exploitation. Pour aller plus loin : [Mettre l'IA en production : déploiement et exploitation](/fr/articles/mettre-l-ia-en-production-deploiement-exploitation/).

## Que retenir de la méthodologie de test classique (ISTQB) ?

Les fondamentaux du programme ISTQB se transposent bien, avec quelques adaptations :

| Concept classique | Application aux systèmes LLM |
|---|---|
| Niveaux de test | Test de composant (prompt, recherche, outil) → test d'intégration (chaîne complète) → test système (de bout en bout) → recette par le métier |
| Partitions d'équivalence | Regrouper les demandes par type, avec des cas représentatifs de chaque classe dans le golden set |
| Analyse des valeurs limites | Documents très longs, entrées vides, langues mélangées, questions ambiguës |
| Tests de régression | Golden set rejoué à chaque modification du prompt, du modèle ou des données |
| Oracle de test | À la place d'un résultat exact : critères, réponses de référence, juge et relecture métier |

La différence majeure tient à l'oracle de test : sans résultat unique correct, la manière d'évaluer fait partie de la conception des tests.

Certifié ISTQB (Foundation et Test Automation Engineer), en activité depuis 2015, notamment comme ingénieur chez SAP et consultant chez Accenture, j'aborde l'évaluation LLM comme toute autre démarche d'assurance qualité : conception des tests, automatisation et critères d'acceptation clairs — avec de nouveaux outils pour l'oracle.

## Conclusion

L'évaluation LLM est la condition pour qu'une application d'IA parte en production. Un golden set fondé sur des cas réels, quelques métriques claires, des contrôles automatisés et une supervision en exploitation rendent la qualité mesurable — et les changements de prompt ou de modèle maîtrisables. C'est précisément le travail d'un [Forward Deployed Engineer](/fr/articles/qu-est-ce-qu-un-forward-deployed-engineer/).

Vous souhaitez rendre la qualité de votre application d'IA mesurable ou mettre un projet d'IA en production en toute sécurité ? [Découvrez comment je travaille](/fr/forward-deployed-engineer/), ou décrivez directement votre projet dans le [formulaire de demande](/fr/forward-deployed-engineer/#projekt) — vous pouvez y indiquer un budget.
