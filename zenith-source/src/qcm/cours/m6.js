/* ===== MICRO, CHAPITRE 6 ===== */
chapter({ id:"m6", course:"micro", n:"6", t:"La concurrence imparfaite et la théorie des jeux",
  themes:{ mop:"Concurrence monopolistique", oli:"Oligopole et collusion", jeu:"Théorie des jeux", dis:"Dissuasion à l’entrée", cou:"Demande coudée", bie:"Intérêt du public" },
  prof:{
    intro:"Le chapitre qui a le plus pesé en janvier 2026 : la théorie sur le cartel (8 points) et une application de dissuasion à l’entrée (3 points). Et rien en août 2025. À maîtriser à fond, sans parier dessus.",
    base:"Base : examens de janvier 2026 et août 2025, plus les annales reprises dans ton syllabus (2001 à 2011).",
    absent:"Équilibre tangentiel avec graphique, capacité excédentaire, collusion tacite, crédibilité des menaces, dilemme du prisonnier rédigé en entier dans une application : au programme, pas vus récemment dans tes annales. Les questions Type Prof les couvrent." } });

const cL6 = Q => 3 + .12 * (Q - 5) ** 2, mL6 = Q => cL6(Q) + .24 * Q * (Q - 5), cT6 = Q => 6 + .1 * (Q - 6) ** 2, mT6 = Q => cT6(Q) + .2 * Q * (Q - 6);
const cC6 = Q => 3.6 + .15 * (Q - 5) ** 2, mC6 = Q => cC6(Q) + .3 * Q * (Q - 5);
const G6 = {
 ct:{ xy:1, t:"Concurrence monopolistique, court terme", x:[0,10], y:[0,10.5], xl:"Q", yl:"€", items:[["a","f1",[[0,6.65],[4.786,6.65],[4.786,3.607],[0,3.607]]],["l","D","D = RM",[[0,10],[9.6,3.28]]],["l","O","Rm",[[0,10],[7,.2]]],["f","R","Cm",mC6,1.4,6.8],["f","G","CM",cC6,.4,9.4],["p",4.786,3.3,""],["p",4.786,6.65,"",1]], tx:[[4.786,"Q"]], ty:[[6.65,"P"],[3.607,"CM"]] },
 lt:{ xy:1, t:"Long terme : équilibre tangentiel, profit nul", x:[0,10], y:[0,10], xl:"Q", yl:"€", items:[["l","D","D = RM",[[0,8],[9.6,4.16]]],["l","O","Rm",[[0,8],[9.4,.48]]],["f","R","CmLT",mT6,1.2,7.8],["f","G","CMLT",cT6,.4,9.8],["p",4,4.8,"Rm = Cm"],["p",4,6.4,"tangence",1]], tx:[[4,"QL"]], ty:[[6.4,"PL"]] },
 cap:{ xy:1, t:"Capacité excédentaire : Qcp − Qcm", x:[0,10], y:[0,10], xl:"Q", yl:"€", items:[["l","D","D en cm",[[0,8],[9.6,4.16]]],["l","O","Rm en cm",[[0,8],[9.4,.48]]],["l","M","D = Rm en cp",[[0,6],[9.8,6]]],["f","R","CmLT",mT6,1.2,7.8],["f","G","CMLT",cT6,.4,9.8],["p",4,6.4,"",1],["p",6,6,"",1]], tx:[[4,"Qcm"],[6,"Qcp"]], ty:[[6.6,"Pcm"],[5.8,"Pcp"]] },
 cart:{ xy:1, t:"Cartel : profit et perte sèche", x:[0,10], y:[0,10.5], xl:"Q", yl:"€", items:[["a","f1",[[0,6.065],[3.935,6.065],[3.935,3.136],[0,3.136]]],["a","f3",[[3.935,6.065],[5.8,4.2],[5.4,3.54],[5,3],[4.5,2.49],[3.935,2.13]]],["l","D","D = RM du cartel",[[0,10],[9.4,.6]]],["l","O","Rm",[[0,10],[5,0]]],["f","R","Cm",mL6,1.2,6.9],["f","G","CM",cL6,.4,9.2],["p",3.935,2.13,""],["p",3.935,6.065,"",1],["p",5.8,4.2,"",2]], tx:[[3.935,"Qc"],[5.8,"Qcp"]], ty:[[6.065,"Pc"],[3.136,"CM"]] },
 coude:{ xy:1, t:"Demande coudée : Rm chute de a à b en Q1", x:[0,9.4], y:[-4,9], xl:"Q", yl:"€", items:[["l","D","",[[0,7.5],[5,6]]],["l","D","D = RM",[[5,6],[8.6,.6]]],["l","O","",[[0,7.5],[5,4.5]]],["l","O2","",[[5,4.5],[5,-1.5]]],["l","O","Rm",[[5,-1.5],[5.8,-3.9]]],["f","R","Cm1",Q => 3 + .35 * (Q - 3.4) ** 2,1.4,7.2],["f","G","Cm2",Q => .4 + .35 * (Q - 3.4) ** 2,1.4,7.6],["p",5,6,"",1],["p",5,4.5,"a"],["p",5,-1.5,"b"]], tx:[[5,"Q1"]], ty:[[6,"P1"]] }
};
const T6 = {
 eSans:jeu("Sans campagne", "(Guillaume ; Emmanuel), en €", J("Guillaume", 0, ["Entre", J("Emmanuel", 1, ["Accepte", [20000,20000]], ["Guerre des prix", [0,0]])], ["N’entre pas", [0,60000]])),
 eAvec:jeu("Avec la campagne", "(Guillaume ; Emmanuel), en €", J("Guillaume", 0, ["Entre", J("Emmanuel", 1, ["Accepte", [15000,17000]], ["Guerre des prix", [-10000,-3000]])], ["N’entre pas", [0,45000]])),
 fSans:jeu("a) Sans campagne", "(Fritobain ; Aquacroissants), en Mio €", J("Aquacr.", 1, ["Entre", J("Fritobain", 0, ["Accepte", [10,5]], ["Lutte", [3,-2]])], ["N’entre pas", [20,0]])),
 fAvec:jeu("b) Avec campagne", "(Fritobain ; Aquacroissants), en Mio €", J("Aquacr.", 1, ["Entre", J("Fritobain", 0, ["Accepte", [5,1]], ["Lutte", [-5,-4]])], ["N’entre pas", [10,0]])),
 pasta:jeu("c) L’entrée de Pastaqua", "(Fritobain ; Aquacroissants ; Pastaqua), en Mio €", J("Pastaqua", 2, ["Entre", J("F et A", 0, ["Acceptent", [8,3,3]], ["Luttent", [1,-4,-2]])], ["N’entre pas", [10,5,0]])),
 mSans:jeu("a) Mapom contre Zouris", "(Mapom ; Zouris), en Mio €", J("Mapom", 0, ["Alloallo", J("Zouris", 1, ["Alloallo", [0,0]], ["Subma", [300,100]])], ["Subma", J("Zouris", 1, ["Alloallo", [100,300]], ["Subma", [0,0]])])),
 mAvec:jeu("b) Mapom contre Z&C", "(Mapom ; Z&C), en Mio €", J("Mapom", 0, ["Alloallo", J("Z&C", 1, ["Alloallo", [-100,250]], ["Subma", [300,100]])], ["Subma", J("Z&C", 1, ["Alloallo", [100,300]], ["Subma", [-100,250]])])),
 bSans:jeu("II.1. Sans publicité", "(BD ; BA), en Mio €", J("BD", 0, ["Entre", J("BA", 1, ["Partage", [6,6]], ["Concurrence", [-4,-4]])], ["N’entre pas", [0,16]])),
 bAvec:jeu("II.2. Avec publicité", "(BD ; BA), en Mio €", J("BD", 0, ["Entre", J("BA", 1, ["Partage", [-2,0]], ["Concurrence", [-12,-10]])], ["N’entre pas", [0,4]])),
 q1:jeu("Sans dissuasion", "(A ; B)", J("B", 1, ["Entre", J("A", 0, ["Lutte", [-1,-1]], ["Accepte", [-3,-3]])], ["N’entre pas", [1,0]])),
 q1b:jeu("Avec dissuasion", "(A ; B)", J("B", 1, ["Entre", J("A", 0, ["Lutte", [-2,-1]], ["Accepte", [-3,-3]])], ["N’entre pas", [0,0]])),
 air:jeu("Airbus et Boeing", "(Airbus ; Boeing), en Mio €", J("Airbus", 0, ["500 places", J("Boeing", 1, ["500 places", [-10,-10]], ["400 places", [30,50]])], ["400 places", J("Boeing", 1, ["500 places", [50,30]], ["400 places", [-10,-10]])])),
 cSans:jeu("Cours : sans dissuasion", "(A ; B), en Mio €", J("B", 1, ["N’entre pas", [5,0]], ["Entre", J("A", 0, ["Accepte", [1,1]], ["Concurrence", [-1,-1]])])),
 cAvec:jeu("Cours : avec une usine de 3 Mio €", "(A ; B), en Mio €", J("B", 1, ["N’entre pas", [2,0]], ["Entre", J("A", 0, ["Accepte", [-2,1]], ["Concurrence", [-1,-1]])])),
 pSans:jeu("Sans investissement", "(A ; B), en milliers d’€", J("B", 1, ["Entre", J("A", 0, ["Accepte", [40,30]], ["Lutte", [10,-5]])], ["N’entre pas", [100,0]])),
 pAvec:jeu("Avec investissement", "(A ; B), en milliers d’€", J("B", 1, ["Entre", J("A", 0, ["Accepte", [25,20]], ["Lutte", [30,-15]])], ["N’entre pas", [80,0]]))
};

