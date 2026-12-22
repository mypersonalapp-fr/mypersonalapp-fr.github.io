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

/* Parcours autonome : 52 versets LSG, thèmes mensuels de janvier à juillet 2027. */
const OBJECTIF_MEMOIRE_DEBUT = "2026-12-21";
const OBJECTIF_MEMOIRE_MOIS = {
  "2027-01": "Finances et prospérité",
  "2027-02": "L’amour de Christ et nos relations",
  "2027-03": "La foi",
  "2027-04": "Christ ressuscité",
  "2027-05": "L’amour en actes",
  "2027-06": "Joie, paix et assurance en Christ",
  "2027-07": "Fréquentations et discernement"
};
const OBJECTIF_MEMOIRE_SEMAINES = [
  {
    "ref": "Jean 1:1",
    "texte": "Au commencement était la Parole, et la Parole était avec Dieu, et la Parole était Dieu.",
    "theme": "Reprise",
    "sens": "Dieu se révèle par sa Parole ; ce verset introduit Jésus, la Parole éternelle."
  },
  {
    "ref": "Genèse 23:16",
    "texte": "Abraham comprit Ephron; et Abraham pesa à Ephron l'argent qu'il avait dit, en présence des fils de Heth, quatre cents sicles d'argent ayant cours chez le marchand.",
    "theme": "Finances et prospérité",
    "sens": "Au temps d’Abraham, le paiement se faisait notamment par de l’argent pesé. Ce récit ne raconte pas l’invention de la monnaie. Découvre aussi Genèse 47:14–17, où argent et échanges de biens se côtoient."
  },
  {
    "ref": "Matthieu 6:24",
    "texte": "Nul ne peut servir deux maîtres. Car, ou il haïra l'un, et aimera l'autre; ou il s'attachera à l'un, et méprisera l'autre. Vous ne pouvez servir Dieu et Mamon.",
    "theme": "Finances et prospérité",
    "sens": "Jésus ne condamne pas la possession de biens ; il refuse que l’argent devienne notre maître. Lis Matthieu 6:19–24 pour réfléchir à ce que tu considères comme ton trésor."
  },
  {
    "ref": "Proverbes 13:11",
    "texte": "La richesse mal acquise diminue, Mais celui qui amasse peu à peu l'augmente.",
    "theme": "Finances et prospérité",
    "sens": "La sagesse invite à faire grandir ses biens progressivement, plutôt que par des gains précipités. Compare Proverbes 21:5 : planifier et travailler avec constance plutôt que rechercher l’enrichissement rapide."
  },
  {
    "ref": "Deutéronome 8:18",
    "texte": "Souviens-toi de l'Éternel, ton Dieu, car c'est lui qui te donnera de la force pour les acquérir, afin de confirmer, comme il le fait aujourd'hui, son alliance qu'il a jurée à tes pères.",
    "theme": "Finances et prospérité",
    "sens": "Moïse rappelle à Israël que ses ressources viennent de la capacité accordée par Dieu. Dans ce contexte d’alliance, il appelle à la reconnaissance, non à prendre une garantie personnelle de richesse."
  },
  {
    "ref": "Luc 12:15",
    "texte": "Puis il leur dit: Gardez-vous avec soin de toute avarice; car la vie d'un homme ne dépend pas de ses biens, fût-il dans l'abondance.",
    "theme": "Finances et prospérité",
    "sens": "Jésus distingue la valeur de la vie de l’abondance des biens. La vraie prospérité inclut d’être riche pour Dieu (Luc 12:21), de donner généreusement et de placer son espérance ailleurs que dans sa fortune (1 Timothée 6:17–19)."
  },
  {
    "ref": "Romains 5:8",
    "texte": "Mais Dieu prouve son amour envers nous, en ce que, lorsque nous étions encore des pécheurs, Christ est mort pour nous.",
    "theme": "L’amour de Christ et nos relations",
    "sens": "Dieu nous aime avant que nous ayons mérité son amour : la mort de Christ le montre. Cet amour est le point de départ de notre manière d’aimer."
  },
  {
    "ref": "Jean 13:34",
    "texte": "Je vous donne un commandement nouveau: Aimez-vous les uns les autres; comme je vous ai aimés, vous aussi, aimez-vous les uns les autres.",
    "theme": "L’amour de Christ et nos relations",
    "sens": "Jésus demande à ses disciples de s’aimer selon le modèle de son propre amour ; pas seulement par affinité, mais par le service et la fidélité."
  },
  {
    "ref": "Éphésiens 4:32",
    "texte": "Soyez bons les uns envers les autres, compatissants, vous pardonnant réciproquement, comme Dieu vous a pardonné en Christ.",
    "theme": "L’amour de Christ et nos relations",
    "sens": "La bonté, la compassion et le pardon répondent à la grâce reçue en Christ. Pardonner n’oblige pas à accepter l’injustice ou à rétablir une relation dangereuse."
  },
  {
    "ref": "1 Corinthiens 13:4",
    "texte": "La charité est patiente, elle est pleine de bonté; la charité n'est point envieuse; la charité ne se vante point, elle ne s'enfle point d'orgueil,",
    "theme": "L’amour de Christ et nos relations",
    "sens": "Paul décrit un amour qui se reconnaît à la patience et à la bonté, qui refuse l’envie et l’orgueil. Il invite à examiner nos intentions et nos actes."
  },
  {
    "ref": "Hébreux 11:1",
    "texte": "Or la foi est une ferme assurance des choses qu'on espère, une démonstration de celles qu'on ne voit pas.",
    "theme": "La foi",
    "sens": "La foi s’appuie sur ce que Dieu promet, même quand les choses espérées ne sont pas encore visibles."
  },
  {
    "ref": "Romains 4:20",
    "texte": "Il ne douta point, par incrédulité, au sujet de la promesse de Dieu; mais il fut fortifié par la foi, donnant gloire à Dieu,",
    "theme": "La foi",
    "sens": "Paul présente Abraham : sa foi ne consistait pas à nier sa situation, mais à continuer de s’appuyer sur la promesse de Dieu."
  },
  {
    "ref": "Marc 9:24",
    "texte": "Aussitôt le père de l'enfant s'écria: Je crois! viens au secours de mon incrédulité!",
    "theme": "La foi",
    "sens": "Ce père demande à Jésus de secourir aussi son manque de foi. La foi peut s’exprimer dans une prière honnête, même quand nous avons des doutes."
  },
  {
    "ref": "Jacques 2:17",
    "texte": "Il en est ainsi de la foi: si elle n'a pas les oeuvres, elle est morte en elle-même.",
    "theme": "La foi",
    "sens": "Jacques montre qu’une foi vivante porte des actes. Ils ne sont pas un moyen d’acheter le salut, mais rendent visible ce que nous professons."
  },
  {
    "ref": "Jean 11:25",
    "texte": "Jésus lui dit: Je suis la résurrection et la vie. Celui qui croit en moi vivra, quand même il serait mort;",
    "theme": "Christ ressuscité",
    "sens": "Jésus déclare à Marthe qu’il est la résurrection et la vie. Cette déclaration précède la résurrection de Lazare et invite à placer son espérance en lui."
  },
  {
    "ref": "Luc 24:6",
    "texte": "Il n'est point ici, mais il est ressuscité. Souvenez-vous de quelle manière il vous a parlé, lorsqu'il était encore en Galilée,",
    "theme": "Christ ressuscité",
    "sens": "Les femmes entendent que Jésus n’est plus au tombeau. Le rappel de ses paroles aide à comprendre que sa résurrection réalise ce qu’il avait annoncé."
  },
  {
    "ref": "1 Corinthiens 15:20",
    "texte": "Mais maintenant, Christ est ressuscité des morts, il est les prémices de ceux qui sont morts.",
    "theme": "Christ ressuscité",
    "sens": "Paul appelle le Christ ressuscité les prémices : sa résurrection ouvre l’espérance de la résurrection des croyants."
  },
  {
    "ref": "Romains 6:4",
    "texte": "Nous avons donc été ensevelis avec lui par le baptême en sa mort, afin que, comme Christ est ressuscité des morts par la gloire du Père, de même nous aussi nous marchions en nouveauté de vie.",
    "theme": "Christ ressuscité",
    "sens": "Paul relie la mort et la résurrection du Christ à notre vie nouvelle. Ce n’est pas seulement une espérance future : elle change aujourd’hui notre manière de vivre."
  },
  {
    "ref": "Actes 1:8",
    "texte": "Mais vous recevrez une puissance, le Saint-Esprit survenant sur vous, et vous serez mes témoins à Jérusalem, dans toute la Judée, dans la Samarie, et jusqu'aux extrémités de la terre.",
    "theme": "Christ ressuscité",
    "sens": "Le Christ ressuscité annonce le don de l’Esprit et appelle ses disciples à être ses témoins. Sa mission se poursuit après sa résurrection."
  },
  {
    "ref": "Jean 15:13",
    "texte": "Il n'y a pas de plus grand amour que de donner sa vie pour ses amis.",
    "theme": "L’amour en actes",
    "sens": "Jésus présente le don de sa vie comme le signe suprême de l’amour. Ce modèle nous invite à servir librement les autres, sans nous laisser exploiter."
  },
  {
    "ref": "1 Jean 4:19",
    "texte": "Pour nous, nous l'aimons, parce qu'il nous a aimés le premier.",
    "theme": "L’amour en actes",
    "sens": "Notre amour commence par celui que Dieu nous a manifesté. Nous aimons parce qu’il nous a aimés le premier."
  },
  {
    "ref": "Colossiens 3:14",
    "texte": "Mais par-dessus toutes ces choses revêtez-vous de la charité, qui est le lien de la perfection.",
    "theme": "L’amour en actes",
    "sens": "Paul place l’amour au-dessus des autres qualités : il les rassemble et donne de la cohérence à nos actes."
  },
  {
    "ref": "1 Pierre 4:8",
    "texte": "Avant tout, ayez les uns pour les autres une ardente charité, car La charité couvre une multitude de péchés.",
    "theme": "L’amour en actes",
    "sens": "Pierre encourage un amour persévérant au sein de la communauté. Il ne s’agit pas de cacher des abus, mais de renoncer à entretenir les offenses."
  },
  {
    "ref": "Philippiens 4:7",
    "texte": "Et la paix de Dieu, qui surpasse toute intelligence, gardera vos coeurs et vos pensées en Jésus-Christ.",
    "theme": "Joie, paix et assurance en Christ",
    "sens": "La paix de Dieu garde le cœur et les pensées en Christ. Elle ne dépend pas seulement de l’absence de difficultés."
  },
  {
    "ref": "Galates 5:22",
    "texte": "Mais le fruit de l'Esprit, c'est l'amour, la joie, la paix, la patience, la bonté, la bénignité, la fidélité,",
    "theme": "Joie, paix et assurance en Christ",
    "sens": "L’amour, la joie, la paix et les autres qualités sont le fruit de l’Esprit dans la vie du croyant, non une perfection obtenue par la seule volonté."
  },
  {
    "ref": "Romains 14:17",
    "texte": "Car le royaume de Dieu, ce n'est pas le manger et le boire, mais la justice, la paix et la joie, par le Saint-Esprit.",
    "theme": "Joie, paix et assurance en Christ",
    "sens": "Paul rappelle que le règne de Dieu se reconnaît à la justice, à la paix et à la joie par l’Esprit, au-delà des disputes sur les pratiques alimentaires."
  },
  {
    "ref": "1 Corinthiens 15:58",
    "texte": "Ainsi, mes frères bien-aimés, soyez fermes, inébranlables, travaillant de mieux en mieux à l'oeuvre du Seigneur, sachant que votre travail ne sera pas vain dans le Seigneur.",
    "theme": "Joie, paix et assurance en Christ",
    "sens": "La résurrection donne un fondement à la fermeté : notre travail dans le Seigneur n’est pas vain, même si les résultats ne sont pas immédiats."
  },
  {
    "ref": "Proverbes 13:20",
    "texte": "Celui qui fréquente les sages devient sage, Mais celui qui se plaît avec les insensés s'en trouve mal.",
    "theme": "Fréquentations et discernement",
    "sens": "Les personnes avec lesquelles nous avançons influencent nos choix. Cherche les relations qui font grandir la sagesse plutôt que celles qui encouragent le mal."
  },
  {
    "ref": "1 Corinthiens 15:33",
    "texte": "Ne vous y trompez pas: les mauvaises compagnies corrompent les bonnes moeurs.",
    "theme": "Fréquentations et discernement",
    "sens": "Paul avertit les Corinthiens que les influences peuvent déformer les comportements et la foi. Discernes-tu ce qui nourrit tes convictions ?"
  },
  {
    "ref": "Psaumes 1:1",
    "texte": "Heureux l'homme qui ne marche pas selon le conseil des méchants, Qui ne s'arrête pas sur la voie des pécheurs, Et qui ne s'assied pas en compagnie des moqueurs,",
    "theme": "Fréquentations et discernement",
    "sens": "Le premier psaume met en contraste les voies que l’on choisit. Refuse de prendre des conseils qui éloignent de Dieu tout en conservant le respect des personnes."
  },
  {
    "ref": "Proverbes 17:17",
    "texte": "L'ami aime en tout temps, Et dans le malheur il se montre un frère.",
    "theme": "Fréquentations et discernement",
    "sens": "L’amitié véritable ne se limite pas aux moments agréables : elle se révèle aussi lorsque quelqu’un traverse l’épreuve."
  },
  {
    "ref": "2 Timothée 2:22",
    "texte": "Fuis les passions de la jeunesse, et recherche la justice, la foi, la charité, la paix, avec ceux qui invoquent le Seigneur d'un coeur pur.",
    "theme": "Fréquentations et discernement",
    "sens": "Paul encourage Timothée à rechercher la justice, la foi, l’amour et la paix avec ceux qui invoquent le Seigneur d’un cœur pur."
  },
  {
    "ref": "Jean 3:16",
    "texte": "Car Dieu a tant aimé le monde qu'il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu'il ait la vie éternelle.",
    "theme": "Mémorisation libre",
    "sens": "L’amour de Dieu se manifeste par le don de son Fils ; la vie éternelle est reçue par la foi."
  },
  {
    "ref": "Romains 8:1",
    "texte": "Il n'y a donc maintenant aucune condamnation pour ceux qui sont en Jésus-Christ.",
    "theme": "Mémorisation libre",
    "sens": "En Christ, la condamnation ne définit plus celui qui croit."
  },
  {
    "ref": "Éphésiens 2:8",
    "texte": "Car c'est par la grâce que vous êtes sauvés, par le moyen de la foi. Et cela ne vient pas de vous, c'est le don de Dieu.",
    "theme": "Mémorisation libre",
    "sens": "Le salut est reçu comme un don, non gagné par nos efforts."
  },
  {
    "ref": "Jean 14:6",
    "texte": "Jésus lui dit: Je suis le chemin, la vérité, et la vie. Nul ne vient au Père que par moi.",
    "theme": "Mémorisation libre",
    "sens": "Jésus présente sa personne comme le chemin vers le Père."
  },
  {
    "ref": "Philippiens 4:6",
    "texte": "Ne vous inquiétez de rien; mais en toute chose faites connaître vos besoins à Dieu par des prières et des supplications, avec des actions de grâces.",
    "theme": "Mémorisation libre",
    "sens": "Au lieu de garder tes inquiétudes pour toi, présente-les à Dieu dans la prière avec reconnaissance."
  },
  {
    "ref": "Proverbes 3:5",
    "texte": "Confie-toi en l'Éternel de tout ton coeur, Et ne t'appuie pas sur ta sagesse;",
    "theme": "Mémorisation libre",
    "sens": "Ne fais pas de ton propre jugement l’unique fondement de tes décisions."
  },
  {
    "ref": "Jean 15:5",
    "texte": "Je suis le cep, vous êtes les sarments. Celui qui demeure en moi et en qui je demeure porte beaucoup de fruit, car sans moi vous ne pouvez rien faire.",
    "theme": "Mémorisation libre",
    "sens": "Jésus appelle ses disciples à demeurer en lui pour porter du fruit."
  },
  {
    "ref": "Matthieu 6:33",
    "texte": "Cherchez premièrement le royaume et la justice de Dieu; et toutes ces choses vous seront données par-dessus.",
    "theme": "Mémorisation libre",
    "sens": "Cherche en priorité le règne de Dieu et sa justice plutôt que de laisser tes besoins diriger toute ta vie."
  },
  {
    "ref": "Psaumes 23:1",
    "texte": "Cantique de David. L'Éternel est mon berger: je ne manquerai de rien.",
    "theme": "Mémorisation libre",
    "sens": "L’image du berger exprime la confiance dans la présence et les soins de Dieu."
  },
  {
    "ref": "Romains 12:2",
    "texte": "Ne vous conformez pas au siècle présent, mais soyez transformés par le renouvellement de l'intelligence, afin que vous discerniez quelle est la volonté de Dieu, ce qui est bon, agréable et parfait.",
    "theme": "Mémorisation libre",
    "sens": "Laisse Dieu renouveler ta manière de penser pour discerner sa volonté."
  },
  {
    "ref": "Colossiens 3:13",
    "texte": "Supportez-vous les uns les autres, et, si l'un a sujet de se plaindre de l'autre, pardonnez-vous réciproquement. De même que Christ vous a pardonné, pardonnez-vous aussi.",
    "theme": "Mémorisation libre",
    "sens": "Le pardon reçu du Seigneur fonde notre manière de pardonner ; il ne signifie pas accepter le mal."
  },
  {
    "ref": "Jacques 1:5",
    "texte": "Si quelqu'un d'entre vous manque de sagesse, qu'il la demande à Dieu, qui donne à tous simplement et sans reproche, et elle lui sera donnée.",
    "theme": "Mémorisation libre",
    "sens": "Quand tu manques de sagesse, demande-la à Dieu."
  },
  {
    "ref": "Philippiens 4:13",
    "texte": "Je puis tout par celui qui me fortifie.",
    "theme": "Mémorisation libre",
    "sens": "Paul parle de la force reçue de Christ pour traverser aussi bien l’abondance que le manque."
  },
  {
    "ref": "Romains 8:28",
    "texte": "Nous savons, du reste, que toutes choses concourent au bien de ceux qui aiment Dieu, de ceux qui sont appelés selon son dessein.",
    "theme": "Mémorisation libre",
    "sens": "Dieu œuvre pour le bien de ceux qui l’aiment ; cela ne signifie pas que chaque événement est bon."
  },
  {
    "ref": "Jérémie 29:11",
    "texte": "Car je connais les projets que j'ai formés sur vous, dit l'Éternel, projets de paix et non de malheur, afin de vous donner un avenir et de l'espérance.",
    "theme": "Mémorisation libre",
    "sens": "Dieu donne aux exilés une espérance au-delà de leur longue épreuve ; la promesse s’inscrit dans cette histoire."
  },
  {
    "ref": "Ésaïe 41:10",
    "texte": "Ne crains rien, car je suis avec toi; Ne promène pas des regards inquiets, car je suis ton Dieu; Je te fortifie, je viens à ton secours, Je te soutiens de ma droite triomphante.",
    "theme": "Mémorisation libre",
    "sens": "Dieu encourage Israël à ne pas céder à la peur et lui promet son soutien."
  },
  {
    "ref": "Psaumes 119:105",
    "texte": "Ta parole est une lampe à mes pieds, Et une lumière sur mon sentier.",
    "theme": "Mémorisation libre",
    "sens": "La Parole de Dieu aide à discerner le prochain pas, comme une lampe sur un chemin."
  },
  {
    "ref": "Matthieu 5:16",
    "texte": "Que votre lumière luise ainsi devant les hommes, afin qu'ils voient vos bonnes oeuvres, et qu'ils glorifient votre Père qui est dans les cieux.",
    "theme": "Mémorisation libre",
    "sens": "Les bonnes œuvres des disciples dirigent le regard vers leur Père, non vers leur propre gloire."
  },
  {
    "ref": "2 Corinthiens 5:17",
    "texte": "Si quelqu'un est en Christ, il est une nouvelle créature. Les choses anciennes sont passées; voici, toutes choses sont devenues nouvelles.",
    "theme": "Mémorisation libre",
    "sens": "En Christ, une nouvelle vie commence ; notre passé ne résume plus notre identité."
  },
  {
    "ref": "1 Thessaloniciens 5:16",
    "texte": "Soyez toujours joyeux.",
    "theme": "Mémorisation libre",
    "sens": "Paul invite les croyants à entretenir la joie, même au milieu des difficultés."
  }
];
