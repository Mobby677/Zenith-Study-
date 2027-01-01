/* ===== MICRO, CHAPITRE 7 ===== */
chapter({ id:"m7", course:"micro", n:"7", t:"Les fondements de la demande de biens et de services",
  themes:{ bud:"Droite de budget", ind:"Courbes d’indifférence et TMS", opt:"Optimum du consommateur", crc:"Revenu, prix et courbe de demande", eff:"Effets de substitution et de revenu" },
  prof:{
    intro:"En janvier 2026, ce chapitre valait une application (3 points) et un QCM. Et le type d’application ne change pas depuis 2002 : deux biens que le consommateur échange toujours au même taux, donc un optimum dans un coin du graphique.",
    base:"Base : examens de janvier 2026 et août 2025, plus les annales reprises dans ton syllabus (1998 à 2023).",
    absent:"Courbe prix-consommation et passage à la courbe de demande, demande de marché par addition, optimum intérieur avec tangence : au programme, peu ou pas vus dans tes annales. Les questions Type Prof les couvrent." } });

/* courbe d’indifférence tangente en (x0, y0) à une droite de pente −s ; c règle la courbure */
const ind7 = (x0, y0, s, c) => x => y0 + s * (x0 - c) ** 2 * (1 / (x - c) - 1 / (x0 - c));
const I1a = ind7(8, 14, 2, -8), I1b = ind7(8, 14, 2, 4);
const eff7 = (t, I1, gx, hx, c2, r1, r2, yax) => {
  const gy = I1(gx), hy = 30 - 3 * hx, b = gy + 3 * gx;
  return { xy:1, t, x:[0,17], y:[0,40], xl:"Qx", yl:"Qy", items:[["l","M","B1",[[0,30],[14.6,.8]]],["l","R","B2",[[0,30],[9.7,.9]]],["l","D2","B1a",[[0,b],[(b - 1) / 3,1]]],["f","G","I1",I1,r1[0],r1[1]],["f","G2","I2",ind7(hx, hy, 3, c2),r2[0],r2[1]],["p",8,14,"f",yax ? 0 : 2],["p",gx,gy,"g",yax ? 0 : 2],["p",hx,hy,"h",yax ? 0 : 2]],
    ...(yax ? { ty:[[14,"Qy1"],[gy,"Qy2"],[hy,"Qy3"]] } : { tx:[[8,"Qx1"],[gx,"Qx2"],[hx,"Qx3"]] }) };
};
const gA = Math.sqrt(512 / 3) - 8, gB = 4 + Math.sqrt(32 / 3);
const G7 = {
 bud:{ xy:1, t:"R = 30, Px = 2, Py = 1", x:[0,18], y:[0,34], xl:"Qx", yl:"Qy", grid:[5,10], items:[["a","f1",[[0,30],[15,0],[0,0]]],["l","D","",[[0,30],[15,0]]],["p",0,30,"a"],["p",5,20,"b"],["p",10,10,"c"],["p",15,0,"d"],["t",4,7,"budget non épuisé"],["t",13,20,"inaccessible"]] },
 budR:{ xy:1, t:"Revenu 30 → 40 : déplacement parallèle", x:[0,22], y:[0,44], xl:"Qx", yl:"Qy", grid:[5,10], items:[["l","D","R = 30",[[0,30],[15,0]]],["l","O","R = 40",[[0,40],[20,0]]],["r",6,18,8.4,22.6]] },
 budP:{ xy:1, t:"Px 2 → 1 : pivot autour de l’axe des Y", x:[0,34], y:[0,34], xl:"Qx", yl:"Qy", grid:[5,10], items:[["l","D","B1",[[0,30],[15,0]]],["l","O","B2",[[0,30],[30,0]]],["p",0,30,"a"],["r",9,11,15,14]] },
 ci:{ xy:1, t:"Une courbe d’indifférence : le TMS diminue", x:[0,22], y:[0,34], xl:"Oranges (X)", yl:"Poires (Y)", grid:[2,10], items:[["s","G","I",[[6,30],[7,24],[8,20],[10,14],[13,10],[15,8],[20,6]]],["l","M2","",[[6,30],[6,24],[7,24]]],["l","M2","",[[13,10],[13,8],[15,8]]],["p",6,30,"a"],["p",7,24,"b"],["p",13,10,"e"],["p",15,8,"f"],["t",9.3,27,"TMS = 6"],["t",16.4,11,"TMS = 1"]] },
 opt:{ xy:1, t:"Optimum : la tangence, TMS = Px/Py", x:[0,18], y:[0,34], xl:"Qx", yl:"Qy", grid:[5,10], items:[["l","D","B",[[0,30],[15,0]]],["f","M","I1",x => -2.5 + 112.5 / x,3.2,16.5],["f","G","I2",ind7(10, 10, 2, -2),4.2,16.5],["f","M2","I3",x => -14 + 350 / (x + 2),5.6,16.5],["p",5,20,"s"],["p",9,10,"s’"],["p",10,10,"t",1]] },
 rc:{ xy:1, t:"Courbe revenu-consommation : deux biens normaux", x:[0,13], y:[0,13], xl:"Qx", yl:"Qy", items:[["l","D","B1",[[0,6],[6,0]]],["l","D","B2",[[0,8.5],[8.5,0]]],["l","D","B3",[[0,11],[11,0]]],["f","G","I1",ind7(3, 3, 1, 0),1,8],["f","G","I2",ind7(4.4, 4.1, 1, 0),1.7,10],["f","G","I3",ind7(5.8, 5.2, 1, 0),2.5,11.6],["l","O","",[[2.2,2.4],[3,3],[4.4,4.1],[5.8,5.2],[7,6.1]]],["p",3,3,""],["p",4.4,4.1,""],["p",5.8,5.2,""]] },
 ri:{ xy:1, t:"X inférieur, Y normal : la courbe recule", x:[0,13], y:[0,13], xl:"Qx (inférieur)", yl:"Qy (normal)", items:[["l","D","B1",[[0,6],[6,0]]],["l","D2","B2",[[0,11],[11,0]]],["f","G","I1",ind7(4.6, 1.4, 1, 1),2.2,9],["f","G2","I2",ind7(3.2, 7.8, 1, 0),1.6,11],["s","O","",[[4.7,.6],[4.6,1.4],[4.2,4.4],[3.2,7.8],[2.3,9.6]]],["p",4.6,1.4,"a",1],["p",3.2,7.8,"b",1]], tx:[[4.6,"Qx1"],[3.2,"Qx2"]], ty:[[1.4,"Qy1"],[7.8,"Qy2"]] },
 pc:{ xy:1, t:"Courbe prix-consommation : Px baisse", x:[0,33], y:[0,34], xl:"Qx", yl:"Autres biens", grid:[5,10], items:[["l","D","B1",[[0,30],[15,0]]],["l","D","B2",[[0,30],[30,0]]],["f","G","I1",ind7(8, 14, 2, 0),4.6,20],["f","G","I2",ind7(13, 17, 1, 3),6,28],["s","O","",[[3.5,12.4],[8,14],[13,17],[17,20.4]]],["p",8,14,"j",1],["p",13,17,"k",1]] },
 dem:{ xy:1, t:"… et la demande qui s’en déduit", x:[0,20], y:[0,3], xl:"Qx", yl:"Px", grid:[5,1], items:[["l","D","D",[[4,2.8],[8,2],[13,1],[15.5,.5]]],["p",8,2,"j",1],["p",13,1,"k",1]] },
 norm:eff7("Hausse de Px : X normal", I1a, gA, 3, -8, [2.2,16], [.6,14]),
 inf:eff7("Hausse de Px : X inférieur, non Giffen", I1a, gA, 6, -8, [2.2,16], [1.6,11.2]),
 gif:eff7("Hausse de Px : X inférieur, Giffen", I1b, gB, 9, 2, [5.1,16], [4.7,10]),
 comp:eff7("Effet sur Y : complémentaires", I1a, gA, 6, -8, [2.2,16], [1.6,11.2], 1),
 subs:eff7("Effet sur Y : substituts", I1a, gA, 4, -8, [2.2,16], [.9,13], 1)
};

/* ---------- ANNALES ---------- */
qcm("a26-10", "A|Janvier 2026|QCM 1.10|Corrigé officiel", "eff",
 `Dans le cas d’une hausse du prix du bien X, pour que le bien Y soit considéré comme un bien complémentaire à X, il faut que :`,
 ["L’effet substitution positif concernant le bien Y soit dépassé par l’effet revenu négatif concernant le bien Y","L’effet substitution négatif concernant le bien Y soit renforcé par l’effet revenu négatif concernant le bien Y","L’effet substitution positif concernant le bien Y soit renforcé par l’effet revenu positif concernant le bien Y","L’effet substitution positif concernant le bien Y dépasse l’effet revenu négatif concernant le bien Y"], 0,
 `<p>Complémentaires : quand Px monte, Qy <b>baisse</b>. Or l’effet de substitution sur Y est toujours <b>positif</b> (Y devient relativement moins cher). Il faut donc un effet revenu négatif plus fort que lui.</p>`,
 ["Bonne réponse : effet net négatif sur Y.","L’effet de substitution sur Y ne peut pas être négatif ici.","Y serait inférieur, et les biens substituts.","L’effet net serait positif : substituts."],
 "Sur Y quand Px monte : ES &gt; 0 toujours. |ER| &gt; ES → complémentaires ; ES &gt; |ER| → substituts.", { graph:G7.comp });