/* ---------- ANNALES ---------- */
open("a26-th", "A|Janvier 2026|Théorie, 8 points|Corrigé fourni (non officiel), complété avec ton cours", "oli bie", 35,
 `<p><b>2.1.</b> Définissez les concepts de coûts et de recettes marginales, ainsi que de coûts et recettes moyennes.</p><p><b>2.2.</b> Sur base de ces différents concepts, représentez graphiquement l’équilibre ainsi que le profit de l’oligopole dans le cas du cartel. Expliquez également les 2 étapes permettant de déterminer le profit maximum spécifiquement pour cette situation de cartel.</p><p><b>2.3.</b> À quelle autre situation de marché le cartel s’apparente-t-il ? Cette autre situation de marché provoque une perte sèche de bien-être. Veuillez représenter celle-ci sur votre ancien graphique.</p><p><b>2.4.</b> Mentionnez également un autre inconvénient amené par cette situation de cartel (qui, pour rappel, s’apparente à une autre situation de marché).</p>`,
 ["2.1 Cm = ΔCT/ΔQ, coût d’une unité supplémentaire ; Rm = ΔRT/ΔQ, recette d’une unité supplémentaire","2.1 CM = CT/Q ; RM = RT/Q = P","2.2 Graphique complet : D = RM, Rm, Cm et CM du cartel, Qc, Pc, rectangle de profit","2.2 Étape 1 : Cm du cartel, par addition horizontale des quantités de chaque membre pour chaque valeur de Cm","2.2 Étape 2 : Rm (tirée de la demande adressée au cartel) = Cm du cartel → Qc, puis Pc sur la demande","2.2 Profit = (Pc − CM) × Qc","2.3 Le monopole","2.3 Perte sèche : triangle entre D et Cm, de Qc à la quantité où P = Cm","2.4 Un autre inconvénient : moins d’incitation à être efficace ou à innover, distribution inéquitable des revenus, peu de variété, lobbying"],
 `<p><b>2.1.</b> Cm = ΔCT/ΔQ ; Rm = ΔRT/ΔQ ; CM = CT/Q ; RM = RT/Q = P.</p><p><b>2.2.</b> Les deux étapes <b>du cours</b> (dia 14) :</p><ol><li>déterminer le <b>Cm du cartel</b> : pour chaque valeur de Cm, additionner horizontalement les quantités de chaque membre ;</li><li>égaliser la <b>Rm</b> de la demande adressée à l’ensemble du cartel et ce Cm → Qc, puis Pc lu sur la demande.</li></ol><p>Profit = (Pc − CM) × Qc, réparti ensuite par quotas dont la somme vaut Qc.</p><p><b>2.3.</b> Le <b>monopole</b>. La perte sèche est la surface entre D et Cm, de Qc jusqu’à Qcp, où P = Cm.</p><p><b>2.4.</b> Au choix : moins poussé à réduire ses coûts ou à innover, prix et profits élevés au détriment du pouvoir d’achat, peu de variété, lobbying.</p><p class="note">Le corrigé non officiel présente les deux étapes comme « Rm = Cm donne Q*, puis on reporte sur la demande ». Le mot « spécifiquement » dans l’énoncé vise l’addition horizontale : écris les deux, tu es couvert.</p>`,
 "« Spécifiquement pour le cartel » = addition horizontale des Cm. C’est la seule étape que le monopole n’a pas.", { graph:G6.cart });

calc("a26-app", "A|Janvier 2026|Application 3.1, 3 points|Corrigé fourni (non officiel), vérifié", "dis jeu", 25,
 `<p>Emmanuel exploite depuis plusieurs années une petite entreprise spécialisée dans la reliure d’actes notariaux dans la région de Namur. Grâce à sa position de monopole, il réalise actuellement 60.000 € de profit annuel. Guillaume, récemment diplômé en techniques de reliure et originaire de la région, envisage de créer une entreprise concurrente à Namur.</p>`,
 [["<p><b>3.1.1.</b> Si Guillaume choisit d’entrer sur le marché, Emmanuel peut réagir de deux façons :</p><p><b>A.</b> Accepter l’entrée de Guillaume : les deux entreprises coexistent sans se livrer à une guerre de prix. Le marché se partage alors pacifiquement, ce qui conduit à des profits annuels de 20.000 € chacun.</p><p><b>B.</b> Déclencher une guerre de prix : Emmanuel baisse drastiquement ses prix pour évincer Guillaume. Cette stratégie mène à des profits annuels nuls pour les deux entreprises.</p><p>Décrivez ce jeu à l’aide d’un arbre de décision. Guillaume a-t-il intérêt d’entrer sur le marché ? S’il rentre, Emmanuel va-t-il accepter de partager le marché avec lui, ou le concurrencer ? Quels seront les profits de chacun dans l’issue du jeu ?</p>", [["Profit d’Emmanuel (€)",20000],["Profit de Guillaume (€)",20000]],
   `<p>On part de la <b>fin</b>. Si Guillaume entre, Emmanuel compare 20.000 (accepter) et 0 (guerre) : il <b>accepte</b>.</p><p>Guillaume le sait. Il compare 20.000 (entrer) et 0 (ne pas entrer) : il <b>entre</b>.</p><p>Issue : <b>20.000 € chacun</b>.</p>`,[T6.eSans]],
  ["<p><b>3.1.2.</b> Anticipant l’arrivée possible d’un concurrent, Emmanuel décide de renforcer la fidélité de ses clients en mettant en avant une nouvelle colle haut de gamme pour la reliure. Cette campagne de communication lui coûte 15.000 € par an, mais elle sécurise davantage son portefeuille de clients. Si Emmanuel reste seul sur le marché après cette action, ses profits annuels ne seront toutefois plus que de 45.000 €, en raison du coût de la campagne de communication.</p><p>Si Guillaume décide malgré tout d’entrer, Emmanuel dispose toujours des deux mêmes réponses :</p><p><b>A.</b> Accepter l’entrée : Emmanuel réalise alors 17.000 € de profit, tandis que Guillaume obtient 15.000 €.</p><p><b>B.</b> Déclencher une guerre de prix : Emmanuel subit une perte annuelle de 3.000 €, et Guillaume une perte de 10.000 €.</p><p>Décrivez et résolvez le jeu à l’aide d’un arbre de décision. Guillaume va-t-il rentrer sur le marché ? Emmanuel a-t-il eu raison, d’un point de vue stratégique, d’investir dans cette campagne ?</p>", [["Profit d’Emmanuel (€)",17000],["Profit de Guillaume (€)",15000]],
   `<p>Emmanuel : 17.000 &gt; − 3.000 → il accepte. Guillaume : 15.000 &gt; 0 → il <b>entre</b> quand même.</p><p>Issue : Emmanuel <b>17.000 €</b>, Guillaume <b>15.000 €</b>.</p><p>La campagne ne dissuade pas l’entrée et fait passer Emmanuel de 20.000 à 17.000 € : il a eu <b>tort</b>. (On compare avec l’issue du premier jeu, pas avec les 60.000 € du monopole.)</p>`,[T6.eAvec]]],
 "Remonte l’arbre depuis la fin. Puis compare l’issue avec campagne à l’issue sans campagne : c’est la seule comparaison qui répond à « a-t-il eu raison ? ».");

calc("a06-app", "A|Août 2006|Application « Fritobain »|Corrigé officiel du syllabus", "dis jeu", 30,
 `<p>L’entreprise « Fritobain » est la seule qui commercialise depuis 4 ans des bouées en forme de frites. Elle réalise des profits de 20 Mio €. Une autre entreprise, « Aquacroissants », envisage d’entrer sur le marché et de vendre des bouées ayant la forme des croissants.</p><p>Si Aquacroissants entre et que Fritobain accepte, les prix sont élevés : Fritobain fait un profit de 10 Mio €, Aquacroissants, dont les coûts sont plus élevés, un profit de 5 Mio €. Si Fritobain décide de lutter et de pratiquer des prix bas, chacune réalise un profit inférieur de 7 Mio € par rapport à la situation d’acceptation.</p>`,
 [["<b>a)</b> Aquacroissants va-t-elle entrer sur le marché ? Donne les profits à l’issue du jeu.", [["Fritobain (Mio €)",10],["Aquacroissants (Mio €)",5]], `<p>Lutte : 10 − 7 = 3 et 5 − 7 = − 2. Fritobain accepte (10 &gt; 3). Aquacroissants entre (5 &gt; 0). Issue : <b>(10 ; 5)</b>.</p>`,[T6.fSans]],
  ["<p><b>b)</b> Avant l’entrée, Fritobain peut mener une campagne de publicité qui coûte 10 Mio €. Par rapport à a), si Aquacroissants entre et que les prix sont élevés : recettes de Fritobain + 10, coûts de production + 5 ; recettes d’Aquacroissants − 10, coûts − 6. Si les prix sont faibles : recettes de Fritobain + 10, coûts + 8 ; recettes d’Aquacroissants − 10, coûts − 8.</p><p>Quels seraient les profits à l’issue du jeu <b>avec</b> campagne ? Fritobain la mène-t-elle ?</p>", [["Fritobain avec campagne (Mio €)",5],["Aquacroissants avec campagne (Mio €)",1]],
   `<p>Entrée acceptée : F = 10 + 10 − 5 − 10 (campagne) = 5 ; A = 5 − 10 + 6 = 1.</p><p>Lutte : F = 3 + 10 − 8 − 10 = − 5 ; A = − 2 − 10 + 8 = − 4. Pas d’entrée : F = 20 − 10 = 10.</p><p>Fritobain accepte (5 &gt; − 5), Aquacroissants entre (1 &gt; 0) : (5 ; 1). Comme 5 &lt; 10, Fritobain <b>ne fait pas la campagne</b>. On garde l’issue (10 ; 5).</p>`,[T6.fAvec]],
  ["<p><b>c)</b> Les deux firmes produisent selon la solution de ce jeu. Une 3e entreprise, « Pastaqua », souhaite entrer. Si les deux autres luttent, leurs profits baissent de 9 Mio € et Pastaqua perd 2 Mio €. Si elles acceptent, leurs profits baissent de 2 Mio € et Pastaqua gagne 3 Mio €. Donne les profits à l’issue du jeu.</p>", [["Fritobain (Mio €)",8],["Aquacroissants (Mio €)",3],["Pastaqua (Mio €)",3]],
   `<p>Départ : (10 ; 5). Accepter : (8 ; 3 ; 3). Lutter : (1 ; − 4 ; − 2). F et A acceptent (8 &gt; 1 et 3 &gt; − 4), Pastaqua entre (3 &gt; 0) : <b>(8 ; 3 ; 3)</b>.</p>`,[T6.pasta]]],
 "Construis chaque profit : ancien profit + Δ recettes − Δ coûts − campagne. N’oublie pas la campagne quand personne n’entre.");

