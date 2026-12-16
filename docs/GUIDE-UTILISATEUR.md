# Guide utilisateur — Mada Commerce Premium 2.2.0

## 1. Première configuration
1. Ouvrir **Réglages → Société et langue** et renseigner le nom du commerce.
2. Choisir le catalogue : produits physiques, services, ou les deux.
3. Définir les activités commerciales et les canaux de vente réellement utilisés.
4. Choisir la langue et le thème d’affichage.

## 2. Catalogue
- Ouvrir **Produits & stocks → Nouveau**.
- Pour un produit physique : saisir quantité initiale, unité, seuil d’alerte, coût et prix.
- Pour un service : saisir l’activité, le coût et le tarif ; aucun stock n’est suivi.
- Vérifier le prix de détail et le prix de gros/forfait avant de partager la fiche.

## 3. Vente
1. Choisir **Nouvelle vente**.
2. Ajouter un ou plusieurs articles, quantités, prix et canal.
3. Vérifier le total et le stock disponible.
4. Montant reçu vide : paiement intégral ; 0 : vente à crédit ; valeur intermédiaire : acompte.
5. Renseigner le client lorsqu’un solde reste dû.
6. Ouvrir le détail d’une vente pour consulter les lignes, les règlements et imprimer le reçu.

## 4. Achats, dépenses et caisse
- Enregistrer un achat pour augmenter le stock et suivre le fournisseur.
- Enregistrer les charges et retraits séparément des ventes.
- Utiliser un apport de caisse pour le fonds de départ.
- Trésorerie présente les soldes espèces et Mobile money, les créances clients et les dettes fournisseurs.
- Les règlements sont enregistrés depuis les soldes correspondants.

## 5. Statistiques
Choisir Aujourd’hui, 7 jours, Ce mois ou une période personnalisée. Les statistiques proviennent des opérations enregistrées ; elles ne constituent pas une comptabilité certifiée.

## 6. Partage manuel sur les réseaux sociaux
Le partage prépare le texte d’une fiche et ouvre le menu natif Android ou Web Share/copie dans le navigateur. L’utilisateur choisit ensuite Facebook, Messenger, WhatsApp ou une autre application et ajoute ses photos. Aucun compte social n’est connecté à Mada Commerce. L’application n’utilise aucune API Meta, ne publie pas automatiquement, ne lit pas les messages et ne collecte pas les données des comptes sociaux. Ne saisissez jamais de mot de passe Facebook dans Mada Commerce.

## 7. Sauvegardes et restauration
- Dans Réglages, activer **Chiffrer la sauvegarde** pour protéger l’export avec AES-256-GCM et PBKDF2-SHA256.
- Utiliser un mot de passe d’au moins 10 caractères et le conserver séparément : l’application ne le mémorise pas.
- Une sauvegarde chiffrée nécessite ce mot de passe pour être restaurée.
- La restauration remplace les données locales après confirmation. Faire une sauvegarde actuelle avant de restaurer.
- Les anciennes sauvegardes JSON non chiffrées restent importables.

## 8. Licence et Cloud AppForge V3
Le Worker central est https://appforge-license-api.lalainaadclick.workers.dev, avec le Product ID MADACOMMERCE. L’activation exige une licence valide et l’enregistrement/activation administrative du produit dans D1. Tant que le statut D1 n’est pas confirmé, ne pas considérer la synchronisation comme opérationnelle. Une erreur Cloud ne doit pas effacer les données locales.

## 9. PIN, biométrie et confidentialité
- Définir un PIN à 4 chiffres dans Réglages.
- Sur Android, la biométrie prise en charge par l’appareil est proposée en premier ; le PIN reste disponible en secours.
- Le verrouillage est local à l’appareil, non équivalent à une authentification serveur.
- Les preuves de licence et l’identifiant d’installation Android sont conservés via Android Keystore. Les données commerciales locales ne sont pas chiffrées au repos.
- Le diagnostic exportable exclut les données clients et les jetons.

