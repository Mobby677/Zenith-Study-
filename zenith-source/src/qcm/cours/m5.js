/* ===== MICRO, CHAPITRE 5 ===== */
chapter({ id:"m5", course:"micro", n:"5", t:"Concurrence pure et parfaite, monopole",
  themes:{ str:"Structures de marché", cpp:"Concurrence parfaite, court terme", lt:"Concurrence parfaite, long terme", mon:"Équilibre du monopole", bar:"Barrières à l’entrée", bie:"Intérêt du public" },
  prof:{
    intro:"Un seul QCM direct dans les deux derniers examens, et il porte sur le tableau des 4 structures de marché. Le reste se cache ailleurs : la théorie de janvier 2026 sur le cartel demandait la perte sèche du monopole, vue ici.",
    base:"Base : examens de janvier 2026 et août 2025, plus les annales reprises dans ton syllabus (1999 à 2012).",
    absent:"Monopole naturel, barrières à l’entrée, cas où le monopole vend moins cher que la concurrence, avantages et désavantages comparés : au programme, pas vus dans tes annales. Les questions Type Prof les couvrent." } });

const cvm5 = Q => 2.4 + .1 * (Q - 4) ** 2, cmt5 = Q => cvm5(Q) + 8 / Q, cm5 = Q => cvm5(Q) + .2 * Q * (Q - 4);
const cL5 = Q => 3 + .12 * (Q - 5) ** 2, mL5 = Q => cL5(Q) + .24 * Q * (Q - 5);
const G5 = {
 ct:{ xy:1, t:"Court terme : profit au prix P1", x:[0,9], y:[0,10], xl:"Q", yl:"€", items:[["a","f1",[[0,7],[6.8,7],[6.8,4.36],[0,4.36]]],["l","D","P1 = RM = Rm",[[0,7],[8.6,7]]],["f","R","Cm",cm5,2.2,7.7],["f","G","CMT",cmt5,1.2,8.6],["f","M","CVM",cvm5,.6,8.6],["p",6.8,7,"",1]], tx:[[6.8,"Qe"]], ty:[[7,"P1"],[4.36,"CMT"]] },
 perte:{ xy:1, t:"Perte, mais P2 ≥ CVM : elle produit", x:[0,9], y:[0,10], xl:"Q", yl:"€", items:[["a","f3",[[0,4.11],[4.93,4.11],[4.93,3.4],[0,3.4]]],["l","D","P2 = Rm",[[0,3.4],[8.6,3.4]]],["f","R","Cm",cm5,2.2,7.7],["f","G","CMT",cmt5,1.2,8.6],["f","M","CVM",cvm5,.6,8.6],["p",4.93,3.4,"",1]], tx:[[4.93,"Qe"]], ty:[[3.1,"P2"],[4.3,"CMT"]] },
 off:{ xy:1, t:"Offre de court terme de l’entreprise", x:[0,9], y:[0,10], xl:"Q", yl:"P", items:[["l","O","",[[0,0],[0,2.4]]],["f","O2","",cm5,1.2,4],["f","O","Offre = Cm",cm5,4,7.7],["f","M","CVM",cvm5,.6,8.6],["p",4,2.4,"Min CVM",1]], ty:[[2.4,"Pf"]] },
 ltI:{ schema:true, t:"Industrie : des firmes entrent", xmax:10, ymax:10, curves:[{a:10,b:-1,k:"D",l:"D"},{a:-2,b:1,k:"O",l:"O1"},{a:4,b:1,k:"O2",l:"Oe"}], pts:[[4,6,"P1"],[7,3,"PL"]] },
 ltE:{ xy:1, t:"Entreprise : le profit disparaît", x:[0,9], y:[0,10], xl:"Q", yl:"€", items:[["a","f1",[[0,6],[6.67,6],[6.67,3.33],[0,3.33]]],["l","D","P1",[[0,6],[8.6,6]]],["l","D2","PL",[[0,3],[8.6,3]]],["f","R","Cm",mL5,1.4,7.6],["f","G","CMLT",cL5,.4,8.6],["p",6.67,6,"",0],["p",5,3,"",1]], tx:[[5,"QL"]] },
 o1:{ xy:1, t:"(a) Coûts constants : offre LT horizontale", x:[0,12], y:[0,9], xl:"Q", yl:"P", items:[["l","D","D1",[[1,8],[8,1]]],["l","D2","D2",[[4,8],[11,1]]],["l","O","O1",[[2,1],[9,8]]],["l","O2","O2",[[5,1],[11.5,7.5]]],["l","G","Offre LT",[[2,4],[11.4,4]]],["p",5,4,"a"],["p",6.5,5.5,"b"],["p",8,4,"c"]] },
 o2:{ xy:1, t:"(b) Déséconomies externes : pente positive", x:[0,12], y:[0,9], xl:"Q", yl:"P", items:[["l","D","D1",[[1,8],[8,1]]],["l","D2","D2",[[4,8],[11,1]]],["l","O","O1",[[2,1],[9,8]]],["l","O2","O2",[[3.5,1],[10.5,8]]],["l","G","Offre LT",[[2,3],[11.4,6.13]]],["p",5,4,"a"],["p",6.5,5.5,"b"],["p",7.25,4.75,"c"]] },
 o3:{ xy:1, t:"(c) Économies externes : pente négative", x:[0,12], y:[0,9], xl:"Q", yl:"P", items:[["l","D","D1",[[1,8],[8,1]]],["l","D2","D2",[[4,8],[11,1]]],["l","O","O1",[[2,1],[9,8]]],["l","O2","O2",[[7,1],[11.8,5.8]]],["l","G","Offre LT",[[2,4.75],[11.4,2.4]]],["p",5,4,"a"],["p",6.5,5.5,"b"],["p",9,3,"c"]] },
 mono:{ xy:1, t:"Équilibre du monopoleur", x:[0,10], y:[0,10.5], xl:"Q", yl:"€", items:[["a","f1",[[0,6.065],[3.935,6.065],[3.935,3.136],[0,3.136]]],["l","D","D = RM",[[0,10],[9.4,.6]]],["l","O","Rm",[[0,10],[5,0]]],["f","R","Cm",mL5,1.2,6.9],["f","G","CM",cL5,.4,9.2],["p",3.935,2.13,"e"],["p",3.935,6.065,"b",1]], tx:[[3.935,"Q*"]], ty:[[6.065,"P*"],[3.136,"CM"]] },
 sec:{ xy:1, t:"Perte sèche du monopole", x:[0,10], y:[0,10.5], xl:"Q", yl:"€", items:[["a","f3",[[3.214,6.786],[5,5],[3.214,3.571]]],["l","D","D = RM",[[0,10],[9.4,.6]]],["l","O","Rm",[[0,10],[5,0]]],["l","R","Cm (= O en CPP)",[[0,1],[8.6,7.88]]],["p",3.214,6.786,"b",1],["p",5,5,"a",1],["p",3.214,3.571,""]], tx:[[3.214,"Qm"],[5,"Qcp"]], ty:[[6.786,"Pm"],[5,"Pcp"]] },
 lim:{ xy:1, t:"Prix limite", x:[0,10], y:[0,10], xl:"Q", yl:"€", items:[["f","O","CM entrant",Q => 5 + .15 * (Q - 4) ** 2,.6,8.6],["f","G","CM monopoleur",cL5,.6,9],["h",5,"PL"],["p",4,5,"Min CM entrant"]], ty:[[5,"PL"]] },
 nat:{ xy:1, t:"Monopole naturel", x:[0,10], y:[0,10.5], xl:"Q", yl:"€", items:[["l","D","D1",[[0,10],[9.4,.6]]],["l","D2","D2 = D1/2",[[0,10],[4.8,.4]]],["f","G","CMLT",Q => 1.5 + 14 / Q,1.6,9.6],["p",2.23,7.77,"a"],["p",6.27,3.73,"b"]] },
 bas:{ xy:1, t:"Coûts beaucoup plus bas : le monopole vend moins cher", x:[0,13], y:[0,10.5], xl:"Q", yl:"€", items:[["l","D","D = RM",[[0,10],[12.6,3.7]]],["l","O","Rm",[[0,10],[9.6,.4]]],["l","R","Cm concurrence",[[0,4],[8.4,9.88]]],["l","G","Cm monopole",[[0,1],[12.6,4.78]]],["p",5,7.5,"",1],["p",6.92,6.54,"",1],["p",5,5,"x"]], tx:[[5,"Q2"],[6.92,"Q1"]], ty:[[7.5,"P2"],[6.54,"P1"]] },
 cf:{ xy:1, t:"Hausse des coûts fixes : seul CM bouge", x:[0,10], y:[0,10.5], xl:"Q", yl:"€", items:[["a","f1",[[0,6.065],[3.935,6.065],[3.935,3.9],[0,3.9]]],["l","D","D = RM",[[0,10],[9.4,.6]]],["l","O","Rm",[[0,10],[5,0]]],["f","R","Cm",mL5,1.2,6.9],["f","G","CM1",cL5,.4,9.2],["f","G2","CM2",Q => cL5(Q) + 3 / Q,.7,9.2],["p",3.935,6.065,"",1],["p",3.935,2.13,""]], tx:[[3.935,"Q*"]], ty:[[6.065,"P*"]] }
};