calc("a11-app", "A|Août 2011|Application « Mapom et Zouris »|Sans corrigé : résolue par moi", "jeu", 25,
 `<p>Mapom et Zouris sont 2 oligopoleurs sur le marché des ordinateurs. Ils envisagent 2 nouveaux produits : l’« Alloallo » (reconnaissance vocale) et le « Subma » (utilisable sous l’eau). Les 2 entreprises ont des coûts identiques et ne peuvent produire qu’un seul des 2 nouveaux produits.</p><p>Seule sur le marché des Alloallos, une entreprise réalise un profit de 300 Mio € ; seule sur celui des Submas, 100 Mio €. Si les 2 entreprises produisent le même produit, elles se livrent une concurrence et font un profit nul.</p>`,
 [["<b>a)</b> Mapom est la première à décider. Présentez l’arbre de décision. Quels sont les profits à la solution ?", [["Mapom (Mio €)",300],["Zouris (Mio €)",100]],
   `<p>Si Mapom choisit Alloallo, Zouris prend Subma (100 &gt; 0). Si Mapom choisit Subma, Zouris prend Alloallo (300 &gt; 0).</p><p>Mapom compare 300 et 100 : elle produit l’<b>Alloallo</b>, Zouris le <b>Subma</b>. L’avantage va à celle qui décide la première.</p>`,[T6.mSans]],
  ["<p><b>b)</b> Avant que Mapom ne décide, Zouris peut s’associer à Cknon et former Z&amp;C. Si Z&amp;C et Mapom produisent le même produit, Z&amp;C vend moins cher et réalise 250 Mio €, alors que Mapom perd 100 Mio €. Les profits de monopole sont ceux du point a. Zouris et Cknon se partagent les profits moitié-moitié. Mapom reste la première à décider.</p><p>Profits à la solution, et part de Zouris ?</p>", [["Mapom (Mio €)",100],["Z&C (Mio €)",300],["Part de Zouris (Mio €)",150]],
   `<p>Si Mapom choisit Alloallo : Z&amp;C choisit aussi Alloallo (250 &gt; 100) → Mapom − 100.</p><p>Si Mapom choisit Subma : Z&amp;C choisit Alloallo (300 &gt; 250) → Mapom 100.</p><p>Mapom choisit donc <b>Subma</b>. Zouris reçoit 300 / 2 = <b>150</b>, plus que les 100 du point a : elle a intérêt à <b>s’associer</b>.</p>`,[T6.mAvec]]],
 "Le premier à jouer choisit en anticipant la meilleure réponse de l’autre, pas en visant son plus gros chiffre.");

open("a10-th", "A|Juin 2010|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "jeu", 20,
 `À l’aide d’un exemple, expliquez ce que l’on entend par stratégie maximin, par stratégie maximax, par jeu à stratégie dominante et par dilemme du prisonnier.`,
 ["Un tableau de gains complet, avec l’ordre des gains annoncé","Maximin : prudent ; choisir la stratégie dont le pire résultat est le meilleur","Maximax : optimiste ; choisir la stratégie dont le meilleur résultat est le plus élevé","Stratégie dominante : la meilleure quelle que soit la décision de l’autre","Équilibre de Nash : aucun joueur n’a intérêt à changer seul","Dilemme du prisonnier : chacun suit sa stratégie dominante, et tous obtiennent moins qu’en coopérant (non Pareto-optimal)"],
 `<p>Exemple du cours : X et Y fixent leur prix en même temps. Gains (X ; Y) en Mio € :</p>${pay("X", "Y", ["2 €","1,8 €"], ["2 €","1,8 €"], [["(10 ; 10)","(5 ; 12)"],["(12 ; 5)","(8 ; 8)"]], [1,1])}<ul><li><b>Maximin</b> (pessimiste). Pire résultat de X : 5 avec 2 €, 8 avec 1,8 €. Il choisit 1,8 €.</li><li><b>Maximax</b> (optimiste). Meilleur résultat : 10 avec 2 €, 12 avec 1,8 €. Il choisit 1,8 €.</li><li><b>Stratégie dominante</b> : 1,8 € est préférable dans tous les cas (12 &gt; 10 et 8 &gt; 5). Même raisonnement pour Y. L’équilibre (8 ; 8) est un équilibre de <b>Nash</b>.</li><li><b>Dilemme du prisonnier</b> : en coopérant, ils auraient (10 ; 10). Chacun suit son intérêt et les deux y perdent.</li></ul>`,
 "Un seul tableau suffit pour les quatre notions : garde celui du cours.");

open("a01-th", "A|Août 2001|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "cou", 18,
 `« Si l’oligopoleur anticipe naïvement (conjecture naïve) la réaction de l’autre en cas de modification de ses prix, la demande qui s’adresse à lui est coudée. Il se peut alors qu’en cas de modification de ses coûts, il ne choisit pas de modifier son niveau de production ». Expliquez cette affirmation.`,
 ["Hypothèse 1 : s’il baisse son prix, les concurrents suivent → demande peu élastique sous P1","Hypothèse 2 : s’il augmente son prix, ils ne suivent pas → demande très élastique au-dessus de P1","La demande est donc coudée en (Q1 ; P1)","Rm est en deux morceaux, avec une chute verticale en Q1, de a à b","Tant que Cm coupe Rm entre a et b, Q1 et P1 maximisent le profit","Un changement de coûts dans cette zone ne modifie ni Q ni P ; au-delà, si","Graphique avec D, Rm, Cm1 et Cm2"],
 `<p><b>La demande coudée.</b> À partir de (Q1 ; P1) :</p><ul><li>s’il <b>augmente</b> son prix, les autres ne suivent pas : il perd beaucoup de ventes, demande assez élastique ;</li><li>s’il <b>baisse</b> son prix, les autres suivent : il gagne peu, demande assez peu élastique.</li></ul><p><b>La recette marginale.</b> Comme l’élasticité change brusquement en Q1, Rm chute verticalement de a à b.</p><p><b>La conclusion.</b> L’optimum est Rm = Cm. Si Cm se déplace en restant entre a et b, il coupe toujours la partie verticale : même Q1, même P1. Les coûts changent, pas la production. Si Cm sort de cet intervalle, Q et P changent (« il se peut »).</p>`,
 "Le coude vient des réactions des concurrents. La stabilité vient du trou vertical dans Rm.", { graph:G6.coude });

/* ---------- SYLLABUS ---------- */
const TP6 = "S|Syllabus de TP|", OF6 = "|Corrigé officiel du TP", OS6 = "|Corrigé officiel du syllabus";
qcm("t1", TP6 + "Ch. 6, QCM 1" + OF6, "jeu",
 `<p>« Aksebon » et « Bof » sont seules en concurrence sur un marché. Elles doivent fixer chacune un prix et connaissent les profits (Aksebon, Bof) :</p>${pay("Aksebon", "Bof", ["3 €","2 €"], ["3 €","2 €"], [["(18, 10)","(13, 12)"],["(17, 10)","(12, 15)"]])}<p>Quels prix vont-elles décider de fixer ?</p>`,
 ["Elles vont fixer toutes deux un prix de 3 €","Aksebon va fixer un prix de 2 € et Bof de 3 €","Aksebon va fixer un prix de 3 € et Bof de 2 €","Elles vont fixer toutes deux un prix de 2 €"], 2,
 `<p><b>Aksebon</b> : si Bof met 3 € → 18 &gt; 17 ; si Bof met 2 € → 13 &gt; 12. Dominante : <b>3 €</b>.</p><p><b>Bof</b> : si Aksebon met 3 € → 12 &gt; 10 ; si Aksebon met 2 € → 15 &gt; 10. Dominante : <b>2 €</b>.</p><p>Équilibre de Nash : (3 € ; 2 €), profits (13 ; 12).</p>`,
 ["Bof gagnerait 12 au lieu de 10 en passant à 2 €.","Aucune des deux n’y a intérêt.","Bonne réponse.","Aksebon gagnerait 13 au lieu de 12 en passant à 3 €."],
 "Pour chaque joueur, fixe la décision de l’autre et compare ses <b>propres</b> gains.");

