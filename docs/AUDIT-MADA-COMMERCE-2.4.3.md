# Audit fonctionnel correctif — Mada Commerce Premium 2.4.3

Date : 9 décembre 2026
Base : branche `work/mada-commerce-premium-2.4.3-functional-fix`, issue de la candidate 2.4.2.
Références : `docs/CAHIER-DES-CHARGES-V2.md` et `APPFORGE-STANDARD-V3.md`.

## Défauts confirmés dans la 2.4.2

1. **Essai / Cloud** : le client appelait `/v1/identity/status` même avec une preuve d'essai. Le Worker réserve les routes d'identité aux licences payantes et renvoie 403 pour un essai ; le flux sortait avant la demande de jeton Cloud. Correctif : sauter cette route pour les essais de 7 jours et poursuivre vers `/v1/cloud/token`.
2. **Initialisation équipe** : le chemin sans espace configuré réécrasait le statut et désactivait systématiquement le bouton d'initialisation. Correctif : le bouton dépend désormais de la disponibilité de l'API d'identité et du type de licence.
3. **Reprise de synchronisation** : le bouton manuel était désactivé sur toute erreur, y compris les erreurs réseau transitoires. Correctif : il reste réessayable après vérification de licence et lorsque l'appareil est en ligne.
4. **Synchronisation automatique** : les écritures locales alimentaient la file sans déclencher d'envoi différé. Correctif : file mise à jour même avant chargement asynchrone de la preuve, puis synchronisation différée lorsque la preuve est disponible.
5. **Jeton Cloud** : le jeton de six heures n'était pas renouvelé à partir de son expiration connue. Correctif : mémorisation de l'expiration et renouvellement avant les opérations.
6. **Dernière synchronisation** : l'heure était seulement affichée, sans persistance. Correctif : persistance de `cloudLastSync` et rechargement de l'heure au démarrage.
7. **Thèmes** : plusieurs composants conservaient des couleurs fixes. Correctif : palette sombre/sable étendue aux cartes, champs, tableaux, formulaires, fenêtres et navigation.
8. **Conflits de révision Cloud** : après quatre refus 409 successifs, l'ancienne logique pouvait traiter la lecture distante comme une réussite et vider la file locale. Correctif : l'application conserve désormais la file et signale un conflit persistant tant qu'une écriture n'a pas été confirmée.

## Contrôles ajoutés

- Essai 7 jours : contournement des routes d'identité payantes et accès au jeton Cloud.
- Bouton Synchroniser : disponibilité après erreur et renouvellement du jeton.
- File locale avant chargement de la preuve et envoi automatique différé.
- Persistance de l'heure de dernière synchronisation.
- Thèmes et color-scheme navigateur.
- Vérification des gestionnaires des commandes principales et des 36 boutons statiques identifiés.
- Syntaxe JavaScript et identité octet pour octet HTML standalone / asset Android.
- Smoke test Chromium headless : changement des thèmes, essai de 7 jours, absence d'appel identité payante, reprise après erreur, synchronisation automatique après sauvegarde, formulaire de contact et absence d'exception JavaScript.
- Compilation Release API29 signée, versionName 2.4.3, versionCode incrémenté à 9, minSdk 29.

## Limites

- Les routes d'identité et le multi-utilisateur exigent la fusion de la PR Worker #50, les migrations D1 0009/0010 et un déploiement réel.
- Le Cloud des licences payantes dépend du produit actif et des droits Cloud configurés dans D1.
- Les tests CI ne remplacent pas un test Android physique ni une activation réelle et une synchronisation D1.
- Le code source ne permet pas, à lui seul, de certifier l'état de production de Cloudflare ou les droits D1.

## Décision

La 2.4.3 est une candidate de correction fonctionnelle. Ne la présenter comme livraison validée qu'après succès de la CI complète, vérification des archives et recette réelle licence/Cloud. Ne pas fusionner dans `main` sans autorisation.
