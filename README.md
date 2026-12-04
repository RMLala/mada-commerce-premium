# Mada Commerce Premium

**Version 2.2.0** — Application de gestion commerciale pour vendeurs Facebook, configurable en produits physiques, services ou catalogue mixte.

Fonctions présentes : catalogue typé, ventes multi-lignes, stock physique, achats, trésorerie, contacts, opérations, statistiques, canaux personnalisables, mode local hors ligne, sauvegarde JSON/restauration et licence/cloud AppForge si droits confirmés. Nouveaux PIN à 4 chiffres ; anciens PIN acceptés au déverrouillage. Sur Android, déverrouillage biométrique natif si disponible, avec PIN de secours. Sauvegardes JSON facultativement chiffrées par AES-256-GCM (PBKDF2-SHA256). Android WebView charge l'asset local et chiffre licenseProof/installationId via Android Keystore.

Worker : https://appforge-license-api.lalainaadclick.workers.dev  
Product ID : MADACOMMERCE (nom demandé MadaCommerce, normalisé en majuscules). Le produit doit être créé/activé dans D1 avant toute activation réelle.

Réseaux sociaux : partage manuel uniquement depuis chaque fiche, via le menu natif Android/navigateur ou la copie du texte. Aucun compte social n’est connecté et aucune API Meta, publication automatique, lecture Messenger ou collecte de données sociales n’est utilisée.

Livrables : HTML autonome, APK Debug API23/API29, APK Release signées API23/API29 et application Windows x64 portable (.exe Electron, sans installation). PWA exclue. Tests : node --test cloud/test/*.test.cjs. Les APK Release API23/API29 sont produites et signées par CI si les secrets GitHub Actions sont présents.


## Limites fonctionnelles à connaître
- Le mode Facebook/Messenger/WhatsApp est une préparation et un partage manuels depuis l'appareil ; aucune publication automatique ni lecture Messenger n'est active.
- Le verrouillage PIN/biométrique est local à l’appareil et ne constitue pas une authentification serveur. Les données métier locales ne sont pas chiffrées au repos.
- Le cloud dépend d'une licence valide et de l'enregistrement actif du produit MADACOMMERCE dans D1.


## Navigation et guide utilisateur
- Volet latéral ouvrable depuis le bouton hamburger sur mobile, avec barre de navigation inférieure compacte (icônes vectorielles et libellés).
- Guide utilisateur intégré et détaillé : configuration, catalogue, ventes, trésorerie, sauvegardes, Cloud AppForge et partage manuel des fiches.
- Le chiffrement facultatif des sauvegardes protège le fichier exporté ; le mot de passe n’est pas stocké par l’application.


## Application Windows portable
- Lancer `Mada-Commerce-Premium-2.2.0-Windows-Portable.exe` sous Windows 10/11 64 bits. Aucun assistant d'installation n'est nécessaire.
- Les données restent locales dans le profil utilisateur Windows via le stockage persistant du navigateur embarqué, avec une origine applicative stable pour éviter de perdre le stockage lors du déplacement de l’exécutable portable. Exporter régulièrement une sauvegarde depuis Réglages.
- L'exécutable est autonome mais non signé par un certificat de signature de code ; Windows SmartScreen peut afficher un avertissement au premier lancement. Ne lancer que la version obtenue depuis le package officiel vérifié.
- L'application Electron désactive l'accès Node.js dans la page, isole le contexte et n'autorise que les liens externes HTTPS dans le navigateur par défaut.