calc("a26-app", "A|Janvier 2026|Application 3.2, 3 points|Corrigé fourni (non officiel), vérifié", "opt bud ind", 25,
 `<p>Alice participe à son festival de musique préféré, Rock Paradise, et doit décider de sa consommation de nourriture pour la journée. Elle dispose d’un budget de 40 €, qu’elle prévoit d’utiliser exclusivement pour manger sur place. Ses deux plats favoris sont : les paquets de frites, vendus 5 € chacun ; les hamburgers, vendus 8 € chacun.</p>`,
 [["<p><b>3.2.1. A.</b> Du point de vue de la satisfaction, Alice indique que 2 paquets de frites lui procurent le même niveau de satisfaction qu’1 hamburger. Déterminez la pente de la courbe d’indifférence correspondante, sachant que les frites se trouvent en abscisse et les hamburgers en ordonnée.</p>", [["Pente (avec signe)",-0.5]], `Pour 2 frites de plus, elle cède 1 hamburger : ΔH/ΔF = − 1/2 = <b>− 0,5</b>. Le taux est constant : ses courbes d’indifférence sont des <b>droites</b>.`],
  ["<p><b>B.</b> Quelles sont les combinaisons possibles qu’Alice peut consommer ? Déterminez la droite de budget H = a + b·F, et calculez sa pente.</p>", [["Ordonnée à l’origine",5],["Pente (avec signe)",-0.625]],
   `<p>5F + 8H = 40 → <b>H = 5 − (5/8)F</b>, pente − 0,625.</p>${tb("#Hamburgers|0|1|2|3|4|5","Frites au maximum|8|6|4|3|1|0")}<p>Unités entières : avec 3 hamburgers (24 €), il reste 16 €, donc 3 paquets de frites.</p>`],
  ["<p><b>C.</b> Quel sera le panier optimal de consommation ? Expliquez le raisonnement et illustrez graphiquement.</p>", [["Paquets de frites",0],["Hamburgers",5]],
   `<p>Pour 1 frite de plus, Alice accepte de céder 0,5 hamburger, mais le marché lui en demande 0,625. Les frites sont trop chères pour elle : elle n’en achète pas.</p><p>|pente CI| = 0,5 &lt; Pf/Ph = 0,625 → coin sur l’axe des hamburgers : <b>(0 ; 5)</b>.</p><p>Vérification en « équivalent hamburgers » : 5 hamburgers = 5 ; 8 frites = 4.</p>`,
   [{ xy:1, t:"3.2.1 : optimum en (0 ; 5)", x:[0,11], y:[0,6.4], xl:"Frites", yl:"Hamburgers", grid:[2,1], items:[["l","D","budget",[[0,5],[8,0]]],["l","G","CI max",[[0,5],[10,0]]],["l","G2","",[[0,4],[8,0]]],["l","G2","",[[0,3],[6,0]]],["p",0,5,"optimum"]] }]],
  ["<p><b>3.2.2.</b> Le dernier jour, les vendeurs bradent le paquet de frites à 2,50 €. <b>A.</b> Que devient la droite de budget ? <b>B.</b> Quel sera désormais son choix optimal ? <b>C.</b> Représentez ces changements.</p>", [["Nouvelle pente (avec signe)",-0.3125],["Paquets de frites",16],["Hamburgers",0]],
   `<p>2,5F + 8H = 40 → <b>H = 5 − (5/16)F</b>, pente − 0,3125. La droite pivote autour de (0 ; 5) vers la droite.</p><p>0,5 &gt; 0,3125 : elle accepte de céder plus que ce que le marché demande. Coin sur l’axe des frites : <b>(16 ; 0)</b>, soit 8 en équivalent hamburgers contre 5.</p>`,
   [{ xy:1, t:"3.2.2 : optimum en (16 ; 0)", x:[0,18], y:[0,9], xl:"Frites", yl:"Hamburgers", grid:[4,1], items:[["l","D2","avant",[[0,5],[8,0]]],["l","D","après",[[0,5],[16,0]]],["l","G2","",[[0,5],[10,0]]],["l","G","CI max",[[0,8],[16,0]]],["p",16,0,"optimum"]] }]]],
 "Taux d’échange constant : compare |pente CI| et Px/Py. Plus grand → tout en X. Plus petit → tout en Y. Égal → toute la droite.");

calc("a23-app", "A|Juin 2023|Application « René »|Corrigé officiel du TP", "opt bud", 20,
 `<p>Pour calmer sa nervosité, René a le choix entre manger du chocolat ou mâcher du chewing-gum. Il possède un revenu de 30 €. Chaque chocolat coûte 2 € et chaque chewing-gum coûte 1 €. Pour René, manger un chocolat ou mâcher trois chewing-gums a le même effet sur son niveau de satisfaction.</p>`,
 [["<b>1.</b> Représentez et expliquez graphiquement ce que va choisir René dans ces conditions.", [["Chocolats",15],["Chewing-gums",0]],
   `<p>Chocolats en X, chewing-gums en Y. TMS = <b>3</b>, constant. Px/Py = <b>2</b>.</p><p>Il est prêt à céder 3 chewing-gums pour un chocolat qui ne lui en coûte que 2 : tout en chocolat, 30/2 = <b>15</b>.</p>`,
   [{ xy:1, t:"TMS 3 > 2 : (15 ; 0)", x:[0,17], y:[0,48], xl:"Chocolats", yl:"Chewing-gums", grid:[5,10], items:[["l","D","budget",[[0,30],[15,0]]],["l","G","CI max",[[0,45],[15,0]]],["l","G2","",[[0,30],[10,0]]],["p",15,0,"optimum"]] }]],
  ["<b>2.</b> L’État fixe une taxe de 0,5 € à payer par chocolat acheté par René. Sa consommation de chocolats va-t-elle se réduire ?", [["Chocolats",12],["Chewing-gums",0]],
   `Le chocolat coûte 2,5 €. Px/Py = 2,5 &lt; 3 : toujours tout en chocolat, mais 30/2,5 = <b>12</b>. Oui, elle passe de 15 à 12.`],
  ["<b>3.</b> L’État souhaite que René ne mange plus du tout de chocolat. Au-delà de quel montant de taxe cet objectif sera-t-il atteint ? Combien consommera-t-il alors ?", [["Taxe seuil (€)",1],["Chocolats",0],["Chewing-gums",30]],
   `Il bascule quand Px/Py dépasse 3 : prix du chocolat &gt; 3 €, donc taxe <b>&gt; 1 €</b>. Il achète alors 30/1 = <b>30</b> chewing-gums. (À 1 € exactement, il est indifférent.)`],
  ["<b>4.</b> De combien le montant total de taxes payé par René va-t-il se modifier par rapport au point 2 ?", [["Variation (€, avec signe)",-6]],
   `Au point 2 : 12 × 0,5 = 6 €. Avec la nouvelle taxe : 0 chocolat, donc 0 €. Variation : <b>− 6 €</b>.`]],
 "Taxe qui fait disparaître la consommation : prix taxé = TMS × Py. Et une taxe qui réussit rapporte 0.");

