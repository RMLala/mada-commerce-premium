# Audit complet — Mada Commerce Premium 2.4.2

Date : 9 décembre 2026
Référence fonctionnelle : `docs/CAHIER-DES-CHARGES-V2.md`
Référentiel transversal : `APPFORGE-STANDARD-V3.md`
Base applicative : commit `a81227d23bc1f064af1583a949ba0e74c2cff49b` (PR applicative #5)
Version candidate corrigée : `2.4.2` — HTML autonome + APK Release signé API29 uniquement.

## Conclusion exécutive

**Conformité métier locale largement implémentée ; conformité de livraison Android renforcée ; production Cloud / multi-comptes non autorisée tant que le Worker et D1 ne sont pas déployés et vérifiés.**

L'audit 2.4.1 a révélé un défaut Android important : le WebView n'implémentait ni le sélecteur de fichiers (`onShowFileChooser`) ni l'enregistrement natif des fichiers Blob. L'import XLSX/CSV et les exports JSON/CSV/XLSX ne pouvaient donc pas être considérés comme opérationnels dans l'APK. En 2.4.2, le pont Android utilise le Storage Access Framework : sélecteur système pour l'import et boîte « Enregistrer sous » pour les exports. Deux tests de contrat dédiés ont été ajoutés. La correction est vérifiée dans le code et les tests, mais pas encore sur un téléphone physique.

## Matrice de conformité au cahier V2

| Domaine | Constat | État |
|---|---|---|
| Produits physiques / services / mixte | Trois modes ; stock réservé aux produits physiques | Implémenté, tests de contrat |
| Catalogue | Fiches, activités, coûts, prix détail/gros, unités, quantités et seuils | Implémenté, recette métier manuelle requise |
| Ventes | Multi-lignes, canaux, clients, paiement complet/acompte/crédit, reçu navigateur | Implémenté, rapprochement transactionnel réel à faire |
| Stock | Décrémentation vente, réapprovisionnement, ajustements et garde-fous | Partiellement vérifié |
| Achats / fournisseurs | Achats, paiements et soldes fournisseurs | Implémenté, rapprochement manuel requis |
| Dépenses / caisse | Dépenses, apports, retraits, soldes espèces/mobile money | Implémenté, jeu de recette chiffré à exécuter |
| Contacts | Clients/fournisseurs, coordonnées et NIF/STAT | Implémenté |
| Pilotage | KPI et statistiques issus des opérations | Partiellement vérifié : pas de jeu de référence chiffré indépendant dans la CI |
| Import/export | XLSX natif, CSV, modèles, JSON, contrôles doublons/colonnes ; Android SAF ajouté | Implémenté dans le code ; essai Android réel requis |
| Recherche / tri / filtres | Recherche sans accents, tris, filtres opérations/stock/contacts | Tests de contrat ; parcours UI complet non automatisé |
| Démo | Nettoyage ciblé et rollback si stockage échoue | Implémenté, test utilisateur recommandé |
| Hors ligne | Stockage local et préservation si Cloud échoue | Implémenté ; test prolongé et reprise réseau à réaliser |
| Sauvegardes | JSON complet, restauration confirmée, chiffrement AES-GCM/PBKDF2 | Implémenté ; test de restauration sur appareil requis |
| Réseaux sociaux | Partage manuel ; aucune fausse API Meta | Conforme au périmètre manuel |
| Licence 72 h | Client appelle `/v1/trial`, activation et statut Worker | Partiel : Worker de production et produit D1 à confirmer |
| Cloud | Jeton, snapshots et états d'erreur côté client | Non validé en production |
| Comptes / rôles / boutiques | Interface et appels d'identité présents ; dépend de PR Worker #50 et migrations D1 0009/0010 | Non opérationnel en production tant que non déployé |
| PIN / biométrie | PIN local et pont AndroidX Biometric | Code présent ; appareil réel non testé |
| Android | WebView, partage, Keystore, import/export SAF | Build CI à vérifier ; recette physique restante |
| Sécurité | HTTPS, pas de secret de signature dans le client, pont Keystore limité | Partiel : données métier locales non chiffrées au repos |

## Correctif Android 2.4.2

- `WebChromeClient.onShowFileChooser`, ouverture `ACTION_OPEN_DOCUMENT` et récupération du résultat via `onActivityResult`/`ClipData`.
- URI `content://` accessibles après sélection explicite via le sélecteur Android.
- Pont `AppSecureStore.saveFile` + `ACTION_CREATE_DOCUMENT` pour JSON, CSV et XLSX.
- Téléchargement Blob classique conservé pour HTML standalone.
- Taille maximale du transfert vers le pont natif : 50 Mio ; types MIME autorisés explicitement.
- Tests de contrat spécifiques à la sélection et à l'enregistrement des fichiers Android.

## AppForge V3 et dépendances de production

- Product ID : `MADACOMMERCE` (nom de référence demandé : `MadaCommerce`).
- Worker central : https://appforge-license-api.lalainaadclick.workers.dev
- La branche Worker `work/mada-commerce-identity-v1-implementation` contient `/v1/trial` et les routes d'identité, mais la PR `RMLala/appforg#50` reste ouverte/brouillon.
- Migrations D1 requises : `0009_identity_multitenancy.sql` et `0010_identity_login_throttle.sql`.
- Le produit doit être actif dans D1 ; tester essai, activation, expiration, révocation, token Cloud et snapshots.
- Ne pas activer les options multi-utilisateurs/multi-boutiques avant fusion Worker, migrations sauvegardées/appliquées et tests de cloisonnement.
- En l'absence de confirmation serveur, afficher un état non vérifié/bloqué et préserver les données locales.

## UX / Premium

**Points conformes :** identité verte/or, logo applicatif dédié, navigation latérale et barre mobile, KPI, tableaux, thèmes clair/sable/sombre, choix de polices, guide utilisateur, états licence/Cloud, confidentialité et CGU, interface responsive.

**Réserves :** l'iconographie visible combine caractères Unicode et pictogrammes plutôt qu'une bibliothèque Lucide unique. La cohérence visuelle est premium mais ne satisfait pas complètement la préférence transversale AppForge pour une iconographie Lucide homogène. Une recette visuelle sur téléphone/tablette reste nécessaire.

## Sécurité et limites

- PIN local, pas une authentification serveur.
- Données métier locales navigateur/WebView non chiffrées au repos.
- Exports chiffrables AES-256-GCM + PBKDF2-SHA256 ; mot de passe non conservé.
- Keystore Android protège `licenseProof` et `installationId`, pas la base métier locale.
- Aucun mot de passe Facebook, jeton Meta ou secret de signature dans le client.
- Partage social manuel uniquement ; OAuth, publication automatique, Messenger API, Webhooks et Insights non implémentés.

## Format de livraison

HTML autonome + APK Release signé API29 uniquement. Aucun PWA, EXE, APK Debug ou APK API23 dans le paquet client. Le cahier V2 initial cite API23 et API29 ; le format API29 uniquement suit la consigne de livraison la plus récente pour ce projet.

## Contrôles de clôture

- 42 tests Node sans échec attendus.
- Syntaxe JavaScript embarquée.
- Identité octet pour octet HTML standalone / asset Android.
- Compilation Gradle Release API29.
- Signature APK, `minSdkVersion=29`, `versionName=2.4.2`.
- Archive de livraison avec HTML, APK, manifeste et SHA-256.
- Archive source sans secrets, keystores ni fichiers de build.

**Non revendiqué :** test physique Android, activation Cloud réelle, synchronisation D1 réelle, recette complète des scénarios métier et validation multi-comptes/multi-boutiques en production.

## Décision

La 2.4.2 est une **candidate technique** si la CI de la branche dédiée réussit et si les archives sont vérifiées. Elle ne doit pas être présentée comme une mise en production Cloud/multi-utilisateur tant que les dépendances AppForge V3 et essais physiques ne sont pas clôturés.
