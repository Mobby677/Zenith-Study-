/* ===== MICRO, CHAPITRE 4 ===== */
chapter({ id:"m4", course:"micro", n:"4", t:"Les fondements de l’offre de biens et de services",
  themes:{ pro:"Productivité et rendements", cou:"Coûts à court terme", ech:"Long terme et échelle", rec:"Recettes", max:"Maximisation du profit", fer:"Condition de fermeture" },
  prof:{
    intro:"Peu de points directs dans les deux derniers examens, mais c’est la boîte à outils des chapitres 5 et 6 : Cm, Rm, CM et RM reviennent dans la théorie sur le cartel de janvier 2026 (8 points). Dans les annales plus anciennes, l’application « combien produire, avec un tableau » tombait presque chaque année.",
    base:"Base : examens de janvier 2026 et août 2025, plus les annales reprises dans ton syllabus (1998 à 2012).",
    absent:"Combinaison optimale des facteurs, types d’économies d’échelle, économies externes, liens productivité-coûts : au programme, pas vus dans tes annales. Les questions Type Prof les couvrent." } });

const G4 = {
 prod:{ xy:1, t:"Production totale", x:[0,8.6], y:[0,48], xl:"Qv", yl:"Q", grid:[1,10], items:[["s","D","Q",[[0,0],[1,3],[2,10],[3,24],[4,36],[5,40],[6,42],[7,42],[8,40]]],["p",3,24,"b"],["p",7,42,"d"]] },
 pm:{ xy:1, t:"Productivité moyenne et marginale", x:[0,8.6], y:[-4,16], xl:"Qv", yl:"PM, Pm", grid:[1,4], items:[["s","D","PM",[[1,3],[2,5],[3,8],[4,9],[5,8],[6,7],[7,6],[8,5]]],["s","O","Pm",[[.5,3],[1.5,7],[2.5,14],[3.5,12],[4.5,4],[5.5,2],[6.5,0],[7.5,-2]]],["p",4,9,"c"]] },
 cu:{ xy:1, t:"Firme X : coûts moyens et coût marginal", x:[0,7.6], y:[0,34], xl:"Q", yl:"€", grid:[1,5], items:[["s","M","CFM",[[1,12],[2,6],[3,4],[4,3],[5,2.4],[6,2],[7,1.7]]],["s","G","CVM",[[1,10],[2,8],[3,7],[4,7],[5,8],[6,10],[7,13]]],["s","D","CMT",[[1,22],[2,14],[3,11],[4,10],[5,10.4],[6,12],[7,14.7]]],["s","O","Cm",[[.5,10],[1.5,6],[2.5,5],[3.5,7],[4.5,12],[5.5,20],[6.5,31]]]] },
 rmax:{ xy:1, t:"Faiseuse de prix : RM et Rm", x:[0,8], y:[-5,10], xl:"Q", yl:"€", grid:[1,2], items:[["l","D","RM = D",[[0,9],[8,1]]],["l","O","Rm",[[0,9],[7,-5]]],["p",4.5,4.5,"|ε| = 1"],["p",4.5,0,"Rm = 0"]] },
 rt:{ xy:1, t:"Recette totale", x:[0,8], y:[0,24], xl:"Q", yl:"€", grid:[1,5], items:[["s","D","RT",[[0,0],[1,8],[2,14],[3,18],[4,20],[4.5,20.25],[5,20],[6,18],[7,14]]],["p",4.5,20.25,"max : Rm = 0"]] },
 tot:{ xy:1, t:"Approche totale : l’écart RT − CT est maximal en Q* = 3", x:[0,6.4], y:[-8,32], xl:"Q", yl:"€", grid:[1,8], items:[["s","D","RT",[[0,0],[1,8],[2,14],[3,18],[4,20],[5,20],[6,18]]],["s","O","CT",[[0,6],[1,10],[2,12],[3,14],[4,18],[5,25],[5.6,31]]],["s","G","π",[[0,-6],[1,-2],[2,2],[3,4],[4,2],[5,-5]]],["p",3,4,"π* = 4",1]] },
 mar:{ xy:1, t:"Approche marginale : Rm = Cm, puis le rectangle", x:[0,6.4], y:[0,12], xl:"Q", yl:"€", grid:[1,2], items:[["a","f1",[[0,6],[3,6],[3,4.667],[0,4.667]]],["l","D","RM",[[0,9],[6,3]]],["l","O","Rm",[[0,9],[4.5,0]]],["s","R","Cm",[[1,3.2],[2,1.9],[3,3],[4,5.5],[5,9],[5.6,11.6]]],["s","G","CM",[[1,10],[2,6],[3,4.667],[4,4.5],[5,5],[6,6]]],["p",3,3,"e",1],["p",3,6,"a"],["p",3,4.667,"b"]] },
 perte:{ xy:1, t:"Perte en Q* : CMT > P, mais P > CVM : on produit à court terme", x:[0,10], y:[0,12], xl:"Q", yl:"€", items:[["a","f3",[[0,7.6],[5.4,7.6],[5.4,6],[0,6]]],["l","D","P = RM = Rm",[[0,6],[9,6]]],["s","R","Cm",[[1.4,4],[2.6,2.4],[4,3.4],[5.4,6],[6.8,10.8]]],["s","G","CMT",[[1.4,11.5],[2.6,9.2],[4,7.9],[5.4,7.6],[7,8.2],[8.4,9.8]]],["s","M","CVM",[[1.4,5.6],[2.6,4.5],[4,4.2],[5.4,4.6],[7,5.8],[8.4,7.6]]],["p",5.4,6,"",1]], tx:[[5.4,"Q*"]], ty:[[7.6,"CMT"],[6,"P"]] },
 cmlt:{ xy:1, t:"Coûts à long terme", x:[0,10], y:[0,10], xl:"Q", yl:"€", items:[["s","G","CMLT",[[.8,9],[2,5.8],[3.4,4.2],[5,3.8],[6.6,4.2],[8,5.8],[9,8]]],["s","R","CmLT",[[.8,5.6],[2,3],[3.2,2.4],[5,3.8],[6.4,6.4],[7.4,9.4]]],["t",1.6,1,"économies"],["t",5,1,"constants"],["t",8.4,1,"déséconomies"],["p",5,3.8,""]] }
};

/* ---------- ANNALES ---------- */
qcm("a26-8", "A|Janvier 2026|QCM 1.8|Corrigé officiel", "fer cou",
 `Un producteur produit 10 unités de bien. Le prix minimal auquel un producteur peut accepter de produire à court terme ces unités de biens, sachant que le coût fixe total est de 10.000 € et le coût variable total est de 10.000 euros pour produire cette quantité, est de :`,
 ["10 €","1.000 €","2.000 €","10.000 €"], 1,
 `À court terme, on produit si P ≥ CVM. CVM = CVT / Q = 10.000 / 10 = <b>1.000 €</b>. Le coût fixe est dû de toute façon.`,
 ["Aucun calcul n’y mène.","Bonne réponse : CVM = 1.000 €.","2.000 € = CMT : c’est le minimum à <b>long terme</b>.","10.000 € est un coût total, pas un prix unitaire."],
 "Prix minimal : CVM à court terme, CMT à long terme. Et toujours diviser par Q.");

qcm("a25-3", "A|Août 2025|QCM 1.3|Correctif fourni", "rec cou max",
 `Trouvez l’intrus :`,
 ["Le coût moyen total d’une entreprise est coupé en son minimum par le coût marginal","Les recettes du producteur comprennent des coûts fixes sur le court terme","Une entreprise peut produire à perte dans le court terme","À l’optimum d’une entreprise faiseuse de prix, le prix est plus élevé que le coût marginal"], 1,
 `Le correctif le dit : « ne pas confondre recettes = P × Q et coûts ». Une recette ne contient aucun coût.`,
 ["Vrai : Cm coupe CVM et CMT en leur minimum.","Bonne réponse, c’est l’affirmation fausse.","Vrai, si P ≥ CVM : la perte est plus petite que les coûts fixes.","Vrai : à l’optimum Rm = Cm, et Rm &lt; P pour une faiseuse de prix."],
 "Recette = P × Q. Coût = CF + CV. Profit = la différence. Ne mélange jamais.");