calc("a11-app", "A|Juin 2011|Application « Sandra à Wawalibi »|Corrigé officiel du syllabus", "opt bud", 15,
 `<p>À la fin de ses examens, Sandra part passer une journée au parc d’attractions « Wawalibi ». Que Sandra fasse un tour dans la Fusée Express ou dans le Looping, elle en retire la même satisfaction. Chaque tour coûte 5 €. Elle a 60 €, qu’elle consacre exclusivement à ces deux attractions, et décide d’aller 5 fois à la Fusée Express.</p>`,
 [["<b>a)</b> Représentez la contrainte budgétaire, ses courbes d’indifférence et son choix (Fusée en abscisse).", [["Tours en Looping",7],["Pente de la droite de budget (avec signe)",-1]],
   `<p>60 / 5 = 12 tours en tout : L = 12 − F. F = 5 → <b>L = 7</b>.</p><p>TMS = 1 = Px/Py : la courbe d’indifférence la plus haute se <b>confond</b> avec la droite de budget. Tous les points se valent ; elle prend (5 ; 7).</p>`],
  ["<b>b)</b> Le prix d’un tour en Fusée Express augmente de 50 %. Quelle va être sa nouvelle décision ?", [["Tours en Fusée",0],["Tours en Looping",12]],
   `Fusée : 7,5 €. L = 12 − 1,5F. Px/Py = 1,5 &gt; TMS = 1 : la Fusée est trop chère. <b>(0 ; 12)</b>.`],
  ["<b>c)</b> Que vaut son élasticité-prix directe de la demande de tours dans la Fusée Express ?", [["Élasticité (avec signe)",-2]],
   `ΔQ = (0 − 5)/5 = − 100 %. ΔP = + 50 %. ε = − 100/50 = <b>− 2</b>.`]],
 "TMS = Px/Py avec des droites : tout le segment est optimal, il faut une information de plus pour choisir.",
 { graph:{ xy:1, x:[0,14], y:[0,14], xl:"Fusée", yl:"Looping", grid:[2,2], items:[["l","D","budget 1 = CI",[[0,12],[12,0]]],["l","O","budget 2",[[0,12],[8,0]]],["l","G2","",[[0,9],[9,0]]],["p",5,7,"avant",1],["p",0,12,"après"]] } });

calc("a02-app", "A|Août 2002|Application « Jules et les olives »|Sans corrigé : résolue par moi", "eff opt", 15,
 `Jules aime aussi bien les olives noires que les olives vertes, qui sont les seuls biens qu’il consomme. Le prix du kilo est de 10 € pour les deux. Avec un revenu de 100 € par semaine, Jules consomme autant d’olives vertes que noires. Représentez graphiquement sa maximisation de satisfaction et son choix. Supposez ensuite que le prix des olives noires double. Représentez, en les expliquant, les effets de revenu et de substitution.`,
 [["Quel est son choix de départ ?", [["Olives noires (kg)",5],["Olives vertes (kg)",5]], `Budget : 10 kg en tout. TMS = 1 = Px/Py : toute la droite est optimale, il choisit autant des deux → <b>(5 ; 5)</b>.`],
  ["Quel est son nouveau choix ?", [["Olives noires (kg)",0],["Olives vertes (kg)",10]], `Px/Py = 2 &gt; TMS = 1 : plus aucune olive noire. <b>(0 ; 10)</b>.`],
  ["Que valent l’effet de substitution et l’effet revenu sur les olives noires ?", [["Effet de substitution (kg, avec signe)",-5],["Effet revenu (kg)",0]],
   `<p><b>Substitution</b> : on garde la même satisfaction (10 kg d’olives) aux nouveaux prix. Le panier le moins cher est (0 ; 10), pour 100 €. Donc 5 → 0 : <b>− 5</b>.</p><p><b>Revenu</b> : ce panier coûte exactement son revenu. Aucune perte de pouvoir d’achat : <b>0</b>.</p>`]],
 "Substituts parfaits : tout l’ajustement passe par l’effet de substitution.",
 { graph:{ xy:1, x:[0,12], y:[0,12], xl:"Olives noires", yl:"Olives vertes", grid:[2,2], items:[["l","D","budget 1 = CI",[[0,10],[10,0]]],["l","O","budget 2",[[0,10],[5,0]]],["p",5,5,"f",1],["p",0,10,"g = h"]] } });

open("a02-th", "A|Avril 2002|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "crc opt", 18,
 `En vous basant sur le comportement de maximisation d’utilité du consommateur, comment avez-vous compris qu’un bien pouvait être inférieur ? Explicitez la notion de courbe revenu-consommation.`,
 ["Optimum : tangence entre la droite de budget et la courbe d’indifférence la plus haute, TMS = Px/Py","Revenu ↑ : droite de budget parallèle vers la droite","Nouveau point de tangence, sur une courbe plus élevée","Bien normal : la quantité augmente. Bien inférieur : la quantité diminue","Courbe revenu-consommation : relie les optimums pour différents revenus, à prix constants","Deux biens normaux : pente positive. Un bien inférieur : la courbe recule sur l’axe de ce bien","Les deux biens ne peuvent pas être inférieurs en même temps"],
 `<p>Le consommateur choisit le point où sa droite de budget est <b>tangente</b> à la courbe d’indifférence la plus élevée. Si son revenu augmente, la droite se déplace parallèlement vers la droite et il choisit un nouveau point.</p><ul><li>S’il consomme plus de X : X est <b>normal</b>.</li><li>S’il consomme moins de X : X est <b>inférieur</b>.</li></ul><p>La <b>courbe revenu-consommation</b> relie tous ces optimums, à prix constants. Elle monte vers la droite si les deux biens sont normaux. Elle recule vers la gauche si X est inférieur : le revenu supplémentaire va à Y.</p>`,
 "Bien inférieur : revenu ↑, quantité ↓. Sur le graphique, le nouveau point est plus à gauche.", { graphs:[G7.rc,G7.ri] });

open("a99-th", "A|Août 1999|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "eff", 20,
 `En considérant le processus de décision du consommateur (maximisation d’utilité), expliquez en détail pourquoi l’augmentation du prix d’un bien Giffen va entraîner une augmentation de la quantité consommée (demandée) de ce bien.`,
 ["Hausse de Px : la droite de budget pivote vers l’intérieur (B1 → B2)","Décomposition : droite fictive B1a, parallèle à B2 et tangente à I1","Effet de substitution f → g : X relativement plus cher, sa quantité baisse toujours","Effet revenu g → h : le revenu réel baisse ; X est inférieur, donc sa quantité augmente","Giffen : l’effet revenu dépasse l’effet de substitution, effet net positif","Condition réaliste : bien inférieur occupant une grande part du budget"],
 `<p>Px augmente : B1 pivote en B2. On décompose avec <b>B1a</b>, parallèle à B2 (nouveaux prix) et tangente à I1 (ancienne satisfaction).</p><ol><li><b>Substitution</b> (f → g) : X est devenu relativement plus cher. Qx baisse, toujours.</li><li><b>Revenu</b> (g → h) : le pouvoir d’achat baisse. X est un bien inférieur : quand on s’appauvrit, on en consomme <b>plus</b>.</li><li><b>Total</b> : pour un bien Giffen, l’effet revenu <b>dépasse</b> l’effet de substitution. Qx augmente. Exemple du cours : 8 → 7 → 9.</li></ol>`,
 "Tout Giffen est inférieur. Tout inférieur n’est pas Giffen : il faut |ER| &gt; |ES|.", { graph:G7.gif });

open("a98-th", "A|Janvier 1998|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "eff", 22,
 `<p>« Lorsque le prix d’un bien inférieur augmente, la quantité demandée de ce bien va nécessairement baisser ». Discutez cette affirmation, en détaillant notamment les effets de substitution et de revenu provoqués par une hausse de prix d’un bien inférieur.</p><p>Discutez brièvement l’affirmation selon laquelle, abstraction faite du revenu, 2 biens sont nécessairement substituables pour un consommateur.</p>`,
 ["Affirmation fausse à cause du mot « nécessairement »","Effet de substitution : négatif","Effet revenu : positif, car le bien est inférieur","Cas classique : |ES| > |ER| → la quantité baisse","Cas Giffen : |ER| > |ES| → la quantité augmente","Deuxième affirmation : vraie. Sans effet revenu, seul reste l’effet de substitution, toujours positif pour l’autre bien","Avec l’effet revenu, deux biens peuvent être complémentaires"],
 `<p><b>1.</b> Les deux effets s’opposent. Substitution : Qx baisse. Revenu : le pouvoir d’achat baisse et, X étant inférieur, Qx augmente.</p><ul><li>Si la substitution l’emporte (cas classique, 8 → 5 → 6), Qx <b>baisse</b>.</li><li>Si le revenu l’emporte (Giffen, 8 → 7 → 9), Qx <b>augmente</b>.</li></ul><p>« Nécessairement » est donc faux.</p><p><b>2.</b> Vrai. Le long d’une courbe d’indifférence, si l’on consomme moins de X, il faut plus de Y pour garder la même satisfaction (pente négative). Donc sans effet revenu, Px ↑ → Qy ↑ : les deux biens sont substituables. Ils ne deviennent complémentaires que si l’effet revenu négatif sur Y l’emporte.</p>`,
 "« Nécessairement » + bien inférieur : pense à Giffen.", { graphs:[G7.inf,G7.gif] });

