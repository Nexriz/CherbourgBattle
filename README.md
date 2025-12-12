# Cherbourg Battle

## Présentation

Cherbourg Battle est un projet universtaire concu pour la matière d'IoT-Docker. Le projet consiste à recréer le fameux jeu de société de la "Bataille Navale" mais avec du matériel Arduino et en temps réel, il sera possible pour la V1 de jouer contre une IA avec un système de niveaux (Facile, Moyen, Difficile, Impossible). De plus, vous pourrez lancer une simulation IA contre IA pourvoir quel technique l'IA utilise-t'elle afin de gagner.

## Matériel Arduino nécessaire 

Pour jouer à **Cherbourg Battle**, du matériel arduino vous sera demandé, munissez vous de : 
- 1 Bouton Poussoir
- 2 Encodeurs Rotatif (KY-040)
- 1 Câble USB
- 1 Carte Arduino Uno
- 1 Résistance
- 12 Fils électrique
- 1 Platine d'expérimentation

## Prérequis d'installation

Commencez par tout d'abord cloner le projet via le clonage que propose GitLab ou les commandes suivantes:
```
git clone https://www-apps.univ-lehavre.fr/forge/dc242374/cherbourgbattle.git
```
Rentrez vos identifiant GitLab, le projet sera ainsi clonez dans votre dossier courant (dossier ou vous avez taper la commande).

Après avoir cloner, vous aurez besoin de Docker afin de créer les conteneurs nécessaire pour l'installation suivez les lien vers la documentation de votre OS(Windows, Linux, Mac).

- [Windows Documentation Installation Docker](https://docs.docker.com/desktop/setup/install/windows-install/)

- [Linux Documentation Installation Docker](https://docs.docker.com/engine/install/)

- [Mac Documentation Installation Docker](https://docs.docker.com/desktop/setup/install/mac-install/)

Une fois l'installation de Docker faite sur votre machine. Ouvrez dans votre IDE le projet et tapez dans le terminal :
```
sudo docker compose up --build
```
Après avoir lancer cette commande, les conteneurs téléchargeront les images nécessaires pour le projet il vous suffit ensuite de faire :
```
sudo docker compose up
```
Ceci lancera la base de donnée, le backend et le frontend. Si vous voulez supprimer les conteneurs après avoir quitté le serveur, utiliser :
```
sudo docker compose down -v
```

Le serveur se lancera sur localhost et le port **5173** :
- [localhost:5173](http://localhost:5173/)

Pour jouer il vous sera demander d'installer l'IDE d'arduino trouvable :
- [Arduino IDE installation](https://www.arduino.cc/en/software/)

Ouvez le fichier **potentio_move.ino** dans le dossier ``./arduino/potentio_move/`` et uploader le code dans votre carte Arduino.

# Comment Jouer ?

Le jeu se jouera à l'aide des 2 encodeurs afin de se déplacer sur la grille dans l'axe X et Y, le bouton poussoir permettra de tirer sur la case actuelle. Toute les règles de la bataille navale sont expliquée sur la page des Règles.

## ⚡ Installation Arduino

Voici le schéma arduino nécessaire pour jouer à Cherbourg battle :
![Figure 1 : Schéma Arduino]("public/arduino.png")


## 📷Visuel de Jeu

Visuel d'une partie :

![Figure 1 : Visualisation]("public/exemple_visuel.png")


## 📄 Licence

Ce projet est sous licence MIT.
Ce projet est distribué sous la licence publique générale GNU v3.0. 
Toute modification ou distribution doit rester open-source sous cette même licence.

Voir le fichier [LICENSE](LICENSE) pour plus de détails.

## 📈 Status du projet

Le projet à compléter sa phase V1. Dans la phase V2, nous essayerons de faire en sorte d'ajouter l'option de jouer Joueur VS Joueur.
