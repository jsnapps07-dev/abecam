# ABECAM Gestion — version web (Supabase)

Dossier prêt à publier : aucun outil de compilation, uniquement des fichiers statiques.

```
index.html  style.css  app.js  data.js  config.js  supabase.min.js  icon.svg  manifest.webmanifest
```

`config.js` contient l'adresse du projet Supabase `collectif-dev` et sa clé **publique** (publishable). Elle est faite pour être visible. Ne mettez jamais de clé `service_role` ou `secret` dans ce dossier.

## 1. Réglages Supabase (une seule fois, dans le tableau de bord)

1. **Authentication → Sign In / Providers → Email** : désactiver « Allow new users to sign up » (personne ne doit pouvoir créer un compte seul).
2. **Authentication → URL Configuration** : mettre l'adresse du site publié dans « Site URL » et l'ajouter aux « Redirect URLs » (nécessaire pour les liens « mot de passe oublié » et d'invitation).
3. **Authentication → Users → Add user → Create new user** : créer le premier compte avec e-mail + mot de passe, case « Auto Confirm User » cochée. (Les e-mails d'invitation de Supabase sont limités à quelques-uns par heure : pour les premiers comptes, préférez cette méthode.)

## 2. Donner un rôle à un compte

Sans rôle, un compte peut se connecter mais ne voit rien. Dans **SQL Editor**, exécuter :

```sql
-- 1er administrateur
select abecam_private.donner_acces('vous@exemple.com', 'admin');

-- trésorier
select abecam_private.donner_acces('tresorier@exemple.com', 'tresorier');

-- responsable de village (id du village : v-agouahin, v-arraguie, v-attobrou, v-boguie, v-mberie, v-seguie, v-yadio, v-moutcho)
select abecam_private.donner_acces('resp@exemple.com', 'responsable', 'v-arraguie');

-- simple membre (id de la fiche membre, ex. m005)
select abecam_private.donner_acces('membre@exemple.com', 'membre', null, 'm005');
```

| Rôle | Peut |
|---|---|
| admin | tout |
| tresorier | cotisations (tous villages), membres, contrôle des données ; lecture du reste |
| responsable | cotisations de son village, réunions ; lecture annuaire et villages |
| membre | lecture de l'annuaire, des villages et des réunions |

Ces droits sont appliqués par la base elle-même (RLS), pas seulement par l'interface.

## 3. Publier le dossier

- **Netlify** : aller sur https://app.netlify.com/drop et glisser le dossier.
- **Vercel** : `vercel --prod` depuis le dossier (framework : « Other »).
- **GitHub Pages** : mettre les fichiers dans un dépôt, puis Settings → Pages.

Sur téléphone : ouvrir le site puis « Ajouter à l'écran d'accueil » pour l'avoir comme une application.

## 4. À savoir

- Photos : bucket privé `abecam-photos`, 1 Mo maximum par image (JPG/PNG/WebP). L'application les recadre en portrait 480×600.
- Positions à confirmer sur la carte : **Agouahin** et **Yadio** (marqueur en pointillé). L'administrateur peut les corriger depuis Villages → Gérer.
- Cotisation mensuelle par défaut : 2 000 FCFA (modifiable dans Compte, administrateur).
- Les tables sont préfixées `abecam_` dans le projet `collectif-dev`, à côté de celles de l'autre application, qui n'ont pas été modifiées.

## Nouveautés : présence et assistance

- **Réunions** : liste de présence Présent / Excusé / Absent par membre, totaux par village, bouton « Tous présents », impression de la feuille (avec colonne signature) et export CSV.
- **Assistance** (mariages, naissances, hospitalisations, décès) : un événement avec bénéficiaire, date, contribution par membre, suivi de qui a versé, total collecté / reste / montant remis, export CSV.
  - Administrateur et Trésorier : création, modification, saisie des contributions.
  - Responsable de village : saisie des contributions de son village.
  - Membre : consultation et sa propre contribution.
- Aucune modification de configuration : la base Supabase est déjà à jour. Il suffit de republier le dossier sur Netlify.

## Nouveautés : suivi, rappels et paramètres

- **Suivi** (administrateur, trésorier, responsable pour son village) :
  - état des comptes par village (à jour, partiel, impayé, attendu, collecté, reste, taux), avec impression et export CSV ;
  - rappels de cotisation : liste des membres en retard pour le mois affiché, avec boutons WhatsApp et SMS qui ouvrent le message déjà rédigé, et bouton Copier.
- **Paramètres** (administrateur) :
  - nom, cotisation mensuelle, devise, indicatif téléphonique ;
  - modèle du message de rappel ({nom} {mois} {montant} {association}) ;
  - contribution d'assistance par défaut pour chaque type d'événement ;
  - comptes et rôles : attribuer ou retirer un rôle sans SQL. Un compte se crée toujours dans Supabase (Authentication, Users, Add user) puis reçoit son rôle ici. Le dernier administrateur ne peut pas être retiré.

## Nouveauté : paiement des cotisations par mobile money

- Menu **Payer** (tous les rôles) : numéros d'encaissement Orange Money, MTN MoMo, Moov Money et Wave, avec bouton Copier, et le mode d'emploi.
- Le membre (ou son responsable, ou le trésorier) touche « Déclarer un paiement » : membre, mois, nature, montant, moyen de paiement et **référence de la transaction**.
- Le trésorier ou l'administrateur voit la liste « À valider » : **Valider** ajoute automatiquement le montant à la cotisation du membre ; **Refuser** demande un motif visible par le déclarant.
- Une même référence de transaction ne peut pas être déclarée deux fois. Une déclaration validée ne peut plus être modifiée.
- Réglages (administrateur, menu Paramètres) : numéros d'encaissement et consigne affichée aux membres.
- Pour qu'un membre déclare lui-même, son compte doit être relié à sa fiche : Paramètres, Comptes et rôles, rôle « Membre », puis choisir la fiche.
- Il s'agit d'un paiement manuel avec validation : l'appli ne débite rien et n'est pas reliée aux opérateurs.

## Paiement des assistances par mobile money

- Dans la fiche d'une assistance en cours, le bouton **Payer par mobile money** ouvre la déclaration avec l'événement déjà choisi et la contribution par membre en montant par défaut. On peut aussi choisir « Assistance : … » dans le champ « Objet du paiement » du menu Payer.
- Même circuit que les cotisations : déclaration avec référence, puis validation ou refus par le trésorier. À la validation, le montant s'ajoute à la contribution du membre dans la collecte de l'assistance.
- Le bénéficiaire ne contribue pas à sa propre assistance, et on ne peut pas déclarer pour une assistance clôturée.

## Gestion des comptes (Paramètres → Comptes et rôles)

L'administrateur peut créer un compte, modifier l'e-mail, le mot de passe et le rôle, ou supprimer un compte, sans passer par Supabase.
Cela repose sur la fonction serveur `abecam-comptes` (Supabase Edge Function, déjà déployée) : la clé secrète reste côté serveur, jamais dans le site.
- **Nouveau compte** : e-mail, mot de passe provisoire (bouton « Générer »), rôle. Une fiche « Identifiants » s'affiche avec un bouton de copie.
- **Modifier** : e-mail, nouveau mot de passe (facultatif), rôle, village (responsable), fiche membre (membre).
- **Supprimer** : impossible pour votre propre compte et pour le dernier administrateur.
Fichiers à mettre à jour sur GitHub : `app.js`, `data.js`, `LISEZ-MOI.md`.
