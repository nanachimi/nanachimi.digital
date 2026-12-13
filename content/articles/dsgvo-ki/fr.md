---
title: "RGPD et applications d'IA : mettre en œuvre la protection des données dès la conception des systèmes LLM"
description: "RGPD et IA en pratique : flux de données, sous-traitance, hébergement dans l'UE, pseudonymisation et suppression des données pour LLM, RAG et journaux."
slug: rgpd-applications-ia-protection-des-donnees
date: 2026-12-13
category: technologie
tags: [RGPD, protection des données, IA, LLM, Privacy by Design, sous-traitance, pseudonymisation, RAG, suppression des données, Forward Deployed Engineer]
---

**Le RGPD s'applique à une application d'IA dès que des données personnelles apparaissent dans les prompts, les documents, les index de recherche, les réponses ou les journaux — c'est-à-dire presque toujours.** Ce n'est pas une clause contractuelle qui rend une application d'IA conforme, mais son architecture : des flux de données connus, un contrat de sous-traitance avec chaque prestataire, une localisation des données maîtrisée, une pseudonymisation avant le modèle et un concept de suppression qui couvre aussi la base vectorielle, les caches et les journaux.

L'article [Intégrer l'IA aux systèmes existants](/fr/articles/integrer-l-ia-aux-systemes-existants/) en donne un bref aperçu dans sa partie sur la protection des données. Ici, nous allons plus loin : quels articles du RGPD appellent quelles mesures techniques, comment supprimer réellement des données d'un index RAG et comment tester que les protections fonctionnent. Cet article décrit la mise en œuvre technique. Il ne remplace ni un conseil juridique ni votre délégué à la protection des données (DPO) : l'analyse juridique lui revient, la mise en œuvre se fait en accord avec lui.

## Quand le RGPD s'applique-t-il à une application d'IA ?

Une donnée personnelle est toute information se rapportant à une personne identifiée ou identifiable (art. 4, point 1, du [RGPD](https://eur-lex.europa.eu/eli/reg/2016/679/oj)). Dans une application LLM typique, on en trouve à plus d'endroits qu'on ne le pense lors de la conception :

- **Entrées :** prompts, documents téléversés, e-mails et pièces jointes.
- **Base de connaissances :** documents de référence, extraits découpés (chunks), leurs embeddings et métadonnées dans la base vectorielle.
- **Sorties :** résumés, projets de réponse, classifications — y compris des affirmations erronées sur des personnes.
- **Données d'exploitation :** journaux, traces, caches, historiques de conversation, jeux d'évaluation, sauvegardes.
- **Entraînement et fine-tuning :** données servant à adapter un modèle.
- **Le modèle lui-même :** selon l'[avis 28/2024 du Comité européen de la protection des données (CEPD)](https://www.edpb.europa.eu/our-work-tools/our-documents/opinion-board-art-64/opinion-282024-certain-data-protection-aspects_en) du 18 décembre 2024, un modèle entraîné sur des données personnelles n'est pas automatiquement anonyme ; cela s'apprécie au cas par cas.

La distinction entre **pseudonymisation** et **anonymisation** est essentielle. Des données pseudonymisées — noms remplacés par des identifiants, table de correspondance conservée séparément (art. 4, point 5) — restent pour vous des données personnelles. Seules les données anonymes échappent au RGPD (considérant 26). Le 4 septembre 2025, la CJUE a jugé (C-413/23 P, Contrôleur européen de la protection des données/CRU) que des données pseudonymisées peuvent, dans certains cas, ne pas être personnelles pour un destinataire qui ne peut pas réidentifier les personnes par des moyens raisonnablement susceptibles d'être utilisés — elles le restent pour le responsable du traitement qui détient la clé. Pour l'architecture, cela signifie : la pseudonymisation réduit nettement le risque, mais ne dispense d'aucune autre obligation. L'article [Prototype IA avec des données réelles](/fr/articles/prototype-ia-avec-des-donnees-reelles/) explique comment protéger des données réelles dès le prototype.

## Quelles obligations du RGPD concernent les systèmes d'IA — et comment les mettre en œuvre ?

| Article | Exigence | Mise en œuvre technique dans l'application d'IA |
|---|---|---|
| **Art. 5, par. 1, b)** | Limitation des finalités | finalité définie par cas d'usage ; un index par finalité plutôt qu'un index pour tout |
| **Art. 5, par. 1, c)** | Minimisation | seuls les champs nécessaires dans le prompt ; pseudonymisation avant l'appel au modèle |
| **Art. 5, par. 1, d)** | Exactitude | réponses avec sources ; contrôle humain ; correction dans la base de connaissances plutôt que dans le modèle |
| **Art. 5, par. 1, e)** | Limitation de la conservation | durées de conservation pour index, historiques, caches et journaux ; suppression automatique |
| **Art. 6** | Base légale | appréciée par le DPO ; techniquement : traitement délimitable et désactivable par finalité |
| **Art. 9** | Catégories particulières (p. ex. santé) | détecter et filtrer ou protéger à part ; validation spécifique |
| **Art. 13, 14** | Transparence | la politique de confidentialité mentionne le traitement par IA et les destinataires ; mention dans l'interface |
| **Art. 15 à 17** | Accès, rectification, effacement | tous les lieux de stockage retrouvables par personne ; effacement à toutes les étapes |
| **Art. 22** | Pas de décision exclusivement automatisée produisant des effets juridiques | l'IA propose, un humain décide avec une réelle marge d'appréciation |
| **Art. 25** | Protection des données dès la conception et par défaut | entraînement par le fournisseur désactivé, historique désactivé, durées courtes — par défaut |
| **Art. 28** | Sous-traitance | contrat avec le fournisseur du modèle, l'hébergeur, le service de base vectorielle ; vérifier les sous-traitants ultérieurs |
| **Art. 30** | Registre des activités de traitement | à dériver de la cartographie des flux |
| **Art. 32** | Sécurité du traitement | chiffrement, droits d'accès, pseudonymisation, tests réguliers des mesures |
| **Art. 35** | Analyse d'impact (AIPD) | analyse préalable ; cartographie des flux et résultats de tests comme base |
| **Art. 44 et suiv.** | Transferts hors UE | connaître le lieu de stockage et de traitement de chaque service ; documenter l'outil de transfert |

