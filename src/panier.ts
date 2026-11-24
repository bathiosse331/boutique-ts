import type { Produit } from "./types";

export type LignePanier = {
    produit: Produit;
    quantite: number;
}

export type panier = LignePanier[]

export function ajouterAuPanier(panier:panier,produit:Produit):panier {

    const ajout = panier.some((ligne)=>ligne.produit.id === produit.id);

    if (ajout){
        return panier.map((ligne)=>ligne.produit.id === produit.id ? {...ligne, quantite:ligne.quantite+1}:ligne)
    };
    
    return [...panier, {produit,quantite:1}];
}
    

export function retirerDuPanier(panier:panier,id:number): panier {
    return panier.filter((ligne)=>ligne.produit.id !== id);
}

export function nombreArticles(panier:panier): number {
    return panier.reduce((total,ligne)=> total + ligne.quantite,0);
}

export function totalPanier(panier:panier): number {
    return panier.reduce(
        (total,ligne)=>total + ligne.produit.prix * ligne.quantite,0
    );
}