calc("a12-app", "A|Janvier 2012|Application « Cœur de glace »|Corrigé officiel du TP", "max cou rec fer", 35,
 `<p>Pâtissier, vous louez depuis le 1er janvier 2011 et jusqu’au 31 décembre 2013 une machine à 10.000 € par an. À partir du 1er janvier 2012, vous envisagez de vendre un nouveau gâteau, « Cœur de glace ». D’après l’étude de marché, 2.000 cœurs de glace peuvent être vendus par an à 32 € (les milliers sont vos unités). Le marché est saturé à partir de 4.000 cœurs et la demande est isoélastique, d’élasticité-prix valant 2 en valeur absolue.</p><p>Les matières nécessaires à 1.000 cœurs coûtent 10.000 €. Leur coût variable moyen est parfaitement inélastique par rapport à la production. La main-d’œuvre coûterait 24.000 € par an pour 2.000 cœurs, et l’élasticité du coût total de la main-d’œuvre à la production est unitaire. La machine permet au maximum 3.000 cœurs ; aucune autre machine n’est louable en 2012.</p>`,
 [["<b>a)</b> Produisez-vous en 2012 ? Combien ? Complète d’abord les prix, puis décide.", [["P pour 1 millier (€)",40],["P pour 3 milliers (€)",24],["CVM (€)",22],["Q* (cœurs)",2000],["Profit (€)",10000]],
   `<p><b>Prix.</b> Au départ de Q = 2, P = 32. De 2 à 1 : ΔQ = − 50 %, donc ΔP = − 50 / − 2 = + 25 % → 40. De 2 à 3 : + 50 % → − 25 % → 24.</p>${tb("Q (milliers)|P|CF|CV matières|CV ouvriers|CT|Cm|RT|Rm|π","0|60|10.000|0|0|10.000|–|0|–|− 10.000","1|40|10.000|10.000|12.000|32.000|22|40.000|40|8.000","<b>2</b>|32|10.000|20.000|24.000|54.000|22|64.000|24|<b>10.000</b>","3|24|10.000|30.000|36.000|76.000|22|72.000|8|− 4.000")}<p><b>Approche marginale</b> : Rm = 24 ≥ Cm = 22 à 2.000, puis 8 &lt; 22. <b>Q* = 2.000</b>.</p><p><b>Fermeture</b> (court terme, coût fixe) : P = 32 ≥ CVM = 22. On produit.</p>`],
  ["<b>b)</b> En 2014, associé à un pâtissier voisin, vos quantités vendables se réduisent de moitié à prix donné (raisonnez en demi-milliers). Les coûts des matières et de la main-d’œuvre baissent de 50 % à quantité donnée. Vous pouvez relouer une ou plusieurs machines à 10.000 €. Combien produisez-vous ?", [["Q* (cœurs)",1000],["Prix (€)",32],["CMT en Q* (€)",21],["Profit (€)",11000]],
   `${tb("Q (milliers)|P|RT|Rm|CV matières|CV ouvriers|CV machine|CT|Cm|π","0|60|0|–|0|0|0|0|–|0","0,5|40|20.000|40|2.500|3.000|10.000|15.500|31|4.500","<b>1</b>|32|32.000|24|5.000|6.000|10.000|21.000|11|<b>11.000</b>","1,5|24|36.000|8|7.500|9.000|10.000|26.500|11|9.500")}<p>Le bail est terminé : la machine devient un coût évitable, donc <b>long terme</b>. Condition : P ≥ CMT. 32 ≥ 21.000 / 1.000 = 21. <b>On produit 1.000 cœurs</b>.</p>`]],
 "Isoélastique : ΔP % = ΔQ % / ε, toujours depuis le point connu. Et repère si le coût fixe est encore dû : il décide entre court et long terme.");

calc("a99-app", "A|Janvier 1999|Application, bâtons de crème glacée|Corrigé officiel du syllabus", "max rec cou", 20,
 `Vous envisagez de produire et de vendre des milliers de bâtons de crème glacée à un prix variant entre 400 et 500 € par millier (multiples de 25 €). Pour un prix de 400 €, la demande est de 12.000 bâtons. Elle diminue de 1.000 bâtons chaque fois que le prix augmente de 25 €. Le coût variable moyen, constant, est de 150 € par millier, et le coût fixe total de 2.500 €.`,
 [["<b>a)</b> Quelle quantité positive envisagez-vous de produire ? À quel prix, pour quel profit ?", [["Q* (milliers)",11],["Prix (€ par millier)",425],["Profit (€)",525]],
   `${tb("P|Q|RT|Rm|CT|Cm|π","500|8|4.000|–|3.700|–|300","475|9|4.275|275|3.850|150|425","450|10|4.500|225|4.000|150|500","<b>425</b>|11|4.675|175|4.150|150|<b>525</b>","400|12|4.800|125|4.300|150|500")}<p>Rm ≥ Cm jusqu’à <b>11</b> (175 ≥ 150), puis 125 &lt; 150.</p>`],
  ["<b>b)</b> Allez-vous la produire ? Donne le CVM à comparer au prix.", [["CVM (€ par millier)",150]], `P = 425 &gt; CVM = <b>150</b> : oui à court terme. Le profit est même positif, donc oui aussi à long terme.`]],
 "« En reprenant les étapes » : 1) Rm = Cm, 2) condition moyenne (P et CVM ou CMT), 3) profit.");

calc("a04j-app", "A|Janvier 2004|Application QUIFONTOUT|Corrigé officiel du syllabus", "fer cou max", 25,
 `<p>L’entreprise sidérurgique QUIFONTOUT peut produire entre 0 et 4.000 tonnes d’acier, par multiples de mille tonnes. La recette marginale par millier de tonnes est constante et vaut 10.000 €. Le haut fourneau doit rester en activité (court terme) et coûte 30.500 € indépendamment du volume produit.</p><p>Il faut une équipe de 16 ouvriers pour les premières 1.000 tonnes. L’élasticité du nombre d’ouvriers par rapport aux tonnes à produire vaut 0,5 et un ouvrier coûte 500 €.</p>`,
 [["<b>a)</b> Combien d’ouvriers pour 2, 3 et 4 milliers de tonnes ? Quelle quantité à court terme, et quel profit ?", [["Ouvriers pour 2.000 t",24],["Ouvriers pour 3.000 t",30],["Ouvriers pour 4.000 t",35],["Q* à court terme (milliers de t)",4],["CVM en Q* (€)",4375],["Profit (€, avec signe)",-8000]],
   `<p>De 1 à 2 : + 100 % × 0,5 = + 50 % → 24. De 2 à 3 : + 50 % × 0,5 = + 25 % → 30. De 3 à 4 : + 33,3 % × 0,5 = + 16,7 % → 35.</p>${tb("Q|Ouvriers|CV|CF|CT|Cm|RT|π","0|0|0|30.500|30.500|–|0|− 30.500","1|16|8.000|30.500|38.500|8.000|10.000|− 28.500","2|24|12.000|30.500|42.500|4.000|20.000|− 22.500","3|30|15.000|30.500|45.500|3.000|30.000|− 15.500","<b>4</b>|35|17.500|30.500|48.000|2.500|40.000|<b>− 8.000</b>")}<p>Rm = 10.000 &gt; Cm partout : Q* = <b>4</b>. P = 10.000 ≥ CVM = 4.375 : on produit, car perdre 8.000 vaut mieux que perdre 30.500.</p>`],
  ["<b>b)</b> À long terme, elle peut arrêter le haut fourneau et ne plus payer son activité. Que produit-elle ?", [["Q à long terme (milliers de t)",0],["CMT en Q = 4 (€)",12000]],
   `CMT = 48.000 / 4 = <b>12.000</b> &gt; P = 10.000 : elle ferme, <b>Q = 0</b>.`]],
 "Perte ≠ fermeture. À court terme, compare la perte aux coûts fixes. S’il n’y a pas de point Rm = Cm, produis tant que Rm > Cm.");

calc("a04a-app", "A|Avril 2004|Application, œufs en chocolat|Corrigé officiel du syllabus, avec une coquille signalée", "max cou rec", 30,
 `<p>Vous vendez des œufs en chocolat, en milliers de kilos (vos unités), pour un maximum de 5.000 kilos. La production nécessite 20 machines, facteurs fixes, d’une valeur totale de 100.000 €. Un millier de kilos nécessite 30 personnes au salaire unitaire de 2.500 €. Le coût variable moyen est parfaitement inélastique par rapport à la production. Vous pouvez vendre 5 milliers de kilos à 100.000 € la tonne. La demande est linéaire, de pente ΔQd/ΔP = − 1.000 kilos / + 10.000 €.</p>`,
 [["<b>a)</b> Quelle quantité allez-vous produire, à quel prix et pour quel profit ? (milliers d’€)", [["Q* (tonnes)",4],["Prix (milliers d’€)",110],["Profit (milliers d’€)",40]],
   `<p>P = 150 − 10Q. CVM = 30 × 2,5 = 75. CF = 100.</p>${tb("Q|P|RT|Rm|CT|Cm|π","0|150|0|–|100|–|− 100","1|140|140|140|175|75|− 35","2|130|260|120|250|75|10","3|120|360|100|325|75|35","<b>4</b>|110|440|80|400|75|<b>40</b>","5|100|500|60|475|75|25")}<p>Rm = 80 ≥ 75, puis 60 &lt; 75 : <b>Q* = 4</b>. P = 110 ≥ CVM = 75.</p>`],
  ["<b>b)</b> À long terme, les 1.000 premiers kilos n’utilisent qu’une seule machine, et la partie du coût marginal liée aux machines est d’élasticité unitaire par rapport au volume. La partie liée à la main-d’œuvre ne change pas. Quelle est votre décision ?", [["Coût d’une machine (milliers d’€)",5],["Q* (tonnes)",3],["Profit (milliers d’€)",105]],
   `<p>Une machine = 100 / 20 = 5. Cm machines : 5, 10, 15, 20, 25 (élasticité 1 : proportionnel à Q). Cm total = 75 + cela.</p>${tb("Q|RT|Rm|Cm|CT|π","1|140|140|80|80|60","2|260|120|85|165|95","<b>3</b>|360|100|90|255|<b>105</b>","4|440|80|95|350|90","5|500|60|100|450|50")}<p>Rm = 100 ≥ 90, puis 80 &lt; 95 : <b>Q* = 3</b>. P = 120 ≥ CMT = 85.</p><p class="note">Le corrigé du syllabus écrit « Q* = 4 » dans l’approche marginale du b. Son propre tableau de profits donne bien 3 : c’est une coquille.</p>`]],
 "« CVM parfaitement inélastique » : CVM constant, donc Cm = CVM. « Cm d’élasticité unitaire » : Cm proportionnel à Q.");