/* ---------- ANNALES ---------- */
qcm("a26-9", "A|Janvier 2026|QCM 1.9|Corrigé officiel", "str",
 `Cherchez l’erreur !`,
 ["Le nombre de firmes sur le marché est plus important en situation d’oligopole qu’en situation de concurrence monopolistique","Le produit vendu est homogène sur un marché en concurrence parfaite","La liberté d’entrée sur le marché est restreinte en situation d’oligopole","La demande est plus élastique en situation de concurrence parfaite qu’en situation de monopole"], 0,
 `Oligopole : un <b>petit</b> nombre d’entreprises. Concurrence monopolistique : un <b>grand</b> nombre. La proposition a inverse les deux.`,
 ["Bonne réponse : c’est elle l’erreur.","Vrai : homogénéité, une des 4 hypothèses.","Vrai : l’entrée y est restreinte.","Vrai : demande horizontale (infiniment élastique) contre demande plutôt verticale."],
 "Du plus au moins de firmes : concurrence parfaite, monopolistique, oligopole, monopole. Ce tableau vaut un QCM.");

calc("a10-app", "A|Août 2010|Application, cartel de téléphonie mobile|Corrigé officiel du TP", "mon bie", 15,
 `<p>« Belgazonde », « Mobilet » et « Baseforol » forment un cartel et se partagent le marché (secteur) de la téléphonie mobile et les profits en 3 parties égales. Elles ont chacune les mêmes courbes de coûts de production. Leur coût marginal est constant et vaut 70 Mio € par milliard d’appels produits (ce sont vos unités). La recette marginale (en Mio €) provenant de la demande de l’ensemble du secteur dépend négativement de la quantité d’appels Q (en Mia d’appels) : Rm = 190 − 2Q. La recette totale (en Mio €) vaut RT = 190Q − Q².</p><p>Sans faire de tableau mais en vous basant sur les relations qui existent entre variables, déterminez sur le <b>long terme</b> :</p>`,
 [["<b>a)</b> la quantité totale produite par l’ensemble des 3 firmes du cartel", [["Q* (Mia d’appels)",60]], `Un cartel se comporte comme un monopole : Rm = Cm → 190 − 2Q = 70 → <b>Q* = 60</b>.`],
  ["<b>b)</b> le profit total réalisé par chacune des 3 firmes", [["Prix (Mio € par Mia d’appels)",130],["Profit du cartel (Mio €)",3600],["Profit par firme (Mio €)",1200]],
   `<p>Long terme : pas de coûts fixes. Cm constant = 70, donc CT = 70 × 60 = 4.200.</p><p>RT = 190 × 60 − 60² = 7.800. π = 7.800 − 4.200 = 3.600, soit <b>1.200 Mio €</b> chacune.</p><p>Contrôle : P = RT/Q = 190 − Q = 130 et (130 − 70) × 60 = 3.600.</p>`],
  ["<b>c)</b> la production totale des 3 firmes qui permettrait d’atteindre l’optimum social", [["Q sociale (Mia d’appels)",120]], `Optimum social : <b>P = Cm</b>, comme en concurrence parfaite. P = RT/Q = 190 − Q. 190 − Q = 70 → <b>Q = 120</b>, le double.`]],
 "Cartel ou monopole : Rm = Cm. Optimum social : P = Cm. Avec une droite et un Cm constant, la quantité sociale est le double.",
 { graph:{ xy:1, t:"Cartel et optimum social", x:[0,200], y:[0,210], xl:"Q (Mia d’appels)", yl:"Mio €", items:[["a","f1",[[0,130],[60,130],[60,70],[0,70]]],["a","f3",[[60,130],[120,70],[60,70]]],["l","D","D = RM",[[0,190],[185,5]]],["l","O","Rm",[[0,190],[95,0]]],["l","R","Cm = CM",[[0,70],[190,70]]],["p",60,130,"",1],["p",120,70,"",1]], tx:[[60,"60"],[120,"120"]], ty:[[130,"130"],[70,"70"]] } });

open("a12-th", "A|Juin 2012|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "lt", 25,
 `<p>Expliquez graphiquement comment se détermine l’équilibre à long terme des entreprises sur un marché en concurrence parfaite, en distinguant selon qu’elles ont ou qu’elles n’ont pas des courbes de coûts identiques.</p><p>Toujours en concurrence parfaite, présentez ensuite graphiquement et expliquez pourquoi la courbe d’offre de long terme du secteur d’activité peut être à pente négative.</p>`,
 ["Règle : Q telle que P = Cm, si P ≥ CMLT","Coûts identiques : profits > 0 → entrées → l’offre du secteur augmente → le prix baisse","Fin du mécanisme : P = Cm = Min CMLT, profit nul, plus d’entrée","Deux graphiques côte à côte : industrie et entreprise","Coûts différents : la firme la moins efficiente fait un profit nul, les plus efficientes gardent un profit positif","Offre de LT à pente négative : économies d’échelle externes","Mécanisme : D ↑, P ↑, entrées, le CMLT de chaque firme descend, nouveau prix sous l’ancien","Graphique avec a, b, c et la courbe d’offre LT décroissante"],
 `<p><b>Coûts identiques.</b> Si P1 &gt; Min CMLT, les profits positifs attirent de nouvelles firmes. L’offre du secteur se déplace vers la droite, le prix baisse jusqu’à <b>PL = Cm = Min CMLT</b>. Le profit est nul : plus personne n’entre. (Profits négatifs : sorties, mécanisme inverse.)</p><p><b>Coûts différents.</b> Le prix se fixe au minimum du CMLT de la firme la <b>moins efficiente</b> encore présente : son profit est nul. Les firmes à coûts plus bas produisent à P = Cm avec P &gt; CMLT : leur profit reste positif, même à long terme.</p><p><b>Offre de long terme décroissante.</b> La demande augmente, le prix monte de Pa à Pb, des firmes entrent. Si la croissance du secteur crée des <b>économies d’échelle externes</b> (infrastructures partagées…), le CMLT de chaque firme descend. Le nouvel équilibre Pc = nouveau Min CMLT est <b>inférieur</b> à Pa : la courbe qui relie a et c descend.</p>`,
 "Trois mots pour l’offre de long terme : coûts externes constants (horizontale), déséconomies (croissante), économies (décroissante).", { graphs:[G5.ltI,G5.ltE,G5.o3] });

open("a10-th", "A|Août 2010|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "mon bar", 20,
 `Présentez graphiquement l’équilibre du monopoleur en vous basant sur les grandeurs marginales et moyennes. Présentez ensuite la notion de prix limite en relation au comportement du monopoleur.`,
 ["Étape 1 : Rm = Cm donne Q*","Étape 2 : report sur la demande (RM) pour lire P*","Étape 3 : profit = (P* − CM) × Q*, rectangle sur le graphique","Condition : P* ≥ CMT à long terme, P* ≥ CVM à court terme","Le profit persiste à long terme grâce aux barrières à l’entrée","Prix limite = minimum du CM de l’entrant potentiel","Barrières incomplètes : prix ≤ prix limite, l’entrant ne peut pas faire de profit","Arbitrage : profit actuel plus faible, profits futurs protégés"],
 `<p><b>Équilibre.</b> Le monopoleur produit Q* où <b>Rm = Cm</b> (point e). Il remonte jusqu’à la demande et fixe P* (point b). Profit = (P* − CM) × Q*. Il vérifie P* ≥ CMT (long terme) ou CVM (court terme). Ses profits persistent, car des barrières empêchent l’entrée.</p><p><b>Prix limite.</b> Si les barrières ne sont pas totales, un prix élevé attire des concurrents. Le monopoleur peut fixer un prix qui ne dépasse pas le <b>minimum du coût moyen de l’entrant potentiel</b>, PL. L’entrant ne pourrait alors faire aucun profit. Ce prix peut être inférieur au prix qui maximise le profit actuel, mais il protège les profits futurs.</p>`,
 "Deux graphiques séparés : l’équilibre d’abord, le prix limite ensuite.", { graphs:[G5.mono,G5.lim] });