qcm("t2", TP6 + "Ch. 6, QCM 2" + OF6, "cou",
 `<p>Dix oligopoleurs vendent tous leur bien à un même prix de 100 €. Ils vendent chacun 10.000 unités. Un oligopoleur anticipe que, s’il baisse son prix, ses concurrents le suivent, et que, s’il hausse son prix, ils ne le suivent pas. S’il augmente son prix à 110 €, il peut encore vendre 9.000 unités. Cherchez l’intrus !</p>`,
 ["Si son coût marginal change, il se peut qu’il vende encore 10.000 unités","Si son prix de vente passe à 90 €, il va vendre moins de 11.000 unités","Sa recette marginale chute lorsque sa quantité vendue est de 10.000 unités","L’élasticité de la demande est la même pour lui, avant comme après la quantité de 10.000 unités"], 3,
 `La demande est <b>coudée</b> en 10.000 : élastique à gauche, moins élastique à droite. L’affirmation d contredit exactement ce modèle.`,
 ["Vrai, si Cm reste dans la partie verticale de Rm.","Vrai : − 10 € fait gagner moins que les 1.000 unités perdues avec + 10 €.","Vrai : chute verticale en Q1.","Bonne réponse : c’est l’intrus."],
 "Demande coudée = deux élasticités différentes de part et d’autre du prix de départ.", { graph:G6.coude });

qcm("t3", TP6 + "Ch. 6, QCM 3" + OF6, "mop",
 `Un producteur en concurrence monopolistique est à son équilibre (tangentiel) de long terme. Son coût total de production est de 50.000 € et la quantité vendue de 1.000 unités. Que pouvez-vous affirmer à l’équilibre de ce producteur ?`,
 ["Son coût marginal est de 50 €","Sa recette moyenne est de 50 €","Son profit total est de 50 €","Son profit moyen est de 50 €"], 1,
 `CM = 50.000 / 1.000 = 50. Équilibre tangentiel : <b>RM = CM = 50 €</b>, profit nul.`,
 ["Cm = Rm &lt; RM : il est inférieur à 50 €.","Bonne réponse.","Le profit est nul.","Le profit moyen aussi."],
 "Équilibre tangentiel : deux égalités séparées, Rm = Cm et RM = CM.", { graph:G6.lt });

calc("t-ball", TP6 + "Ch. 6, applications II.1 et II.2, « Ball »" + OF6, "dis jeu", 30,
 `<p>« Ball-Atome » (BA) occupe seul le marché des ballons de plage et fait un profit de 16 Mio €. « Ball-Deflate » (BD) envisage d’entrer. Si BD entre et que BA accepte de partager le marché, chacun fait un profit de 6 Mio €. Si BA le concurrence, chacun fait une perte de 4 Mio €.</p>`,
 [["<b>II.1.</b> BD va-t-il entrer ? BA va-t-il partager ou concurrencer ? Profits à l’issue du jeu :", [["BD (Mio €)",6],["BA (Mio €)",6]], `BA partage (6 &gt; − 4). BD entre (6 &gt; 0). Issue : <b>(6 ; 6)</b>.`,[T6.bSans]],
  ["<p><b>II.2.</b> Avant la décision de BD, BA peut mener une campagne publicitaire coûtant 12 Mio €.</p><ul><li>Si BD n’entre pas : recettes de BA stables, coûts + 12.</li><li>Si BD entre : pour BD, recettes − 10 et coûts − 2 ; pour BA, recettes + 10 et coûts + 16 (dont les 12 de campagne). Même effet que BA partage ou concurrence.</li></ul><p>Profits à l’issue du jeu <b>avec</b> campagne ? BA la mène-t-il ?</p>", [["BD avec campagne (Mio €)",0],["BA avec campagne (Mio €)",4]],
   `<p>Partage : BD = 6 − 10 + 2 = − 2 ; BA = 6 + 10 − 16 = 0. Concurrence : BD = − 4 − 8 = − 12 ; BA = − 4 − 6 = − 10. Pas d’entrée : BA = 16 − 12 = 4.</p><p>BA partagerait (0 &gt; − 10), donc BD perdrait 2 : il <b>n’entre pas</b>. Issue : (0 ; 4).</p><p>La campagne dissuade bien l’entrée, mais 4 &lt; 6 : BA <b>ne la mène pas</b>. Solution finale : (6 ; 6).</p>`,[T6.bAvec]]],
 "Une dissuasion peut réussir et ne pas être rentable. Ce sont deux questions différentes.");

qcm("s1", TP6 + "Suppl. ch. 6, QCM 1" + OS6, "dis",
 `<p>Une firme B pourrait entrer sur un marché. La firme A, en place, peut envisager une manœuvre de dissuasion stratégique. Profits (A, B) :</p>${tb("|B entre, A lutte|B entre, A accepte|B n’entre pas","Sans dissuasion|(− 1, − 1)|(− 3, − 3)|(1, 0)","Avec dissuasion|(− 2, − 1)|(− 3, − 3)|(0, 0)")}<p>Quel va être le résultat de ce jeu ?</p>`,
 ["A ne va pas dissuader et B ne va pas entrer","A ne va pas dissuader et B va entrer","A va dissuader et B ne va pas entrer","A va dissuader et B va entrer"], 0,
 `<p><b>Sans</b> : si B entre, A lutte (− 1 &gt; − 3) → B perd 1. B n’entre pas → A gagne 1.</p><p><b>Avec</b> : si B entre, A lutte (− 2 &gt; − 3) → B n’entre pas → A gagne 0.</p><p>A préfère 1 à 0 : pas de dissuasion, et B n’entre pas de toute façon.</p>`,
 ["Bonne réponse.","B perdrait 1 en entrant.","La dissuasion coûte 1 pour rien.","B n’entre dans aucun cas."],
 "Si l’entrée n’est déjà pas rentable, dissuader est du gaspillage.", { graphs:[T6.q1,T6.q1b] });

qcm("s2", TP6 + "Suppl. ch. 6, QCM 2" + OS6, "oli",
 `Indiquez la proposition qui est <b>nécessairement</b> correcte pour toutes les firmes d’un marché oligopolistique :`,
 ["Elles ne tiennent pas compte des réactions des autres firmes concurrentes","Elles sont peu nombreuses","Elles sont confrontées à des rendements d’échelle décroissants","Elles vendent à un prix inférieur au prix qui maximise leur profit individuel","Elles égalisent prix et coût marginal à l’équilibre"], 1,
 `Oligopole = petit nombre d’entreprises, par définition.`,
 ["C’est l’inverse : interdépendance.","Bonne réponse.","Au contraire, les économies d’échelle servent souvent de barrière.","Rien ne l’impose.","P = Cm : concurrence parfaite."],
 "Oligopole : petit nombre, barrières à l’entrée, interdépendance.");

qcm("s3", TP6 + "Suppl. ch. 6, QCM 3" + OS6, "cou",
 `Vous considérez une situation où l’oligopoleur adopte une conjecture naïve : toute baisse de prix de sa part va s’accompagner d’une baisse de prix des autres producteurs, alors que toute hausse n’entraînera pas de modification de prix de la part des autres. Parmi les propositions suivantes, laquelle vous paraît-elle correcte ?`,
 ["La fonction de coût marginal de l’oligopoleur sera obligatoirement horizontale","La fonction de demande qui s’adresse à lui sera nécessairement horizontale","La fonction de demande qui s’adresse à lui comprendra une partie verticale","La fonction de recette marginale comprendra une partie verticale"], 3,
 `« Conjecture naïve » = demande coudée. C’est la <b>recette marginale</b> qui chute verticalement en Q1.`,
 ["Aucun lien avec les coûts.","Elle est coudée.","La demande change de pente, elle ne devient pas verticale.","Bonne réponse."],
 "Conjecture naïve ⇒ D coudée ⇒ trou vertical dans Rm.", { graph:G6.coude });

qcm("s4", TP6 + "Suppl. ch. 6, QCM 4" + OS6, "mop oli",
 `Dans un marché en concurrence imparfaite, un producteur maximisant son profit égalise :`,
 ["Le coût marginal au prix","La recette marginale au coût moyen","La recette marginale au coût marginal","Le coût moyen au prix","Le coût moyen au coût marginal"], 2,
 `<b>Rm = Cm</b> : la règle est la même dans toutes les structures de marché.`,
 ["Concurrence parfaite seulement.","Aucun sens.","Bonne réponse.","Profit nul, pas profit maximal.","C’est le minimum du coût moyen."],
 "Rm = Cm, partout, toujours.");