/* ---------- SYLLABUS ---------- */
const TP7 = "S|Syllabus de TP|", OF7 = "|Corrigé officiel du TP", OS7 = "|Corrigé officiel du syllabus";
qcm("t1", TP7 + "Ch. 7, QCM 1" + OF7, "opt bud",
 `Durant sa semaine, un consommateur consomme uniquement des sandwichs et des hamburgers. À son optimum, le TMS des sandwichs par des hamburgers est de 2 (en valeur absolue). Et il consomme deux fois plus de sandwichs que de hamburgers. Le prix du sandwich est de 2 € et son revenu de 40 €. Combien de sandwichs consomme-t-il ?`,
 ["5","8","10","16"], 2,
 `<ol><li>TMS des sandwichs par des hamburgers = 2 : il cède 2 sandwichs pour 1 hamburger. Donc Ph/Ps = 2 → Ph = 4 €.</li><li>Budget : 2S + 4H = 40, avec S = 2H.</li><li>4H + 4H = 40 → H = 5, <b>S = 10</b>.</li></ol>`,
 ["C’est le nombre de hamburgers.","16 et 8 viennent d’un prix du hamburger à 1 € (TMS lu à l’envers).","Bonne réponse.","TMS lu à l’envers : Ph = 1 €."],
 "« TMS de A par B = 2 » : 2 A contre 1 B, donc B coûte 2 fois plus cher que A.");

qcm("t2", TP7 + "Ch. 7, QCM 2" + OF7, "eff",
 `Le graphique suivant reprend l’effet de l’augmentation du prix du bien A sur le choix du consommateur, qui passe du point a au point c. Laquelle des propositions suivantes est-elle exacte ?`,
 ["Les 2 biens sont substituts et le bien B est un bien normal","Les 2 biens sont substituts et le bien B est inférieur","Les 2 biens sont complémentaires et le bien B est normal","Les 2 biens sont complémentaires et le bien B est inférieur"], 1,
 `<p>On regarde l’axe du bien dont le prix <b>ne change pas</b> : B, en abscisse.</p><ul><li>De a à c, QB augmente quand PA augmente : <b>substituts</b>.</li><li>On trace la droite parallèle au nouveau budget et tangente à l’ancienne courbe : point g. De a à g, QB augmente (substitution). De g à c, QB augmente encore alors que le pouvoir d’achat baisse : B est <b>inférieur</b>.</li></ul>`,
 ["Un bien normal reculerait de g à c.","Bonne réponse : ES et ER vont dans le même sens.","QB augmente : pas complémentaires.","QB augmente : pas complémentaires."],
 "Bien dont le prix ne bouge pas : ES et ER dans le même sens → inférieur, et forcément substituts.",
 { qfig:{ xy:1, x:[0,11.5], y:[0,11.5], xl:"QB", yl:"QA", items:[["l","D","",[[0,10],[10,0]]],["l","O","",[[0,6],[10,0]]],["f","G","I1",ind7(3, 7, 1, -2),.4,10.6],["f","G","I2",ind7(6, 2.4, .6, -6),.4,10.6],["p",3,7,"a"],["p",6,2.4,"c"]] },
   graph:{ xy:1, t:"Avec le point g", x:[0,11.5], y:[0,11.5], xl:"QB", yl:"QA", items:[["l","D","B1",[[0,10],[10,0]]],["l","O","B2",[[0,6],[10,0]]],["l","D2","B1a",[[0,8.55],[11,1.95]]],["f","G","I1",ind7(3, 7, 1, -2),.4,10.6],["f","G","I2",ind7(6, 2.4, .6, -6),.4,10.6],["p",3,7,"a",2],["p",4.455,5.873,"g",2],["p",6,2.4,"c",2]] } });

const op7 = (A, B, b1, b2, I1, r1, I2, r2) => ({ xy:1, x:[0,11], y:[0,11], xl:"Steak", yl:"Haché", mini:1, items:[["l","D","",b1],["l","O","",b2],["f","G","U1",I1,r1[0],r1[1]],["f","G2","U2",I2,r2[0],r2[1]],["p",A[0],A[1],"A"],["p",B[0],B[1],"B"]] });
qcm("t3", TP7 + "Ch. 7, QCM 3" + OF7, "eff",
 `Lequel des graphiques suivants vous paraît-il bien refléter (passage de A à B) la hausse du prix du haché sur la quantité consommée de haché, supposé être un bien inférieur et Giffen ?`,
 ["Graphique 1","Graphique 2","Graphique 3","Graphique 4"], 1,
 `<p>Le haché est en <b>ordonnée</b>. Deux conditions :</p><ol><li>Prix du haché ↑ : la droite pivote autour de l’axe du steak, et son point sur l’axe du haché <b>descend</b>. Graphiques 1 et 2.</li><li>Giffen : la quantité de haché <b>augmente</b> de A à B. Graphiques 2 et 3.</li></ol><p>Seul le graphique <b>2</b> remplit les deux.</p>`,
 ["Le haché diminue : bien normal, ou inférieur non Giffen.","Bonne réponse.","C’est le prix du <b>steak</b> qui augmente.","C’est une <b>baisse</b> du prix du haché."],
 "Commence par la droite de budget : quel point reste fixe ? C’est l’axe de l’<b>autre</b> bien.",
 { optFigs:[
   op7([3,7],[4,3.6],[[0,10],[10,0]],[[0,6],[10,0]],ind7(3, 7, 1, -2),[.5,10.5],ind7(4, 3.6, .6, -6),[.4,10.5]),
   op7([7,3],[3,4.2],[[0,10],[10,0]],[[0,6],[10,0]],ind7(7, 3, 1, 4),[5.05,10.5],ind7(3, 4.2, .6, -10),[.4,9]),
   op7([6,4],[3,5],[[0,10],[10,0]],[[0,10],[6,0]],ind7(6, 4, 1, 1),[2.2,10.5],ind7(3, 5, 1.667, -2),[.6,7]),
   op7([3,4.2],[7,3],[[0,6],[10,0]],[[0,10],[10,0]],ind7(3, 4.2, .6, -10),[.4,9],ind7(7, 3, 1, 4),[5.05,10.5])] });

qcm("s1", TP7 + "Suppl. ch. 7, QCM 1" + OS7, "bud",
 `La contrainte budgétaire à laquelle un individu se trouve confronté représente :`,
 ["toutes les combinaisons de biens qui procurent un niveau de satisfaction donné à cet individu","toutes les combinaisons de biens choisies par cet individu pour différents niveaux de prix","toutes les combinaisons de prix et de revenu qui permettent à l’individu d’acheter un panier de bien donné","toutes les combinaisons de biens que cet individu est susceptible de consommer compte tenu de son revenu et des prix des biens"], 3,
 `Elle dit ce que le consommateur <b>peut</b> acheter, selon son revenu et les prix. Pas ce qu’il préfère.`,
 ["C’est une courbe d’indifférence.","C’est la courbe prix-consommation.","Les axes portent des quantités, pas des prix.","Bonne réponse."],
 "Budget = ce que je peux. Indifférence = ce que je préfère. Optimum = les deux.");

qcm("s2", TP7 + "Suppl. ch. 7, QCM 2" + OS7, "bud",
 `Le budget de Sarah lui permet de consommer un panier de biens composé de 10 pêches et de 52 bananes. Elle pourrait aussi, avec le même budget, acheter 31 pêches et 10 bananes. Sachant que le prix des pêches est de 1 €, quel est le prix des bananes ?`,
 ["0,5 €","0,2 €","1 €","2 €"], 0,
 `Même budget : 10 + 52b = 31 + 10b → 42b = 21 → <b>b = 0,5 €</b>. (Budget : 36 €.)`,
 ["Bonne réponse.","Donne 20,4 € et 33 € : budgets différents.","62 € et 41 €.","114 € et 51 €. C’est le rapport inverse."],
 "Deux paniers sur la même droite : écris l’égalité des dépenses.");

qcm("s3", TP7 + "Suppl. ch. 7, QCM 3" + OS7, "crc",
 `Considérez la situation suivante. Sachant que l’optimum du consommateur passe de A à B suite à une baisse de son revenu, vous pouvez en déduire que :`,
 ["les biens X et Y sont des biens inférieurs","les élasticités-revenu des biens X et Y sont positives","l’élasticité-revenu du bien Y est négative, tandis que celle du bien X est positive","l’élasticité-revenu du bien X est négative, tandis que celle du bien Y est positive"], 2,
 `Le revenu baisse. X <b>baisse</b> aussi : élasticité-revenu positive (normal). Y <b>augmente</b> : élasticité-revenu négative (inférieur).`,
 ["Deux biens ne peuvent pas être inférieurs tous les deux : la dépense totale baisse.","Y augmente alors que le revenu baisse.","Bonne réponse.","Inversé."],
 "Même sens que le revenu : normal. Sens contraire : inférieur.",
 { qfig:{ xy:1, x:[0,11], y:[0,11], xl:"X", yl:"Y", items:[["l","D","",[[0,10],[10,0]]],["l","O","",[[0,7],[7,0]]],["f","G","",ind7(8, 2, 1, 5.4),6.05,10.6],["f","G","",ind7(3.2, 3.8, 1, 0),1.2,10],["p",8,2,"A"],["p",3.2,3.8,"B"]] } });