open("a99-th", "A|Août 1999|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "cpp lt", 25,
 `En appliquant les règles de décision du producteur, montrez comment se déterminent les courbes d’offre, à court et à long termes, dans un marché en concurrence parfaite.`,
 ["Preneuse de prix : P = RM = Rm","Règle : Rm = Cm, donc P = Cm","CT : condition P ≥ CVM ; prix de fermeture Pf = Min CVM","Offre CT de l’entreprise = Cm au-dessus de Min CVM ; Q = 0 si P < Pf ; courbe discontinue en Pf","Offre CT de l’industrie = addition horizontale des offres individuelles","LT : condition P ≥ CMLT ; entrées et sorties ; P = Min CMLT, profit nul","Offre LT de l’industrie : horizontale, croissante ou décroissante selon les économies ou déséconomies externes"],
 `<p><b>Court terme.</b> En concurrence parfaite Rm = P. L’entreprise produit Q telle que P = Cm, si P ≥ CVM. Pour chaque prix au-dessus de <b>Pf = Min CVM</b>, la quantité offerte se lit sur le Cm : <b>l’offre est la partie du Cm située au-dessus de Min CVM</b>. En dessous, Q = 0. L’offre de l’industrie est la somme horizontale des offres individuelles.</p><p><b>Long terme.</b> Condition : P ≥ CMLT. Le nombre de firmes varie : entrées si profit, sorties si perte, jusqu’à P = Min CMLT. Si la demande augmente, l’offre de long terme relie les équilibres successifs :</p><ul><li>horizontale si les CMLT ne changent pas ;</li><li>croissante s’il y a des déséconomies externes ;</li><li>décroissante s’il y a des économies externes.</li></ul>`,
 "Offre = Cm, mais seulement au-dessus du prix de fermeture.", { graphs:[G5.off,G5.o1,G5.o2,G5.o3] });

/* ---------- SYLLABUS ---------- */
const TP5 = "S|Syllabus de TP|", OF5 = "|Corrigé officiel du TP", OS5 = "|Corrigé officiel du syllabus";
qcm("t1", TP5 + "Ch. 5, QCM 1" + OF5, "cpp",
 `En concurrence parfaite et à court terme, laquelle des affirmations suivantes est-elle rigoureusement correcte ?`,
 ["La courbe d’offre d’un producteur est la partie ascendante de la courbe de coût moyen","Au-dessus du prix de fermeture, la courbe d’offre d’un producteur se confond avec le coût marginal","La courbe d’offre d’un producteur est la partie ascendante de la courbe de coût marginal","La courbe d’offre d’un producteur correspond à sa courbe de coût marginal"], 1,
 `L’entreprise produit Q telle que P = Cm, mais seulement si P ≥ Min CVM. L’offre est donc le Cm <b>au-dessus du prix de fermeture</b>.`,
 ["C’est le coût marginal, pas le coût moyen.","Bonne réponse.","Le Cm remonte déjà avant de couper le CVM : ce morceau n’est pas de l’offre.","Pas toute la courbe : sous Min CVM, Q = 0."],
 "« Rigoureusement » : une réponse presque vraie est fausse. Ici, tout tient au prix de fermeture.", { graph:G5.off });

qcm("t2", TP5 + "Ch. 5, QCM 2" + OF5, "cpp",
 `100 firmes sont en situation de concurrence parfaite. Chacune d’entre elles vend une quantité identique de 100 biens au prix de fermeture et a une recette totale de 10.000 €. Sachant que leur coût fixe total est de 2.000 €, que vaut le coût moyen total de chacune d’entre elles (à la quantité qu’elles produisent) ?`,
 ["100 €","120 €","10.000 €","12.000 €"], 1,
 `<ol><li>P = 10.000 / 100 = 100 €.</li><li>Prix de fermeture : P = Min CVM → CVM = 100 €.</li><li>CFM = 2.000 / 100 = 20 €.</li><li>CMT = 100 + 20 = <b>120 €</b>.</li></ol>`,
 ["C’est le CVM.","Bonne réponse.","C’est le coût variable <b>total</b>.","C’est le coût <b>total</b>."],
 "Prix de fermeture = Min CVM. Le nombre de firmes (100) ne sert à rien ici.");

qcm("t3", TP5 + "Ch. 5, QCM 3" + OF5, "lt cpp",
 `<p>À leur équilibre de long terme, les entreprises en concurrence parfaite ayant toutes les mêmes courbes de coûts vendent à leur prix de fermeture de 10 €. Leurs courbes de coûts marginaux et moyens totaux sont de forme habituelle (en U). Suite à un choc de demande, le prix d’équilibre de l’industrie augmente d’un euro et les firmes en place adaptent leur production pour maximiser leur profit, leur nombre étant (tout d’abord) supposé fixe.</p><p>4 propositions vous sont faites pour décrire leur nouvelle situation d’équilibre :</p><ul><li>A : Leur recette moyenne y est de 11 €</li><li>B : Leur coût marginal y est de 11 €</li><li>C : Leur coût moyen total y est de 11 €</li><li>D : Leur profit total y est nul</li></ul>`,
 ["Seule la proposition A est correcte","Seules les propositions A et B sont correctes","Seules les propositions A, B et C sont correctes","Toutes les propositions, de A à D, sont correctes"], 1,
 `<p>P = 11 → RM = 11 (A vraie). Elles produisent jusqu’à Cm = P = 11 (B vraie).</p><p>Elles sont à droite du minimum du CMT, où Cm &gt; CMT : 10 &lt; CMT &lt; 11 (C fausse). Donc P &gt; CMT et le profit est positif (D fausse).</p>`,
 ["B est vraie aussi : P = Cm.","Bonne réponse.","Le CMT monte moins vite que le Cm.","Tant que le nombre de firmes est fixe, le profit est positif."],
 "À droite du minimum, le Cm est toujours au-dessus du CMT.");

qcm("s1", TP5 + "Suppl. ch. 5, QCM 1" + OS5, "mon",
 `Le monopole réalise un surprofit plus élevé que l’entreprise de concurrence parfaite car :`,
 ["il peut fixer un prix supérieur à son coût marginal","il fait face à une demande dont l’élasticité-prix est inférieure à 1 en valeur absolue","il peut vendre des quantités plus importantes"], 0,
 `Faiseur de prix, il vend à P &gt; Rm = Cm. En concurrence parfaite, P = Cm.`,
 ["Bonne réponse.","Il ne produit jamais dans la zone inélastique : Rm y est négative.","Il vend en général <b>moins</b>, plus cher."],
 "Le pouvoir du monopole, c’est l’écart P − Cm.", { graph:G5.mono });

qcm("s2", TP5 + "Suppl. ch. 5, QCM 2" + OS5, "mon",
 `Laquelle des affirmations suivantes est-elle correcte ?`,
 ["Le marché soumis à un monopole ne peut être équilibré","L’égalité entre l’élasticité-prix de la demande et la recette marginale détermine la quantité maximale qu’un monopole peut offrir sur le marché sans subir de perte","La condition nécessaire de maximisation du profit d’un monopole est définie de la même façon que celle d’une entreprise soumise à la concurrence parfaite"], 2,
 `Dans les deux cas : <b>Rm = Cm</b>. La seule différence est que Rm = P en concurrence parfaite, et Rm &lt; P en monopole.`,
 ["Le monopole choisit P et Q sur la demande : le marché est équilibré.","Cette égalité n’a pas de sens économique.","Bonne réponse."],
 "Rm = Cm est universel. P = Cm n’est vrai qu’en concurrence parfaite.");

