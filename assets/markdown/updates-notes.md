# Tic-Tac-Toe - Morpion

## 🇫🇷 Notes de mise à jour

### ⚙️ NOUVELLE VERSION : Version 3.4.1 : On corrige TOUS !!! (30/11/2026)

#### C'est quoi les nouveautés ? 👀

Aujourd'hui, il n'y aura pas de liste qui présente les différentes corrections, car elles sont nombreuses et peut être regroupées dans un seul et même point. __Cette mise à jour corrige tous les bugs présents dans le projet Morpion, et ceux depuis plusieurs versions.__ Que ce soit des bugs mineures ou majeures, elles sont toutes corrigées dans cette version. Aucune nouvelle fonctionnalité n'est ajoutée, mais elle est très importante pour assurer une expérience de jeu et de navigation plus fluide et sans problèmes. Pour la prochaine mise à jour, la liste fera son retour et la nouvelle mise à jour pourrait être une grande mise à jour 👀.

__AMUSEZ-VOUS BIEN SUR LE MORPION !__

---

## 🇺🇸 Update Notes

### ⚙️ NEW VERSION: Version 3.4.1: We fix ALL !!! (2026/11/30)

#### What's new? 👀

Today, there will be no list presenting the different fixes, as they are numerous and can be grouped into a single point. __This update fixes all the bugs present in the Tic-Tac-Toe project, and those from several versions.__ Whether they are minor or major bugs, they are all fixed in this version. No new features are added, but it is very important to ensure a smoother and trouble-free gaming and browsing experience. For the next update, the list will return and the new update could be a big update 👀.

__HAVE FUN ON TIC-TAC-TOE!__

---
---

---
---

🇫🇷 Notes de mise à jour
⚙️ NOUVELLE VERSION : Version 3.4.0 : LES DIFFICULTÉS SONT ENFIN LÀ (pas partout en tout cas...) 🥳 (05/10/2026) !!!

Vous avez bien vu et lu, une nouvelle version du projet Morpion est sortie ! Et elle apporte une nouvelle fonctionnalité qui normalement aurait du venir beaucoup plutôt que prévu, mais maintenant elle est disponible pour un mode en particulier. Il servira de test, puis viendra dans d'autres modes. Cette mise à jour vient aussi corriger d'énormes bugs présent depuis un certain temps, qui existe depuis plusieurs versions qui n'a pas été corrigé, et refait l'organisation du fichier de notes de mise à jour dans sa globalité. Mais du coup…

