/* Les thèmes du jeu : une ligne = un thème.
   Ajoute, change ou supprime des lignes entre les accents graves (`).
   N'utilise pas d'accent grave dans un thème. Garde au moins 8 thèmes par paquet.
   n : le nom du grand thème, d : la petite phrase affichée en dessous. */
const PACKS={
tranquille:{n:"Tranquille",d:"Pour tous, même en famille",t:`
Qui tient le plus longtemps tout seul en forêt ?
Qui ferait vraiment un bon prof de maternelle ?
Qui est tout le temps en retard ?
Qui a beaucoup trop de fringues ?
Qui pourrait lâcher son tél pendant un mois ?
Qui cuisine vraiment bien ?
Qui te laisse son dernier bout de pizza ?
Qui chiale devant tous les films ?
Qui pourrait gagner un marathon ?
Qui serait le voisin parfait ?
Qui a un rire qu'on reconnaît direct ?
Qui oublie jamais un anniv ?
Qui met trois plombes à répondre aux messages ?
Qui serait capable de faire le tour du monde en vélo ?
Qui dort tout le temps ?
Qui fait tout tomber ?
Qui a la chambre la mieux rangée ?
Qui va finir avec dix chats ?
Qui garde son calme avec un gosse qui hurle ?
Qui se perd même avec le GPS ?
Qui gagne direct à un quiz de culture G ?
Qui prend tout en photo ?
Qui hurle quand y a une araignée ?
Qui reste une heure sous la douche ?
Qui pourrait écrire un bouquin ?
Qui conduit vraiment bien ?
Qui achète que des trucs qui servent à rien ?
Qui te ferait la meilleure surprise pour ton anniv ?
Qui sera encore super bien à 80 ans ?
Qui serait bien à la ferme avec les vaches ?
Qui crie quand il est au téléphone ?
Qui gère tout quand on part en vacances ?
Qui lit vraiment les conditions générales en entier ?
Qui sera à la retraite avant tout le monde ?
Qui est de bonne humeur dès le matin ?
`},
soiree:{n:"Soirée",d:"Fête, danse et lendemains difficiles",t:`
Qui s'endort toujours en premier en soirée ?
Qui finit à chaque fois debout sur la table ?
Qui met le meilleur son ?
Qui dit « ce soir je bois pas » et finit défoncé ?
Qui vide le frigo à 4 h du mat ?
Qui perd ses affaires à chaque fois qu'il sort ?
Qui se fait des potes dans la queue des toilettes ?
Qui se barre sans dire au revoir ?
Qui part dans des débats de fou à 3 h du mat ?
Qui envoie des messages qu'il regrette le lendemain ?
Qui a les pires gueules de bois ?
Qui chante super fort et super faux ?
Qui se fait recaler à l'entrée ?
Qui ramène tout le monde à la maison ?
Qui te ressort toujours la même histoire ?
Qui triche tout le temps aux jeux ?
Qui sait vraiment pas perdre ?
Qui drague trop bien ?
Qui drague tellement mal que c'est gênant ?
Qui veut faire un after quand tout le monde est mort ?
Qui annule au dernier moment ?
Qui bouge le mieux son corps ?
Qui oublie toujours de te rembourser ?
Qui finit en story sans le savoir ?
Qui ferait un discours bien gênant à un mariage ?
Qui sait garder un secret même bourré ?
Qui pète un verre à chaque soirée ?
Qui mettrait l'ambiance même à un enterrement ?
Qui embrasse un inconnu juste pour un pari ?
Qui vient déguisé alors que personne a demandé ?
Qui ramène toujours la bouteille la moins chère ?
Qui devient trop tactile après minuit ?
Qui il faut mettre aux platines ?
Qui appelle son ex à 2 h du mat ?
Qui reste aider à ranger le lendemain ?
`},
dossiers:{n:"Dossiers",d:"Petits secrets et gros défauts",t:`
Qui ment tellement bien que tu vois rien ?
Qui a déjà fouillé dans le tél de quelqu'un ?
Qui a le plus gros melon ?
Qui serait capable de retourner avec son ex ?
Qui stalke tout le monde sur les réseaux ?
Qui balance ses potes direct si les flics débarquent ?
Qui te fait encore la gueule trois ans après ?
Qui parle dans le dos de tout le monde ?
Qui serait le pire coloc ?
Qui se marierait juste pour la thune ?
Qui a vraiment des goûts pourris en amour ?
Qui a un historique vraiment bizarre ?
Qui tombe amoureux en deux jours ?
Qui tromperait tout le monde dans une télé-réalité ?
Qui est vraiment un gros radin ?
Qui sort toujours des excuses de merde ?
Qui ghoste tout le monde ?
Qui passe sa vie devant le miroir ?
Qui pète un câble direct quand on regarde son mec ou sa meuf ?
Qui avoue tout au bout de deux minutes chez les flics ?
Qui nous cache le plus de trucs ?
Qui se la pète le plus ?
Qui fait semblant d'aimer son cadeau ?
Qui peut bouder pendant une semaine ?
Qui dit jamais pardon ?
Qui va finir tout seul avec un perroquet ?
Qui a déjà chialé au boulot ou en cours ?
Qui se prend pour le chef alors que personne a demandé ?
Qui a tellement changé depuis le lycée qu'on le reconnaît plus ?
Qui vendrait un pote pour mille balles ?
Qui a dix crushs en même temps ?
Qui a la photo de profil la plus moche ?
Qui donne vraiment des conseils pourris en amour ?
Qui dit « j'arrive » alors qu'il est encore sous la douche ?
Qui te fout la honte devant tes parents ?
`},
absurde:{n:"Absurde",d:"N'importe quoi assumé",t:`
Qui meurt en premier dans un film d'horreur ?
Qui pourrait monter une secte tranquille ?
Qui ferait un super pigeon ?
Qui se ferait défoncer par une oie ?
Qui deviendrait président sans faire exprès ?
Qui se marierait avec un fantôme ?
Qui irait braquer une banque avec juste une banane ?
Qui parle à ses plantes devant tout le monde ?
Qui on envoie parler aux extraterrestres ?
Qui a vraiment une tête de méchant de dessin animé ?
Qui mange un insecte pour cinq balles ?
Qui s'en sort si y a des zombies ?
Qui va devenir célèbre pour un truc bien honteux ?
Qui pourrait vraiment se faire tatouer un jambon ?
Qui était un poisson dans une autre vie, c'est sûr ?
Qui arriverait à vendre du sable dans le désert ?
Qui se coince la tête dans une barrière ?
Qui gagne direct un concours de grimaces ?
Qui ferait un procès à la machine à café ?
Qui serait capable d'ouvrir un musée de la chaussette ?
Qui serait un super-héros vraiment nul ?
Qui parle le dauphin en cachette ?
Qui s'évade de prison avec une petite cuillère ?
Qui serait le pote préféré du dragon ?
Qui reste bloqué si l'escalator tombe en panne ?
Qui ferait flipper un ours ?
Qui remplace le Père Noël s'il est malade ?
Qui dit bonjour aux mannequins dans les magasins ?
Qui arriverait à se noyer dans une piscine à balles ?
Qui pourrait vivre du lancer de tartes ?
Qui serait le roi des gobelins ?
Qui oublierait d'aller à son propre mariage ?
Qui lancerait une mode vraiment ridicule ?
Qui pète un fou rire en plein cambriolage ?
Qui ferait le meilleur fromage si on le laissait vieillir ?
`},
noir:{n:"Humour noir",d:"Trash, cruel, zéro limite",t:`
Qui serait capable de baiser à l'enterrement de sa grand-mère ?
Qui sniffe les cendres de papi en pensant que c'est de la coke ?
Qui se branle une dernière fois sur son lit de mort ?
Qui va crever sur les chiottes avec son tél dans la main ?
Qui bouffe un pote alors qu'il a même pas encore faim ?
Qui débranche sa mère pour avoir l'héritage plus vite ?
Qui irait pisser sur la tombe de son ex ?
Qui a déjà voulu que quelqu'un ici crève ?
Qui découpe un cadavre tranquille avec un podcast dans les oreilles ?
Qui va crever tout seul et se faire bouffer par ses chats ?
Qui vend les organes de son pote alors qu'il est encore chaud ?
Qui filme l'accident au lieu d'appeler les secours ?
Qui drague la veuve juste devant le cercueil ?
Qui couche avec le croque-mort pour payer moins cher ?
Qui tuerait le plus de monde avant de se faire choper ?
Qui ouvre une tombe pour piquer la montre ?
Qui on enterre dans un sac poubelle parce qu'on a pas de thune ?
Qui aura que trois personnes à son enterrement en comptant le curé ?
Qui fait une overdose le jour où il sort de désintox ?
Qui chie dans l'urne en pensant que c'est un pot de chambre ?
Qui boit l'eau du bain d'un mort pour cent balles ?
Qui nous laisse tous crever pour une bière fraîche ?
Qui garde un doigt du mort en souvenir ?
Qui ferait un gosse juste pour lui piquer un rein ?
Qui se tape la Faucheuse pour gratter dix ans de plus ?
Qui écrase un mec et râle parce que son pare-chocs est foutu ?
Qui va cramer en enfer et l'aura vraiment mérité ?
Qui va mourir aux urgences avec un truc coincé dans le cul ?
Qui gerbe dans le cercueil alors qu'il est encore ouvert ?
Qui ferait un super bourreau et adorerait ça ?
Qui met un cadavre à côté de lui pour prendre la voie de covoit ?
Qui se marre quand il apprend que son patron est mort ?
Qui ouvre le champagne quand sa belle-mère crève ?
Qui revend le fauteuil roulant de mamie alors qu'elle est même pas froide ?
Qui pourrait crever demain sans que ça change rien au groupe ?
`},
adulte:{n:"Humour +18",d:"Cru et sans filtre, adultes seulement",t:`
Qui suce vraiment bien ?
Qui lèche vraiment bien ?
Qui baise le mieux ici ?
Qui est vraiment nul au pieu ?
Qui jouit au bout de deux minutes ?
Qui simule tout le temps ?
Qui réveille tout l'immeuble quand il jouit ?
Qui se branle le plus ?
Qui s'est déjà touché en pensant à quelqu'un ici ?
Qui mate les pornos les plus dégueulasses ?
Qui a déjà baisé dans des chiottes publiques ?
Qui avale sans se poser de questions ?
Qui kiffe se faire attacher et claquer le cul ?
Qui commande direct au pieu ?
Qui fait tout ce qu'on lui dit au pieu ?
Qui a un tiroir rempli de sextoys ?
Qui veut essayer la sodomie dès le premier soir ?
Qui a vraiment un beau cul ?
Qui a envoyé des nudes à la moitié de la ville ?
Qui finit dans une partouze sans connaître un seul prénom ?
Qui couche avec l'ex d'un pote et s'en fout complètement ?
Qui a baisé avec le plus de monde ?
Qui pourrait devenir riche en faisant payer ses plans cul ?
Qui baise avec n'importe qui après trois verres ?
Qui a déjà dû aller chez le médecin après un plan cul ?
Qui pète en plein cunni ?
Qui débande ou sèche pile au mauvais moment ?
Qui a une vraie forêt dans le slip ?
Qui tournerait un porno amateur direct ?
Qui kifferait mater les autres en train de baiser ?
Qui part baiser dans la chambre d'amis en pleine soirée ?
Qui trompe son couple juste pour un bon coup ?
Qui tient pas une semaine sans baiser ?
Qui a des fantasmes vraiment tordus ?
Qui se ferait bien deux personnes d'ici en même temps ?
`},
amour:{n:"Drague et couple",d:"Crushs, rencards et vie à deux",t:`
Qui balance « je t'aime » en premier ?
Qui fait vraiment les meilleurs premiers rencards ?
Qui a la pire phrase pour draguer ?
Qui choisit déjà les prénoms des gosses au bout d'une semaine ?
Qui attend trois jours pour répondre juste pour faire genre ?
Qui tombe toujours sur la mauvaise personne ?
Qui ferait une demande en mariage complètement folle ?
Qui te laisse crever de froid en piquant toute la couette ?
Qui se marie à Las Vegas sur un coup de tête ?
Qui oublie toujours l'anniv de rencontre ?
Qui demande au groupe quoi répondre à son crush ?
Qui dit « on est juste potes » alors que personne y croit ?
Qui donne des surnoms bien ridicules à son mec ou sa meuf ?
Qui fait la gueule pour un « ok » sans emoji ?
Qui fait fuir son rencard en cinq minutes ?
Qui fait craquer tout le monde sans faire exprès ?
Qui capte jamais quand on le drague ?
Qui a la haine quand il faut partager son dessert ?
Qui rencontre déjà les parents au deuxième rencard ?
Qui est vraiment romantique ?
Qui serait capable d'écrire une vraie lettre d'amour ?
Qui sort toujours avec le même genre de personne ?
Qui mate la série en cachette sans attendre l'autre ?
Qui gagne direct une émission de rencontre ?
Qui invente une urgence pour se barrer d'un rencard ?
Qui va finir avec un pote d'enfance ?
Qui se remet d'une rupture en deux jours ?
Qui écoute que des chansons tristes pendant six mois après une rupture ?
Qui parle de son ex au premier rencard ?
Qui serait le meilleur témoin de mariage ?
Qui serait très bien tout seul toute sa vie ?
Qui va se marier cinq fois ?
Qui prend un chien au bout d'un mois de couple ?
Qui est un vrai pot de colle en couple ?
Qui veut toujours avoir raison quand ça s'engueule ?
`},
boulot:{n:"École et boulot",d:"Collègues, profs et réunions",t:`
Qui arrive à dormir en réunion sans que personne le voie ?
Qui copiait tout le temps sur les autres ?
Qui disait que le chien avait mangé ses devoirs ?
Qui serait vraiment un patron horrible ?
Qui serait un super patron ?
Qui démissionne sur un coup de tête ?
Qui va gagner le plus de thune ?
Qui pique les stylos au boulot ?
Qui répond à toute la boîte sans faire exprès ?
Qui fait toujours le boulot des autres ?
Qui se faisait bien voir par tous les profs ?
Qui était tout le temps chez le directeur ?
Qui met « anglais courant » alors qu'il parle pas un mot ?
Qui fait semblant de prendre des notes en réunion ?
Qui passe sa journée en pause café ?
Qui fait toujours tout à la dernière minute ?
Qui se fait virer dès le premier jour ?
Qui bouffe le repas des autres dans le frigo du boulot ?
Qui se plaint tout le temps de son taf ?
Qui bosse même en vacances ?
Qui monterait une boîte complètement folle ?
Qui oublie toujours de couper son micro en visio ?
Qui fait ses visios en slip ?
Qui serait un prof vraiment flippant ?
Qui serait collé tous les mercredis ?
Qui ferait grève juste pour avoir du meilleur café ?
Qui a le CV le plus bidon ?
Qui gère toujours les entretiens ?
Qui met dix réveils et arrive quand même en retard ?
Qui connaît tous les ragots du boulot ?
Qui va devenir chef sans faire exprès ?
Qui a un bureau tellement en bordel qu'on voit plus la table ?
Qui dit « on en reparle » et en reparle jamais ?
Qui révise le matin de l'exam ?
Qui change de taf tout le temps ?
`},
vacances:{n:"Vacances entre potes",d:"Route, plage et valises perdues",t:`
Qui fait sa valise dix minutes avant de partir ?
Qui ramène trois valises juste pour deux jours ?
Qui loupe son avion ?
Qui est rouge comme une tomate dès le premier jour ?
Qui nous fait marcher toute la journée pour tout voir ?
Qui bouge pas de sa serviette de toute la semaine ?
Qui se fait arnaquer direct en arrivant ?
Qui monopolise la musique pendant toute la route ?
Qui demande « on arrive quand ? » au bout de dix minutes ?
Qui veut s'arrêter pisser toutes les demi-heures ?
Qui arrive à l'aéroport sans son passeport ?
Qui parle toutes les langues après deux verres ?
Qui ronfle tellement que personne dort ?
Qui monte la tente à l'envers ?
Qui se lève à 6 h alors qu'on est en vacances ?
Qui fonce prendre la meilleure chambre en arrivant ?
Qui fait jamais les courses ?
Qui fait les comptes au centime près ?
Qui file à manger à un animal sauvage ?
Qui se fait piquer son goûter par un singe ?
Qui est malade à cause d'une huître ?
Qui tombe du bateau ?
Qui fait du stop tranquille ?
Qui rentre pas et reste vivre là-bas ?
Qui gagne le karaoké du camping ?
Qui a toujours un truc à redire sur le lit ?
Qui part à l'autre bout du monde pour manger des pâtes ?
Qui ramène des souvenirs vraiment moches ?
Qui met cent photos par jour sur les réseaux ?
Qui trouve un amour de vacances en deux jours ?
Qui se perd dans l'hôtel ?
Qui saute du plus haut rocher sans réfléchir ?
Qui met une heure à rentrer dans l'eau ?
Qui fait un planning à la minute près ?
Qui a besoin de vacances en rentrant de vacances ?
`},
apocalypse:{n:"Fin du monde",d:"Zombies, bunker et système D",t:`
Qui devient le chef des survivants ?
Qui se fait mordre et dit rien à personne ?
Qui gâche la dernière goutte d'eau ?
Qui a déjà tout prévu si c'est la fin du monde ?
Qui ouvre la porte du bunker juste pour voir ?
Qui bouffe toutes les conserves le premier soir ?
Qui échange un pote contre un paquet de chips ?
Qui tombe amoureux en pleine fin du monde ?
Qui nous trahit tous pour sauver sa peau ?
Qui se sacrifie pour les autres ?
Qui garde un zombie comme animal de compagnie ?
Qui répare une bagnole avec un trombone ?
Qui cherche du réseau avant de chercher à bouffer ?
Qui crie alors qu'on est cachés du monstre ?
Qui survit juste parce qu'il a trop de chance ?
Qui devient un dictateur au bout de trois jours ?
Qui fait pousser des tomates dans la baignoire ?
Qui dort pendant que la météorite tombe ?
Qui met son fer à lisser dans le sac de survie ?
Qui on choisit pour repeupler la planète ?
Qui dit « mais non tout va bien » alors que tout brûle ?
Qui nous l'avait dit depuis des années ?
Qui fait les meilleurs rats grillés ?
Qui se met du côté des robots ?
Qui se barre en fusée sans prévenir personne ?
Qui tombe en panne d'essence juste devant les zombies ?
Qui raconte sa vie dans le journal du bunker ?
Qui devient insupportable au bout de deux jours dans le bunker ?
Qui fait la meilleure armure en carton ?
Qui part tout seul et revient une heure après ?
Qui se bat contre les zombies avec une poêle ?
Qui perd la carte ?
Qui demande s'il a le droit avant de piller le magasin ?
Qui trouve que la fin du monde c'est plutôt reposant ?
Qui en rajoute à fond quand il raconte ça à ses petits-enfants ?
`}};