qcm("s3", TP5 + "Suppl. ch. 5, QCM 3" + OS5, "mon",
 `Le graphique suivant représente la situation d’une entreprise qui détient un monopole. Celle-ci maximisera son profit en produisant la quantité :`,
 ["Q0","Q1","Q2","Q3"], 0,
 `Le monopoleur produit là où <b>Rm coupe Cm</b> : Q0. Le prix se lit ensuite sur la demande.`,
 ["Bonne réponse.","Q1 : Rm = 0 (recette totale maximale) et CM minimal. Aucun des deux ne maximise le profit.","Q2 : P = Cm, optimum social, comme en concurrence parfaite.","Q3 : P = CM, profit nul."],
 "Chaque croisement a un sens : Rm et Cm (profit max), D et Cm (optimum social), D et CM (profit nul).",
 { qfig:{ xy:1, x:[0,10], y:[0,10.5], xl:"Quantité", yl:"€", items:[["l","D","D",[[0,10],[9.4,.6]]],["l","O","Rm",[[0,10],[5,0]]],["f","R","Cm",mL5,1.2,6.9],["f","G","CM",cL5,.4,9.2],["p",3.935,2.13,"",2],["p",5,3,"",2],["p",5.8,4.2,"",2],["p",6.665,3.335,"",2]], tx:[[3.935,"Q0"],[5,"Q1"],[5.85,"Q2"],[6.75,"Q3"]] } });

qcm("s4", TP5 + "Suppl. ch. 5, QCM 4" + OS5, "cpp",
 `Sous quelle condition une firme en concurrence parfaite et essayant de maximiser ses profits, décidera-t-elle de fermer à court terme ?`,
 ["Lorsque le prix est inférieur au coût marginal","Lorsque le revenu moyen est inférieur au coût moyen","Lorsque les coûts fixes moyens sont supérieurs au prix","Lorsque le revenu moyen est inférieur au coût variable moyen","Lorsque les coûts totaux sont supérieurs aux revenus totaux"], 3,
 `Revenu moyen = P. Fermeture à court terme : <b>P &lt; CVM</b>.`,
 ["Elle réduit alors sa production, sans forcément fermer.","C’est la condition de long terme.","Les coûts fixes n’entrent pas dans la décision.","Bonne réponse.","Une perte ne suffit pas à fermer à court terme."],
 "« Revenu moyen » = recette moyenne = prix.", { graph:G5.perte });

qcm("s5", TP5 + "Suppl. ch. 5, QCM 5|Corrigé officiel du syllabus (B), vrai seulement à long terme : lis la correction", "lt cpp",
 `Dans un régime en concurrence parfaite, à laquelle des possibilités suivantes la quantité (positive) produite ne peut-elle <b>jamais</b> correspondre ?`,
 ["Le prix du bien égale le coût marginal","Le coût marginal est inférieur au coût moyen","La recette marginale égale le coût marginal","Le prix est au moins égal au coût moyen"], 1,
 `<p>À l’optimum P = Cm. À long terme, P ≥ CMLT : donc Cm ≥ CM, et Cm &lt; CM est impossible.</p><p><b>Attention.</b> À court terme, une firme peut produire à perte avec CVM ≤ P = Cm &lt; CMT. La réponse b suppose donc que l’on raisonne à long terme (ou sur le coût variable moyen).</p>`,
 ["C’est la règle de production.","Réponse du corrigé, valable à long terme.","C’est la même règle : Rm = P.","Possible : profit positif ou nul."],
 "Si l’énoncé ne précise pas l’horizon, cherche la proposition qui contredit une règle. Et écris l’horizon dans ta justification.");

qcm("s6", TP5 + "Suppl. ch. 5, QCM 6" + OS5, "mon",
 `Un monopoleur peut être confronté à une recette marginale inférieure à 0 lorsque :`,
 ["l’élasticité de l’offre au prix est supérieure à 1 en valeur absolue","l’élasticité de l’offre au prix est égale à 1 en valeur absolue","l’élasticité de la demande au prix est inférieure à 1 en valeur absolue","l’élasticité de la demande au prix est égale à 1 en valeur absolue","l’élasticité de la demande au prix est supérieure à 1 en valeur absolue"], 2,
 `Demande inélastique : vendre plus oblige à baisser fortement le prix, RT diminue, Rm &lt; 0.`,
 ["L’élasticité de l’<b>offre</b> n’intervient pas.","Même remarque.","Bonne réponse.","Rm = 0.","Rm &gt; 0."],
 "|ε| &lt; 1 ⇔ Rm &lt; 0. Le monopoleur ne s’y place jamais.");

qcm("s7", TP5 + "Suppl. ch. 5, QCM 7" + OS5, "cpp",
 `Une entreprise produit, en concurrence parfaite et à court terme, des tonnes de nougats. Si elle vend 10 tonnes, elle a une recette totale de 100.000 €. Le coût variable de la première tonne de nougats vaut, si elle la produit, 5.000 €. Le coût marginal est croissant, à raison de 1.000 € par tonne supplémentaire produite. Enfin, ses coûts fixes totaux valent 20.000 €. Que va décider la firme ?`,
 ["Ne rien produire","Produire 6 tonnes","Produire 10 tonnes","Produire une quantité comprise entre 1 et 4 tonnes"], 1,
 `<ol><li>P = 100.000 / 10 = 10.000 €.</li><li>Cm : 5, 6, 7, 8, 9, <b>10</b> (milliers). P = Cm à la 6e tonne.</li><li>CVM = (5 + 6 + 7 + 8 + 9 + 10) / 6 = 7,5 ≤ 10 : elle produit.</li></ol><p>Profit : 60 − 45 − 20 = − 5 (milliers) : une perte, mais plus petite que les 20 de coûts fixes.</p>`,
 ["Fermer coûterait 20.000 €, produire n’en coûte que 5.000.","Bonne réponse.","10 tonnes ne servait qu’à trouver le prix.","À 4 tonnes, Cm = 8.000 &lt; 10.000 : il faut continuer."],
 "Prix = RT / Q. Puis compte les tonnes jusqu’à Cm = P. Puis CVM.");

qcm("s8", TP5 + "Suppl. ch. 5, QCM 8" + OS5, "cpp",
 `Une firme est en concurrence parfaite et décide à court terme. Laquelle des propositions suivantes n’est-elle <b>jamais</b> satisfaite à son équilibre, en supposant qu’elle y produit une quantité positive ?`,
 ["Son profit total est négatif","Sa recette marginale est égale à sa recette moyenne","Son prix de vente est inférieur à son coût variable moyen","Son prix de vente est égal à son coût marginal"], 2,
 `Si P &lt; CVM, elle ferme : une quantité positive est impossible.`,
 ["Possible : perte inférieure aux coûts fixes.","Toujours vrai en concurrence parfaite.","Bonne réponse.","C’est la règle de production."],
 "Quantité positive à court terme ⇒ P ≥ CVM.");

open("t-a2", TP5 + "Ch. 5, application 2" + OF5, "mon", 12,
 `Considérez la situation d’un monopoleur produisant une quantité maximisant son profit. Montrez, au moyen d’un graphique, les effets d’une augmentation des coûts fixes de ce monopoleur sur ses prix, quantités, et profits. Indiquez notamment l’évolution des courbes de RM, Rm, CM et Cm.`,
 ["CM se déplace vers le haut (CFM ↑), et l’écart se réduit quand Q augmente","RM et Rm inchangées : la demande n’a pas bougé","Cm inchangé : il ne dépend que des coûts variables","Q* et P* inchangés, car Rm = Cm au même point","Profit ↓ : le rectangle (P* − CM) × Q* rétrécit"],
 `<p>Seule la courbe de <b>CM</b> monte. Rm et Cm ne bougent pas : même Q*, même P*. Le profit baisse exactement de la hausse des coûts fixes.</p><p>Exemple du corrigé, avec CF de 10 puis 20 :</p>${tb("#Q|1|2|3","CV|5|9|12","Cm|5|4|3","CM avec CF = 10|15|9,5|7,33","CM avec CF = 20|25|14,5|10,67")}<p>Limite : si CM passe au-dessus de P*, le monopoleur fait une perte. À long terme, il fermerait.</p>`,
 "Coût fixe : seul CM bouge. Écris les 4 courbes une par une, elles valent chacune un point.", { graph:G5.cf });