## 10. Aide
Dans Réglages → À propos & Support : consulter le statut de licence, Cloud et dernière synchronisation ; copier le diagnostic ; accéder à la politique de confidentialité et aux conditions d’utilisation. Support : lalainaadclick@gmail.com.


## Utiliser l'application Windows portable
1. Téléchargez `Mada-Commerce-Premium-2.2.0-Windows-Portable.exe` depuis le package officiel.
2. Lancez le fichier sous Windows 10/11 64 bits ; il n'y a pas d'installation à effectuer.
3. Si Windows SmartScreen signale que l'éditeur est inconnu, vérifiez impérativement la provenance et la somme SHA-256 du package avant toute exécution. L'exécutable n'est pas signé par un certificat Windows.
4. Les données restent dans le profil Windows de l'utilisateur courant. Utilisez régulièrement Réglages → Exporter pour conserver une sauvegarde JSON ; le fichier d'export peut être chiffré.
5. Le partage manuel peut copier le texte de la fiche ; les liens web s'ouvrent dans le navigateur par défaut.


## 7. Comptes, rôles et boutiques (2.3.0)

Les options multi-utilisateurs et multi-boutiques sont indépendantes. Le propriétaire initialise l’espace depuis Réglages → Comptes, rôles et boutiques avec une licence payante active. Il peut créer des boutiques, créer les comptes et attribuer les rôles et boutiques autorisées. Les utilisateurs non affectés ne peuvent pas lire les snapshots Cloud d’une autre boutique.

Rôles : propriétaire et administrateur (gestion de l’espace), gérant (opérations), vendeur (ventes et décrément de stock lié), caissier (ventes et mouvements de caisse autorisés), gestionnaire de stock (achats et ajustements de stock). Le Worker contrôle les écritures sur les snapshots ; le client ne doit jamais traiter un rôle affiché comme une autorisation serveur.

Le propriétaire et l’administrateur peuvent sélectionner une boutique et consulter la synthèse consolidée. Les données locales et Cloud sont séparées par boutique. Après une première connexion valide, l’application reste utilisable hors ligne ; les droits serveur sont revérifiés au retour du réseau. Les sessions expirent après 12 heures.

Les fichiers R2 partagés ne sont pas encore isolés par boutique et restent donc bloqués en mode multi-utilisateur/multi-boutique. Utilisez les sauvegardes JSON locales, avec chiffrement facultatif.

**Prérequis de production :** migrations D1 0009_identity_multitenancy.sql et 0010_identity_login_throttle.sql appliquées, Worker déployé et tests de recette réussis. Tant que cette étape n’est pas réalisée, ne pas activer les options multi-utilisateurs ou multi-boutiques.

## Commandes et livraisons (version 2.5.0)

- Créez une fiche livreur dans **Commandes & livraisons**, avec son téléphone et son taux de commission.
- Créez une commande en renseignant le client, son téléphone, l'adresse, le produit, la quantité, les frais de livraison facturés et tout acompte déjà encaissé à la boutique. Le stock est contrôlé puis décrémenté à la validation.
- Affectez un livreur et faites évoluer le statut : à livrer, en livraison, livrée ou annulée. Une commande déjà encaissée ne peut pas être annulée sans régularisation.
- À la remise, saisissez le montant collecté auprès du client, la commission, les pertes/écarts et le montant réellement remis à la boutique. Le solde restant à remettre est calculé automatiquement.
- Les encaissements effectués par le livreur apurent la créance client, mais seul le montant effectivement remis augmente la caisse. Les commissions et pertes restent visibles dans les charges sans double déduction de trésorerie.
- Le bilan commercial distingue les ventes de produits, les frais de livraison facturés, le coût des produits, la marge brute et les charges de la période.
- Les commandes et livreurs sont conservés dans la sauvegarde complète et synchronisés dans les paramètres du snapshot Cloud de la boutique active. Ils ne sont pas partagés entre boutiques.