qcm("s4", TP7 + "Suppl. ch. 7, QCM 4" + OS7, "ind",
 `Pour construire la courbe d’indifférence d’un consommateur qui a le choix entre deux biens, il est nécessaire et suffisant de connaître :`,
 ["les prix de ces biens","les préférences du consommateur à l’égard de ces biens et les prix de ces biens","le revenu du consommateur","les préférences du consommateur à l’égard de ces biens","les prix de ces biens et le revenu du consommateur"], 3,
 `Une courbe d’indifférence ne dépend que des <b>préférences</b>. Les prix et le revenu servent à la droite de budget.`,
 ["Budget.","Les prix sont inutiles ici.","Budget.","Bonne réponse.","C’est tout ce qu’il faut pour la droite de budget."],
 "Prix et revenu : droite de budget. Goûts : courbes d’indifférence.");

qcm("s5", TP7 + "Suppl. ch. 7, QCM 5" + OS7, "ind",
 `Pour un consommateur, se situer sur une courbe d’indifférence d’un niveau plus élevé qu’une autre signifie pour lui :`,
 ["qu’il choisit un panier de biens qui épuisera tout son budget","qu’il choisit un panier de biens contenant moins des deux biens","une diminution de la satisfaction des besoins qu’il éprouve","un niveau de satisfaction identique au précédent puisqu’il choisit un nouveau panier contenant plus d’un des deux biens mais moins de l’autre bien","une augmentation de son niveau de satisfaction"], 4,
 `Plus une courbe est au Nord-Est, plus la satisfaction est élevée (non-satiété).`,
 ["Les courbes d’indifférence ne parlent pas du budget.","Moins des deux biens : courbe plus basse.","C’est l’inverse.","C’est un déplacement <b>le long</b> d’une même courbe.","Bonne réponse."],
 "Nord-Est = plus de satisfaction.");

qcm("s6", TP7 + "Suppl. ch. 7, QCM 6" + OS7, "bud",
 `Un consommateur consacre son revenu à l’achat de deux biens X et Y. Le prix unitaire du bien Y est de 15 €. Sachant que son revenu lui permet d’acheter au maximum 30 unités du bien X ou 40 unités du bien Y, alors :`,
 ["son revenu est égal à 450 € et le prix unitaire du bien X est égal à 10 €","son revenu est égal à 600 € et le prix unitaire du bien X est égal à 20 €","son revenu est égal à 600 € et le prix unitaire du bien X est égal à 15 €","son revenu est égal à 1050 € et le prix unitaire du bien X est égal à 20 €","son revenu est égal à 450 € et le prix unitaire du bien X est égal à 15 €"], 1,
 `R = 40 × 15 = <b>600 €</b>. Px = 600 / 30 = <b>20 €</b>.`,
 ["450 = 30 × 15 mélange les deux biens.","Bonne réponse.","600 / 30 = 20, pas 15.","1.050 additionne les deux achats : c’est l’un <b>ou</b> l’autre.","Même mélange que a."],
 "Intercept × prix = revenu. Commence par le bien dont tu connais le prix.");

qcm("s7", TP7 + "Suppl. ch. 7, QCM 7" + OS7, "opt",
 `Un consommateur choisit de consommer 2 biens, du pain et du fromage. À l’optimum, le taux marginal de substitution du pain au fromage vaut − 1/2, alors que son budget mensuel est de 90 €. Sachant que le prix du pain est d’1 € et qu’il consomme 30 pains par mois, combien consomme-t-il de fromages ?`,
 ["0 fromage","30 fromages","60 fromages","90 fromages"], 1,
 `Prix du pain / prix du fromage = 1/2 → fromage à 2 €. 90 = 30 × 1 + 2F → <b>F = 30</b>.`,
 ["Il lui reste 60 €.","Bonne réponse.","60 suppose un fromage à 1 €.","90 suppose qu’il n’achète pas de pain, et un fromage à 1 €."],
 "À l’optimum, le TMS te donne le rapport des prix. Ensuite, le budget.");

qcm("s8", TP7 + "Suppl. ch. 7, QCM 8" + OS7, "bud",
 `<p>Le graphique suivant représente l’évolution de la contrainte budgétaire d’un individu. Quelles propositions sont susceptibles d’expliquer le passage de AB à AC, sachant que la distance OC est le double de OB ?</p><ul><li>A : Le revenu (R) et le prix du bien Y (Py) restent constants, alors que le prix du bien X (Px) diminue de 50 %</li><li>B : R et Py doublent, Px reste constant</li><li>C : R reste constant, Px et Py doublent</li><li>D : Px et Py diminuent de 50 %</li></ul>`,
 ["Seule la proposition A est correcte","Les propositions B et D sont correctes","Toutes les propositions sont correctes","Les propositions A et B sont correctes"], 3,
 `Il faut que R/Py soit constant et que R/Px double.${tb("Cas|R/Py|R/Px","A|constant|× 2 ✓","B|2R/2Py : constant|2R/Px : × 2 ✓","C|÷ 2|÷ 2","D|× 2|× 2")}`,
 ["B marche aussi.","D déplace toute la droite.","C réduit le budget.","Bonne réponse."],
 "Regarde les deux intercepts : R/Px et R/Py. Rien d’autre.",
 { qfig:{ xy:1, x:[0,11], y:[0,7.5], xl:"Qx", yl:"Qy", items:[["l","D","",[[0,6],[4.6,0]]],["l","O","",[[0,6],[9.2,0]]],["p",0,6,"A"],["p",4.6,0,"B"],["p",9.2,0,"C"]] } });

open("s-a1", TP7 + "Suppl. ch. 7, application 1" + OS7, "eff", 12,
 `<p>Les habitants de Paris ont un revenu donné. Ils consomment notamment de l’essence et des week-ends à la campagne (le voyage dure 3 h). Le prix du carburant double.</p><ol type="a"><li>Quel est l’effet sur la quantité demandée de carburant ?</li><li>Quel est l’effet sur la demande de week-ends à la campagne ? Exposez à la fois l’effet substitution et l’effet revenu.</li><li>Comment évolue le prix des chambres d’hôtel à la campagne pendant le week-end ?</li><li>Il existe un lieu de villégiature plus proche. Que devient la demande de chambres d’hôtel à cet endroit ?</li></ol>`,
 ["a) Qd d’essence baisse","b) La demande de week-ends baisse : essence et week-ends sont complémentaires","b) Effet revenu négatif : le revenu réel baisse","c) D → gauche, offre excédentaire, le prix des chambres baisse","d) D → droite, demande excédentaire, le prix monte"],
 `<p><b>a)</b> Loi de la demande : ↓. <b>b)</b> Complémentaires : la demande de week-ends lointains baisse. Le corrigé du syllabus écrit : effet de substitution négatif et effet revenu négatif.</p><p class="note">Dans le cadre strict de ton cours à deux biens, l’effet de substitution sur Y est toujours positif, et c’est l’effet revenu qui l’emporte pour des complémentaires. Ici, le corrigé raisonne sur les week-ends lointains, qui « contiennent » de l’essence : ils deviennent eux-mêmes plus chers.</p><p><b>c)</b> D → gauche : Pe et Qe baissent. <b>d)</b> Substitut du lieu lointain : D → droite, Pe et Qe augmentent.</p>`,
 "Un bien qui utilise beaucoup d’essence devient plus cher quand l’essence monte : traite-le comme un complémentaire.");

open("s-a2", TP7 + "Suppl. ch. 7, application 2" + OS7, "opt ind", 6,
 `<p>Le consommateur Y répartit son revenu entre les CD et les vêtements. Associez chaque point du graphique avec une phrase :</p><ol><li>Le point auquel le consommateur maximise son utilité</li><li>Le point auquel il n’achète que des CD</li><li>Une combinaison de biens qui n’épuise pas tout son revenu</li><li>Un point qui procure la même satisfaction que le point d, mais qu’il ne peut pas se permettre</li><li>Le point auquel il n’achète que des vêtements</li><li>Une combinaison préférée à celle du point d, qu’il ne peut pas se permettre</li></ol>`,
 ["1 : d","2 : c","3 : a","4 : e","5 : b","6 : f"],
 `<p>d : tangence. b et c : extrémités de la droite. a : sous la droite. e : sur la même courbe que d, mais au-dessus de la droite. f : sur une courbe plus élevée.</p>`,
 "Deux questions par point : où est-il par rapport à la droite ? Par rapport à la courbe ?",
 { qfig:{ xy:1, x:[0,11.5], y:[0,11.5], xl:"CD", yl:"Vêtements", items:[["l","D","",[[0,10],[10,0]]],["f","G","",ind7(5, 5, 1, 1),2.9,11],["p",2.3,3.6,"a"],["p",0,10,"b"],["p",10,0,"c"],["p",5,5,"d"],["p",9,3,"e"],["p",8,7,"f"]] } });