calc("s-a1", TP5 + "Suppl. ch. 5, application 1" + OS5, "cpp lt", 15,
 `<p>Sur un marché en concurrence pure et parfaite, le prix de marché est de 14 €. Une entreprise présente à court terme les coûts suivants :</p>${tb("#Q|0|1|2|3|4|5|6|7|8","CT|10|18|24|30|38|50|66|91|120")}`,
 [["<b>a)</b> Ajoutez le coût moyen et le coût marginal. Donne les valeurs en Q = 4 et en Q = 6.", [["CM en Q = 4",9.5],["Cm en Q = 4",8],["CM en Q = 6",11],["Cm en Q = 6",16]],
   tb("#Q|0|1|2|3|4|5|6|7|8","CT|10|18|24|30|38|50|66|91|120","Cm|–|8|6|6|8|12|16|25|29","CM|–|18|12|10|9,5|10|11|13|15","Rm|–|14|14|14|14|14|14|14|14")],
  ["<b>c) et d)</b> Quelle quantité maximise le profit, et quel est ce profit ?", [["Q*",5],["Profit (€)",20]], `Cm(5) = 12 ≤ 14 et Cm(6) = 16 &gt; 14 → <b>Q* = 5</b>. π = 70 − 50 = <b>20 €</b>.`],
  ["<b>e)</b> À long terme, vers quel prix évolue le marché si cette entreprise est représentative du secteur ? (Lis le minimum du CM dans le tableau.)", [["Prix (€)",9.5]],
   `Profit positif → entrées → offre du secteur ↑ → prix ↓ jusqu’au minimum du coût moyen, <b>9,5 €</b> ici. Le profit devient nul, plus personne n’entre. (Le corrigé dit « jusqu’à l’égalité avec CM » ; la valeur 9,5 suppose que les coûts de long terme sont ceux du tableau.)`]],
 "Court terme : Rm = Cm. Long terme : l’entrée de firmes ramène P au Min CM.",
 { graph:{ xy:1, x:[0,8.6], y:[0,32], xl:"Q", yl:"€", grid:[1,8], items:[["l","D","P = Rm = 14",[[0,14],[8.4,14]]],["s","R","Cm",[[1,8],[2,6],[3,6],[4,8],[5,12],[6,16],[7,25],[8,29]]],["s","G","CM",[[1,18],[2,12],[3,10],[4,9.5],[5,10],[6,11],[7,13],[8,15]]],["p",5,14,"Q* = 5",1]] } });

open("s-a2", TP5 + "Suppl. ch. 5, application 2" + OS5, "lt cpp", 12,
 `Indiquez l’équilibre à court et à long terme pour une entreprise individuelle et pour l’industrie dans son ensemble en situation de concurrence pure et parfaite. Déduisez ensuite les effets à court terme et à long terme d’une diminution de la demande.`,
 ["Équilibre de LT : RM tangente au CMLT en son minimum","Court terme : D ↓ → P ↓ → les firmes font des pertes","Long terme : des firmes quittent l’industrie → O vers la gauche","Le prix remonte vers son niveau initial","Les firmes restantes retrouvent un profit nul ; la quantité du secteur est plus faible"],
 `<p>D passe de D1 à D2 : le prix tombe sous Min CMLT, les firmes perdent de l’argent. À long terme, certaines <b>sortent</b> : l’offre passe de O1 à O2 et le prix remonte à son niveau initial. Moins de firmes, moins de quantité, même prix (si les coûts externes sont constants).</p>`,
 "Hausse de D : entrées. Baisse de D : sorties. Dans les deux cas, P revient à Min CMLT.",
 { graphs:[{ xy:1, t:"Industrie : D ↓, puis sorties", x:[0,12], y:[0,9], xl:"Q", yl:"P", items:[["l","D","D1",[[4,8],[11,1]]],["l","D2","D2",[[1,8],[8,1]]],["l","O","O1",[[5,1],[11.5,7.5]]],["l","O2","O2",[[2,1],[9,8]]],["p",8,4,"a"],["p",6.5,2.5,"b"],["p",5,4,"c"]] },
   { xy:1, t:"Entreprise", x:[0,9], y:[0,8], xl:"Q", yl:"€", items:[["l","D","P1 = P3",[[0,3],[8.6,3]]],["l","D2","P2",[[0,2.3],[8.6,2.3]]],["f","R","Cm",mL5,1.4,7],["f","G","CMLT",cL5,.6,8.6],["p",5,3,"",1]] }] });

open("s-a3", TP5 + "Suppl. ch. 5, application 3" + OS5, "mon cpp", 4,
 `<p>Parmi les propositions suivantes, lesquelles se réfèrent à une situation de monopole, de concurrence parfaite, ou les deux ?</p><ol type="a"><li>Le prix est supérieur au coût marginal</li><li>Le prix est égal au coût marginal</li><li>La recette marginale est égale au coût marginal</li><li>Les nouvelles firmes sont exclues du marché</li><li>La firme choisit sa combinaison prix – production</li></ol>`,
 ["a) Monopole","b) Concurrence parfaite","c) Les deux","d) Monopole","e) Monopole"],
 `Rm = Cm vaut partout. P = Cm seulement quand P = Rm, donc en concurrence parfaite. Le monopole a des barrières à l’entrée et choisit un point sur la demande.`,
 "Seul Rm = Cm est commun aux deux.");

open("s-a4", TP5 + "Suppl. ch. 5, application 4" + OS5, "mon", 6,
 `<p>Le graphique montre une situation de long terme à laquelle fait face un monopoleur.</p><ol type="a"><li>Pour quel niveau de production le profit est-il maximum ?</li><li>À quel prix le monopoleur choisirait-il de vendre le bien ?</li><li>Quel serait le montant des surprofits compte tenu du prix choisi au point b ?</li></ol>`,
 ["a) La quantité D, sous le point F où Rm = Cm","b) Le prix C, lu sur la demande au point G","c) Aucun surprofit : le prix est égal au coût moyen"],
 `<p>Rm = Cm au point F → quantité <b>D</b>. On remonte à la demande : G → prix <b>C</b>. En G, la demande touche le CM : P = CM, profit nul.</p><p>Leurres : A est le niveau de Cm et Rm, B et H correspondent à P = Cm (optimum social).</p>`,
 "Le prix ne se lit jamais en face de F, mais au-dessus, sur la demande.",
 { qfig:{ xy:1, x:[0,8.6], y:[0,11], xl:"Quantité", yl:"Prix", items:[["l","D","RM = D",[[0,10],[8.2,1.8]]],["l","O","Rm",[[0,10],[5,0]]],["f","R","Cm",Q => 6 + .25 * (Q - 5) ** 2 + .5 * Q * (Q - 5),1.2,6.2],["f","G","CM",Q => 6 + .25 * (Q - 5) ** 2,.9,8.2],["p",3,7,"G",1],["p",3,4,"F",1],["p",4.694,5.306,"I",1]], tx:[[3,"D"],[4.694,"H"]], ty:[[7,"C"],[5.306,"B"],[4,"A"]] } });

/* ---------- TYPE PROF ---------- */
calc("p1", "P|Décision en concurrence parfaite", "cpp", 12,
 `<p>Un maraîcher en concurrence parfaite a un coût fixe de 30 €. Ses coûts variables totaux :</p>${tb("#Q (caisses)|1|2|3|4|5|6|7","CVT (€)|20|34|45|60|80|108|147")}`,
 [["Le prix est de 28 € la caisse. Quantité et profit ?", [["Q*",6],["Profit (€)",30]], `<p>Cm : 20, 14, 11, 15, 20, <b>28</b>, 39. P = 28 → <b>Q* = 6</b>. π = 168 − (30 + 108) = <b>30</b>.</p>`],
  ["Le prix tombe à 16 €. Quantité et profit à court terme ?", [["Q*",4],["Profit (€, avec signe)",-26]], `Cm(4) = 15 ≤ 16 et Cm(5) = 20 &gt; 16 → Q = 4. CVM = 60/4 = 15 ≤ 16 : elle produit. π = 64 − 90 = <b>− 26</b>, mieux que − 30.`],
  ["Quel est le prix de fermeture à court terme ? Et en dessous de quel prix quitte-t-elle le marché à long terme, avec ces coûts ?", [["Min CVM (€)",15],["Min CMT (€)",22]], `CVM : 20, 17, <b>15</b>, 15, 16, 18, 21. CMT : 50 ; 32 ; 25 ; 22,5 ; <b>22</b> ; 23 ; 25,3.`]],
 "Deux prix à connaître : Min CVM (fermer à court terme) et Min CMT (partir à long terme).");

