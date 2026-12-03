# Mada Commerce Premium

**Version 2.1.0** — Application de gestion commerciale pour vendeurs Facebook, configurable en produits physiques, services ou catalogue mixte.

Fonctions présentes : catalogue typé, ventes multi-lignes, stock physique, achats, trésorerie, contacts, opérations, statistiques, canaux personnalisables, mode local hors ligne, sauvegarde JSON/restauration et licence/cloud AppForge si droits confirmés. Nouveaux PIN à 4 chiffres ; anciens PIN acceptés au déverrouillage. Android WebView charge l'asset local et chiffre licenseProof/installationId via Android Keystore.

Worker : https://appforge-license-api.lalainaadclick.workers.dev  
Product ID : MADACOMMERCE (nom demandé MadaCommerce, normalisé en majuscules). Le produit doit être créé/activé dans D1 avant toute activation réelle.

Meta : mode manuel disponible sans compte développeur. Guide intégré ; OAuth, publication automatique, Messenger, Webhooks et insights ne sont pas implémentés dans cette version.

Livrables : HTML autonome, APK Debug API23/API29 et APK Release signées API23/API29. PWA exclue. Tests : node --test cloud/test/*.test.cjs. Release signée sous réserve des secrets GitHub Actions.
