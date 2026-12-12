# Articles

Chaque article est un dossier `content/articles/<identifiant>/` avec un fichier
Markdown par langue : `de.md`, `fr.md`, `en.md`. Les versions d'un même dossier
sont reliées entre elles (balises hreflang, sélecteur de langue). Une langue
peut manquer : l'article n'est alors publié que dans les autres.

| Langue | Liste des articles | Adresse d'un article |
|---|---|---|
| Allemand | `/de/artikel/` | `/de/artikel/<slug>/` |
| Français | `/fr/articles/` | `/fr/articles/<slug>/` |
| Anglais | `/en/articles/` | `/en/articles/<slug>/` |

## Publier un article

1. Copier `_modele/de.md` dans un nouveau dossier (les dossiers qui commencent
   par `_` ne sont jamais publiés).
2. Remplir l'en-tête : `title`, `description`, `slug` (minuscules, chiffres et
   tirets, unique par langue), `date` (AAAA-MM-JJ), `category`
   (`technologie`, `digitalisierung`, `bildung`, `unternehmertum`), `tags`.
3. Écrire le texte en Markdown. Les intertitres `##` forment le sommaire.
4. `npm run dev`, puis ouvrir l'article sur http://localhost:3000.
5. Déployer (`npm run deploy` ou commit + CI). Sitemap, flux RSS, `llms.txt`,
   données structurées et liens entre langues sont générés automatiquement.

Un en-tête invalide (date, catégorie, slug) fait échouer la construction du
site, exprès : rien de cassé ne part en ligne. `draft: true` garde un
brouillon hors ligne.

## Conseils pour le référencement (Google et assistants IA)

- Commencer par une réponse directe en une ou deux phrases.
- Un sujet par article, un mot-clé principal dans le titre, le slug et la
  première phrase.
- Intertitres clairs (souvent des questions), paragraphes courts, listes et
  tableaux : faciles à citer pour ChatGPT, Claude, Copilot, Grok ou Gemini.
- Des faits vérifiables, pas de chiffres inventés ; citer ses sources.
- Lier vers une page du site (FDE, Leistungen, Region) et vers d'autres
  articles.
- Mettre à jour les articles importants et renseigner `updated`.