qcm("p2", "P|Offre de l’industrie", "cpp",
 `50 entreprises identiques offrent chacune 20 unités à 8 € et 30 unités à 10 €. Que vaut l’offre du secteur à 10 € ?`,
 ["2.500 unités","1.000 unités","500 unités","1.500 unités"], 3,
 `Addition <b>horizontale</b> : à prix donné, on additionne les quantités. 50 × 30 = <b>1.500</b>.`,
 ["C’est 50 × (20 + 30) : on n’additionne pas deux prix différents.","C’est l’offre à 8 €.","C’est la hausse entre 8 et 10 €.","Bonne réponse."],
 "Offre du secteur : même prix, somme des quantités.");

qcm("p3", "P|Prix de long terme", "lt",
 `Toutes les firmes ont un Min CMLT de 12 €. Une hausse de la demande porte le prix à 15 €. Les coûts ne dépendent pas de la taille du secteur. Quel est le prix à long terme ?`,
 ["15 €","12 €","13,50 €","27 €"], 1,
 `15 &gt; 12 : surprofits, des firmes entrent, l’offre augmente et le prix redescend à <b>12 €</b>. Coûts externes constants : l’offre de long terme est horizontale.`,
 ["C’est le prix de court terme.","Bonne réponse.","Le prix ne s’arrête pas à mi-chemin : tant qu’il reste un profit, on entre.","Aucun raisonnement n’y mène."],
 "Long terme, coûts identiques : P = Min CMLT. Point.", { graph:G5.o1 });

qcm("p4", "P|Offre de long terme", "lt",
 `Quand le secteur grandit, la main-d’œuvre qualifiée devient rare et plus chère pour toutes les firmes. L’offre de long terme du secteur est alors :`,
 ["horizontale","verticale","croissante","décroissante"], 2,
 `Le CMLT de chaque firme monte : ce sont des <b>déséconomies d’échelle externes</b>. Le nouveau prix de long terme est plus élevé : pente positive.`,
 ["Il faudrait des coûts inchangés.","Aucun cas du cours ne donne une offre verticale.","Bonne réponse.","Il faudrait des économies externes."],
 "Externes = elles viennent de la taille du secteur, pas de la firme.", { graph:G5.o2 });

qcm("p5", "P|Coûts différents", "lt",
 `Sur un marché en concurrence parfaite, une firme a des coûts nettement plus bas que les autres. À long terme, son profit est :`,
 ["positif","nul","négatif","impossible à situer"], 0,
 `Le prix s’établit au coût moyen minimum de la firme la moins efficiente encore présente. La firme efficace vend à ce prix avec un coût plus bas : son profit reste <b>positif</b>.`,
 ["Bonne réponse.","Vrai seulement si toutes ont les mêmes coûts.","Elle quitterait le marché.","On peut : P &gt; CMLT pour elle."],
 "« Profit nul à long terme » suppose des coûts identiques. Vérifie que l’énoncé le dit.");

calc("p6", "P|Monopole chiffré", "mon bie", 15,
 `Un monopoleur fait face à la demande P = 100 − 2Q, donc Rm = 100 − 4Q. Son coût marginal est constant et vaut 20 €. Son coût fixe total est de 500 €.`,
 [["Quantité, prix et profit ?", [["Q*",20],["P* (€)",60],["Profit (€)",300]], `100 − 4Q = 20 → <b>Q* = 20</b>. P = 100 − 40 = <b>60</b>. π = 60 × 20 − 20 × 20 − 500 = <b>300</b>.`],
  ["Quantité à l’optimum social et perte sèche ?", [["Q sociale",40],["Perte sèche (€)",400]], `P = Cm : 100 − 2Q = 20 → <b>Q = 40</b>. Triangle : base 40 − 20 = 20, hauteur 60 − 20 = 40 → 20 × 40 / 2 = <b>400</b>.`],
  ["Le coût fixe passe à 700 €. Nouveau prix et nouveau profit ?", [["P* (€)",60],["Profit (€)",100]], `Rm et Cm ne bougent pas : P reste à <b>60 €</b>. Le profit perd 200 : <b>100</b>.`]],
 "Droite de demande P = a − bQ : Rm = a − 2bQ, même intercept, pente double.",
 { graph:{ xy:1, x:[0,52], y:[0,110], xl:"Q", yl:"€", items:[["a","f3",[[20,60],[40,20],[20,20]]],["l","D","D",[[0,100],[49,2]]],["l","O","Rm",[[0,100],[25,0]]],["l","R","Cm",[[0,20],[50,20]]],["p",20,60,"",1],["p",40,20,"",1]], tx:[[20,"20"],[40,"40"]], ty:[[60,"60"],[20,"20"]] } });

qcm("p7", "P|Prix limite", "bar mon",
 `Le profit d’un monopoleur est maximal à 25 €. Le coût moyen minimum d’un entrant potentiel est de 21 €. Les barrières ne sont pas totales. Que dit la stratégie du prix limite ?`,
 ["Garder un prix de 25 €","Monter au-dessus de 25 €","Ne pas dépasser 21 €","Vendre sous son propre coût"], 2,
 `Le prix limite est le Min CM de l’<b>entrant</b> : 21 €. À ce prix ou en dessous, l’entrant ne peut faire aucun profit. Le monopoleur renonce à un peu de profit aujourd’hui pour protéger ceux de demain.`,
 ["À 25 €, l’entrant ferait un profit.","Il attirerait encore plus de concurrents.","Bonne réponse.","Inutile : il suffit de passer sous le coût de l’entrant."],
 "Prix limite : on regarde le coût moyen de l’autre, pas le sien.", { graph:G5.lim });

qcm("p8", "P|Barrières à l’entrée", "bar",
 `Tout le monde utilise le même format de fichier, ce qui rend l’arrivée d’un concurrent très difficile. De quelle barrière s’agit-il ?`,
 ["Un effet de réseau","Une économie de variété","Une protection légale","Un monopole naturel"], 0,
 `Un produit devenu <b>standard</b> vaut parce que les autres l’utilisent. C’est l’exemple du PDF dans ton cours.`,
 ["Bonne réponse.","Produire une large gamme pour partager des coûts.","Brevets et licences.","Une seule firme peut couvrir ses coûts sur ce marché."],
 "Réseau : la valeur vient du nombre d’utilisateurs.");

qcm("p9", "P|Monopole et élasticité", "mon",
 `Un monopoleur constate qu’à son prix actuel, |ε| = 0,7. Que devrait-il faire ?`,
 ["Baisser son prix","Garder son prix","Fermer son usine","Augmenter son prix"], 3,
 `Zone inélastique : Rm &lt; 0. En vendant moins et plus cher, sa recette augmente et ses coûts baissent : le profit monte à coup sûr. Il remonte jusqu’à la zone où |ε| &gt; 1.`,
 ["Sa recette baisserait et ses coûts monteraient.","Il n’est pas à l’optimum : Rm &lt; 0 &lt; Cm.","Rien ne le justifie.","Bonne réponse."],
 "Optimum : Rm = Cm &gt; 0, donc |ε| &gt; 1.");

qcm("p10", "P|Structures de marché", "str",
 `Une ville compte des centaines de restaurants. Chacun a sa carte, son décor, ses prix, et il est facile d’ouvrir un établissement. Quelle est la structure de marché ?`,
 ["L’oligopole","La concurrence monopolistique","Le monopole","La concurrence pure et parfaite"], 1,
 `Beaucoup de firmes + entrée libre + produit <b>différencié</b> = concurrence monopolistique.`,
 ["Il faudrait peu de firmes et une entrée restreinte.","Bonne réponse.","Il faudrait une seule firme.","Le produit devrait être homogène."],
 "Trois questions : combien de firmes ? entrée libre ? produit identique ?");

qcm("p11", "P|Perte sèche", "bie mon",
 `Pourquoi le monopole crée-t-il une perte sèche de bien-être ?`,
 ["Son profit est trop élevé","Ses coûts fixes sont trop élevés","Des échanges utiles n’ont pas lieu","La demande devient horizontale"], 2,
 `Entre Qm et Qcp, des consommateurs sont prêts à payer plus que le Cm : BmS &gt; CmS. Ces unités ne sont pas produites. Leur surplus est perdu pour tout le monde.`,
 ["Le profit est un <b>transfert</b> du consommateur au producteur, pas une perte.","Sans lien avec le triangle.","Bonne réponse.","C’est la concurrence parfaite."],
 "Perte sèche = triangle entre D et Cm, de Qm à Qcp.", { graph:G5.sec });

