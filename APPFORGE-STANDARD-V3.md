# AppForge Studio — Standard transversal V3
Exigences, pas déclaration automatique de conformité.
## UX et identité
- Responsive, FR/MG, thèmes, navigation et formulaires validés.
- À propos & Support : AppForge Studio, Made in Madagascar, lalainaadclick@gmail.com, version, statut licence/cloud/sauvegarde, FAQ, diagnostic avec consentement, confidentialité et CGU.
- Ne pas afficher l'historique de versions dans À propos.
## Données et sécurité
- Offline-first ; données locales préservées en cas d'erreur Cloud.
- Cloudflare Workers + D1 pour licences et sync, conflits, quotas, révocation et reprise.
- OAuth Meta uniquement via flux officiel et backend sécurisé ; aucun secret Meta dans le client.
- Sauvegarde/restauration, chiffrement facultatif des exports, confirmation avant restauration.
- PIN et biométrie lorsqu'elle est disponible ; secrets et jetons hors HTML, APK et dépôt.
## Android et gouvernance
- APK Debug et Release signées minSdk API 23 et API 29.
- Secrets de signature uniquement dans GitHub Actions Secrets.
- HTML autonome distinct ; PWA exclue sauf demande.
- Branche dédiée, Pull Request (Pull) obligatoire, aucun commit direct sur main ; fusion uniquement après autorisation.
