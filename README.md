# Site de Devus Technologies

Site qui présente les applications et les jeux de l'entreprise : <https://devus-technologies.github.io>.
Il est construit avec [Jekyll](https://jekyllrb.com) et hébergé sur GitHub Pages. Il est en anglais et en français.

## Lancer en local

Il faut Ruby (avec [RubyInstaller](https://rubyinstaller.org) sur Windows) et Jekyll 3.10 :

```powershell
gem install jekyll -v 3.10.0
gem install webrick
```

Puis, depuis ce dossier :

```powershell
jekyll serve --livereload
```

Ouvre <http://localhost:4000>. La page se recharge à chaque modification. `Ctrl+C` arrête le serveur.

- Après une modification de `_config.yml`, relance la commande.
- Si le port 4000 est déjà pris, ajoute `--port 4001`.
- Ouvrir `index.html` directement dans le navigateur ne marche pas : les pages ont besoin de Jekyll.

## Publier

GitHub Pages reconstruit le site après un push sur `main`. Le résultat est en ligne au bout de quelques minutes.

```powershell
git add .
git commit -m "Describe the change"
git push
```

## Organisation

| Chemin | Contenu |
| --- | --- |
| `index.html` | Accueil, avec une carte par application |
| `<application>/` | Page de l'application, avec ses sous-pages `privacy/`, `terms/`, etc. |
| `legal/` | Mentions légales communes |
| `_layouts/default.html` | En-tête, pied de page, balises de partage et choix de la langue |
| `assets/style.css` | Tout le style du site |
| `assets/brand/` | Logo, icônes, polices et image de partage de l'entreprise |
| `assets/<application>/` | Icône et images de chaque application |
| `app-ads.txt` | Déclaration AdMob, à garder à la racine |
| `.gdignore` | Demande à l'éditeur Godot d'ignorer ce dossier |

## Ajouter une application

1. Mets son icône dans `assets/<application>/icon-512.png`.
2. Crée `<application>/index.html`. Le plus simple est de partir de `front-push/index.html`.
3. Crée sa politique de confidentialité dans `<application>/privacy/index.md`, et ses conditions dans
   `<application>/terms/index.html`. Ajoute `<application>/delete-account/index.html` si elle garde des données en ligne.
4. Copie une carte dans `index.html`.
5. Complète `legal/index.html` : éditeur, conditions, services tiers et licences.

## Langues

- **Pages `.html` :** chaque texte existe deux fois, dans un bloc `data-l="en"` et un bloc `data-l="fr"`. Modifie
  toujours les deux. La page suit la langue du navigateur, puis le choix du visiteur.
- **Pages `.md` :** les deux langues se suivent sur la même page. La partie française a l'ancre `#fr`.

## Style

Le site suit l'identité « Prompt » de l'entreprise, jamais le style d'un de ses jeux. Le look d'un jeu reste dans ses images.

| Couleur | Code | Usage |
| --- | --- | --- |
| Graphite | `#15171C` | Fond sombre, texte sur fond clair |
| Ardoise | `#2A2E37` | Cartes sur fond sombre |
| Papier | `#F5F6F2` | Fond clair |
| Vert console | `#0B7F55` | Accent sur fond clair |
| Menthe | `#3EF0A6` | Accent sur fond sombre, jamais en texte sur fond clair |

- Les couleurs sont des variables en haut de `assets/style.css`. Utilise-les plutôt que des codes en dur.
- Vérifie chaque changement en mode clair, en mode sombre et sur mobile.
- La police est Nunito (SIL Open Font License 1.1), servie par le site.