calc("a02-app", "A|Janvier 2002|Application, lots de bics|Sans corrigé : résolue par moi", "max fer cou", 20,
 `Vous envisagez de produire un maximum de 5 lots de 1 million de bics, pour des écoles dont la demande est infiniment élastique. Vous vendez un lot 250.000 €. Dès que vous produisez une quantité non nulle, vous utilisez un montant fixe de 10 machines, payées chacune 25.000 €. Coût total des ouvriers = 2.500 × (nombre de lots)².`,
 [["<b>a)</b> Quelle quantité produisez-vous, et pour quel profit ?", [["Q* (lots)",5],["Cm du 5e lot (€)",22500],["Profit (€)",937500]],
   `${tb("Q|RT|Machines|Ouvriers|CT|Cm|π","1|250.000|250.000|2.500|252.500|2.500 (hors machines)|− 2.500","2|500.000|250.000|10.000|260.000|7.500|240.000","3|750.000|250.000|22.500|272.500|12.500|477.500","4|1.000.000|250.000|40.000|290.000|17.500|710.000","<b>5</b>|1.250.000|250.000|62.500|312.500|22.500|<b>937.500</b>")}<p>Demande infiniment élastique : preneuse de prix, Rm = P = 250.000. Rm &gt; Cm partout, on produit le maximum : <b>5 lots</b>.</p>`],
  ["<b>b)</b> Si vous pouviez dépasser 5 lots, jusqu’où iriez-vous ?", [["Q* (lots)",50]],
   `<p>Oui, car Rm = 250.000 dépasse largement le Cm du 6e lot, 2.500 × (36 − 25) = 27.500.</p><p>Cm du Q-ième lot = 2.500 × (2Q − 1). Tant que 2.500(2Q − 1) ≤ 250.000 → 2Q − 1 ≤ 100 → <b>Q* = 50</b>.</p>`],
  ["<b>c)</b> Et si les machines avaient coûté 125.000 € pièce ?", [["Profit en Q = 5 (€, avec signe)",-62500],["Q choisie (lots)",0]],
   `<p>Machines : 1.250.000 €. π(5) = 1.250.000 − 1.312.500 = <b>− 62.500</b>. Comme les machines ne sont payées que si l’on produit, ne rien produire donne 0 : <b>on ne produit pas</b>.</p>`]],
 "« Dès lors que vous produisez » : ce coût disparaît si Q = 0. On compare donc le profit à 0, comme à long terme.");

open("a11-th", "A|Juin 2011|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "max fer", 25,
 `Expliquez les 2 méthodes qu’une entreprise peut utiliser pour maximiser son profit. Illustrez chacune de ces méthodes avec les graphiques appropriés. Démontrez ensuite les conditions de fermeture de l’entreprise à court et à long terme.`,
 ["Approche totale : π(Q) = RT(Q) − CT(Q), choisir Q* où l’écart est maximal","Graphique 1 : RT, CT et π, avec le maximum de π en Q*","Approche marginale, étape 1 : Q* tel que Rm = Cm (produire tant que Rm ≥ Cm)","Approche marginale, étape 2 : π* = (RM − CM) × Q*, rectangle","Graphique 2 : RM, Rm, Cm, CM et le rectangle de profit","Fermeture CT : produire si RT − CVT − CFT ≥ − CFT ⇔ RT ≥ CVT ⇔ P ≥ CVM en Q*","Fermeture LT : plus de coûts fixes, produire si RT ≥ CT ⇔ P ≥ CMT en Q*"],
 `<p><b>Approche totale.</b> π = RT − CT, on choisit la quantité où l’écart entre les deux courbes est le plus grand.</p><p><b>Approche marginale.</b> 1) Tant que Rm &gt; Cm, une unité de plus augmente le profit ; au-delà de Rm = Cm, elle le réduit. 2) π* = (RM(Q*) − CM(Q*)) × Q*.</p><p><b>Court terme.</b> Fermer, c’est perdre CFT. On produit si la perte est moins grande : RT − CVT − CFT ≥ − CFT ⇔ RT ≥ CVT ⇔ <b>P ≥ CVM</b> en Q*.</p><p><b>Long terme.</b> Fermer rapporte 0. On produit si RT − CT ≥ 0 ⇔ <b>P ≥ CMT</b> en Q*.</p>`,
 "La démonstration part toujours de « profit si je produis ≥ profit si je ne produis pas ».", { graphs:[G4.tot,G4.mar,G4.perte] });

open("a10-th", "A|Janvier 2010|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "rec", 20,
 `Expliquez et représentez graphiquement les concepts de recette moyenne, recette totale et recette marginale selon que le prix du marché : 1) n’est pas influencé par les quantités produites ; 2) dépend des quantités produites.`,
 ["Définitions : RT = P × Q, RM = RT/Q = P, Rm = ΔRT/ΔQ","Cas 1, preneuse de prix : demande horizontale, P = RM = Rm","Cas 1 : RT est une droite croissante de pente P","Cas 2, faiseuse de prix : demande décroissante, RM = D","Cas 2 : Rm < RM, car il faut baisser le prix sur toutes les unités","Cas 2 : RT croît si |ε| > 1, est maximale si |ε| = 1 (Rm = 0), décroît si |ε| < 1","Graphiques des deux cas, axes nommés"],
 `<p>RT = P × Q ; RM = RT/Q = P ; Rm = ΔRT/ΔQ.</p><p><b>1) Preneuse de prix</b> (petite taille par rapport au marché). Elle vend ce qu’elle veut au prix du marché : D horizontale, <b>P = RM = Rm</b>, RT = droite croissante de pente P.</p><p><b>2) Faiseuse de prix</b> (part de marché importante). Pour vendre une unité de plus, elle baisse son prix sur toutes les unités : <b>Rm &lt; RM</b>. RT est concave :</p>${tb("Zone|Élasticité|Rm|RT","petites quantités||ε| &gt; 1|&gt; 0|croît","milieu||ε| = 1|= 0|maximale","grandes quantités||ε| &lt; 1|&lt; 0|décroît").replace(/<td><\/td><td>ε<\/td><td> /g, "<td>|ε| ")}`,
 "Preneuse : une seule droite horizontale pour tout. Faiseuse : Rm sous RM, et RT en cloche.", { graphs:[G4.rmax,G4.rt] });

open("a99-th", "A|Janvier 1999|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "cou ech", 20,
 `« Les courbes de coût moyen, à court terme et à long terme, présentent habituellement une forme en U ». En distinguant les deux périodes, justifiez en détail cette affirmation.`,
 ["Court terme : CMT = CFM + CVM","CFM décroît continuellement (coût fixe réparti sur plus d’unités)","CVM baisse puis monte : productivité moyenne croissante puis décroissante (rendements marginaux décroissants)","Au début les deux baissent ; ensuite la hausse du CVM l’emporte sur la baisse du CFM","Long terme : aucun coût fixe, tous les facteurs varient","Partie décroissante : économies d’échelle (spécialisation, indivisibilité, contenant…)","Partie croissante : déséconomies d’échelle (coordination, démotivation)"],
 `<p><b>Court terme.</b> CMT = CFM + CVM. Le CFM baisse toujours. Le CVM suit la productivité : il baisse tant que la productivité moyenne augmente, puis monte à cause de la <b>loi des rendements marginaux décroissants</b>. Le CMT baisse donc d’abord, puis remonte quand la hausse du CVM dépasse la baisse du CFM.</p><p><b>Long terme.</b> Tous les facteurs sont variables : ce ne sont plus les rendements marginaux mais les <b>rendements d’échelle</b> qui comptent. Économies d’échelle : le CMLT baisse. Zone constante. Déséconomies d’échelle : il remonte.</p>`,
 "Même forme, deux causes : rendements marginaux à court terme, rendements d’échelle à long terme.", { graphs:[G4.cu,G4.cmlt] });

