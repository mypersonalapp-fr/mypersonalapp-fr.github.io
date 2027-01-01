/* =========================================================================
   LECTURE QUOTIDIENNE + OBJECTIF DE LA SEMAINE
   - Verset du jour : la Bible lue dans l'ordre, un verset par jour, à
     partir de LECTURE_DEBUT (jour 1 = Genèse 1:1), livre après livre.
   - Objectif : un verset à apprendre par cœur par semaine (7 versets du
     jour = 1 semaine), choisi dans la concordance des versets lus cette
     semaine-là. Semaine 1 = Genèse 1:1-7, semaine 2 = 1:8-14, etc.
   Texte : Louis Segond 1910 (domaine public). « sens » : rédaction
   originale — ce que dit le verset et son lien avec la lecture de la semaine.
   ========================================================================= */
const LECTURE_DEBUT = "2026-11-26";
/* Nombre de versets de chaque livre (Louis Segond, de Genèse à Apocalypse) :
   à la fin d'un livre, la lecture continue au livre suivant. */
const LECTURE_VERSETS_PAR_LIVRE = [1533, 1213, 859, 1288, 959, 658, 618, 85, 810, 695, 816, 719, 942, 822, 280, 406, 167, 1070, 2461, 915, 222, 117, 1292, 1364, 154, 1273, 357, 197, 73, 146, 21, 48, 105, 47, 56, 53, 38, 211, 55, 1071, 678, 1151, 879, 1007, 433, 437, 257, 149, 155, 104, 95, 89, 47, 113, 83, 46, 25, 303, 108, 105, 61, 105, 13, 14, 25, 404];
const OBJECTIF_SEMAINES = [
  { ref:"Jean 1:1", texte:"Au commencement était la Parole, et la Parole était avec Dieu, et la Parole était Dieu.",
    sens:"Jean reprend exprès les premiers mots de la Genèse : « Au commencement ». Cette semaine, Dieu parle et la lumière existe. Jean révèle que cette Parole créatrice est une personne : Jésus (Jean 1.14). Celui qui a créé le monde s'est fait homme." },
  { ref:"Psaumes 19:1", texte:"Les cieux racontent la gloire de Dieu, Et l'étendue manifeste l'oeuvre de ses mains.",
    sens:"« L'étendue » est le même mot qu'en Genèse 1:8, lu cette semaine. Le ciel que Dieu a séparé des eaux parle sans paroles : chaque jour, il annonce la grandeur de son Créateur." },
  { ref:"Psaumes 104:24", texte:"Que tes oeuvres sont en grand nombre, ô Éternel! Tu les as toutes faites avec sagesse. La terre est remplie de tes biens.",
    sens:"Cette semaine, Dieu crée le soleil, la lune, les étoiles, les poissons et les oiseaux. Le Psaume 104 chante cette même création : tout vient de la sagesse de Dieu et déborde de ses bienfaits." },
  { ref:"Psaumes 139:14", texte:"Je te loue de ce que je suis une créature si merveilleuse. Tes oeuvres sont admirables, Et mon âme le reconnaît bien.",
    sens:"Cette semaine, Dieu crée l'homme et la femme « à son image » (Genèse 1:27). David en tire une louange : « Je te loue de ce que je suis une créature si merveilleuse. » Celui qui t'a formé mérite ta louange (Psaume 100:3 : « C'est lui qui nous a faits, et nous lui appartenons »)." },
  { ref:"Exode 20:11", texte:"Car en six jours l'Éternel a fait les cieux, la terre et la mer, et tout ce qui y est contenu, et il s'est reposé le septième jour: c'est pourquoi l'Éternel a béni le jour du repos et l'a sanctifié.",
    sens:"Cette semaine, Dieu achève la création et se repose le septième jour (Genèse 2:2-3). Dans les dix commandements, Dieu fonde le jour du repos sur ce passage : se reposer, c'est reconnaître que tout vient de lui et non de nos efforts." },
  { ref:"Job 33:4", texte:"L'esprit de Dieu m'a créé, Et le souffle du Tout-Puissant m'anime.",
    sens:"Cette semaine, Dieu forme l'homme de la poussière et souffle dans ses narines un souffle de vie (Genèse 2:7). Job dit la même chose : chaque vie humaine vient directement du souffle de Dieu." },
  { ref:"Ecclésiaste 4:9", texte:"Deux valent mieux qu'un, parce qu'ils retirent un bon salaire de leur travail.",
    sens:"Cette semaine, Dieu dit pour la première fois que quelque chose n'est « pas bon » : que l'homme soit seul (Genèse 2:18). Dieu donne alors à l'homme une aide semblable à lui. L'Ecclésiaste confirme : « Deux valent mieux qu'un… car, s'ils tombent, l'un relève son compagnon » (Ecclésiaste 4:9-10)." },
  { ref:"Matthieu 19:6", texte:"Ainsi ils ne sont plus deux, mais ils sont une seule chair. Que l'homme donc ne sépare pas ce que Dieu a joint.",
    sens:"Cette semaine, Dieu forme la femme et l'amène à l'homme : « ils deviendront une seule chair » (Genèse 2:24). Jésus cite ce passage pour montrer que le mariage vient de Dieu lui-même, dès la création." },
  { ref:"1 Corinthiens 10:13", texte:"Aucune tentation ne vous est survenue qui n'ait été humaine, et Dieu, qui est fidèle, ne permettra pas que vous soyez tentés au delà de vos forces; mais avec la tentation il préparera aussi le moyen d'en sortir, afin que vous puissiez la supporter.",
    sens:"Cette semaine, le serpent tente Ève en mettant en doute la parole de Dieu (« Dieu a-t-il réellement dit ? »). Paul rappelle que toute tentation a une limite et que Dieu ouvre toujours une sortie. La réponse à la tentation reste la même : faire confiance à ce que Dieu a dit." },
  { ref:"Luc 19:10", texte:"Car le Fils de l'homme est venu chercher et sauver ce qui était perdu.",
    sens:"Cette semaine, l'homme se cache et Dieu l'appelle : « Où es-tu ? » (Genèse 3:9). Après la chute, c'est Dieu qui cherche l'homme. Jésus est venu faire exactement cela : chercher et sauver celui qui est perdu." },
  { ref:"Romains 16:20", texte:"Le Dieu de paix écrasera bientôt Satan sous vos pieds. Que la grâce de notre Seigneur Jésus-Christ soit avec vous!",
    sens:"Cette semaine, Dieu annonce que la descendance de la femme écrasera la tête du serpent (Genèse 3:15) : c'est la première promesse du Sauveur. Paul reprend cette image : par Christ, la victoire sur Satan est assurée." },
  { ref:"Hébreux 11:4", texte:"C'est par la foi qu'Abel offrit à Dieu un sacrifice plus excellent que celui de Caïn; c'est par elle qu'il fut déclaré juste, Dieu approuvant ses offrandes; et c'est par elle qu'il parle encore, quoique mort.",
    sens:"Cette semaine, Caïn et Abel apportent une offrande à Dieu (Genèse 4:3-4). Hébreux explique la différence : Abel a offert par la foi. Dieu regarde d'abord le cœur de celui qui donne." },
  { ref:"Jacques 4:7", texte:"Soumettez-vous donc à Dieu; résistez au diable, et il fuira loin de vous.",
    sens:"Cette semaine, Dieu avertit Caïn : « le péché se couche à la porte… toi, domine sur lui » (Genèse 4:7). Caïn n'a pas écouté. Jacques donne la clé : se soumettre à Dieu d'abord, puis résister au mal." },
  { ref:"Psaumes 103:8", texte:"L'Éternel est miséricordieux et compatissant, Lent à la colère et riche en bonté;",
    sens:"Cette semaine, Caïn est puni, mais Dieu met un signe sur lui pour le protéger (Genèse 4:15). Même dans le jugement, Dieu reste miséricordieux, comme le chante David." },
  { ref:"Romains 12:19", texte:"Ne vous vengez point vous-mêmes, bien-aimés, mais laissez agir la colère; car il est écrit: A moi la vengeance, à moi la rétribution, dit le Seigneur.",
    sens:"Cette semaine, Lémec se vante de se venger « soixante-dix-sept fois » (Genèse 4:24). La Bible prend le chemin inverse : laisser la justice à Dieu. Jésus demandera même de pardonner « soixante-dix fois sept fois »." },
  { ref:"Romains 10:13", texte:"Car quiconque invoquera le nom du Seigneur sera sauvé.",
    sens:"Cette semaine : « C'est alors que l'on commença à invoquer le nom de l'Éternel » (Genèse 4:26). Invoquer le nom de Dieu, c'est l'appeler à l'aide avec confiance. Paul affirme que c'est le chemin du salut, ouvert à tous." },
  { ref:"Psaumes 90:12", texte:"Enseigne-nous à bien compter nos jours, Afin que nous appliquions notre coeur à la sagesse.",
    sens:"Cette semaine, la généalogie répète : « il vécut… puis il mourut ». Même une vie très longue a une fin. Moïse demande la sagesse de bien utiliser chaque jour que Dieu donne." },
  { ref:"Romains 6:23", texte:"Car le salaire du péché, c'est la mort; mais le don gratuit de Dieu, c'est la vie éternelle en Jésus-Christ notre Seigneur.",
    sens:"Le refrain « puis il mourut » montre que l'avertissement de Genèse 2:17 s'est accompli. Paul en donne la raison, le péché, mais aussi la réponse : Dieu offre gratuitement la vie éternelle en Jésus." },
  { ref:"Michée 6:8", texte:"On t'a fait connaître, ô homme, ce qui est bien; Et ce que l'Éternel demande de toi, C'est que tu pratiques la justice, Que tu aimes la miséricorde, Et que tu marches humblement avec ton Dieu.",
    sens:"Cette semaine, au milieu de la liste des morts, une exception : « Hénoc marcha avec Dieu ; puis il ne fut plus, parce que Dieu le prit » (Genèse 5:24). Michée dit ce que veut dire marcher avec Dieu au quotidien." },
  { ref:"Matthieu 11:28", texte:"Venez à moi, vous tous qui êtes fatigués et chargés, et je vous donnerai du repos.",
    sens:"Cette semaine, Lémec nomme son fils Noé en disant : « Celui-ci nous consolera de la peine de nos mains » (Genèse 5:29). Le nom Noé évoque le repos. Le vrai repos promis, c'est Jésus qui le donne." },
  { ref:"Éphésiens 2:8", texte:"Car c'est par la grâce que vous êtes sauvés, par le moyen de la foi. Et cela ne vient pas de vous, c'est le don de Dieu.",
    sens:"Cette semaine : « Noé trouva grâce aux yeux de l'Éternel » (Genèse 6:8). C'est la première fois que le mot « grâce » apparaît dans la Bible. Avant d'être juste, Noé a reçu la grâce : le salut est toujours un don de Dieu." },
  { ref:"Hébreux 11:7", texte:"C'est par la foi que Noé, divinement averti des choses qu'on ne voyait pas encore, et saisi d'une crainte respectueuse, construisit une arche pour sauver sa famille; c'est par elle qu'il condamna le monde, et devint héritier de la justice qui s'obtient par la foi.",
    sens:"Cette semaine, Dieu donne à Noé les plans de l'arche (Genèse 6:14-16). Noé construit pour un déluge qu'il n'a jamais vu. La foi, c'est obéir à Dieu avant de voir." },
  { ref:"Jean 14:15", texte:"Si vous m'aimez, gardez mes commandements.",
    sens:"Cette semaine : « C'est ce que fit Noé : il exécuta tout ce que Dieu lui avait ordonné » (Genèse 6:22). Jésus relie l'obéissance à l'amour : obéir à Dieu, c'est la preuve qu'on l'aime." },
  { ref:"2 Pierre 3:9", texte:"Le Seigneur ne tarde pas dans l'accomplissement de la promesse, comme quelques-uns le croient; mais il use de patience envers vous, ne voulant pas qu'aucun périsse, mais voulant que tous arrivent à la repentance.",
    sens:"Cette semaine, Dieu annonce le déluge « dans sept jours » (Genèse 7:4) : un dernier délai. Pierre parle de la même patience de Dieu, qui attend pour que tous aient le temps de revenir à lui." },
  { ref:"Matthieu 24:37", texte:"Ce qui arriva du temps de Noé arrivera de même à l'avènement du Fils de l'homme.",
    sens:"Cette semaine, Noé et les animaux entrent dans l'arche. Jésus compare son retour aux jours de Noé : les gens vivaient sans se préparer. Il nous invite à être prêts." },
  { ref:"Jean 10:9", texte:"Je suis la porte. Si quelqu'un entre par moi, il sera sauvé; il entrera et il sortira, et il trouvera des pâturages.",
    sens:"Cette semaine : « Puis l'Éternel ferma la porte sur lui » (Genèse 7:16). L'arche n'avait qu'une porte, et c'est Dieu qui l'a fermée. Jésus dit qu'il est lui-même la porte du salut." },
  { ref:"Ésaïe 49:15", texte:"Une femme oublie-t-elle l'enfant qu'elle allaite? N'a-t-elle pas pitié du fruit de ses entrailles? Quand elle l'oublierait, Moi je ne t'oublierai point.",
    sens:"Cette semaine, au milieu des eaux : « Dieu se souvint de Noé » (Genèse 8:1). Dieu n'oublie jamais les siens, même quand l'attente est longue. Ésaïe le dit avec l'image d'une mère." },
  { ref:"Psaumes 27:14", texte:"Espère en l'Éternel! Fortifie-toi et que ton coeur s'affermisse! Espère en l'Éternel!",
    sens:"Cette semaine, Noé lâche le corbeau puis la colombe, et attend encore sept jours, puis encore sept jours (Genèse 8:6-12). Il ne sort pas avant le temps de Dieu. David appelle à cette même attente confiante." },
  { ref:"Lamentations 3:22", texte:"Les bontés de l'Éternel ne sont pas épuisées, Ses compassions ne sont pas à leur terme;",
    sens:"Cette semaine, la terre est sèche et Noé sort de l'arche (Genèse 8:13-19). Après le jugement vient un nouveau départ. Les bontés de Dieu ne s'épuisent pas : elles se renouvellent chaque matin." },
  { ref:"Romains 12:1", texte:"Je vous exhorte donc, frères, par les compassions de Dieu, à offrir vos corps comme un sacrifice vivant, saint, agréable à Dieu, ce qui sera de votre part un culte raisonnable.",
    sens:"Cette semaine, le premier geste de Noé hors de l'arche est de bâtir un autel et d'adorer (Genèse 8:20). Paul montre la réponse chrétienne à la grâce : offrir toute sa vie à Dieu." },
  { ref:"Psaumes 111:5", texte:"Il a donné de la nourriture à ceux qui le craignent; Il se souvient toujours de son alliance.",
    sens:"Dieu vient de donner la nourriture à Noé (Genèse 9:3), et cette semaine il établit son alliance : plus jamais de déluge (Genèse 9:11). Le psalmiste résume : Dieu nourrit les siens et n'oublie jamais son alliance." },
  { ref:"2 Corinthiens 1:20", texte:"car, pour ce qui concerne toutes les promesses de Dieu, c'est en lui qu'est le oui; c'est pourquoi encore l'Amen par lui est prononcé par nous à la gloire de Dieu.",
    sens:"Cette semaine, Dieu place l'arc-en-ciel comme signe de sa promesse (Genèse 9:13). Paul dit que toutes les promesses de Dieu trouvent leur « oui » en Jésus : il est le signe que Dieu tient parole." },
  { ref:"Éphésiens 5:18", texte:"Ne vous enivrez pas de vin: c'est de la débauche. Soyez, au contraire, remplis de l'Esprit;",
    sens:"Cette semaine, Noé s'enivre et se découvre (Genèse 9:21). Même un homme juste peut tomber. Paul donne l'alternative : être rempli non de vin, mais du Saint-Esprit." },
  { ref:"Actes 17:26", texte:"Il a fait que tous les hommes, sortis d'un seul sang, habitassent sur toute la surface de la terre, ayant déterminé la durée des temps et les bornes de leur demeure;",
    sens:"Cette semaine commence la liste des peuples issus de Sem, Cham et Japhet (Genèse 10). Paul s'en sert pour affirmer que tous les humains forment une seule famille, créée par le même Dieu." },
  { ref:"Psaumes 20:7", texte:"Ceux-ci s'appuient sur leurs chars, ceux-là sur leurs chevaux; Nous, nous invoquons le nom de l'Éternel, notre Dieu.",
    sens:"Cette semaine apparaît Nimrod, « vaillant chasseur » et fondateur de royaumes, dont Babel (Genèse 10:8-10). Face à la puissance humaine, David choisit de s'appuyer sur le nom de Dieu." },
  { ref:"Jonas 3:10", texte:"Dieu vit qu'ils agissaient ainsi et qu'ils revenaient de leur mauvaise voie. Alors Dieu se repentit du mal qu'il avait résolu de leur faire, et il ne le fit pas.",
    sens:"Cette semaine, Assur bâtit Ninive (Genèse 10:11). Des siècles plus tard, Dieu enverra Jonas à cette même ville, et elle se repentira. Dieu aime aussi les nations éloignées de lui." },
  { ref:"Apocalypse 7:9", texte:"Après cela, je regardai, et voici, il y avait une grande foule, que personne ne pouvait compter, de toute nation, de toute tribu, de tout peuple, et de toute langue. Ils se tenaient devant le trône et devant l'agneau, revêtus de robes blanches, et des palmes dans leurs mains.",
    sens:"Cette semaine, la liste des peuples continue, « selon leurs familles, leurs langues, leurs pays ». L'Apocalypse montre la fin de l'histoire : des gens de toutes ces nations réunis devant l'Agneau." },
  { ref:"Deutéronome 32:8", texte:"Quand le Très-Haut donna un héritage aux nations, Quand il sépara les enfants des hommes, Il fixa les limites des peuples D'après le nombre des enfants d'Israël,",
    sens:"Cette semaine : « de son temps la terre fut partagée » (Genèse 10:25). Moïse rappelle que c'est Dieu qui a fixé la place de chaque peuple. L'histoire des nations reste dans sa main." },
  { ref:"Proverbes 16:18", texte:"L'arrogance précède la ruine, Et l'orgueil précède la chute.",
    sens:"Cette semaine, les hommes veulent bâtir une tour jusqu'au ciel pour « se faire un nom » (Genèse 11:4). C'est l'orgueil de Babel. Le Proverbe annonce la suite : l'orgueil mène toujours à la chute." },
  { ref:"Actes 2:6", texte:"Au bruit qui eut lieu, la multitude accourut, et elle fut confondue parce que chacun les entendait parler dans sa propre langue.",
    sens:"Cette semaine, Dieu confond le langage des hommes à Babel et les disperse (Genèse 11:7-9). À la Pentecôte, il fait l'inverse : le Saint-Esprit permet à chacun d'entendre l'Évangile dans sa propre langue." },
  { ref:"Galates 4:4", texte:"mais, lorsque les temps ont été accomplis, Dieu a envoyé son Fils, né d'une femme, né sous la loi,",
    sens:"Cette semaine, la généalogie de Sem avance vers Abram. Ces listes de noms montrent que Dieu conduit l'histoire, génération après génération, vers la venue de son Fils au moment voulu." },
  { ref:"Hébreux 11:8", texte:"C'est par la foi qu'Abraham, lors de sa vocation, obéit et partit pour un lieu qu'il devait recevoir en héritage, et qu'il partit sans savoir où il allait.",
    sens:"Cette semaine naît Abram (Genèse 11:26), qui deviendra Abraham, le père des croyants. Hébreux résume sa vie : il a obéi et il est parti sans savoir où il allait, en faisant confiance à Dieu." },
  { ref:"Philippiens 3:14", texte:"je cours vers le but, pour remporter le prix de la vocation céleste de Dieu en Jésus-Christ.",
    sens:"Cette semaine, Térach part vers Canaan mais s'arrête à Charan et y meurt (Genèse 11:31-32). Il n'est pas allé au bout du chemin. Paul nous encourage à ne pas nous arrêter en route, mais à courir vers le but." }
];