## D'abord les flux : à quoi ressemble une cartographie des données pour l'IA ?

Registre, contrat de sous-traitance, AIPD et concept de suppression reposent sur une seule question : quelles données vont où ? Une cartographie suit le chemin d'une requête :

1. **Source :** boîte de réception, GED, ERP, formulaire.
2. **Prétraitement :** extraction de texte, OCR, découpage en chunks.
3. **Couche de protection :** détection et remplacement des données personnelles.
4. **Retrieval :** recherche dans la base vectorielle, filtrée selon les droits.
5. **Construction du prompt et appel au modèle :** quel modèle, chez quel fournisseur, dans quelle région ?
6. **Sortie et validation :** qui voit le résultat, qui le valide ?
7. **Système cible :** où le résultat est-il écrit ?
8. **Chemins annexes :** journaux, traces, caches, supervision, évaluation, sauvegardes — et la conservation chez le fournisseur.

Pour chaque étape, notez les catégories de données, le lieu de stockage, la durée, les accès, le prestataire et le pays. Les chemins annexes sont la lacune la plus fréquente : le prompt est pseudonymisé, mais arrive en clair dans l'outil de traçage.

## Sous-traitance : que doit contenir le contrat avec le fournisseur du modèle ?

Lorsqu'une organisation utilise pour ses propres finalités l'application d'IA d'un fournisseur externe, il s'agit souvent, selon l'[orientation « Künstliche Intelligenz und Datenschutz »](https://www.datenschutzkonferenz-online.de/media/oh/20240506_DSK_Orientierungshilfe_KI_und_Datenschutz.pdf) de la DSK (conférence des autorités allemandes de protection des données), d'une sous-traitance au sens de l'art. 28 du RGPD. Le contrat doit couvrir les points de l'art. 28, par. 3 : instructions documentées, confidentialité, mesures de sécurité, aide à l'exercice des droits, suppression ou restitution en fin de contrat, audits. Un sous-traitant ultérieur ne peut être engagé qu'avec une autorisation (art. 28, par. 2).

Pour l'IA s'ajoutent des points à vérifier dans le contrat **et** dans la configuration :

- **Pas d'entraînement sur vos données :** un fournisseur qui utilise les entrées pour ses propres finalités en détermine lui-même les finalités et les moyens — il n'est alors plus, pour cela, un simple sous-traitant (art. 28, par. 10).
- **Conservation chez le fournisseur :** beaucoup de fournisseurs conservent entrées et sorties pendant un certain temps, par exemple pour détecter les abus. La durée, et la possibilité de la désactiver, figurent dans les conditions contractuelles.
- **Région et sous-traitants ultérieurs :** où se fait le calcul, où le stockage, qui a un accès support ?
- **Tous les services, pas seulement le modèle :** base vectorielle, hébergement, service d'OCR et supervision sont souvent eux aussi des sous-traitants.

Ce que dit le contrat doit se retrouver dans la configuration : région et options de conservation sont versionnées dans la configuration d'infrastructure, pas laissées à un clic oublié dans un portail web.

## Transferts hors UE : que retenir pour les fournisseurs américains et l'hébergement dans l'UE ?

Un transfert vers un pays hors de l'EEE exige une base au titre du chapitre V du RGPD (art. 44 et suiv.) :

- **Décision d'adéquation (art. 45) :** pour les États-Unis, la [décision d'exécution (UE) 2023/1795](https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj) du 10 juillet 2023 relative au EU-US Data Privacy Framework (DPF) — mais uniquement pour les entreprises américaines certifiées au titre du DPF. Le Tribunal de l'UE a rejeté le recours contre cette décision le 3 septembre 2025 (T-553/23, Latombe/Commission). Le requérant a formé un [pourvoi devant la Cour de justice](https://eur-lex.europa.eu/eli/C/2025/6610/oj) le 31 octobre 2025 (C-703/25 P) ; en décembre 2026, l'affaire est pendante.
- **Clauses contractuelles types (art. 46) :** celles de la [décision d'exécution (UE) 2021/914](https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj), complétées par une évaluation du droit du pays de destination.

Techniquement, trois voies limitent le risque :

| Option | Lien avec un pays tiers | Points d'attention |
|---|---|---|
| **API de modèle avec résidence des données dans l'UE** | réduit, mais pas nul | souvent limitée à certains endpoints et types de clients ; vérifier accès support, sous-traitants et siège du fournisseur |
| **Modèle via la région UE d'une plateforme cloud** | dépend du contrat de la plateforme | fixer la région dans la configuration ; intégrer le siège du fournisseur à l'analyse (p. ex. CLOUD Act américain) |
| **Modèle ouvert exploité par vos soins** (centre de données dans l'UE ou serveurs propres) | aucun transfert vers un fournisseur de modèle | exploitation, mises à jour, capacité GPU et sécurité sont à votre charge |

Un principe d'architecture aide quelle que soit l'issue de l'affaire Latombe : encapsuler l'appel au modèle derrière votre propre interface. Changer de fournisseur ou de région devient alors une modification de configuration accompagnée d'un test de non-régression — pas un chantier.

## Pseudonymisation et caviardage : que voit réellement le modèle ?

La minimisation la plus efficace consiste à ne pas mettre la donnée dans le prompt : un classificateur de courrier entrant a rarement besoin du numéro de compte. Vient ensuite la pseudonymisation, que l'art. 32, par. 1, a) du RGPD cite expressément comme mesure de protection :

1. **Détecter :** motifs fixes (e-mail, téléphone, IBAN) par des règles ; noms, lieux et organisations par reconnaissance d'entités nommées.
2. **Remplacer :** par des marqueurs stables comme `[PERSONNE_1]`, pour que le modèle comprenne encore les relations.
3. **Séparer la correspondance :** la table marqueur → texte en clair reste dans votre système, chiffrée, liée au dossier et supprimée avec lui.
4. **Restituer :** après la réponse, les marqueurs sont remplacés pour l'utilisateur autorisé.

```python
import re

MOTIFS = {
    "EMAIL": re.compile(r"[\w.+-]+@[\w-]+(?:\.[\w-]+)+"),
    "IBAN": re.compile(r"\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){3,7}(?: ?[A-Z0-9]{1,3})?\b"),
}

def pseudonymiser(texte: str) -> tuple[str, dict[str, str]]:
    correspondance: dict[str, str] = {}
    for type_, motif in MOTIFS.items():
        for i, trouve in enumerate(dict.fromkeys(motif.findall(texte)), start=1):
            marqueur = f"[{type_}_{i}]"
            correspondance[marqueur] = trouve
            texte = texte.replace(trouve, marqueur)
    # Noms, adresses, lieux : ajouter une reconnaissance d'entités nommées
    return texte, correspondance
```

Il faut en connaître les limites : le texte libre contient des indices indirects (« la seule sage-femme de Kehl »), l'OCR déforme les motifs, pièces jointes et tableaux passent entre les mailles. La pseudonymisation est donc une couche de protection, pas un blanc-seing. Le CEPD a publié des [lignes directrices 01/2025 sur la pseudonymisation](https://www.edpb.europa.eu/our-work-tools/documents/public-consultations/2025/guidelines-012025-pseudonymisation_en) (16 janvier 2025, version soumise à consultation publique).

## Suppression : comment effacer des données d'un index vectoriel, des caches et des journaux ?

C'est là que le RAG se distingue nettement de l'entraînement. Dans son [orientation sur les systèmes d'IA générative utilisant la méthode RAG](https://www.datenschutz-berlin.de/fileadmin/user_upload/pdf/publikationen/DSK/orientierungshilfen/2025-DSK-OH_RAG.pdf) (version 1.0, octobre 2025), la DSK constate que les entrées de la base vectorielle et les documents de référence sont directement adressables, donc supprimables de façon ciblée, et que les mécanismes classiques de suppression à l'échéance des durées de conservation s'appliquent. Les difficultés de suppression dans le modèle de langage lui-même demeurent. Et selon la DSK, un filtre qui bloque des sorties indésirables ne constitue pas un effacement au sens de l'art. 17.

D'où trois règles de conception :

1. **Les connaissances personnelles vont dans la base de connaissances, pas dans le modèle.** Un fine-tuning sur des données clients uniquement si c'est vraiment nécessaire — une fois entraîné, c'est presque impossible à retirer.
2. **Chaque chunk porte son origine.** Des métadonnées comme l'identifiant de source, le client, la finalité et la date de suppression rendent possibles l'effacement et le droit d'accès. Les embeddings sont calculés à partir du texte : traitez-les comme le texte lui-même.
3. **La suppression suit la source.** Quand un document est supprimé dans le système source ou que sa durée expire, un événement déclenche la suppression dans tous les stockages dérivés.

| Lieu de stockage | Suppression type |
|---|---|
| Documents de référence, chunks, embeddings | suppression par identifiant de source, déclenchée par le système source ou l'échéance |
| Cache sémantique, cache de réponses | durée de vie courte (TTL) ; invalidation à la suppression de la source |
| Historiques de conversation | durée par finalité ; les utilisateurs peuvent effacer leurs propres historiques |
| Journaux et traces | autant que possible sans texte en clair ; durées courtes pour tout contenu |
| Jeux d'évaluation | pseudonymisés ou synthétiques ; origine documentée |
| Sauvegardes | rotation à durée fixe ; documenter quand les données effacées y disparaissent aussi |
| Conservation chez le fournisseur | réglée par contrat et par configuration (voir sous-traitance) |

## Droits d'accès, chiffrement et journalisation sans texte en clair

Un modèle de langage ne peut pas lui-même contrôler quel utilisateur a le droit de voir quelle information — la DSK le souligne aussi dans son orientation sur le RAG. Les concepts de droits et de rôles s'appliquent donc dans la base vectorielle et aux documents de référence : les droits sont repris du système source et filtrés à chaque recherche. L'article [Intégrer l'IA aux systèmes existants](/fr/articles/integrer-l-ia-aux-systemes-existants/) montre à quoi cela ressemble dans l'intégration.

S'ajoutent les fondamentaux de l'art. 32 : chiffrement en transit et au repos, secrets dans un coffre dédié, cloisonnement des clients. Pour la journalisation, identifiant de requête, version du modèle, durée, nombre de tokens et identifiants de source suffisent le plus souvent. Si vous avez besoin des prompts complets pour le débogage, stockez-les pseudonymisés, avec une durée courte et un accès restreint. Et comme un e-mail ou un document peut contenir des instructions cachées (prompt injection), l'IA ne doit disposer d'aucun outil lui permettant d'envoyer des données vers une destination quelconque. Une violation de données doit en principe être notifiée à l'autorité de contrôle dans les 72 heures (art. 33) — sans bons journaux, c'est difficilement tenable.

## Décisions automatisées : où un humain doit-il décider ?

Selon l'art. 22 du RGPD, une décision produisant des effets juridiques ou affectant de manière significative une personne ne peut en principe pas être fondée exclusivement sur un traitement automatisé. La DSK insiste : la personne qui décide doit disposer d'une réelle marge d'appréciation ; une participation purement formelle ne suffit pas, et la pression du temps ne doit pas conduire à reprendre les résultats de l'IA sans contrôle. Dans l'arrêt SCHUFA du 7 décembre 2023 (C-634/21), la CJUE a jugé qu'une valeur calculée automatiquement peut déjà constituer une telle décision lorsqu'elle joue un rôle déterminant.

Concrètement : l'interface affiche les sources, l'humain peut s'écarter de la proposition sans détour, et chaque décision est journalisée avec son auteur. Si personne ne s'écarte jamais de la proposition, c'est plutôt un signal d'alerte qu'un succès.

## Que disent les autorités et le législateur ?

- **DSK, [« Künstliche Intelligenz und Datenschutz »](https://www.datenschutzkonferenz-online.de/media/oh/20240506_DSK_Orientierungshilfe_KI_und_Datenschutz.pdf)** (6 mai 2024, version 1.0) : check-list pour les responsables qui utilisent des applications LLM — de la finalité et de la base légale à l'entraînement et à l'historique (désactivés par défaut), jusqu'aux comptes professionnels et à l'AIPD.
- **DSK, [orientation sur les mesures techniques et organisationnelles recommandées pour le développement et l'exploitation de systèmes d'IA](https://datenschutzkonferenz-online.de/media/oh/DSK-OH_KI-Systeme.pdf)** (juin 2025) : pour les fabricants et développeurs, structurée selon les phases conception, développement, mise en service et exploitation.
- **DSK, orientation sur les systèmes RAG** (octobre 2025) : voir la partie sur la suppression.
- **CNIL, [recommandations sur le développement des systèmes d'IA](https://www.cnil.fr/fr/ia-finalisation-recommandations-developpement-des-systemes-ia)** : finalisées le 22 juillet 2025, avec une fiche de synthèse et une liste de vérification « Développement des systèmes d'IA : que faut-il vérifier ? ».
- **CEPD, avis 28/2024** (18 décembre 2024) : l'anonymat d'un modèle s'apprécie au cas par cas ; l'intérêt légitime comme base légale suppose un test en trois étapes (intérêt, nécessité, mise en balance) ; si un modèle a été développé avec des données traitées illicitement, la licéité de son déploiement peut en être affectée, sauf si le modèle a été anonymisé.
- **Digital Omnibus :** le 19 novembre 2025, la Commission européenne a proposé de modifier le RGPD, notamment la définition des données personnelles et le traitement à des fins d'IA. Le CEPD et le Contrôleur européen de la protection des données ont rendu en février 2026 un [avis conjoint](https://www.edpb.europa.eu/news/news/2026/digital-omnibus-edpb-and-edps-support-simplification-and-competitiveness-while_en) déconseillant de modifier cette définition. Le Conseil a arrêté sa position de négociation en octobre 2026 ; celle du Parlement européen n'était pas encore adoptée au moment de la rédaction. La proposition n'est pas du droit applicable — planifiez avec le RGPD tel qu'il s'applique aujourd'hui.
- **AI Act :** le [règlement (UE) 2024/1689 sur l'IA](https://eur-lex.europa.eu/eli/reg/2024/1689/oj) n'affecte pas le RGPD (art. 2, par. 7). Les deux s'appliquent en parallèle ; documentation, journalisation et contrôle humain peuvent être construits ensemble. Voir l'article [Mettre en œuvre l'AI Act](/fr/articles/ai-act-mettre-en-oeuvre-reglement-ia/).

## Check-list pour l'échange avec votre DPO

Venez au premier rendez-vous avec des documents vérifiables :

1. **Finalité et cas d'usage** en deux phrases, avec ce que l'IA ne fait pas.
2. **Catégories de données**, y compris explicitement les catégories particulières de l'art. 9 et les données des salariés.
3. **Cartographie des flux** avec toutes les étapes et les chemins annexes.
4. **Rôles :** responsable du traitement, sous-traitant, sous-traitants ultérieurs — avec la liste des services.
5. **Lien avec un pays tiers** pour chaque service et outil de transfert prévu.
6. **Paramètres du fournisseur :** entraînement, durée de conservation, région — preuve tirée de la configuration à l'appui.
7. **Analyse préalable pour l'AIPD**, confrontée aux listes des traitements pour lesquels les autorités l'exigent.
8. **Mesures techniques et organisationnelles** (art. 32), dont pseudonymisation et droits d'accès.
9. **Concept de suppression** avec une durée pour chaque lieu de stockage.
10. **Procédure pour les droits des personnes :** comment l'accès et l'effacement sont-ils assurés dans tous les stockages ?
11. **Textes d'information** pour la politique de confidentialité et l'interface ; **décision humaine** là où l'art. 22 peut être concerné.
12. **Représentants du personnel** associés lorsque l'application concerne des salariés — c'est aussi la recommandation de la DSK.

## Tester : comment vérifier que la protection des données fonctionne vraiment ?

L'art. 32, par. 1, d) du RGPD exige une procédure visant à tester, analyser et évaluer régulièrement l'efficacité des mesures. Pour une application d'IA, cela signifie : la protection des données se teste comme toute autre exigence — automatiquement et dans la pipeline, pas une seule fois avant la mise en production.

- **Données de test :** données synthétiques pour le développement et la CI ; échantillons réels pseudonymisés uniquement en accord avec le DPO et avec une suppression documentée.
- **Mesurer le caviardage :** un jeu de test annoté contenant des données personnelles connues. Le critère décisif est le rappel (recall) : chaque nom manqué est une fuite, un marqueur de trop n'est qu'un défaut esthétique.
- **Cas limites :** noms qui sont aussi des mots (« M. Boulanger », « Mme Petit »), IBAN avec espaces, erreurs d'OCR, données dans des tableaux, signatures et pièces jointes, textes multilingues.
- **Prouver la suppression :** créer un document, l'indexer, le supprimer dans le système source — puis vérifier qu'il a disparu de l'index, du cache, des résultats de recherche et des journaux.
- **Vérifier les droits :** l'utilisateur A ne doit pas trouver par la recherche les documents de l'utilisateur B, même avec des questions habilement formulées.
- **Prompt injection :** des cas de test où un document demande à l'IA de divulguer ou de transférer des données.

Certifié ISTQB en automatisation des tests et travaillant sur des systèmes distribués depuis 2015, je vois ici le levier le plus important : une mesure de protection des données qui n'est pas testée reste une hypothèse. L'article [Évaluation et tests des LLM](/fr/articles/evaluation-et-tests-des-llm/) explique comment ces tests s'intègrent dans l'évaluation d'une application LLM.

## Questions fréquentes

### Puis-je envoyer des données clients à un modèle comme ChatGPT ?

Cela dépend du contrat, de la configuration et de la base légale, pas du modèle : au minimum un contrat de sous-traitance, pas d'entraînement sur vos données, une durée de conservation clarifiée et un transfert hors UE encadré. Les comptes personnels des salariés ne conviennent pas ; la DSK recommande des comptes professionnels.

### L'hébergement dans l'UE suffit-il pour être conforme au RGPD ?

Non. L'hébergement dans l'UE règle tout ou partie de la question des transferts. Limitation des finalités, base légale, suppression, droits des personnes et sécurité restent des obligations distinctes.

### Faut-il une analyse d'impact (AIPD) ?

Souvent, oui. Selon l'art. 35, elle est requise lorsqu'un traitement est susceptible d'engendrer un risque élevé pour les personnes ; la DSK estime que ce sera fréquemment le cas avec des applications d'IA. L'analyse préalable menée avec votre DPO dira si c'est votre cas.

### Faut-il attendre le Digital Omnibus ?

Non. La proposition est en cours de procédure législative et n'est pas en vigueur. Une architecture avec des flux connus, de la pseudonymisation et un concept de suppression reste pertinente quelle que soit la version finalement adoptée.

---

**Vous souhaitez construire une application d'IA conforme au RGPD ou mettre à niveau une application existante ?** En freelance, je mets en œuvre techniquement flux de données, sous-traitance, hébergement dans l'UE, pseudonymisation et concepts de suppression — avec des tests qui montrent que les mesures fonctionnent, et en accord avec votre DPO. Pour en savoir plus : [protection des données (RGPD)](/fr/forward-deployed-engineer/#dsgvo), ou décrivez directement votre projet dans le [formulaire de projet](/fr/forward-deployed-engineer/#projekt). L'article [Boîte aux lettres numérique](/fr/articles/boite-aux-lettres-numerique-courrier-entrant-ia/) montre comment traiter le courrier entrant avec l'IA dans le respect de la protection des données.