C'est quoi les nouveautés ? 👀
🟢 La nouveauté de la mise à jour
__LE CHOIX DE LA DIFFICULTÉ__ est __ENFIN DISPONIBLE__ dans le projet Morpion 🥳 !!! Il viendra plus tard pour les autres modes dans une prochaine mise à jour. Vous aurez le choix entre trois difficultés : __FACILE__, __MOYEN__ et __IMPOSSIBLE__. Il est pour l'instant __disponible uniquement pour le mode JOUEUR VS IA__.
🔴 Les points majeurs
- Correction d'un bug dans le fichier `tictactoe.js` qui faisait que les symboles X, O des cases gagnantes dans la partie précédente s'affichaient dans la mauvaise couleur, au lieu de la couleur du texte, ce qui n'était pas cohérent avec le reste du design et manquait de contrôle visuel.
- Correction d'un bug dans le fichier `vsIA.js` où les utilisateurs pouvaient cliquer autant de fois sur le bouton "Recommencer" dans un délai très court, ce qui pouvait entraîner des comportements inattendus au niveau de l'IA, notamment une logique des cases de la grille cassée.
- Ajout d'un timer pour la partie contre l'IA, permettant de bloquer les clics de l'utilisateur pendant le tour de l'IA.
- Autres corrections et améliorations apportées dans la globalité des fichiers JavaScript au projet.
- Correction de design des grilles dans `tictactoc.css`, `5x5.css` et `vsIA.css` : l'arrière-plan des grilles de jeu recouvraient et coloraient les cases et bordures où les symboles étaient placés. Et coloraient aussi les cases où les symboles ne sont pas placés quand les parties se terminent. Maintenant les grilles sont plus visuellement cohérentes et intuitives.
- Ajout de choix de difficulté pour les parties contre l'IA dans `vsIA-*.html`, permettant de sélectionner un niveau de difficulté (facile, moyen, difficile) qui affecte la logique de l'IA.
- Ajout du design pour l'affichage principale et les affichages mobiles des choix de difficulté pour les parties contre l'IA dans `vsIA.css`.
🟠 Les points mineurs
- Correction d'un bug dans le fichier `vsIA.js` où les clics de l'IA pouvaient être en double, enregistrés pour une prochaine partie, et que les joueurs pouvait joueur deux fois en un tour, ce qui amenait à des comportements inattendus de l'IA.
- Amélioration de la sécurité du cache dans `netlify.toml` en remettant à niveau les fichiers CSS, les fichiers JS, etc.
- Modification et remise à niveau de la CSP qui bloquait le chargement de fichiers externes et des fichiers recevant des modifications, notamment `site.webmanifest`, les fichiers CSS, les fichiers JS, etc.
- Amélioration de la logique de l'IA `5x5_Player.js` qui faisait que l'IA ne réfléchissait pas correctement pour placer ses symboles sur la grille.
- Amélioration de la logique de l'IA `IA_Player.js` qui faisait qu'elle était imbattable et prévisible dans toutes les situations, ce qui devenait frustrant pour les joueurs.
- Correction du chemin dans `site.webmanifest` pour pointer vers les bons fichiers d'images pour les icônes de l'application.
🟡 Les points d'améliorations / finitions / détails
- Nouveau agencement du markdown `updates-notes.md`. Maintenant les notes de mise à jour du projet sont classés dans quatre points de couleur (🟢, 🔴, 🟠, 🟡), respectivement : la nouveauté de la mise à jour, les points majeures (Les points majeurs), les points mineurs (les points mineurs) et les points d'améliorations (les points d'améliorations).
- Correction de la syntaxe pour la barre de status des iPhones : `<meta name="mobile-web-app-status-bar-style" content="default">` -> `<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">`.
- Correction de la syntaxe pour les aria-label pour la grille de jeu : `role="grid"` -> `role="group"`.
- Correction de la syntaxe HTML au niveau des icônes sociales dans les pied-de-page des pages HTML.
- Meilleure cohérence des aria-label dans le fichier `index.html` qui provoquait une incohérence dans ce qui est affiché.
- Suppression du rôle `role="button"` dans les aria-label dans le fichier `index.html`.
- Ajout d'une règle `:focus-visible` pour les utilisateurs qui utilisent uniquement un clavier pour naviguer.
- Mise à jour de la librairie Font Awesome (l'ancienne version 6.7.2 vers la nouvelle version 7.3.1) et ajout d'une couche de sécurité SRI.
- Création du dossier `assets/fonts` pour stocker les polices Outfit localement.
- Meilleur traitement et utilisation de la police Outfit dans le projet. La police n'est plus importée depuis une URL Google externe, mais est maintenant intégrée localement dans le projet.
- Ajout de la balise `<link>` pour charger le fichier CSS `variables.css` localement.
- Meilleur gestion des imports CSS, de la police Outfit dans le projet.
- Erreur de texte dans le fichier `5x5-fr.js` corrigée : "Tire au sort" -> "Tirage au sort".
- Erreur de texte dans l'aria-label `vsIA-fr.html` corrigée : "Tire au sort" -> "Tirage au sort".
- Erreur de texte dans le fichier `vsIA-en.js` corrigée : "Start the game" -> "Draw a symbol".
- Erreur de texte dans le fichier `vsIA-es.js` corrigée : "Dibujar símbolo" -> "Sorteo".
- Erreur de texte dans l'aria-label `vsIA-es.html` corrigée : "Dibujar símbolo" -> "Sorteo".
- Erreur de texte dans le fichier `5x5-*.js` corrigée : "au moins c'est pas l'IA qui a gagné" en une phrase plus spécifique par rapport à l'adversaire choisi.
- Erreur de texte dans le fichier `5x5-es.js` corrigée : "Sorteo…" -> "Empate…".
- Erreur de syntaxes dans tous les fichiers JavaScript et HTML corrigées.
- Mélange de registre dans les versions espagnoles corrigé.
- Mélange de balises HTML dans les pages des jeux corrigé : `<b><p>…</p></b>` -> `<p>…</p>`.
- Mélange de balises HTML dans une grande partie des pages webs contenant des icônes sociales corrigé : `<i><a>…</a></i>` -> `<a><i>…</i></a>`.
- Ajout d'une aria-label `aria-hidden="true"` pour les icônes sociales, permettant aux lecteurs d'écran de les ignorer.
- Date mise à jour dans `sitemap.xml`.
- Certaines règles dans le fichier `netlify.toml` ont été optimisées et supprimées car elles ne sont pas nécessaires dans le cadre du projet.
- Simplification du fichier `.gitignore`.
- Simplification du fichier `robots.txt`.
- Mise à jour de la version du projet 3.3.1 vers 3.4.0.

🇺🇸 Release Notes
⚙️ NEW VERSION: Version 3.4.0: THE DIFFICULTIES ARE FINALLY THERE (not everywhere anyway...) 🥳 (2026/05/10) !!!
You saw and read it, a new version of the Morpion project has been released! And it brings a new feature that normally should have come a lot rather than expected, but now it is available for a particular mode. It will serve as a test, then come in other modes. This update also corrects huge bugs that have been around for some time, which have existed in several versions since then, and reorganizes the entire release notes file. But then...
What's new? 👀
🟢 The update's novelty
__THE CHOICE OF DIFFICULTY__ is __FINALLY AVAILABLE__ in the Tic-Tac-Toe project 🥳 !!! It will come later for the others modes in a future update.You will have to choose between three difficulty levels: __EASY__, __MEDIUM__, and __IMPOSSIBLE__. For now, it is only __available in the PLAYER VS AI.__
🔴 Majors points
- Fixed a bug in the file `tictactoe.js` that made the winning symbols (X, O) display in the wrong color, instead of the text color, which was inconsistent with the rest of the design and lacked visual control.
- Fixed a bug in the `vsIA.js` file where users could click the "Restart the game" button so many times within a very short timeframe, which could lead to unexpected AI behaviors including broken grid cell logic.
- Added a timer for the game against AI, allowing you to block user clicks during the AI turn.
- Other corrections and improvements made to the project’s entire JavaScript files.
- Fixed the design of the grids in `tictactoc.css`, `5x5.css` and `vsIA.css`: the background of the game grids covered and colored the squares and borders where the symbols were placed. And also colored the boxes where the symbols are not placed when the games end. Now the grids are more visually coherent and intuitive.
- Added difficulty choices for AI games in `vsIA-*. html`, allowing you to select a difficulty level (easy, medium, difficult) that affects the AI logic.
- Added design for the main display and mobile displays of difficulty choices for AI games in `vsIA.css`.
🟠 Minor points
- Fixed a bug in the `vsIA.js` file where AI clicks could be duplicated, saved for an upcoming game, and players could play twice in one round, leading to unexpected AI behaviors.
- Improved cache security in `netlify.toml` by upgrading CSS files, JS files, etc.
- Modification and upgrade of the CSP that blocked external files from loading and files receiving modifications, including `site.webmanifest`, CSS files, JS files, etc.
- Improvement of the AI logic `5x5_Player.js` which caused the AI to not reflect correctly when placing its symbols on the grid.
- Improved the AI logic `IA_Player.js` which made it unbeatable and predictable in all situations, making it frustrating for players.
- Fixed the path in `site.webmanifest` to point to the correct image files for the app icons.
🟡 The improvement points / finishes / details
- New markdown layout `updates-notes.md`. Now the project's release notes are sorted into four color points (🟢, 🔴, 🟠, 🟡), respectively: the novelty of the update, the major points (The major points), the minor points (The minor points) and the improvement points (The improvement points).
- Syntax fix for iPhone status bar: `<meta name="mobile-web-app-status-bar-style" content="default">` -> `<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">`.
- Correction of the syntax for aria-label for the game grid: `role="grid"` -> `role="group"`.
- Correction of HTML syntax at the level of social icons in the footers of HTML pages.
- Better consistency of the aria-label in the `index.html` file, which caused an inconsistency in what is displayed.
- Removing the role `role="button"` from aria-label in the `index.html`file.
- Added a `:focus-visible` rule for users who only use a keyboard to navigate.
- Update of the Font Awesome library (from the old version 6.7.2 to the new version 7.3.1) and addition of a SRI security layer.
- Creating the `assets/fonts` folder to store Outfit fonts locally.
- Better processing and use of the Outfit font in the project. The font is no longer imported from an external Google URL, but is now integrated locally in the project.
- Adding the `<link>` tag to load the CSS `variables.css` file locally.
- Better management of CSS imports, of the Outfit font in the project.
- Better management of CSS imports, of the Outfit font in the project.
- Text error in the file `5x5-fr.js` corrected: "Draw lots" -> "Draw lots".
- Text error in the aria-label `vsIA-fr.html` corrected: "Draw lots" -> "Draw lots".
- Text error in the file `vsIA-en.js` fixed: "Start the game" -> "Draw a symbol".
- Text error in the file `vsIA-es.js` corrected: "Dibujar" -> "Sorteo".
- Text error in the aria-label `vsIA-es.html` corrected: "Dibujar" -> "Sorteo".
- Text error in file `5x5-*. js` corrected: "at least it's not the AI that won" in a more specific sentence compared to the chosen opponent.
- Text error in the file `5x5-es.js` corrected: "Sorteo..." -> "Empate...".
- Syntax error in all corrected JavaScript and HTML files.
- Registry mix in the Spanish versions corrected.
- Fixed HTML tag mix in game pages: `<b><p>…</p></b>` -> `<p>…</p>`.
- Mixing of HTML tags in most web pages containing social icons corrected: `<i><a>…</a></i>` -> `<a><i>…</i></a>`.
- Added an aria-label `aria-hidden="true"` for social icons, allowing screen readers to ignore them.
- Updated date in `sitemap.xml`.
- Some rules in the `netlify.toml` file were optimized and deleted because they are not needed for the project.
- Simplification of the `.gitignore` file.
- Simplification of the `robots.txt` file.
- Update from project version 3.3.1 to 3.4.0.

🇫🇷 Notes de mise à jour
⚙️ NOUVELLE VERSION : Version 3.3.1 : Bugs mineures corrigés (18/08/2026)
Petit retour pour annoncer la sortie de la version 3.3.1 du projet Morpion. Cette mise à jour mineure corrige quelques bugs mineures et améliore la stabilité du projet. Il n'y a pas de nouvelles fonctionnalités ajoutées dans cette version, mais elle est importante pour assurer une expérience de jeu plus fluide et sans problèmes. Mais du coup...
C'est quoi les nouveautés ? 👀
- Bug corrigé dans le fichier `vsIA-fr.js` : le listener `restartBtn` était placé dans la boucle `cells.forEach`, ce qui pouvait causer des soucis de performance et des répétitions du listener `restartBtn` inutiles.
- Erreur grammaticale dans le fichier `tictactoe-fr.js` est maintenant corrigé
- Des règles ont été ajoutées dans les fichiers `tictactoe.css`, `vsIA.css` et `5x5.css`, respectivement pour les utilisateurs de claviers et pour le côté interactif des cases de la grille
- Version 3.3.0 mise à jour vers la version 3.3.1

🇺🇸 Release Notes
⚙️ NEW VERSION: Version 3.3.1: Minor bugs fixed (2026/08/18)
Welcome back to announce the release of version 3.3.1 of the Morpion project. This minor update fixes some minor bugs and improves the project stability. There are no new features added in this version, but it is important to ensure a smoother and trouble-free gaming experience. But then...
What's new? 👀

- Bug fixed in the `vsIA-fr.js` file: the `restartBtn` listener was placed in the `cells.forEach` loop, which could cause performance issues and unnecessary repetitions of the `restartBtn` listener.
- Grammatical error in the `tictactoe-fr.js` file is now fixed
- Rules have been added in the `tictactoe.css`, `vsIA.css`, and `5x5.css` files, respectively for keyboard users and for the interactive side of the grid cells
- Version 3.3.0 updated to version 3.3.1

🇫🇷 Notes de mise à jour
⚙️ NOUVELLE VERSION : Version 3.3.0 : Le pied-de-page se refait une beauté 💅 ! (03/07/2026)
Petit mot avant de commencer la notes de cette mise à jour. Depuis un certain moment, si vous regardez les dates des mises à jour majeures et importantes, je prends de plus en plus de temps. En réalité, ce manque de temps et cette envie de continuer à développer le projet se dissipent, ce qui ralonge le temps pour chaque mise à jour (et franchement ça en devient un peu énervant 😠). Quand je dis "cette envie", je parle du fait qu'au commencement, je me suis têtu pendant plusieurs semaines de développer des modes de jeu et des fonctionnalités supplémentaires autant que je pouvais. Mais le problème c'est que je ne pouvais pas continuer à développer le projet autant que je le souhaitais.
Je ne pense pas que le projet va être abandonné, loin de là, mais je pense que le projet va rester dans cette version 3.3.0 très longtemps. J'espère pas trop longtemps mais ça prendra le temps que ça prendra. Il sera toujours jouable mais sans aucune garantie de mise à jour future. Peut-être que d'autres projets webs ou applications verront le jour et en vrai, je ne dirai pas non, mais le projet Morpion va rester en suspens d'actualisation.
Après cette demi mauvaise nouvelle, il est temps de dire peut-être pour la dernière fois…
C'est quoi les nouveautés ? 👀

- Le pied-de-page a une nouvelle apparence dans la majorité des pages webs du projet (les pages `404.html`, `index.html` et `homepage.html` ne sont pas concernées par ces changements), elle accueille un accès rapide à mes réseaux sociaux tels que GitHub, LinkedIn et Twitter (X) (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Le CSS a aussi subi le changement pour être en raccord avec le changement de design du pied-de-page (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Quelques résolutions de bugs d'affichage et autres dans l'ensemble du projet (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Version 3.2.2 mise à jour vers la version 3.3.0.

🇺🇸 Release Notes
⚙️ NEW VERSION: Version 3.3.0: The footer is getting a makeover 💅! (2026/07/03)
A quick word before starting the notes for this update. For some time now, if you look at the dates of major and important updates, I have been taking more and more time. In reality, this lack of time and the desire to continue developing the project are dissipating, which is slowing down the time for each update (and honestly it's getting a bit annoying 😠). When I say "this desire", I'm talking about the fact that at first, I stubbornly tried for several weeks to develop additional game modes and features as much as I could. But the problem is that I couldn’t continue to develop the project as much as I wanted.
I don’t think the project will be abandoned, far from it, but I think that the project will stay in this 3.3.0 version for a very long time. I hope not too long, but it will take as long as it takes. It will still be playable but with no guarantee of future updates. Maybe other web projects or applications will be created and in real life, I won’t say no, but the Morpion project will remain pending for updates.
After this half bad news, it's time to say maybe for the last time...
What's new ? 👀

- The footer has a new appearance in most of the project's web pages (the `404.html`, `index.html` and `homepage.html` pages are not affected by these changes). It provides quick access to my social networks such as GitHub, LinkedIn, and Twitter (X). (_Change also applied in the French and Spanish versions_).
- The CSS has also been changed to match the change in footer design (_Change applied also in the French and Spanish versions_).
- Some display bug fixes and other improvements in the project (_Change also applied in the French and Spanish versions_).
- Version 3.2.2 updated to version 3.3.0.

🇫🇷 Notes de mise à jour
⚙️ NOUVELLE VERSION : Version 3.2.2 : Encore et toujours des améliorations✍️ (2026/06/06)
C'est quoi les nouveautés ? 👀

- Certaines pages n'ayant pas bénéficié de mise à jour des versions précedentes du projet, elles ont été corrigées pour garantir une cohérence accrue par rapport aux autres pages du projet (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Les titres des pages des deux premiers modes de jeu (`tictactoe.html` et `vsIA.html`) ont été mis à jour pour être plus explicites et cohérents par rapport à la page `choice-modes.html` (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Améliorations apportées aux pages `tictactoe.html` et `vsIA.html` (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Améliorations apportées aux feuilles de style `tictactoe.css` et `vsIA.css` (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Mise à jour de la version 3.2.1 vers la version 3.2.2.

🇺🇸 Release Notes
⚙️ NEW VERSION: Version 3.2.2: More and more improvements ✍️ (06/06/2026)
What's new ? 👀

- Some pages were not updated in the previous versions of the project, so they have been corrected to ensure greater consistency with other pages in the project (_Change also applied in the French and Spanish versions_).
- The page titles for the first two game modes (`tictactoe.html` and `vsIA.html` ) have been updated to be more explicit and consistent with the `choice-modes.html` page (_Change also applied in the French and Spanish versions_).
- Page improvements `tictactoe.html` and `vsIA.html` (_Change also applied in the French and Spanish versions_).
- Improvements to the `tictactoe.css` and `vsIA.css` stylesheets (_Change also applied in the French and Spanish versions_).
- Updated from version 3.2.1 to version 3.2.2.

🇫🇷 Notes de mise à jour
⚙️ NOUVELLE VERSION : Version 3.2.1 : Toutes petites corrections, rien de plus 👀 (04/06/2026)
C'est quoi les nouveautés ? 👀

- Divers corrections dans les fichiers JS pour éviter les comportements inattendus et les bugs, notamment dans `tictactoe.js` et `vsIA.js` (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Aux vus des modifications apportées dans `netlify.toml`, les éléments inline CSS et JS sont désormais supprimés.
- Ajouts de nouvelles mesures de sécurité dans le fichier `netlify.toml` pour renforcer la protection du site contre les attaques potentielles, d'éviter les injections de code malveillant, les CSS et les JS inline, etc.
- Divers corrections dans les autres fichiers du projet (`sitemap.xml`, `site.webmanifest`) pour corriger des erreurs mineures et améliorer la cohérence du projet.
- Mise à jour de la version de 3.2.0 à 3.2.1

🇺🇸 Release Notes
⚙️ NEW VERSION: Version 3.2.1: All small corrections, nothing more 👀 (2026/06/04)
What's new? 👀

- Various fixes in the JS files to prevent unexpected behaviors and bugs, notably in `tictactoe.js` and `vsIA.js` (_Change also applied in the French and Spanish versions_).
- In view of the modifications made in `netlify.toml`, the inline CSS and JS elements are now removed.
- Additions of new security measures in the `netlify.toml` file to enhance the protection of the site against potential attacks, to avoid malicious code injections, inline CSS and JS, etc.
- Various fixes in the other project files (`sitemap.xml`, `site.webmanifest`) to correct minor errors and improve the consistency of the project.
- Updated from version 3.2.0 to version 3.2.1

🇺🇸 Release Notes
⚙️ NEW VERSION: Version 3.2.0: The update that will make you like this: 🤯 (2026/05/19)
That's it, the new version is finally out! But why does it have the name Version 3.2.0? Lots of new features have been integrated in this version; first the 3.0.0 beta that was released only brought the 5x5 mode, and secondly the improvements made in the 3.1.0 version, which should have been released earlier than expected. This version is here to correct, repair, improve and add features to the project in full. But as a result...
What's new? 👀
On the HTML side

- The new game mode "Morpion XL" or "Morpion 5x5" is now available in its English and Spanish versions, with their respective JavaScript files.
- Rewriting certain paragraphs on most of the site's pages, notably `index.html`, `homepage.html`, `download.html`, `choice-modes.html`, `rules.html`, `tictactoe.html` and `vsIA.html` (_Change also applied in the French and Spanish versions_).
- The accessibility button "Go to content" present in most of the site's pages has had a text change, which becomes "Main content" to better match the idea of viewing the main content of a page. (_Change also applied in the French and Spanish versions_).
- The navigation link "Return to homepage" also had a text change, becoming "Homepage" to be clearer, more accessible, and shorter in the navigation bar. (_Change also applied in the French and Spanish versions_).
- Same thing for the navigation link "Resources" which has been changed to "Download" to be much clearer in which part of the site the user can find the project elements (_Change also applied in the French and Spanish versions_).
- The pages `choice-modes.html` and `rules.html` receive a new section that hosts the new "Morpion 5x5" game mode, respectively a new box for the 5x5 mode and a section with a detailed explanation of the rules.
- Some links in the Spanish version of the pages `download.html` and `vsIA.html` leading to English pages instead of Spanish ones have been corrected.
- A new navigation bar is being introduced in `rules.html`, allowing users to navigate more easily between the three different game modes (_Change also applied in the French and Spanish versions_).
- A "Back to top" button has been added to `rules.html` to allow users to quickly return to the top of the page. (_Change also applied in the French and Spanish versions_).
- The accessibility button "Go to content" for `rules.html` has been removed to make room for the new navigation bar that allows you to navigate between game modes. (_Change also applied in the French and Spanish versions_).
- The download button "Get the elements" for `download.html` also had a text change to "Download the folder" related to that of the main navigation bar. (_Change also applied in the French and Spanish versions_).
- All translations of all pages, for the English and Spanish versions, have been updated to [Reverso](https://www.reverso.net/), so no more fraudulent translations from Google Translate.

On the CSS side

- New CSS animations created for the accessibility buttons found on most web pages, the download button in `download.html`, game mode choices in `choice-modes.html`, `tictactoe.html`, `5x5.html` and `vsIA.html`, the main navigation bar on all pages, the navigation bar in game modes `rules.html`, certain images in `homepage.html`, other buttons in `index.html` and the error page `404.html`.
- The page `5x5.html` is now suitable for mobile and tablet display.
- All font sizes and some image sizes have been adjusted for better readability on mobile devices, tablets, desktop screens and more.
- All web pages, except `index.html` and other unspecified elements, will adopt the left-text alignment design to better match the appearance of the site’s `tictactoe.html`, `5x5.html` and `vsIA.html` game pages.

On the JavaScript side

- The date present in all web pages gets a small improvement, so that every time a page is loaded, the date is automatically updated to match today's date, in `MM/YYYY` format, and is necessarily displayed in capital letters. (_Change also applied in the French and Spanish versions_).
- `tictactoe.js` and `vsIA.js` have been modified/corrected in a few minor ways.
- The AI logic has been slightly improved to prevent crashes and unexpected behaviors, more precisely in the AI logic for the 3x3 Morpion.
- All emojis have been replaced by their unicode equivalents to avoid display issues on different browsers and operating systems, and to better match the choices made for emojis in HTML pages.

On the other files side

- All images with visual artifacts have been reworked to improve their quality and visibility on different platforms.
- The icons for tabs (Favicons) have been replaced by the new image versions.
- The `sitemap.xml` file has been updated to include the three new pages.
- The `.gitignore` file has been updated.
- The `download` folder has been updated to include new versions of downloadable files.
- Version 3.0.0 (beta) updated to version 3.2.0.

🇫🇷 Notes de mise à jour
⚙️ NOUVELLE VERSION : Version 3.2.0 : La mise à jour qui va vous rendre comme ça : 🤯 (19/05/2026)
Ça y est, la nouvelle version est enfin sortie ! Mais pourquoi elle porte le nom Version 3.2.0 ? Pleins de nouveautés ont été intégrées dans cette version ; premièrement la 3.0.0 bêta qui est sortie a uniquement apporté le mode 5x5, et deuxièmement les améliorations apportées dans la version 3.1.0, qui aurait du sortir plus tôt que prévu. Cette version est là pour corriger, réparer, améliorer et ajouter des fonctionnalités au projet en long et en large. Mais du coup...
C'est quoi les nouveautés ? 👀
Du côté de HTML

- Le nouveau mode de jeu "Morpion XL" ou "Morpion 5x5" est maintenant disponible dans sa version anglaise et espagnole, avec leurs fichiers JavaScript respectifs.
- Réécriture de certains paragraphes dans la plupart des pages du site, notamment `index.html`, `homepage.html`, `download.html`, `choice-modes.html`, `rules.html`, `tictactoe.html` et `vsIA.html` (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Le bouton d'accessibilité "Aller au contenu" présent dans la majorité des pages du site a eu un changement de texte, qui devient "Contenu principal" pour mieux correspondre à l'idée de voir le contenu principal d'une page (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Le lien de navigation "Revenir à l'accueil" a également eu un changement de texte, devenant "Accueil" pour être plus clair, plus accessible et plus court dans la barre de navigation (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Même chose pour le lien de navigation "Ressources" qui a été modifié pour "Téléchargement" pour être beaucoup plus clair dans quelle partie du site l'utilisateur peut trouver les éléments du projet (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Les pages `choice-modes.html` et `rules.html` reçoivent une nouvelle section qui accueille le nouveau mode de jeu "Morpion 5x5", respectivement une nouvelle case pour le mode 5x5 et une section présentant une explication détaillée des règles.
- Certains liens dans la version espagnole des pages `download.html` et `vsIA.html`, amenant vers les pages anglaises du site au lieu de celles en espagnol ont été corrigés.
- Une nouvelle barre de navigation fait son apparition dans `rules.html`, permettant aux utilisateurs de naviguer plus facilement entre les trois différentes modes de jeu (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Le bouton d'accessibilité "Aller au contenu" pour `rules.html` a été supprimé pour laisser place à la nouvelle barre de navigation permettant de naviguer entre les modes de jeu (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Un bouton "Revenir en haut de la page" a été ajouté pour `rules.html` afin de permettre aux utilisateurs de revenir en haut de la page rapidement (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Le bouton de téléchargement "Obtenir les éléments" pour `download.html` a aussi eu un changement de texte pour "Télécharger le dossier" en lien avec celui de la barre de navigation principale (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Toutes les traductions de toutes les pages, pour les versions anglaise et espagnole, sont passées à la traduction de [Reverso](https://www.reverso.net/), donc fini les traductions frauduleuses de Google Translate.

Du côté de CSS

- De nouvelles animations CSS créées pour les boutons d'accessibilité présent dans la majorité des pages webs, du bouton de téléchargement dans `download.html`, de choix de mode de jeu dans `choice-modes.html`, `tictactoe.html`, `5x5.html` et `vsIA.html`, de la barre de navigation principale dans toutes les pages, de la barre de navigation des modes de jeu `rules.html`, de certains images dans `homepage.html`, des autres boutons dans `index.html` et de la page d'erreur `404.html`.
- La page `5x5.html` est maintenant adaptée pour un affichage mobile et tablette.
- Toutes les tailles de police et certaines tailles d'images ont été ajustées pour une meilleure lisibilité sur les appareils mobiles, tablettes, écrans de bureau et plus.
- Toutes les pages webs, sauf `index.html` et d'autres éléments non spécifiés, adopteront le design d'alignement de texte à gauche pour mieux correspondre à l'apparence des pages jeux `tictactoe.html`, `5x5.html` et `vsIA.html` du site.

Du côté de JavaScript

- La date présent dans toutes les pages webs obtient une petite amélioration qui fait qu'à chaque chargement de page, la date est mise à jour automatiquement pour correspondre à la date du jour, au format `MM/AAAA` et s'affiche obligatoirement en capitales (_Changement appliqué aussi dans les versions anglaise et espagnole_).
- Quelques légères modifications / corrections ont été apportées dans `tictactoe.js` et `vsIA.js`.
- La logique IA a été légèrement améliorée pour éviter les crashs et les comportements inattendus, plus précisement dans la logique de l'IA pour le Morpion 3x3.
- Tous les emojis ont été remplacés par leurs équivalents unicode pour éviter les problèmes d'affichage sur les différents navigateurs et systèmes d'exploitation, et pour mieux correspondre aux choix faite pour les emojis dans les pages HTML.

Du côté des autres fichiers

- Toutes les images présentant des artefacts visuels ont été retravaillées pour améliorer leur qualité et leur visibilité sur les différentes plateformes.
- Les icônes pour les onglets (Favicons) ont été remplacées par les nouvelles versions d'images.
- Le fichier `sitemap.xml` a été mis à jour pour inclure les trois nouvelles pages.
- Le fichier `.gitignore` a été mis à jour.
- Le dossier `download` a été mis à jour pour inclure les nouvelles versions des fichiers téléchargeables.
- Version 3.0.0 (bêta) mise à jour vers la version 3.2.0.

🇺🇸 Release Notes
⚙️ NEW VERSION: Version 3.0.0 (beta): 5v5 mode is FINALLY here… and that's it 😐 (2026/05/05)

Well, this update is quite unusual because while the new game mode (5v5 Tic-Tac-Toe) has officially arrived, let's just say that's about it ☹️
The reason why this update is coming out as is, and especially, in beta? I took too long to make it 💀.
The new mode is only available in French, but don't worry, the next one will be full of all kinds of optimizations 😎

🇫🇷 Notes de mise à jour
⚙️ NOUVELLE VERSION : Version 3.0.0 (bêta) : Le mode 5x5 est ENFIN arrivé… et c'est tout 😐 (05/05/2026)

Bon, cette mise à jour est très particulière puisque certes, le nouveau mode de jeu (Morpion 5x5) est arrivé officiellement, mais disons que c'est un peu près tout ☹️
La raison de pourquoi cette mise à jour arrive tel que et surtout, sort en bêta ? : j'ai pris trop de temps à le faire 💀.
Le nouveau mode est disponible uniquement en français, mais pour la prochaine, ne vous inquiétez pas, elle va être remplie d'optimisation en tout genre 😎

🇺🇸 Release Notes
⚙️ NEW VERSION: Version 2.1.1: Fixes and improvements… basically: not much… (April 24, 2026)
An update that brings very few changes but is nonetheless welcome, since it fixes quite a few bugs, also includes improvements, fixes, etc., etc., you know the drill. But so…
What's new? 👀

- The SVG images downloaded and implemented in the project are now replaced by the popular Font Awesome CDN link, allowing you to get icons for free without paying extra 😏. This change has been implemented for now on the SVG images of the `homepage.html` pages. We'll see if other icons will also be affected.
- `download.html` no longer contains SVG images, for the reason explained above ⬆️
- The `download` folder no longer contains SVG images.
- The "Go to __Get the elements__" button on the `download.html` pages has been removed to "allow users to discover the web elements I created myself 🤩"
- Small change to the date: the date is now handled by JavaScript to compensate for the removal of the "Go to Get Items" button.
- The `download.html` page has had its SVG elements removed; the project now uses the Font Awesome CDN link.
- `download.css` and `animation.js` have been simplified to align with the changes made to `download.html`.
- Emojis are now present in the JavaScript files. `vsIA.js` has been replaced with encoding codes to avoid display errors on platforms other than macOS (Yes, the project was done on a Mac 🤓)
- Added the `aria-hidden` attribute, which was missing from the `vsIA.html` pages
- A `variable.css` file was created to improve the simplicity of the other CSS files
- Various improvements and fixes across all files
- Site version updated from 2.1.0 to 2.1.1

🇫🇷 Notes de mise à jour
⚙️ NOUVELLE VERSION : Version 2.1.1 : Correctifs et améliorations… en gros : pas grand-chose… (24/04/2026)

Une mise à jour qui apporte très peu de changement mais qui fait plaisir, puisqu'il corrige pas mal d'erreurs, il apporte aussi des améliorations, des correctifs, etc et etc, bref vous connaissez la chanson. Mais du coup…
C'est quoi les nouveautés ? 👀

- Les images au format SVG, téléchagées et implémentées dans le projet est maintenant remplacée par le fameux lien CDN Font Awesome permettant d'obtenir des icônes gratuitement et sans payer en plus 😏. Ce changement a été fait pour l'instant sur les images SVG des pages `homepage.html`, à voir si d'autres icônes auront aussi ce changement
- `download.html` ne possède plus les images SVG, pour la raison qui est juste au-dessus ⬆️
- Le dossier `download` ne possède plus les images SVG
- Le bouton "Aller sur __Obtenir les éléments__" des pages `download.html` a été supprimé pour "laisser découvrir les éléments webs créés de mes propres mains 🤩"
- Petite modification de la date : la date est maintenant géré par du JavaScript pour compenser la suppression du bouton « Aller sur Obtenir les éléments »
- La page `download.html` s’est vu supprimée les éléments SVG le projet utilise maintenant le lien CDN de Font Awesome
- `download.css` et `animation.js` s'est vu simplifiés pour être en lien avec les modifications apportés dans `download.html`
- Les emojis présents dans les fichiers JavaScript `vsIA.js` s’est vu remplacé par les codes d’encodages pour éviter les erreurs d’affichages autres que sur MacOS (Oui le projet s’est fait sur Mac 🤓)
- Ajout de l’attribut `aria-hidden` qui manquait dans les pages `vsIA.hmtl`
- Fichier `variable.css` créé pour améliorer la simplicité des autres fichiers CSS
- Diverses améliorations et corrections sur l’ensemble des fichiers présents
- Version du site 2.1.0 vers 2.1.1

🇺🇸 Updates notes
⚙️ NEW VERSION: Version 2.1.0: Shall we improve everything? Yes! 🙂‍↕️(2026/04/13)
A huge number of fixes and changes have been made in this major new update to the Tic-Tac-Toe project. Whether it's visual improvements, gameplay, the removal of unnecessary features, or even web-related issues, everything has been thoroughly reviewed 🔍. So yes, it's all well and good to say all that, but…
What's new? 👀

- The CSS was the biggest (and most time-consuming 😮‍💨) part of this update: it was simplified as much as possible without breaking the core design. Responsive design has seen more improvements than before, notably the font size, which now scales to fit the window size, rewritten for better readability, and improved design elements like the navigation bar. All these changes are present in all CSS files.
- The `rules.html` page and its associated CSS received slightly different treatment, in addition to the CSS changes: 1) The display style of the images used as alignment examples had been problematic for some time; the display style has now been changed and is more suitable for the page and subsequent sections. 2) The text is no longer centered but left-aligned; this is normal and intended. This page is only being tested to ensure greater consistency with the design of the game pages `tictactoe.html` and `vsIA.html` (it might be implemented on the others 🤷).
- The button that allowed random selection of an X or O symbol during a game or within `tictactoe.html` and `vsIA.html` has been removed due to space constraints and because it wasn't particularly useful for Tic-Tac-Toe games.
- Removing the button means simplified JavaScript! `tictactoe.js` and `vsIA.js` have had fewer lines of code removed due to the button being deleted as mentioned above, which also improves the readability and consistency of the file.
- The text section of the site has undergone a major rewrite in the `homepage.html` and `rules.html` pages.
- The text section of the site has undergone a minor rewrite in the `tictactoe.html`, `vsIA.html`, and `download.html` pages.
- Some links located in the `<head>` tag in all HTML files except the `404.html` page, which were breaking Google's indexing, including in `sitemap.xml`, are resolved in version 2.1.0.
- Significant text changes have been made to the `README.md` and `credits.md` files to better align with the 2.0.0 update.
- Update of the version from 2.0.0 to 2.1.0

🇫🇷 Notes de mise à jour
⚙️ NOUVELLE VERSION : Version 2.1.0 : On améliore le tout ? Oui ! 🙂‍↕️ (13/04/2026)
Énormément de correctifs et de modifications ont été faites dans cette nouvelle mise à jour majeure du projet Morpion. Que ça soit visuel, pratique, du superflus supprimés ou même encore lié au web, tous y sont passés à la loupe 🔍. Alors oui, c'est bien beau de dire tout ça mais…
C'est quoi les nouveautés ? 👀

- Le CSS a été le plus gros (et le plus long 😮‍💨) dans cette MAJ : elle a été simplifié le plus possible sans casser le design de base, le responsive a eu plus d'améliorations qu'auparavant, notamment la taille des caractères qui s'agrandit ou rétrécit par rapport à la taille de la fenêtre, réécrite pour une compréhension de qualité, des design améliorés comme la barre de navigation, et d'autres. Toutes ces modifications sont présents dans la totalité des fichiers CSS
- La page `rules.html` et son CSS lié ont eu un traitement un peu différent, en plus de ce qui a été fait pour le CSS : de 1) le style d'affichage des images servant d'exemples d'alignement a eu quelque soucis depuis un certain temps, maintenant le style d'affichage a changé et est plus adapté pour la page et pour la suite. De 2) le texte n'est plus centré mais aligné à gauche; c'est normal et c'est même prévu. Uniquement pour cette page, elle sert de test pour être plus cohérent par rapport au design des pages de jeu `tictactoe.html` et `vsIA.html` (peut-être que ça sera sur les autres 🤷)
- Le bouton qui permettait de rechoisir alétoirement un symbole X ou O, pendant une partie ou  dans `ticactoe.html` et `vsIA.html` sont supprimés pour des raisons d'emcombrements et que ce bouton n'a pas de grande utilité pour les parties de Morpion
- Qui dit bouton supprimé, dit JavaScript simplifié ! `tictactoe.js` et `vsIA.js` ont connus des lignes de codes en moins en lien du bouton supprimé dit au point ci-dessus, ce qui permet aussi à une meilleure lisibité et cohérence du fichier
- La partie texte du site a eu une réécriture majeure dans les pages `homepage.html` et `rules.html`
- La partie texte du site a eu une réécriture mineure dans les pages `tictactoe.html`, `vsIA.html` et `download.html`
- Certains liens, situés dans la balise `<head>` dans tous les fichiers HTML sauf la page `404.html` cassaient la recherche d'indexation de Google, y compris dans `sitemap.xml` sont résolus dans la 2.1.0
- Énormes modifications du texte ont eu lieu dans les fichiers `README.md` et `credits.md` pour mieux coller à la MAJ 2.0.0
- Mise à jour de la version de 2.0.0 à 2.1.0

🇺🇸 Updates notes
⚙️ NEW VERSION: Version 2.0.0: Hello AI, goodbye SCSS, new language, and a major spring cleaning! (2026/04/02)
It's here! The most important update to the Morpion project has finally arrived! This update brings a ton of new features, listed below, including bug fixes (as usual), the end of support for a particular programming language, and a language no one could have imagined 🤨. But so…
What's new? 👀

- SCSS, previously used for this project due to its better compatibility across all browsers, will no longer be in the project starting with this version: two reasons why SCSS will be "obsolete"; 1) Modern browsers no longer need specific properties to display a grid. 2) Bugs will be easier to fix and will be addressed directly in the CSS if needed.
- The design of some pages has been reworked to be visually cleaner.
- Responsiveness has been improved for most web pages, but further improvements are planned for future updates.
- Some long-standing, unnecessary properties have been removed, but further improvements are planned for future updates.
- Interaction bugs on the "__Go to Get Items__" and "__Go to Content__" buttons in the `download.html` and `rules.html` pages have been fixed.
- A bug where the fourth image (the image showing an example of a draw) in `rules.html`, which was shrinking relative to the window, has been fixed.
- New language added: Spanish! All web pages in this project will be available in Spanish starting with version 2.0.0 because… why not 🤷
- The `vsIA.html` page has been added, which will serve as the new game mode, with CSS file, JS file and Tic-Tac-Toe AI
- A property has been added to the `<meta>` tag that relates to the Twitter share link (X) in most HTML files.
- Several HTML tag corrections have been made in most files to comply with SEO and semantic standards.
- Several text modifications (for the new game mode), tags, and minor and major corrections have been made, particularly in the `rules.html`, `homepage.html`, `choice-modes.html`, `404.html`, and other HTML files.
- A major bug that impacted the gameplay experience in `tictactoe.html`, preventing players from replaying, has now been fixed.
- Regarding `tictactoc.html`, some interaction logic and text have been updated. Rewritten, non-essential text has been reviewed and corrected to improve clarity and understanding during Tic-Tac-Toe games, but further improvements are planned for future updates.
- The `config.yml` file no longer exists because the project is now hosted on Netlify.
- The `.gitignore` file has been modified to exclude more non-essential project files.
- The `site.webmanifest` file has been modified to correct an icon path error and to include the Spanish translation of Tic-Tac-Toe.
- The `sitemap.xml` file has been modified to add the Spanish links for Tic-Tac-Toe.
- Updated from version 1.4.0 to version 2.0.0

🇫🇷 Notes des mise à jour
⚙️ NOUVELLE VERSION : Version 2.0.0 : Bonjour l'IA, fini le SCSS, nouvelle langue et grand ménage de printemps ! (02/04/2026)
Ça y est, la mise à jour la plus importante du projet Morpion est enfin arrivé ! Cette MAJ apporte énormément de nouveautés listés juste en-dessous comme des bugs corrigés (comme d'habitude), une fin d'utilisation d'un langage de programmation en particulier et une langue que personne n'aurait pu imaginer 🤨. Mais du coup…
C'est quoi les nouveautés ? 👀

- Le SCSS, autrefois utilisé pour ce projet en raison d'une meilleure compatibilité pour tous les navigateurs, ne sera plus dans le projet à partir de cette version : deux raisons qui ont fait que SCSS sera "obsolète"; 1) Les navigateurs modernes n'ont plus besoin des propriétés spécifiques pour afficher une grille, 2) Les bugs seront plus faciles à régler et sera fait directement dans le CSS en cas de soucis
- Le design de certaines pages ont été refaits pour être plus "propres" visuellement
- Le responsive pour la majorité des pages webs ont été améliorés, mais d'autres améliorations seront prévus pour des MAJ futures
- Certaines propriétés inutiles présents depuis un bon moment ont été supprimés, mais d'autres améliorations seront prévues pour des MAJ futures
- Les bugs d'interactions sur les boutons "__Aller sur Obtenir les éléments__" et "__Aller au contenu__" dans les pages respectives `download.html` et `rules.html` ont été corrigés
- Un bug sur la quatrième image (l'image qui montre un exemple de match nul) dans `rules.html` qui rétrécissait par rapport à la fenêtre a été corrigé
- Nouvelle langue ajoutée : l'espagnol ! Toutes les pages webs présents dans ce projet sera à partir de la version 2.0.0 disponibles en espagnole parce que… pourquoi pas 🤷
- La page `vsIA.html` ajouté qui fera office du nouveau mode de jeu, avec lui son CSS, son JS et l'IA du Morpion
- Ajout d'une propriété de la balise `<meta>` qui concerne le lien de partage pour Twitter (X) dans la majorité des fichiers HTML
- Quelques corrections de balises HTML dans la plupart des fichiers pour être dans les normes SEO et sémantiques
- Quelques modifications des textes (pour le nouveau mode de jeu), balises, corrections mineures et majeures ont été apportés, notamment dans les fichiers `rules.html`, `homepage.html`, `choice-modes.html`, `404.html` et dans les autres fichiers HTML
- Un bug majeur qui impactait l'expérience jeu dans `tictactoe.html` dans lequel on ne pouvait plus rejouer est maintenant corrigé
- Concernant `tictactoc.html` les quelques logiques d'intéractions, textes réécrits, textes non essentiels, ont été revues et corrigés pour apporter une meilleure clarté et compréhension pendant les parties de Morpion, mais d'autres améliorations seront prévus pour des MAJ futures
- Le fichier `config.yml` n'existe plus pour la raison que le projet est maintenant hébergé sur Netlify
- Le fichier `.gitignore` a été modifié pour exclure plus de fichiers non essentiels au projet
- Le fichier `site.webmanifest` a été modifié pour corriger une erreur de chemin des icônes et pour accueillir la traduction espagnole du Morpion
- Le fichier `sitemap.xml` a été modifié pour ajouter les liens espagnoles du Morpion
- Mise à jour de la version de 1.4.0 à 2.0.0

🇺🇸 Update Notes
⚙️ NEW VERSION: Version 1.4.0 : Goodbye GitHub Pages, Hello Netlify! (2026/03/13)
Since the beginning of the project (since version 1.0.0 in general), GitHub Pages has served as the hosting for the site, which is also, by the way, a personal project for me. However, after several months of use, I decided to migrate the site to Netlify for several reasons, including to benefit from better performance, greater flexibility, and additional features that Netlify offers compared to GitHub Pages. This migration was carried out with care to ensure a smooth transition and minimize disruptions for users of the site. But so...
What's new 👀?

- __Major new feature: The site is now hosted on Netlify, offering better performance, greater flexibility, and additional features compared to GitHub Pages.__
- Updated __ALL__ site links to match the new Netlify domain, ensuring that all links work correctly and redirect to the correct pages.
- Updated links in the `README.md` file to reflect the change in hosting and provide up-to-date information about the project.
- Updated from version 1.3.0 to version 1.4.0.

🇫🇷 Notes des mise à jour
⚙️ NOUVELLE VERSION : Version 1.4.0 : Fini GitHub Pages, Bonjour Netlify 👋🏽 (13/03/2026)
Depuis le début du projet (depuis la version 1.0.0 en gros), GitHub Pages a servi d'hébergement pour le site qui est aussi, par ailleurs, un projet personnel pour moi. Cependant, après plusieurs mois d'utilisation, j'ai décidé de migrer le site vers Netlify pour plusieurs raisons, notamment pour bénéficier de meilleures performances, d'une plus grande flexibilité et de fonctionnalités supplémentaires que Netlify offre par rapport à GitHub Pages. Cette migration a été effectuée avec soin pour assurer une transition en douceur et minimiser les interruptions pour les utilisateurs du site. Mais du coup…
C'est quoi les nouveautés 👀 ?

- __La nouveauté majeure : Le site est désormais hébergé sur Netlify, offrant de meilleures performances, une plus grande flexibilité et des fonctionnalités supplémentaires par rapport à GitHub Pages.__
- Mise à jour de __TOUS__ les liens du site pour correspondre au nouveau domaine Netlify, assurant ainsi que tous les liens fonctionnent correctement et redirigent vers les bonnes pages.
- Mise à jour des liens du fichier `README.md` pour refléter le changement d'hébergement et fournir des informations à jour sur le projet.
- Mise à jour de la version de 1.3.0 à 1.4.0.

🇺🇸 Update Notes
⚙️ NEW VERSION: Version 1.3.0 : The site is FINALLY ADAPTIVE 🥳 ! + Big bugs fixed (2026/03/10)
The site is now responsive, which means it adapts to all types of screens, whether on a computer, tablet, large screens or smartphone. You can now enjoy the site wherever you are and on any device! But so...
What's new 👀?

- __The major new feature: A 100% adaptive site, whether you're on a computer, tablet or smartphone, the site adapts to your screen for an optimal experience.__
- Slight design modifications in `homepage.scss` to better fit the design of the previous version.
- The "Not available" buttons of the `choice-modes-en.html` site now have a "not-allowed" cursor to indicate that they are not clickable.
- Additions of some styles in `404.scss` for more readable and better organized sections.
- `animation.js` received a fairly significant upgrade in connection with the new features added in version 1.3.0.
- From version 1.3.0, updates will carry version names to better differentiate and understand the different updates of the site.
- The `robots.txt` file is updated for the umpteenth time to prevent search engines from correctly indexing the site's web pages.
- The `sitemap.xml` file has been updated to help search engines index the site's pages more efficiently.
- Semantic error where the `<footer>` tag was nested in the `<main>` tag corrected for better accessibility and compliance with HTML standards. This bug was present in the `choice-modes-en.html` file.
- A better description of images and alternative texts in the `download-en.html` and `rules-en.html` files to better fit screen readers and improve the accessibility of the site.
- Accessibility additions for screen readers and keyboard navigation in the `rules-en.html` file.
- Added accessibility for the background of the `aria-hidden` site, for more safety so that it is not selected by the screen reader or keyboard navigation.
- Additions and corrections of `<meta>` and `<link>` tags in the HTML files for better natural referencing (SEO) optimization and better compatibility with browsers and search engines.
- Accessibility additions in all buttons of the site where these buttons lacked accessibility for screen readers and keyboard navigation.
- Slight changes in HTML tags for better semantics and accessibility of the site.
- Small translation error corrected for the `aria-label` of LinkedIn in the `homepage-en.html` page.
- A new section has been added in the `404.html` page.
- Better accessibility for game buttons and in the entire game grid of the `tictactoe-en.html` page.
- More or less important corrections in the style sheets.
- More or less important corrections in the HTML files.
- Updated from version 1.2.1 to 1.3.0.

🇫🇷 Notes des mise à jour
⚙️ NOUVELLE VERSION : Version 1.3.0 : Le site est ENFIN RESPONSIVE 🥳 ! + Gros bugs corrigés (10/03/2026)
Ça y est, c'est arrivé ! Le site est désormais responsive, ce qui signifie qu'il s'adapte à tous les types d'écrans, que ce soit sur ordinateur, tablette, grands écrans ou smartphone. Vous pouvez désormais profiter du site où que vous soyez et sur n'importe quel appareil ! Mais du coup…
C'est quoi les nouveautés 👀 ?

- __La nouveauté majeure : Un site 100% adaptatif, que vous soyez sur un ordinateur, une tablette ou un smartphone, le site s'adapte à votre écran pour une expérience optimale.__
- Légères modifications du design dans `homepage.scss` pour mieux coller au design de la version précédente.
- Les boutons "Non disponible" du site `choice-modes-fr.html` ont maintenant un curseur "not-allowed" pour indiquer qu'ils ne sont pas cliquables.
- Ajouts de quelques styles dans `404.scss` pour des sections plus lisibles et mieux organisées.
- `animation.js` a reçu une mise à niveau assez importante en lien des nouveautés ajoutés dans la version 1.3.0.
- À partir de la version 1.3.0, les mises à jour porteront des noms de versions pour mieux différencier et comprendre les différentes mises à jour du site.
- Le fichier `robots.txt` est pour la énième fois mis à jour pour éviter que les moteurs de recherche n'indexent pas correctement les pages webs du site.
- Le fichier `sitemap.xml` a été mis à jour pour aider les moteurs de recherche à indexer les pages du site de manière plus efficace.
- Erreur de sémantique où la balise `<footer>` était imbriqué dans la balise `<main>` corrigé pour une meilleure accessibilité et conformité aux normes HTML. Ce bug était présent dans le fichier `choice-modes-fr.html`.
- Une meilleure description des images et des textes alternatifs dans les fichiers `download-fr.html` et `rules-fr.html` pour mieux coller aux lecteurs d'écrans et améliorer l'accessibilité du site.
- Ajouts d'accessibilités pour les lecteurs d'écrans et les navigations par claviers dans le fichier `rules-fr.html`.
- Ajout d’une accessibilité pour l’arrière-plan du site `aria-hidden`, pour plus de sûreté pour qu’elle ne soit pas sélectionnée par le lecteur d’écran ou la navigation par clavier.
- Ajouts et corrections des balises `<meta>` et `<link>` dans les fichiers HTML pour une meilleure optimisation du référencement naturel (SEO) et une meilleure compatibilité avec les navigateurs et les moteurs de recherche.
- Ajouts d'accessibilités dans l'ensemble des boutons du site où ces boutons manquaient d'accessibilité pour les lecteurs d'écrans et les navigations par claviers.
- Légèrs changements de balises HTML pour une meilleure sémantique et accessibilité du site.
- Petit erreur de traduction corrigés pour le `aria-label` de LinkedIn dans la page `homepage-en.html`.
- Une nouvelle section a été ajoutée dans la page `404.html`.
- Meilleure accessibilité au niveau des boutons de jeu et dans l’ensemble de la grille de jeu de la page `tictactoe-fr.html`.
- Corrections plus ou moins importantes dans les feuilles de styles.
- Corrections plus ou moins importantes dans les fichiers HTML.
- Version mise à jour de la version 1.2.1 vers 1.3.0.

🇺🇸 Update Notes
⚙️ NEW VERSION: Version 1.2.1 (2026/02/27)
What's new 👀?

- Canonical links have been corrected in the HTML files. Previously, they pointed to HTML files without the domain name, which could cause problems for search engines.
- The `<meta http-equiv="X-UA-Compatible" content="ie=edge" />` tag has been removed from the HTML files, as this tag is obsolete and no longer required by modern browsers.
- The `<decoding=async>` tag has been changed to `<decoding=sync>` for all images on the site to improve image loading performance and prevent display issues.
- Minor spelling corrections have been made to the French pages of the site.
- Translation errors in the `download-en.html` page for image alt text have been corrected.
- Several minor corrections have been made to the HTML files.
- The `404.html` file contained a link to the potentially broken language choice page, this link has been corrected to redirect properly to the `index.html` page. The same applies to the `tictactoe-en.html` page.
- New layout of the `updates-notes.md` file for improved readability and direct display of site updates.
- `robots.txt` has been updated to prevent search engines from correctly indexing the site's web pages.
- New `sitemap.xml` file to help search engines index the site's pages more efficiently.
- `credits.md` has been updated to include English language options and additions regarding the rights to use site assets.
- `color.md` is now available in English.
- Updated from version 1.2.0 to 1.2.1.

🇫🇷 Notes des mise à jour
⚙️ NOUVELLE VERSION : Version 1.2.1 (03/03/2026)
C'est quoi les nouveautés 👀 ?

- Les liens "canonical" ont été corrigés dans les fichiers HTML, autrefois ils pointaient vers des fichiers HTML sans le nom de domaine, ce qui pouvait poser des problèmes pour les moteurs de recherche.
- Suppresison de `<meta http-equiv="X-UA-Compatible" content="ie=edge" />` dans les fichiers HTML, car cette balise est obsolète et n'est plus nécessaire pour les navigateurs modernes.
- Changement de la balise `<decoding=async>` en `<decoding=sync>` pour toutes les images du site, afin d'améliorer les performances de chargement des images et éviter les problèmes d'affichage.
- Corrections d'orthographe mineures dans les pages françaises du site.
- Erreurs de traductions dans la page `download-en.html` pour les textes alternatifs des images corrigés.
- Quelques corrections mineures dans les fichiers HTML.
- Le fichier `404.html` contenait un lien vers la page des choix de langues potentiellement cassé, ce lien a été corrigé pour rediriger correctement vers la page `index.html`. Idem pour la page `tictactoe-fr.html`.
- Nouvelle agencement du fichier `updates-notes.md` pour une meilleure lisibilité et un affichage directe des mises à jour du site.
- `robots.txt` a été mis à jour pour éviter que les moteurs de recherche indexent correctement les pages webs du site.
- Nouveau fichier `sitemap.xml` pour aider les moteurs de recherche à indexer les pages du site de manière plus efficace.
- `credits.md` a été mis à jour pour une disponibilité en anglais et des ajouts pour les droits d'utilisations des assets du site.
- `color.md` est désormais disponible en anglais.
- Mise à jour de la version 1.2.0 vers 1.2.1.

🇺🇸 Update Notes
⚙️ NEW VERSION: Version 1.2.0 (2026/02/27)
HTML Files

1. For `index.html`, minor corrections to the file, particularly on the choice of available languages, to better fit screen readers and HTML semantics,
2. Minors corrections in some of the HTML files,
3. Updated the version number from 1.1.1 to 1.2.0.

CSS3 Files (SCSS)

1. For `index.scss`, light reworks on the design of the choices of available languages, allowing better readability and more easily adding other available languages in the next updates,
2. For `homepage.scss`, light layouts of some elements and HTML design for better readability,
3. For `download.scss`, additions and corrections of features for screen readers and keyboard navigation,
4. Minor corrections in the SCSS files.

JavaScript Files

1. For `animation.js`, new animations for some buttons on the site, including the navigation buttons "Go to content" and "Go to Get elements",
2. Rewriting the code to better adapt to multiple HTML files,
3. For `tictactoe-en.js`, added new animations for some elements of the game.

Others Things

1. The `draft` file has been removed, as it was not used and did not add value to the site,
2. Minor corrections in the `README.md` file,
3. Minor corrections in the `site.webmanifest` file,
4. Minor additions in the `.gitignore` and `robots.txt` files,
5. `updates-notes.md` will only present new versions for better understanding.

🇫🇷 Notes des mise à jour
⚙️ NOUVELLE VERSION : Version 1.2.0 (27/02/2026)
C'est quoi les nouveautés 👀 ?
HTML

1. Pour `index.html`, petite réécriture du fichier, notamment sur le choix des langues disponibles, pour mieux coller aux lecteurs d'écrans et à la sémantique HTML,
2. Corrections mineures dans certains des fichiers HTML,
3. Version mise à jour de la version 1.1.1 vers 1.2.0.

CSS3 (SCSS)

1. Pour `index.scss`, léger retravaille sur le design des choix des langues disponibles, permettant une meilleure lisibilité et de rajouter plus facilement d'autres langues disponibles dans de prochaines mises à jour,
2. Pour `homepage.scss`, léger agencements de certains éléments et design HTML pour une meilleure lisibilté,
3. Pour `download.scss`, ajouts et correctifs de fonctionnalités pour les lecteurs d'écrans et navigations par claviers,
4. Correctifs mineurs dans les fichiers SCSS.

JavaScript

1. Pour `animation.js`, nouveaux animations pour certains boutons du site, notamment les boutons de navigations "Aller au contenu" et "Aller sur __Obtenir les éléments__",
2. Réécriture du code pour mieux s'adapter multiples fichiers HTML,
3. Pour `tictactoe-fr.html`, ajout de nouvelles animations pour certains éléments du jeu.

Autres

1. Le dossier `draft` a été supprimé, car il n'était pas utilisé et n'apportait pas de valeur ajoutée pour le site,
2. Modifications mineures dans le fichier `README.md`,
3. Modifications mineurs dans le fichier `site.webmanifest`,
4. Ajouts mineures dans les fichiers `.gitignore` et `robots.txt`,
5. `updates-notes.md` présentera uniquement les nouvelles versions pour une meilleure compréhension.

AMUSEZ-VOUS BIEN SUR LE MORPION !

🇺🇸 Update Notes
⚙️ NEW VERSION: Version 1.1.0 (2026/02/17)
What's new 👀?
HTML Files

1. Removal of unnecessary HTML elements (mainly `choice-modes-fr.html`, the others considered minor),
2. New custom HTML error page `404.html` (more in line with the site's theme),
3. Addition of some HTML elements + improved consistency between HTML files,
4. New visible feature (_but not for now…_ 😏).

CSS3 Files (SCSS)

1. Reorganization of classes and SCSS tags (organized according to the order of appearance of classes, IDs, and HTML tags),
2. Minor optimization of SCSS stylesheets,
3. Added accessibility features to reduce animation size,
4. Small addition of animation of the page `tictactoe-en.html`.

JavaScript Files

1. Removal of unnecessary JavaScript files,
2. New JavaScript file named `animation.js` (a file containing all the site's animations),
3. Separation of the Tic-Tac-Toe game logic from the animations.

Other Things

1. Minor rework of the site's images,
2. Replacement of the old assets of the `download` folder with the new assets,
3. Small addition on `robots.txt`.

⚙️ NEW VERSION: Version 1.0.1 (2026/02/12)
What's new 👀?

1. Corrected links in metadatas for sharing from other sites (Facebook, LinkedIn, etc.),
2. `updates-notes.md` is now available in English,
3. Small modifications in `README.md`.

⚙️ 1.0.0 Version (2026/02/12)
Details

1. Option to choose between two languages (French and English),
2. All web pages translated into English,
3. Compatibility only with recent browsers,
4. Basic features in `tictactoe-fr.html` (random draw, restart a game, etc.).

🇫🇷 Notes des mise à jour
⚙️ NOUVELLE VERSION : Version 1.1.0 (17/02/2026)
C'est quoi les nouveautés 👀 ?
HTML

1. Suppression d'éléments HTML superflu (Principalement dans `choice-modes-fr.html`, les autres considérées comme mineures),
2. Nouvelle page d'erreur HTML personnalisée `404.html` (plus en lien avec le thème du site),
3. Ajouts de certains éléments HTML + meilleurs cohérences entre fichiers HTML,
4. Nouvelle fonctionnalité visible (_mais pas pour tout de suite…_ 😏).

CSS3 (SCSS)

1. Réorganisation des classes + balises SCSS (organisé par rapport à l'ordre d'appararition des classes, id et balises HTML),
2. Légère optimisation des stylesheets SCSS,
3. Ajout d'une accessibilité permettant de réduire les animations,
4. Petit ajout d'animation pour la page `tictactoe-fr.html`.

JavaScript

1. Suppression des fichiers JavaScript en trop,
2. Nouveau fichier JavaScript nommée `animation.js` (fichier qui réunit toutes les animations du site),
3. Séparation de la logique du Morpion et des animations.

Autres

1. Léger retravail sur les images du site,
2. Remplacement des anciens assets du dossier `download` par les nouveaux assets,
3. Léger ajout dans `robots.txt`.

⚙️ NOUVELLE VERSION : Version 1.0.1 (12/02/2026)
C'est quoi les nouveautés 👀 ?

1. Corrections de liens dans les metadonnées permettant le partage d'autres sites (Facebook, LinkedIn, etc.),
2. `updates-notes.md` disponible en anglais,
3. Légère modifications dans `README.md`.

⚙️ Version 1.0.0 (12/02/2026)
Détails

1. Possibilités de choisir entre deux langues (Français et Anglais),
2. Pages webs toutes traduites en anglais,
3. Compatibilité uniquement avec les récents navigateurs,
4. Fonctionnalités basiques dans `tictactoe-fr.html` (tirage au sort, recommencer une partie, etc.).