/* Parcours autonome : 52 semaines, jusqu’à la fin de 2027 ; thèmes mensuels. */
const OBJECTIF_MEMOIRE_OUVERTURE = "2027-01-01";
const OBJECTIF_MEMOIRE_DEBUT = "2027-01-04";
const OBJECTIF_MEMOIRE_MOIS = {
  "2027-01": "Finances et prospérité",
  "2027-02": "L’amour de Christ et nos relations",
  "2027-03": "Foi, fondements et enfants",
  "2027-04": "Christ ressuscité",
  "2027-05": "L’amour en actes",
  "2027-06": "Joie, paix et assurance en Christ",
  "2027-07": "Fréquentations et discernement",
  "2027-08": "Le corps de Christ",
  "2027-09": "Disciples et disciplines spirituelles",
  "2027-10": "Le cœur, l’esprit et l’âme",
  "2027-11": "Confesser, croire et renouveler ses pensées",
  "2027-12": "L’identité en Christ"
};
const OBJECTIF_MEMOIRE_SEMAINES = [
  {
    "ref": "Proverbes 6:6-8",
    "texte": "Va vers la fourmi, paresseux; Considère ses voies, et deviens sage. Elle n'a ni chef, Ni inspecteur, ni maître; Elle prépare en été sa nourriture, Elle amasse pendant la moisson de quoi manger.",
    "theme": "Finances et prospérité",
    "sens": "Va voir la fourmi : personne ne la commande et pourtant elle prépare ses provisions en été et amasse pendant la moisson. Dieu t’invite à travailler avec constance et à prévoir, sans paresse. Lis aussi Proverbes 10:4 et Proverbes 21:5."
  },
  {
    "ref": "Hébreux 11:1",
    "texte": "Or la foi est une ferme assurance des choses qu'on espère, une démonstration de celles qu'on ne voit pas.",
    "theme": "Foi",
    "sens": "La foi, c’est tenir pour réel ce qu’on ne voit pas encore, parce que Dieu l’a promis. C’est une certitude, pas un simple espoir. Lis aussi Hébreux 11:2-3 et Romains 4:20-21."
  },
  {
    "ref": "Proverbes 22:6",
    "texte": "Instruis l'enfant selon la voie qu'il doit suivre; Et quand il sera vieux, il ne s'en détournera pas.",
    "theme": "Enfants",
    "sens": "Éduque ton enfant selon le chemin que Dieu lui montre, avec patience et constance. Ce que tu sèmes tôt portera du fruit plus tard. Lis aussi Proverbes 29:17 et 2 Timothée 3:15."
  },
  {
    "ref": "Matthieu 6:6",
    "texte": "Mais quand tu pries, entre dans ta chambre, ferme ta porte, et prie ton Père qui est là dans le lieu secret; et ton Père, qui voit dans le secret, te le rendra.",
    "theme": "Jeûne et prière",
    "sens": "Prie dans le secret : ferme la porte, parle à ton Père sans te soucier du regard des autres. Il voit ce que personne ne voit. Lis aussi Matthieu 6:5-8 et Matthieu 6:16-18 (le jeûne)."
  },
  {
    "ref": "Psaumes 68:5-6",
    "texte": "Le père des orphelins, le défenseur des veuves, C'est Dieu dans sa demeure sainte. Dieu donne une famille à ceux qui étaient abandonnés, Il délivre les captifs et les rend heureux; Les rebelles seuls habitent des lieux arides.",
    "theme": "Mère célibataire",
    "sens": "Dieu est le père des orphelins et le défenseur des veuves, et il donne une famille à ceux qui se sentent seuls. Tu n’es jamais seule : il devient ton foyer. Lis aussi Psaumes 27:10."
  },
  {
    "ref": "Romains 5:8",
    "texte": "Mais Dieu prouve son amour envers nous, en ce que, lorsque nous étions encore des pécheurs, Christ est mort pour nous.",
    "theme": "L’amour de Christ",
    "sens": "Christ est mort pour toi avant même que tu l’aimes ou que tu sois parfaite. Son amour ne dépend pas de ce que tu fais. Lis aussi Romains 5:6-7 et 1 Jean 4:10."
  },
  {
    "ref": "Proverbes 14:1",
    "texte": "La femme sage bâtit sa maison, Et la femme insensée la renverse de ses propres mains.",
    "theme": "Sagesse, discernement et bâtir",
    "sens": "La femme sage construit sa maison par ses paroles, ses choix et ses habitudes. L’insensée la détruit de ses mains. Lis aussi Proverbes 31:10-31 (la femme vertueuse), surtout Proverbes 31:16 et Proverbes 31:27."
  },
  {
    "ref": "Philippiens 4:7",
    "texte": "Et la paix de Dieu, qui surpasse toute intelligence, gardera vos coeurs et vos pensées en Jésus-Christ.",
    "theme": "Amour, paix et joie",
    "sens": "La paix de Dieu dépasse toute explication et garde ton cœur et tes pensées, même quand rien ne va. Lis aussi Philippiens 4:6 et Ésaïe 26:3."
  },
  {
    "ref": "Jacques 1:22",
    "texte": "Mettez en pratique la parole, et ne vous bornez pas à l'écouter, en vous trompant vous-mêmes par de faux raisonnements.",
    "theme": "Appliquer au quotidien",
    "sens": "Écouter ne suffit pas : mets la parole en pratique dans ton quotidien, sinon tu te trompes toi-même. Lis aussi Jacques 1:23-25 et Luc 6:46."
  },
  {
    "ref": "Proverbes 4:23",
    "texte": "Garde ton coeur plus que toute autre chose, Car de lui viennent les sources de la vie.",
    "theme": "Le cœur",
    "sens": "Ton cœur est la source de ta vie : protège-le de ce qui le salit. Ce que tu laisses entrer finit par sortir. Lis aussi Matthieu 15:19 et Proverbes 17:22."
  },
  {
    "ref": "Malachie 3:10",
    "texte": "Apportez à la maison du trésor toutes les dîmes, Afin qu'il y ait de la nourriture dans ma maison; Mettez-moi de la sorte à l'épreuve, Dit l'Éternel des armées. Et vous verrez si je n'ouvre pas pour vous les écluses des cieux, Si je ne répands pas sur vous la bénédiction en abondance.",
    "theme": "Finances et prospérité",
    "sens": "Dieu demande la dîme, la part qui lui revient, et promet en retour sa bénédiction. C’est le seul endroit où il dit : mets-moi à l’épreuve. Lis aussi Proverbes 3:9-10, Luc 6:38 et 2 Corinthiens 9:6-7."
  },
  {
    "ref": "Marc 9:23-24",
    "texte": "Jésus lui dit: Si tu peux!... Tout est possible à celui qui croit. Aussitôt le père de l'enfant s'écria: Je crois! viens au secours de mon incrédulité!",
    "theme": "Foi",
    "sens": "Jésus dit que tout est possible à celui qui croit, et le père répond en avouant sa foi et son doute. Tu peux dire à Dieu : je crois, aide-moi à croire davantage. Lis aussi Luc 17:5."
  },
  {
    "ref": "Deutéronome 6:6-7",
    "texte": "Et ces commandements, que je te donne aujourd'hui, seront dans ton coeur. Tu les inculqueras à tes enfants, et tu en parleras quand tu seras dans ta maison, quand tu iras en voyage, quand tu te coucheras et quand tu te lèveras.",
    "theme": "Enfants",
    "sens": "Ces paroles d’abord dans ton cœur, puis tu les inculques à tes enfants à la maison, en route, le soir et le matin. Lis aussi Deutéronome 6:5 et Psaumes 78:4."
  },
  {
    "ref": "Ésaïe 58:6-7",
    "texte": "Voici le jeûne auquel je prends plaisir: Détache les chaînes de la méchanceté, Dénoue les liens de la servitude, Renvoie libres les opprimés, Et que l'on rompe toute espèce de joug; Partage ton pain avec celui qui a faim, Et fais entrer dans ta maison les malheureux sans asile; Si tu vois un homme nu, couvre-le, Et ne te détourne pas de ton semblable.",
    "theme": "Jeûne et prière",
    "sens": "Le jeûne que Dieu aime ne se limite pas à ne pas manger : il libère les opprimés et partage le pain avec celui qui a faim. Lis aussi Ésaïe 58:8-12 et Joël 2:12."
  },
  {
    "ref": "Ésaïe 54:5",
    "texte": "Car ton créateur est ton époux: L'Éternel des armées est son nom; Et ton rédempteur est le Saint d'Israël: Il se nomme Dieu de toute la terre;",
    "theme": "Mère célibataire",
    "sens": "Dieu se présente comme l’époux de celle qui est seule. Il prend soin de toi, te protège et te soutient. Lis aussi Ésaïe 54:4 et Ésaïe 54:10."
  },
  {
    "ref": "Jean 3:16",
    "texte": "Car Dieu a tant aimé le monde qu'il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu'il ait la vie éternelle.",
    "theme": "L’amour de Christ",
    "sens": "Le plus grand don : Dieu a donné son Fils pour que celui qui croit en lui ait la vie éternelle. Lis aussi Jean 3:17 et 1 Jean 4:9."
  },
  {
    "ref": "Proverbes 24:3-4",
    "texte": "C'est par la sagesse qu'une maison s'élève, Et par l'intelligence qu'elle s'affermit; C'est par la science que les chambres se remplissent De tous les biens précieux et agréables.",
    "theme": "Sagesse, discernement et bâtir",
    "sens": "On bâtit une maison, une famille, une situation financière, avec la sagesse et l’intelligence. Par la connaissance, on la remplit de biens précieux. Lis aussi Proverbes 21:5 et Luc 14:28."
  },
  {
    "ref": "Galates 5:22-23",
    "texte": "Mais le fruit de l'Esprit, c'est l'amour, la joie, la paix, la patience, la bonté, la bénignité, la fidélité, la douceur, la tempérance; la loi n'est pas contre ces choses.",
    "theme": "Amour, paix et joie",
    "sens": "Le fruit de l’Esprit : amour, joie, paix, patience, bonté, bénignité, fidélité, douceur, tempérance. Il grandit en toi quand tu restes proche de Dieu. Lis aussi Jean 15:5."
  },
  {
    "ref": "Colossiens 3:23",
    "texte": "Tout ce que vous faites, faites-le de bon coeur, comme pour le Seigneur et non pour des hommes,",
    "theme": "Appliquer au quotidien",
    "sens": "Au travail, à la maison, partout : fais tout de bon cœur, comme pour le Seigneur. Lis aussi Colossiens 3:17 et 1 Corinthiens 10:31."
  },
  {
    "ref": "Psaumes 51:10-11",
    "texte": "O Dieu! crée en moi un coeur pur, Renouvelle en moi un esprit bien disposé. Ne me rejette pas loin de ta face, Ne me retire pas ton esprit saint.",
    "theme": "Le cœur",
    "sens": "Demande un cœur pur et un esprit renouvelé, et ne te laisse pas éloigner de la présence de Dieu. Il pardonne. Lis aussi Psaumes 51:12 et 1 Jean 1:9."
  },
  {
    "ref": "Deutéronome 8:18",
    "texte": "Souviens-toi de l'Éternel, ton Dieu, car c'est lui qui te donnera de la force pour les acquérir, afin de confirmer, comme il le fait aujourd'hui, son alliance qu'il a jurée à tes pères.",
    "theme": "Finances et prospérité",
    "sens": "Ce n’est pas ton seul effort qui te donne la richesse : c’est Dieu qui te donne la force de la produire. Reste humble et reconnaissante. Lis aussi Proverbes 10:22 et Psaumes 37:25."
  },
  {
    "ref": "Matthieu 17:20",
    "texte": "C'est à cause de votre incrédulité, leur dit Jésus. Je vous le dis en vérité, si vous aviez de la foi comme un grain de sénevé, vous diriez à cette montagne: Transporte-toi d'ici là, et elle se transporterait; rien ne vous serait impossible.",
    "theme": "Foi",
    "sens": "Même une toute petite foi suffit, si elle est vraie, pour déplacer ce qui te paraît impossible. Ce qui compte, c’est en qui elle repose. Lis aussi Luc 17:6 et Marc 11:22-23."
  },
  {
    "ref": "Psaumes 127:3-4",
    "texte": "Voici, des fils sont un héritage de l'Éternel, Le fruit des entrailles est une récompense. Comme les flèches dans la main d'un guerrier, Ainsi sont les fils de la jeunesse.",
    "theme": "Enfants",
    "sens": "Les enfants sont un héritage de l’Éternel, comme des flèches dans la main d’un guerrier. Tu les reçois pour les élever et les offrir à Dieu. Lis aussi Psaumes 127:1-2."
  },
  {
    "ref": "Jérémie 33:3",
    "texte": "Invoque-moi, et je te répondrai; Je t'annoncerai de grandes choses, des choses cachées, Que tu ne connais pas.",
    "theme": "Jeûne et prière",
    "sens": "Appelle Dieu : il promet de répondre et de te révéler des choses que tu ne connais pas encore. Lis aussi Psaumes 91:15 et Matthieu 7:7-8."
  },
  {
    "ref": "Ésaïe 40:11",
    "texte": "Comme un berger, il paîtra son troupeau, Il prendra les agneaux dans ses bras, Et les portera dans son sein; Il conduira les brebis qui allaitent.",
    "theme": "Mère célibataire",
    "sens": "Dieu mène avec tendresse les brebis qui allaitent, donc les mères. Il connaît ta fatigue et te porte. Lis aussi Ésaïe 40:29-31 et Psaumes 23:1-3."
  },
  {
    "ref": "Romains 8:38-39",
    "texte": "Car j'ai l'assurance que ni la mort ni la vie, ni les anges ni les dominations, ni les choses présentes ni les choses à venir, ni les puissances, ni la hauteur, ni la profondeur, ni aucune autre créature ne pourra nous séparer de l'amour de Dieu manifesté en Jésus-Christ notre Seigneur.",
    "theme": "L’amour de Christ",
    "sens": "Rien, ni la mort, ni la vie, ni les puissances, ne peut te séparer de l’amour de Dieu en Jésus-Christ. Lis aussi Romains 8:35-37 et Psaumes 118:6."
  },
  {
    "ref": "Jacques 1:5",
    "texte": "Si quelqu'un d'entre vous manque de sagesse, qu'il la demande à Dieu, qui donne à tous simplement et sans reproche, et elle lui sera donnée.",
    "theme": "Sagesse, discernement et bâtir",
    "sens": "Il te manque de la sagesse pour décider ? Demande-la à Dieu : il donne volontiers et sans reproche. Lis aussi Proverbes 2:6 et Proverbes 3:5-6."
  },
  {
    "ref": "Romains 15:13",
    "texte": "Que le Dieu de l'espérance vous remplisse de toute joie et de toute paix dans la foi, pour que vous abondiez en espérance, par la puissance du Saint-Esprit!",
    "theme": "Amour, paix et joie",
    "sens": "Dieu est la source de l’espérance, de la joie et de la paix. Le Saint-Esprit te remplit de tout cela. Lis aussi Psaumes 16:11 et Romains 14:17."
  },
  {
    "ref": "Matthieu 7:24-25",
    "texte": "C'est pourquoi, quiconque entend ces paroles que je dis et les met en pratique, sera semblable à un homme prudent qui a bâti sa maison sur le roc. La pluie est tombée, les torrents sont venus, les vents ont soufflé et se sont jetés contre cette maison: elle n'est point tombée, parce qu'elle était fondée sur le roc.",
    "theme": "Appliquer au quotidien",
    "sens": "Écouter Jésus et le mettre en pratique, c’est bâtir sur le roc : quand la pluie et les vents viennent, la maison tient. Lis aussi Matthieu 7:26-27 et Luc 6:47-48."
  },
  {
    "ref": "Ézéchiel 36:26-27",
    "texte": "Je vous donnerai un coeur nouveau, et je mettrai en vous un esprit nouveau; j'ôterai de votre corps le coeur de pierre, et je vous donnerai un coeur de chair. Je mettrai mon esprit en vous, et je ferai en sorte que vous suiviez mes ordonnances, et que vous observiez et pratiquiez mes lois.",
    "theme": "Le cœur",
    "sens": "Dieu remplace un cœur dur par un cœur tendre et met son Esprit en toi pour que tu suives sa volonté. Lis aussi 2 Corinthiens 5:17."
  },
  {
    "ref": "Proverbes 3:9-10",
    "texte": "Honore l'Éternel avec tes biens, Et avec les prémices de tout ton revenu: Alors tes greniers seront remplis d'abondance, Et tes cuves regorgeront de moût.",
    "theme": "Finances et prospérité",
    "sens": "Honorer Dieu avec tes biens, c’est lui donner la première part avant de dépenser le reste. Le verset 10 donne la promesse : tes greniers seront remplis. Lis aussi Malachie 3:10 et Proverbes 11:24-25."
  },
  {
    "ref": "Romains 10:17",
    "texte": "Ainsi la foi vient de ce qu'on entend, et ce qu'on entend vient de la parole de Christ.",
    "theme": "Foi",
    "sens": "La foi grandit quand tu écoutes la parole de Christ. Plus tu lis et entends la Bible, plus ta foi se renforce. Lis aussi Romains 10:14-16 et Psaumes 119:105."
  },
  {
    "ref": "Éphésiens 6:4",
    "texte": "Et vous, pères, n'irritez pas vos enfants, mais élevez-les en les corrigeant et en les instruisant selon le Seigneur.",
    "theme": "Enfants",
    "sens": "Ne pousse pas tes enfants à la colère par la dureté ou l’injustice. Corrige-les, mais en les instruisant selon le Seigneur. Lis aussi Colossiens 3:21 et Proverbes 13:24."
  },
  {
    "ref": "Philippiens 4:6",
    "texte": "Ne vous inquiétez de rien; mais en toute chose faites connaître vos besoins à Dieu par des prières et des supplications, avec des actions de grâces.",
    "theme": "Jeûne et prière",
    "sens": "Remplace l’inquiétude par la prière : dis tout à Dieu, demande, et remercie déjà. Lis aussi Philippiens 4:7 et 1 Pierre 5:7."
  },
  {
    "ref": "Psaumes 146:9",
    "texte": "L'Éternel protège les étrangers, Il soutient l'orphelin et la veuve, Mais il renverse la voie des méchants.",
    "theme": "Mère célibataire",
    "sens": "Dieu protège la veuve et l’orphelin. Il prend ta famille à cœur et agit pour toi et ton enfant. Lis aussi Exode 22:22 et Psaumes 68:5."
  },
  {
    "ref": "Éphésiens 3:18-19",
    "texte": "vous puissiez comprendre avec tous les saints quelle est la largeur, la longueur, la profondeur et la hauteur, et connaître l'amour de Christ, qui surpasse toute connaissance, en sorte que vous soyez remplis jusqu'à toute la plénitude de Dieu.",
    "theme": "L’amour de Christ",
    "sens": "Tu peux saisir la largeur, la longueur, la profondeur et la hauteur de l’amour de Christ, qui dépasse ce que l’on peut comprendre. Lis aussi Éphésiens 3:17 et Jean 15:9."
  },
  {
    "ref": "Proverbes 4:7",
    "texte": "Voici le commencement de la sagesse: Acquiers la sagesse, Et avec tout ce que tu possèdes acquiers l'intelligence.",
    "theme": "Sagesse, discernement et bâtir",
    "sens": "La sagesse passe avant tout. Elle vaut plus que ce que tu possèdes et mérite que tu y investisses. Lis aussi Proverbes 4:5-6 et Proverbes 16:16."
  },
  {
    "ref": "Jean 14:27",
    "texte": "Je vous laisse la paix, je vous donne ma paix. Je ne vous donne pas comme le monde donne. Que votre coeur ne se trouble point, et ne s'alarme point.",
    "theme": "Amour, paix et joie",
    "sens": "Jésus te laisse sa paix, qui est différente de celle du monde. Ton cœur peut rester calme, sans trouble ni peur. Lis aussi Jean 16:33 et Colossiens 3:15."
  },
  {
    "ref": "Luc 9:23",
    "texte": "Puis il dit à tous: Si quelqu'un veut venir après moi, qu'il renonce à lui-même, qu'il se charge chaque jour de sa croix, et qu'il me suive.",
    "theme": "Appliquer au quotidien",
    "sens": "Suivre Jésus se vit chaque jour, en renonçant à soi-même. C’est un choix quotidien. Lis aussi Matthieu 16:24 et Galates 2:20."
  },
  {
    "ref": "Matthieu 5:8",
    "texte": "Heureux ceux qui ont le coeur pur, car ils verront Dieu!",
    "theme": "Le cœur",
    "sens": "Heureux ceux dont le cœur est pur : ils verront Dieu. La pureté du cœur compte plus que l’apparence. Lis aussi Psaumes 24:3-4 et Hébreux 12:14."
  },
  {
    "ref": "Luc 6:38",
    "texte": "Donnez, et il vous sera donné: on versera dans votre sein une bonne mesure, serrée, secouée et qui déborde; car on vous mesurera avec la mesure dont vous vous serez servis.",
    "theme": "Finances et prospérité",
    "sens": "Donner n’appauvrit pas : Jésus dit que la mesure avec laquelle tu donnes revient vers toi, bien remplie. Donne avec joie et sagesse. Lis aussi 2 Corinthiens 9:6-7 et Actes 20:35."
  },
  {
    "ref": "2 Corinthiens 5:7",
    "texte": "car nous marchons par la foi et non par la vue,",
    "theme": "Foi",
    "sens": "Tu avances en te fiant à Dieu et à sa parole, même quand la situation te dit le contraire. Lis aussi Proverbes 3:5-6 et Hébreux 11:6."
  },
  {
    "ref": "Marc 10:14-15",
    "texte": "Jésus, voyant cela, fut indigné, et leur dit: Laissez venir à moi les petits enfants, et ne les en empêchez pas; car le royaume de Dieu est pour ceux qui leur ressemblent. Je vous le dis en vérité, quiconque ne recevra pas le royaume de Dieu comme un petit enfant n'y entrera point.",
    "theme": "Enfants",
    "sens": "Jésus veut que les enfants viennent à lui, et qu’on reçoive le royaume de Dieu comme eux, avec confiance. Lis aussi Marc 10:16 et Matthieu 18:10."
  },
  {
    "ref": "Jacques 5:16",
    "texte": "Confessez donc vos péchés les uns aux autres, et priez les uns pour les autres, afin que vous soyez guéris. La prière fervente du juste a une grande efficace.",
    "theme": "Jeûne et prière",
    "sens": "Prier les uns pour les autres a de la force. La prière sincère d’une personne juste agit beaucoup. Lis aussi Jacques 5:13-15 et 1 Thessaloniciens 5:17."
  },
  {
    "ref": "Ésaïe 41:10",
    "texte": "Ne crains rien, car je suis avec toi; Ne promène pas des regards inquiets, car je suis ton Dieu; Je te fortifie, je viens à ton secours, Je te soutiens de ma droite triomphante.",
    "theme": "Mère célibataire",
    "sens": "N’aie pas peur : Dieu est avec toi, il te rend forte et il t’aide, même quand tu portes tout seule. Lis aussi Josué 1:9 et Ésaïe 43:1-2."
  },
  {
    "ref": "Jean 15:13",
    "texte": "Il n'y a pas de plus grand amour que de donner sa vie pour ses amis.",
    "theme": "L’amour de Christ",
    "sens": "Jésus a montré le plus grand amour en donnant sa vie. Il t’appelle son amie. Lis aussi Jean 15:12-15 et 1 Jean 3:16."
  },
  {
    "ref": "Proverbes 13:20",
    "texte": "Celui qui fréquente les sages devient sage, Mais celui qui se plaît avec les insensés s'en trouve mal.",
    "theme": "Sagesse, discernement et bâtir",
    "sens": "Tes fréquentations te forment : marche avec les sages, tu deviens sage. Choisis bien tes amis. Lis aussi 1 Corinthiens 15:33 et Psaumes 1:1."
  },
  {
    "ref": "Néhémie 8:10",
    "texte": "Ils leur dirent: Allez, mangez des viandes grasses et buvez des liqueurs douces, et envoyez des portions à ceux qui n'ont rien de préparé, car ce jour est consacré à notre Seigneur; ne vous affligez pas, car la joie de l'Éternel sera votre force.",
    "theme": "Amour, paix et joie",
    "sens": "La joie de l’Éternel est ta force. Ne te laisse pas abattre : sa joie te donne l’énergie pour avancer. Lis aussi Psaumes 30:6 et Psaumes 118:24."
  },
  {
    "ref": "Galates 6:9",
    "texte": "Ne nous lassons pas de faire le bien; car nous moissonnerons au temps convenable, si nous ne nous relâchons pas.",
    "theme": "Appliquer au quotidien",
    "sens": "Ne te fatigue pas de faire le bien : la récolte arrive au bon moment, si tu tiens bon. Lis aussi 1 Corinthiens 15:58 et Hébreux 6:10."
  },
  {
    "ref": "Psaumes 139:23-24",
    "texte": "Sonde-moi, ô Dieu, et connais mon coeur! Eprouve-moi, et connais mes pensées! Regarde si je suis sur une mauvaise voie, Et conduis-moi sur la voie de l'éternité!",
    "theme": "Le cœur",
    "sens": "Invite Dieu à examiner ton cœur et tes pensées, et à te conduire sur le chemin de l’éternité. Il te guide avec douceur. Lis aussi Jérémie 17:9-10."
  },
  {
    "ref": "Philippiens 4:19",
    "texte": "Et mon Dieu pourvoira à tous vos besoins selon sa richesse, avec gloire, en Jésus-Christ.",
    "theme": "Finances et prospérité",
    "sens": "Dieu pourvoit à tous tes besoins, pas forcément à tous tes désirs, selon sa richesse et non selon ton compte en banque. Lis aussi Matthieu 6:33 et Psaumes 23:1."
  },
  {
    "ref": "Hébreux 11:6",
    "texte": "Or sans la foi il est impossible de lui être agréable; car il faut que celui qui s'approche de Dieu croie que Dieu existe, et qu'il est le rémunérateur de ceux qui le cherchent.",
    "theme": "Foi",
    "sens": "Sans la foi, on ne peut pas plaire à Dieu. Il faut croire qu’il existe et qu’il récompense ceux qui le cherchent. Lis aussi Hébreux 11:7 et Jérémie 29:13."
  }
];