qcm("s-a3", TP7 + "Suppl. ch. 7, application 3" + OS7, "bud",
 `Le consommateur se trouve au point P ; la droite représente sa contrainte budgétaire. Laquelle des propositions suivantes pourrait-elle expliquer le passage du point P au point Q ?`,
 ["Une hausse du prix du bien X et un plus grand pourcentage de diminution du prix du bien Y","Une hausse du prix de X et un petit pourcentage de hausse du prix du bien Y","Une baisse du revenu réel"], 0,
 `Q est au-dessus de l’ancienne droite : le pouvoir d’achat a <b>augmenté</b> dans cette zone. Il contient plus de Y et moins de X : Y est devenu relativement moins cher.`,
 ["Bonne réponse.","Deux hausses de prix réduisent le budget : Q serait inaccessible.","Q serait sous la droite."],
 "Point au-dessus de l’ancienne droite : il faut un gain de pouvoir d’achat quelque part.",
 { qfig:{ xy:1, x:[0,11], y:[0,11], xl:"X", yl:"Y", items:[["l","D","",[[0,8],[10,0]]],["p",6,3.2,"P"],["p",2.4,8,"Q"]] } });

/* ---------- TYPE PROF ---------- */
calc("p1", "P|Équation de budget", "bud", 8,
 `Nora dispose de 120 €. Une place de cinéma (X) coûte 6 €, un livre de poche (Y) 4 €.`,
 [["Écris la droite de budget Qy = a + b·Qx.", [["a",30],["b (avec signe)",-1.5]], `6X + 4Y = 120 → <b>Y = 30 − 1,5X</b>.`],
  ["Le cinéma passe à 4 €. Nouvelle pente et nombre maximal de places ?", [["Pente (avec signe)",-1],["Places au maximum",30]], `Y = 30 − X. La droite pivote autour de (0 ; 30) ; au maximum 120/4 = <b>30</b> places.`],
  ["Les prix sont de nouveau 6 € et 4 €, et son budget passe à 180 €. Que devient l’ordonnée à l’origine ?", [["a",45]], `180/4 = <b>45</b>. Pente inchangée (− 1,5) : déplacement parallèle.`]],
 "Intercept = R/Py. Pente = − Px/Py. Le revenu ne touche jamais la pente.");

qcm("p2", "P|Inflation", "bud",
 `Tous les prix et le revenu augmentent de 10 %. Que devient la droite de budget ?`,
 ["Elle se déplace vers la gauche","Elle se déplace vers la droite","Elle pivote autour d’un axe","Elle reste identique"], 3,
 `R/Px, R/Py et Px/Py sont inchangés : 1,1R / 1,1P = R/P. Le pouvoir d’achat est le même.`,
 ["Ce serait le cas si seuls les prix montaient.","Ce serait le cas si seul le revenu montait.","Il faudrait un changement de prix relatif.","Bonne réponse."],
 "Seuls les rapports comptent : R/Px, R/Py, Px/Py.");

calc("p3", "P|Substituts parfaits", "opt", 12,
 `Zoé échange toujours 1 smoothie contre 2 sodas sans changer de satisfaction. Elle a 45 €. Un smoothie (X) coûte 5 €, un soda (Y) 3 €.`,
 [["Quel est son panier optimal ?", [["Smoothies",9],["Sodas",0]], `TMS = 2 et Px/Py = 5/3 ≈ 1,67. TMS plus grand : tout en X. 45/5 = <b>9</b>.`],
  ["Le smoothie passe à 7 €. Nouveau panier ?", [["Smoothies",0],["Sodas",15]], `7/3 ≈ 2,33 &gt; 2 : tout en Y. 45/3 = <b>15</b>.`],
  ["À quel prix du smoothie Zoé est-elle indifférente entre les deux ?", [["Prix (€)",6]], `Px/3 = 2 → <b>6 €</b>.`]],
 "Prix de bascule = TMS × Py.");

qcm("p4", "P|Taux marginal de substitution", "ind",
 `En un point, le TMS vaut 3, avec Y en ordonnée. Cela signifie que le consommateur accepte de :`,
 ["céder 3 Y pour 1 X de plus","céder 1 Y pour 3 X de plus","payer X 3 € de plus","acheter 3 fois plus de X que de Y"], 0,
 `TMS = |ΔQy/ΔQx| : le nombre d’unités de Y cédées pour une unité supplémentaire de X, à satisfaction constante.`,
 ["Bonne réponse.","Ce serait un TMS de 1/3.","Le TMS ne parle pas de prix.","Il ne donne pas les quantités du panier."],
 "TMS : Y sur X, en valeur absolue, à satisfaction constante.", { graph:G7.ci });

qcm("p5", "P|Aller vers l’optimum", "opt",
 `Un consommateur est sur sa droite de budget. Son TMS vaut 4 et Px/Py vaut 2. Que doit-il faire pour augmenter sa satisfaction ?`,
 ["Ne rien changer","Acheter plus de Y et moins de X","Acheter plus de X et moins de Y","Dépenser moins au total"], 2,
 `Il est prêt à céder 4 Y pour 1 X, mais le marché ne lui en demande que 2. Chaque X de plus améliore sa situation, jusqu’à TMS = 2.`,
 ["Il faudrait TMS = Px/Py.","Il s’éloignerait de l’optimum.","Bonne réponse.","Sous la droite, la satisfaction baisse."],
 "TMS &gt; Px/Py : plus de X. TMS &lt; Px/Py : plus de Y.", { graph:G7.opt });

qcm("p6", "P|Propriétés", "ind",
 `Pourquoi deux courbes d’indifférence d’un même consommateur ne peuvent-elles pas se couper ?`,
 ["Leur pente est toujours positive","Le TMS y est toujours constant","Le budget serait dépassé","Les préférences seraient incohérentes"], 3,
 `Au croisement, un même panier aurait deux niveaux de satisfaction. Par transitivité, tous les paniers des deux courbes se vaudraient, même ceux qui contiennent plus des deux biens.`,
 ["Elle est négative.","Il est décroissant en général.","Le budget n’intervient pas.","Bonne réponse."],
 "Pente négative, TMS décroissant, Nord-Est meilleur, jamais de croisement.");

calc("p7", "P|Décomposer un effet prix", "eff", 8,
 `Le prix du riz augmente. La consommation d’un ménage passe de 20 à 14 kg sur la droite parallèle au nouveau budget et tangente à l’ancienne courbe, puis à 17 kg au nouvel optimum.`,
 [["Effet de substitution, effet revenu et effet total sur le riz ?", [["Substitution (avec signe)",-6],["Revenu (avec signe)",3],["Total (avec signe)",-3]], `14 − 20 = <b>− 6</b> ; 17 − 14 = <b>+ 3</b> ; total <b>− 3</b>. Sens opposés : le riz est <b>inférieur</b>. |ES| &gt; |ER| : il n’est <b>pas Giffen</b>.`]],
 "f → g : substitution. g → h : revenu. Toujours dans cet ordre.", { graph:G7.inf });

qcm("p8", "P|Relation entre deux biens", "eff",
 `Px augmente. La quantité de Y passe de 10 à 16 par effet de substitution, puis à 9 par effet revenu. Que peut-on dire ?`,
 ["Y est normal, les biens sont substituts","Y est normal, les biens sont complémentaires","Y est inférieur, les biens sont substituts","Y est inférieur, les biens sont complémentaires"], 1,
 `ES = + 6, ER = − 7. Sens contraires : Y est <b>normal</b>. Total − 1 : Qy baisse quand Px monte → <b>complémentaires</b>.`,
 ["Il faudrait un total positif.","Bonne réponse.","Il faudrait un effet revenu positif.","Impossible : un Y inférieur donne toujours des substituts."],
 "Sens de ER → normal ou inférieur. Signe du total → complémentaires ou substituts.", { graph:G7.comp });

qcm("p9", "P|Bien Giffen", "eff",
 `Un bien est Giffen lorsque, après une hausse de son prix :`,
 ["l’effet revenu positif dépasse l’effet de substitution","l’effet de substitution positif dépasse l’effet revenu","les deux effets sont négatifs","les deux effets sont positifs"], 0,
 `Substitution : négative. Revenu : positif, car le bien est inférieur. Si le second l’emporte, la quantité augmente avec le prix : exception à la loi de la demande.`,
 ["Bonne réponse.","L’effet de substitution est toujours négatif pour le bien dont le prix monte.","C’est un bien normal.","Impossible pour la même raison."],
 "Giffen = inférieur + |ER| &gt; |ES|.", { graph:G7.gif });