open("a98-th", "A|Janvier 1998|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "cou max fer", 18,
 `Expliquez la relation existant entre coût moyen et coût marginal. Explicitez ensuite le processus de décision à long terme de la firme (vous ne devez pas expliciter comment les courbes de coût sont obtenues).`,
 ["Cm < CM : le CM baisse","Cm > CM : le CM monte","Cm = CM au minimum du CM","Décision LT, étape 1 : Q* tel que RmLT = CmLT","Étape 2 : vérifier P ≥ CMLT en Q*, sinon Q = 0","Pas de coûts fixes à long terme : jamais de production à perte","π* = (RM − CM) × Q*"],
 `<p>Une unité qui coûte moins que la moyenne fait baisser la moyenne ; une unité qui coûte plus la fait monter. Le Cm coupe donc le CM en son <b>minimum</b>. (Même logique que pour une moyenne de points.)</p><p><b>Décision à long terme.</b> 1) Q* tel que Rm = Cm. 2) Condition moyenne : si P ≥ CM en Q*, on produit Q* et π* = (P − CM) × Q* ≥ 0. Sinon on ferme, car sans coûts fixes, ne rien produire rapporte 0.</p>`,
 "Pense à ta moyenne : une note sous la moyenne la fait baisser, une note au-dessus la fait monter.", { graphs:[G4.cu,G4.cmlt] });

/* ---------- SYLLABUS ---------- */
const TP4 = "S|Syllabus de TP|", OF4 = "|Corrigé officiel du TP", OS4 = "|Corrigé officiel du syllabus";
qcm("t1", TP4 + "Ch. 4, QCM 1" + OF4, "max",
 `Vous considérez l’équilibre d’un producteur automobile selon l’approche marginale. Sa quantité produite y est positive. Suite à une augmentation du prix de l’essence et à une augmentation du salaire payé aux ouvriers, que constaterez-vous <b>certainement</b> au nouvel équilibre du producteur ?`,
 ["Une augmentation du coût marginal","Une réduction de la quantité produite","Une réduction de la recette marginale","Une augmentation de la quantité produite"], 1,
 `<ul><li>Essence plus chère : complémentaire de la voiture, demande ↓ → Rm se déplace vers le bas.</li><li>Salaires plus élevés : Cm se déplace vers le haut.</li></ul><p>Les deux réduisent Q*. Mais la valeur commune Rm = Cm au nouvel équilibre peut monter ou descendre.</p>`,
 ["La <b>courbe</b> monte, mais la valeur en Q*’ dépend de l’ampleur des deux déplacements.","Bonne réponse : les deux effets vont dans ce sens.","Même remarque : la courbe baisse, la valeur au nouvel équilibre est incertaine.","Impossible."],
 "« Certainement » : distingue le déplacement d’une courbe et la valeur au nouvel équilibre.");

qcm("t2", TP4 + "Ch. 4, QCM 2" + OF4, "fer",
 `Il est parfois intéressant pour une firme de produire à perte aussi longtemps que le prix est tel qu’il couvre :`,
 ["le coût variable moyen","le coût moyen total","le coût marginal fixe","le coût fixe moyen","le coût marginal de court terme"], 0,
 `À court terme, on produit à perte si P ≥ CVM : chaque unité rembourse alors une partie des coûts fixes.`,
 ["Bonne réponse.","Si P couvre le CMT, il n’y a plus de perte.","N’existe pas : un coût fixe ne varie pas à la marge.","Le coût fixe est dû de toute façon.","P = Cm sert à trouver Q*, pas à décider de fermer."],
 "Produire à perte : seulement à court terme, et seulement si P ≥ CVM.");

qcm("s1", TP4 + "Suppl. ch. 4, QCM 1" + OS4, "max",
 `Si la recette marginale est plus grande que le coût marginal, la règle de maximisation du profit implique que la firme :`,
 ["doit augmenter sa production","peut augmenter son prix de vente","doit diminuer sa production","peut réduire le prix auquel elle vend son produit","ne doit rien faire de ce qui précède"], 0,
 `Rm &gt; Cm : l’unité suivante rapporte plus qu’elle ne coûte. On augmente Q jusqu’à Rm = Cm.`,
 ["Bonne réponse.","Le prix découle de Q, ce n’est pas la règle.","Il faudrait Rm &lt; Cm.","Peut-être une conséquence pour une faiseuse de prix, mais ce n’est pas ce que dit la règle.","Si : elle doit produire plus."],
 "Rm &gt; Cm : produire plus. Rm &lt; Cm : produire moins.");

qcm("s2", TP4 + "Suppl. ch. 4, QCM 2" + OS4, "pro ech",
 `Lorsque la productivité marginale du facteur travail est croissante dans une entreprise donnée :`,
 ["les rendements d’échelle sont toujours croissants pour cette entreprise","les rendements d’échelle sont toujours décroissants pour cette entreprise","les rendements d’échelle sont d’abord croissants puis décroissants pour cette entreprise","les rendements d’échelle de cette entreprise sont toujours constants","on ne peut rien affirmer quant aux rendements d’échelle de cette entreprise"], 4,
 `Productivité marginale = <b>court terme</b>, un seul facteur varie. Rendements d’échelle = <b>long terme</b>, tous les facteurs varient ensemble. L’un ne dit rien de l’autre.`,
 ["Aucun lien automatique.","Aucun lien automatique.","Aucun lien automatique.","Aucun lien automatique.","Bonne réponse."],
 "« Marginal » = court terme. « D’échelle » = long terme.");

qcm("s3", TP4 + "Suppl. ch. 4, QCM 3" + OS4, "pro",
 `La loi de la productivité marginale décroissante fait référence :`,
 ["aux rendements d’échelle","à la production marginale d’un facteur variable","à la production marginale d’un facteur fixe","à la notion de substitution entre facteurs de production","à la production moyenne d’un facteur variable"], 1,
 `On ajoute des unités d’un facteur <b>variable</b> à une quantité donnée de facteurs fixes : au-delà d’un seuil, chaque unité ajoute moins que la précédente.`,
 ["Long terme, tous les facteurs varient.","Bonne réponse.","Un facteur fixe ne varie pas, il n’a pas de productivité marginale ici.","Sujet de la combinaison optimale.","La loi porte sur le <b>marginal</b>, pas sur la moyenne."],
 "Rendements marginaux : un facteur variable face à un facteur fixe.");

qcm("s4", TP4 + "Suppl. ch. 4, QCM 4" + OS4, "cou",
 `Si le coût marginal est plus élevé que le coût variable moyen lorsque l’output croît, alors :`,
 ["le coût moyen doit décroître","le coût fixe doit augmenter","le coût variable moyen doit décroître","le coût variable moyen doit croître","aucune de ces propositions n’est correcte"], 3,
 `Une unité plus chère que la moyenne fait monter la moyenne : Cm &gt; CVM → CVM ↑.`,
 ["Le CMT peut encore baisser : entre le minimum de CVM et celui de CMT, Cm est au-dessus de l’un et en dessous de l’autre.","Le coût fixe est constant.","Il faudrait Cm &lt; CVM.","Bonne réponse.","La d) est correcte."],
 "Marginal au-dessus de la moyenne : la moyenne monte.", { graph:G4.cu });

qcm("s5", TP4 + "Suppl. ch. 4, QCM 5" + OS4, "cou",
 `La connaissance du coût variable total et du coût fixe total pour différents niveaux de production permet de déterminer :`,
 ["le coût total moyen","le coût fixe moyen","le coût variable moyen","le coût marginal","tout ce qui précède"], 4,
 `CMT = (CVT + CFT)/Q, CFM = CFT/Q, CVM = CVT/Q, Cm = ΔCVT/ΔQ.`,
 ["Oui, mais pas seulement.","Oui, mais pas seulement.","Oui, mais pas seulement.","Oui, mais pas seulement.","Bonne réponse."],
 "CVT + CFT + Q suffisent pour reconstruire tout le tableau de coûts.");

qcm("s6", TP4 + "Suppl. ch. 4, QCM 6" + OS4, "fer",
 `Le prix unitaire minimal auquel le producteur peut accepter de produire à court terme 10 unités d’un bien, sachant que le coût fixe est de 10.000 € et le coût variable total est de 10.000 € pour produire cette quantité, est de :`,
 ["1.000 €","100 €","50 €","10.000 €","le prix du marché, quel qu’il soit"], 0,
 `CVM = 10.000 / 10 = <b>1.000 €</b>. La même question est tombée en janvier 2026.`,
 ["Bonne réponse.","Erreur de division.","Aucun calcul n’y mène.","C’est un coût total.","Sous 1.000 €, mieux vaut fermer."],
 "Cette question du syllabus a été reprise telle quelle à l’examen : refais-les toutes.");

