# Audit Mada Commerce Premium 2.2.0
Date : 3 décembre 2026. Dépôt : RMLala/mada-commerce-premium. Branche : work/mada-commerce-premium-2.1.0.

## Réalisé
- Reprise HTML autonome + asset Android depuis la branche Mada Commerce 1.2.0.
- Branding, canaux sociaux, Product ID MADACOMMERCE.
- Nouveaux PIN à 4 chiffres ; anciens PIN conservés au déverrouillage.
- À propos & Support : version, AppForge Studio, Made in Madagascar, support, statut licence/Cloud, synchro, sauvegarde, diagnostic.
- Guide Meta intégré ; fonctions API non simulées.
- Wrapper Android charge file:///android_asset/index.html.
- Permission Internet, navigation HTTPS externe et chiffrement AES-GCM licenseProof/installationId via Android Keystore.
- Tests de contrat et syntaxe ajoutés à la CI.

## Non validé / bloqué
- Produit D1 MADACOMMERCE à confirmer actif ; vérification précédente : produit absent ou désactivé.
- Activation, renouvellement, révocation et sync multi-appareils non testés faute de licence de test.
- OAuth Meta, Graph API, publication, Messenger, Webhooks, insights, CRM prospects avancé et suivi publicitaire non implémentés.
- Biométrie Android et tests UI réels non exécutés.
- APK Release signées API23/API29 non confirmées ; secrets requis.
- PR #6 de l'ancien dépôt : CI Debug et audit signalés réussis, mais cela ne prouve pas la CI du dépôt dédié.

| Domaine | Statut |
|---|---|
| HTML autonome | Repris/adapté, CI à confirmer |
| Catalogue physique/service/mixte | Présent |
| Ventes et stock | Présents |
| Facebook manuel | Présent |
| Meta API | Non implémentée |
| Worker/D1 | Client configuré, produit non confirmé |
| Android WebView | Corrigé, CI à confirmer |
| Android Keystore | Ajouté, runtime à tester |
| Biométrie | Non implémentée |
| APK Debug | À construire par CI dédiée |
| APK Release signées | En attente secrets et workflow |


## Audit complémentaire — contrôle de livraison
- La CI du commit `96cb107f909be9e2134b0fe6d15ae1a400cad015` a terminé avec succès : tests Node, audit statique, compilation Debug API23/API29, compilation Release API23/API29 et création d'archives.
- Limite détectée dans le workflow initial : l'archive `delivery-package` ne dépendait que des builds Debug et n'intégrait pas les APK Release, même si celles-ci existaient comme artefacts séparés. Correction demandée dans la branche : dépendance au job Release + inclusion des deux APK Release dans l'archive finale.
- Correction de cloisonnement local : nouvelle clé `mada-commerce-premium-v1`, migration non destructive depuis `gestion-commerce-mixte-v1` et nom de fichier de sauvegarde Mada Commerce.
- La CI actuelle est principalement statique ; elle ne valide pas les parcours de vente, les calculs, l'import/restauration sur appareil, les permissions Android en exécution, le PIN sur appareil, le cloud réel ou l'intégration Meta.
- D1 : état non confirmé par une réponse d'administration D1 exploitable dans cet audit. Aucune activation/synchronisation réelle n'est déclarée validée.
- Meta officiel : non implémenté. Le guide est fourni, le mode manuel demeure le seul mode confirmé.
- Biométrie : non implémentée.
- Essai sur appareil Android physique : non réalisé ; APK générées par CI ne vaut pas validation d'installation et d'usage réel.

- Contrôle après correction : le HTML standalone et `app/src/main/assets/index.html` sont maintenant identiques octet pour octet (SHA de blob `cd38499bb408d062a77ca746cf56b9aa8b4d6360`). La sauvegarde exportée porte désormais le préfixe `sauvegarde-mada-commerce-`.

- Partage manuel corrigé : bouton « Partager » sur chaque fiche catalogue ; Android ouvre la feuille de partage native (Facebook/Messenger si installés), et le HTML autonome utilise Web Share API ou copie du texte en solution de repli. Ce partage n'est pas une intégration API Meta.


## Audit de mise à jour 2.2.0 — 4 décembre 2026

### Changements intégrés
- Navigation mobile : tiroir latéral gauche piloté par le bouton hamburger, fermeture par backdrop/Échap et barre inférieure à cinq accès rapides avec icônes vectorielles et libellés.
- Guide utilisateur enrichi dans l’application et dans docs/GUIDE-UTILISATEUR.md.
- Sauvegarde facultativement chiffrée avec AES-256-GCM et PBKDF2-SHA256 ; import des anciens exports JSON conservé.
- Déverrouillage biométrique Android via AndroidX Biometric si l’appareil l’autorise ; PIN comme solution de secours.
- Version Android portée à 2.2.0 ; HTML standalone et asset Android synchronisés.

### Points de contrôle V3
- Product ID : MADACOMMERCE ; Worker V3 central conservé.
- Données locales offline-first conservées ; aucune perte en cas d’erreur Cloud.
- Secrets applicatifs et secrets de signature absents du HTML et du dépôt ; preuves licence / installation Android via Keystore.
- Aucun OAuth ou secret Meta côté client ; partage Facebook manuel uniquement.
- Aucun historique de versions dans À propos ; signature AppForge Studio / Made in Madagascar / support conservée.
- PWA exclue.

### Limites restant à vérifier
- L’activation réelle du produit MADACOMMERCE dans D1 doit être confirmée par lecture administrative ; aucun état actif n’est présumé.
- Biométrie et chiffrement export doivent être validés en exécution sur appareils Android et navigateurs cibles.
- Le verrouillage PIN/biométrique est local et ne remplace pas une authentification serveur ; les données commerciales locales ne sont pas chiffrées au repos.
- OAuth Meta, publication automatique, Messenger, Webhooks, insights et CRM Meta restent hors périmètre implémenté.
- La CI et les APK signées doivent être confirmées sur le nouveau commit ; aucun test physique Android n’est revendiqué.


## Clarification demandée — intégration sociale
- Suppression des liens et textes présentant une intégration Meta officielle.
- L’application conserve uniquement le partage manuel du texte de fiche via la feuille de partage Android/navigateur.
- Aucun SDK/API Meta, OAuth, publication automatique, accès Messenger, webhook ou collecte de données sociales n’est utilisé.
- Facebook/Messenger/WhatsApp restent des destinations que l’utilisateur choisit lui-même dans le menu de partage de son appareil.
