# Mada Commerce Premium 2.3 — identité et boutiques

Contrat d'acceptation :
- Garder mono-boutique / mono-utilisateur comme défaut et préserver le fonctionnement hors ligne.
- Ajouter deux réglages indépendants : Gestion multi-utilisateurs et Gestion multi-boutiques.
- Supporter les quatre combinaisons : mono/mono, multi-utilisateurs seul, multi-boutiques seul, les deux.
- En mono-boutique / multi-utilisateurs, plusieurs comptes et rôles travaillent sur la même boutique.
- En multi-boutiques, ventes, stocks et caisses sont cloisonnés par boutique; le propriétaire dispose d'une vue consolidée.
- Associer chaque utilisateur à une ou plusieurs boutiques. Refuser par défaut tout accès non affecté.
- Ne pas présenter PIN/biométrie locale comme authentification serveur.
- Ne pas activer une option avant que le Worker et les tests de cloisonnement soient prêts.
- Le guide utilisateur doit être intégré dans l'application et accessible hors ligne.
- Préserver les données existantes; les changements de mode sont contrôlés, avec aperçu des conséquences et confirmation.

## Conditions de livraison client
1. Routes Worker d'authentification et de gestion des comptes.
2. Vérification serveur des rôles et boutiques sur toutes les routes de données.
3. Migration métier des données avec boutique principale.
4. Tests automatisés tenant-isolation, store-scope, rôles, révocation et mode hors ligne.
5. Tests de régression ventes, stock, caisse, import/export et sauvegarde.
6. Builds Android Debug et Release signés API 23 et API 29.
7. Validation manuelle d'installation et de démarrage Android.
8. Package HTML autonome, sources, manifeste et sommes SHA-256.

Aucune PWA ne fait partie du livrable. La présente note est un cahier de recette, pas une preuve d'implémentation.