qcm("p12", "P|Hypothèses", "cpp lt",
 `Laquelle des hypothèses de la concurrence parfaite ne joue qu’à long terme ?`,
 ["La libre entrée et sortie","L’atomicité des agents","L’homogénéité du produit","L’information parfaite"], 0,
 `À court terme, le capital est fixe : le nombre d’entreprises est donné. L’entrée et la sortie ne sont possibles qu’à long terme. C’est ce qui ramène les profits à zéro.`,
 ["Bonne réponse.","Elle explique la demande horizontale, dès le court terme.","Vraie à tout horizon.","Vraie à tout horizon."],
 "Les 4 hypothèses : atomicité, libre entrée, homogénéité, information.");

calc("p13", "P|De la concurrence au monopole", "bie mon", 12,
 `La demande d’un secteur est P = 120 − Q. La somme horizontale des coûts marginaux donne Cm = Q. Une société rachète toutes les firmes, sans changer les coûts.`,
 [["Prix et quantité en concurrence parfaite ?", [["Pcp",60],["Qcp",60]], `Offre = Cm : 120 − Q = Q → <b>Q = 60</b>, <b>P = 60</b>.`],
  ["Prix et quantité en monopole ?", [["Pm",80],["Qm",40]], `Rm = 120 − 2Q = Q → <b>Q = 40</b>, <b>P = 80</b>.`],
  ["Perte sèche ?", [["Perte sèche",400]], `En Qm : P = 80, Cm = 40. Triangle : (80 − 40) × (60 − 40) / 2 = <b>400</b>.`]],
 "Mêmes coûts : le monopole vend moins et plus cher.");

qcm("p14", "P|Avantage du monopole", "bie",
 `À quelle condition un monopole peut-il vendre moins cher qu’un marché en concurrence parfaite ?`,
 ["Si la demande est verticale","Si son coût marginal est bien plus bas","Si ses coûts fixes sont bien plus élevés","Si son prix est égal à sa recette marginale"], 1,
 `Grâce à de très fortes économies d’échelle, son Cm peut couper Rm <b>sous le point x</b>, la recette marginale à la quantité concurrentielle. Il produit alors plus et vend moins cher.`,
 ["Il pourrait au contraire monter son prix.","Bonne réponse.","Le coût fixe ne change ni P ni Q.","En monopole, P &gt; Rm."],
 "Un petit avantage de coût ne suffit pas : il faut passer sous x.", { graph:G5.bas });

qcm("p15", "P|Monopole naturel", "bar",
 `Deux firmes qui se partageraient ce marché feraient chacune des pertes, alors qu’une firme seule fait un profit. On parle de :`,
 ["cartel","prix limite","concurrence monopolistique","monopole naturel"], 3,
 `La demande partagée en deux passe <b>sous le CMLT</b> partout : les économies d’échelle sont trop fortes pour la taille du marché.`,
 ["Un cartel réunit plusieurs firmes qui s’entendent.","C’est une stratégie, pas une structure.","Beaucoup de firmes, ici impossible.","Bonne réponse."],
 "Monopole naturel = économies d’échelle énormes face à un petit marché.", { graph:G5.nat });

/* ---------- SYNTHÈSE ---------- */
syn("1. Les 4 structures de marché", [
 ["Le tableau à connaître par cœur",1,`${tb("Structure|Nombre de firmes|Entrée|Produit|Demande adressée à la firme","Concurrence parfaite|très grand|libre|homogène|horizontale, preneuse de prix","Concurrence monopolistique|grand|libre|hétérogène|plutôt horizontale, un certain contrôle","Oligopole|petit|restreinte|homogène ou hétérogène|coudée, contrôle important","Monopole|une seule|restreinte ou bloquée|unique|plutôt verticale, contrôle très important")}<p>Facilité d’entrée + nature du produit → nombre de firmes → pouvoir de marché → prix et profits.</p>`] ]);
syn("2. La concurrence pure et parfaite", [
 ["Les 4 hypothèses",1,`<ol><li><b>Atomicité</b> : beaucoup de petites entreprises, sans influence sur le prix.</li><li><b>Liberté d’entrée et de sortie</b> (long terme).</li><li><b>Homogénéité</b> du produit.</li><li><b>Information parfaite</b> des deux côtés.</li></ol><p>Rarement réunies : c’est un cadre de référence.</p>`],
 ["Équilibre de court terme",1,`<p>Demande horizontale : P = RM = Rm. Donc <b>P = Cm</b> → Qe. π = (P − CM) × Qe, positif, nul ou négatif. Le nombre de firmes est fixe.</p>`,[G5.ct]],
 ["Produire à perte ou fermer",1,`<p>P ≥ CVM : elle produit, même à perte. P &lt; Min CVM : Q = 0. Le <b>prix de fermeture Pf = Min CVM</b>.</p>`,[G5.perte]],
 ["Courbe d’offre de court terme",1,`<p><b>Entreprise</b> : le Cm au-dessus de Min CVM ; Q = 0 en dessous. La courbe est discontinue en Pf.</p><p><b>Industrie</b> : addition horizontale des offres individuelles.</p>`,[G5.off]],
 ["Équilibre de long terme",1,`<p>Profits &gt; 0 → entrées → O ↑ → P ↓. Profits &lt; 0 → sorties → O ↓ → P ↑. Équilibre : <b>P = Rm = RM = Cm = Min CMLT</b>, profit nul.</p>`,[G5.ltI,G5.ltE]],
 ["Si les coûts diffèrent",1,`<p>La firme la moins efficiente encore présente fait un profit nul. Les plus efficientes gardent un <b>profit positif</b>, même à long terme.</p>`],
 ["Offre de long terme de l’industrie : 3 cas",1,`<p>Après une hausse de D : a → b à court terme, puis b → c à long terme.</p>${tb("Taille du secteur ↑|CMLT de chaque firme|Prix|Offre LT","rien de changé|inchangé|Pc = Pa|horizontale","déséconomies externes|monte|Pc &gt; Pa|croissante","économies externes|baisse|Pc &lt; Pa|décroissante")}`,[G5.o1,G5.o2,G5.o3]],
 ["Avantages et désavantages",0,`<p><b>Avantages</b> : P = Cm, donc optimum social (sans externalité) ; production au Min CMLT ; prix les plus bas ; efficacité imposée ; souveraineté du consommateur.</p><p><b>Désavantages</b> : pas de répartition équitable ; externalités ignorées ; peu de moyens et d’incitants pour innover ; produits non différenciés.</p>`] ]);
syn("3. Le monopole", [
 ["Définition et pouvoir",0,`<p>Une seule entreprise sur le marché. Son pouvoir dépend des <b>substituts</b> et de la façon de définir le marché (produit, territoire).</p>`],
 ["Les barrières à l’entrée",1,`<ul><li>Économies d’échelle très importantes (monopole naturel)</li><li>Effets de réseau (standard)</li><li>Économies de variété</li><li>Identité du produit et fidélité à la marque</li><li>Coûts inférieurs de l’entreprise établie</li><li>Contrôle des facteurs de production clés</li><li>Contrôle des réseaux de distribution</li><li>Protection légale (brevets, licences)</li><li>Menace de fusion ou d’acquisition</li><li>Stratégies agressives (guerre des prix, publicité)</li></ul>`],
 ["Le monopole naturel",1,`<p>Deux firmes se partageant la demande auraient chacune P &lt; CMLT. Une seule peut faire un profit, entre a et b.</p>`,[G5.nat]],
 ["Le prix limite",1,`<p>Prix maximum que le monopoleur peut fixer sans attirer d’entrant : <b>Min CM de l’entrant potentiel</b>. Il peut être inférieur au prix qui maximise le profit actuel.</p>`,[G5.lim]],
 ["Équilibre",1,`<ol><li>Rm = Cm → Q*.</li><li>Report sur la demande → P*.</li><li>π = (P* − CM) × Q*.</li></ol><p>Il choisit le prix <b>ou</b> la quantité, jamais les deux. Les profits durent à long terme grâce aux barrières.</p>`,[G5.mono]],
 ["Jamais dans la zone inélastique",1,`<p>À l’optimum Rm = Cm &gt; 0. Or Rm &lt; 0 si |ε| &lt; 1. Donc <b>|ε| &gt; 1 à l’optimum</b>.</p><p>Moins de substituts → demande plus verticale → écart P − Cm plus grand → profit plus élevé.</p>`],
 ["Inconvénients : la perte sèche",1,`<p>À coûts égaux : Pm &gt; Pcp et Qm &lt; Qcp. Entre Qm et Qcp, BmS &gt; CmS mais l’échange n’a pas lieu : <b>perte sèche</b>.</p><p>Autres inconvénients : moins d’incitation à l’efficacité, distribution inéquitable, peu de variété, lobbying.</p>`,[G5.sec]],
 ["Avantages possibles",0,`<ul><li>Cm beaucoup plus bas (économies d’échelle) : P plus bas et Q plus élevée si Cm coupe Rm sous x.</li><li>Moyens d’investir en R&amp;D, incitation à créer de nouveaux monopoles.</li><li>Risque d’être racheté si inefficace.</li></ul>`,[G5.bas]] ]);