qcm("s5", TP6 + "Suppl. ch. 6, QCM 5" + OS6, "bie",
 `Cherchez l’intrus :`,
 ["Un monopoleur ne fait jamais de profit moyen négatif à long terme","En fonction des conditions de marché, un monopoleur peut offrir des quantités différentes pour un même prix","Un monopoleur discriminant vend à un prix plus élevé aux demandeurs ayant une élasticité-prix directe (exprimée en valeur absolue) plus importante","En cas de discrimination parfaite par les prix, un monopoleur discriminant va vendre sa dernière unité à un prix égal à sa recette marginale"], 2,
 `<p>C’est l’inverse : on fait payer plus cher à ceux qui sont <b>peu sensibles</b> au prix (|ε| faible).</p><p class="note">La discrimination par les prix n’est pas développée dans les dias que tu m’as envoyées. Le raisonnement par l’élasticité suffit pour répondre.</p>`,
 ["Vrai : il fermerait.","Vrai : le monopole n’a pas de courbe d’offre unique, il choisit un point sur la demande.","Bonne réponse : c’est l’intrus.","Vrai : chaque unité est vendue à son prix de réserve."],
 "Prix élevé pour les clients peu élastiques (ils n’ont pas d’alternative), bas pour les autres.");

qcm("s6", TP6 + "Suppl. ch. 6, QCM 6" + OS6, "cou",
 `Vous considérez la situation d’un producteur oligopoleur vendant des figues, adoptant une conjecture naïve quant à la réaction de ses concurrents. Les conditions de production se sont améliorées pour ce producteur uniquement, ce qui a provoqué une baisse de ses coûts de production. Laquelle des propositions suivantes est-elle <b>toujours</b> correcte ?`,
 ["Ce producteur va augmenter son prix de vente","Ce producteur va maintenir son prix de vente constant","Ce producteur va réduire son prix de vente","Aucune des trois propositions précédentes n’est toujours correcte"], 3,
 `Si Cm reste entre a et b : prix <b>constant</b>. S’il descend sous b : il produit plus et <b>baisse</b> son prix. Rien n’est donc toujours vrai.`,
 ["Une baisse de coût ne pousse jamais à augmenter le prix.","Vrai seulement dans la partie verticale.","Vrai seulement si Cm passe sous b.","Bonne réponse."],
 "« Toujours » avec une demande coudée : pense au cas où Cm sort de la partie verticale.", { graph:G6.coude });

qcm("s7", TP6 + "Suppl. ch. 6, QCM 7|Corrigé officiel du syllabus (A), avec une ambiguïté : lis la correction", "oli",
 `3 producteurs en concurrence imparfaite pratiquent actuellement la collusion et ont des courbes de coûts identiques. Leur coût moyen total, constant, est de 10 € par unité vendue. Sur la dernière unité vendue, ils réalisent chacun une marge de 30 % de leur prix de vente sur leur coût marginal. Si ces producteurs entraient en concurrence parfaite, de combien le profit réalisé quotidiennement par chacun d’eux baisserait-il, sachant qu’ils produisent actuellement ensemble 3.000 biens par jour et qu’ils ont accepté de se partager le marché en 3 parts égales ?`,
 ["3.000 €","9.000 €","13.000 €","39.000 €"], 0,
 `<p>CM constant → Cm = CM = 10. Marge de 30 % sur le coût marginal : P = 13, soit 3 € par unité.</p><p>Chacun vend 1.000 unités : profit 3.000 €. En concurrence parfaite, le profit est nul : baisse de <b>3.000 €</b>.</p><p><b>Ambiguïté.</b> « 30 % de leur prix de vente » donnerait P = 10/0,7 = 14,29 € et 4.286 €, absent des propositions. L’officiel calcule la marge sur le coût.</p>`,
 ["Bonne réponse.","C’est le profit des 3 ensemble.","C’est la recette d’un producteur.","C’est la recette des 3."],
 "Coût moyen constant ⇒ Cm = CM. Et vérifie si on demande « chacun » ou « ensemble ».");

calc("s-a1", TP6 + "Suppl. ch. 6, application 1" + OS6, "jeu", 5,
 `<p>L’entreprise X a le choix entre 4 décisions (1 à 4) et ses concurrents ont 5 réponses possibles (a à e). Profits de X :</p>${tb("#Stratégie|a|b|c|d|e","1|30|20|80|− 10|100","2|− 5|105|40|100|30","3|90|0|50|45|60","4|30|15|10|20|25")}`,
 [["Quelle est la stratégie maximax de X ? Et sa stratégie maximin ? (numéro)", [["Maximax : stratégie",2],["Maximin : stratégie",4]],
   `${tb("Stratégie|Meilleur|Pire","1|100|− 10","2|<b>105</b>|− 5","3|90|0","4|30|<b>10</b>")}<p>Maximax : le meilleur des meilleurs → <b>2</b>. Maximin : le meilleur des pires → <b>4</b>.</p>`]],
 "Ajoute deux colonnes au tableau, « meilleur » et « pire », puis prends le maximum de chacune.");

calc("s-a2", TP6 + "Suppl. ch. 6, application 2" + OS6 + ", complété", "oli", 15,
 `<p>Un marché est confronté à la demande suivante :</p>${tb("#Prix|1|2|3|4|5|6|7|8|9|10","Quantité|10|9|8|7|6|5|4|3|2|1")}`,
 [["<b>a)</b> Un monopole a un coût marginal constant de 3. Quel prix et quelle quantité choisit-il ? <b>b)</b> Et 2 firmes en collusion, avec Cm = CM = 3 pour chacune ?", [["Quantité",4],["Prix",7]],
   `<p>RT : 10, 18, 24, 28, 30, 30, 28… Rm : 8, 6, <b>4</b>, 2, 0… Rm ≥ 3 jusqu’à Q = 4 : <b>Q = 4, P = 7</b>.</p><p>En collusion, les 2 firmes se comportent comme un monopole : même réponse.</p>`],
  ["<b>c) et d)</b> Pourquoi les 2 firmes doivent-elles s’entendre sur le volume de chacune, et pourquoi chacune pourrait-elle être tentée de violer l’accord ? Calcule le profit total de la collusion, puis celui d’une firme qui vendrait seule à 6 €.", [["Profit total en collusion",16],["Profit de la firme qui triche",15]],
   `<p>Collusion : (7 − 3) × 4 = <b>16</b>, soit 8 chacune. Une firme qui baisse à 6 € prend tout le marché : (6 − 3) × 5 = <b>15</b>.</p><p>Seule, elle gagne plus (15 &gt; 8) : d’où la tentation. Ensemble, elles gagnent moins (15 &lt; 16), et l’autre réagira en baissant aussi son prix. D’où les quotas et la surveillance.</p>`]],
 "Compare les bons chiffres : le cartel compare le total (16 et 15), le tricheur compare sa part (8 et 15).");

open("s-a3", TP6 + "Suppl. ch. 6, application 3" + OS6 + ", complété", "jeu oli", 12,
 `<p>2 firmes, X et Y, choisissent chacune un haut ou un bas niveau de production. Profits (X ; Y). Vous décidez pour la firme X.</p>${pay("X", "Y", ["Bas","Haut"], ["Bas","Haut"], [["(15 ; 15)","(2 ; 20)"],["(20 ; 2)","(8 ; 8)"]])}<ol type="a"><li>Si Y produit à un bas niveau, quel niveau maximise votre profit à court terme ?</li><li>Si vous produisez à un niveau élevé, maximisez-vous votre profit à court terme ?</li><li>Si Y produit à un niveau élevé, quel niveau maximise votre profit à court terme ?</li><li>À quelle condition serez-vous disposé à produire à un bas niveau ?</li><li>Vous vous arrangez avec Y pour produire toutes les 2 à un bas niveau ; quelles mesures adopteriez-vous pour être certain que Y respectera cet engagement ?</li></ol>`,
 ["a) Haut : 20 > 15","b) Oui, dans tous les cas : stratégie dominante","c) Haut : 8 > 2","d) Si Y produit aussi à un bas niveau, avec un accord respecté","e) Une menace crédible de punition : repasser au niveau élevé si Y triche, ce qui ramène chacun à 8"],
 `<p>Produire beaucoup est la stratégie dominante des deux : équilibre de Nash (8 ; 8). C’est un <b>dilemme du prisonnier</b> : l’accord (15 ; 15) serait meilleur pour tous, mais chacun a intérêt à tricher.</p><p>L’accord ne tient que si le jeu se répète et que la punition est crédible : tricher rapporte 20 une fois, puis 8 au lieu de 15 à chaque fois.</p>`,
 "Stratégie dominante des deux + un meilleur résultat commun ailleurs = dilemme du prisonnier.");

/* ---------- TYPE PROF ---------- */
qcm("p1", "P|Équilibre tangentiel", "mop",
 `À l’équilibre de long terme en concurrence monopolistique, le prix est :`,
 ["égal au coût marginal","supérieur au coût moyen","égal au coût moyen","inférieur au coût marginal"], 2,
 `Libre entrée → profit nul → P = RM = CM. Mais Rm = Cm avec Rm &lt; P, donc P &gt; Cm.`,
 ["Ce serait la concurrence parfaite.","Il resterait un profit, donc des entrées.","Bonne réponse.","Rm = Cm &lt; P."],
 "Concurrence monopolistique, long terme : comme la concurrence parfaite pour le profit, comme le monopole pour P &gt; Cm.", { graph:G6.lt });

qcm("p2", "P|Capacité excédentaire", "mop",
 `À long terme, une firme en concurrence monopolistique produit 400 unités. Son CMLT est minimal à 650 unités. Que vaut sa capacité excédentaire ?`,
 ["250 unités","400 unités","650 unités","1.050 unités"], 0,
 `Capacité excédentaire = Qcp − Qcm = 650 − 400 = <b>250</b>. La firme ne produit pas à son coût moyen minimum : elle n’est pas efficiente.`,
 ["Bonne réponse.","C’est sa production.","C’est la production de concurrence parfaite.","On soustrait, on n’additionne pas."],
 "Qcp = quantité au Min CMLT. Excédent = Qcp − Qcm.", { graph:G6.cap });

