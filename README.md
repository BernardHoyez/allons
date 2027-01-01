# allons

Partez vers une position GPS reçue par message, avec Google Maps ou Waze.

## Installation
1. Sur le téléphone Android, ouvrez l'adresse de l'application dans **Chrome**.
2. Menu ⋮ → **Installer l'application** (ou « Ajouter à l'écran d'accueil » → Installer).
3. « allons » apparaît alors dans le menu **Partager** (cela peut prendre une minute).

## Utilisation
- **Par partage** : dans SMS, WhatsApp, courriel… sélectionnez le message → Partager → allons.
- **Par copier-coller** : copiez le message, ouvrez allons, touchez **Coller**.
- Vérifiez le point rouge sur la carte, puis touchez **Google Maps** ou **Waze**.
- S'il y a plusieurs positions, choisissez la bonne dans la liste.
- **Voix / Muet** active ou coupe les annonces. Après un partage, Android peut bloquer la première annonce.

## Formats reconnus
- `43.4595, 6.3666` et `-43.4595, -6.3666`
- `43,4595 ; 6,3666`
- `43°27'34.2"N 6°21'59.8"E`, avec ou sans espaces, O ou W pour l'ouest

Il faut au moins 3 décimales. Les liens courts (`maps.app.goo.gl`) ne contiennent pas les coordonnées et ne sont pas lus.

## En voiture (Android Auto)
Branchez le téléphone et préparez le trajet **à l'arrêt**. L'itinéraire ouvert sur le téléphone doit s'afficher sur l'écran de la voiture, mais cela dépend du véhicule et de la version d'Android Auto. Il peut falloir toucher **Démarrer** ou **Y aller**.

## Hors connexion
L'interface et la lecture des coordonnées fonctionnent sans réseau. Le fond IGN et le calcul d'itinéraire demandent une connexion (sauf cartes hors ligne dans Maps).

## Confidentialité
Aucune clé ni compte. Le message est analysé dans le téléphone. En partage, il passe dans l'adresse de la page et peut donc être transmis à l'hébergeur au chargement. La carte demande ses tuiles à l'IGN.

## Publication (GitHub Pages)
Déposez tous les fichiers à la racine d'un dépôt `allons`, puis Settings → Pages → branche `main`.
À chaque modification, augmentez `allons-cache-vN` dans `sw.js`.