qcm("s7", TP4 + "Suppl. ch. 4, QCM 7" + OS4, "rec",
 `Quelle proposition vous paraît-elle correcte ?`,
 ["La courbe de recette totale d’une entreprise en concurrence parfaite est d’abord croissante puis décroissante","La recette marginale d’un monopoleur se confond toujours avec sa courbe de demande","En concurrence parfaite, la recette marginale est toujours inférieure à la recette moyenne","Lorsque l’élasticité-prix de la demande d’un monopoleur est unitaire, sa recette marginale est nulle"], 3,
 `|ε| = 1 : prix et quantité varient du même pourcentage en sens contraire, RT ne bouge pas, donc Rm = 0 et RT est maximale.`,
 ["En concurrence parfaite, RT est une droite croissante.","C’est la recette <b>moyenne</b> qui se confond avec la demande.","En concurrence parfaite, Rm = RM = P.","Bonne réponse."],
 "|ε| = 1 ⇔ Rm = 0 ⇔ RT maximale.", { graphs:[G4.rmax,G4.rt] });

qcm("s8", TP4 + "Suppl. ch. 4, QCM 8" + OS4, "max",
 `Une entreprise qui peut vendre son produit sur le marché à prix constant et qui veut maximiser son profit, doit :`,
 ["vendre tout l’output qu’elle peut produire","produire et vendre la quantité d’output pour laquelle le coût marginal est minimum","ne jamais laisser le coût marginal s’égaliser au prix de vente du produit étant donné que, en ce point, le profit est nul","maintenir le coût marginal supérieur au prix de vente du produit","produire et vendre une quantité telle que le coût marginal soit égal au prix"], 4,
 `Prix constant : Rm = P. La règle Rm = Cm devient <b>P = Cm</b>.`,
 ["Au-delà de P = Cm, chaque unité fait perdre de l’argent.","Au minimum de Cm, P &gt; Cm : il faut produire plus.","Confusion entre profit <b>marginal</b> nul et profit total nul.","Ce serait produire trop.","Bonne réponse."],
 "En P = Cm, c’est le profit de la dernière unité qui est nul, pas le profit total.");

qcm("s9", TP4 + "Suppl. ch. 4, QCM 9" + OS4, "cou",
 `<p>Un producteur dispose de 2 techniques lui permettant de produire 20 biens. Quel va être le coût moyen total de production de ces 20 biens ?</p>${tb("Technique|Machines|Ouvriers|Coût des machines (€)|Coût des ouvriers (€)|Coût total (€)","A|8|8|?|?|49.600","B|7|9|21.000|?|?")}`,
 ["640 €","2.480 €","2.490 €","49.700 €"], 1,
 `<ol><li>Une machine : 21.000 / 7 = 3.000 €.</li><li>Technique A : machines 24.000, donc ouvriers 25.600, soit 3.200 € chacun.</li><li>Technique B : 21.000 + 9 × 3.200 = 49.800 €.</li><li>La moins chère est A : 49.600 / 20 = <b>2.480 €</b>.</li></ol>`,
 ["Aucun coût total ne correspond.","Bonne réponse.","C’est la technique B : 49.800 / 20.","C’est la moyenne des deux coûts <b>totaux</b>."],
 "Un producteur rationnel choisit la combinaison la moins chère, puis on divise par Q.");

open("s-a1", TP4 + "Suppl. ch. 4, application 1" + OS4, "cou", 5,
 `<p>Parmi les propositions suivantes, quelles sont celles qui sont fausses ?</p><ol type="a"><li>Le coût marginal est égal au coût moyen lorsque le coût moyen est à son minimum</li><li>Lorsque le coût moyen baisse, le coût marginal sera en dessous du coût moyen</li><li>Le coût marginal n’est pas affecté par un changement dans le prix des facteurs</li><li>Le coût marginal dépend en partie des coûts fixes</li></ol>`,
 ["a) Vrai","b) Vrai","c) Faux : le prix des facteurs se répercute sur le coût total, donc sur le Cm","d) Faux : le Cm ne reflète que le coût variable, les coûts fixes étant constants"],
 `<p>a et b vraies (Cm coupe CM en son minimum). <b>c et d fausses</b>.</p><p>Nuance pour c : si le facteur dont le prix change est <b>fixe</b> (le loyer), le Cm ne bouge pas. S’il est variable (salaire), il bouge.</p>`,
 "Cm = pente de CT = pente de CVT. Les coûts fixes n’y entrent jamais.");

calc("s-a2", TP4 + "Suppl. ch. 4, application 2" + OS4, "max", 8,
 `<p>Une firme peut vendre tout le volume qu’elle veut au prix de 130 €.</p>${tb("#Production|0|1|2|3|4|5|6|7|8|9|10","Coût total|100|250|360|440|510|590|690|810|950|1.110|1.290","Coût marginal|–|150|110|80|70|80|100|120|140|160|180")}`,
 [["Quelle production l’entreprise choisit-elle, et avec quel profit ?", [["Q*",7],["Profit (€)",100]],
   `<p>Rm = P = 130. Cm = Rm est franchi deux fois : à Q = 1 (Cm descend) et à Q = 7 (Cm monte). On retient la zone où le Cm est <b>croissant</b> : 120 ≤ 130 à 7, puis 140 &gt; 130.</p><p>π = 7 × 130 − 810 = <b>100</b>.</p>`]],
 "Si Rm et Cm se croisent deux fois, c’est le second croisement, avec Cm croissant, qui maximise le profit.");

open("s-a5", TP4 + "Suppl. ch. 4, application 5" + OS4, "fer", 8,
 `<p>Une firme a trouvé son niveau de production. Elle vérifie maintenant la condition moyenne :</p>${tb("Coût|€","Coût moyen à long terme|12","Coût fixe moyen à court terme|6","Coût variable moyen à court terme|11","Coût total moyen à court terme|17")}<p>Pour chacun des prix 18, 5, 7, 13 et 11,5 €, indiquez la décision de court terme et de long terme : profit, perte ou fermeture.</p>`,
 ["18 € : profit à CT, profit à LT","5 € : fermer à CT, fermer à LT","7 € : fermer à CT, fermer à LT","13 € : perte à CT, profit à LT","11,5 € : perte à CT, fermer à LT"],
 `${tb("Prix|Court terme|Long terme","18|profit (18 &gt; 17)|profit (18 &gt; 12)","13|perte (11 ≤ 13 &lt; 17)|profit (13 &gt; 12)","11,5|perte (11 ≤ 11,5 &lt; 17)|fermer (11,5 &lt; 12)","7|fermer (7 &lt; 11)|fermer","5|fermer|fermer")}<p>Le CFM (6 €) est un leurre : 7 &gt; 6 ne justifie rien.</p>`,
 "Court terme : compare à CVM, puis à CMT. Long terme : compare au seul CMLT.");

/* ---------- TYPE PROF ---------- */
calc("p1", "P|Productivités", "pro", 8,
 `<p>Un atelier de couture compte des machines en nombre fixe.</p>${tb("#Couturiers (Qv)|0|1|2|3|4|5|6","Vestes (Q)|0|4|12|24|32|35|35")}`,
 [["Productivité marginale du 3e et du 6e couturier ? Productivité moyenne avec 4 couturiers ?", [["Pm du 3e",12],["Pm du 6e",0],["PM avec 4",8]], `Pm(3) = 24 − 12 = <b>12</b>. Pm(6) = 35 − 35 = <b>0</b> : Q est maximale. PM(4) = 32 / 4 = <b>8</b>.`],
  ["À partir de quel couturier les rendements marginaux deviennent-ils décroissants ?", [["Rang du couturier",4]], `Pm : 4, 8, 12, <b>8</b>, 3, 0. Le 4e ajoute moins que le 3e. Attention : Q continue d’augmenter, c’est sa pente qui baisse.`]],
 "Rendements décroissants : Pm baisse. Production décroissante : Pm négative. Ce n’est pas la même chose.");

qcm("p2", "P|Cm et CMT", "cou",
 `Le coût moyen total vaut 15 €. L’unité suivante coûte 12 € à produire. Que devient le coût moyen total ?`,
 ["Il augmente","Il reste à 15 €","Il diminue","Il tombe à 12 €"], 2,
 `Cm (12) &lt; CMT (15) : l’unité ajoutée coûte moins que la moyenne, qui baisse un peu. Elle se place entre 12 et 15.`,
 ["Il faudrait Cm &gt; 15.","Il faudrait Cm = 15.","Bonne réponse.","C’est le coût de la dernière unité, pas la moyenne."],
 "La moyenne court toujours après le marginal, sans l’atteindre d’un coup.");

calc("p3", "P|Tableau de coûts", "cou", 10,
 `<p>Coût fixe total : 60 €. Coût variable total :</p>${tb("#Q|1|2|3|4|5|6","CVT (€)|20|36|48|64|90|126")}`,
 [["Calcule :", [["CMT pour Q = 4",31],["CVM pour Q = 3",16],["Cm de la 5e unité",26]], `CMT(4) = (60 + 64)/4 = <b>31</b>. CVM(3) = 48/3 = <b>16</b>. Cm(5) = 90 − 64 = <b>26</b>.`],
  ["Pour quelle quantité le CMT est-il minimal, et que vaut-il ?", [["Q",5],["CMT minimal (€)",30]], `CMT : 80 ; 48 ; 36 ; 31 ; <b>30</b> ; 31. Vérification : Cm(5) = 26 &lt; 30 et Cm(6) = 36 &gt; 30. Le Cm croise bien le CMT à cet endroit.`]],
 "Vérifie un minimum de CMT avec le Cm : en dessous avant, au-dessus après.");