_c.EXAMS = [
 { s:"Janvier 2026", on:"1 QCM sur 10", pts:"0,6", d:"si les 10 QCM (6 points) ont le même poids. La perte sèche du monopole valait aussi des points dans la théorie du chapitre 6.", v:.6 },
 { s:"Août 2025", on:"une proposition de QCM", pts:"0", d:"« À l’optimum d’une faiseuse de prix, P > Cm » dans le QCM 1.3, classé au chapitre 4.", v:0 } ];
_c.PATTERNS = [
 { t:"Reconnaître la structure de marché", n:"Janvier 2026", d:"Une erreur glissée dans une ligne du tableau : nombre de firmes, entrée, produit ou élasticité.", ex:["m5-a26-9","m5-p10"] },
 { t:"Un cartel qui se comporte comme un monopole", n:"Août 2010, puis théorie de janvier 2026", d:"Rm = Cm pour le cartel, P = Cm pour l’optimum social, partage des profits.", ex:["m5-a10-app"] },
 { t:"L’équilibre de long terme et l’offre du secteur", n:"1999, 2012, syllabus", d:"Entrée et sortie de firmes, prix égal au Min CMLT, trois formes d’offre.", ex:["m5-a12-th","m5-a99-th","m5-s-a2"] },
 { t:"Le prix de fermeture", n:"Syllabus", d:"Min CVM, combiné avec un petit calcul de moyenne.", ex:["m5-t2","m5-s4","m5-s7"] },
 { t:"Quelle courbe bouge ?", n:"Syllabus", d:"Une hausse de coût fixe ne touche que CM. Il faut commenter les quatre courbes.", ex:["m5-t-a2","m5-p6"] } ];
_c.TRAPS = [
 ["Hypothèses","« Profit nul à long terme » en monopole","Non : les barrières maintiennent le profit."],
 ["Hypothèses","« Profit nul à long terme » avec des coûts différents","Seule la firme la moins efficiente est à zéro."],
 ["Calcul","Appliquer P = Cm au monopole","Monopole : Rm = Cm. P = Cm donne l’optimum social."],
 ["Graphique","Lire le prix du monopole au croisement Rm et Cm","Remonte jusqu’à la demande."],
 ["Vocabulaire","L’offre = le Cm","Seulement au-dessus de Min CVM."],
 ["Vocabulaire","Oligopole et concurrence monopolistique inversés","Oligopole = peu de firmes. Le mot « monopolistique » ne veut pas dire « une seule »."],
 ["Calcul","CMT confondu avec CVM au prix de fermeture","CMT = Pf + CFM."],
 ["Unités","Recette par milliard d’appels, en millions d’euros","Garde les unités de l’énoncé jusqu’au bout."],
 ["Raisonnement","Compter le profit du monopole dans la perte sèche","Le profit est un transfert. La perte sèche est le triangle."],
 ["Raisonnement","Hausse du coût fixe = hausse du prix","Rm et Cm ne bougent pas, P* non plus."] ];
_c.FORMULAS = [
 ["Équilibre en concurrence parfaite","P = Rm = RM = Cm","Si P ≥ CVM (court terme) ou CMLT (long terme)"],
 ["Prix de fermeture","Pf = Min CVM","Court terme"],
 ["Offre de l’entreprise, court terme","Cm si P ≥ Min CVM, sinon Q = 0",""],
 ["Offre de l’industrie","Somme des quantités à prix donné","Addition horizontale"],
 ["Équilibre de long terme","P = Cm = Min CMLT","Coûts identiques, profit nul"],
 ["Équilibre du monopole","Rm = Cm, puis P sur la demande","|ε| > 1"],
 ["Rm d’une demande linéaire","P = a − bQ ⇒ Rm = a − 2bQ","Même intercept, pente double"],
 ["Profit","(P − CM) × Q",""],
 ["Optimum social","P = Cm","BmS = CmS, sans externalité"],
 ["Perte sèche","(Pm − Cm(Qm)) × (Qcp − Qm) / 2","Triangle, courbes droites"],
 ["Prix limite","PL = Min CM de l’entrant potentiel","Barrières incomplètes"] ];
_c.COMPARE = [
 { t:"Concurrence parfaite et monopole", h:["","Concurrence parfaite","Monopole"], r:[["Prix","P = Cm","P > Cm"],["Rm","= P","< P"],["Profit à long terme","nul (coûts identiques)","positif possible"],["Quantité, à coûts égaux","plus élevée","plus faible"],["Optimum social","oui, sans externalité","non, perte sèche"],["Courbe d’offre","Cm au-dessus de Min CVM","choisit un point sur la demande"]] },
 { t:"Court terme et long terme en concurrence parfaite", h:["","Court terme","Long terme"], r:[["Nombre de firmes","fixe","variable"],["Profit","> 0, = 0 ou < 0","= 0 (coûts identiques)"],["Condition","P ≥ CVM","P ≥ CMLT"]] },
 { t:"Que signifie chaque croisement ? (monopole)", h:["Croisement","Signification"], r:[["Rm et Cm","profit maximal"],["Rm et l’axe","recette totale maximale"],["D et Cm","optimum social"],["D et CM","profit nul"],["Cm et CM","coût moyen minimal"]] } ];
_c.REFLEXES = ["Rm = Cm partout ; P = Cm seulement en concurrence parfaite.","Monopole : Q sur Rm = Cm, P sur la demande.","Long terme en concurrence parfaite : P = Min CMLT.","Fermeture : Min CVM.","Le monopole ne produit jamais là où |ε| < 1.","Perte sèche : triangle entre D et Cm, de Qm à Qcp.","Coût fixe qui monte : seul CM bouge."];
_c.CARDS = [
 ["Les 4 structures de marché, de la plus à la moins concurrentielle ?","Concurrence parfaite, concurrence monopolistique, oligopole, monopole."],
 ["Les 4 hypothèses de la concurrence parfaite ?","Atomicité, libre entrée et sortie, homogénéité, information parfaite."],
 ["Pourquoi P = Rm en concurrence parfaite ?","La firme est preneuse de prix : chaque unité de plus se vend au même prix."],
 ["Qu’est-ce que le prix de fermeture ?","Min CVM : sous ce prix, la firme produit 0 à court terme."],
 ["Courbe d’offre de court terme de l’entreprise ?","Le Cm au-dessus de Min CVM."],
 ["Comment obtenir l’offre de l’industrie ?","En additionnant horizontalement les offres individuelles."],
 ["Équilibre de long terme avec coûts identiques ?","P = Cm = Min CMLT, profit nul."],
 ["Quand l’offre de long terme du secteur est-elle décroissante ?","Avec des économies d’échelle externes."],
 ["Quand un profit persiste-t-il à long terme en concurrence parfaite ?","Quand la firme a des coûts plus bas que les autres."],
 ["Définis un monopole naturel.","Deux firmes se partageant la demande feraient chacune des pertes, une seule peut faire un profit."],
 ["Définis le prix limite.","Le Min CM de l’entrant potentiel : prix maximal qui n’attire pas de concurrent."],
 ["Cite 5 barrières à l’entrée.","Économies d’échelle, effets de réseau, brevets, contrôle des facteurs ou de la distribution, fidélité à la marque…"],
 ["Pourquoi un monopoleur ne produit-il pas là où |ε| < 1 ?","Rm y est négative, alors que Rm = Cm > 0 à l’optimum."],
 ["Qu’est-ce que la perte sèche du monopole ?","Le surplus des échanges entre Qm et Qcp, où BmS > CmS, qui n’ont pas lieu."],
 ["Quand le monopole vend-il moins cher que la concurrence ?","Quand son Cm est si bas qu’il coupe Rm sous le point x."],
 ["Rm si P = 100 − 2Q ?","100 − 4Q."] ];