qcm("p3", "P|Entrée de nouvelles firmes", "mop",
 `Des concurrents s’installent sur un marché en concurrence monopolistique. Que devient la demande adressée à chaque firme déjà présente ?`,
 ["Elle se déplace vers la droite","Elle pivote et se réduit","Elle devient horizontale","Elle reste identique"], 1,
 `La demande totale se partage entre plus de firmes : à chaque prix, chacune vend moins. La demande individuelle pivote dans le sens horloger, jusqu’à être <b>tangente</b> au CMLT.`,
 ["Elle vendrait plus : ce serait le cas si des firmes sortaient.","Bonne réponse.","Le produit reste différencié.","Sa part de marché baisse forcément."],
 "Entrées ⇒ demande individuelle réduite ⇒ tangence ⇒ profit nul.");

calc("p4", "P|Cartel, les deux étapes", "oli", 15,
 `Deux firmes forment un cartel. Coût marginal de A : Cm = qA. Coût marginal de B : Cm = 2qB. La demande adressée au cartel est P = 160 − Q.`,
 [["Étape 1 : pour Cm = 40, combien produit chaque firme, et quelle est la quantité du cartel ?", [["qA",40],["qB",20],["Q",60]], `qA = Cm = <b>40</b> ; qB = Cm/2 = <b>20</b>. Addition horizontale : <b>60</b>. En général Q = 1,5 × Cm, donc Cm du cartel = 2Q/3.`],
  ["Étape 2 : quantité, prix et quotas du cartel ?", [["Qc",60],["Pc",100],["Quota de A",40],["Quota de B",20]], `Rm = 160 − 2Q. 160 − 2Q = 2Q/3 → 480 = 8Q → <b>Q = 60</b>, <b>P = 100</b>. Cm = 40 → A : <b>40</b>, B : <b>20</b>.`]],
 "On additionne les <b>quantités</b> à Cm donné, jamais les coûts. La firme aux coûts les plus bas reçoit le plus gros quota.");

qcm("p5", "P|Instabilité du cartel", "oli",
 `Pourquoi un cartel est-il souvent instable ?`,
 ["La demande du marché disparaît","Le coût marginal du cartel devient nul","La somme des quotas dépasse la demande","Chaque membre peut gagner à tricher seul"], 3,
 `L’intérêt commun est de limiter la production. L’intérêt individuel est de baisser un peu son prix pour prendre des parts de marché.`,
 ["Aucun rapport.","Aucun rapport.","La somme des quotas vaut Qc.","Bonne réponse."],
 "Cartel : intérêt commun contre intérêt individuel. C’est un dilemme du prisonnier.");

qcm("p6", "P|Représenter un jeu", "jeu",
 `Une firme observe le choix de sa rivale avant de décider. Comment représenter ce jeu ?`,
 ["Par un arbre de décision","Par un tableau de gains","Par une demande coudée","Par une addition horizontale"], 0,
 `Décisions l’une après l’autre = jeu <b>séquentiel</b> → arbre. Décisions en même temps = jeu simultané → tableau.`,
 ["Bonne réponse.","Pour des décisions simultanées.","Autre modèle de l’oligopole.","Sert à construire le Cm d’un cartel."],
 "Simultané : tableau. L’un après l’autre : arbre.");

calc("p7", "P|Un joueur sans stratégie dominante", "jeu", 12,
 `<p>Deux chaînes de sport décident en même temps de faire ou non de la publicité. Profits (X ; Y) en milliers d’€ :</p>${pay("X", "Y", ["Pub","Pas de pub"], ["Pub","Pas de pub"], [["(20 ; 15)","(35 ; 18)"],["(10 ; 25)","(25 ; 10)"]])}`,
 [["Quels sont les profits à l’équilibre de Nash ?", [["Profit de X",35],["Profit de Y",18]], `<p>X : 20 &gt; 10 et 35 &gt; 25 → <b>Pub</b> est dominante. Y : si X fait de la pub, 18 &gt; 15 → pas de pub ; sinon 25 &gt; 10 → pub. Y n’a <b>pas</b> de stratégie dominante.</p><p>Y sait que X fera de la pub : elle n’en fait pas. Équilibre : <b>(35 ; 18)</b>.</p>`],
  ["Quel profit la stratégie maximin de Y lui garantit-elle au minimum ? Quel profit vise sa stratégie maximax ?", [["Maximin de Y",15],["Maximax de Y",25]], `<p>Pub : pire 15, meilleur 25. Pas de pub : pire 10, meilleur 18. Maximin et maximax donnent tous deux « Pub » : <b>15</b> garantis, <b>25</b> visés.</p>`]],
 "Un joueur peut ne pas avoir de stratégie dominante : il se cale alors sur celle de l’autre.");

qcm("p8", "P|Équilibre de Nash", "jeu",
 `Un équilibre de Nash est une situation où :`,
 ["le profit total est maximal","tous les joueurs gagnent autant","les joueurs ont signé un accord","aucun joueur ne gagne à changer seul"], 3,
 `Stable : étant donné ce que font les autres, personne n’a intérêt à dévier. Cela ne dit rien du profit total.`,
 ["Souvent faux : dilemme du prisonnier.","Rien ne l’impose.","C’est un jeu non coopératif.","Bonne réponse."],
 "Nash = stable. Pareto = impossible d’améliorer l’un sans nuire à l’autre.");

qcm("p9", "P|Dilemme du prisonnier", "jeu",
 `Dans le dilemme du prisonnier, l’équilibre où les deux avouent est :`,
 ["Pareto-optimal mais instable","stable et Pareto-optimal","stable mais non Pareto-optimal","instable et non Pareto-optimal"], 2,
 `${pay("Orange", "Vert", ["Avouer","Se taire"], ["Avouer","Se taire"], [["8 ; 8","libre ; 20"],["20 ; libre","1 ; 1"]], [0,0])}<p>Avouer est dominant pour les deux (8 &lt; 20 et 0 &lt; 1 an de prison). C’est un équilibre de Nash. Mais (1 ; 1) serait meilleur pour les deux.</p>`,
 ["C’est se taire à deux qui est Pareto-optimal et instable.","(1 ; 1) améliore le sort des deux.","Bonne réponse.","Il est stable : avouer est dominant."],
 "Attention au signe : ici on compte des années de prison, donc on cherche le plus <b>petit</b> nombre.");

calc("p10", "P|Une dissuasion qui marche", "dis", 20,
 `<p>A est seule sur son marché et gagne 100 (milliers d’€). B hésite à entrer. Si B entre : A accepte → (A ; B) = (40 ; 30) ; A lutte → (10 ; − 5).</p>`,
 [["Issue du jeu ?", [["Profit de A",40],["Profit de B",30]], `A accepte (40 &gt; 10), B entre (30 &gt; 0) : <b>(40 ; 30)</b>.`,[T6.pSans]],
  ["Avant la décision de B, A peut investir 20 dans une machine. Alors : pas d’entrée (80 ; 0) ; entrée acceptée (25 ; 20) ; lutte (30 ; − 15). Issue du jeu avec investissement ? A investit-elle ?", [["Profit de A",80],["Profit de B",0]], `Avec la machine, A préfère <b>lutter</b> (30 &gt; 25). B perdrait 15 : elle n’entre pas. A gagne <b>80</b> &gt; 40 : elle investit. L’investissement a rendu la menace <b>crédible</b>.`,[T6.pAvec]]],
 "La dissuasion marche quand elle change la meilleure réponse de A, de « accepter » à « lutter ».");

qcm("p11", "P|Crédibilité des menaces", "dis jeu",
 `Une firme menace d’une guerre des prix si un concurrent entre. Or elle y perdrait plus qu’en acceptant l’entrée. Sa menace est :`,
 ["très dissuasive","peu crédible","toujours illégale","sans coût pour elle"], 1,
 `L’entrant remonte l’arbre : une fois entré, il sait que la firme choisira d’accepter. Il n’a pas peur.`,
 ["Une menace qu’on n’exécutera pas ne dissuade pas.","Bonne réponse.","Rien ne le dit.","L’exécuter lui coûterait cher, justement."],
 "Une menace est crédible si l’exécuter est dans l’intérêt de celui qui la fait.");

qcm("p12", "P|Demande coudée et coûts", "cou",
 `La recette marginale d’un oligopoleur chute de 40 à 10 € en Q1. Son coût marginal en Q1 passe de 15 à 30 €. Que fait-il ?`,
 ["Il augmente son prix","Il garde prix et quantité","Il réduit sa quantité","Il baisse son prix"], 1,
 `15 et 30 sont tous deux entre 10 et 40 : Cm coupe toujours la partie <b>verticale</b> de Rm. Q1 et P1 restent optimaux.`,
 ["Il faudrait Cm &gt; 40.","Bonne réponse.","Il faudrait Cm &gt; 40.","Il faudrait Cm &lt; 10."],
 "Compare le nouveau Cm aux deux bornes de la chute de Rm.", { graph:G6.coude });

