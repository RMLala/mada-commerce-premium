# Cahier des charges V2 — Mada Commerce Premium

Date : 3 décembre 2026  
Produit : Mada Commerce Premium  
Dépôt : RMLala/mada-commerce-premium  
Product ID AppForge : `MADACOMMERCE`  
Positionnement : outil commercial pour vendeur indépendant / petite activité qui vend et prend des commandes depuis Facebook et d'autres canaux. **Ce produit reste distinct de l'ERP Gestion commerciale ecommerce.**

## 1. Objectif
Permettre au vendeur de gérer depuis une application simple ses produits et prestations, ses commandes/ventes, ses clients, ses encaissements, son stock physique, sa trésorerie et ses indicateurs, même sans connexion Internet.

## 2. Paramétrage du type d'activité
Le vendeur choisit dans les paramètres :
- Produits physiques : catalogue et mouvements de stock.
- Services : prestations, tarifs et ventes sans mouvement de stock.
- Mixte : produits physiques et services dans le même catalogue.

Le type doit contrôler les formulaires, les calculs de stock et les écrans sans effacer les fiches déjà créées lors d'un changement de mode.

## 3. Fonctions métier attendues
### 3.1 Catalogue
- Créer, modifier et consulter une fiche produit ou service.
- Enregistrer nom, activité, type, coût, prix de vente et tarif gros/forfait.
- Pour un produit physique : unité, quantité disponible et seuil d'alerte.
- Ne jamais calculer du stock pour une prestation.

### 3.2 Ventes et commandes
- Créer une vente avec plusieurs lignes, quantités et prix modifiables.
- Associer une activité, un canal et, si nécessaire, un client.
- Gérer paiement intégral, acompte ou crédit, mode de paiement et échéance.
- Décrémenter le stock uniquement pour les produits physiques.
- Permettre consultation, correction/annulation contrôlée et reçu imprimable.

### 3.3 Achats, dépenses et trésorerie
- Enregistrer les achats/réapprovisionnements physiques, fournisseur, quantité, facture et montant payé.
- Gérer les soldes fournisseurs.
- Enregistrer les dépenses, apports et retraits de caisse.
- Reconstituer le solde de trésorerie à partir des opérations sources.

### 3.4 Clients et fournisseurs
- Créer et modifier les fiches de contacts.
- Consulter les ventes, paiements et soldes associés.
- Suivre les créances clients et dettes fournisseurs.

### 3.5 Pilotage
- Tableau de bord et statistiques filtrables par période.
- Chiffre d'affaires, encaissements, dépenses, marge estimée, stock et alertes, créances et dettes.
- Les KPI doivent provenir des transactions et fiches sources ; chaque total important doit pouvoir être expliqué par le détail des opérations.

## 4. Vente via Facebook et Meta
- Le mode manuel doit fonctionner sans compte développeur : préparer les informations du produit, le texte de vente et le contact, puis partager via les fonctions natives Android/Facebook/Messenger/WhatsApp lorsque disponibles.
- Une intégration Meta officielle est une option, pas une simulation : OAuth, API Graph, permissions Page, Messenger, Webhooks et publication ne peuvent être annoncés comme actifs que lorsqu'ils sont réellement développés, approuvés par Meta si nécessaire et testés.
- Si la voie officielle est gratuite pour les fonctions ciblées, fournir un guide pas à pas pour que le propriétaire crée/configure l'application Meta. Signaler les éventuels frais d'hébergement, domaine ou backend.
- Ne jamais demander le mot de passe Facebook, utiliser du scraping ou une API non officielle, ni exposer de secret Meta dans le HTML/APK.

## 5. Données, hors ligne et sauvegardes
- Offline-first : les opérations de vente et de gestion restent disponibles sans réseau.
- Sauvegarde JSON et restauration avec validation du fichier, confirmation avant remplacement et message d'erreur compréhensible.
- Une panne Cloud ne doit jamais supprimer ni bloquer les données locales.
- Cloisonner les données Mada Commerce des autres applications et conserver une migration non destructive depuis les anciennes données Mada Commerce.

## 6. AppForge, licence et Cloud
- Worker central : `https://appforge-license-api.lalainaadclick.workers.dev`.
- Product ID : `MADACOMMERCE` (nom de référence demandé : MadaCommerce).
- Activation, statut, jeton Cloud, sauvegarde et synchronisation doivent être testés contre un produit D1 actif.
- En cas de produit D1 absent/désactivé, afficher un état bloqué précis ; ne jamais afficher « activé » ou « synchronisé » sans confirmation serveur.
- Conflits de synchronisation : préserver les données locales et présenter les versions concurrentes.

## 7. Sécurité et Android
- PIN à 4 chiffres pour la création/changement ; compatibilité de déverrouillage avec les anciens PIN si migration de données.
- Biométrie Android lorsqu'elle est disponible, en complément du PIN, via l'API Android officielle.
- Ne pas présenter un PIN local comme une authentification serveur.
- Permissions Android minimales, HTTPS uniquement, clés et secrets hors du client.
- APK Debug et Release signées pour API 23 et API 29.
- HTML autonome livrable. PWA exclue.

## 8. UX et qualité
- Interface responsive, lisible, adaptée au tactile et en français.
- Paramètres de thème, langue, nom de commerce, activités et canaux.
- États vides, validations de formulaires, confirmation des actions sensibles et erreurs explicites.
- Aucun bouton décoratif ou fonction annoncée mais inactive.

## 9. Critères de recette obligatoires
1. Créer une activité physique, une activité service et une activité mixte ; vérifier les formulaires et le stock.
2. Créer une vente multi-lignes avec paiement intégral, acompte et crédit ; vérifier totaux, créance et stock.
3. Enregistrer achat, dépense, apport/retrait et règlement fournisseur ; vérifier trésorerie et dettes.
4. Tester recherche, filtres, périodes, KPI, détail des opérations et reçu.
5. Exporter puis restaurer une sauvegarde valide ; refuser un fichier invalide sans altérer les données.
6. Tester hors ligne, retour réseau, activation de licence, synchronisation et conflits avec un produit D1 de test actif.
7. Installer et utiliser les APK sur un appareil Android réel ; vérifier WebView, stockage, partage, retour, PIN et biométrie si implémentée.
8. Tester les fonctions Meta uniquement avec une application Meta officielle et les permissions réellement accordées.
9. Vérifier que les APK Release API23/API29 signées sont incluses dans l'archive finale, avec manifeste et SHA-256.

## 10. État vérifié au 3 décembre 2026
- Présent dans le code : catalogue physique/service/mixte, ventes multi-lignes, achats, dépenses, trésorerie, contacts, statistiques, canaux personnalisables, mode local, sauvegarde/restauration JSON, PIN local, configuration Worker et guide Meta manuel.
- Tests automatisés actuels : syntaxe JavaScript, contrats statiques, cohérence HTML/asset Android et contrôle statique AppForge. Ils ne remplacent pas la recette métier ni le test sur appareil.
- Non implémenté/non validé : OAuth/API Meta, publication automatique, Messenger API, Webhooks, insights, biométrie Android, validation sur appareil physique et activation/synchronisation D1 réelle.
- La CI précédente compilait bien les APK Release, mais son archive complète n'incluait pas ces APK. Le workflow est corrigé pour les ajouter ; la nouvelle exécution CI doit confirmer le résultat.