qcm("p4", "P|Coût fixe moyen", "cou",
 `Une firme passe de 200 à 400 unités par mois. Que devient son coût fixe moyen ?`,
 ["Il est divisé par deux","Il double","Il reste constant","Il suit une courbe en U"], 0,
 `CFM = CFT/Q : le numérateur est constant, le dénominateur double. Le CFM décroît sans cesse et tend vers 0.`,
 ["Bonne réponse.","C’est l’inverse.","C’est le coût fixe <b>total</b> qui est constant.","La forme en U concerne CVM et CMT."],
 "CFT constant, CFM toujours décroissant.");

qcm("p5", "P|Rendements d’échelle", "ech",
 `Une usine double son capital et son personnel. Sa production passe de 100 à 180 unités. On observe :`,
 ["des rendements marginaux décroissants","des rendements d’échelle croissants","des économies d’échelle externes","des rendements d’échelle décroissants"], 3,
 `Tous les facteurs augmentent de 100 % (long terme), Q de 80 % seulement : moins que proportionnel. Le CMLT augmente : déséconomies d’échelle.`,
 ["Ils supposent au moins un facteur fixe.","Il faudrait que Q fasse plus que doubler.","Elles viennent de la taille du <b>secteur</b>, pas de la firme.","Bonne réponse."],
 "Tous les facteurs varient : échelle. Compare le % de Q au % des facteurs.");

qcm("p6", "P|Combinaison optimale", "ech",
 `La productivité marginale du travail vaut 30 et son prix 15 €. Celle du capital vaut 48 et son prix 12 €. Que doit faire l’entreprise ?`,
 ["Utiliser plus de travail et moins de capital","Utiliser plus de capital et moins de travail","Ne rien changer à sa combinaison","Réduire les deux dans la même proportion"], 1,
 `Par euro : travail 30/15 = 2, capital 48/12 = <b>4</b>. Le dernier euro dépensé en capital produit deux fois plus : on substitue du capital au travail jusqu’à l’égalité.`,
 ["C’est l’inverse.","Bonne réponse.","Il faudrait PmT/PT = PmK/PK.","Le problème est la proportion, pas la taille."],
 "Compare les productivités <b>par euro</b>, pas les productivités seules.");

calc("p7", "P|Maximiser le profit", "max rec", 15,
 `Une start-up vend des coques de téléphone. Prix selon la quantité (en centaines) : P = 20 − 2Q. Coût fixe : 8. Coût variable moyen constant : 4.`,
 [["Recette marginale de la 3e et de la 5e unité ?", [["Rm de la 3e",10],["Rm de la 5e",2]], `RT : 18, 32, 42, 48, 50, 48. Rm(3) = 42 − 32 = <b>10</b>. Rm(5) = 50 − 48 = <b>2</b>.`],
  ["Quantité, prix et profit optimaux ?", [["Q*",4],["P*",12],["Profit",24]], `Cm = 4. Rm(4) = 6 ≥ 4, Rm(5) = 2 &lt; 4 : <b>Q* = 4</b>, <b>P* = 12</b>. π = 48 − (8 + 16) = <b>24</b>. Par le rectangle : CM = 24/4 = 6, (12 − 6) × 4 = 24.`]],
 "Le prix se lit sur la demande (RM), jamais sur Rm.");

qcm("p8", "P|Fermeture", "fer",
 `En Q*, le prix est de 9 €, le CVM de 7 € et le CMT de 12 €. Que fait l’entreprise ?`,
 ["Elle ferme à court et à long terme","Elle produit à court et à long terme","Elle produit à court terme, ferme à long terme","Elle ferme à court terme, produit à long terme"], 2,
 `P ≥ CVM (9 ≥ 7) : à court terme, chaque unité couvre 2 € de coûts fixes. P &lt; CMT (9 &lt; 12) : à long terme, elle quitte le marché. (On suppose que le CMT de long terme vaut aussi 12 €.)`,
 ["À court terme, elle réduit sa perte en produisant.","À long terme, elle ne produit jamais à perte.","Bonne réponse.","Le cas inverse n’a pas de sens avec ces chiffres."],
 "P entre CVM et CMT : on tient à court terme, on part à long terme.");

qcm("p9", "P|Élasticité et recette", "rec",
 `Un faiseur de prix vend une quantité où |ε| = 0,6. Il baisse son prix pour vendre plus. Que devient sa recette totale ?`,
 ["Elle diminue","Elle augmente","Elle est constante","Elle devient négative"], 0,
 `Demande inélastique : la quantité augmente moins que le prix ne baisse. Rm &lt; 0, donc RT diminue.`,
 ["Bonne réponse.","Il faudrait |ε| &gt; 1.","Il faudrait |ε| = 1.","C’est Rm qui est négative, pas RT."],
 "Zone inélastique : Rm &lt; 0. Une firme rationnelle n’y produit pas.");

qcm("p10", "P|Recette marginale", "rec",
 `Pour vendre 11 unités au lieu de 10, une firme doit baisser son prix de 50 à 48 €. Que vaut la recette marginale de la 11e unité ?`,
 ["48 €","20 €","2 €","28 €"], 3,
 `RT passe de 500 à 528 : Rm = <b>28 €</b>. Autre lecture : 48 € gagnés sur la 11e, moins un rabais de 2 € sur les 10 premières.`,
 ["C’est le prix, donc RM.","C’est le rabais total, 10 × 2.","C’est la baisse de prix.","Bonne réponse."],
 "Rm = nouveau prix − rabais accordé sur les unités précédentes.");

qcm("p11", "P|Preneuse de prix", "rec",
 `Pour une entreprise preneuse de prix, la recette totale en fonction de Q est :`,
 ["une droite horizontale","une droite croissante","une courbe en cloche","une droite décroissante"], 1,
 `P est constant : RT = P × Q est une droite croissante partant de l’origine, de pente P = Rm.`,
 ["C’est RM = Rm qui est horizontale.","Bonne réponse.","C’est le cas de la faiseuse de prix.","RT augmente avec Q."],
 "Horizontale : le prix. Oblique : la recette totale.");

calc("p12", "P|Prix minimaux", "fer", 8,
 `Une entreprise preneuse de prix vend à 30 €. En Q* = 40, son coût variable total est de 1.000 € et son coût fixe total de 500 €.`,
 [["Quel est son profit si elle produit ? Et si elle ferme à court terme ?", [["Profit en Q* (€, avec signe)",-300],["Profit si Q = 0 (€, avec signe)",-500]], `RT = 1.200, CT = 1.500 : π = <b>− 300</b>. Fermer coûte <b>− 500</b>. Elle produit.`],
  ["Quel est le prix minimal pour produire 40 unités à court terme ? Et à long terme ?", [["À court terme (€)",25],["À long terme (€)",37.5]], `CVM = 1.000/40 = <b>25 €</b>. CMT = 1.500/40 = <b>37,50 €</b>.`]],
 "La perte acceptée à court terme ne dépasse jamais les coûts fixes.");

qcm("p13", "P|Économies d’échelle", "ech",
 `Une citerne deux fois plus volumineuse coûte moins du double en métal. De quel type d’économie d’échelle s’agit-il ?`,
 ["Une économie financière","Une économie managériale","Une économie technique","Une économie de variété"], 2,
 `C’est le <b>principe du contenant</b> : la surface (le coût) augmente moins vite que le volume (la production). Il fait partie des économies techniques.`,
 ["Prêts plus avantageux.","R&amp;D, ressources humaines.","Bonne réponse.","Frais généraux répartis sur plusieurs biens."],
 "Techniques : spécialisation, indivisibilité, contenant, grandes machines, produits dérivés, production intégrée.");

qcm("p14", "P|Coût fixe et décision", "cou max",
 `Le loyer annuel d’une entreprise augmente. À court terme, si elle continue à produire, sa quantité optimale :`,
 ["reste inchangée","diminue toujours","augmente toujours","tombe à zéro"], 0,
 `Le loyer est un coût fixe : CFM et CMT montent, mais Cm et Rm ne bougent pas. Rm = Cm au même Q*. Seul le profit baisse.`,
 ["Bonne réponse.","Le Cm n’a pas changé.","Rien n’y pousse.","Le CVM n’a pas changé : la condition de fermeture à court terme non plus."],
 "Coût fixe : il change le profit, pas la quantité. Coût variable : il change les deux.");

qcm("p15", "P|Horizon temporel", "pro",
 `Une pizzeria peut engager du personnel tout de suite, mais ne peut pas agrandir sa salle avant un an. Dans l’immédiat, elle raisonne :`,
 ["à très court terme","à long terme","à très long terme","à court terme"], 3,
 `Au moins un facteur est fixe (la salle) et d’autres sont variables (le personnel) : court terme.`,
 ["À très court terme, même le personnel serait fixe.","À long terme, la salle serait ajustable aussi.","À très long terme, la technologie elle-même évolue.","Bonne réponse."],
 "Tout fixe : très court terme. Un facteur fixe : court terme. Tout variable : long terme. Technologie aussi : très long terme.");