qcm("p13", "P|Le coude, à gauche", "cou",
 `Au-dessus du prix de départ, la demande adressée à l’oligopoleur est :`,
 ["plus élastique, les rivaux ne suivent pas","plus élastique, les rivaux suivent","moins élastique, les rivaux ne suivent pas","moins élastique, les rivaux suivent"], 0,
 `S’il augmente seul son prix, il perd des clients au profit des autres <b>et</b> du marché total : forte baisse de Q.`,
 ["Bonne réponse.","S’ils suivaient, il ne perdrait pas de part de marché.","S’ils ne suivent pas, il perd beaucoup : élasticité forte.","C’est la partie basse, sous le prix de départ."],
 "Justifie par la <b>réaction des rivaux</b>, jamais par « la droite est moins pentue » : pente et élasticité sont deux choses différentes.");

qcm("p14", "P|Collusion tacite", "oli",
 `Des stations-service alignent leurs prix sur ceux d’une enseigne jugée la plus fiable, qui n’est pas la plus grande. C’est :`,
 ["une entreprise dominante","un cartel formel","une entreprise baromètre","un monopole naturel"], 2,
 `Collusion tacite par alignement sur le meilleur indicateur des conditions du marché : l’entreprise <b>baromètre</b>. L’entreprise dominante serait le leader incontesté.`,
 ["Ce serait la plus grande.","Il faudrait un accord formel.","Bonne réponse.","Il y a plusieurs firmes."],
 "Dominante = la plus grande. Baromètre = la plus fiable.");

calc("p15", "P|Calculer la chute de Rm", "cou", 10,
 `Un oligopoleur vend 10 unités à 50 €. S’il monte à 52 €, il n’en vend plus que 8. S’il descend à 44 €, ses concurrents suivent et il en vend 11.`,
 [["Recette marginale par unité entre 8 et 10, puis entre 10 et 11 ?", [["Rm avant Q1 (€)",42],["Rm après Q1 (€, avec signe)",-16]], `RT : 8 × 52 = 416 ; 10 × 50 = 500 ; 11 × 44 = 484. Avant : 84/2 = <b>42</b>. Après : − 16/1 = <b>− 16</b>.`],
  ["Jusqu’à quelle valeur son coût marginal peut-il monter sans qu’il change de prix ?", [["Cm maximal (€)",42]], `Tant que Cm reste entre − 16 et <b>42</b>, il coupe la partie verticale : Q = 10 et P = 50.`]],
 "Rm se calcule par unité : divise toujours ΔRT par ΔQ, même quand ΔQ n’est pas 1.");

/* ---------- SYNTHÈSE ---------- */
syn("1. La concurrence monopolistique", [
 ["Hypothèses",1,`<ul><li>Grand nombre de firmes, chacune avec une petite part de marché : <b>indépendance</b>, on ignore la réaction des autres.</li><li>Liberté d’entrée.</li><li>Information parfaite.</li><li><b>Différenciation</b> des produits (y compris par la localisation : épicerie de quartier) → demande décroissante, mais assez élastique.</li></ul>`],
 ["Court terme",1,`<p>Comme un monopole : Rm = Cm, prix lu sur la demande, profit possible. La demande est plus élastique qu’en monopole.</p>`,[G6.ct]],
 ["Long terme : équilibre tangentiel",1,`<p>Profits → entrées → la demande de chaque firme pivote et se réduit → profit nul. Deux conditions :</p><ul><li><b>RmLT = CmLT</b> (profit maximal)</li><li><b>RMLT = CMLT</b> (profit nul) : D est <b>tangente</b> au CMLT.</li></ul><p>N’écris pas Rm = Cm = RM = CM : c’est la concurrence parfaite.</p>`,[G6.lt]],
 ["Comparaison avec la concurrence parfaite",1,`<p>Prix plus élevé, quantité plus faible, production à gauche du Min CMLT : <b>capacité excédentaire = Qcp − Qcm</b>. En échange, plus de variété.</p>`,[G6.cap]],
 ["Comparaison avec le monopole",0,`<p>Libre entrée : prix et profits plus bas, incitation à l’efficacité. Le monopole peut avoir des coûts plus bas (économies d’échelle, R&amp;D).</p>`] ]);
syn("2. L’oligopole", [
 ["Les deux éléments clés",1,`<ol><li><b>Barrières à l’entrée</b> : économies d’échelle, entrée coûteuse.</li><li><b>Interdépendance</b> : chaque décision dépend de la réaction attendue des autres. Il faut agir de façon stratégique.</li></ol>`],
 ["Collusion ou concurrence",0,`<p><b>Collusion</b> (coopérative) : agir comme un monopole à plusieurs. <b>Concurrence</b> (non coopérative) : gagner des parts de marché, avec des prix plus bas ou des coûts plus élevés (marketing, innovation), donc moins de profit pour le secteur.</p>`],
 ["Le cartel en 2 étapes",1,`<ol><li><b>Cm du cartel</b> = addition horizontale des quantités de chaque membre, pour chaque valeur de Cm.</li><li><b>Rm du cartel = Cm du cartel</b> → Qc, puis Pc sur la demande.</li></ol><p>Quotas : leur somme vaut Qc. Même résultat qu’un monopole, donc <b>perte sèche</b>.</p>`,[G6.cart]],
 ["Pourquoi un cartel est instable",1,`<p>Chaque membre peut gagner en baissant seul son prix. Et les cartels sont souvent <b>illégaux</b> : d’où la collusion secrète ou tacite.</p>`],
 ["La collusion tacite",0,`<p>S’aligner sans accord sur le prix de l’<b>entreprise dominante</b> (leader) ou de l’<b>entreprise baromètre</b> (la plus fiable).</p>`] ]);
syn("3. La théorie des jeux", [
 ["Tableau ou arbre ?",1,`<p>Décisions simultanées : <b>tableau</b>. Décisions l’une après l’autre : <b>arbre</b>, que l’on résout en partant de la fin.</p>`],
 ["Maximin, maximax, stratégie dominante",1,`${pay("X", "Y", ["2 €","1,8 €"], ["2 €","1,8 €"], [["(10 ; 10)","(5 ; 12)"],["(12 ; 5)","(8 ; 8)"]], [1,1])}<ul><li><b>Maximin</b> : le meilleur des pires résultats (prudent).</li><li><b>Maximax</b> : le meilleur des meilleurs (optimiste).</li><li><b>Dominante</b> : la meilleure quelle que soit la décision de l’autre.</li></ul>`],
 ["Nash et Pareto",1,`<p><b>Nash</b> : aucun joueur n’a intérêt à changer seul (ici 8 ; 8). <b>Pareto-optimal</b> : on ne peut améliorer le sort de l’un sans détériorer celui d’un autre (ici 10 ; 10).</p>`],
 ["Le dilemme du prisonnier",1,`${pay("Orange", "Vert", ["Avouer","Se taire"], ["Avouer","Se taire"], [["8 ; 8","libre ; 20"],["20 ; libre","1 ; 1"]], [0,0])}<p>Années de prison. Avouer est dominant pour les deux : 8 ans chacun, alors qu’en se taisant ils auraient 1 an. La coopération est difficile même quand elle profite à tous.</p>`],
 ["L’ordre des décisions",1,`<p>Avantage à celui qui joue le premier. Airbus choisit les 400 places (50), Boeing se contente des 500 places (30).</p><p class="note">Coquille dans tes dias : la diapositive numérotée 30 écrit « Airbus va produire des 500 places ». Ses propres chiffres (50 contre 30) et l’arbre donnent <b>400 places</b>.</p>`,[T6.air]],
 ["La dissuasion à l’entrée",1,`<p>La firme en place dépense avant l’entrée pour changer l’issue du jeu. Dans l’exemple du cours : sans usine (1 ; 1), avec usine B n’entre pas et A gagne 2. Comme 2 &gt; 1, elle investit.</p><p class="note">Coquille dans tes dias : la diapositive 39 raisonne juste (« B va donc ne pas rentrer »), mais conclut « B décide d’entrer, (1 ; 1) ». La bonne solution est <b>B n’entre pas, (2 ; 0)</b>, comme sur la diapositive 40.</p>`,[T6.cSans,T6.cAvec]],
 ["La crédibilité des menaces",0,`<p>Une menace n’agit que si l’autre y croit. Annoncer que l’on s’alignera sur les prix du concurrent peut maintenir des prix élevés.</p>`] ]);
syn("4. La demande coudée", [
 ["Les 2 hypothèses",1,`<ul><li>Il <b>baisse</b> son prix : les rivaux suivent → gagne peu de ventes, demande peu élastique.</li><li>Il <b>augmente</b> son prix : les rivaux ne suivent pas → perd beaucoup, demande élastique.</li></ul><p>Donc il hésite dans les deux sens : prix <b>stables</b>.</p>`,[G6.coude]],
 ["La chute verticale de Rm",1,`${tb("#Q|2|6|10|11|12","P|12|11|10|7|4","RT|24|66|100|77|48","Rm||10,5|8,5|− 23|− 29")}<p>Tant que Cm passe dans la partie verticale (entre a et b), ni Q ni P ne changent.</p>`],
 ["Pente ou élasticité ?",1,`<p>Ne justifie pas « moins élastique » par « la droite est plus pentue ». L’élasticité dépend aussi du point. La bonne justification est la <b>réaction des rivaux</b>. Tu l’avais noté sur tes dias comme question d’examen possible.</p>`] ]);
syn("5. L’intérêt du public", [
 ["Bilan de l’oligopole",0,`<p>Avec collusion : proche du monopole. Sans collusion : prix plus bas, production plus élevée, mais souvent moins qu’en concurrence parfaite.</p><p>Parfois pire que le monopole : économies d’échelle plus faibles, publicité coûteuse. Contrepoids : pouvoir de négociation des clients, marché contestable. Avantages : moyens et incitants pour la R&amp;D, variété.</p>`] ]);
