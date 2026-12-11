# AppForge Cloud — Mada Commerce Premium

- Worker central : https://appforge-license-api.lalainaadclick.workers.dev
- Product ID : `MADACOMMERCE` (nom de référence demandé : `MadaCommerce`).
- Routes de licence et Cloud : `GET /v1/config`, `POST /v1/trial`, `POST /v1/activate`, `POST /v1/status`, `POST /v1/cloud/token`, `GET/PUT /v1/cloud/snapshot?resource=...`.
- Routes d'identité prévues par la branche Worker `work/mada-commerce-identity-v1-implementation` (PR `RMLala/appforg#50`) : `/v1/identity/status`, `/v1/identity/bootstrap`, `/v1/identity/login`, `/v1/identity/me`, `/v1/identity/users`, `/v1/identity/stores`, `/v1/identity/audit`, `/v1/identity/overview`.

**État de production au 9 décembre 2026 :** le service d'identité est encore en PR ouverte/non fusionnée. Les migrations D1 `0009_identity_multitenancy.sql` et `0010_identity_login_throttle.sql` doivent être appliquées après sauvegarde, puis le Worker déployé et ses routes vérifiées. Le produit `MADACOMMERCE` doit aussi être actif dans D1 pour valider l'essai, l'activation et le Cloud. Tant que ces conditions ne sont pas confirmées, l'application garde le statut bloqué/non vérifié et ne prétend pas être synchronisée.

Aucun secret serveur ni jeton Meta n'est intégré au client. Jeton Cloud en mémoire ; Android Keystore pour `licenseProof`/`installationId` ; IndexedDB sur HTML. Le PIN local ne constitue pas une authentification serveur et les données métier locales ne sont pas chiffrées au repos.
