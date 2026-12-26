# Mini-boutique

Petite boutique en ligne réalisée en TypeScript vanilla, sans framework, dans le cadre de l'atelier 1. Elle affiche un catalogue de produits, permet de les filtrer par recherche et par catégorie, et de gérer un panier avec calcul du total en francs CFA.

## Fonctionnalités

- Affichage du catalogue de 6 produits sous forme de cartes
- Prix formatés en francs CFA (25 000 F CFA)
- Produit épuisé affiché avec un bouton désactivé
- Ajout au panier, augmentation de la quantité si le produit y est déjà
- Retrait d'une ligne du panier
- Compteur d'articles et total du panier mis à jour à chaque clic
- Recherche par nom, insensible aux majuscules et aux espaces
- Filtre par catégorie : vêtements, chaussures, accessoires, maison
- Recherche et filtre combinables
- Message affiché quand aucun produit ne correspond à la recherche

## Technologies

- TypeScript
- Vite
- HTML / CSS
- Aucun framework, aucun `any`

## Structure du projet

- `index.html` : structure de la page
- `src/main.ts` : affichage du catalogue et du panier, gestion des clics, de la recherche et du filtre
- `src/types.ts` : types `Categorie`, `Produit` et `LignePanier`
- `src/catalogue.ts` : les 6 produits de la boutique
- `src/panier.ts` : logique du panier, sans toucher à la page (`ajouterAuPanier`, `retirerDuPanier`, `nombreArticles`, `totalPanier`)
- `src/outils.ts` : formatage des prix avec `formatPrix`
- `src/style.css` : styles de la page

## Lancer le projet

Installer les dépendances :

```bash
npm install
npm run dev
npm run build