qcm("p10", "P|Courbe revenu-consommation", "crc",
 `X est un bien inférieur et Y un bien normal. Quand le revenu augmente, la courbe revenu-consommation, avec X en abscisse, se dirige vers :`,
 ["le haut et la droite","le bas et la droite","le haut et la gauche","le bas et la gauche"], 2,
 `Y augmente (haut), X diminue (gauche).`,
 ["Deux biens normaux.","Ce serait Y inférieur et X normal.","Bonne réponse.","Impossible : le revenu augmente."],
 "Traduis chaque bien par une direction sur son axe.", { graph:G7.ri });

calc("p11", "P|Demande de marché", "crc", 6,
 `Trois personnes demandent des bougies. À 8 €, elles en veulent 5, 7 et 0. À 6 €, elles en veulent 6, 9 et 3.`,
 [["Demande de marché à 8 € et à 6 € ?", [["À 8 €",12],["À 6 €",18]], `Addition <b>horizontale</b> : 5 + 7 + 0 = <b>12</b> ; 6 + 9 + 3 = <b>18</b>. La troisième personne n’entre sur le marché qu’à un prix plus bas : la demande de marché peut être coudée.`]],
 "On additionne des quantités à prix donné. Jamais des prix.");

qcm("p12", "P|Changement de prix", "bud",
 `Le prix du bien Y, en ordonnée, baisse. Comment bouge la droite de budget ?`,
 ["Elle pivote autour du point sur l’axe des Y","Elle pivote autour du point sur l’axe des X","Elle se déplace parallèlement vers la droite","Elle se déplace parallèlement vers la gauche"], 1,
 `R/Px ne change pas : le point sur l’axe des <b>X</b> est fixe. R/Py augmente : l’autre extrémité monte.`,
 ["Ce serait pour un changement de Px.","Bonne réponse.","Il faudrait que le revenu augmente.","Il faudrait que le revenu baisse."],
 "Le point fixe est sur l’axe du bien dont le prix ne change pas.");

qcm("p13", "P|Y inférieur", "eff",
 `Px augmente et Y est un bien inférieur. X et Y sont alors :`,
 ["nécessairement substituts","nécessairement complémentaires","indépendants l’un de l’autre","substituts ou complémentaires selon les cas"], 0,
 `Substitution : Qy ↑. Revenu : le pouvoir d’achat baisse et Y est inférieur, donc Qy ↑ aussi. Les deux effets poussent Qy vers le haut : <b>substituts</b>, sans exception.`,
 ["Bonne réponse.","Il faudrait que Qy baisse.","Qy augmente clairement.","Vrai seulement si Y est normal."],
 "Y normal : ça dépend. Y inférieur : toujours substituts.", { graph:G7.subs });

qcm("p14", "P|Courbe prix-consommation", "crc",
 `Quelle courbe obtient-on en reportant, sur un graphique prix-quantité, les optimums trouvés pour plusieurs prix de X ?`,
 ["La courbe d’indifférence","La droite de budget","La courbe revenu-consommation","La demande individuelle"], 3,
 `Chaque prix donne une droite de budget, chaque droite un optimum, chaque optimum une quantité de X. Prix et quantité ensemble : la <b>demande individuelle</b>.`,
 ["Même satisfaction, pas de prix.","Ce que l’on peut acheter.","Elle fait varier le revenu, pas le prix.","Bonne réponse."],
 "Prix-consommation → demande individuelle → (addition) → demande de marché.", { graphs:[G7.pc,G7.dem] });

qcm("p15", "P|Effet de substitution", "eff",
 `Sur le graphique d’une hausse de prix, que représente la droite fictive B1a ?`,
 ["Les anciens prix et la nouvelle satisfaction","Les nouveaux prix et la nouvelle satisfaction","Les nouveaux prix et l’ancienne satisfaction","Les anciens prix et l’ancienne satisfaction"], 2,
 `B1a est <b>parallèle à B2</b> (nouveaux prix) et <b>tangente à I1</b> (ancienne satisfaction). On compense la perte de pouvoir d’achat pour isoler la substitution.`,
 ["Aucune droite ne correspond.","C’est B2.","Bonne réponse.","C’est B1."],
 "B1a : pente de B2, courbe I1.", { graph:G7.norm });

/* ---------- SYNTHÈSE ---------- */
syn("0. L’objectif du consommateur", [
 ["Maximiser sa satisfaction sous contrainte de budget",1,`<ol><li>Droite de budget : que <b>peut</b>-il acheter ?</li><li>Courbes d’indifférence : que <b>préfère</b>-t-il ?</li><li>Équilibre : que <b>choisit</b>-il ?</li><li>Puis : que se passe-t-il si le revenu ou un prix change ?</li></ol>`] ]);
syn("1. La droite de budget", [
 ["Équation",1,`<p>R = Px·Qx + Py·Qy, donc <b>Qy = R/Py − (Px/Py)·Qx</b>.</p><p>Ordonnée à l’origine R/Py ; point sur l’axe des X : R/Px ; pente − Px/Py. Au-dessus : inaccessible. En dessous : budget non épuisé.</p>`,[G7.bud]],
 ["Changement de revenu",1,`<p>Déplacement <b>parallèle</b> : vers la droite si R augmente, vers la gauche si R baisse. La pente ne change pas.</p>`,[G7.budR]],
 ["Changement de prix",1,`<p>La droite <b>pivote</b> autour du point situé sur l’axe de l’<b>autre</b> bien. Px baisse : pivot vers l’extérieur sur l’axe des X.</p><p>Tous les prix varient du même pourcentage : déplacement parallèle.</p>`,[G7.budP]] ]);
syn("2. Les courbes d’indifférence", [
 ["Définition et hypothèses",1,`<p>Ensemble des paniers qui apportent la <b>même satisfaction</b>. On suppose que le consommateur sait <b>classer</b> (analyse ordinale), de façon cohérente : si A &gt; B et B &gt; C, alors A &gt; C (transitivité).</p>`],
 ["Le TMS",1,`<p><b>TMS = |ΔQy/ΔQx|</b> : quantité de Y que l’on accepte de céder pour une unité de X en plus, à satisfaction constante.</p><p>Il <b>diminue</b> : plus on a de X, moins on est prêt à céder de Y.</p>`,[G7.ci]],
 ["Les 4 propriétés",1,`<ol><li>Pente négative.</li><li>TMS décroissant (courbe convexe).</li><li>Plus au Nord-Est = plus de satisfaction.</li><li>Elles ne se coupent jamais.</li></ol>`],
 ["Cas des substituts parfaits",1,`<p>Taux d’échange constant : TMS constant, courbes d’indifférence <b>droites</b>. C’est le cas de presque toutes les applications d’examen.</p>`] ]);
syn("3. L’équilibre du consommateur", [
 ["La tangence",1,`<p>Il choisit un point <b>sur</b> la droite de budget, là où elle touche la courbe la plus haute : <b>TMS = Px/Py</b>.</p>`,[G7.opt]],
 ["Pourquoi pas un autre point ?",0,`<p>En s, il accepterait de céder 10 Y contre 4 X (même satisfaction, en s’). Le marché lui en donne 5 contre 10 Y (en t). Il gagne donc à acheter plus de X, jusqu’en t.</p>`],
 ["Méthode des substituts parfaits",1,`<ol><li>Écris la droite de budget et sa pente.</li><li>Traduis « 1 X vaut autant que k Y » : TMS = k.</li><li>Compare : TMS &gt; Px/Py → <b>tout en X</b> ; TMS &lt; Px/Py → <b>tout en Y</b> ; égalité → n’importe quel point de la droite.</li><li>Quantité = R / prix du bien choisi.</li><li>Trace les courbes d’indifférence : des droites parallèles.</li></ol><p>Prix de bascule : Px = TMS × Py.</p>`] ]);
syn("4. Changement de revenu ou de prix", [
 ["Courbe revenu-consommation",1,`<p>Relie les optimums quand <b>R</b> varie, à prix constants. Deux biens normaux : elle monte vers la droite. X inférieur : elle recule vers la gauche.</p>`,[G7.rc,G7.ri]],
 ["Courbe prix-consommation et demande",1,`<p>Relie les optimums quand <b>Px</b> varie. En reportant (Qx ; Px), on obtient la <b>demande individuelle</b>.</p>`,[G7.pc,G7.dem]],
 ["Demande de marché",0,`<p>Somme <b>horizontale</b> des demandes individuelles. Dans le cours : 10 + 13 = 23 à 50 €.</p>`] ]);
