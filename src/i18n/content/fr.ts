import type { Content } from "./en";

const fr: Content = {
  games: {
    "gothic-ii-complete-classic": {
      "status": "Introduction et menus",
      "headline": "Gothic II démarre avec Vulkan et retrouve les couleurs de son introduction",
      "summary": "PPSA26050 v01.000.000 · Le chargeur résout les 1 305 imports. Vulkan utilise le shader du jeu pour aligner la couleur et la luminosité de chaque pixel.",
      "strengths": [
        "Les deux logos et la cinématique de début de partie s’affichent sans copie miniature en haut à gauche."
      ],
      "limits": [
        "Le premier dialogue avec Xardas affiche du texte sur fond sombre. La scène 3D manque et la jouabilité reste à vérifier."
      ],
      "performance": "Windows · RTX 3070 Ti · 1080p · Vulkan",
      "imageAlt": "Un groupe autour d’un feu de camp sous un grand rocher dans la cinématique d’ouverture"
    },
    "record-of-lodoss-war": {
      "status": "Playable · Completable",
      "headline": "Le jeu atteint le labyrinthe sous Vulkan après le correctif audio",
      "summary": "PPSA05347 v01.000.001 · Entre deux envois audio, le mixeur laisse le fil du jeu en attente prendre le verrou. Les verrous imbriqués restent actifs jusqu’à la dernière libération.",
      "strengths": [
        "L’écran titre, le lancement d’une partie et les déplacements de Deedlit dans la première zone ont été vérifiés."
      ],
      "limits": [
        "Le responsable du projet juge le jeu jouable jusqu’à la fin. Le test de la version de développement postérieure à la 0.3.7 porte sur la première zone."
      ],
      "performance": "Première image Vulkan · 1,46–1,92 s · 8/8 · Windows · RTX 3070 Ti · 1080p · Vulkan",
      "imageAlt": "Deedlit dans la première zone avec la barre de vie et la mini-carte"
    },
    "severed-steel": {
      "status": "Playable · Completable",
      "headline": "La fréquence d’images double presque dans le tutoriel de saut sous Vulkan",
      "summary": "PPSA05106 v01.000.000 · Continue ouvre le tutoriel de saut. La version de développement regroupe les écritures et évite les effacements répétés quand la mémoire de l’image reste intacte.",
      "strengths": [
        "L'interface du menu reste visible sur la vidéo de fond. Le choix de difficulté, l'introduction, le rechargement du premier niveau et le déplacement au clavier sont vérifiés."
      ],
      "limits": [
        "Le test couvre une scène à caméra fixe avec l’option -noraytracing. Ces changements ont rejoint la branche main après la sortie de la version 0.3.7."
      ],
      "performance": "La moyenne passe de 11,00 à 21,55 FPS. Sur une minute, les moyennes par tranche de cinq secondes vont de 20,4 à 22,0 FPS. Windows · Ryzen 7 7700 · RTX 3070 Ti · 1080p · Vulkan · 3264×1836",
      "imageAlt": "Tutoriel de saut de Severed Steel avec une bande bleue lumineuse sur le mur à escalader"
    },
    "astro-bot": {
      "status": "En jeu · graphismes améliorés · FPS faibles",
      "headline": "Flou du lieu du crash corrigé dans une comparaison au sein du même processus",
      "summary": "Les anciennes métadonnées d’effacement DCC supprimaient le résultat net du calcul avant le bloom. En activant, désactivant puis réactivant sa conservation dans une même session Vulkan, le monde devient net, flou, puis net à nouveau. Les effets et constantes de mélange restent actifs. Les 606 tests GPU/Vulkan et 18 cas sur GPU natif passent.",
      "strengths": [
        "Les effacements RG16F DCC et la protection des textures préparées corrigent des chemins de rendu communs. Les shaders et effets restent actifs.",
        "Les tests natifs de conversion, de remplacement par le CPU et les 64 configurations de réécriture complète d’image réussissent."
      ],
      "limits": [
        "Il reste 12 liaisons de stockage non résolues et environ 234,6 Mio relus depuis le GPU par image. Les lignes du profil ne montrent aucun draw/dispatch rejeté ni calcul non pris en charge. Les niveaux suivants, la justesse graphique complète et la fin du jeu ne sont pas vérifiés."
      ],
      "performance": "Dernière scène du tutoriel de déplacement : 5,33 FPS sur 30 secondes, caméra fixe et animations au repos. Aucun gain comparatif ni nouveau test de commande de déplacement. Invite de réveil DualSense : 4,77 / 4,80 / 4,67 FPS, correction activée/désactivée/activée, 30 secondes par intervalle. C’est une correction visuelle, pas un gain de vitesse ni une mesure de déplacement libre. RTX 3070 Ti, Speed, profil 1080p pour la version exacte ; HDR 2432×1368 et cibles finales 4K conservés.",
      "imageAlt": "Premier tutoriel de déplacement ASTRO BOT avec un monde net, ASTRO et le marqueur d’objectif"
    },
    "goat-simulator-3": {
      "status": "En jeu · image inversée · FPS faibles",
      "headline": "Scène contrôlable à la ferme atteinte",
      "summary": "PPSA04158 v01.000.000 : Avec les fichiers complets, la version de développement existante termine le long chargement du monde et le trajet introductif. La chèvre, la boussole et la mission Goat Castle apparaissent ; déplacement au clavier vérifié.",
      "strengths": [
        "Menus hors ligne, création du monde et déplacement fonctionnent. Des sauvegardes non vides sont écrites ; pause et roue des émotes répondent."
      ],
      "limits": [
        "La scène et le HUD restent inversés verticalement après fermeture de la pause ; les transitions de menu dupliquent des parties de l’image. Défauts de matériaux, images de stockage 3D non prises en charge et liaisons de ressources non résolues persistent. Qualité audio, rechargement, multijoueur et fin du jeu non vérifiés."
      ],
      "performance": "Médiane de 1,8 FPS (1,7–1,8), 30 relevés du compteur de fenêtre sur 30,011 secondes sans déplacement. RTX 3070 Ti, sortie 1080p, cibles internes jusqu’à 3200×1800, profil Speed ; caches conservés.",
      "imageAlt": "Scène contrôlable de Goat Simulator 3 à la ferme avec chèvre, boussole et mission affichées à l’envers"
    },
    "minecraft-legends": {
      "status": "En jeu · défauts graphiques importants",
      "headline": "Premier tutoriel atteint, déplacements vérifiés",
      "summary": "PPSA05510 v01.013.000 : Le renommage réel des fichiers débloque la base de la campagne. Un nouveau lancement de la version de développement atteint le héros à cheval, les cœurs de vie et le tutoriel. Les déplacements et les changements de direction au clavier fonctionnent.",
      "strengths": [
        "Menu principal, création de campagne et première scène contrôlable du tutoriel vérifiés."
      ],
      "limits": [
        "Couleurs et éclairage très altérés, grandes zones noires et texte manquant. Le démarrage signale aussi des erreurs de lecture des images. Rechargement des sauvegardes, qualité audio et fin du jeu non vérifiés."
      ],
      "performance": "Aucune mesure prolongée des FPS pendant cette capture. RTX 3070 Ti, sortie 1920×1080, profil Speed ; caches existants conservés.",
      "imageAlt": "Tutoriel de Minecraft Legends avec héros à cheval, cœurs de vie, couleurs altérées et zones noires"
    },
    "police-simulator-patrol-officers": {
      "status": "Intro/menu · défauts graphiques",
      "headline": "Création de carrière et sélection du quartier atteintes",
      "summary": "PPSA05831 v01.000.000: Le démarrage, New Career et la confirmation du quartier fonctionnent. Un vert intense corrompt le fond du menu ; interface retournée et copies récursives gênent le choix du service. Le jeu dans la rue n’a pas été vérifié.",
      "strengths": [
        "Navigation au clavier et création de la sauvegarde de carrière vérifiées."
      ],
      "limits": [
        "Défauts graphiques majeurs ; contrôle dans la rue, rechargement de sauvegarde et qualité sonore non vérifiés."
      ],
      "performance": "Capture du menu : 16,3 FPS, relevé unique. Sélection du quartier corrompue : 8,2–9,9 FPS, médiane 9,2, 30 relevés espacés d’une seconde. RTX 3070 Ti, Speed, sortie 1920×1080 ; cibles internes jusqu’à 2560×1440. Ce ne sont pas des FPS en jeu.",
      "imageAlt": "Menu principal de Police Simulator avec un fond vert fortement corrompu"
    },
    "monster-boy-and-the-cursed-kingdom": {
      "status": "En jeu · défauts graphiques",
      "headline": "Premier niveau contrôlable atteint",
      "summary": "PPSA02787 v01.000.004: Après correction des requêtes de ports NGS2, des pressions brèves et des services de sauvegarde, New Game enregistre et charge le premier niveau. Le déplacement a été vérifié ; de grands polygones noirs subsistent.",
      "strengths": [
        "Le menu, la création de sauvegarde et les déplacements du premier niveau fonctionnent."
      ],
      "limits": [
        "Défauts importants du décor et du sol ; partie complète, rechargement de sauvegarde et sortie sonore non vérifiés."
      ],
      "performance": "Premier niveau : 3,8–5,7 FPS, médiane 4,2 ; 30 relevés du compteur à une seconde d’intervalle. RTX 3070 Ti, 1920×1080, Speed. Une compilation simultanée affectait le test ; mesure non isolée.",
      "imageAlt": "Premier niveau de Monster Boy avec interface, personnage, cabane et polygones noirs"
    },
    "oxide-room-104": {
      "status": "Introduction · invite GET UP · commandes non vérifiées",
      "headline": "Écran noir après Croix franchi grâce au rendu sans ray tracing",
      "summary": "PPSA07653 v01.000.000, version en développement du 29 octobre : le lanceur sélectionne le mode -noraytracing d’Unreal via un fichier de commande virtuel. Les fichiers installés restent intacts ; le lancement normal dépasse le blocage graphique reproduit.",
      "strengths": [
        "Le test comparatif atteint l’introduction animée, les sous-titres et l’invite GET UP, avec plus de 2 600 images sans arrêt de file ni plantage invité.",
        "La capture de plages mémoire bornées pour les pointeurs FLAT corrige les premières erreurs compute. Les 326 tests GPU et les tests du fichier de commande sur dossier et archive réussissent."
      ],
      "limits": [
        "Le ray tracing complet échoue encore sur les appels dynamiques de shaders et la préparation BVH. Contrôle du personnage, suite du jeu, exactitude graphique et qualité du son audible restent non vérifiés."
      ],
      "performance": "Mesures diagnostiques de la scène lourde : environ 0,6–0,7 s par image, pas un benchmark contrôlé du gameplay. RTX 3070 Ti, Vulkan, sortie 1920×1080 ; cibles internes jusqu’à 3840×2160. Captures et compilation ont influencé certaines parties du test.",
      "imageAlt": "Logo OXIDE Room 104 avec les invites GET UP et Options ; image finale exportée, sans preuve de contrôle du personnage"
    },
    "medieval-dynasty": {
      "status": "Menu principal · image inversée verticalement",
      "headline": "Le menu apparaît, mais son décor et son texte sont à l’envers.",
      "summary": "PPSA07933 v01.413.001: Le programme atteint le menu principal. Fond, logo et options sont inversés verticalement. Croix automatique ne lance aucun niveau pendant ce test ; gameplay non vérifié.",
      "strengths": [
        "New Game, Load Game, Settings et Credits s’affichent ; aucun guest fault."
      ],
      "limits": [
        "38 rapports GPU sur 50 contiennent 72 liaisons storage non résolues. Leur lien avec l’inversion est inconnu. Navigation manuelle non vérifiée.",
        "Les commandes manuelles, la qualité audio, les sauvegardes, la fin du jeu et la stabilité prolongée ne sont pas vérifiées."
      ],
      "performance": "Menu : médiane 32,3 FPS (28,8–33,2), 30 relevés en 29,763 s. Cible interne maximale 1920×1080. Pas un test de gameplay. Version de développement du 11 octobre ; RTX 3070 Ti, sortie 1920×1080, profil Speed. Caches conservés et pressions automatiques sur Croix. Le jeu contrôle la résolution interne.",
      "imageAlt": "Menu de Medieval Dynasty avec village enneigé, logo et texte inversés verticalement"
    },
    "charons-staircase": {
      "status": "Première scène 3D · commandes non vérifiées",
      "headline": "L’introduction illustrée mène à la route forestière.",
      "summary": "PPSA06603 v01.000.000: Le programme atteint la première route forestière en 3D. Une image de transition dure 32,342 s, dont 26,810 s de défauts de cache des pipelines graphiques. La scène s’affiche ; commandes et jouabilité restent non vérifiées.",
      "strengths": [
        "Texte, arbres, éclairage de route et reflets optiques sont visibles ; aucun guest fault."
      ],
      "limits": [
        "63 rapports GPU sur 64 signalent des liaisons storage non résolues, généralement 72. Leur effet visuel et la correction de l’éclairage ne sont pas établis.",
        "Les commandes manuelles, la qualité audio, les sauvegardes, la fin du jeu et la stabilité prolongée ne sont pas vérifiées."
      ],
      "performance": "Vue forestière : médiane 9,1 FPS (8,0–9,3), 30 relevés en 29,852 s. Croix automatique active ; cible interne maximale 3456×1944. Pas un test de tout le jeu. Version de développement du 11 octobre ; RTX 3070 Ti, sortie 1920×1080, profil Speed. Caches conservés et pressions automatiques sur Croix. Le jeu contrôle la résolution interne.",
      "imageAlt": "Route forestière de Charon’s Staircase avec arbres sombres, éclairage intense et reflets optiques"
    },
    "pac-man-world-re-pac": {
      "status": "Introduction · titre et conditions",
      "headline": "Le film et l’écran titre s’affichent ; les couleurs du film sont incorrectes.",
      "summary": "PPSA06399 v01.000.002: Le programme initialise Unity et atteint le titre et les conditions après le film d’ouverture. Les couleurs du film sont fortement déformées. Croix automatique alterne les écrans de démarrage ; le gameplay n’est pas vérifié.",
      "strengths": [
        "Les 180 rapports GPU ont des compteurs nuls ; aucun guest fault enregistré."
      ],
      "limits": [
        "Des compteurs nuls ne prouvent pas la correction graphique. Aucun niveau ni contrôle du personnage n’a été testé.",
        "Les commandes manuelles, la qualité audio, les sauvegardes, la fin du jeu et la stabilité prolongée ne sont pas vérifiées."
      ],
      "performance": "Transitions de démarrage : médiane 9,55 FPS, 5,9–14,1 sur 30 relevés en 29,927 s. Activité simultanée du lanceur ; ce n’est pas un test de scène fixe ou de gameplay. Version de développement du 11 octobre ; RTX 3070 Ti, sortie 1920×1080, profil Speed. Caches conservés et pressions automatiques sur Croix. Le jeu contrôle la résolution interne.",
      "imageAlt": "Logo PAC-MAN WORLD Re-PAC et invite Croix sur une île sombre"
    },
    "keywe": {
      "status": "Playable · Completable",
      "headline": "Création des sauvegardes corrigée ; le tutoriel initial est accessible.",
      "summary": "Version de développement du 30 octobre, Vulkan : correction de la réponse de disponibilité de la mémoire de sauvegarde et chargement différé du module Dialogs.prx fourni avec le jeu. Le panneau vide et inactif est corrigé sans modifier le jeu.",
      "strengths": [
        "Playable · Completable, confirmé par le responsable du projet le 30 octobre 2026.",
        "Une nouvelle sauvegarde est écrite sur disque et reste disponible après redémarrage. Le test atteint le tutoriel du bureau de poste avec les deux kiwis et les indications de déplacement et de saut."
      ],
      "limits": [
        "Ce test de développement couvre la création et le rechargement des sauvegardes ainsi que le premier tutoriel. Il ne répète pas une partie complète et n’évalue ni deux manettes ni la qualité audio."
      ],
      "performance": "RTX 3070 Ti, 1920×1080, Vulkan. La limite de diagnostic de 30 FPS ne représente ni une mesure ni un test prolongé en jeu.",
      "imageAlt": "Tutoriel de KeyWe dans le bureau de poste avec deux kiwis et les commandes de déplacement, saut et accélération"
    },
    "super-woden-gp": {
      "status": "Menu principal · rendu amélioré · gameplay non vérifié",
      "headline": "Texte de la carte rétabli sous DirectX 12",
      "summary": "Version de développement du 30 octobre : les transferts DMA_DATA manquants laissaient les atlas de polices remplis de 0xCD. Leur implémentation rétablit les libellés, les crédits et la ligne INFO, y compris les accents français. Les 48 tests D3D12 et les tests GPU natifs réussissent. Un second essai de 72,4 secondes atteint la carte sans erreur ni rejet dans le journal ; les courses restent non vérifiées.",
      "strengths": [
        "Les copies GPU appliquent le retournement vertical avant les éléments d’interface suivants. Les tracés plein écran avec buffers de sommets conservent les transformations de projection et d’UV du shader invité.",
        "Les 267 tests Vulkan et les vérifications natives ciblées du rendu réussissent. Le dernier essai automatisé ne relève aucun compteur GPU-gap non nul ni erreur invitée."
      ],
      "limits": [
        "Vulkan: La mémoire continue de croître : un essai antérieur atteignait environ 15 Go ; le dernier était limité à 90 secondes et 8 Gio. La cause du blocage du PC n’est pas établie.",
        "Courses, commandes manuelles, qualité audio, sauvegardes et fin du jeu restent non vérifiées. La correction des couleurs des drapeaux n’est pas confirmée."
      ],
      "performance": "DirectX 12, RTX 3070 Ti, 1920×1080. La limite de diagnostic de 30 FPS ne constitue pas une mesure ni un test de course. Les essais Vulkan précédents figurent séparément ci-dessous.",
      "imageAlt": "Carte de Super Woden GP sous DirectX 12 avec libellés français, crédits et ligne INFO lisibles"
    },
    "arcade-spirits-the-new-challengers": {
      "status": "Menu principal · vidéo d’introduction · gameplay non vérifié",
      "headline": "Démarrage corrigé ; médiane de 252,9 FPS dans le menu principal.",
      "summary": "Version de développement du 11 octobre, PPSA06409 v01.000.000 : cinq imports scePthreadSem manquants utilisent désormais de véritables sémaphores à compteur et l’attente via l’ordonnanceur. Python/Ren’Py s’initialise et le runner signé affiche le menu principal. Un second lancement avec des pressions automatiques sur Cross sélectionne START et atteint la vidéo d’introduction sous-titrée.",
      "strengths": [
        "START, LOAD, PREFS, PRIZES et ABOUT s’affichent devant l’illustration du titre ; le second essai atteint l’introduction Fist of Discomfort 2 Pro Tour.",
        "Les 517 rapports d’omissions GPU du menu et les 278 du second essai indiquent zéro, sans plantage invité ni rejet d’image échantillonnée."
      ],
      "limits": [
        "Navigation manuelle et gameplay non vérifiés : les brèves pressions du dispositif d’automatisation n’apparaissent pas dans le diagnostic Pad.",
        "Qualité audio, récupération des sauvegardes, progression complète et stabilité prolongée non testées. L’absence d’omissions signalées ne garantit pas les scènes suivantes."
      ],
      "performance": "Menu : médiane de 252,9 FPS, plage de 221,1–272,3 FPS sur 30 relevés du compteur de fenêtre espacés d’une seconde, couvrant 29,939 secondes, sans entrées automatiques. RTX 3070 Ti, sortie demandée en 1920×1080, cible interne en 3840×2160. La capture de l’introduction affiche 200,3 FPS, une observation isolée. Ni mesure de gameplay ni comparaison avant/après.",
      "imageAlt": "Menu principal d’Arcade Spirits avec START, LOAD, PREFS, PRIZES et ABOUT devant l’illustration du titre"
    },
    "arkanoid-eternal-battle": {
      "status": "Playable · Completable (Vulkan)",
      "headline": "Parcours complet confirmé sous Vulkan avec de bonnes performances.",
      "summary": "7 novembre 2026 : le responsable du projet confirme que Arkanoid: Eternal Battle est entièrement jouable et peut être terminé sous Vulkan, avec un bon FPS. PPSA06328 v01.002.000. Cette confirmation remplace le résultat limité au menu ; aucun nouveau parcours automatisé complet n’a été effectué.",
      "strengths": [
        "Parcours complet confirmé sous Vulkan avec de bonnes performances."
      ],
      "limits": [
        "Ce statut concerne Vulkan. Les résultats DirectX 12 sont présentés séparément ; le multijoueur en ligne n’a pas été revérifié."
      ],
      "performance": "Bon FPS en jeu signalé par le responsable ; aucune nouvelle mesure chiffrée. Mesure historique du menu Vulkan du 11 octobre : Menu : médiane de 45,6 FPS, plage de 43,5–46,6 FPS sur 30 relevés du compteur de fenêtre, espacés d’une seconde, couvrant 29,962 secondes. Les pressions automatiques sur Cross sont restées actives. Écran titre : 138–149 FPS observés, sans mesure sur un intervalle fixe. RTX 3070 Ti, sortie demandée en 1920×1080, cible interne en 3840×2160. Il s’agit du menu, pas des performances en jeu ni d’une comparaison avant/après.",
      "imageAlt": "Vulkan · 2026-10-11: Menu des modes d’Arkanoid avec les cartes Retro, Eternal Battle et Versus ; compteur à 45,2 FPS"
    },
    "raiden-iv-mikado-remix": {
      "status": "Playable · Completable",
      "headline": "Premier niveau jouable, effets sonores audibles et coût du rendu réduit.",
      "summary": "Version en développement du 17 octobre : le pool NGS2 accueille 1 024 voix de sampler et la voix principale. Le décodage ATRAC9 et la lecture des fichiers audio en mémoire rétablissent les effets. Les passes compatibles et les descripteurs de textures réduisent le travail du pilote.",
      "strengths": [
        "Le premier niveau OverKill affiche le vaisseau, les ennemis, les tirs, le terrain et le HUD ; la mort et la reprise ont été vérifiées.",
        "L’utilisateur confirme les sons des boutons. Aucune erreur de dessin ou de dispatch ni opération de calcul non prise en charge dans les images contrôlées."
      ],
      "limits": [
        "Playable · Completable est la classification du responsable du projet. Ce test ne valide ni une partie complète ni la stabilité sur une longue session.",
        "Le test d’octobre avait révélé des problèmes de musique de fond. Le nouveau test mesure uniquement la fréquence d’images."
      ],
      "performance": "Sous Windows à 1080p sur une RTX 3070 Ti, Raiden IV atteint 127,56 FPS en moyenne sur 1 800 images du niveau 1-1 sans limite de fréquence. Les 60 images les plus lentes tombent à 87,72 FPS, sous les 120 FPS.",
      "imageAlt": "Gameplay de Raiden IV avec le vaisseau, une formation ennemie, les tirs et le HUD ; score 14000"
    },
    "dead-cells": {
      "status": "Menu principal · premier niveau visible · jouabilité non vérifiée",
      "headline": "La première salle, le personnage et le HUD sont visibles ; la musique du menu produit désormais un signal.",
      "summary": "Build de développement du 11 octobre, PPSA15552 v01.005.000 : après l’ajout de huit imports NGS2, deux corrections communes rétablissent le niveau et le traitement de la musique du menu. Les copies plein écran respectent désormais le mélange des couleurs et préservent la scène éclairée. Les voix du sampler NGS2 personnalisé acceptent le format, les blocs et la hauteur au lieu de mixer du silence.",
      "strengths": [
        "La salle du Quartier des prisonniers, le personnage, l’arme, le conseil du tutoriel et le HUD sont visibles.",
        "Les 101 rapports périodiques indiquent zéro échec de draw/dispatch ; le nouveau test ne rejette aucun image_sample avec InvalidStorageBinding."
      ],
      "limits": [
        "Des pressions automatiques sur Cross ont lancé la partie ; combat, progression, sauvegardes et longues sessions ne sont pas testés.",
        "L’audio du menu est confirmé uniquement par les niveaux du mix, sans écoute. Les matrices de spatialisation et le panoramique des canaux restent incomplets."
      ],
      "performance": "Sept lectures du compteur de fenêtre dans la salle initiale : 59,2–68,1 FPS, dont 62,5 FPS lors de la capture ; ce n’est pas une médiane sur une durée fixe. Anciennes lectures du menu : 71–72 FPS. RTX 3070 Ti, préréglage Speed, sortie 1080p demandée.",
      "imageAlt": "Dead Cells dans le Quartier des prisonniers avec la salle éclairée, le personnage, le tutoriel et le HUD"
    },
    "little-nightmares-enhanced-edition": {
      "status": "En jeu · rendu incomplet",
      "headline": "Sauvegarde et chargement fonctionnent ; 3,73–4,46 FPS dans la première pièce.",
      "summary": "3 octobre, PPSA10737 v01.004.000 : les écritures asynchrones conservent la progression et un nouveau processus recharge la première pièce via Continuer. HTILE, les lectures GPU immédiates groupées et quatre threads de copie réduisent le coût du rendu. Les 5 FPS ne sont pas encore atteints.",
      "strengths": [
        "Nouvelle partie, déplacement, suivi de caméra et briquet vérifiés.",
        "Des sauvegardes non vides sont écrites puis chargées après redémarrage."
      ],
      "limits": [
        "Éclairage sombre, matériaux réfléchissants incorrects et shaders FLAT/intersection de rayons non pris en charge subsistent.",
        "Des erreurs intermittentes de gestion mémoire peuvent interrompre le démarrage ; fin du jeu et stabilité prolongée non vérifiées."
      ],
      "performance": "Version actuelle avec réglages par défaut : 4,46 FPS près de la valise, 3,73 FPS après déplacement à droite, chaque mesure durant 30 secondes sans pause. RTX 3070 Ti, sortie 1080p, préréglage Speed, mode Performance du jeu ; résolution interne contrôlée par le jeu. Les anciens 2,16 FPS ne correspondent pas à une position identique. Objectif de 5 FPS non atteint.",
      "imageAlt": "Six près de la valise dans la première pièce ; éclairage sombre et matériaux réfléchissants incorrects"
    },
    "gta-iii-definitive-edition": {
      "status": "En jeu · déplacements vérifiés",
      "headline": "Démarrage sans cache depuis le lanceur vérifié ; reflets verts corrigés.",
      "summary": "Version de développement du 10 octobre, PPSA03527 v1.007 : l’exécutable installé et signé atteint automatiquement le menu après les deux vidéos d’introduction, sans les caches de l’émulateur. Give Me Liberty affiche le personnage, la voiture, le pont, le HUD et la minicarte. L’ordre correct des écritures des tampons et images élimine le remplissage vert observé dans les reflets ; l’analyse partagée des shaders réduit le travail CPU répété.",
      "strengths": [
        "Le véritable lanceur atteint le menu sans cache ni saut des vidéos ; une nouvelle partie charge la première mission.",
        "Les déplacements au clavier et les changements de direction sont vérifiés."
      ],
      "limits": [
        "La scène initiale ne signale aucune erreur de dessin ou de lancement de calcul, ni de liaison de ressource de stockage non résolue ; les shaders ultérieurs et les autres défauts visuels ne sont pas entièrement vérifiés.",
        "Le 11 octobre, des ombres de voitures et d’objets suivant le personnage, ainsi que des ombres du personnage dupliquées, ont été signalées. Leur reproduction et leur correction restent à faire. Un appel rejeté à l’initialisation avec seulement un shader de sommets est également à l’étude.",
        "La fin du jeu, la stabilité prolongée, la récupération des sauvegardes et la justesse du son ne sont pas vérifiées."
      ],
      "performance": "Mesures des 10–11 octobre à la position initiale : 7,37 FPS avec l’exécutable installé après un démarrage sans cache, puis 8,27 FPS après indexation de l’analyse scalaire des uniformes. Chaque mesure dure 30 secondes sans pause. Une mesure ultérieure de 7,10 FPS avec déplacements de l’utilisateur est exclue de la comparaison à vue fixe. Performance, Bloom/Motion Blur désactivés, Classic Lighting activé ; sortie 1080p, résolution interne contrôlée par le jeu. Le trafic et l’heure évoluent. Les changements suivants de l’index des tampons et des clés compactes de variantes attendent une mesure sans intervention ; 10 FPS ne sont pas encore confirmés.",
      "imageAlt": "Personnage et voiture de GTA III sur Callahan Bridge après vérification du démarrage sans cache depuis le lanceur et correction des reflets"
    },
    "subnautica-below-zero": {
      "status": "Jouable · Terminable",
      "headline": "Une nouvelle partie atteint la zone de départ ; caméra et déplacement ont été vérifiés.",
      "summary": "Vérification du 3 octobre, PPSA02457 v1.022.125 : le binaire installé restaure la sauvegarde Survival et affiche le site enneigé du crash et le HUD. Cette mesure porte sur la version actuelle après les changements communs du rendu pour GTA III ; aucun nouveau correctif n’est ajouté.",
      "strengths": [
        "Nouvelle partie, introduction, monde, caméra et déplacement vérifiés."
      ],
      "limits": [
        "Éclairage sombre, défauts graphiques et longues pauses persistent.",
        "La fin du jeu, la fidélité audio et la stabilité prolongée restent non vérifiées."
      ],
      "performance": "Nouveau processus, même exécutable et sauvegarde Survival : menu à 15,50 FPS ; deux mesures de 30 secondes sans pause et caméra fixe à 12,70 et 8,50 FPS, soit 10,60 FPS combinés. Sortie 1080p, Speed, caches chauds. Aucun arrêt de dix secondes dans ces intervalles, mais des retards plus courts persistent. Le lancement précédent donnait 9,52 FPS en moyenne. Cette variation ne correspond pas à une nouvelle optimisation ; les 30 FPS restent hors d’atteinte.",
      "imageAlt": "Site enneigé du crash et HUD de survie de Subnautica: Below Zero lors de la mesure du 3 octobre"
    },

    "terminator-2d-no-fate": {
      status: "Jouable · Terminable",
      headline: "Terminé sans aucun défaut signalé.",
      summary:
        "Le mainteneur a fini ce jeu. Décors, personnages, ATH, textures et couleurs sortent comme prévu, et depuis la confirmation du 8 septembre c'est le titre de référence le plus stable du projet.",
      strengths: [
        "Une partie complète sans défaut signalé.",
        "L'alpha des textures, l'ordre des canaux et l'échantillonnage sRGB préservent l'équilibre des couleurs voulu.",
        "ATH et graphismes des personnages s'affichent proprement du début à la fin.",
      ],
      limits: [
        "Les temps par image varient encore selon la scène au lieu de se stabiliser.",
      ],
      performance:
        "Une fois chaud, les images de démarrage tiennent entre 22 et 65 ms sur la machine de référence.",
      imageAlt:
        "Terminator 2D: No Fate, partie en cours avec le personnage, l'ATH et une scène désertique, rendu par PS5PCEM",
    },

    "asterix-obelix-slap-them-all": {
      status: "Jouable · Terminable",
      headline: "Terminé de bout en bout, intro et interface correctes.",
      summary:
        "Partie complète confirmée. Le jeu et l'interface s'affichent dans le bon sens, et l'intro se lance. La composition plein écran finale reste sur le GPU, et l'affichage conserve l'orientation de la fenêtre invitée sans recopier une image par la mémoire de l'hôte.",
      strengths: [
        "Partie complète confirmée par le mainteneur.",
        "La vidéo d'intro se lit, et le jeu comme l'interface sont correctement orientés.",
        "Une session de développement de 3 000 présentations s'est terminée sans une seule soumission rejetée.",
      ],
      limits: [
        "Le coût par image dépend de la densité de la scène plutôt que d'être fixé.",
      ],
      performance: "Test du 9 octobre : médiane de la scène initiale immobile de 46,45 à 162,20 FPS, compteur de fenêtre échantillonné pendant 30 secondes, sortie 1080p, RTX 3070 Ti. Niveaux suivants non mesurés.",
      imageAlt:
        "Asterix & Obelix: Slap Them All!, partie en forêt avec l'ATH et un panneau GO, rendu par PS5PCEM",
    },

    "cat-quest-iii": {
      status: "Jouable · Terminable",
      headline:
        "Terminé, avec menus, dialogues et relief de l'île correctement dessinés.",
      summary:
        "Partie complète confirmée. Menus, cartes d'aventure, dialogues, relief de l'île et couleurs sont justes dans les scènes capturées. Il a fallu corriger l'orientation du monde, les passes de pochoir seul, la correspondance des interpolants AGC et l'ordre des canaux à l'affichage.",
      strengths: [
        "Partie complète confirmée par le mainteneur.",
        "La liste des langues conserve son texte et le rogne dans son panneau au lieu d'être recouverte.",
        "La sélection d'aventure affiche les illustrations des emplacements, les libellés, les boutons d'ajout et les flèches de défilement.",
      ],
      limits: [
        "La limite restante est la fluidité sur l'île de départ, pas la justesse du rendu.",
      ],
      performance:
        "Les échantillons de l'île de départ ont une médiane de 124 ms, environ 8 FPS, contre quelque 148 ms avant le travail d'optimisation.",
      imageAlt:
        "Cat Quest III, partie sur l'île avec l'ATH, les montagnes et la mer bleue, rendu par PS5PCEM",
    },

    "dreaming-sarah": {
      status: "Jouable · Terminable (Vulkan)",
      headline: "Gameplay avec Vulkan ; DirectX 12 atteint désormais le menu principal.",
      summary:
        "Version de développement du 7 novembre : DirectX 12 affiche le menu principal après correction du rejet des rectangles de type 17. Le gameplay, le contrôle du personnage et les FPS sous DirectX restent à vérifier. Le statut jouable/terminable et les mesures précédentes concernent Vulkan. La version de développement du 10 octobre transfère les plages de sommets nécessaires plutôt que des tampons de sprites surdimensionnés. Les transferts passent d’environ 78 à 4,9 Mio par image initiale. Déplacement, saut et écran de plateformes suivant sont vérifiés ; le précédent parcours complet reste documenté.",
      strengths: [
        "Partie complète confirmée par le mainteneur.",
        "Début, 60 secondes : médiane 198.25 FPS, plage 187.8–203.2. Après le réveil : 197.25 FPS ; écran suivant : 144.35 FPS (30 secondes chacun).",
        "Titre animé, scènes du monde et PNJ s'affichent tous correctement.",
      ],
      limits: [
        "Échantillons du compteur de fenêtre sur RTX 3070 Ti, sortie 1080p et son actif ; aucun minimum pour tout le jeu n’est établi.",
        "Le chargement a exigé de restaurer eboot.bin et sce_module/libc.prx depuis les sauvegardes laissées par le patcheur d'eboot de la copie, qui avait tronqué les deux.",
      ],
      performance:
        "Vulkan, 2026-10-10: Début, 60 secondes : médiane 198.25 FPS, plage 187.8–203.2. Après le réveil : 197.25 FPS ; écran suivant : 144.35 FPS (30 secondes chacun).",
      imageAlt:
        "Forêt initiale de Dreaming Sarah après réduction des transferts de sommets",
    },

    "jurassic-park-classic-games-collection": {
      status: "Jouable · Terminable",
      headline:
        "Démarrage rétabli ; premier niveau vérifié à nouveau.",
      summary:
        "Le jeu démarre à nouveau avec le commit de développement a3d371e. Le test du 8 octobre 2026 a réussi deux lancements, atteint le premier niveau et confirmé la réponse de la carte aux commandes du clavier. Le précédent compte rendu du développeur attestant une partie terminée reste dans l'historique.",
      strengths: [
        "La version de développement du 8 octobre construit l'atlas de police et atteint le premier niveau.",
        "Partie complète confirmée par le mainteneur.",
        "La sélection affiche les jaquettes, les flèches de navigation et un aperçu animé.",
        "Le rendu au démarrage, le logo du titre et la demande de confirmation sont corrects.",
      ],
      limits: [
        "Enchaîner les aperçus vidéo peut épuiser un pool de descripteurs AvPlayer, après quoi les aperçus suivants se figent.",
        "Le coût par image varie selon le jeu de la collection et le matériel.",
      ],
      performance:
        "Les anciennes mesures des écrans titre et de sélection étaient d'environ 27 et 33 ms par image. Le test du 8 octobre portait sur le démarrage et le premier niveau ; aucun nouveau benchmark FPS n'a été effectué.",
      imageAlt:
        "Premier niveau de Jurassic Park devant les portes du parc après correction du démarrage lié à l'atlas de police, rendu par PS5PCEM",
    },

    "jets-n-guns-2": {
      "status": "Jouable · Terminable",
      "headline": "Terminé, avec niveaux, ATH, score et parallaxe tous corrects.",
      "summary": "La musique et les effets utilisent désormais des flux de sortie distincts. Le correctif de développement du 9 octobre préserve aussi l’ordre PCM après une file vide et est postérieur à la version 0.3.4. Le développeur a confirmé une partie complète le 15 septembre.",
      "strengths": [
        "Partie complète confirmée par le mainteneur.",
        "Niveaux, ATH, score, ennemis et couches de parallaxe s'affichent tous correctement.",
        "La musique et les effets ne se disputent plus le périphérique de sortie."
      ],
      "limits": [
        "La dernière capture du menu de 30 secondes contient encore un intervalle silencieux de 30 ms ; sa cause reste indéterminée.",
        "Les courts tests audio dans le menu et en combat sont réussis ; la latence totale et la stabilité prolongée ne sont pas mesurées."
      ],
      "performance": "Le compteur en combat affichait 35,7–45,8 FPS le 9 octobre. Les anciens 11–14 FPS concernent une autre version et une autre scène ; ce n’est pas une comparaison contrôlée. DirectX 12, 7 novembre : menu à 1.22 FPS sur 32.801 s ; gameplay non revérifié.",
      "imageAlt": "Combat sur Pirate Base lors du test audio du 9 octobre"
    },

    "the-precinct": {
      status: "Menu-titre, films d'intro et une première image dans le moteur",
      headline:
        "Lit les deux films d'intro, dessine le menu-titre et entre dans le chargement à froid du monde.",
      summary:
        "Le graphe invité complet à six images se lie, les plug-ins Unity démarrent, et les deux films d'intro observés se lisent en vidéo 4K synchronisée avec un son stéréo 48 kHz. L'illustration du titre et une confirmation NEW GAME lisible s'affichent, et maintenir Triangle lance le chargement du monde. Une session antérieure sous garde a produit la première image de jeu vérifiée dans le moteur.",
      strengths: [
        "Les deux films d'intro se lisent en vidéo 3840×2160 synchronisée avec un son stéréo 48 kHz.",
        "L'illustration complète du titre en 1920×1080 et une confirmation NEW GAME lisible s'affichent.",
        "La livraison d'exception à un thread cible achève la poignée de main stop-the-world d'Unity.",
      ],
      limits: [
        "La première transition vers le monde prend encore des minutes : traduction de shaders à la première utilisation, compilation de pipelines par le pilote, soumission synchrone et préparation des ressources coûtent tous cher.",
        "Un contournement de compilateur propre à ce titre a été retiré au profit du chemin de shaders général, la transition exige donc une nouvelle validation de bout en bout avant toute affirmation sur le jeu.",
      ],
      performance:
        "L'image de chargement du monde mesure désormais 2,1 s contre 5,1 s, depuis que la récupération des descripteurs a cessé de rejouer le prologue de chaque noyau pour chaque ressource qu'il nomme.",
      imageAlt:
        "The Precinct, menu-titre avec la confirmation NEW GAME, rendu par PS5PCEM",
    },

    "ghost-of-yotei": {
      status:
        "Lecture de l'intro · avis de bonus · calibrage de la luminosité · atteint des scènes de jeu · non jouable",
      headline:
        "Les menus et l’arbre s’affichent, avec des défauts visibles et une cadence très faible.",
      summary:
        "Le chargement, les bonus, la calibration de luminosité et l’arbre avec ses réglages s’affichent. Des essais antérieurs atteignaient une cinématique incomplète après l’arbre. Le 13 octobre, la séquence arbre/réglages donne 1,27 FPS ; défauts graphiques et longues pauses de compilation persistent. Cette investigation n’a pas atteint le contrôle du personnage.",
      strengths: [
        "Les films d'intro se lisent à environ leurs 30 FPS natifs, le son démarrant en phase avec la piste.",
        "L'indicateur de chargement, les avis de bonus et l'écran de calibrage avec l'image du loup, le curseur et l'invite s'affichent tous.",
        "Des scènes 3D tardives, dont celle de l'arbre, atteignent l'écran avec la musique du menu audible.",
      ],
      limits: [
        "Le contrôle du personnage reste non vérifié.",
        "Stries lumineuses, éclairage incomplet et liaisons de ressources non résolues persistent.",
        "Compilation initiale, gros transferts et forte consommation mémoire ralentissent les transitions.",
        "Le précédent blocage BVH reste ouvert ; la synchronisation des captures ne permet pas de conclure à la stabilité des essais normaux.",
      ],
      performance:
        "13 octobre : 38 images présentées en 30,001 secondes (1,27 FPS), arbre/réglages, RTX 3070 Ti, sortie 1080p. Une image avec compilation initiale prend 461,2 secondes, dont 433,5 pour créer les pipelines graphiques et de calcul. Ces intervalles distincts ne forment pas une comparaison contrôlée. Aucun gain de FPS n’est établi pour le dernier changement mémoire.",
      imageAlt:
        "Avis Digital Deluxe Bonus de Ghost of Yōtei, rendu par PS5PCEM",
    },

    "quake-ii-2023": {
      status: "Jouable · Terminable",
      headline: "Terminé, éclairage, modèles et armes rétablis.",
      summary:
        "Confirmé jouable le 16 septembre 2026 et revérifié le 25 septembre en PPSA09477 v1.003. L'éclairage des niveaux, les textures, les armes et les PNJ sont visibles : le monde sombre et les modèles manquants des builds antérieurs sont résolus dans la partie observée. Menus, ATH et manette fonctionnent tous.",
      strengths: [
        "Partie complète confirmée par le mainteneur, rendu revérifié ensuite.",
        "Éclairage, textures, armes et modèles de PNJ apparaissent ; les anciens défauts de monde sombre et de géométrie manquante ont disparu.",
        "Menus, ATH et entrée manette se comportent correctement.",
      ],
      limits: [
        "Les combats chargés restent bien en dessous des pointes : les valeurs hautes ne sont donc pas un plancher.",
        "Le travail sur les performances continue.",
      ],
      performance:
        "Le mainteneur signale des pointes de 60–70 FPS dans les scènes légères, les combats chargés restant nettement plus lents. La réutilisation des tampons et les effacements GPU ont réduit le coût des transferts.",
      imageAlt:
        "Quake II, partie avec un niveau éclairé, des ennemis visibles et l'arme du joueur, rendu par PS5PCEM",
    },

    reanimal: {
      status: "Menu-titre animé en 4K, libellés d'options incomplets",
      headline:
        "Lit la séquence de logo et maintient le graphe de rendu du menu-titre animé.",
      summary:
        "Les modules natifs et de micrologiciel observés se résolvent, la séquence du logo de l'éditeur se lit, et le menu-titre animé en 3840×2160 continue de s'afficher. Le fond à la bouée, le logo, les reflets sur l'eau et l'invite SELECT sont visibles — mais pas les libellés des options du menu.",
      strengths: [
        "La séquence du logo de l'éditeur se lit et le menu-titre animé en 4K se maintient.",
        "Les tampons intermédiaires étroits de l'interface Unity ne remplacent plus l'image de sortie complète.",
        "Les atlas de police R8 dynamiques invalident correctement les images échantillonnées périmées.",
      ],
      limits: [
        "Les libellés centraux du menu sont réduits à de petites marques rouges, la navigation et le passage au jeu ne sont donc pas vérifiés.",
        "Performances et stabilité sur la durée ne sont pas mesurées, et aucun jeu n'est revendiqué.",
      ],
      imageAlt:
        "Menu-titre animé de REANIMAL avec des libellés incomplets, rendu par PS5PCEM",
    },

    "ritas-rewind": {
      status: "Jouable · Terminable",
      headline:
        "Terminé, de la séquence de l'éditeur au jeu dans le Command Center.",
      summary:
        "Confirmé jouable le 24 septembre 2026. Séquence de l'éditeur, menu-titre et jeu s'affichent et répondent à la manette ; la capture montre le Ranger rouge dans l'étape d'entraînement du Command Center avec ATH, barre de vie, objectifs et indications de boutons.",
      strengths: [
        "Partie complète confirmée par le mainteneur.",
        "Les fibres coopératives natives préservent les piles invitées suspendues.",
        "L'implémentation exacte de V_SAD_U32, V_MUL_HI_I32 et V_CVT_FLR_I32_F32 a supprimé le shader de diagnostic de repli.",
      ],
      limits: [
        "La composition CRT invitée exacte produit encore du bruit sur la machine de référence, aussi un repli étroitement ciblé par signature de shader agrandit la scène 4× en RGBA8 avant le post-traitement.",
      ],
      performance:
        "L'intro tient environ 13–20 ms par image. Les images denses après le menu, environ 255 appels de dessin, coûtent près de 470 ms, surtout à cause de la préparation répétée des tampons invités.",
      imageAlt:
        "Mighty Morphin Power Rangers: Rita's Rewind, partie avec le Ranger rouge dans le Command Center, rendu par PS5PCEM",
    },

    "big-helmet-heroes": {
      status: "Menu principal et tutoriel s'affichent · jouabilité non vérifiée",
      headline:
        "Atteint un menu principal correct et une scène de tutoriel, à une fréquence d'images à un chiffre.",
      summary:
        "Le titre passe de son intro à un menu principal correctement dessiné, avec modèles de personnages, textures, éclairage et couleurs, puis à une scène de tutoriel. Les corrections ont porté sur l'adressage de textures Gen5 à échantillon unique, les cibles de rendu en couches et l'ordre des canaux à l'affichage. Le jeu lui-même n'est pas vérifié.",
      strengths: [
        "Un menu principal correct avec modèles, textures, éclairage et couleurs.",
        "La scène de tutoriel s'affiche après correction des blocages au démarrage et au chargement.",
        "La sortie est un 1080p propre, même si les cibles internes peuvent être plus grandes.",
      ],
      limits: [
        "Jeu, récupération des sauvegardes et stabilité sur de longues sessions ne sont pas vérifiés.",
        "Des artefacts visuels subsistent, et copies, préparation des ressources et attentes GPU restent coûteuses.",
        "Les 15 FPS stables dans le menu ne sont pas atteints.",
      ],
      performance: "Médiane du menu : 9,4 FPS (9,0–9,5), contre 4,9 auparavant ; 45 relevés du compteur de fenêtre à une seconde d’intervalle après préchauffage. RTX 3070 Ti, sortie 1080p, résolution interne contrôlée par le jeu. Tous les relevés restent sous 15 FPS. Tutoriel non remesuré.",
      imageAlt: "Menu de Big Helmet Heroes avec personnages, libellés lisibles et herbe orange dense",
    },

    "tetris-effect-connected": {
      status:
        "Logos des développeurs · écran de licence lisible · sélection du mode Journey · jeu non vérifié",
      headline:
        "Logos, écran de licence et sélection Journey s'affichent, bien plus vite qu'avant.",
      summary:
        "Vérifié le 24 septembre 2026 avec PPSA07923 v2.000.022. Une composition traduite a remplacé les anciens remplacements 4K spéculatifs, et les pages de licence et de menu s'affichent maintenant sans l'interface dupliquée ni la couture verticale des builds antérieurs. Les deux écrans sont aussi devenus bien moins coûteux.",
      strengths: [
        "L'écran de licence et les menus s'affichent sans interface dupliquée ni frontière verticale de scène.",
        "La publication de remplissages linéaires de métadonnées, avec effacements DCC R11G11B10 et RGB10A2, a supprimé les copies d'interface accumulées.",
        "Un profil à 128 cibles conserve l'ensemble de travail d'une centaine d'attachements au lieu de saturer un cache plus petit.",
      ],
      limits: [
        "Des éléments d'interface sombres et une liaison de texture de calcul non résolue restent ouverts.",
        "La lecture vidéo tardive plante dans le décodeur H.264 invité.",
        "La stabilité sur la durée et le jeu ne sont pas établis.",
      ],
      performance:
        "Les images médianes de licence sont passées de 235 ms à 159 ms, environ de 4,3 à 6,3 FPS. Les images Journey échantillonnées de 1127–1276 ms à 318–396 ms.",
      imageAlt:
        "Une première image de particules de Tetris Effect, rendue par PS5PCEM",
    },

    "propagation-paradise-hotel": {
      status:
        "Monte son paquet, ouvre l'archive de shaders, soumet le premier tampon de commandes",
      headline: "Achève l'amorçage d'Unreal jusqu'à sa première soumission.",
      summary:
        "Le paquet Unreal de 8,8 Gio se monte, l'amorçage d'ICU et de la configuration s'achève, l'archive globale de shaders précompilée s'ouvre, les shaders AGC sont créés, et le premier tampon de commandes est soumis. Rien n'est affirmé sur une image affichée.",
      strengths: [
        "Le paquet Unreal de 8,8 Gio se monte et l'amorçage du moteur s'achève.",
        "L'archive globale de shaders précompilée s'ouvre et les shaders AGC sont créés.",
        "Le premier tampon de commandes atteint la soumission.",
      ],
      limits: [
        "L'étape précède les constructeurs de paquets de synchronisation actuels et exige une nouvelle session.",
        "L'affichage VR n'a aucun pont vers un casque sur l'hôte : il n'y a donc rien sur quoi afficher.",
      ],
    },

    "pistol-whip": {
      status: "Charge ses modules VR, puis les archives Unity",
      headline: "Va jusqu'au chargement des archives de données Unity.",
      summary:
        "Le plug-in PS VR2 natif et le module Burst se chargent tous les deux, et le titre commence à charger ses archives de données Unity. Tout ce qui suit dépend d'un support VR que le projet a volontairement reporté.",
      strengths: [
        "Le plug-in PS VR2 natif et le module Burst se chargent correctement.",
        "Le chargement des archives de données Unity commence.",
      ],
      limits: [
        "Casque, suivi, manettes et OpenXR côté hôte sont volontairement reportés.",
      ],
    },
  },

  history: {
    "jets-d3d12-performance-20261107": {
      "title": "DirectX 12 : moins de retours mémoire, menu à 1.22 FPS",
      "summary": "La version en développement du 7 novembre conserve l’ordre de dessin entre les commandes acquire du GPU, utilise des copies parallèles et agrandit le cache des surfaces. Le menu atteint 1.22 FPS (40 images / 32.801 s), contre 0.7–0.8 FPS observés auparavant. La sortie reste en 3840×2160. Les 51 tests D3D12 et les tests GPU natifs réussissent. Les transferts et les évictions du cache restent coûteux ; le gameplay DirectX reste non vérifié. Le statut jouable et terminable concerne Vulkan.",
      "imageAlt": "DirectX 12 : moins de retours mémoire, menu à 1.22 FPS"
    },
    "dreaming-sarah-d3d12-startup-20261107": {
      "title": "DirectX 12 : démarrage corrigé, menu principal vérifié",
      "summary": "Version de développement du 7 novembre : DirectX 12 affiche le menu principal après correction du rejet des rectangles de type 17. Le gameplay, le contrôle du personnage et les FPS sous DirectX restent à vérifier. Le statut jouable/terminable et les mesures précédentes concernent Vulkan. Les 51 tests D3D12 et toute la suite native GPU réussissent ; le quatrième sommet du shader invité et ses attributs sont préservés.",
      "imageAlt": "Menu principal de Dreaming Sarah rendu sous DirectX 12 après correction des rectangles"
    },
    "arkanoid-d3d12-startup-20261107": {
      "title": "DirectX 12 : démarrage et menu rétablis",
      "summary": "Version de développement du 7 novembre : LOD explicite, filtres anisotropes min/mag compatibles et textures BC7 natives corrigent les arrêts au démarrage. L’écran titre et le choix du mode s’affichent sous DirectX 12. Les 51 tests D3D12 et toute la suite GPU passent, dont 544 comparaisons de filtrage. Gameplay, fin du jeu et qualité audio DirectX restent non vérifiés ; Playable · Completable concerne Vulkan. Le menu reste très lent ; il s’agit d’une correction du démarrage, pas d’un résultat de performance.",
      "imageAlt": "Capture DirectX 12 : choix du mode Arkanoid avec les illustrations rétablies"
    },
    "arkanoid-vulkan-playthrough-20261107": {
      "title": "Vulkan : jouable et terminable",
      "summary": "7 novembre 2026 : le responsable du projet confirme que Arkanoid: Eternal Battle est entièrement jouable et peut être terminé sous Vulkan, avec un bon FPS. PPSA06328 v01.002.000. Cette confirmation remplace le résultat limité au menu ; aucun nouveau parcours automatisé complet n’a été effectué."
    },
    "big-helmet-heroes-d3d12-startup-20261105": {
      title: "DirectX 12 : deux blocages au démarrage corrigés",
      summary: "La version de développement du 5 novembre exécute les opérations sur images des shaders de calcul et prend en charge la sortie SDR compactée sur 10 bits. Big Helmet Heroes présente une première image noire, puis s’arrête sur les métadonnées d’effacement rapide CMASK non prises en charge. Le menu et le jeu ne sont pas atteints ; aucun gain de FPS n’est établi. Les 50 tests D3D12 et la vérification GPU native complète réussissent. Le résultat Vulkan précédent reste inchangé.",
    },
    "jets-d3d12-startup-20261105": {
      "title": "Démarrage corrigé sous DirectX 12",
      "summary": "La version de développement du 5 novembre corrige MissingDepthTarget au premier dessin couleur en respectant les formats profondeur/stencil désactivés. DirectX 12 natif atteint le menu principal animé ; les 50 tests et la suite GPU complète réussissent. Le test de 149,6 secondes atteint la trame 108 du journal, avec un rendu encore lent. Le gameplay, la qualité audio et la possibilité de terminer le jeu ne sont pas vérifiés sous DirectX. Le statut Playable · Completable reste celui de Vulkan.",
      "imageAlt": "Menu principal de Jets 'n' Guns 2 sous DirectX 12 après correction du démarrage"
    },
    "astro-bot-dcc-movement-20261101": {
      "title": "Vulkan : tutoriel de déplacement net, 5,33 FPS",
      "summary": "La même session reconnaît le mouvement du DualSense et atteint le tutoriel de déplacement à la troisième personne avec le marqueur d’objectif. Le mainteneur constate également la correction du flou dans la fenêtre du jeu. À caméra fixe, 160 images en 30,000633 secondes donnent 5,33 FPS. L’image reste nette. Trois échantillons du profil ne montrent aucun draw/dispatch rejeté ni calcul non pris en charge ; il reste 12 liaisons de stockage non résolues et 234,6 Mio relus depuis le GPU par image. Ce n’est ni une comparaison de vitesse ni un nouveau test de commande de déplacement.",
      "imageAlt": "Premier tutoriel de déplacement ASTRO BOT avec un monde net, ASTRO et le marqueur d’objectif"
    },
    "astro-bot-compute-dcc-20261101": {
      "title": "Flou du lieu du crash corrigé dans une comparaison au sein du même processus",
      "summary": "Les anciennes métadonnées d’effacement DCC supprimaient le résultat net du calcul avant le bloom. En activant, désactivant puis réactivant sa conservation dans une même session Vulkan, le monde devient net, flou, puis net à nouveau. Les effets et constantes de mélange restent actifs. Les 606 tests GPU/Vulkan et 18 cas sur GPU natif passent. Invite de réveil DualSense : 4,77 / 4,80 / 4,67 FPS, correction activée/désactivée/activée, 30 secondes par intervalle. C’est une correction visuelle, pas un gain de vitesse ni une mesure de déplacement libre. RTX 3070 Ti, Speed, profil 1080p pour la version exacte ; HDR 2432×1368 et cibles finales 4K conservés. Il reste 12 liaisons de stockage non résolues et environ 255,9 Mio relus depuis le GPU par image. Les lignes du profil ne montrent aucun draw/dispatch rejeté ni calcul non pris en charge. Les niveaux suivants, la justesse graphique complète et la fin du jeu ne sont pas vérifiés.",
      "imageAlt": "Lieu du crash ASTRO BOT net avec l’invite DualSense après réactivation de la conservation DCC"
    },
    "astro-bot-blend-constants-20261101": {
      "title": "Vulkan : conserver la scène lors du bloom",
      "summary": "La passe de bloom demandait une constante de mélange de destination de 0,9, mais Vulkan utilisait zéro et effaçait la scène nette. Le moteur transmet désormais les quatre constantes du jeu et réutilise les pipelines quand elles changent. Les effets restent actifs. Les 605 tests GPU/Vulkan et les vérifications GPU natives réussissent. La comparaison visuelle sur le site du crash reste à faire ; aucun gain de FPS n’est annoncé. Suivi : les constantes de mélange seules n’ont pas supprimé le flou en jeu. Un effacement DCC périmé a également été identifié ; l’entrée calcul/DCC suit cette correction."
    },
    "astro-bot-uniform-samplers-20261101": {
      "title": "Vulkan : résolution des samplers conditionnels",
      "summary": "Un sampler introuvable faisait rejeter un draw sur le lieu du crash. Sa résolution vérifie maintenant les branches uniformes à partir des entrées actuelles du shader, sans choisir un sampler au hasard ni ignorer les draws. Les 603 tests GPU/Vulkan et la compilation passent ; la reproduction privée du shader retrouve le sampler. Le nouvel exécutable atteint le titre. L’image et les performances sur le lieu du crash restent à vérifier ; le flou n’est pas annoncé comme corrigé."
    },
    "astro-bot-crash-site-copies-20261101": {
      "title": "Vulkan : contrôle sur le site du crash et coût des transferts",
      "summary": "Le contrôle est confirmé après avoir secoué la DualSense et utilisé le stick gauche. Quatre intervalles de jeu immobiles donnent 4,67–5,16 FPS ; le regroupement des transferts de fin de travail ne démontre aucun gain en jeu. Un flou prononcé, un draw en échec par image profilée et 12 liaisons de stockage non résolues persistent. Les grandes copies CPU contiguës utilisent le pool existant ; les chemins à un seul participant et avec espacement des lignes sont conservés. Les 601 tests GPU/Vulkan passent. Un gain de copie isolé ne constitue pas un gain de FPS. Le titre après chauffe donne 12,67 contre 12,69–12,71 FPS, sans gain global significatif établi. Une comparaison ultérieure dans le même processus, avec le tutoriel de déplacement visible, donne 5,51 / 5,56 / 5,56 / 5,44 FPS (désactivé/activé/activé/désactivé), soit environ +1,4 % sur cette série. Les lectures depuis le GPU restent à 234,6 Mio par image.",
      "imageAlt": "ASTRO contrôlable sur le site du crash ; le flou de la scène persiste"
    },
    "astro-bot-linear-readbacks-20261101": {
      "title": "Vulkan : lectures groupées des images, +0,95 % à l’écran titre",
      "summary": "Les résultats indépendants partagent désormais un transfert GPU avant notification de fin. Les tests natifs sur trois images réduisent les soumissions de 4 à 2 en préservant les données CPU ; les zones qui se chevauchent gardent le chemin précédent. Les 271 tests Vulkan passent. Quatre mesures de 45 secondes reproduisent 11,71 FPS sans regroupement et 11,82 avec. Le volume lu et 12 liaisons de stockage non résolues restent inchangés. Aucun gain en jeu n’est encore mesuré.",
      "imageAlt": "Écran titre d’ASTRO BOT après regroupement des lectures d’images linéaires"
    },
    "astro-bot-1080p-title-20261101": {
      "title": "Profil 1080p vérifié : comparaison sur l’écran-titre",
      "summary": "Pour l’exécutable exact PPSA21564 v01.018.000, SHA-256 et 13 contrôles d’octets protègent le patch 1080p en mémoire ; les fichiers du jeu restent intacts. RTX 3070 Ti, Vulkan : 11,10 → 11,63 FPS sur 90 secondes, puis 11,05 → 11,43 FPS sur 60 secondes (+3,5–4,8 %). Certaines cibles 2432×1368 et 4K subsistent. 18 tests réussis.",
      "imageAlt": "Écran-titre d’ASTRO BOT avec le profil 1080p vérifié"
    },
    "astro-bot-1080p-wakeup-20261101": {
      "title": "Invite de réveil sur le site du crash : 4,63 FPS",
      "summary": "Le test avec patch atteint l’invite DualSense : 278 images / 60,0004 s = 4,63 FPS. Des séquences d’introduction donnent 9,92 et 7,50 FPS. Ces scènes n’ont pas de mesure équivalente sans patch ; le contrôle libre n’est pas confirmé dans ce test. Transferts importants, flou et avertissements de sampler persistent. Le gain de l’écran-titre ne prouve pas un gain en jeu.",
      "imageAlt": "Scène de réveil floue d’ASTRO BOT avec l’invite DualSense"
    },
    "keywe-save-slots-20261030": {
      "title": "Création des sauvegardes corrigée ; le tutoriel initial est accessible.",
      "summary": "Version de développement du 30 octobre, Vulkan : correction de la réponse de disponibilité de la mémoire de sauvegarde et chargement différé du module Dialogs.prx fourni avec le jeu. Le panneau vide et inactif est corrigé sans modifier le jeu. Une nouvelle sauvegarde est écrite sur disque et reste disponible après redémarrage. Le test atteint le tutoriel du bureau de poste avec les deux kiwis et les indications de déplacement et de saut. Playable · Completable, confirmé par le responsable du projet le 30 octobre 2026.",
      "imageAlt": "Tutoriel de KeyWe dans le bureau de poste avec deux kiwis et les commandes de déplacement, saut et accélération"
    },
    "super-woden-gp-d3d12-fonts-20261030": {
      "title": "Texte de la carte rétabli sous DirectX 12",
      "summary": "Version de développement du 30 octobre : les transferts DMA_DATA manquants laissaient les atlas de polices remplis de 0xCD. Leur implémentation rétablit les libellés, les crédits et la ligne INFO, y compris les accents français. Les 48 tests D3D12 et les tests GPU natifs réussissent. Un second essai de 72,4 secondes atteint la carte sans erreur ni rejet dans le journal ; les courses restent non vérifiées.",
      "imageAlt": "Carte de Super Woden GP sous DirectX 12 avec libellés français, crédits et ligne INFO lisibles"
    },
    "super-woden-gp-d3d12-startup-20261030": {
      "title": "DirectX 12 atteint la carte après les logos",
      "summary": "La version de développement du 30 octobre ajoute les cibles et textures RGBA16F, les valeurs matérielles par défaut des entrées de fragment, les textures 3D et l’échantillonnage R16_UNORM. Sur RTX 3070 Ti en 1920×1080, un essai de 120,6 secondes avec entrées scriptées atteint la carte sans les arrêts précédents ; le dispositif de surveillance termine le test. Le pic de mémoire privée mesuré est de 4 227 Mio. Les 46 tests D3D12 et les vérifications GPU réussissent, dont 1 360 comparaisons de textures volumiques. Plusieurs libellés restent des rectangles pleins. La limite de diagnostic de 30 FPS n’est pas une mesure ; les courses, la qualité audio et la stabilité prolongée restent non vérifiées.",
      "imageAlt": "Carte de Super Woden GP capturée par le moteur DirectX 12 : les icônes apparaissent, mais plusieurs libellés sont des rectangles pleins"
    },
    "super-woden-gp-ui-orientation-20261029": {
      "title": "Deux corrections Vulkan rétablissent l’orientation de l’interface",
      "summary": "Les copies GPU appliquent immédiatement le retournement Y ; les tracés plein écran avec buffers de sommets exécutent le shader invité. La carte capturée est correctement orientée. Les 267 tests Vulkan et les vérifications ciblées réussissent ; la croissance mémoire reste à résoudre. Build de développement.",
      "imageAlt": "Carte de Super Woden GP avec libellés, icônes, crédits et ligne INFO correctement orientés"
    },
    "super-woden-gp-dealer-check-20261029": {
      "title": "Concessionnaire capturé dans le même essai automatisé",
      "summary": "Le même essai limité atteint le concessionnaire avec BUY/EXIT et les statistiques du véhicule correctement orientés. Capture du moteur de rendu, sans essai de course. La limite de diagnostic de 30 FPS n’est pas un benchmark ; commandes manuelles, son et sauvegardes non vérifiés.",
      "imageAlt": "Concessionnaire de Super Woden GP avec voiture bleue, BUY, EXIT et statistiques correctement orientés"
    },
    "oxide-room-104-raster-startup-20261029": {
      "title": "Écran noir après Croix franchi grâce au rendu sans ray tracing",
      "summary": "PPSA07653 v01.000.000, version en développement du 29 octobre : le lanceur sélectionne le mode -noraytracing d’Unreal via un fichier de commande virtuel. Les fichiers installés restent intacts ; le lancement normal dépasse le blocage graphique reproduit. Le test comparatif atteint l’introduction animée, les sous-titres et l’invite GET UP, avec plus de 2 600 images sans arrêt de file ni plantage invité. Le ray tracing complet échoue encore sur les appels dynamiques de shaders et la préparation BVH. Contrôle du personnage, suite du jeu, exactitude graphique et qualité du son audible restent non vérifiés.",
      "imageAlt": "Logo OXIDE Room 104 avec les invites GET UP et Options ; image finale exportée, sans preuve de contrôle du personnage"
    },
    "quake2-d3d12-cubemaps-20261029": {
      title: "DirectX 12 : tableaux de textures, niveaux mip et filtrage anisotrope",
      summary: "La version en développement corrige la récupération des descripteurs de sommets via SCC et ajoute les tableaux cubiques/2D, les chaînes mip, les attributs plats et le filtrage anisotrope dans le shader. Les 324 tests GPU, 44 tests D3D12 et les vérifications GPU natives réussissent, dont 280 comparaisons complètes d’images pour les chaînes mip et 128 pour l’anisotropie. La capture montre l’avertissement initial ; la démonstration automatique et les FPS en jeu sous D3D12 restent à vérifier.",
      imageAlt: "Avertissement de photosensibilité de Quake II rendu par DirectX 12 natif ; écran de démarrage, pas de gameplay",
    },
    "quake2-d3d12-mrt-20261029": {
      title: "DirectX 12 : décompression de profondeur et cibles mixtes",
      summary: "La version de développement traite la passe observée de décompression de profondeur avec export nul et prend en charge jusqu’à huit cibles de couleur simultanées en RGBA8 UNORM/SNORM et RG16 float. Les 41 tests D3D12 et les vérifications GPU réussissent, notamment le mélange indépendant et la mise à jour unique de profondeur/stencil. La démo automatique de Quake II reste à vérifier de bout en bout ; aucun FPS en jeu sous D3D12 n’est établi. Les anciens résultats de jouabilité et captures concernent Vulkan.",
    },
    "quake2-d3d12-indirect-bias-20261029": {
      title: "DirectX 12 : rendu indirect et biais de profondeur des ombres",
      summary: "La version en développement du 29 octobre prend en charge les commandes de rendu indirect avec compteur et le biais fractionnaire de profondeur des ombres de Quake II. Les 39 tests unitaires D3D12 et tous les tests GPU réussissent. Le jeu atteint désormais MissingAttachment lors de la décompression de profondeur. Le menu, la démonstration automatique et les FPS restent non vérifiés sous DirectX 12. Les résultats jouables et captures précédents concernent Vulkan.",
    },
    "astro-bot-rgb-mask-performance-20261024": {
      "title": "La préservation exacte de l’alpha accélère une passe HDR",
      "summary": "Une passe RGBA16F limitée à l’écriture RGB sur NVIDIA passe de 161,45 à 3,59 ms en rejeu isolé. La sauvegarde et la restauration entières sur GPU préservent tous les bits alpha, les effets et la résolution. Les 267 tests Vulkan et la vérification exhaustive des valeurs alpha sur 16 bits réussissent. Comparaison de l’écran titre dans le même processus : 11,55 FPS avant, 12,20–12,35 FPS avec l’optimisation, activée par défaut dans le nouvel exécutable. Une mesure comparable en jeu reste à faire ; ces chiffres ne sont pas des FPS de gameplay."
    },
    "astro-bot-texture-min-lod-20261024": {
      "title": "Les textures diffusées corrigent la cinématique d’ouverture",
      "summary": "Image MIN_LOD empêche désormais de lire les niveaux de texture que le jeu n’a pas encore chargés. Le bruit coloré des panneaux et la lueur arc-en-ciel excessive disparaissent dans les plans d’ouverture répétés ; le responsable confirme la correction visuelle. Les 266 tests Vulkan et huit cas GPU natifs passent. De nouvelles captures avant/après documentent cette version en développement. Cinématique d’ouverture : 327 images / 30,0001754 s = 10,90 FPS. Ancienne mesure en jeu : 6,97 FPS dans une autre scène/version ; aucune accélération directement comparable. RTX 3070 Ti, Vulkan, sortie 1080p, scanout 4K piloté par le jeu. Version en développement.",
      "imageAlt": "Intérieur du vaisseau ASTRO BOT après la correction des textures, avec panneaux et surfaces des robots propres"
    },
    "astro-bot-compute-loops-20261024": {
      "title": "Troncature de la boucle de particules reproduite séparément",
      "summary": "Une charge Vulkan reconstruite s’arrête à 2 340 itérations sur 4 000 avec la limite de 65 536 blocs. Des limites finies plus élevées donnent des résultats complets identiques octet par octet. La limite compute générale passe à 1 048 576 passages de blocs, avec signalement explicite en cas de dépassement ; les tests GPU couvrent aussi une boucle complexe de 5 550 itérations. La cinématique intermédiaire présente encore des défauts de couleurs et de matériaux. Le gameplay de la version finale reste à vérifier ; aucun nouveau FPS ni correctif graphique complet n’est annoncé.",
      "imageAlt": "Cinématique intermédiaire d’ASTRO BOT avec robots, panneaux bruités et lueur colorée excessive"
    },
    "astro-bot-graphics-20261024": {
      "title": "Contrôle confirmé, corrections graphiques et deux nouvelles captures",
      "summary": "Les effacements RG16F DCC et la correction de propriété du cache préservent les textures préparées. Le mainteneur signale des graphismes corrigés après redémarrage. L’introduction atteint 8,87 FPS sur 266 images en 30 secondes ; les anciens 6,97 FPS proviennent d’une autre scène jouable. Les tests GPU natifs et 64 configurations de réécriture réussissent. Aucun compteur d’erreur ou de ressource non résolue sur les images d’introduction examinées ; la nouvelle vérification du site du crash reste à faire. Une capture ultérieure de la cinématique montre encore des surfaces tachetées et des artefacts de couleur ; les graphismes ne sont pas entièrement corrigés.",
      "imageAlt": "Introduction spatiale d’ASTRO BOT avec planète et astéroïdes après les corrections"
    },
    "gothic-ii-vulkan-20261215": {
      "title": "Gothic II démarre avec Vulkan et retrouve les couleurs de son introduction",
      "summary": "Les deux logos et la cinématique de début de partie s’affichent sans copie miniature en haut à gauche. Le premier dialogue avec Xardas affiche du texte sur fond sombre. La scène 3D manque et la jouabilité reste à vérifier.",
      "imageAlt": "Un groupe autour d’un feu de camp sous un grand rocher dans la cinématique d’ouverture"
    },
    "record-of-lodoss-war-vulkan-20261213": {
      "title": "Le jeu atteint le labyrinthe sous Vulkan après le correctif audio",
      "summary": "L’écran titre, le lancement d’une partie et les déplacements de Deedlit dans la première zone ont été vérifiés. Première image Vulkan · 1,46–1,92 s · 8/8. Le responsable du projet juge le jeu jouable jusqu’à la fin. Le test de la version de développement postérieure à la 0.3.7 porte sur la première zone.",
      "imageAlt": "Deedlit dans la première zone avec la barre de vie et la mini-carte"
    },
    "severed-steel-vulkan-20261213": {
      "title": "La fréquence d’images double presque dans le tutoriel de saut sous Vulkan",
      "summary": "La moyenne passe de 11,00 à 21,55 FPS. Sur une minute, les moyennes par tranche de cinq secondes vont de 20,4 à 22,0 FPS. Le test couvre une scène à caméra fixe avec l’option -noraytracing. Ces changements ont rejoint la branche main après la sortie de la version 0.3.7.",
      "imageAlt": "Tutoriel de saut de Severed Steel avec une bande bleue lumineuse sur le mur à escalader"
    },
    "raiden-iv-release-20261212": {
      "title": "Raiden IV · Vulkan · 0.3.7",
      "summary": "Sous Windows à 1080p sur une RTX 3070 Ti, Raiden IV atteint 127,56 FPS en moyenne sur 1 800 images du niveau 1-1 sans limite de fréquence. Les 60 images les plus lentes tombent à 87,72 FPS, sous les 120 FPS."
    },
    "severed-steel-exposure-20261021": {
      "title": "Clignotement des images noires corrigé au premier niveau",
      "summary": "Les données d’exposition du GPU atteignent désormais la mémoire CPU avant le signal de fin ; l’utilisateur confirme la disparition du clignotement. L’effacement du tampon de vitesse, le clipping de la position finale des sommets et les vues de profondeur en tableau à une couche sont corrigés. Dernière mesure immobile : 261 images / 30,0004 s = 8,70 FPS. RTX 3070 Ti, Vulkan, Speed, caches conservés, sortie 1920×1080 ; cibles internes jusqu’à 3264×1836. Aucun gain de vitesse n’est établi. Build de développement ; essais suspendus après cette vérification. La justesse complète du rendu reste à vérifier. Le ray tracing n’est pas implémenté ; le paramètre local -noraytracing reste nécessaire. Un premier candidat a échoué à allouer de la mémoire ; les 13 FPS ne sont pas atteints.",
      "imageAlt": "Severed Steel, Trash Compactor après la correction de l’exposition, avec objectif et indication de déplacement"
    },
    "severed-steel-gameplay-20261021": {
      "title": "Rechargement du niveau et contrôle du déplacement",
      "summary": "Continue atteint de nouveau Trash Compactor ; le déplacement au clavier est vérifié. Six relevés immobiles : 9,2–10,1 FPS, moyenne 9,75. Aucun défaut invité ni dispatch rejeté dans cet essai, mais les défauts visuels restent. La capture non retouchée affiche 8,3 FPS après l'intervalle mesuré ; la fin du jeu n'est pas vérifiée.",
      "imageAlt": "Severed Steel : Trash Compactor avec objectif, aide au déplacement et défauts graphiques sombres et mouchetés"
    },
    "severed-steel-menu-20261020": {
      "title": "Interface du menu rétablie ; ray tracing désactivé au démarrage",
      "summary": "Le shader RT initial échoue avec InvalidScalarCall, puis le thread de rendu dépasse son délai. Ajouter -noraytracing à ue4commandline.txt contourne localement ce chemin. La lecture de la taille scratch dans l'en-tête du shader et la correction de la présentation vidéo accompagnent le retour de New Game et du choix de difficulté. Le RT complet n'est pas pris en charge.",
      "imageAlt": "Severed Steel : choix de difficulté de New Game avec textes lisibles et bouton Play"
    },
    "raiden-iv-audio-rendering-20261017": {
      "title": "Statut Playable, correction audio partielle et nouvelle capture en jeu",
      "imageAlt": "Gameplay de Raiden IV avec le vaisseau, une formation ennemie, les tirs et le HUD ; score 14000",
      "summary": "Le responsable attribue Playable · Completable. Amélioration des voix NGS2, des effets ATRAC9, des passes et des descripteurs. Un passage du premier niveau atteint 39,75 FPS sur 1 193 images ; les combats suivants tombent vers 18–22 FPS. Musique de fond encore incorrecte et fin du jeu non vérifiée. Capture issue du moteur de rendu."
    },
    "astro-bot-storage-readbacks-20261016": {
      "title": "Moins de copies ; le titre atteint 20.07 FPS en moyenne",
      "summary": "Le moteur de rendu évite 26,125 Mio de copies obsolètes par image ; la recherche de files évite environ 117 vérifications répétées de pointeurs. La mesure continue donne 20.07 FPS sur 2 640 images, avec des blocs de 60 entre 18.39 et 21.68. Les 680 tests HLE, 274 tests Vulkan et 64 configurations natives d’écrasement réussissent. Douze liaisons de ressources non résolues et des défauts dans les cinématiques subsistent ; le contrôle du personnage reste non vérifié.",
      "imageAlt": "Écran-titre animé d’ASTRO BOT après optimisation des copies mémoire et de la recherche de files"
    },
    "astro-bot-resource-walks-20261016": {
      "title": "Préparation des ressources mise à jour : 17,83 FPS en moyenne au titre",
      "summary": "Les références aux données des shaders, les clés compactes, les empreintes de contenu et les masques d’écriture des boucles réduisent le travail CPU. Ignorer les opérations scalaires inertes sur CPU donne 17,85 → 17,88 FPS, sans gain établi. Le dernier test de 2 640 images atteint 17,83 FPS ; 582 tests GPU/Vulkan et cinq vérifications natives passent. Douze liaisons de ressources non résolues et des défauts cinématiques subsistent ; 20 FPS et le contrôle du personnage restent non confirmés.",
      "imageAlt": "Écran titre animé d’ASTRO BOT après les changements de parcours des ressources et de contrôle du contenu"
    },
    "astro-bot-resource-costs-20261015": {
      "title": "Coûts CPU réduits ; écran titre à 18,05 FPS en moyenne",
      "summary": "Les lectures contiguës de textures, l’initialisation temporaire réduite et les caches d’analyse statique diminuent le travail CPU. La nouvelle interrogation GPU donne 17,78 → 18,02 FPS en comparaison ; 2 640 images continues confirment une moyenne de 18,05 FPS. Les 573 tests GPU/Vulkan et la validation native passent. Douze liaisons de ressources non résolues et des défauts cinématiques subsistent ; le contrôle du personnage reste non vérifié.",
      "imageAlt": "Écran titre animé d’ASTRO BOT avec logo et invitation à appuyer sur une touche après optimisation des ressources"
    },
    "astro-bot-uniform-scan-20261015": {
      "title": "Réduire les lectures de l’analyse des branches",
      "summary": "Revue AnyPS5/KytyPS5 : 49 lectures CPU inutiles évitées par image et réutilisation des indices des instructions de texture compute. Comparaison tardive : 14,95 contre 14,91 FPS, 660 images par mode ; aucun gain établi, 25 FPS non atteints. 560 tests GPU/Vulkan et validation native réussis ; 12 liaisons de stockage restent non résolues. La spécialisation des branches graphiques uniformes a réduit les FPS et reste désactivée.",
      "imageAlt": "Titre ASTRO BOT pendant la validation des lectures et des textures"
    },
    "astro-bot-entry-scalars-20261015": {
      "title": "Réutiliser les lectures scalaires vérifiées",
      "summary": "AnyPS5 et KytyPS5 examinés ; préparation redondante des tampons supprimée pour les lectures scalaires initiales prouvées. Titre : 14,92 contre 15,02 FPS, 660 images par mode ; aucun gain mesuré, 25 FPS non atteints. Environ 411 préparations évitées par image. 558 tests GPU/Vulkan et la validation graphique native réussissent.",
      "imageAlt": "Titre ASTRO BOT après validation des lectures scalaires"
    },
    "astro-bot-descriptor-semantics-20261014": {
      "title": "Lectures scalaires et descripteurs répartis",
      "summary": "L’examen d’AnyPS5 a permis de corriger les champs scalaires inutilisés et les descripteurs de texture bornés assemblés par plusieurs chargements. Titre : 14.97 FPS sur 660 images. 556 tests GPU/Vulkan et les tests natifs passent ; dix échecs RDNA2 existent aussi dans la version de référence. Nouvelle capture ; 25 FPS et contrôle du personnage non confirmés.",
      "imageAlt": "Titre ASTRO BOT après correction des descripteurs"
    },
    "astro-bot-draw-capture-20261014": {
      "title": "Capture des données et comparaison du cache",
      "summary": "Titre : 15,33 contre 15,22 FPS, 660 images par réglage. Les données non réutilisables ne sont plus copiées ni hachées. Un cache plus grand ne gagne pas de FPS ; la limite reste inchangée. 553 tests et les vérifications Vulkan passent. Nouvelle capture ; 25 FPS et contrôle du personnage non confirmés.",
      "imageAlt": "Titre ASTRO BOT après optimisation de la capture des données"
    },
    "astro-bot-storage-layouts-20261014": {
      "title": "Mémoire des textures et budgets exacts des boucles",
      "summary": "Comparaison du titre : 14.48 contre 14.26 FPS, 660 images par réglage. La conversion GPU préserve le remplissage ; les écritures complètes vérifiées évitent des chargements. Les analyses scalaires partagées respectent un budget exact. 551 tests et les vérifications Vulkan natives passent. Nouvelle capture ; 25 FPS et contrôle du personnage non confirmés.",
      "imageAlt": "Écran titre ASTRO BOT après les changements de mémoire des textures"
    },
    "astro-bot-static-analysis-20261014": {
      "title": "Analyse statique et textures 8/16 bits",
      "summary": "Comparaison du titre : 14.25 contre 14.19 FPS, 660 images par réglage. Réutilisation de l’analyse des appels/NGG, requêtes de tampons réduites et attentes Vulkan bornées. Transformations GPU 8/16 bits vérifiées ; les chargements storage plus lents restent désactivés. 548 tests passent. Nouvelle capture ; 25 FPS et contrôle du personnage non confirmés.",
      "imageAlt": "Écran titre ASTRO BOT après les changements d’analyse statique"
    },
    "astro-bot-scalar-merges-20261014": {
      "title": "Analyse scalaire et achèvement en file",
      "summary": "Comparaison équilibrée du titre : 13.79 contre 13.43 FPS, 660 images par réglage. Moins d’analyse répétée des shaders, indexation des tampons modifiés, mise en file des attentes satisfaites et copies volumineuses accélérées. 542 tests GPU/Vulkan passent. Nouvelle capture du titre ; 25 FPS non atteints, contrôle du personnage non vérifié.",
      "imageAlt": "Écran titre ASTRO BOT après optimisation de l’analyse scalaire"
    },
    "astro-bot-bounded-recording-20261014": {
      "title": "Enregistrement borné et vérification exacte de la mémoire",
      "summary": "Un budget de 250 μs pour enregistrer les commandes améliore la comparaison équilibrée du titre de 11.69 à 12.43 FPS. Les changements mémoire suivants donnent 12.55 contre 12.49 FPS : aucun gain supplémentaire établi, mais 26,125 Mio de hachage redondant évités par image. 537 tests GPU/Vulkan et 64 configurations de réécriture passent. Nouvelle capture du titre ; 25 FPS et contrôle du personnage non vérifiés.",
      "imageAlt": "Écran titre ASTRO BOT après limitation de l’enregistrement des commandes"
    },
    "astro-bot-scalar-checkpoints-20261014": {
      "title": "Instantanés et transferts scalaires réduits",
      "summary": "Les instantanés de registres occupent moitié moins de place tout en conservant le suivi des dépendances. Seules les valeurs scalaires utilisées par le shader sont écrites. Les 535 tests GPU/Vulkan passent ; les vérifications natives utilisent des tampons remplis de valeurs non nulles et couvrent les entrées changeantes, boucles, pixels et préparation parallèle/partagée. L’écran titre atteint 11,62 FPS sur 1 320 images. La comparaison équilibrée des transferts mesure 11,79 contre 11,69 FPS, 660 images par réglage : seulement 0,9 % d’écart observé. Aucune nouvelle capture ni vérification du contrôle du personnage ; 25 FPS restent hors d’atteinte."
    },
    "astro-bot-cpu-baselines-20261014": {
      "title": "Moins de copies d’images sur le CPU",
      "summary": "Des empreintes des texels remplacent les copies conservées ; la lecture contrôlée de la mémoire invitée évite la copie temporaire. Comparaisons du titre : 11,19 contre 10,83 FPS pour les empreintes, puis 11,51 contre 11,36 FPS en lecture directe, 660 images par option. Chaque étape évite une copie CPU de 26,125 Mio par image. 32 configurations natives valident le remplissage, les nouvelles écritures CPU, les empreintes indisponibles, les annulations et le repli ; la publication des mips passe aussi. Pas de nouvelle capture ni de vérification visuelle ou des commandes. Le seuil de 25 FPS reste à atteindre."
    },
    "astro-bot-relative-moves-20261014": {
      "title": "Accès indirects aux registres des shaders",
      "summary": "Les déplacements indexés par M0 préservent désormais les lectures et écritures indirectes, les masques d’exécution et les boucles. 128 vérifications GPU et 534/534 tests GPU/Vulkan réussissent. L’animation du titre après préchauffage atteint 10,85 FPS sur 1 320 images, comme la version précédente. Aucun nouvel échec de dessin ou de dispatch dans le journal. Pas de nouvelle capture ni de vérification visuelle ou des commandes ; l’objectif de 25 FPS reste à atteindre."
    },
    "astro-bot-full-stores-20261014": {
      "title": "Écriture complète des images vérifiée",
      "summary": "Une analyse conservatrice du shader évite de charger les anciens pixels de sortie tout en préservant le remplissage, les écritures CPU plus récentes et la récupération après annulation de la préparation. Les tests GPU avec commandes immédiates et groupées réussissent, ainsi que 532 tests GPU/Vulkan. Comparaison du titre : 9,45 FPS activé contre 9,36 désactivé, 660 images par réglage, avec 25,38 Mio de transferts évités par image. La première comparaison des anciennes surfaces donne 9,64 contre 9,67 FPS, mais ne supprime aucune relecture. L’objectif de 25 FPS reste non atteint ; aucune nouvelle capture ni validation du contrôle du personnage. Avec les surfaces DCC soumises aux mêmes vérifications de couverture, le résultat final atteint 10,95 contre 9,68 FPS (660 images par réglage, environ 13,1% plus rapide), avec une relecture de surface évitée par image. Les tests natifs préservent aussi les métadonnées DCC."
    },
    "astro-bot-native-layouts-20261014": {
      "title": "Transferts natifs d’images : exactitude et FPS",
      "summary": "Les tests GPU préservent les texels, le remplissage et les écritures CPU plus récentes. Les lectures exactes des buffers préservent les zones déjà publiées ; les lots de fin réutilisent les copies anticipées valides. Les 259 tests Vulkan réussissent. Phases comparables de l’écran-titre : 9,42 FPS avec les transferts natifs contre 9,55 avec le CPU ; après la correction de prélecture, 9,50 contre 9,55 FPS. Ces transferts expérimentaux restent désactivés par défaut. Les lectures de plages internes exactes n’ont pas été utilisées dans leur mesure. L’objectif de 25 FPS reste non atteint ; aucune nouvelle capture ni validation du contrôle du personnage."
    },
    "astro-bot-gds-publication-20261014": {
      "title": "Ordre GDS et nouvelles mesures de la séquence titre",
      "summary": "Les instantanés GDS différés préservent les compteurs après les réinitialisations suivantes ; les transferts groupés et les réécritures complètes des images passent les tests natifs. La séquence titre préchauffée affiche 9,20–9,65 FPS sur 20 secondes. Les comparaisons avec et sans les changements restent autour de 9–10 FPS, sans gain confirmé. Les 256 tests Vulkan passent. Les vues incompatibles imposent encore environ 20 Mio de relecture des cibles de rendu par image. Aucune nouvelle capture ni vérification des commandes : l’automatisation de la fenêtre était indisponible. L’objectif de 25–30 FPS reste à atteindre."
    },
    "astro-bot-performance-20261014": {
      "title": "Optimisation du rendu : mesures du titre et de la foule",
      "summary": "Version en développement du 14 octobre : environ 9–10 FPS sur la séquence de titre après préchauffage ; 46 images en 10 secondes (4,60 FPS) dans la foule. Le partage des états de commandes, l’analyse bornée des ressources, la récupération du cache et les transferts natifs GPU réduisent les coûts. 272/272 tests GPU et 256/256 tests Vulkan réussissent. Le dernier transfert 2D storage-to-color passe les tests natifs, sans mesure en jeu pour le moment. Des défauts graphiques persistent, le contrôle du personnage reste non vérifié et les 25–30 FPS ne sont pas atteints. Pas de nouvelle capture ; l’image date du 13 octobre."
    },
    "astro-bot-lighting-20261013": {
      "title": "La synchronisation des waves supprime les bandes d’éclairage",
      "summary": "Les branches scalaires communes à toute la wave et les barrières LDS convergentes corrigent les bandes répétées. Les limites BVH et pointeurs enfants opaques sont corrigés ; les instantanés PSR v9 optionnels terminent la requête capturée avec une limite de 16 384 blocs. Les images échantillonnées ensuite ne signalent aucun échec draw/dispatch, mais quatre programmes ont été rejetés avant activation. Des surfaces sombres/tachetées restent ; gameplay et gain FPS durable non vérifiés.",
      "imageAlt": "Cinématique d’arrivée d’ASTRO BOT avec un petit appareil et un vaisseau écrasé ; surfaces sombres et tachetées persistantes"
    },
    "astro-bot-startup-20261013": {
      "title": "Corrections du démarrage et de la corruption verte",
      "summary": "Les corrections JSON, APR, polices et shaders permettent d’atteindre la cinématique de diagnostic avec des alias locaux de polices et la propagation acoustique désactivée. La correction SDWA supprime la forte corruption verte ; ce premier essai rejette encore quatre programmes de calcul BVH. Le contrôle du personnage n’est pas établi.",
      "imageAlt": "Cinématique d’arrivée d’ASTRO BOT avec un petit appareil et un vaisseau écrasé ; surfaces sombres et tachetées persistantes"
    },
    "yotei-renderer-followup-20261013": {
      "title": "Améliorations communes du rendu et rejeux complets des calculs",
      "summary": "Version en développement du 13 octobre : la séquence arbre/réglages présente 38 images en 30,001 secondes (1,27 FPS). Les modifications réduisent les commandes Vulkan et copies de couches répétées, indexent les métadonnées des shaders, compactent les grands shaders de snapshots et libèrent la capacité superflue des images en RAM. Les tests natifs passent ; deux rejeux complets reproduisent à l’octet près les 26 et 25 tampons liés. Stries, éclairage incorrect, gros transferts et compilation initiale lente persistent. Le précédent blocage du parcours BVH reste ouvert : les captures ajoutent de la synchronisation. Les essais ont été arrêtés avec peu de mémoire disponible sous Windows. Contrôle du personnage et gain de FPS non confirmés ; le dernier changement mémoire n’a pas été mesuré en jeu.",
      "imageAlt": ""
    },
    "goat-simulator-3-gameplay-20261013": {
      "title": "Première capture en jeu à la ferme et mesure des FPS",
      "summary": "PPSA04158 v01.000.000 : Avec les fichiers complets, la version de développement existante termine le long chargement du monde et le trajet introductif. La chèvre, la boussole et la mission Goat Castle apparaissent ; déplacement au clavier vérifié. Médiane de 1,8 FPS (1,7–1,8), 30 relevés du compteur de fenêtre sur 30,011 secondes sans déplacement. RTX 3070 Ti, sortie 1080p, cibles internes jusqu’à 3200×1800, profil Speed ; caches conservés. La scène et le HUD restent inversés verticalement après fermeture de la pause ; les transitions de menu dupliquent des parties de l’image. Défauts de matériaux, images de stockage 3D non prises en charge et liaisons de ressources non résolues persistent. Qualité audio, rechargement, multijoueur et fin du jeu non vérifiés.",
      "imageAlt": "Scène contrôlable de Goat Simulator 3 à la ferme avec chèvre, boussole et mission affichées à l’envers"
    },
    "minecraft-legends-gameplay-20261013": {
      "title": "Correction de la base de campagne et première capture en jeu",
      "summary": "Le renommage réel remplace les erreurs de fonction non prise en charge et permet à LevelDB de créer CURRENT. Les 653 tests HLE réussissent. Le nouvel essai atteint le tutoriel contrôlable, mais de graves défauts graphiques et textuels persistent. Version de développement, sans validation du jeu complet.",
      "imageAlt": "Tutoriel de Minecraft Legends avec héros à cheval, cœurs de vie, couleurs altérées et zones noires"
    },
    "police-simulator-career-20261012": {
      "title": "Création de carrière et sélection du quartier atteintes",
      "summary": "PPSA05831 v01.000.000: Le démarrage, New Career et la confirmation du quartier fonctionnent. Un vert intense corrompt le fond du menu ; interface retournée et copies récursives gênent le choix du service. Le jeu dans la rue n’a pas été vérifié.",
      "imageAlt": "Menu principal de Police Simulator avec un fond vert fortement corrompu"
    },
    "monster-boy-gameplay-20261012": {
      "title": "Premier niveau contrôlable atteint",
      "summary": "PPSA02787 v01.000.004: Après correction des requêtes de ports NGS2, des pressions brèves et des services de sauvegarde, New Game enregistre et charge le premier niveau. Le déplacement a été vérifié ; de grands polygones noirs subsistent.",
      "imageAlt": "Premier niveau de Monster Boy avec interface, personnage, cabane et polygones noirs"
    },
    "oxide-room-104-startup-20261011": {
      "title": "L’avis de sauvegarde s’affiche ; des erreurs de shaders et de file suivent.",
      "summary": "PPSA07653 v01.000.000: Deux lancements passent l’édition de liens. Croix automatique mène à un écran noir avec erreurs FLAT, IMAGE_BVH_INTERSECT_RAY, InvalidScalarCall et DMA_DATA. Le lancement clavier seul affiche l’avis de sauvegarde. Gameplay non vérifié.",
      "imageAlt": "Avis de sauvegarde d’Oxide Room 104 avec icône blanche et invite Croix OK sur fond rouge sombre"
    },
    "medieval-dynasty-startup-20261011": {
      "title": "Le menu apparaît, mais son décor et son texte sont à l’envers.",
      "summary": "PPSA07933 v01.413.001: Le programme atteint le menu principal. Fond, logo et options sont inversés verticalement. Croix automatique ne lance aucun niveau pendant ce test ; gameplay non vérifié.",
      "imageAlt": "Menu de Medieval Dynasty avec village enneigé, logo et texte inversés verticalement"
    },
    "charons-staircase-startup-20261011": {
      "title": "L’introduction illustrée mène à la route forestière.",
      "summary": "PPSA06603 v01.000.000: Le programme atteint la première route forestière en 3D. Une image de transition dure 32,342 s, dont 26,810 s de défauts de cache des pipelines graphiques. La scène s’affiche ; commandes et jouabilité restent non vérifiées.",
      "imageAlt": "Route forestière de Charon’s Staircase avec arbres sombres, éclairage intense et reflets optiques"
    },
    "pac-man-world-re-pac-startup-20261011": {
      "title": "Le film et l’écran titre s’affichent ; les couleurs du film sont incorrectes.",
      "summary": "PPSA06399 v01.000.002: Le programme initialise Unity et atteint le titre et les conditions après le film d’ouverture. Les couleurs du film sont fortement déformées. Croix automatique alterne les écrans de démarrage ; le gameplay n’est pas vérifié.",
      "imageAlt": "Logo PAC-MAN WORLD Re-PAC et invite Croix sur une île sombre"
    },
    "keywe-pthread-audio3d": {
      "title": "État d’annulation des threads et imports Audio3d débloquent le démarrage",
      "summary": "Implémentation de l’état d’annulation par thread, du retour de l’ancien état et de la validation des arguments, ainsi que de sept API Audio3d avec files PCM propres, position/gain et mixage stéréo simultané. Les 635 tests HLE réussissent. Le choix de sauvegarde est atteint, mais l’écran noir suivant reste à corriger. Audio spatial complet et gameplay non confirmés. Version en développement.",
      "imageAlt": "Panneau SAVE SLOT de KeyWe avec trois cases vides et indications Select/Delete sur fond noir"
    },
    "super-woden-gp-pthread-cleanup": {
      "title": "Les gestionnaires de nettoyage des threads débloquent le démarrage de Unity",
      "summary": "Implémentation de __pthread_cleanup_push_imp et __pthread_cleanup_pop_imp avec une liste LIFO par thread invité dans la mémoire fournie par l’appelant. Pop retire l’entrée avant le rappel ; pthread_exit exécute les gestionnaires restants avant les destructeurs TLS. Les 627 tests HLE passent. Un troisième lancement atteint le menu sur la carte avec des entrées Cross/Down automatiques. La capture affiche 71,8 FPS, mais des libellés inversés et des couleurs de drapeaux incorrectes subsistent. Courses non testées. Version de développement.",
      "imageAlt": "Menu principal sur la carte de Super Woden GP après la correction du démarrage, avec des libellés encore inversés"
    },
    "arcade-spirits-pthread-semaphores": {
      "title": "Les sémaphores pthread à compteur débloquent le démarrage et l’introduction",
      "summary": "scePthreadSemInit, Wait, Trywait, Post et Destroy utilisent le stockage commun des sémaphores. L’attente suspend le thread et consomme des jetons ; Post réserve un jeton avant de réveiller son destinataire. Attente non bloquante sans jeton, débordement, identifiants périmés et destruction avec attente en cours renvoient des erreurs. Les 625 tests HLE passent. Le runner recompilé et signé atteint le menu à une médiane de 252,9 FPS sur 30 relevés ; un second essai avec Cross automatique ouvre l’introduction avec des sous-titres lisibles. Commandes manuelles, gameplay et qualité audio non vérifiés. Version de développement.",
      "imageAlt": "Vidéo d’introduction Fist of Discomfort 2 Pro Tour dans Arcade Spirits avec sous-titres lisibles ; compteur à 200,3 FPS"
    },
    "arkanoid-fiber-startup": {
      "title": "Démarrage avec fibres corrigé et grands atlas du menu rétablis",
      "summary": "Implémentation de sceFiberGetInfo, sceFiberRename, pthread_mutexattr_setpshared privé au processus et d’un véritable fsync, également utilisé par sceKernelFsync. Les piles HLE propres à chaque fibre évitent les débordements ; la migration synchronisée permet de reprendre les tâches de chargement sur un autre thread. Une limite distincte de 512 Mio pour les transferts d’images échantillonnées accepte les atlas BC7 16K sans relever les limites des tampons d’image. Les 623 tests HLE et 244 tests Vulkan passent ; le runner recompilé et signé atteint le titre et le menu des modes lors des lancements répétés. Médiane du menu : 45,6 FPS sur 30 relevés. Gameplay non vérifié ; version de développement.",
      "imageAlt": "Illustration du titre Arkanoid: Eternal Battle rétablie avec l’invite START ; compteur à 138,0 FPS"
    },
    "raiden-iv-startup-depth": {
      "title": "Démarrage corrigé ; les effacements de profondeur rétablissent le premier niveau",
      "summary": "Le chargeur distingue les métadonnées de version de bibliothèque des tables dynamiques au lieu de lire un segment absent de 39 octets. Les requêtes de fichiers et de racks NGS2 ainsi que le cache des polices sont implémentés ; les textures compactées sur 16 bits utilisent le bon ordre de canaux. La transmission à Vulkan des effacements complets du plan de profondeur supprime le niveau noir. Le dernier essai avec saisie automatique atteint le premier niveau avec tirs et ennemis visibles. Les 921 tests du chargeur, de HLE et de Vulkan ainsi que deux vérifications natives des effacements sur GPU réussissent. Version de développement : lecture ATRAC9 du sampler, annulation des threads actifs et jouabilité complète restent inachevées.",
      "imageAlt": "Premier niveau de Raiden IV avec le vaisseau du joueur en train de tirer, les ennemis, le terrain et l’interface ; score 4090"
    },
    "dead-cells-level-menu-audio": {
      "title": "Composition de la scène et audio du sampler personnalisé corrigés",
      "summary": "Un raccourci de copie ignorait le mélange et remplaçait la scène éclairée par une image émissive noire. Le limiter au mélange par remplacement rétablit le niveau et le personnage. Le rack NGS2 personnalisé (0x4001) accepte maintenant format, blocs et hauteur ; le mix du menu passe du silence à un pic d’environ 0,12 de la pleine échelle. La musique n’a pas encore été confirmée à l’écoute. Sept lectures dans la première salle vont de 59,2 à 68,1 FPS ; combat, progression et sauvegardes ne sont pas testés.",
      "imageAlt": "Dead Cells dans le Quartier des prisonniers avec la salle éclairée, le personnage, le tutoriel et le HUD"
    },
    "dead-cells-ngs2-link": {
      "title": "Les fonctions audio NGS2 permettent à Dead Cells de se lier et d’atteindre le jeu",
      "summary": "La version de développement du 11 octobre implémente huit fonctions libSceNgs2 nécessaires à l’édition des liens de Dead Cells : la création du système audio et des racks dans un tampon du jeu, et les fonctions de géométrie audio 3D — repère de l’auditeur, atténuation avec la distance, cône, effet Doppler et panoramique entre haut-parleurs. Chaque appel observé réussit. Le menu principal s’affiche correctement, à 71–72 FPS selon le compteur de fenêtre ; en jeu, l’ATH et l’astuce du tutoriel apparaissent, mais le niveau et le personnage sont sombres. Le menu principal est muet, tandis que le jeu a du son.",
      "imageAlt": "Menu principal de Dead Cells avec l’illustration de la mise à jour Clean Cut"
    },
    "sarah-bounded-vertex-uploads": {
      "title": "Les plages de sommets prouvées réduisent les transferts de sprites",
      "summary": "La version de développement du 10 octobre transfère les plages de sommets nécessaires plutôt que des tampons de sprites surdimensionnés. Les transferts passent d’environ 78 à 4,9 Mio par image initiale. Déplacement, saut et écran de plateformes suivant sont vérifiés ; le précédent parcours complet reste documenté. Début, 60 secondes : médiane 198.25 FPS, plage 187.8–203.2. Après le réveil : 197.25 FPS ; écran suivant : 144.35 FPS (30 secondes chacun). Échantillons du compteur de fenêtre sur RTX 3070 Ti, sortie 1080p et son actif ; aucun minimum pour tout le jeu n’est établi.",
      "imageAlt": "Forêt initiale de Dreaming Sarah après réduction des transferts de sommets"
    },
    "subnautica-acm-convolution": {
      "title": "La réverbération ACM corrige le son retardé et corrompu",
      "summary": "ACM calcule désormais la réverbération par convolution et rejette l’attente du premier lot invalide. FMOD mélangeait auparavant un tampon non rempli, causant craquements, NaN et silence prolongé. Deux nouveaux lancements produisent du PCM valide en 11–13 secondes ; le responsable confirme un son clair. L’explication précédente liée à Options est retirée. Les 606 tests HLE passent. Brèves coupures, défauts graphiques et objectif de 30 FPS restent à traiter.",
      "imageAlt": "Menu de Subnautica pendant le test audio ACM"
    },
    "asterix-msaa-depth-passes": {
      "title": "La correction profondeur/pochoir MSAA accélère la forêt initiale",
      "summary": "La version de développement du 9 octobre conserve le nombre d’échantillons des passes profondeur/pochoir, rétablit les masques et supprime quatre relectures accidentelles d’image complète par frame. Dans la scène initiale immobile, la médiane du compteur FPS passe de 46,45 à 162,20 sur des mesures de 30 secondes, avec une RTX 3070 Ti et une sortie 1080p. Déplacements et première rencontre avec les Romains revérifiés. Les 233 tests Vulkan et les vérifications natives 2×/4× passent. Correction commune du moteur après 0.3.4, sans garantie de minimum sur tous les niveaux ni nouvelle partie complète.",
      "imageAlt": "Astérix dans la forêt initiale avec les jauges vertes de l’ATH après la correction MSAA"
    },
    "quake2-raw-pcm-audio": {
      "title": "Les blocs PCM rétablissent le son de Quake II",
      "summary": "La version de développement du 9 octobre traite les blocs PCM stéréo, les commandes compactes et les quanta NGS2 de 256 échantillons. Une capture audio de dix secondes de la démonstration passe du silence total au son, sans bloc de 10 ms entièrement silencieux. Routage et effets restent incomplets. Ce n’est ni une nouvelle partie complète ni un test FPS ; les 602 tests HLE passent.",
      "imageAlt": "Démonstration de Quake II pendant le test audio PCM"
    },
    "subnautica-audio-clock": {
      "title": "Horloge audio corrigée ; son et FPS du menu vérifiés",
      "summary": "Subnautica produisait déjà du son après confirmation de l’écran titre. La file limitée à un quantum conserve désormais les fractions de temps. Des mesures distinctes de 30 secondes affichent 14,4 FPS avec son, 14,9 sans sortie et 15,2 après correction ; ces compteurs ne prouvent pas un gain contrôlé. De courtes coupures subsistent dans les enregistrements longs.",
      "imageAlt": "Menu de Subnautica pendant le test de l’horloge audio"
    },
    "asterix-watched-video-buffers": {
      "title": "Le film d’introduction réutilise correctement ses tampons",
      "summary": "Le correctif du 9 octobre rétablit le démarrage avec le suivi des pages GPU activé. FFmpeg écrivait directement dans des pages vidéo invitées devenues protégées après le transfert des textures, bloquant la troisième image. Vidéo et audio utilisent désormais le tampon hôte existant avant de publier les écritures suivies. Le nouvel essai dépasse l’introduction et atteint le jeu. Les 597 tests HLE passent. Ce correctif est postérieur à 0.3.4 ; le statut de partie complète précédemment confirmé est conservé.",
      "imageAlt": "Partie d’Asterix après correction des tampons vidéo surveillés"
    },
    "jets-independent-audio-streams": {
      "title": "Flux distincts pour la musique et les effets ; nouvel essai audio",
      "summary": "Dans une capture audio de 20 secondes du menu, la proportion de blocs silencieux de 10 ms passe de 92,25 % sous 0.3.4 à zéro après correction. Deux séquences de combat actif de 13 secondes ne présentent pas non plus de tels blocs. Les enregistrements complets incluent du silence lors des transitions et après la mort. Des flux distincts remplacent les changements de périphérique ; la reprise conserve l’ordre PCM dans la file active. Les 596 tests HLE passent. Ce correctif est postérieur à 0.3.4 ; il ne constitue ni une nouvelle partie complète ni une comparaison contrôlée des FPS.",
      "imageAlt": "Combat sur Pirate Base lors du test audio du 9 octobre"
    },
    "jurassic-font-atlas-startup": {
      "title": "Démarrage corrigé pour l'atlas de police ; premier niveau atteint",
      "summary": "Le commit de développement a3d371e corrige la régression de démarrage introduite par Font HLE. La collection demandait U+007F lors de la construction de son atlas ImGui. Le rejet de ce caractère absent déclenchait l'assertion CalcGlyphInfo et arrêtait CarbonMainThread, tandis que les autres threads attendaient les commandes AGC en suspens. Les caractères absents utilisent désormais le glyphe .notdef de la police. Les deux nouveaux lancements ont dépassé ce point ; le premier niveau s'est affiché et la carte a répondu au clavier. Les 569 tests HLE ont réussi, y compris les vérifications de métriques et de rendu de toute la plage Latin-1. Cette entrée décrit la nouvelle vérification du démarrage et du premier niveau.",
      "imageAlt": "Premier niveau de Jurassic Park devant les portes du parc après correction du démarrage lié à l'atlas de police, rendu par PS5PCEM"
    },
    "yotei-cache-memory": {
      "title": "Coûts après l’arbre et mémoire des caches",
      "summary": "Le test atteint la cinématique 3D après l’arbre, avec un éclairage et des surfaces de personnages incomplets. L’arbre reste à 1,231 FPS ; un intervalle ultérieur affiche deux images en 30 secondes (0,067 FPS). Sur une image de transition de 198 secondes, 177 servent à créer les pipelines. Les images suivantes rechargent aussi 1,4–2,6 Gio de textures. Les variantes de shaders partagent désormais les données canoniques du programme ; les grands instantanés du cache pilote Windows utilisent un fichier temporaire mappé. Un test isolé de 256 Mio économise environ 256 Mio de mémoire privée supplémentaire avec des fichiers identiques. Les 21 tests de cache et trois tests Vulkan réussissent. Aucun nouveau gain de FPS ni contrôle du personnage n’est confirmé.",
      "imageAlt": "Écran de pause sur la cinématique incomplète après l’arbre"
    },
    "yotei-color-export-routing": {
      "title": "Masques de couleur et destinations des sorties",
      "summary": "Le moteur respecte désormais les masques de canaux du shader et associe les sorties couleur compactes aux bonnes surfaces, même avec des emplacements intermédiaires désactivés. Six tests Vulkan réussissent : pixels conservés, formats compactés différents et réutilisation du pipeline après changement du masque. Le mélange sur une surface UNORM compactée active reste non pris en charge. Les essais de compilation n’apportent pas de gain utile et ne sont pas activés en jeu. Le test mesure 1,231 FPS près de l’arbre et atteint la cinématique incomplète suivante ; le contrôle du personnage reste à confirmer.",
      "imageAlt": ""
    },
    "yotei-runtime-image-tables": {
      "title": "Tables de textures à l’exécution et cache disque rétabli",
      "summary": "Les petites tables indirectes de textures conservent désormais les adresses dans les données d’exécution : déplacer les textures ou modifier les collisions de hachage ne suffit plus à recréer un pipeline. Un test GPU valide trois passes correctes avec une seule compilation ; neuf vérifications Vulkan réussissent. Le processus a repris l’enregistrement du cache après suppression de copies de tests superflues. Les échecs sont signalés et réessayés en conservant l’ancien cache. Aucun gain de FPS en jeu ni contrôle du personnage n’est confirmé ; les bandes de l’arbre, l’éclairage et le mélange des couleurs compactées restent à corriger. Le nouvel essai affiche 37 images en 30,049 secondes en difficulté Medium (1,231 FPS), comme la mesure précédente devant l’arbre.",
      "imageAlt": "Menu de difficulté Medium avec tables de textures à l’exécution ; les bandes lumineuses de l’arbre persistent"
    },
    "yotei-selected-flat-reads": {
      "title": "Moins de lectures et de coûts de compilation",
      "summary": "Les lectures FLAT choisissent le tampon avant de lire ses données, en conservant les chevauchements, les adresses non alignées et les erreurs. Le test contrôlé réduit la compilation de 46,55 à 39,36 secondes et le pic de mémoire privée de 3,96 à 3,37 Go. La variante à boucle, plus lente, est abandonnée. Les vérifications Vulkan réussissent. Ce ne sont pas des FPS de jeu ; stries, rendu incomplet et contrôle du personnage non confirmé restent ouverts. Le runner installé affiche 37 images en 30,046 secondes devant l’arbre (1,231 FPS), sans gain de fréquence démontré.",
      "imageAlt": "Arbre au choix de difficulté ; les stries verticales restent visibles"
    },
    "yotei-compiler-memory-audit": {
      "title": "Première compilation et pression mémoire",
      "summary": "L’examen des threads actifs confirme une compilation du pilote pendant l’arrêt après l’arbre. Le module compute original prend 59,47 secondes et atteint 7,40 Go de mémoire privée lors d’un test isolé. Sa réutilisation depuis le cache prend 14 ms ; l’ancien cache est sauvegardé avant le nouvel essai du jeu. L’optimisation hors ligne de SPIR-V n’améliore pas sensiblement ce cas. Il s’agit de mesures du compilateur, pas des FPS du jeu. Les stries sur l’arbre et le rendu incomplet des scènes suivantes persistent ; le contrôle du personnage reste non confirmé.",
      "imageAlt": ""
    },
    "yotei-compact-shader-analysis": {
      "title": "Moins de mémoire pour les shaders ; 1,26 FPS à l’arbre",
      "summary": "L’IR de diagnostic inutilisé est libéré lors de l’exécution du flux décodé. À l’arbre, les tableaux supplémentaires de 648 analyses de shaders occupent zéro octet ; le code original et les instructions décodées sont conservés. L’essai présente 38 images en 30,044 secondes (1,26 FPS), dans la plage précédente, sans gain reproductible établi. Cinq tests ciblés et les essais Vulkan natifs d’images et de matériaux réussissent. Les stries sur l’arbre persistent et le contrôle du personnage reste non confirmé. Runner local et PDB mis à jour avec sauvegarde.",
      "imageAlt": ""
    },
    "yotei-sparse-regions-repeat": {
      "title": "Nouvel essai près de l’arbre : 1,23 FPS et limite mémoire",
      "summary": "L’exécutable local mis à jour présente 37 images en 30,043 secondes près de l’arbre (1,23 FPS), sans gain démontré par rapport aux 1,26 FPS précédents. Il atteint une cinématique 3D incomplète, avec de longues compilations initiales et un mélange de couleurs compactées non pris en charge. La protection de diagnostic arrête l’essai après 1 158 secondes à l’approche de la limite de mémoire engagée du système. Le contrôle du personnage reste non confirmé ; la capture montre des défauts de matériaux et d’éclairage.",
      "imageAlt": "Scène après l’arbre avec des matériaux et un éclairage incomplets"
    },
    "yotei-sparse-material-regions": {
      "title": "Indices de matériaux précis et shaders plus petits",
      "summary": "Le précédent essai près de l’arbre mesure 1,26 FPS ; les longues compilations initiales et la scène sombre suivante persistent. La recherche de textures conserve les indices possibles après masquage, sans parcourir tous les enregistrements intermédiaires. Les pages capturées contiguës partagent une région vérifiée. Un shader de fragment de test avec une grande table diminue de 22,8 % à résultat identique ; 12 tests mémoire et 26 tests de sampler passent la validation Vulkan. Le nouvel essai du jeu continue. Le gain de FPS et le contrôle du personnage restent à confirmer.",
      "imageAlt": ""
    },
    "yotei-integer-material-flat-reads": {
      "title": "Indices entiers des matériaux et lectures mémoire vérifiées",
      "summary": "La table capturée fournit désormais 84 textures 2D valides au lieu de 229 candidats comprenant de fausses images en tableau. Le jeu franchit cet accès puis révèle une lecture FLAT non prise en charge. Le nouveau chemin avec contrôle des adresses passe dix cas Vulkan ; 26 cas de samplers passent aussi. Le précédent essai près de l’arbre mesure 1,16 FPS, sans accélération démontrée. La compilation initiale et la pression mémoire causent encore de longues pauses. Les défauts d’éclairage persistent et le contrôle du personnage reste non confirmé.",
      "imageAlt": ""
    },
    "yotei-checked-material-samplers": {
      "title": "Sampler retrouvé ; fortes pauses persistantes après l’arbre",
      "summary": "L’essai combiné sampler/cache mesure 1,23 FPS à l’arbre et cinq images en 60 secondes après (0,083 FPS). Ce passage différent ne prouve pas une accélération. Le rejet initial du matériau est dépassé ; un accès ultérieur à une texture reste non pris en charge. Les tests des indices signés et 26 cas Vulkan passent. Rayures, éclairage incomplet et mélange des couleurs compactées restent à corriger. Le contrôle du personnage n’est pas atteint. Le candidat reste séparé ; le runner installé ne change pas.",
      "imageAlt": "Surfaces incomplètes des personnages après l’arbre"
    },

    "yotei-material-pointer-checks": {
      "title": "Arbre à 1,30 FPS ; pointeurs de matériaux",
      "summary": "Le nouvel essai présente 39 images en 30 secondes près de l’arbre et seulement quatre en 60 secondes dans la cinématique sombre. L’éclairage et les personnages restent incomplets ; le contrôle n’est pas confirmé. La relecture des données du shader identifie désormais 60 descripteurs de textures. Dix tests Vulkan vérifient les tables de matériaux et signalent tout enregistrement non pris en charge réellement sélectionné. La validation du correctif dans le jeu reste en cours.",
      "imageAlt": "Personnages incomplets dans la scène sombre après l’arbre"
    },
    "yotei-color-content-generations": {
      "title": "Nouveau test des couleurs et corrections du cache",
      "summary": "La variante UNORM mesure 1,23 FPS près de l’arbre. Une scène bloquée présente ensuite une image en 60 secondes, pas une cadence stable en jeu. Éclairage, géométrie et une passe de mélange restent défectueux. Les corrections suivantes du cache et de la mémoire passent sept groupes Vulkan et cinq tests du noyau ; leur gain en jeu et le contrôle du personnage restent à confirmer.",
      "imageAlt": "Scène sombre après l’arbre avec défauts graphiques non résolus"
    },
    "yotei-color-transfer-memory": {
      "title": "Transferts couleur partagés ; arbre à 1,40 FPS",
      "summary": "Les tampons de lecture individuels des cibles couleur sont supprimés. Luminosité et arbre présentent chacun 42 images en 30 secondes : environ 1,40 FPS contre 1,26. Les historiques de cache diffèrent, empêchant une attribution précise. Les bandes persistent ; le film illustré est atteint, sans contrôle du personnage confirmé.",
      "imageAlt": "Choix de difficulté devant l’arbre ; bandes lumineuses persistantes"
    },
    "yotei-illustrated-movie-compilation": {
      "title": "Film illustré atteint ; longues compilations de calcul",
      "summary": "La version mise à jour dépasse l’arbre et la cinématique sombre pour atteindre le film illustré. Le contrôle du personnage reste non confirmé. Le nouveau test de l’arbre reste à 1,26 FPS ; la réutilisation après lecture seule ne démontre aucun gain supplémentaire en jeu. Une image ultérieure prend 239,4 secondes, dont 234,9 pour créer les pipelines de calcul. L’augmentation du cache de textures coïncide avec le changement de scène et ne prouve aucune accélération. Éclairage, bandes et ressource de pixel shader manquante restent à corriger.",
      "imageAlt": "Film illustré après l’arbre et la cinématique sombre ; contrôle du personnage non confirmé"
    },
    "yotei-post-tree-texture-reuse": {
      "title": "Cinématique après l’arbre : compilation et rechargements de textures",
      "summary": "La version combinée atteint une cinématique très sombre après la configuration. Une image à froid prend 59,3 secondes, dont 35,4 pour créer les pipelines graphiques. Réduire les caches pour limiter la mémoire provoque plusieurs Gio de chargements de textures par image. Un test Vulkan distinct confirme que les lectures de storage images n’invalident plus les textures échantillonnées. Les FPS en jeu et le contrôle du personnage restent non confirmés ; des bandes et une ressource de pixel shader non résolue subsistent.",
      "imageAlt": "Cinématique très sombre après l’arbre ; contrôle du personnage non confirmé"
    },
    "yotei-array-layer-coherence": {
      "title": "Cohérence des couches : les détails de l’arbre réapparaissent",
      "summary": "Le suivi des surfaces couleur est limité aux couches sélectionnées : les couches voisines n’invalident plus leur contenu GPU. Les tableaux de textures compatibles actualisent les couches modifiées sur le GPU. Sur 30 secondes, l’arbre affiche 1,23 FPS contre 1,03 pour le témoin, avec une animation et un historique de cache différents. L’écorce est visible, mais les bandes lumineuses persistent. Le chargement suivant atteint encore la limite de mémoire ; le contrôle du personnage n’est pas confirmé.",
      "imageAlt": "Écorce et branches visibles, avec des bandes verticales lumineuses"
    },
    "yotei-candidate-visual-check": {
      "title": "Vérification du candidat : l’arbre reste étiré",
      "summary": "Le troisième essai mesure 1,30 FPS à l’arbre avec d’autres budgets de cache, mais l’image présente davantage de traînées. Rétablir la limite des cibles de rendu ne corrige pas visiblement le défaut. L’utilisateur ferme l’essai pendant la préparation de la scène ; le jeu après la cinématique reste non confirmé. Aucun gain de FPS vérifié ; l’exécutable installé reste la référence avant une comparaison visuelle contrôlée.",
      "imageAlt": "Vérification du candidat : l’arbre reste étiré"
    },
    "yotei-post-tree-dynamic-state": {
      "title": "Mesures devant l’arbre et réutilisation des pipelines graphiques",
      "summary": "Avant la modification, les mesures devant l’arbre donnent 0,83–0,97 FPS. Deux tentatives de poursuivre sont arrêtées volontairement près de la limite de mémoire engagée de Windows. Le biais de profondeur et les références stencil dynamiques éliminent 61 variantes redondantes sur 1 007 pipelines observés ; les tests GPU réussissent. Aucun gain de FPS en jeu n’est établi et les stries lumineuses persistent.",
      "imageAlt": "Arbre à l’écran de difficulté, avec des stries verticales lumineuses encore visibles"
    },
    "little-nightmares-saves-performance": {
      "title": "Sauvegarde et chargement vérifiés ; 3,73–4,46 FPS en jeu",
      "summary": "Les écritures et changements de taille des fichiers conservent les données ; Continuer recharge la première pièce après redémarrage. HTILE, les lectures GPU groupées et quatre threads de copie donnent 4,46 FPS près de la valise et 3,73 FPS après déplacement, sur deux mesures de 30 secondes. Le programme installé correspond à la version mesurée. Les 5 FPS, les matériaux corrects et un démarrage fiable restent à résoudre ; shaders omis et erreurs mémoire intermittentes sont documentés.",
      "imageAlt": "Six près de la valise dans la première pièce ; éclairage sombre et matériaux réfléchissants incorrects"
    },
    "little-nightmares-gameplay": {
      "title": "Première scène jouable atteinte : 2,16 FPS mesurés",
      "summary": "Les anneaux de calcul natifs corrigent l’arrêt reproductible après 510 images. L’écriture différée expose ensuite une erreur MallocBinned3 au lancement d’une partie ; un nouvel essai en écriture immédiate atteint le contrôle du personnage et 3 540 images avant l’arrêt volontaire. Deux mesures de 30 secondes donnent 65 images chacune, soit 2,16 FPS au total. Le profil active l’écriture immédiate. Les défauts graphiques et les sauvegardes vides subsistent.",
      "imageAlt": "Six et son briquet dans la première pièce, avec des défauts de matériaux et d’éclairage"
    },
    "little-nightmares-startup": {
      "title": "Écran titre rétabli après correction du démarrage et des descripteurs",
      "summary": "Correction des imports Trinity et IPMI, des événements graphiques natifs et de la validation des dimensions de dispatch. BITSET rétablit l’écran titre et la configuration initiale. Deux lancements atteignent le titre ; gameplay et stabilité prolongée restent non vérifiés. Un nouvel essai se termine après 120 secondes d’attente du thread de rendu pendant la configuration initiale ; la stabilité n’est pas établie.",
      "imageAlt": "Titre de Little Nightmares Enhanced Edition et invite Press X dans PS5PCEM"
    },
    "subnautica-performance-repeat-2": {
      "title": "Deuxième mesure après un nouveau lancement",
      "summary": "Nouveau processus, même exécutable et sauvegarde Survival : menu à 15,50 FPS ; deux mesures de 30 secondes sans pause et caméra fixe à 12,70 et 8,50 FPS, soit 10,60 FPS combinés. Sortie 1080p, Speed, caches chauds. Aucun arrêt de dix secondes dans ces intervalles, mais des retards plus courts persistent. Le lancement précédent donnait 9,52 FPS en moyenne. Cette variation ne correspond pas à une nouvelle optimisation ; les 30 FPS restent hors d’atteinte.",
      "imageAlt": "Site enneigé du crash et HUD de survie de Subnautica: Below Zero lors de la mesure du 3 octobre"
    },
    "subnautica-performance-repeat": {
      "title": "Nouvelle mesure avec le binaire actuel",
      "summary": "Vérification du 3 octobre, PPSA02457 v1.022.125 : le binaire installé restaure la sauvegarde Survival et affiche le site enneigé du crash et le HUD. Cette mesure porte sur la version actuelle après les changements communs du rendu pour GTA III ; aucun nouveau correctif n’est ajouté. Menu principal : 14,67 FPS. Deux mesures de 30 secondes, caméra immobile et jeu non suspendu : 7,27 et 11,77 FPS ; 9,52 FPS au total. La première inclut un blocage de 9,998 secondes. Sortie 1080p, préréglage Speed, caches chauds. La mesure valide précédente était de 7,93 FPS, mais ce n’est pas une comparaison contrôlée du gain. Les 30 FPS ne sont pas atteints.",
      "imageAlt": "Site enneigé du crash et HUD de survie de Subnautica: Below Zero lors de la mesure du 3 octobre"
    },
    "gta3-startup-reflections": {
      "title": "Fin des vidéos et mise à jour des reflets verts corrigées",
      "summary": "Le véritable lanceur atteint automatiquement le menu en 139 secondes sans les deux caches actifs de l’émulateur. Les effacements en attente des tampons et images s’achèvent avant les nouvelles faces des reflets, supprimant le voile vert et les reflets vert fluo observés. Les conditions uniformes évaluées sur les valeurs actuelles, avec contrôle des limites, retirent les références inactives de la préparation et du SPIR-V. La scène initiale testée ne signale aucune erreur de dessin/calcul ni de liaison de stockage non résolue. Les recherches indexées de ressources et les clés compactes de variantes réduisent la préparation répétée. Une mesure fixe au début donne 8,27 FPS ; 10 FPS restent non confirmés. Les ombres mobiles/dupliquées signalées et un appel rejeté avec seulement un shader de sommets à l’initialisation restent à l’étude.",
      "imageAlt": "Début du gameplay de GTA III avec l’exécutable installé mis à jour après correction du démarrage et des reflets"
    },
    "gta3-renderer-performance": {
      "title": "Couleurs, reflets et préparation des ressources corrigés",
      "summary": "Le programme installé mis à jour atteint Give Me Liberty avec contrôle du personnage. Les mesures à la position initiale donnent 8.10–8.97 FPS en mode Performance, Bloom et Motion Blur désactivés et Classic Lighting activé. Analyses scalaires partagées, copies de textures sur GPU et réduction des traitements auxiliaires complètent les corrections graphiques. Le rapport détaille réglages, mesures plus lentes et limites ; la jouabilité complète n’est pas établie.",
      "imageAlt": "Personnage et voiture de GTA III sur Callahan Bridge après correction des couleurs et des reflets"
    },
    "gta3-ngg-gameplay": {
      "title": "Exports NGG corrigés ; première mission et déplacement vérifiés",
      "summary": "Le programme installé atteint Give Me Liberty avec monde, personnage, véhicule, HUD et minicarte visibles. W déplace le personnage et D change sa direction. La correction générale NGG restaure les 32 couches de correction colorimétrique. La mesure donne 0,97 FPS ; surexposition verte, ressources manquantes, plantages et blocages intermittents persistent.",
      "imageAlt": "Personnage de GTA III courant vers une voiture sur Callahan Bridge, avec HUD et forte surexposition verte"
    },
    "gta3-ampr-startup": {
      "title": "Imports AMPR résolus ; écran des conditions atteint",
      "summary": "Version de développement du 2 octobre, PPSA03527 v1.007 : les 13 imports AMPR manquants sont résolus. Deux nouveaux processus atteignent l’écran lisible des conditions après un appui sur Cross pour dépasser un écran initialement vide. L’écran des conditions affiche environ 30 FPS. Les performances en jeu n’ont pas été mesurées. Le gameplay, les sauvegardes et la fidélité audio ne sont pas vérifiés. Des diagnostics de shaders et une émulation incomplète des attentes et compteurs subsistent.",
      "imageAlt": "Écran des conditions Rockstar de GTA III, rendu par PS5PCEM"
    },
    "gta3-pkg-extraction": {
      "title": "Alignement NAPS corrigé ; paquet entièrement extrait",
      "summary": "Les 48 fichiers sont extraits, dont eboot.bin, six modules et deux archives PAK. Les sommes de contrôle des deux index PAK correspondent et les 21 tests réussissent. Le démarrage fait l’objet d’un contrôle distinct."
    },
    "subnautica-startup": {
      title: "Plantage au démarrage dû à un en-tête de shader mal lu",
      summary:
        "Les premières sessions s'arrêtaient net à la même adresse invitée. Le lecteur de shaders d'Unity avait pris quatre octets de données de maillage pour une longueur de chaîne signée et écrit un terminateur en mémoire non mappée. Corriger le comportement des descripteurs de fichiers derrière cela a fait passer le titre au-delà du démarrage.",
    },
    "subnautica-menu-missing": {
      title: "Le menu manquait parce que l'initialisation audio restait bloquée",
      summary:
        "Le fond animé tournait déjà, mais aucun menu n'apparaissait : la coroutine d'initialisation de la plateforme s'était arrêtée dans FMOD, laissant à jamais vides les services que l'écran de démarrage attend. Ce furent les dernières mesures de l'ère 4K avant le passage au 1080p natif.",
      imageAlt:
        "Écran-titre de Subnautica: Below Zero sans son menu, rendu par PS5PCEM",
    },
    "subnautica-native-1080p": {
      title: "Sortie 1080p native et préparation des ressources moins coûteuse",
      summary:
        "L'affichage est passé au 1920×1080 natif, et le chemin graphique commun a cessé de recopier des structures d'instructions décodées pendant la préparation des ressources et l'interprétation scalaire. Play, Options et Credits sont lisibles ; les artefacts d'eau et d'éclairage subsistent.",
      imageAlt:
        "Menu de Subnautica: Below Zero en 1080p natif, rendu par PS5PCEM",
    },
    "subnautica-menu-performance": {
      title: "Une série de réductions côté CPU dans le chemin de dessin commun",
      summary:
        "Préparation des index, recherche de pipelines, instantanés de registres scalaires, sondage des files et initialisation de la mémoire de travail sont devenus moins coûteux un à un, tout cela sans condition propre à un titre. Le menu s'est fixé autour de 17 FPS — toujours loin de l'objectif de 30 FPS.",
      imageAlt:
        "Menu de Subnautica: Below Zero depuis le build de développement mesuré, rendu par PS5PCEM",
    },
    "subnautica-new-game": {
      "title": "Une nouvelle partie atteint la zone de départ",
      "summary": "Version de développement du 1er octobre, PPSA02457 v1.022.125 : le mode Survie charge le monde, joue l’introduction et affiche le site enneigé du crash avec son interface. Les corrections empêchent les écritures GPU périmées dans la mémoire CPU, les lectures répétées de tampons libérés et l’effacement des couleurs par les passes de profondeur. Ce test ne couvre pas une partie complète, la récupération des sauvegardes ni la fidélité audio.",
      "imageAlt": "Zone de départ enneigée de Subnautica: Below Zero avec son interface de survie, capturée dans PS5PCEM"
    },
    "subnautica-lighting-baseline": {
      "title": "Éclairage : chargement encore instable",
      "summary": "Trois essais supplémentaires de la version précédente ont échoué pendant le chargement ou la transition vers le monde, après deux essais ayant atteint le jeu. Un thread peut s’arrêter tandis que le son continue et que la fenêtre reste noire. L’ancien journal confirme aussi qu’un mip 1×1 remplaçait à tort la texture de base 512×512. Ces échecs sont consignés séparément de l’essai réussi ; la stabilité du chargement reste à établir."
    },
    "subnautica-colour-mips": {
      "title": "Échantillonnage des mips couleur corrigé sur le GPU",
      "summary": "La recherche de textures résidentes distingue désormais les niveaux mip et les couches. Les pyramides couleur complètes peuvent être assemblées sur le GPU. Un test RG32F à six niveaux vérifie les valeurs, une réécriture dans la même image et l’échantillonnage sans lecture supplémentaire vers le CPU ni nouvel envoi de texture ; 128 tests ciblés réussissent. Le jeu échoue encore au chargement, même en mode synchrone et avec 8192 entrées de cache. Le gain de FPS dans le monde et le résultat visuel final restent à vérifier."
    },
    "subnautica-windows-stack": {
      "title": "Les limites de pile Windows corrigent l’arrêt au démarrage",
      "summary": "Un exemple minimal quittait avec 0x40010006 lors d’une sortie de diagnostic Windows sur la pile HLE. Le changement de pile actualise désormais ses limites Windows et la sortie du code invité restaure l’état HLE. Les sorties ANSI/Unicode, 8 tests de pile et 9 tests du pont natif passent. Le binaire installé démarre sans débogueur ni redirection de TEMP et restaure la sauvegarde. Mesure sans pause : 7.93 FPS sur 30.02 secondes. Aucune comparaison contrôlée ; 30 FPS, fidélité graphique complète et stabilité prolongée restent non confirmés.",
      "imageAlt": "Subnautica: Below Zero — Windows stack-boundary fix, 2026-10-02"
    },
    "subnautica-resource-scratch": {
      "title": "Moins de travail sur les ressources ; avertissement stencil localisé",
      "summary": "Les grandes tables de textures indirectes quittent la pile des appels ordinaires. La résolution des pointeurs partage un état de registres immuable et initialise seulement la portion utile du bitmap. Les 72 tests et les vérifications Vulkan ciblées passent. Un nouveau processus charge la sauvegarde : 11.96 FPS sur 30.01 secondes sans pause. La météo et le préchauffage empêchent une comparaison contrôlée ; les 30 FPS ne sont pas atteints. L’avertissement restant concerne une passe stencil sans écriture de couleur. La correction graphique complète et la stabilité prolongée restent à vérifier. Une trace distincte révèle des mappages répétés de 4 Mio sous verrou mémoire. La réutilisation de l’engagement des pages et la suppression de requêtes natives doubles réduisent de 18 % la médiane du microtest de mappage ; le gain en jeu reste non démontré.",
      "imageAlt": "Subnautica: Below Zero — resource preparation build, 2026-10-02"
    },
    "subnautica-descriptor-unmap": {
      "title": "Réutilisation des tableaux de descripteurs et échecs unmap sécurisés",
      "summary": "Les tableaux de descripteurs sont réutilisés : leur pile passe de 753 720 à 56 octets sans changer le lot Vulkan. Un test distinct corrige les échecs unmap laissant des pages natives supprimées déclarées lisibles. Les 154 tests moteur/index, 29 tests mémoire et 60 tests de soumission passent, ainsi que les contrôles Vulkan incluant 4352 vues de textures. Le premier nouveau lancement restaure la sauvegarde ; une scène fixe non suspendue atteint 12,03 FPS sur 30,01 secondes. Météo et préchauffage empêchent une comparaison contrôlée. Une ressource scalaire reste non résolue. Les 30 FPS, la fiabilité du chargement et une partie complète ne sont pas vérifiés.",
      "imageAlt": "Subnautica: Below Zero — unpaused 12.03 FPS sample, 2026-10-02"
    },
    "subnautica-read-lease": {
      "title": "Pile de dessin réduite et lectures mémoire protégées",
      "summary": "Le stockage scalaire réutilisable réduit la pile de la fonction de dessin de 447 424 à 32 640 octets. Un autre plantage lors du hachage révèle une course entre vérification et lecture : les copies et hachages GPU conservent désormais le mappage jusqu’à leur fin. Le test de libération concurrente, 34 tests mémoire/tampons/index et 60 tests de soumission réussissent. Le premier essai restaure le monde sauvegardé avec 8,63 FPS sur 30,01 secondes sans pause. La météo et le préchauffage empêchent une comparaison directe avec les 10,00 FPS précédents. Une ressource de shader reste non résolue ; les 30 FPS et la stabilité prolongée ne sont pas confirmés. Une nouvelle tentative avec le même exécutable plante encore au chargement dans hash + 0xf0. Le test de lecture protégée réussit, mais ce plantage reste non corrigé ; le code appelant est en cours d’analyse.",
      "imageAlt": "Subnautica: Below Zero — guest read lease build, 2026-10-02"
    },
    "subnautica-overlap-world": {
      "title": "Deuxième restauration et mesure des chevauchements de tampons",
      "summary": "Un nouveau processus restaure à nouveau le même monde sauvegardé après la correction de la propriété des tampons. Les requêtes indexées conservent l’ordre des écritures et la limite de 4096 tampons. Une comparaison ABBA en pause donne 11,93–12,23 FPS en parcours linéaire et 12,30–12,43 avec l’index ; cet écart ne prouve pas un gain général. Une mesure distincte sans pause, caméra fixe, compte 300 images en 30,01 secondes : 10,00 FPS avec météo et givre variables. Les 154 tests backend/index et cinq vérifications Vulkan ciblées réussissent. Les 30 FPS, la stabilité prolongée et la correction complète du rendu restent à établir.",
      "imageAlt": "Subnautica: Below Zero — unpaused world, 2026-10-02"
    },
    "subnautica-save-recovery": {
      "title": "Le monde sauvegardé charge après correction de la propriété des tampons",
      "summary": "Une copie GPU vers la mémoire de 6 Mio recouvrait un objet corrompu lors du chargement. Le cache suit désormais la durée de vie des allocations et rejette les anciens résultats lorsque la même adresse est réutilisée. Le premier essai restaure le monde enneigé et permet de marcher, sans prouver une stabilité prolongée. Les 29 tests mémoire, 60 tests de soumission et quatre tests Vulkan ciblés réussissent. Agrandir le cache seul donne 9,93 → 9,10 FPS dans la même scène en pause ; la valeur par défaut reste inchangée. Les 30 FPS ne sont pas atteints.",
      "imageAlt": "Subnautica: Below Zero — recovered world, 2026-10-02"
    },
    "subnautica-save-metadata": {
      "title": "Écriture et métadonnées des sauvegardes corrigées ; chargement encore en échec",
      "summary": "La sauvegarde normale écrit et valide une archive de 213 388 octets, puis revient au jeu. Un nouveau processus reconnaît la sauvegarde avec la bonne date et durée, sans avertissement de corruption. Les corrections générales concernent les écritures POSIX et la structure complète des paramètres ; 52 tests de sauvegarde et de fichiers réussissent. La restauration du monde rencontre encore une corruption mémoire. Un contrôle distinct des tampons de commandes libérés passe 60 tests ; son lien avec cet échec reste indémontré."
    },
    "subnautica-vector-walk": {
      "title": "Analyse CPU des shaders allégée ; la scène reste à 7 FPS",
      "summary": "L’analyse CPU des ressources évite l’interprétation purement vectorielle tout en conservant les contrôles de dépendance et les instructions GPU. Une correction distincte invalide les deux mots des masques vectoriels écrits. Les 71 tests scalaires et neuf tests GPU réussissent. Les parcours isolés prennent 15–36 % de temps en moins ; la dernière mesure de 30 secondes atteint 7,00 FPS, sans gain comparatif contrôlé. Copies, préparation des ressources et soumissions restent coûteuses. Le clavier suit désormais le focus. Les échecs de chargement, une liaison non résolue et les 30 FPS restent à traiter.",
      "imageAlt": "Subnautica: Below Zero — 1920×1080 gameplay, 2026-10-02"
    },
    "subnautica-srgb-spans": {
      "title": "Écriture sRGB corrigée et plages mémoire des mipmaps conservées",
      "summary": "Le G-buffer et la sortie finale capturés demandaient du sRGB, mais utilisaient des attachments UNORM, ce qui assombrissait les couleurs à la lecture sRGB. Le moteur encode désormais les écritures couleur et préserve les octets encodés lors de l’affichage. Un test GPU vérifie l’échantillonnage, l’alpha et la sortie avec la validation Vulkan ; 129 tests ciblés réussissent. Les contrôles des mipmaps réutilisent leurs plages mémoire calculées. Le rapport décrit les essais en jeu et les limites restantes. Le nouvel essai atteint la zone enneigée avec des matériaux visiblement plus clairs et mesure 9,49 FPS sur 30,05 secondes (référence : 9,13 FPS). La météo et les effets diffèrent, ce qui empêche de confirmer un gain ; les 30 FPS, une liaison scalaire non résolue et les échecs intermittents de chargement restent à traiter.",
      "imageAlt": "Zone enneigée et interface de survie de Subnautica Below Zero après correction des écritures de couleur sRGB"
    },
    "subnautica-mip-coherence": {
      "title": "Mémoire des mipmaps : transferts répétés supprimés",
      "summary": "La trace du jeu révélait dix lectures de mipmaps RG32F par image (2730 Kio), suivies de nouveaux transferts vers le GPU. La validation distingue désormais une écriture GPU vérifiée d’un remplacement par le CPU. Les quatre cas Vulkan avec niveaux linéaires/compactés et suivi mémoire passent, ainsi que 129 tests ciblés. Dans le nouveau lancement, les transferts des cibles couleur du menu tombent à zéro : les dix niveaux restent sur le GPU. L’éclairage sombre, les chargements intermittents et l’objectif de 30 FPS restent à résoudre. La version atteint la scène enneigée : 260 images en 30,01 secondes sans déplacement donnent 8,66 FPS. Un gain global de fréquence d’images n’est pas établi.",
      "imageAlt": "Site enneigé du crash et interface de Subnautica: Below Zero après la correction des mipmaps ; éclairage encore sombre"
    },

    "yotei-intro-video": {
      title: "La vidéo d'intro se décode et se lit",
      summary:
        "Les unités d'accès H.264 que le titre confie à la bibliothèque vidéo invitée sont maintenant décodées sur l'hôte, converties depuis NV12 avec les coefficients BT.709, et cadencées à environ une image par intervalle d'affichage, pour qu'un titre qui fournit des images aussi vite qu'on les accepte ne brûle plus tout un film en quelques secondes. L'image du moteur derrière la vidéo restait noire : ce n'était donc qu'une étape de lecture.",
      imageAlt:
        "Une image d'intro de Ghost of Yōtei, décodée et affichée par PS5PCEM",
    },
    "yotei-bonus-notices": {
      title: "De l'intro aux avis de bonus et au calibrage de la luminosité",
      summary:
        "La lecture de l'intro est devenue continue à environ les 30 FPS natifs du flux, et la session a franchi le chargement en flux des ressources de menu jusqu'à l'indicateur de chargement, aux avis Digital Deluxe Bonus, Gift of the Northern Star et Pre-order Bonus, puis au calibrage de la luminosité — image du loup, instructions, curseur et glyphe de confirmation tous lisibles.",
      imageAlt:
        "Écran de calibrage de la luminosité de Ghost of Yōtei avec l'image du loup, rendu par PS5PCEM",
    },
    "yotei-difficulty": {
      title: "Le choix de difficulté s'affiche sur une scène 3D chargée",
      summary:
        "La composition du menu a atteint le choix de difficulté dessiné par-dessus une véritable géométrie 3D, avec des arbres et des parties du décor visibles et la musique du menu audible. Il a fallu plusieurs minutes d'intro et de chargement de scène, et les images arrivaient à 0,6 FPS.",
      imageAlt:
        "Choix de difficulté de Ghost of Yōtei sur une scène 3D chargée, rendu par PS5PCEM",
    },
    "yotei-tree-scene": {
      title: "Le son des films fonctionne et des scènes 3D tardives apparaissent",
      summary:
        "Les films d'intro ont gagné le son, démarrant en phase avec la piste au lieu de rester muets, après que l'ATRAC9 multicanal a été décodé en flux mono entrelacés sur des configurations de 2 à 36 canaux. La session a atteint des scènes 3D tardives dont celle de l'arbre, à 0,73 FPS, et la séquence de chargement suivante a perdu le périphérique Vulkan.",
      imageAlt: "Scène de l'arbre de Ghost of Yōtei, rendue par PS5PCEM",
    },
    "yotei-command-writes": {
      title: "Les écritures du processeur de commandes survivent à la relecture différée",
      summary:
        "Une écriture explicite du processeur de commandes dans un tampon de stockage en cache pouvait être perdue quand un résultat GPU plus ancien était publié par-dessus, car le chemin de vidage ne comparait que l'adresse de base du tampon. Indexer les tampons qui se chevauchent et ne publier que des plages d'écriture prouvées a corrigé la corruption d'en-tête qui en résultait.",
      imageAlt:
        "Scène de l'arbre de Ghost of Yōtei après les corrections d'écriture de commandes, rendue par PS5PCEM",
    },
    "yotei-null-images": {
      title:
        "Les textures entièrement nulles traitées comme non liées, et récupération de descripteurs plus rapide",
      summary:
        "Les textures dont on prouve qu'elles sont entièrement nulles utilisent désormais la sémantique d'image non liée au lieu de faire rejeter le shader, et la récupération scalaire de descripteurs réutilise les valeurs intermédiaires au sein d'un appel — un cas de test imbriqué est passé de 504 lectures à 18 et a tourné environ 4,6× plus vite en isolation. Deux vérifications du runner installé se sont tout de même arrêtées en attente d'achèvement GPU avant la scène de l'arbre et ont été interrompues volontairement après diagnostic.",
      imageAlt:
        "Avis Digital Deluxe Bonus de Ghost of Yōtei avant l'attente GPU du 1er octobre, rendu par PS5PCEM",
    },

    "bhh-startup": {
      title: "Une attente sans fin pendant le chargement, corrigée",
      summary:
        "Le titre pouvait s'arrêter sur sa première image noire ou en pleine phase de chargement des ressources alors que son processus et ses threads audio restaient vivants : le thread de chargement attendait indéfiniment après qu'une lecture de fichier a renvoyé une erreur d'entrée-sortie. Traiter correctement les lectures de fichiers surveillées par le GPU a levé le blocage.",
      imageAlt:
        "Menu principal de Big Helmet Heroes après la correction du démarrage, rendu par PS5PCEM",
    },
    "bhh-menu": {
      title: "Un menu principal correct, et où part le temps",
      summary:
        "Avec l'adressage de textures Gen5 à échantillon unique, les cibles de rendu en couches et l'ordre des canaux à l'affichage corrigés, le menu s'affiche correctement avec ses modèles de personnages, textures et éclairage. Le profilage a situé le coût dans le backend graphique de l'hôte — préparation des ressources, copies de la mémoire invitée vers Vulkan et synchronisation — plutôt que dans la compilation de pipelines.",
      imageAlt:
        "Menu principal de Big Helmet Heroes avec modèles de personnages et éclairage, rendu par PS5PCEM",
    },
    "bhh-copies": {
      title:
        "Copies de tuiles plus larges, éviction moins coûteuse et surveillance de pages groupée",
      summary:
        "Le convertisseur de disposition copie désormais une séquence horizontale complète de 16 octets dès que son équation d'adresse prouve que ces octets sont contigus, au lieu de déplacer un pixel à la fois. L'éviction du cache de tampons a cessé de parcourir les 4 096 entrées, les pages invitées voisines sont surveillées par groupes, et les tampons Vulkan terminés sont recyclés.",
      imageAlt:
        "Scène de tutoriel de Big Helmet Heroes après les optimisations de copie, rendue par PS5PCEM",
    },
    "bhh-menu-performance-20261010": {
      title: "Moins de transferts, avec l’herbe préservée",
      summary: "Test du menu du 10 octobre : médiane de 9,4 FPS (9,0–9,5) sur 45 secondes, contre 4,9 auparavant. Cohérence des ressources, lectures GPU limitées, réutilisation des textures volumiques et envois asynchrones réduisent le travail répété. Une régression intermédiaire du stencil a été retirée ; l’herbe dense est visible. Les compteurs d’erreurs échantillonnés sont nuls ; 15 FPS stables et une image sans défaut ne sont pas confirmés.",
      imageAlt: "Menu de Big Helmet Heroes avec personnages, libellés lisibles et herbe orange dense",
    },
    "bhh-scalar-history": {
      title: "Comptabilité scalaire allégée, sans gain de fluidité à montrer",
      summary:
        "Les points de contrôle de ressources ne portent plus d'historique de chargements scalaires inutilisé, et l'analyse scalaire complète évite les parcours redondants lors des visites en avant. Les cas de test isolés sont devenus 9–45 % moins coûteux, mais les échantillons de jeu comparables n'ont pratiquement pas bougé — 157 ms dans le menu contre 154,5 ms dans le témoin — et le rapport le dit sans détour.",
      imageAlt:
        "Tutoriel de Big Helmet Heroes après le changement de comptabilité des chargements scalaires, rendu par PS5PCEM",
    },

    "quake-playable": {
      title: "Jouable et terminable",
      summary:
        "Le mainteneur a confirmé une partie complète. Le travail derrière cela a couvert les imports au démarrage et les listes de répertoires, les écritures de G-buffer différées, les échantillonneurs de comparaison de profondeur et les lectures de tampons typés dont dépendent les sommets de modèles et les données d'éclairage. La géométrie de PNJ manquante est revenue.",
      imageAlt: "Écran-titre de Quake II, rendu par PS5PCEM",
    },
    "quake-rendering": {
      title: "Rendu revérifié, avec des pointes de 60–70 FPS",
      summary:
        "Une revérification en PPSA09477 v1.003 a trouvé l'éclairage des niveaux, les textures, les armes et les PNJ tous visibles, ce qui clôt les anciens signalements de monde sombre et de modèles manquants. La réutilisation des tampons et les effacements GPU ont réduit le coût des transferts ; les scènes légères culminent à 60–70 FPS tandis que les combats chargés restent plus lents.",
      imageAlt:
        "Quake II, partie avec un niveau éclairé, des ennemis visibles et l'arme du joueur, rendu par PS5PCEM",
    },

    "tetris-first-render": {
      title: "La première image reconnaissable issue du graphe de démarrage",
      summary:
        "595 appels de dessin invités et 63 dispatches de calcul se sont achevés sans un seul appel rejeté, produisant la première image de particules reconnaissable. Comme la cible de sortie 4K déclarée restait noire, l'affichage s'est replié sur la conversion d'une image intermédiaire en 1920×1080 — une étape de rendu précoce, pas un menu.",
      imageAlt:
        "La première image de particules reconnaissable de Tetris Effect, rendue par PS5PCEM",
    },
    "tetris-license-journey": {
      title: "Écran de licence et sélection Journey, plusieurs fois plus rapides",
      summary:
        "Une composition traduite a remplacé les remplacements 4K spéculatifs, et la publication de remplissages linéaires de métadonnées a supprimé l'interface dupliquée et la couture verticale. Les images médianes de licence sont passées de 235 ms à 159 ms, et les images Journey échantillonnées de 1127–1276 ms à 318–396 ms. Des éléments d'interface sombres et un plantage du décodeur invité subsistent.",
    },

    "rita-intro-menu": {
      title: "Intro de l'éditeur, menu-titre et la scène derrière",
      summary:
        "Le titre s'est installé dans une boucle graphique et audio stable en 1920×1080 et a dessiné sa séquence d'éditeur animée, son menu-titre et la scène d'après-menu. Cette scène provient d'une véritable cible invitée en 480×270 portée à travers la chaîne CRT et de post-traitement, ce qui a remplacé l'ancien bruit plein écran.",
      imageAlt:
        "Intro de l'éditeur de Mighty Morphin Power Rangers: Rita's Rewind, rendue par PS5PCEM",
    },
    "rita-playable": {
      title: "Jouable et terminable",
      summary:
        "Le mainteneur a confirmé une partie complète le 24 septembre. La capture montre le Ranger rouge dans l'étape d'entraînement du Command Center avec ATH, barre de vie, objectifs et indications de boutons, tous réagissant à la manette. Le repli étroitement ciblé de mise à l'échelle CRT reste nécessaire sur la machine de référence.",
      imageAlt:
        "Rita's Rewind, partie avec le Ranger rouge dans le Command Center, rendu par PS5PCEM",
    },

    "jets-tutorial": {
      title: "START GAME atteint le tutoriel en 4K",
      summary:
        "Le contenu du titre s'est résolu, l'enregistrement des ressources AGC s'est achevé, et la boucle complète graphique, calcul et affichage s'est maintenue. START GAME a franchi l'écran de chargement jusqu'à un tutoriel reconnaissable en 3840×2160, et une session sans surveillance est restée vivante au-delà de la présentation 300.",
      imageAlt:
        "Tutoriel de Jets 'n' Guns 2, rendu par PS5PCEM",
    },
    "jets-playable": {
      title: "Jouable et terminable",
      summary:
        "Le mainteneur a confirmé une partie complète. Niveaux, ATH, score, ennemis et scène en parallaxe s'affichent tous correctement. Le profilage d'une image de 70 ms a trouvé 18 ms d'attente GPU sur 33 soumissions, 11 ms de points de contrôle de ressources et 13 ms de préparation de 894 tampons invités.",
      imageAlt:
        "Jets 'n' Guns 2, partie avec le vaisseau du joueur, l'ATH et le score, rendu par PS5PCEM",
    },
    "jets-audio": {
      title: "Le son cesse de se couper lui-même",
      summary:
        "Deux ports de sortie actifs se disputaient le périphérique audio de l'hôte, démontant le mixage et réouvrant le périphérique plusieurs fois par image. La version 0.3.2 a corrigé le routage ; le statut jouable et terminable existant n'en a pas été affecté.",
    },

    "cat-quest-render-fixes": {
      title:
        "Un monde à l'envers, du texte corrompu et des couleurs inversées, tous corrigés",
      summary:
        "Le monde s'affichait à l'envers alors que l'interface non ; la couverture des fragments et les passes de pochoir seul corrompaient le texte des menus ; l'interface AGC d'origine pour la correspondance des interpolants manquait, si bien que les illustrations d'aventure et les décors utilisaient de mauvaises sorties sommet-vers-fragment ; et les formats d'affichage déclarés étaient ignorés, inversant le rouge et le bleu. Les quatre ont été corrigés.",
      imageAlt:
        "Liste des langues de Cat Quest III avec un texte lisible rogné dans son panneau, rendue par PS5PCEM",
    },
    "cat-quest-playable": {
      title: "Jouable et terminable",
      summary:
        "Le mainteneur a confirmé une partie complète. En parallèle, le travail de traduction de shaders par image échantillonnée est passé d'environ 40 ms à 7 ms et les envois de tampons d'environ 125 Mio à 65–75 Mio, faisant passer l'île de départ de quelque 148 ms à une médiane de 124 ms.",
      imageAlt:
        "Cat Quest III, partie sur l'île avec l'ATH, les montagnes et la mer bleue, rendu par PS5PCEM",
    },

    "precinct-title-menu": {
      title: "Les deux films d'intro, le menu-titre et une première image de jeu",
      summary:
        "Le graphe invité à six images s'est lié, les plug-ins Unity ont démarré, et les deux films d'intro se sont lus en 4K synchronisée avec son stéréo avant l'apparition de l'illustration du titre et d'une confirmation NEW GAME lisible. Une session antérieure sous garde a atteint l'invite Croix et produit la première image de jeu vérifiée dans le moteur.",
      imageAlt:
        "The Precinct, menu-titre avec la confirmation NEW GAME, rendu par PS5PCEM",
    },
    "sarah-playable": {
      title: "Jouable et terminable à la limite de fréquence",
      summary:
        "Partie complète confirmée, avec menu-titre et première scène tenant la limite de 60 FPS — 5 280 présentations en 90 secondes. Le chargement a d'abord exigé de restaurer eboot.bin et sce_module/libc.prx depuis les sauvegardes laissées par le patcheur d'eboot de la copie après avoir tronqué les deux.",
      imageAlt: "Dreaming Sarah, scène forestière avec un PNJ, rendue par PS5PCEM",
    },
    "terminator-playable": {
      title: "Jouable et terminable",
      summary:
        "Terminé sans défaut signalé. Décors, personnages, ATH, textures et couleurs sont tous corrects, et les images de démarrage à chaud mesurent 22–65 ms. L'alpha des textures, l'ordre des canaux et l'échantillonnage sRGB préservent l'équilibre des couleurs voulu.",
      imageAlt:
        "Terminator 2D, partie avec le personnage, l'ATH et une scène désertique, rendu par PS5PCEM",
    },
    "asterix-playable": {
      title: "Jouable et terminable",
      summary:
        "Partie complète confirmée à 28–31 ms par image, avec une session de développement de 3 000 présentations sans soumission rejetée. La composition plein écran reste résidente sur le GPU, et l'affichage conserve l'orientation de la fenêtre invitée sans détour par la mémoire de l'hôte.",
      imageAlt:
        "Asterix & Obelix: Slap Them All!, partie avec l'ATH et un panneau GO, rendu par PS5PCEM",
    },
    "jurassic-playable": {
      title: "Jouable et terminable",
      summary:
        "Partie complète confirmée. Le rendu au démarrage a été rétabli, avec le logo du titre, la demande de confirmation, les jaquettes de la collection et l'aperçu animé. Enchaîner les aperçus peut encore épuiser un pool de descripteurs multimédias, après quoi les aperçus suivants se figent.",
      imageAlt:
        "Écran de sélection de Jurassic Park Classic Games Collection avec jaquettes, rendu par PS5PCEM",
    },
    "reanimal-title-menu": {
      title: "Un menu-titre animé en 4K, sans ses libellés",
      summary:
        "Les modules natifs et de micrologiciel se sont résolus, la séquence du logo de l'éditeur s'est lue, et le menu-titre animé en 3840×2160 s'est maintenu avec son fond à la bouée, son logo, les reflets sur l'eau et l'invite SELECT visibles. Les libellés centraux ne sont toujours que de petites marques rouges : la navigation n'a jamais été vérifiée.",
      imageAlt:
        "Menu-titre animé de REANIMAL avec des libellés incomplets, rendu par PS5PCEM",
    },
    "propagation-bootstrap": {
      title: "Amorçage d'Unreal jusqu'à la première soumission",
      summary:
        "Le paquet de 8,8 Gio s'est monté, l'amorçage d'ICU et de la configuration s'est achevé, l'archive globale de shaders précompilée s'est ouverte, les shaders AGC ont été créés, et le premier tampon de commandes a été soumis. La session précède les constructeurs de paquets de synchronisation actuels et doit être refaite.",
    },
    "pistol-whip-modules": {
      title: "Les modules VR se chargent, les archives Unity commencent à charger",
      summary:
        "Le plug-in PS VR2 natif et le module Burst se sont tous deux chargés, et le titre a commencé à charger ses archives de données Unity. Aller plus loin attend le support du casque, du suivi et d'OpenXR côté hôte, que le projet a volontairement reporté.",
    },
  },
};

export default fr;