/* ---------- SYNTHÈSE ---------- */
syn("0. Objectif et horizons", [
 ["L’objectif du producteur",1,`<p>Maximiser <b>π = RT − CT</b>. Il faut donc connaître les coûts, les recettes, et l’horizon de la décision.</p>`],
 ["Les 4 horizons temporels",1,tb("Horizon|Ce qui varie","Très court terme|rien, production fixe","Court terme|certains facteurs ; au moins un est fixe","Long terme|tous les facteurs en quantité, qualité fixe","Très long terme|quantité et qualité (technologie)")] ]);
syn("1. La production à court terme", [
 ["Loi des rendements marginaux décroissants",1,`<p>Quand on ajoute des unités d’un facteur variable à une quantité limitée de facteurs fixes, il existe un seuil au-delà duquel chaque unité supplémentaire accroît <b>moins</b> la production que la précédente.</p><p>Exemple du fermier (100 ha) : le seuil est au 3e travailleur.</p>${tb("#Qv|0|1|2|3|4|5|6|7|8","Q|0|3|10|24|36|40|42|42|40","PM||3|5|8|9|8|7|6|5","Pm||3|7|14|12|4|2|0|− 2")}`,[G4.prod,G4.pm]],
 ["PM et Pm",1,`<p><b>PM = Q/Qv</b>, <b>Pm = ΔQ/ΔQv</b> (pente de Q).</p><ul><li>Pm &gt; 0 : Q augmente. Pm = 0 : Q maximale. Pm &lt; 0 : Q diminue.</li><li>Pm &gt; PM : PM augmente. Pm = PM : PM maximale. Pm &lt; PM : PM diminue.</li></ul>`] ]);
syn("2. Les coûts à court terme", [
 ["Coûts totaux",1,`<p><b>CT = CFT + CVT</b>. CFT est une droite horizontale. CVT vaut 0 si Q = 0. CT est parallèle à CVT, l’écart étant CFT.</p><p>Rendements croissants : CVT augmente de moins en moins vite. Rendements décroissants : de plus en plus vite.</p>`],
 ["Coûts moyens et marginal",1,`<p><b>CMT = CT/Q = CVM + CFM</b> ; <b>Cm = ΔCT/ΔQ = ΔCVT/ΔQ</b>.</p>${tb("#Q (firme X)|0|1|2|3|4|5|6|7","CFT|12|12|12|12|12|12|12|12","CVT|0|10|16|21|28|40|60|91","CT|12|22|28|33|40|52|72|103","CFM||12|6|4|3|2,4|2|1,7","CVM||10|8|7|7|8|10|13","CMT||22|14|11|10|10,4|12|14,7","Cm||10|6|5|7|12|20|31")}`,[G4.cu]],
 ["La règle d’or : Cm coupe les moyennes en leur minimum",1,`<p>Tant que Cm &lt; CMT, le CMT baisse. Dès que Cm &gt; CMT, il monte. Donc <b>Cm = CMT au minimum du CMT</b>. Même chose avec le CVM, dont le minimum arrive avant.</p>`],
 ["Pourquoi ces formes ?",0,`<ul><li><b>CFM</b> : décroît toujours, tend vers 0.</li><li><b>CVM</b> : inverse de la productivité moyenne. PM ↑ → CVM ↓.</li><li><b>Cm</b> : inverse de la productivité marginale. Pm ↑ → Cm ↓.</li><li><b>CMT</b> : se rapproche du CVM quand Q augmente.</li></ul>`] ]);
syn("3. Le long terme", [
 ["Rendements d’échelle",1,`${tb("Tous les facteurs + x %|Rendements|CMLT","Q + plus de x %|croissants|baisse","Q + x %|constants|constant","Q + moins de x %|décroissants|monte")}<p>Ne confonds pas : rendements <b>marginaux</b> = court terme ; rendements <b>d’échelle</b> = long terme.</p>`],
 ["Économies et déséconomies d’échelle",1,`<p><b>Techniques</b> : spécialisation, indivisibilité, principe du contenant, grandes machines, produits dérivés, production intégrée.</p><p><b>Autres</b> : liées au risque, managériales, financières, de variété, commerciales.</p><p><b>Déséconomies</b> : management et coordination difficiles, démotivation.</p>`],
 ["Économies d’échelle externes",0,`<p>Elles viennent de la <b>localisation</b> (près des facteurs et du marché) et de la <b>taille du secteur</b> : infrastructures partagées. Au-delà d’une certaine taille, déséconomies externes : main-d’œuvre ou matières premières plus chères.</p>`],
 ["Combinaison optimale des facteurs",1,`<p><b>PmT / PT = PmK / PK</b> : le dernier euro dépensé dans chaque facteur apporte la même production. Sinon, on remplace le facteur le moins productif par euro.</p>`],
 ["CMLT et CmLT",0,`<p>À long terme, tous les coûts sont variables. CMLT : économies, puis coûts constants, puis déséconomies. CmLT &lt; CMLT, puis =, puis &gt;.</p><p>Hypothèses : prix des facteurs fixes, technologie donnée, combinaison la moins chère.</p>`,[G4.cmlt]],
 ["Le long ou déplacement ?",0,`<p>Q change : on glisse <b>le long</b> des courbes de coûts. Le prix d’un facteur ou le rendement change : les courbes <b>se déplacent</b>.</p>`] ]);
syn("4. Les recettes", [
 ["RT, RM, Rm",1,`<p><b>RT = P × Q</b> ; <b>RM = RT/Q = P</b> ; <b>Rm = ΔRT/ΔQ</b>.</p>`],
 ["Preneuse de prix",1,`<p>Très petite par rapport au marché. Demande horizontale : <b>P = RM = Rm</b>. RT est une droite croissante de pente P.</p>`],
 ["Faiseuse de prix",1,`<p>Part de marché importante. Pour vendre plus, elle baisse son prix sur <b>toutes</b> les unités : <b>Rm &lt; RM</b>.</p>${tb("#Q|1|2|3|4|5|6|7","P = RM|8|7|6|5|4|3|2","RT|8|14|18|20|20|18|14","Rm|8|6|4|2|0|− 2|− 4")}<p>|ε| &gt; 1 : Rm &gt; 0. |ε| = 1 : Rm = 0, RT maximale. |ε| &lt; 1 : Rm &lt; 0.</p>`,[G4.rmax,G4.rt]] ]);
syn("5. Maximiser le profit", [
 ["Approche totale",1,`<p>Choisir Q* où <b>RT − CT</b> est le plus grand.</p>${tb("#Q|0|1|2|3|4|5|6|7","RT|0|8|14|18|20|20|18|14","CT|6|10|12|14|18|25|36|56","π|− 6|− 2|2|<b>4</b>|2|− 5|− 18|− 42")}`,[G4.tot]],
 ["Approche marginale en 2 étapes",1,`<ol><li><b>Rm = Cm</b> → Q*. Avec des unités entières : dernière unité où Rm ≥ Cm.</li><li><b>π* = (RM − CM) × Q*</b>. Ici (6 − 14/3) × 3 = 4.</li></ol><p>S’il n’y a pas de point Rm = Cm, produire toutes les unités où Rm &gt; Cm.</p>`,[G4.mar]] ]);
syn("6. La condition de fermeture", [
 ["Court terme : P ≥ CVM",1,`<p>Fermer fait perdre CFT. On produit si RT − CVT − CFT ≥ − CFT ⇔ RT ≥ CVT ⇔ <b>P ≥ CVM en Q*</b>.</p><p>On peut donc produire à perte à court terme.</p>`,[G4.perte]],
 ["Long terme : P ≥ CMT",1,`<p>Aucun coût fixe : fermer rapporte 0. On produit si <b>P ≥ CMT en Q*</b>. Jamais de perte à long terme.</p>${tb("Position du prix|Court terme|Long terme","P ≥ CMT|profit ≥ 0|produit","CVM ≤ P &lt; CMT|produit à perte|ferme","P &lt; CVM|ferme|ferme")}`] ]);
syn("7. La méthode de l’application « combien produire ? »", [
 ["Le tableau, colonne par colonne",1,`<ol><li><b>Q</b> : en unités de l’énoncé (milliers, tonnes…), jusqu’à la capacité maximale.</li><li><b>P</b> : droite de demande, ou élasticité (ΔP % = ΔQ % / ε depuis le point connu).</li><li><b>CF</b>, puis chaque <b>CV</b> séparément.</li><li><b>CT, Cm, RT, Rm, π</b>.</li><li>Q* par π maximal <b>et</b> par Rm ≥ Cm : les deux doivent concorder.</li><li>Condition de fermeture, avec CVM (court terme) ou CMT (long terme).</li></ol>`],
 ["Traduire les phrases codées",1,tb("L’énoncé dit…|Tu écris…","CVM parfaitement inélastique par rapport à la production|CVM constant, Cm = CVM","Coût total d’élasticité unitaire à la production|coût proportionnel à Q","Demande infiniment élastique|preneuse de prix, Rm = P","Élasticité du nombre d’ouvriers 0,5|+ 100 % de Q → + 50 % d’ouvriers","Bail non terminé, « doit rester en activité »|coût fixe : court terme","« Peut décider d’arrêter », « relouer »|coût évitable : long terme")] ]);

