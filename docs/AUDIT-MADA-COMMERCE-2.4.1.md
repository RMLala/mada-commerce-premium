# Audit de conformité — Mada Commerce Premium 2.4.1

Date : 9 décembre 2026
Dépôt : RMLala/mada-commerce-premium
Branche : work/mada-commerce-premium-2.4.1-corrections
Commit audité initialement : 1e648146499e87f65188648f25f3d33f6bd69dc9
Cahier de référence : docs/CAHIER-DES-CHARGES-V2.md
Référentiel transversal : APPFORGE-STANDARD-V3.md

## Synthèse

Résultat : **CONFORMITÉ PARTIELLE — LIVRAISON TECHNIQUE POSSIBLE, MISE EN PRODUCTION MULTI-UTILISATEUR/CLOUD NON AUTORISÉE À CE STADE.**

Les fonctions principales du commerce sont présentes dans le HTML et l'asset Android. Les tests automatisés et la CI du commit audité sont réussis. Les preuves disponibles ne démontrent toutefois pas une recette métier complète, une activation Cloud réelle ni un test sur appareil Android physique.

## Matrice de conformité

| Domaine | Exigence | Constat | État |
|---|---|---|---|
| Activités | Produits, services, mixte | Trois modes présents dans le code et les tests | Implémenté |
| Catalogue | Fiches, prix, coût, unité, stock | Fonctions présentes | Implémenté, recette manuelle requise |
| Ventes | Multi-lignes, acompte/crédit, reçus | Code et tests de contrat présents | À valider fonctionnellement |
| Achats / dépenses / caisse | Achats, fournisseurs, mouvements et trésorerie | Modules présents | À valider par rapprochement |
| Contacts | Clients et fournisseurs | Module présent | Implémenté |
| Pilotage | KPI depuis les opérations | Statistiques présentes ; aucun jeu de recette chiffré indépendant fourni | Partiellement vérifié |
| Import Excel | XLSX direct, CSV et modèle | Import XLSX natif, export XLSX et modèle présents dans le paquet préparé | Implémenté, test réel de classeur à faire |
| Recherche / tri / filtres | Contrôles interactifs | Fonctions et tests de contrat présents | Partiellement vérifié |
| Démo | Nettoyer seulement les données démo | Filtrage des lignes démo et rollback si persist échoue | Implémenté, test utilisateur à faire |
| Hors ligne | Continuer sans réseau | Stockage local prévu et utilisé | Implémenté, test prolongé à faire |
| Sauvegarde | JSON, restauration contrôlée, export chiffré facultatif | AES-GCM/PBKDF2 et tests statiques présents | Partiellement vérifié |
| Licence | Essai 72 h, statut central, expiration/révocation | Démarrage/lecture du statut Worker présents ; blocage complet des fonctions après expiration/révocation non prouvé | Partiel / à corriger |
| Cloud | Activation, token, snapshots, conflits | Client configuré ; produit D1 et déploiement Worker non confirmés | Non validé en production |
| Équipe | Comptes, rôles, boutiques | Interface présente ; dépend de PR Worker #50, migrations D1 0009/0010 et déploiement | Non opérationnel en production |
| PIN / biométrie | PIN local et biométrie Android si disponible | PIN local et pont AndroidX Biometric présents | Non testé sur appareil |
| Réseaux sociaux | Partage manuel ; API officielle non simulée | Feuille de partage native / Web Share ; pas d'API Meta | Conforme au périmètre manuel |
| Android | APK Release | APK Release API29 signée construite par CI | Build vérifié, appareil non testé |
| Sécurité | Pas de secret client, HTTPS, permissions limitées | Contrôles statiques et Keystore pour preuves licence/installation ; données métier locales non chiffrées au repos | Partiel |
| UX | Responsive, messages et parcours sans contrôles morts | Contrats statiques seulement ; pas de parcours UI complet enregistré | À valider |

## Écarts bloquants avant production

1. Déployer et vérifier les routes d'identité du Worker AppForge, après intégration de RMLala/appforg#50.
2. Appliquer et vérifier les migrations D1 0009 et 0010 sur la base cible, après sauvegarde.
3. Tester activation, statut, essai 72 h, expiration, révocation et refus des fonctions payantes après expiration.
4. Tester login, création/révocation d'utilisateurs, rôles et cloisonnement par boutique.
5. Effectuer la recette vente, stock, paiement, achat, trésorerie, import/export et restauration avec données de référence.
6. Installer l'APK sur un appareil réel et vérifier WebView, stockage, partage, retour, PIN et biométrie.

## Écart de format de livraison

Le cahier V2 daté du 3 décembre demandait initialement API23 et API29. La consigne de livraison la plus récente retient HTML autonome + APK Release API29 uniquement. Le workflow 2.4.1 produit donc API29 uniquement, sans Debug, API23, PWA ni EXE.

## CI et preuves

- Run initial : https://github.com/RMLala/mada-commerce-premium/actions/runs/47551299706
- Commit initial : 1e648146499e87f65188648f25f3d33f6bd69dc9
- Jobs observés : tests, audit statique, Android Release et package de livraison : succès.
- L'HTML standalone et l'asset Android ont été comparés octet pour octet dans le workflow.
- La signature APK, versionName 2.4.1 et minSdk API29 ont été vérifiés par le workflow.
- Aucun test physique Android ni recette complète navigateur n'est revendiqué.

## Décision

La livraison HTML + APK Release API29 peut être remise comme **version candidate 2.4.1**, avec limites documentées. Ne pas présenter les fonctions multi-utilisateurs/Cloud comme opérationnelles et ne pas déclarer l'ensemble du cahier V2 ou AppForge V3 entièrement conforme avant clôture des écarts ci-dessus.
