# Mada Commerce Premium — Guide Facebook & Meta
Le mode manuel hors ligne reste obligatoire et indépendant de Meta : catalogue, demandes, commandes, paiements saisis, livraison et reporting local.
## État 2.1.0
Préparer les fiches et textes, utiliser Facebook/Messenger/WhatsApp comme canaux de vente saisis, partager manuellement via l'appareil. OAuth Meta, publication automatique, Messenger API, Webhooks et insights ne sont pas implémentés.
## Guide officiel
1. Ouvrir Meta for Developers avec le compte qui administrera l'application.
2. Créer une application Meta et choisir le cas d'usage adapté à la fonction visée.
3. Ajouter uniquement les produits et permissions nécessaires.
4. Configurer les URL HTTPS OAuth, domaines, politique de confidentialité et suppression des données si requis.
5. Tester avec des utilisateurs et Pages de test autorisés en mode développement.
6. Soumettre App Review et vérification d'entreprise lorsque Meta les exige.
7. Passer en mode Live uniquement après approbation et tester les permissions accordées.
8. Une future connexion Mada Commerce utilisera OAuth côté serveur ; aucun mot de passe Facebook ne sera demandé.
## Gratuité et limites
La création du compte développeur et les tests de base peuvent ne pas entraîner de frais Meta directs, selon les règles en vigueur. Les permissions avancées, la revue et l'accès aux API dépendent de Meta. Hébergement HTTPS, domaine et backend peuvent coûter. Vérifier les règles actuelles : https://developers.facebook.com/docs/
Aucun scraping, navigateur automatisé ou API non officielle.