syn("6. Méthode : le jeu de dissuasion", [
 ["En 5 étapes",1,`<ol><li>Écris l’<b>ordre des gains</b> au-dessus de l’arbre et ne le change plus.</li><li>Calcule chaque profit : ancien + Δ recettes − Δ coûts. Pense au coût de la campagne aussi quand personne n’entre.</li><li>Résous depuis la <b>fin</b> : que fait la firme en place si l’autre entre ?</li><li>Remonte : l’entrant compare ce résultat à 0.</li><li>Compare l’issue <b>avec</b> et l’issue <b>sans</b> campagne pour la firme en place. Conclus en une phrase.</li></ol>`],
 ["Ce qui est tombé",1,`${tb("Jeu|La campagne dissuade ?|Est-elle rentable ?","Janvier 2026, reliure|non|non (17.000 &lt; 20.000)","Août 2006, Fritobain|non|non (5 &lt; 10)","TP, Ball|oui|non (4 &lt; 6)","Exemple du cours, usine|oui|oui (2 &gt; 1)")}`] ]);

_c.EXAMS = [
 { s:"Janvier 2026", on:"toute la théorie et une application sur deux", pts:"11", d:"8 points de théorie sur le cartel et 3 points sur la dissuasion à l’entrée. Plus une partie du QCM 1.9, classé au chapitre 5.", v:11 },
 { s:"Août 2025", on:"0 question", pts:"0", d:"rien sur ce chapitre.", v:0 } ];
_c.PATTERNS = [
 { t:"Le jeu de dissuasion en deux temps", n:"2006, janvier 2026, TP", d:"D’abord l’entrée simple, puis la même chose après une campagne payée par la firme en place. La dernière question est toujours : a-t-elle bien fait ? Dans ces trois exercices, la réponse est non.", ex:["m6-a26-app","m6-a06-app","m6-t-ball"] },
 { t:"Le cartel, cousin du monopole", n:"Janvier 2026, août 2010 (chapitre 5)", d:"Définitions, graphique, deux étapes, perte sèche. Une question à tiroirs qui mélange les chapitres 4, 5 et 6.", ex:["m6-a26-th","m6-s-a2"] },
 { t:"Celui qui joue le premier", n:"Août 2011, cours", d:"Deux produits, deux firmes, un ordre de décision. Il faut anticiper la réponse de l’autre.", ex:["m6-a11-app"] },
 { t:"La demande coudée, avec des mots différents", n:"2001, trois QCM du syllabus", d:"« Conjecture naïve », « s’il baisse son prix, ses concurrents le suivent » : c’est toujours le même modèle.", ex:["m6-a01-th","m6-t2","m6-s3","m6-s6"] },
 { t:"Lire un tableau de gains", n:"2010, syllabus", d:"Stratégie dominante, maximin, maximax, dilemme du prisonnier.", ex:["m6-a10-th","m6-t1","m6-s-a1"] } ];
_c.TRAPS = [
 ["Énoncé","L’ordre des gains dans la parenthèse","Il change d’un exercice à l’autre. Écris-le en premier."],
 ["Calcul","Oublier le coût de la campagne quand personne n’entre","Il est payé avant la décision de l’autre : il se retire partout."],
 ["Raisonnement","Comparer au profit de monopole de départ","Compare l’issue avec campagne à l’issue <b>sans</b> campagne."],
 ["Raisonnement","Résoudre l’arbre depuis le début","Toujours depuis la fin."],
 ["Raisonnement","Confondre « dissuade » et « rentable »","Deux questions, deux comparaisons."],
 ["Signes","− 3 ou − 1 : lequel est le meilleur ?","− 1 &gt; − 3. La firme choisit la plus petite perte."],
 ["Calcul","Additionner les Cm des membres du cartel","On additionne les <b>quantités</b> à Cm donné."],
 ["Vocabulaire","Écrire Rm = Cm = RM = CM pour l’équilibre tangentiel","Deux égalités séparées : Rm = Cm et RM = CM."],
 ["Vocabulaire","Nash = la meilleure situation pour tous","Nash = stable. Souvent moins bon que la coopération."],
 ["Graphique","« Moins élastique car plus pentue »","Justifie par la réaction des rivaux."],
 ["Hypothèses","Demande coudée : « le prix ne change jamais »","Seulement si Cm reste dans la partie verticale."] ];
_c.FORMULAS = [
 ["Équilibre tangentiel","Rm = Cm et RM = CM","Concurrence monopolistique, long terme"],
 ["Capacité excédentaire","Qcp − Qcm","Qcp au Min CMLT"],
 ["Cm du cartel","Q(Cm) = q1(Cm) + q2(Cm) + …","Addition horizontale"],
 ["Équilibre du cartel","Rm du cartel = Cm du cartel","Puis Pc sur la demande"],
 ["Quotas","Somme des quotas = Qc",""],
 ["Maximin","Le plus grand des pires résultats","Attitude prudente"],
 ["Maximax","Le plus grand des meilleurs résultats","Attitude optimiste"],
 ["Stratégie dominante","Meilleure quelle que soit la décision de l’autre","Maximin et maximax la donnent toutes les deux"],
 ["Demande coudée","Q1, P1 inchangés si b ≤ Cm ≤ a","a et b : bornes de la chute de Rm"],
 ["Profit après campagne","Ancien profit + Δ recettes − Δ coûts","Coût de la campagne compris"] ];
_c.COMPARE = [
 { t:"Long terme : trois structures", h:["","Concurrence parfaite","Monopolistique","Monopole"], r:[["Profit","nul","nul","positif possible"],["Prix et Cm","P = Cm","P > Cm","P > Cm"],["CM","minimal","pas minimal","pas forcément minimal"],["Entrée","libre","libre","bloquée"],["Variété","non","oui","peu"]] },
 { t:"Jeu simultané et séquentiel", h:["","Simultané","Séquentiel"], r:[["Outil","tableau","arbre"],["Résolution","stratégies dominantes, Nash","depuis la fin"],["Avantage","aucun","souvent au premier"]] },
 { t:"Nash et Pareto", h:["","Nash","Pareto"], r:[["Idée","stable","efficace"],["Test","personne ne gagne à changer seul","impossible d’améliorer l’un sans nuire à l’autre"],["Dilemme du prisonnier","avouer, avouer","se taire, se taire"]] },
 { t:"Collusion", h:["","Cartel","Tacite"], r:[["Accord","formel, quotas","aucun accord écrit"],["Référence","Rm = Cm du cartel","firme dominante ou baromètre"],["Légalité","souvent illégal","contourne la loi"]] } ];
_c.REFLEXES = ["Arbre : je pars de la fin.","J’écris l’ordre des gains avant de calculer.","Dissuader et gagner, ce sont deux questions.","Cartel = monopole à plusieurs, plus l’addition horizontale.","Tangentiel : Rm = Cm et RM = CM, séparément.","Conjecture naïve = demande coudée = trou vertical dans Rm.","Nash est stable, Pareto est efficace."];
_c.CARDS = [
 ["Hypothèses de la concurrence monopolistique ?","Grand nombre de firmes indépendantes, libre entrée, information parfaite, produits différenciés."],
 ["Les 2 conditions de l’équilibre tangentiel ?","Rm = Cm et RM = CM à long terme."],
 ["Qu’est-ce que la capacité excédentaire ?","Qcp − Qcm : la firme produit moins qu’au minimum du CMLT."],
 ["Les 2 éléments clés de l’oligopole ?","Barrières à l’entrée et interdépendance des décisions."],
 ["Les 2 étapes de l’équilibre du cartel ?","1) Cm du cartel par addition horizontale. 2) Rm = Cm du cartel donne Qc et Pc."],
 ["Pourquoi un cartel est-il instable ?","Chaque membre peut gagner à baisser seul son prix."],
 ["Entreprise dominante ou baromètre ?","Dominante : le leader du marché. Baromètre : la firme jugée la plus fiable."],
 ["Stratégie maximin ?","Choisir la stratégie dont le pire résultat est le meilleur."],
 ["Stratégie maximax ?","Choisir la stratégie dont le meilleur résultat est le plus élevé."],
 ["Stratégie dominante ?","La meilleure quelle que soit la décision de l’autre."],
 ["Équilibre de Nash ?","Aucun joueur n’a intérêt à changer seul de stratégie."],
 ["Situation Pareto-optimale ?","On ne peut améliorer le sort de l’un sans détériorer celui d’un autre."],
 ["Que montre le dilemme du prisonnier ?","Chacun suit son intérêt et tous obtiennent moins qu’en coopérant."],
 ["Comment résout-on un arbre de décision ?","En partant de la fin : la dernière firme choisit, puis on remonte."],
 ["Quand une manœuvre de dissuasion est-elle utile ?","Quand elle empêche l’entrée et laisse un profit supérieur à l’issue sans dissuasion."],
 ["Les 2 hypothèses de la demande coudée ?","Les rivaux suivent une baisse de prix, mais pas une hausse."],
 ["Pourquoi les prix sont-ils stables avec une demande coudée ?","Rm chute verticalement en Q1 : Cm peut bouger dans cet intervalle sans changer Q ni P."],
 ["Autre inconvénient du cartel que la perte sèche ?","Moins d’incitation à réduire ses coûts ou à innover, revenus moins bien répartis."] ];