syn("5. Effets de substitution et de revenu", [
 ["Les deux effets",1,`<ul><li><b>Substitution</b> : le prix relatif change. Toujours au détriment du bien dont le prix augmente.</li><li><b>Revenu</b> : le pouvoir d’achat change. Ambigu : dépend du type de bien.</li></ul>`],
 ["La construction en 4 traits",1,`<ol><li>B1, I1, point <b>f</b>.</li><li>B2 après la hausse de prix, I2, point <b>h</b>.</li><li><b>B1a</b> : parallèle à B2, tangente à I1, point <b>g</b>.</li><li>f → g : substitution. g → h : revenu.</li></ol>`,[G7.norm]],
 ["Le bien dont le prix change",1,`${tb("Hausse de Px|Substitution|Revenu|Total sur X|Exemple du cours","Normal|−|−|−|8 → 5 → 3","Inférieur, non Giffen|−|+ (plus faible)|−|8 → 5 → 6","Inférieur, Giffen|−|+ (plus fort)|<b>+</b>|8 → 7 → 9")}`,[G7.inf,G7.gif]],
 ["Le bien dont le prix ne change pas",1,`${tb("Hausse de Px|Substitution sur Y|Revenu sur Y|Total sur Y|Relation","Y normal, |ES| faible".replace("|ES|", "ES") + "|+|− (plus fort)|−|complémentaires, 14 → 17 → 12","Y normal, ES forte|+|− (plus faible)|+|substituts, 12 → 18 → 15","Y inférieur|+|+|+|toujours substituts")}`,[G7.comp,G7.subs]],
 ["Quand les biens sont-ils complémentaires ?",0,`<p>Quand la substitution est faible (mauvais substituts : repas et cinéma) et l’effet revenu fort : X pèse lourd dans le budget et Y a une forte élasticité-revenu (bien de luxe).</p>`] ]);

_c.EXAMS = [
 { s:"Janvier 2026", on:"1 QCM sur 10 et une application sur deux", pts:"3,6", d:"3 points pour Alice au festival, et 0,6 pour le QCM si les 10 QCM ont le même poids.", v:3.6 },
 { s:"Août 2025", on:"0 question", pts:"0", d:"rien sur ce chapitre.", v:0 } ];
_c.PATTERNS = [
 { t:"Deux biens échangés à taux constant", n:"2002, 2011, 2023, janvier 2026", d:"Olives, attractions, chocolat, frites : quatre fois le même exercice. Courbes d’indifférence droites, optimum dans un coin, puis un prix qui change et fait basculer le choix.", ex:["m7-a26-app","m7-a23-app","m7-a11-app","m7-a02-app"] },
 { t:"Combiner effet de substitution et effet revenu", n:"1998, 1999, janvier 2026, TP", d:"On te demande de classer un bien (normal, inférieur, Giffen) ou une relation (substituts, complémentaires). Tout se joue sur les signes.", ex:["m7-a26-10","m7-a98-th","m7-a99-th","m7-t2","m7-t3"] },
 { t:"Retrouver un prix ou une quantité avec le budget", n:"Syllabus", d:"Deux paniers, un TMS ou deux intercepts : une seule équation suffit.", ex:["m7-t1","m7-s2","m7-s6","m7-s7"] } ];
_c.TRAPS = [
 ["Énoncé","Quel bien est en abscisse ?","L’énoncé le fixe souvent. Écris « X = … » avant tout."],
 ["Calcul","Lire le TMS à l’envers","« 1 chocolat = 3 chewing-gums » avec le chocolat en X : TMS = 3, pas 1/3."],
 ["Raisonnement","Chercher une tangence avec des substituts parfaits","L’optimum est dans un coin."],
 ["Graphique","Faire pivoter autour du mauvais axe","Le point fixe est sur l’axe du bien dont le prix ne change <b>pas</b>."],
 ["Signes","Pente de la droite","Pente = − Px/Py. Garde le signe si on demande « la pente »."],
 ["Raisonnement","Regarder le mauvais axe","Nature du bien dont le prix change : son axe. Substituts ou complémentaires : l’axe de l’<b>autre</b>."],
 ["Vocabulaire","« Inférieur donc Giffen »","Il faut en plus |ER| &gt; |ES|."],
 ["Vocabulaire","Effet de substitution ambigu","Non, c’est l’effet <b>revenu</b> qui est ambigu."],
 ["Unités","Quantités entières","Alice n’achète pas 6,4 paquets de frites : liste les combinaisons entières si on les demande."],
 ["Raisonnement","Taxe totale = taxe unitaire","Taxe totale = taxe × quantité <b>après</b> la taxe."] ];
_c.FORMULAS = [
 ["Contrainte de budget","R = Px·Qx + Py·Qy",""],
 ["Droite de budget","Qy = R/Py − (Px/Py)·Qx","Y en ordonnée"],
 ["Points extrêmes","R/Px et R/Py","Tout dépensé pour un seul bien"],
 ["TMS","|ΔQy/ΔQx|","À satisfaction constante"],
 ["Optimum","TMS = Px/Py","Tangence, courbes convexes"],
 ["Substituts parfaits","TMS > Px/Py : tout en X ; TMS < Px/Py : tout en Y","TMS constant"],
 ["Prix de bascule","Px = TMS × Py","Au-delà, plus aucun X"],
 ["Effet de substitution","Q(g) − Q(f)","g sur B1a, parallèle à B2, tangente à I1"],
 ["Effet revenu","Q(h) − Q(g)","h : nouvel optimum"],
 ["Effet total","Q(h) − Q(f)","Somme des deux"],
 ["Demande de marché","Somme des quantités à prix donné","Addition horizontale"] ];
_c.COMPARE = [
 { t:"Bien dont le prix augmente", h:["","Substitution","Revenu","Total"], r:[["Normal","−","−","−"],["Inférieur","−","+","−"],["Giffen","−","+","+"]] },
 { t:"L’autre bien, quand Px augmente", h:["","Substitution","Revenu","Total"], r:[["Complémentaire","+","−","−"],["Substitut, normal","+","−","+"],["Substitut, inférieur","+","+","+"]] },
 { t:"Que devient la droite de budget ?", h:["Changement","Effet"], r:[["Revenu ↑","parallèle vers la droite"],["Px ↑","pivote vers l’intérieur, fixe sur l’axe des Y"],["Py ↑","pivote vers l’intérieur, fixe sur l’axe des X"],["Tous les prix ↑ de x %","parallèle vers la gauche"],["Prix et revenu ↑ de x %","aucun changement"]] },
 { t:"Droite de budget et courbe d’indifférence", h:["","Droite de budget","Courbe d’indifférence"], r:[["Dit","ce que je peux","ce que je préfère"],["Dépend de","prix et revenu","goûts"],["Pente","Px/Py","TMS"]] } ];
_c.REFLEXES = ["Budget : R/Px, R/Py, puis la pente.","TMS constant : optimum dans un coin.","TMS > Px/Py : plus de X.","ES sur le bien dont le prix monte : toujours négatif.","Giffen = inférieur + effet revenu plus fort.","Y inférieur : toujours substituts.","f → g : substitution, g → h : revenu."];
_c.CARDS = [
 ["Équation de la droite de budget ?","Qy = R/Py − (Px/Py)·Qx."],
 ["Que devient la droite de budget si le revenu augmente ?","La droite de budget se déplace parallèlement vers la droite."],
 ["Px baisse : autour de quel point la droite pivote-t-elle ?","Autour du point sur l’axe des Y (R/Py)."],
 ["Définis une courbe d’indifférence.","Les paniers de biens qui apportent la même satisfaction."],
 ["Définis le TMS.","La quantité de Y que l’on accepte de céder pour une unité de X en plus, à satisfaction constante."],
 ["Les 4 propriétés des courbes d’indifférence ?","Pente négative, TMS décroissant, plus haut au Nord-Est, jamais de croisement."],
 ["Condition d’optimum du consommateur ?","TMS = Px/Py, au point de tangence."],
 ["Substituts parfaits et TMS > Px/Py : que choisit-on ?","Uniquement du bien X."],
 ["Qu’est-ce que la courbe revenu-consommation ?","Les optimums successifs quand le revenu varie, à prix constants."],
 ["D’où vient la courbe de demande individuelle ?","De la courbe prix-consommation : on reporte Qx pour chaque Px."],
 ["Effet de substitution ?","Changement de consommation dû au changement de prix relatif, à satisfaction constante."],
 ["Effet revenu ?","Changement de consommation dû à la variation du pouvoir d’achat."],
 ["Effets de substitution et de revenu : comment trace-t-on B1a ?","Parallèle à la nouvelle droite de budget et tangente à l’ancienne courbe d’indifférence."],
 ["Quand un bien est-il Giffen ?","Quand il est inférieur et que l’effet revenu dépasse l’effet de substitution."],
 ["Quand X et Y sont-ils complémentaires ?","Quand Px monte, l’effet revenu négatif sur Y dépasse l’effet de substitution positif."],
 ["Si Y est un bien inférieur, quelle relation a-t-il avec X ?","Toujours substituts."],
 ["Deux biens peuvent-ils être inférieurs en même temps ?","Non : si le revenu augmente, au moins l’un des deux est consommé davantage."] ];