_c.EXAMS = [
 { s:"Janvier 2026", on:"1 QCM sur 10", pts:"0,6", d:"si les 10 QCM (6 points) ont le même poids. Mais les définitions de Cm, Rm, CM et RM ouvraient aussi la théorie du chapitre 6.", v:.6 },
 { s:"Août 2025", on:"1 QCM sur 3", pts:"2", d:"« Trouvez l’intrus », si les 3 QCM (6 points) ont le même poids. La question touche aussi le chapitre 5.", v:2 } ];
_c.PATTERNS = [
 { t:"Combien produire ? Le grand tableau", n:"1999, 2002, deux fois en 2004, 2012", d:"Un artisan ou une usine, une demande à reconstruire, des coûts décrits avec des élasticités, puis la même question à long terme. Même squelette à chaque fois.", ex:["m4-a12-app","m4-a04j-app","m4-a04a-app","m4-a99-app"] },
 { t:"Le prix minimal pour produire", n:"Syllabus, puis janvier 2026", d:"Coût fixe et coût variable volontairement égaux pour que tu additionnes les deux. Le QCM du syllabus a été repris presque mot pour mot.", ex:["m4-a26-8","m4-s6"] },
 { t:"Produire à perte", n:"2004, août 2025, syllabus", d:"On teste la différence entre perdre de l’argent et fermer.", ex:["m4-a04j-app","m4-a25-3","m4-s-a5"] },
 { t:"Expliquer une courbe", n:"1998, 1999, 2010, 2011", d:"Théorie : forme en U, relation Cm et CM, recettes selon le type de firme, deux approches du profit.", ex:["m4-a99-th","m4-a98-th","m4-a10-th","m4-a11-th"] } ];
_c.TRAPS = [
 ["Calcul","Comparer P au CMT à court terme","À court terme, seul le CVM décide de fermer."],
 ["Calcul","Donner un coût total quand on demande un prix","Un prix minimal est un coût <b>moyen</b> : divise par Q."],
 ["Calcul","Lire le prix sur la courbe Rm","Q* vient de Rm = Cm, le prix se lit sur la demande."],
 ["Unités","Milliers de tonnes, lots, demi-milliers","Écris l’unité en tête de colonne. Rm et Cm sont par unité de l’énoncé."],
 ["Hypothèses","Coût fixe encore dû ou évitable ?","Cherche « loué jusqu’au… », « doit rester en activité », « dès lors que vous produisez »."],
 ["Hypothèses","Capacité maximale","S’arrêter à la capacité même si Rm &gt; Cm au-delà."],
 ["Signes","Élasticité inversée","ΔP % = ΔQ % / ε. Avec |ε| = 2, + 50 % de Q donne − 25 % de P."],
 ["Vocabulaire","Rendements marginaux et d’échelle","Un facteur fixe : marginaux. Tous variables : échelle."],
 ["Vocabulaire","Rendements décroissants = production qui baisse","Non : Pm baisse mais Q augmente encore."],
 ["Graphique","Cm qui coupe CMT n’importe où","Toujours au minimum de CMT, et au minimum de CVM."],
 ["Énoncé","« Certainement » au nouvel équilibre","Une courbe qui monte n’implique pas une valeur plus élevée à l’équilibre."] ];
_c.FORMULAS = [
 ["Profit","π = RT − CT","Aussi (RM − CM) × Q"],
 ["Productivité moyenne","PM = Q / Qv","Maximale quand Pm = PM"],
 ["Productivité marginale","Pm = ΔQ / ΔQv","Q maximale quand Pm = 0"],
 ["Coût total","CT = CFT + CVT",""],
 ["Coûts moyens","CMT = CFM + CVM = CT / Q","CFM = CFT/Q, CVM = CVT/Q"],
 ["Coût marginal","Cm = ΔCT / ΔQ = ΔCVT / ΔQ","Indépendant des coûts fixes"],
 ["Minimum du coût moyen","Cm = CMT","Et Cm = CVM au minimum du CVM"],
 ["Combinaison optimale","PmT / PT = PmK / PK","Productivité par euro égale"],
 ["Recettes","RT = P × Q ; RM = P ; Rm = ΔRT / ΔQ",""],
 ["Preneuse de prix","P = RM = Rm","Optimum : P = Cm"],
 ["Faiseuse de prix","Rm = P − rabais × (Q − 1)","Rm < RM"],
 ["Recette maximale","Rm = 0","|ε| = 1"],
 ["Quantité optimale","Rm = Cm","Dernière unité où Rm ≥ Cm, avec Cm croissant"],
 ["Produire à court terme","P ≥ CVM en Q*","Sinon Q = 0 et π = − CFT"],
 ["Produire à long terme","P ≥ CMT en Q*","Sinon Q = 0 et π = 0"] ];
_c.COMPARE = [
 { t:"Court terme et long terme", h:["","Court terme","Long terme"], r:[["Facteurs","au moins un fixe","tous variables"],["Coûts fixes","oui","non"],["Rendements","marginaux","d’échelle"],["Produire si","P ≥ CVM","P ≥ CMT"],["Perte possible","oui, au plus CFT","non"]] },
 { t:"Preneuse et faiseuse de prix", h:["","Preneuse","Faiseuse"], r:[["Taille","petite","part de marché importante"],["Demande","horizontale","décroissante"],["Rm","= P","< P"],["RT","droite","en cloche"]] },
 { t:"Approche totale et marginale", h:["","Totale","Marginale"], r:[["Outils","RT et CT","Rm, Cm, RM, CM"],["Q*","écart maximal","Rm = Cm"],["Profit","RT − CT","(RM − CM) × Q*"]] },
 { t:"Coût fixe ou variable qui augmente", h:["","Fixe","Variable"], r:[["Cm","inchangé","monte"],["CMT","monte","monte"],["Q*","inchangée","baisse"],["Profit","baisse","baisse"]] } ];
_c.REFLEXES = ["Q* : Rm = Cm. Prix : sur la demande. Profit : (RM − CM) × Q*.","Fermer ? CVM à court terme, CMT à long terme.","Le Cm coupe les coûts moyens en leur minimum.","Coût fixe : il change le profit, pas la quantité.","|ε| = 1 : Rm = 0 et RT maximale.","Marginal sous la moyenne : la moyenne baisse.","Je vérifie Q* avec les deux approches."];
_c.CARDS = [
 ["Objectif du producteur rationnel ?","Maximiser le profit total : π = RT − CT."],
 ["Qu’est-ce que le court terme ?","Une période où au moins un facteur de production est fixe."],
 ["Énonce la loi des rendements marginaux décroissants.","Au-delà d’un seuil, chaque unité de facteur variable ajoutée à des facteurs fixes accroît moins la production que la précédente."],
 ["Quand PM est-elle maximale ?","Quand PM = Pm."],
 ["Quand Q est-elle maximale ?","Quand Pm = 0."],
 ["Où le Cm coupe-t-il le CMT ?","Au minimum du CMT."],
 ["Pourquoi le CFM baisse-t-il toujours ?","Un coût constant est réparti sur de plus en plus d’unités."],
 ["Rendements d’échelle croissants : définition ?","Tous les facteurs augmentent de x % et Q augmente de plus de x %."],
 ["Cite 3 économies d’échelle techniques.","Spécialisation, indivisibilité, principe du contenant (ou grandes machines, produits dérivés, production intégrée)."],
 ["Cite 2 causes de déséconomies d’échelle.","Problèmes de management et de coordination, démotivation."],
 ["Condition de combinaison optimale des facteurs ?","PmT / PT = PmK / PK."],
 ["Pourquoi Rm < P pour une faiseuse de prix ?","Elle doit baisser son prix sur toutes les unités pour en vendre une de plus."],
 ["Que vaut Rm quand |ε| = 1 ?","0. La recette totale est maximale."],
 ["Les 2 étapes de l’approche marginale ?","1) Rm = Cm donne Q*. 2) π* = (RM − CM) × Q*."],
 ["Démontre la condition de fermeture à court terme.","RT − CVT − CFT ≥ − CFT ⇔ RT ≥ CVT ⇔ P ≥ CVM."],
 ["Condition de production à long terme ?","P ≥ CMT en Q*."],
 ["Un loyer augmente : que devient Q* à court terme ?","Rien. Le Cm ne change pas, seul le profit baisse."],
 ["Demande infiniment élastique : que vaut Rm ?","Rm = P, constante."] ];
