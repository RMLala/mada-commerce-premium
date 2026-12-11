# Mada Commerce Premium

**Version 2.4.4** — Application de gestion commerciale pour vendeurs Facebook, configurable en produits physiques, services ou catalogue mixte.

## Fonctionnalités
- Catalogue produits/services, ventes multi-lignes, stock, achats, trésorerie, contacts, statistiques et partage social manuel.
- Fonctionnement local hors ligne, sauvegarde JSON chiffrable, import/export CSV UTF-8 et XLSX natif ; les imports sont additifs, contrôlent les colonnes, ignorent les doublons et signalent les erreurs. Sur Android, import via le sélecteur de fichiers système et export via « Enregistrer sous » (Storage Access Framework).
- Tri par colonne, recherche insensible aux accents et filtres combinables sur les opérations et le stock.
- Comptes individuels facultatifs, rôles contrôlés côté Worker et affectations multi-boutiques facultatives.
- Stockage local et snapshots Cloud séparés par boutique.
- Vue consolidée propriétaire/administrateur : ventes, encaissements, créances, stocks et nombre de boutiques.
- PIN à 4 chiffres et biométrie Android si disponible ; le PIN local ne remplace pas l’authentification serveur.
- Nettoyage des données de démonstration sans suppression des opérations réelles.
- Administration de l’équipe dans Réglages → Comptes, rôles et boutiques : initialisation du propriétaire, puis création des comptes, rôles et affectations.
- Sauvegardes JSON facultativement chiffrées par AES-256-GCM (PBKDF2-SHA256).

## AppForge
Worker : https://appforge-license-api.lalainaadclick.workers.dev  
Product ID : **MADACOMMERCE**.

Le mode mono-utilisateur / mono-boutique reste le fonctionnement simple. Les options multi-utilisateurs et multi-boutiques sont indépendantes. La création d’un espace sécurisé exige une licence payante active et un appareil activé.

### Mise en service identité
1. Appliquer les migrations D1 0009_identity_multitenancy.sql et 0010_identity_login_throttle.sql après sauvegarde et vérification de la base cible.
2. Déployer le Worker depuis RMLala/appforg/cloud/license-worker.
3. Vérifier /health, /v1/config, puis les routes /v1/identity/*.
4. Initialiser le compte propriétaire depuis Réglages → Comptes, rôles et boutiques.
5. Tester chaque rôle, chaque boutique, la révocation de session, la synchronisation hors ligne et le contrôle des droits avant activation client.

Les mots de passe utilisateurs sont dérivés avec PBKDF2-HMAC-SHA256 et un sel aléatoire ; les sessions sont opaques, hachées dans D1, révocables et limitées à 12 heures. Les snapshots Cloud sont liés à la boutique et le Worker revérifie la session et l’affectation à chaque accès. Les rôles vendeur, caissier et gestionnaire de stock ont des règles d’écriture distinctes. Les fichiers R2 partagés restent bloqués dans les espaces multi-utilisateurs/multi-boutiques jusqu’à leur isolation par boutique ; les sauvegardes JSON locales restent disponibles.

**Important :** le code Worker et ses migrations sont préparés dans une PR séparée. Ils ne sont pas actifs en production tant que la PR n’est pas intégrée, les migrations D1 appliquées et le Worker déployé.

## Réseaux sociaux
Partage manuel uniquement depuis chaque fiche via le menu natif Android/navigateur ou la copie du texte. Aucun compte social n’est connecté et aucune API Meta, publication automatique, lecture Messenger ou collecte de données sociales n’est utilisée.

## Livraison 2.4.4
- HTML autonome.
- APK Android Release signé, minimum SDK API 29 uniquement.
- Archive ZIP de livraison et SHA-256.
- Archive source du dépôt, sans secrets ni fichiers de build.
- Aucun APK API 23, APK Debug, PWA ni EXE Windows dans le paquet client.

L’APK Release API 29 est construite par GitHub Actions si les secrets de signature sont présents. Les vérifications portent sur les tests applicatifs, la syntaxe JavaScript, l’identité de l’HTML et de l’asset Android, la signature APK, versionName et minSdk. Le cahier V2 initial mentionne API 23 et API 29 ; le format de livraison retenu pour cette version suit la consigne plus récente : API 29 uniquement.

## Limites et sécurité
- Le PIN et la biométrie sont locaux à l’appareil ; ils ne constituent pas une authentification serveur.
- Les données métier locales du navigateur ne sont pas chiffrées au repos.
- Les snapshots D1 ne sont pas chiffrés de bout en bout par le Worker.
- L’activation multi-utilisateur nécessite le Worker et les migrations D1 réellement déployés.


## Format de livraison retenu

Les livraisons officielles contiennent exclusivement le fichier HTML standalone et l’APK Android Release avec minimum SDK API 29. Aucun APK API 23, Debug, PWA ou EXE n’est produit dans le paquet de livraison.


## Correctifs fonctionnels 2.4.4
- Essai 7 jours : le client ne bloque plus la vérification Cloud sur les routes d'identité réservées aux licences payantes.
- Synchronisation : file locale conservée avant chargement de la preuve, envoi automatique différé après écriture, renouvellement du jeton avant expiration, bouton de reprise disponible après erreur et date de dernière synchronisation persistée.
- Synchronisation concurrente : les modifications locales saisies pendant une requête Cloud en cours restent dans la file, sont réconciliées avec la réponse distante et renvoyées automatiquement ; la file n'est jamais vidée avant confirmation.
- Apparence : thèmes sombre et sable homogénéisés sur cartes, champs, tableaux, fenêtres et navigation ; color-scheme navigateur actualisé.
- Les fonctions d'identité restent conditionnées au déploiement réel du Worker et de ses migrations D1.


## Recette navigateur 2.4.4
La CI exécute désormais un smoke test Chromium headless sur le fichier HTML local : thèmes clair/sable/sombre, essai de 7 jours, contournement des routes d'identité payantes, reprise après erreur Cloud, synchronisation différée après enregistrement et ouverture/fermeture du formulaire de contact. Cette simulation Worker ne remplace pas la recette contre le Worker Cloudflare et D1 de production.
