/* ===== MICRO, CHAPITRE 3 ===== */
chapter({ id:"m3", course:"micro", n:"3", t:"L’intervention publique dans une économie de marché",
  themes:{ pla:"Prix plancher et plafond", tax:"Taxes et subventions", inc:"Incidence fiscale", ext:"Externalités et taxe pigouvienne" },
  prof:{
    intro:"C’est le chapitre le plus rentable avec le 6 : trois QCM en janvier 2026, et toute la théorie (8 points) plus un QCM en août 2025. La question de théorie sur la taxe unitaire suit exactement les dias : définition, graphique, effets, formules, puis incidence avec des élasticités données.",
    base:"Base : examens de janvier 2026 et août 2025, plus les annales reprises dans ton syllabus (1998 à 2011).",
    absent:"Subvention avec graphique, taxe sur la valeur (TVA), quotas, externalités à la consommation, contrôle des loyers à long terme : au programme, pas encore vus dans tes annales. Les questions Type Prof les couvrent." } });

const G3 = {
 tax:{ schema:true, t:"Taxe unitaire", xmax:10, ymax:10, fill:[[0,6],[4,6],[4,5],[0,5]], fill2:[[0,5],[4,5],[4,4],[0,4]], curves:[{a:10,b:-1,k:"D",l:"D"},{a:0,b:1,k:"O",l:"O"},{a:-2,b:1,k:"O2",l:"O + t"}], pts:[[5,5,"E1"],[4,6,"E2"]] },
 inel:{ schema:true, t:"Offre inélastique, demande élastique", xmax:10, ymax:10, fill:[[0,6.27],[4.18,6.27],[4.18,5.91],[0,5.91]], fill2:[[0,5.91],[4.18,5.91],[4.18,2.27],[0,2.27]], curves:[{a:16.8,b:-2.01,k:"D",l:"D"},{a:3.59,b:0.26,k:"O",l:"O"},{a:2.55,b:0.26,k:"O2",l:"O + t"}], pts:[[5.13,5.81,"E1"],[4.18,6.28,"E2"]] },
 plan:{ schema:true, t:"Prix plancher au-dessus de Pe : surplus", xmax:10, ymax:10, curves:[{a:10,b:-1,k:"D",l:"D"},{a:0,b:1,k:"O",l:"O"}], hl:[[7,"P plancher"]], pts:[[5,5,"E"],[3,7,"Qd"],[7,7,"Qo"]] },
 plaf:{ schema:true, t:"Prix plafond sous Pe : pénurie", xmax:10, ymax:10, curves:[{a:10,b:-1,k:"D",l:"D"},{a:0,b:1,k:"O",l:"O"}], hl:[[3,"P plafond"]], pts:[[5,5,"E"],[3,3,"Qo"],[7,3,"Qd"]] },
 en:{ schema:true, t:"Externalité négative à la production", xmax:10, ymax:10, curves:[{a:10,b:-1,k:"D",l:"D"},{a:1,b:1,k:"O",l:"O = Cm"},{a:-2,b:1,k:"O2",l:"CmS"}], pts:[[5.5,4.5,"1"],[4,6,"2"]] },
 ep:{ schema:true, t:"Externalité positive à la production", xmax:10, ymax:10, curves:[{a:10,b:-1,k:"D",l:"D"},{a:-2,b:1,k:"O",l:"O = Cm"},{a:1,b:1,k:"O2",l:"CmS"}], pts:[[4,6,"1"],[5.5,4.5,"2"]] },
 cn:{ schema:true, t:"Externalité négative à la consommation", xmax:10, ymax:10, curves:[{a:12,b:-1,k:"D",l:"D = Bm"},{a:8,b:-1,k:"D2",l:"BmS"},{a:0,b:1,k:"O",l:"O"}], pts:[[6,6,"1"],[4,4,"2"]] },
 cp:{ schema:true, t:"Externalité positive à la consommation", xmax:10, ymax:10, curves:[{a:8,b:-1,k:"D",l:"D = Bm"},{a:12,b:-1,k:"D2",l:"BmS"},{a:0,b:1,k:"O",l:"O"}], pts:[[4,4,"1"],[6,6,"2"]] }
};

/* ---------- ANNALES ---------- */
qcm("a26-5", "A|Janvier 2026|QCM 1.5|Corrigé officiel", "pla",
 `<p>Le marché du gaz se trouve en déséquilibre suite à l’instauration d’un prix plafond de 180 € le MWh vendu.</p><p>Laquelle des mesures suivantes <b>ne</b> permet-elle <b>pas</b> de réduire ce déséquilibre ?</p>`,
 ["L’État subsidie la consommation d’électricité qui est produite avec du gaz","L’État encourage les ménages à isoler leur maison pour consommer moins de gaz","L’État subventionne l’utilisation de pompes à chaleur qui peuvent, comme le gaz, chauffer les pièces d’habitation","L’État organise de l’exploration en mer du Nord en vue de découvrir de nouveaux gisements de gaz"], 0,
 `<p>Plafond et déséquilibre : le plafond est sous Pe, donc <b>pénurie</b> (Qd &gt; Qo). Pour la réduire, il faut baisser la demande de gaz ou augmenter l’offre de gaz.</p><p>Subsidier l’électricité <b>produite avec du gaz</b> augmente la demande de gaz : la pénurie s’aggrave.</p>`,
 ["Bonne réponse : la demande de gaz augmente (le gaz est un facteur de production de cette électricité).","Réduit la demande de gaz, donc la pénurie.","Les pompes à chaleur sont des substituts du gaz : la demande de gaz baisse.","Augmente l’offre de gaz : la pénurie se réduit."],
 "Plafond : pénurie. Remède : D vers la gauche ou O vers la droite. Écris le sens du déplacement à côté de chaque mesure.");

qcm("a26-6", "A|Janvier 2026|QCM 1.6|Corrigé officiel", "inc tax",
 `<p>Vous supposez la demande de fromages très élastique au prix, l’offre étant d’une élasticité-prix moyenne. L’État impose une taxe de 10 € par fromage.</p><p>Que <b>ne</b> va-t-il <b>pas</b> se produire suite à l’imposition de cette taxe ?</p>`,
 ["Le prix net perçu (par fromage) par les offreurs ne va pas baisser de plus de 10 €","Le prix d’équilibre payé par fromage par les consommateurs va augmenter davantage que ce que le prix net perçu (par les offreurs) ne va baisser","Les recettes fiscales de l’État seront positives","Sur le marché, le prix d’équilibre payé par fromage par les consommateurs va augmenter de moins de 10 €"], 1,
 `<p>Le côté le <b>moins élastique</b> supporte le plus la taxe. Ici la demande est plus élastique que l’offre : ce sont les producteurs qui supportent le plus.</p><p>Donc (P2 − P1) &lt; P1 − (P2 − t) : le prix payé monte <b>moins</b> que le prix net ne baisse.</p>`,
 ["Vrai, donc pas la réponse : la baisse du prix net est au plus égale à t.","Bonne réponse : cela n’arrivera pas, c’est l’inverse.","Vrai : il reste des échanges, donc t × Q2 &gt; 0.","Vrai : P1 &lt; P2 &lt; P1 + t."],
 "Le moins élastique paie le plus. Les deux parts s’additionnent toujours pour donner t.", { graphs:[G3.tax] });

qcm("a26-7", "A|Janvier 2026|QCM 1.7|Corrigé officiel", "ext tax",
 `Trouvez la bonne réponse : une taxe pigouvienne`,
 ["Sert à corriger une externalité positive à la consommation","Sert à corriger une externalité positive à la production","Provoque une augmentation du prix et une augmentation de la quantité à l’équilibre","Provoque une augmentation du prix et une diminution de la quantité d’équilibre"], 3,
 `La taxe pigouvienne corrige une externalité <b>négative à la production</b>. Elle déplace l’offre vers le haut jusqu’au coût marginal social (O + taxe = CmS) : P monte, Q baisse.`,
 ["Une externalité positive se corrige par une subvention.","Idem : il faudrait encourager, pas taxer.","Une taxe réduit l’offre : la quantité ne peut pas augmenter.","Bonne réponse : l’offre se déplace vers la gauche, on remonte le long de la demande."],
 "Pigou : négative → taxe → O + t = CmS → P ↑ et Q ↓.", { graph:G3.en });

qcm("a25-2", "A|Août 2025|QCM 1.2|Correctif fourni", "pla",
 `<p>Afin d’encourager l’utilisation du train comme moyen de transport, l’État décide d’instaurer un prix plafond de 7 euros sur le marché des billets de train. L’offre est telle que, lorsque le prix est nul, aucun billet n’est proposé. À chaque augmentation de 1 euro du prix, la quantité offerte augmente de 10 millions de billets. La demande (en millions de billets de train) est donnée par la fonction suivante : Qd = 180 − 20P.</p><p>Quelle sera la quantité échangée sur le marché des billets de train ?</p>`,
 ["0 million","40 millions","60 millions","70 millions"], 2,
 `<ol><li>Offre : 0 si P = 0, + 10 par euro. Qo = 10P.</li><li>Équilibre : 180 − 20P = 10P → <b>Pe = 6 €</b>, Qe = 60.</li><li>Plafond 7 € &gt; 6 € : il n’est <b>pas contraignant</b>, le marché reste à l’équilibre.</li></ol><p>Quantité échangée : <b>60 millions</b>.</p>`,
 ["Aucune raison que le marché disparaisse.","C’est Qd à 7 €. Mais le prix ne monte pas à 7 €.","Bonne réponse : le plafond est sans effet.","C’est Qo à 7 €. Même erreur."],
 "Toujours calculer Pe avant de regarder le prix imposé. Un plafond au-dessus de Pe ne fait rien.",
 { graph:{ xmax:200, ymax:10, xs:40, ys:2, curves:[{a:180,b:-20,k:"D",l:"D"},{a:0,b:10,k:"O",l:"O"}], hl:[[7,"plafond"]], pts:[[60,6,"E"]] } });

open("a25-th", "A|Août 2025|Théorie, 8 points|Correctif fourni, avec les points", "tax inc", 25,
 `<p><b>2.1.</b> Définissez ce qu’est une taxe unitaire.</p><p><b>2.2.</b> Représentez graphiquement l’impact d’une taxe unitaire sur un marché et expliquez les conséquences de cette taxe sur l’équilibre, ainsi que sur les consommateurs et producteurs.</p><p><b>2.3.</b> Recettes fiscales :<br><b>2.3.1.</b> Indiquez la formule des recettes fiscales, ainsi que celles permettant de déterminer les parts respectives de la taxe supportées par les consommateurs et les producteurs.<br><b>2.3.2.</b> Dans le cas d’une offre inélastique et d’une demande élastique, sur un nouveau graphique, représentez la recette fiscale générée par la taxe, en distinguant clairement la part supportée par les consommateurs et celle supportée par les producteurs.</p>`,
 ["2.1 Taxe unitaire = montant fixe par unité produite (1 point)","2.2 L’offre se déplace vers le haut de la taille de la taxe (0,5)","2.2 Graphique complet : O, O + t, D, P1, P2, P2 − t, Q1, Q2 (1,5)","2.2 Pe monte de P1 à P2 (0,5) et Qe baisse de Q1 à Q2 (0,5)","2.2 Consommateurs : prix payé ↑ de P1 à P2 ; producteurs : prix net ↓ de P1 à P2 − t ; recette totale ↓ de P1 × Q1 à (P2 − t) × Q2 (0,5)","2.3.1 Recettes fiscales = t × Q2 (1)","2.3.1 Part des consommateurs = (P2 − P1) × Q2 (0,5) ; part des producteurs = (P1 − (P2 − t)) × Q2 (0,5)","2.3.2 Nouveau graphique : offre raide, demande plate, petite part consommateurs, grande part producteurs (1,5)"],
 `<p><b>2.1.</b> Une taxe unitaire est un montant fixe à payer par unité produite (exemple : accises par litre d’alcool). C’est un coût supplémentaire pour le producteur, qui doit le reverser à l’État.</p><p><b>2.2.</b> L’offre se déplace <b>parallèlement vers le haut</b>, de la taille de la taxe. P monte de P1 à P2, Q baisse de Q1 à Q2, avec P1 &lt; P2 &lt; P1 + t.</p><ul><li>Consommateurs : le prix payé passe de P1 à P2.</li><li>Producteurs : le prix net passe de P1 à P2 − t ; la recette passe de P1 × Q1 à (P2 − t) × Q2.</li></ul><p><b>2.3.1.</b> RF = t × Q2. Consommateurs : (P2 − P1) × Q2. Producteurs : (P1 − (P2 − t)) × Q2.</p><p><b>2.3.2.</b> Offre inélastique (raide), demande élastique (plate) : le prix monte peu, donc la part des producteurs est la plus grande. Le côté le moins élastique supporte le plus.</p>`,
 "Le correctif donne les points étape par étape : écris les formules même si le graphique les montre.", { graphs:[G3.tax,G3.inel] });

calc("a11-app", "A|Janvier 2011|Application « Chocolaits »|Corrigé officiel du TP", "pla", 25,
 `<p>Sur le marché des « Chocolaits » (boissons à base de lait et de chocolat), les consommateurs ne souhaitent acheter aucun Chocolait pour tout prix supérieur à 2,50 €. De plus, seuls 5.000 Chocolaits sont demandés à un prix de 2,50 € l’unité. À partir de ce prix, la pente de la droite de demande est constante par rapport au prix.</p><p>Pour tout prix inférieur à 0,5 €, il n’est pas intéressant pour les offreurs d’en produire. À 0,5 €, ils souhaitent en produire 5.000. À partir de ce prix, la pente de la droite d’offre vaut 10.000 en valeur absolue.</p><p>Enfin, si le prix est de 2 €, les offreurs ont un excédent de 12.000 Chocolaits.</p>`,
 [["<b>a)</b> Déterminez les fonctions d’offre et de demande, puis le prix et la quantité d’équilibre.", [["Qd : intercept",20000],["Qd : pente (avec signe)",-6000],["Qo : intercept",0],["Qo : pente",10000],["Pe (€)",1.25],["Qe",12500]],
   `<p><b>Offre.</b> 5.000 = c + 10.000 × 0,5 → c = 0. <b>Qo = 10.000P</b>.</p><p><b>Demande.</b> À 2 €, Qo = 20.000 et l’excédent est de 12.000 : Qd = 8.000. Pente = (8.000 − 5.000) / (2 − 2,5) = − 6.000. 8.000 = a − 6.000 × 2 → a = 20.000. <b>Qd = 20.000 − 6.000P</b>.</p><p><b>Équilibre.</b> 20.000 − 6.000P = 10.000P → <b>P = 1,25 €</b>, <b>Q = 12.500</b>.</p>`],
  ["<b>b)</b> Suite à une crise laitière, l’État instaure un prix plancher de 1,5 €. Quelle est la quantité échangée ?", [["Quantité échangée",11000]],
   `<p>1,5 € &gt; Pe = 1,25 € : le plancher <b>s’applique</b>, il y a surplus. Côté court = la demande : Qd = 20.000 − 6.000 × 1,5 = <b>11.000</b>.</p>`],
  ["<b>c)</b> Les offreurs produisent aussi des « Vanillelaits » (produits substituts), dont la profitabilité augmente de 30 %. L’élasticité de la quantité offerte de Chocolaits à cette profitabilité vaut 2 en valeur absolue, quelle que soit la quantité offerte. Nouvel équilibre ? Et quantité échangée si le plancher de 1,5 € tient toujours ?", [["Qo’ : pente",4000],["Pe’ (€)",2],["Qe’",8000],["Quantité échangée avec le plancher",8000]],
   `<p>Substituts de production : élasticité <b>− 2</b>. ΔQo = − 2 × 30 % = <b>− 60 %</b> à chaque prix (« quelle que soit la quantité offerte ») : Qo’ = 0,4 × 10.000P = <b>4.000P</b>.</p><p>20.000 − 6.000P = 4.000P → <b>P = 2 €</b>, <b>Q = 8.000</b>.</p><p>Plancher 1,5 € &lt; 2 € : il n’a plus d’effet. On échange <b>8.000</b>.</p>`]],
 "Un même plancher peut mordre avant un choc et ne plus mordre après. Recalcule Pe, puis compare. Et un pourcentage valable « quelle que soit la quantité » fait pivoter la courbe.",
 { graph:{ xmax:24000, ymax:3, xs:4000, ys:.5, curves:[{a:20000,b:-6000,k:"D",l:"D"},{a:0,b:10000,k:"O",l:"O"},{a:0,b:4000,k:"O2",l:"O’"}], hl:[[1.5,"plancher"]], pts:[[12500,1.25,"E"],[8000,2,"E’"]] } });

calc("a10-app", "A|Janvier 2010|Application, voitures électriques|Corrigé officiel du syllabus", "pla", 20,
 `<p>Dans l’objectif de réduire les émissions de CO₂ en favorisant la quantité échangée de voitures électriques, le gouvernement a instauré un prix maximum de 40.000 € par voiture.</p><p>La demande annuelle (en milliers de voitures) dépend du prix (en milliers d’euros) : Qd = 500 − 10P. L’offre annuelle, parfaitement inélastique, est de 100.000 voitures.</p>`,
 [["<b>a)</b> Calculez l’équilibre de marché.", [["Pe (milliers d’€)",40],["Qe (milliers)",100]], `500 − 10P = 100 → <b>P = 40</b> (40.000 €) et <b>Q = 100</b> (100.000 voitures).`],
  ["<b>b)</b> Quelle quantité s’échange avec le prix maximum de 40.000 € ?", [["Quantité échangée (milliers)",100]], `Le plafond est égal à Pe : rien ne change, <b>100</b>.`],
  ["<b>c)</b> Le prix maximum passe de 40.000 à 20.000 €. La quantité demandée a une élasticité de − 2 par rapport à ce prix maximum, quel que soit le prix du marché. L’offre ne réagit pas. Nouvelle demande et nouvel équilibre (sans tenir compte du plafond) ?", [["Qd’ : intercept",1000],["Qd’ : pente (avec signe)",-20],["Pe’ (milliers d’€)",45],["Qe’ (milliers)",100]],
   `<p>Le prix maximum varie de − 50 %. ΔQd = − 2 × (− 50 %) = <b>+ 100 %</b> à chaque prix : la demande double. <b>Qd’ = 1.000 − 20P</b>.</p><p>1.000 − 20P = 100 → <b>P = 45</b>, Q = 100.</p>`],
  ["<b>d)</b> Avec le plafond de 20.000 €, quels sont la quantité échangée et le prix ? L’objectif est-il atteint ?", [["Quantité échangée (milliers)",100],["Prix (milliers d’€)",20]],
   `<p>20 &lt; 45 : le plafond s’applique. Côté court = l’offre : <b>100</b>. Qd’ à 20 vaut 600 : la pénurie est de 500.</p><p>La quantité n’a pas bougé : <b>objectif manqué</b>. L’offre étant parfaitement inélastique, aucune politique de prix ne peut augmenter les quantités.</p>`]],
 "Offre verticale : la quantité échangée ne bouge jamais, quel que soit le choc de demande ou le plafond.",
 { graph:{ xmax:650, ymax:55, xs:100, ys:10, curves:[{a:500,b:-10,k:"D",l:"D"},{a:1000,b:-20,k:"D2",l:"D’"},{a:100,b:0,k:"O",l:"O"}], hl:[[20,"plafond"]], pts:[[100,40,"E"],[100,45,"E’"]] } });

open("a08-th", "A|Janvier 2008|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "pla", 20,
 `<p>« Les autorités peuvent contrôler les prix et les empêcher de s’ajuster pour équilibrer les marchés ».</p><p>Citez et expliquez les mécanismes par lesquels elles peuvent procéder. Sous quelles conditions ces mécanismes vont-ils amener une quantité échangée qui ne sera pas la quantité d’équilibre ? Illustrez et expliquez chacun de ces mécanismes par un exemple vu au cours, en mentionnant bien leurs effets sur le fonctionnement des marchés.</p>`,
 ["Prix plancher = prix minimal ; prix plafond = prix maximal","Condition : plancher au-dessus de Pe, plafond en dessous de Pe ; sinon aucun effet","Plancher : Qo > Qd, surplus, échange = Qd (côté court) ; exemple du beurre ou du salaire minimum","Plafond : Qd > Qo, pénurie, échange = Qo (côté court) ; exemple du pain ou des loyers","Effets du plancher : gérer le surplus par achats, quotas ou hausse de la demande ; risques de baisse illégale et d’entreprises moins efficaces","Effets du plafond : files d’attente, discrimination, marché noir, offre qui recule à long terme","Un graphique par mécanisme"],
 `<p>Deux mécanismes : le <b>prix plancher</b> (minimum légal) et le <b>prix plafond</b> (maximum légal). Ils ne modifient la quantité échangée que s’ils sont <b>contraignants</b> : plancher &gt; Pe, plafond &lt; Pe.</p><p><b>Plancher</b> (beurre, salaire minimum) : il garantit une recette aux producteurs, mais crée un surplus. On échange Qd. L’État peut acheter le surplus, imposer des quotas ou stimuler la demande.</p><p><b>Plafond</b> (pain, loyers) : il facilite l’accès au bien, mais crée une pénurie. On échange Qo. Files d’attente, discrimination, marché noir et, pour les loyers, une offre encore plus faible à long terme.</p>`,
 "Quatre temps : définition, condition, graphique avec côté court, conséquences.", { graphs:[G3.plan,G3.plaf] });

open("a98-th", "A|Juin 1998|Théorie|Sans corrigé : réponse rédigée d’après ton cours", "pla", 12,
 `Sur un marché, l’offre est partiellement inélastique au prix d’un bien. Un prix plancher est imposé dans la commercialisation du bien. Parmi les 3 situations suivantes (équilibre, demande excédentaire, offre excédentaire), dans laquelle le marché ne peut-il <b>pas</b> se trouver après ajustement par les prix ? Justifiez graphiquement votre réponse.`,
 ["Réponse : la demande excédentaire (pénurie)","Si plancher < Pe : le prix peut rejoindre Pe, équilibre","Si plancher > Pe : offre excédentaire qui ne se résorbe pas","Le plancher interdit les baisses, jamais les hausses : une pénurie ferait monter le prix","L’inélasticité partielle de l’offre ne change que l’ampleur du surplus"],
 `<p>Le marché ne peut pas rester en <b>demande excédentaire</b>.</p><ul><li>Plancher &lt; Pe : il ne gêne rien, le prix rejoint Pe : <b>équilibre</b>.</li><li>Plancher &gt; Pe : le prix ne peut pas descendre : <b>offre excédentaire</b>.</li></ul><p>Une pénurie demanderait un prix inférieur à Pe. Or un plancher n’empêche pas le prix de <b>monter</b> : la hausse supprimerait la pénurie. L’élasticité de l’offre ne joue que sur la taille du surplus.</p>`,
 "Un plancher bloque la baisse, un plafond bloque la hausse. Demande-toi quel ajustement reste permis.", { graph:G3.plan });

/* ---------- SYLLABUS ---------- */
const TP3 = "S|Syllabus de TP|", OF3 = "|Corrigé officiel du TP", OS3 = "|Corrigé officiel du syllabus";
qcm("t1", TP3 + "Ch. 3, QCM 1" + OF3, "pla",
 `L’État décide, sur un marché, d’imposer à la fois un prix plancher d’1 € et un prix plafond de 3 €. Laquelle des propositions suivantes est-elle <b>toujours inexacte</b> ?`,
 ["Le marché va se trouver en situation d’équilibre","Le marché va se trouver en situation de demande excédentaire","Si le prix d’équilibre vaut 4 €, le marché se trouvera en situation d’offre excédentaire","Le marché va se trouver en situation d’offre excédentaire"], 2,
 `${tb("Prix d’équilibre|Effet|Quantité échangée","Pe &gt; 3 €|le plafond mord : pénurie|Qo","1 € ≤ Pe ≤ 3 €|aucun effet : équilibre|Qe","Pe &lt; 1 €|le plancher mord : surplus|Qd")}<p>Avec Pe = 4 €, on est dans le premier cas : <b>pénurie</b>, jamais surplus.</p>`,
 ["Possible si Pe est entre 1 et 3 €.","Possible si Pe &gt; 3 €.","Bonne réponse : Pe = 4 € donne une demande excédentaire.","Possible si Pe &lt; 1 €."],
 "Sans Pe, envisage les trois cas : au-dessus du plafond, entre les deux, sous le plancher.");

qcm("t2", TP3 + "Ch. 3, QCM 2" + OF3, "pla",
 `<p>Vous êtes sur le marché réglementé du dictionnaire, le prix plafond étant de 20 €. La demande est une droite : 8.000 dictionnaires si le prix est de 50 € et, à partir de ce prix, + 400 unités à chaque fois que le prix baisse de 10 €. L’offre est une droite : 9.200 dictionnaires à 50 €, et − 800 unités à chaque fois que le prix baisse de 10 €.</p><p>Quelle va être la quantité échangée ?</p>`,
 ["6.800 dictionnaires","8.000 dictionnaires","8.400 dictionnaires","9.200 dictionnaires"], 0,
 `${tb("#P|50|40|30|20","Qd|8.000|8.400|8.800|9.200","Qo|9.200|8.400|7.600|6.800")}<p>Équilibre à 40 €. Plafond 20 € &lt; 40 € : pénurie. Côté court = Qo = <b>6.800</b>.</p>`,
 ["Bonne réponse : Qo à 20 €.","C’est Qd à 50 €.","C’est la quantité d’équilibre, impossible avec ce plafond.","C’est Qd à 20 € : les clients la veulent, personne ne l’offre."],
 "Construis le tableau, trouve Pe, compare, prends le côté court.");

qcm("t3", TP3 + "Ch. 3, QCM 3" + OF3, "inc ext",
 `Considérez une société pétrolière ayant une offre inélastique et une demande fortement élastique. Très polluante, l’État impose aux producteurs une taxe pigouvienne de 5 €. Quelle proposition vous semble-t-elle <b>toujours vraie</b> ?`,
 ["Suite à l’instauration de la taxe, le nouveau prix d’équilibre aura fortement augmenté par rapport au prix d’équilibre initial","Suite à l’instauration de la taxe, les quantités échangées au nouvel équilibre seront plus élevées que les quantités échangées à l’équilibre initial","Suite à l’instauration de la taxe, les recettes fiscales perçues par l’État correspondront à 5 €","Suite à l’instauration de la taxe, ce sont les producteurs qui supporteront le plus le poids de la taxe"], 3,
 `Le côté le plus inélastique supporte le plus la taxe : ici, l’<b>offre</b>, donc les producteurs.`,
 ["La demande est très élastique : le prix monte à peine.","L’offre recule : la quantité baisse.","5 € est la taxe par unité. La recette est 5 × Q2, que l’on ne connaît pas.","Bonne réponse."],
 "Recette fiscale = t × Q2, pas t. Et le plus inélastique paie le plus.", { graph:G3.inel });

qcm("s1", TP3 + "Suppl. ch. 3, QCM 1" + OS3, "pla",
 `Vous supposez que le marché des CD se trouve en situation d’offre excédentaire suite à l’imposition d’un prix minimum. Quelle proposition est-elle <b>toujours</b> correcte ?`,
 ["Si le revenu des consommateurs augmente, alors le déséquilibre disparaîtra","Pour rééquilibrer le marché, il faut augmenter le prix minimum","La quantité échangée sur le marché est inférieure à la quantité qui aurait été échangée sans la fixation du prix minimum","Si le salaire des ouvriers augmente, le prix minimum ne sera plus appliqué"], 2,
 `Le plancher est au-dessus de Pe. On échange Qd à ce prix, et Qd est plus petite que Qe puisque le prix est plus élevé.`,
 ["Pas sûr : cela dépend du type de bien et de l’ampleur de la hausse.","Cela augmenterait encore le surplus.","Bonne réponse : Qd(plancher) &lt; Qe.","Pas sûr : Pe monte, mais peut-être pas jusqu’au plancher."],
 "« Toujours » : cherche ce qui est vrai par construction, pas ce qui dépend de l’ampleur d’un choc.", { graph:G3.plan });

qcm("s2", TP3 + "Suppl. ch. 3, QCM 2" + OS3, "pla",
 `<p>Les comportements de demande et d’offre de chocolats sont représentés par QD = 50 − 2P et QO = 20 + P (en millions de tablettes, P en euros).</p><p>Souhaitant favoriser la quantité de chocolats consommés, le gouvernement fixe un prix plafond de 5 € par tablette. Combien de millions de tablettes vont-elles être consommées ?</p>`,
 ["40","30","25","Aucune des réponses précédentes n’est correcte"], 2,
 `50 − 2P = 20 + P → Pe = 10 €, Qe = 30. Plafond 5 € &lt; 10 € : pénurie. QD(5) = 40, QO(5) = 25. On consomme le côté court : <b>25</b>. La mesure produit l’effet inverse de celui recherché.`,
 ["C’est ce que les gens voudraient acheter à 5 €.","C’est la quantité d’équilibre, sans plafond.","Bonne réponse : seule la quantité offerte peut être consommée.","25 est bien proposé."],
 "Un plafond contraignant réduit toujours la consommation, même si l’État voulait l’augmenter.");

qcm("s3", TP3 + "Suppl. ch. 3, QCM 3" + OS3, "pla",
 `<p>Vous observez le marché du chocolat, bien inférieur, sur lequel l’État a fixé un prix plafond de 2 €. Trois propositions vous sont faites :</p><ol><li>Un progrès technologique dans la production du chocolat permettrait de réduire, voire d’annuler, la demande excédentaire obligatoirement créée par l’imposition du prix plafond.</li><li>Sur ce marché, imposer un prix plancher de 1 € n’aura pas d’effet.</li><li>Une campagne de publicité en faveur du chocolat, accompagnée d’une réduction du coût des fèves de cacao, permettront d’augmenter la quantité produite de chocolat.</li></ol><p>Selon vous,</p>`,
 ["les 3 propositions sont toujours vraies","seule la première proposition est toujours vraie","seule la deuxième proposition est toujours vraie","seule la troisième proposition est toujours vraie"], 3,
 `<ul><li>1 : faux à cause d’« obligatoirement ». Si Pe &lt; 2 €, le plafond ne crée aucune pénurie.</li><li>2 : faux si Pe &lt; 1 € : le plancher mordrait.</li><li>3 : vrai. D → droite et O → droite : la quantité augmente. Et si le plafond mord, la quantité échangée est Qo, qui augmente aussi.</li></ul>`,
 ["Les deux premières dépendent de Pe, qu’on ne connaît pas.","Le mot « obligatoirement » la rend fausse.","Elle dépend de la position de Pe.","Bonne réponse : vraie dans tous les cas."],
 "Un prix imposé sans Pe : l’effet n’est jamais garanti.");

qcm("s4", TP3 + "Suppl. ch. 3, QCM 4" + OS3, "pla",
 `Le marché du beurre, bien normal, est soumis à un prix plancher et se trouve actuellement en situation de déséquilibre. Laquelle des propositions suivantes permettrait d’atténuer le déséquilibre observé ?`,
 ["Une baisse du revenu des consommateurs de beurre","Une nouvelle anticipation de la part des consommateurs (de beurre) d’une augmentation future du prix du beurre","Une augmentation du prix du pain","Une diminution du prix du lait utilisé dans la fabrication du beurre"], 1,
 `Plancher et déséquilibre = <b>surplus</b>. Il faut augmenter la demande ou réduire l’offre. Anticiper une hausse du prix fait acheter dès aujourd’hui : D → droite.`,
 ["Bien normal : D → gauche, le surplus grandit.","Bonne réponse : D → droite, le surplus diminue.","Pain et beurre sont complémentaires : D → gauche.","Coût plus faible : O → droite, le surplus grandit."],
 "Surplus : D vers la droite ou O vers la gauche. Pénurie : l’inverse.");

qcm("s5", TP3 + "Suppl. ch. 3, QCM 5" + OS3, "pla tax",
 `Vous êtes à l’équilibre sur le marché de l’huile d’olive ; l’État décide de subventionner les producteurs et d’imposer un prix plancher. Que pouvez-vous dire suite à cette décision ?`,
 ["Le prix de l’huile d’olive va certainement baisser","Le prix de l’huile d’olive va certainement augmenter","La quantité d’huile d’olive va certainement augmenter","Je n’ai pas de certitude quant à l’évolution du prix et de la quantité d’huile d’olive"], 3,
 `La subvention déplace O → droite : Pe baisse et Qe augmente. Mais le plancher peut être sous ce nouveau Pe (sans effet), entre les deux, ou au-dessus de l’ancien prix (P monte et Q baisse). Tout dépend de son niveau, qui n’est pas donné.`,
 ["Faux si le plancher est au-dessus de l’ancien Pe.","Faux si le plancher est sous le nouveau Pe.","Faux si le plancher est au-dessus de l’ancien Pe : on échange alors Qd, plus petite.","Bonne réponse : le niveau du plancher manque."],
 "Deux mesures à la fois sans chiffre : cherche un contre-exemple pour chaque « certainement ».");

qcm("s6", TP3 + "Suppl. ch. 3, QCM 6" + OS3, "pla",
 `Sur le marché du travail, le salaire d’équilibre correspond au salaire plancher, le SMIG. Suite à une réduction de l’activité économique, la demande de travail se réduit. Que va-t-il se passer sur le marché ?`,
 ["Les salaires vont baisser","Les salaires vont augmenter","La quantité échangée de travail (l’emploi) va baisser","La quantité échangée de travail (l’emploi) va augmenter"], 2,
 `D → gauche : le salaire voudrait baisser, mais le plancher l’en empêche. Le salaire reste au SMIG et l’emploi tombe au côté court, la demande de travail. L’écart est du chômage.`,
 ["Le plancher l’interdit.","Aucune pression à la hausse : il y a excès d’offre de travail.","Bonne réponse.","La demande de travail a baissé."],
 "Prix bloqué : tout l’ajustement passe par les quantités.");

qcm("s7", TP3 + "Suppl. ch. 3, QCM 7" + OS3, "tax",
 `<p>La fonction d’offre d’un cultivateur de riz est Qo = 2P. La demande est linéaire :</p>${tb("Prix par kilo (€)|Quantité demandée","0|125","10|95","20|65","30|35")}<p>Le gouvernement impose une taxe unitaire de 5 € au cultivateur de riz. Que vaudra le nouveau prix d’équilibre ?</p>`,
 ["30 €","27 €","23 €","22 €"], 1,
 `<ol><li>Demande : Qd = 125 − 3P.</li><li>Avant taxe : 125 − 3P = 2P → P = 25, Q = 50.</li><li>Avec taxe : le producteur reçoit P − 5, donc Qo’ = 2(P − 5) = − 10 + 2P.</li><li>125 − 3P = − 10 + 2P → 135 = 5P → <b>P = 27 €</b>, Q = 44.</li></ol><p>Consommateurs : + 2 €. Producteurs : 27 − 5 = 22, soit − 3 €. Total 5 €.</p>`,
 ["30 = 25 + 5 : ce serait le cas d’une demande parfaitement inélastique.","Bonne réponse.","Le prix ne peut pas baisser sous 25 avec une taxe.","22 € est le prix <b>net</b> perçu par le producteur."],
 "Taxe unitaire : remplace P par (P − t) dans l’offre. Contrôle : P1 &lt; P2 &lt; P1 + t.");

qcm("s8", TP3 + "Suppl. ch. 3, QCM 8" + OS3, "ext",
 `Une externalité correspond à :`,
 ["Une entreprise qui sort de ses processus de production une partie de son activité","La destruction de l’environnement de la part d’une entreprise par le biais de son activité","L’absence de compensation financière (ou rémunération en cas d’externalités positives) lorsqu’un ou plusieurs tiers subissent une perte (ou un gain) de bien-être causée par l’action d’une entreprise et non d’un particulier.","L’absence de compensation financière (ou rémunération en cas d’externalités positives) lorsqu’un ou plusieurs tiers subissent une perte (ou un gain) de bien-être causée par l’action d’un agent économique quelconque."], 3,
 `L’action d’un <b>agent économique</b> (entreprise, ménage…) influence le bien-être d’un <b>tiers</b> qui ne paie ou ne reçoit rien en contrepartie.`,
 ["C’est l’externalisation, aucun rapport.","Ce n’est qu’un exemple d’externalité négative.","Trop restrictif : les particuliers en causent aussi (tabac, vaccination).","Bonne réponse."],
 "Trois mots à retrouver : un agent quelconque, un tiers, pas de compensation.");

qcm("s9", TP3 + "Suppl. ch. 3, QCM 9" + OS3, "ext",
 `<p>L’entreprise Nucléo produit de l’énergie grâce à une centrale nucléaire et rejette de l’eau servant au refroidissement des machines dans le fleuve. L’année d’après, la production de poissons issus de ce même fleuve a diminué. Alors :</p>`,
 ["La production d’énergie par centrale nucléaire est source d’externalité positive.","Si l’apparition d’externalités provenant de la production d’énergie par centrale nucléaire était internalisée dans le calcul de ses courbes d’offre et de demande, alors la courbe de demande glisserait vers la gauche.","Si l’apparition d’externalités provenant de la production d’énergie par centrale nucléaire était internalisée dans le calcul de ses courbes d’offre et de demande, alors la courbe d’offre glisserait vers la gauche.","Le coût marginal social de la production d’énergie par centrale nucléaire par l’entreprise Nucléo est inférieur au coût marginal privé de cette même entreprise."], 2,
 `Externalité <b>négative à la production</b> : CmS &gt; Cm. Si l’entreprise payait ce coût, son offre rejoindrait le CmS, donc vers la gauche.`,
 ["Elle nuit aux pêcheurs : négative.","L’externalité vient de la production : c’est l’offre qui bouge.","Bonne réponse.","C’est l’inverse : CmS &gt; Cm."],
 "Production : offre (Cm). Consommation : demande (Bm).", { graph:G3.en });

qcm("s10", TP3 + "Suppl. ch. 3, QCM 10|Corrigé officiel du syllabus (B), discutable : lis la correction", "ext",
 `<p>Une firme a installé ses ruches pour produire du miel à côté d’un verger de pommiers appartenant à une autre entreprise. L’année suivante, la production de pommes aux alentours des ruches a augmenté drastiquement grâce aux abeilles pollinisatrices, sans nouveau pommier. Alors :</p>`,
 ["La production de miel est source d’externalité négative.","Si l’apparition d’externalités provenant de la production de miel était internalisée dans le calcul de ses courbes d’offre et de demande, alors la courbe de demande glisserait vers la droite.","Si l’apparition d’externalités provenant de la production de miel était internalisée dans le calcul de ses courbes d’offre et de demande, alors la courbe d’offre glisserait vers la gauche.","Le bénéfice marginal social de la production de miel est inférieur au coût marginal privé de cette même production."], 1,
 `<p>Le corrigé donne <b>b</b>, et c’est la seule proposition compatible avec un effet positif.</p><p><b>Attention.</b> Ton cours (dias 21 à 23) classe l’apiculteur dans les externalités positives <b>à la production</b> : CmS &lt; Cm, et c’est alors l’<b>offre</b> qui glisserait vers la droite, pas la demande. Retiens la règle du cours ; ici, on trouve b par élimination.</p>`,
 ["Elle profite au verger : positive.","Réponse du corrigé, par élimination.","Le sens est faux : une externalité positive ne réduit pas l’offre.","Incohérent avec un effet positif."],
 "Si aucune proposition ne colle à ta théorie, élimine celles dont le <b>signe</b> est faux.", { graph:G3.ep });

calc("s-a1", TP3 + "Suppl. ch. 3, application 1" + OS3, "pla tax", 15,
 `<p>Demande et offre de tomates :</p>${tb("#Prix (€/kg)|4,00|3,50|3,00|2,50|2,00|1,50|1,00","Qd (milliers de kg)|30|35|40|45|50|55|60","Qo (milliers de kg)|80|68|62|55|50|45|38")}`,
 [["<b>a)</b> Prix et quantité d’équilibre ?", [["Pe (€)",2],["Qe (milliers de kg)",50]], `Qd = Qo = 50 au prix de <b>2 €</b>.`],
  ["<b>b)</b> Surplus avec un prix plancher de 3 € ? Et avec un plancher de 1,50 € ?", [["Surplus à 3 € (milliers de kg)",22],["Surplus à 1,50 € (milliers de kg)",0]], `À 3 € : 62 − 40 = <b>22</b>. À 1,50 €, le plancher est sous Pe : sans effet, <b>0</b>.`],
  ["<b>c)</b> L’État verse aux producteurs une subvention de 1 € par kg. Nouvel équilibre et coût pour l’État ?", [["Nouveau Pe (€)",1.5],["Nouvelle Qe (milliers de kg)",55],["Coût (milliers d’€)",55]],
   `<p>Chaque quantité peut être offerte 1 € moins cher : la colonne Qo se décale. À 1,50 €, les producteurs reçoivent 2,50 € et offrent 55.</p><p>Qd(1,50) = 55 : <b>P = 1,50 €, Q = 55</b>. Coût = 1 × 55.000 = <b>55.000 €</b>.</p>`],
  ["<b>d)</b> L’État garantit plutôt un prix de 2,5 € le kg. Quantité à racheter et coût ?", [["Quantité rachetée (milliers de kg)",10],["Coût (milliers d’€)",25]], `Qo − Qd = 55 − 45 = <b>10</b>. Coût = 10.000 × 2,5 = <b>25.000 €</b>.`]],
 "Subvention unitaire : l’offre descend du montant de la subvention. Coût = montant × quantité <b>après</b> la mesure.");

open("s-a2", TP3 + "Suppl. ch. 3, application 2" + OS3, "pla", 8,
 `<p>La figure représente le marché des œufs. Le Gouvernement garantit aux offreurs un prix minimum et promet de racheter le surplus au prix du marché.</p><ol type="a"><li>Prix et quantité d’équilibre sans intervention ?</li><li>Prix du marché si le Gouvernement garantit P1 ?</li><li>Quantité demandée par les ménages à ce prix ?</li><li>Combien d’œufs devront être achetés par le Gouvernement ?</li><li>Prix du marché et quantité demandée si le Gouvernement garantit P3 ?</li><li>Combien d’œufs seraient alors achetés par le Gouvernement ?</li></ol>`,
 ["a) P2 et Q3","b) P1, car le plancher est au-dessus de l’équilibre","c) Q1","d) Q4 − Q1","e) P2 et Q3, car P3 est sous l’équilibre","f) 0"],
 `<p>P1 &gt; P2 : le plancher s’applique, le prix vaut P1, les ménages demandent Q1, les producteurs offrent Q4, l’État rachète <b>Q4 − Q1</b>.</p><p>P3 &lt; P2 : le plancher ne mord pas. On reste à (P2 ; Q3) et l’État ne rachète rien. Q2 et Q5, qui correspondent à P3, sont des leurres.</p>`,
 "Sur un graphique, situe d’abord le prix imposé par rapport à l’équilibre. Les autres points sont souvent là pour te piéger.",
 { qfig:{ xy:1, x:[0,10], y:[0,10], xl:"Quantité", yl:"Prix", items:[["l","D","D",[[1.6,9],[9,1.6]]],["l","O","O",[[3.9,1],[7,9.6]]],["p",3.3,7.3,"",1],["p",6.11,7.3,"",1],["p",5.3,5.3,"",1],["p",4.57,3.8,"",1],["p",6.8,3.8,"",1]], tx:[[3.3,"Q1"],[4.35,"Q2"],[5.3,"Q3"],[6.15,"Q4"],[7,"Q5"]], ty:[[7.3,"P1"],[5.3,"P2"],[3.8,"P3"]] } });

/* ---------- TYPE PROF ---------- */
calc("p1", "P|Taxe unitaire et incidence", "tax inc", 12,
 `Sur le marché des trottinettes, Qd = 240 − 4P et Qo = − 60 + 2P (P en euros, Q en milliers). L’État impose une taxe unitaire de 9 € aux producteurs.`,
 [["Équilibre avant taxe ?", [["P1 (€)",50],["Q1 (milliers)",40]], `240 − 4P = − 60 + 2P → 300 = 6P → <b>P1 = 50</b>, <b>Q1 = 40</b>.`],
  ["Équilibre avec la taxe, et prix net perçu par le producteur ?", [["P2 (€)",53],["Q2 (milliers)",28],["P2 − t (€)",44]], `<p>Qo’ = − 60 + 2(P − 9) = − 78 + 2P. 240 − 4P = − 78 + 2P → 318 = 6P → <b>P2 = 53</b>, <b>Q2 = 28</b>. Net : 53 − 9 = <b>44</b>.</p>`],
  ["Recettes fiscales, part des consommateurs et part des producteurs (milliers d’€) ?", [["Recettes fiscales",252],["Part des consommateurs",84],["Part des producteurs",168]], `<p>RF = 9 × 28 = <b>252</b>. Consommateurs : (53 − 50) × 28 = <b>84</b>. Producteurs : (50 − 44) × 28 = <b>168</b>.</p><p>La demande a une pente deux fois plus forte en valeur absolue (4 contre 2) : elle est plus élastique, donc paie deux fois moins.</p>`]],
 "Avec des droites, la part de chacun est inversement proportionnelle à sa pente en Q : t × 2/6 pour les consommateurs, t × 4/6 pour les producteurs.",
 { graph:{ xmax:100, ymax:65, xs:20, ys:10, fill:[[0,53],[28,53],[28,50],[0,50]], fill2:[[0,50],[28,50],[28,44],[0,44]], curves:[{a:240,b:-4,k:"D",l:"D"},{a:-60,b:2,k:"O",l:"O"},{a:-78,b:2,k:"O2",l:"O + t"}], pts:[[40,50,"E1"],[28,53,"E2"]] } });

qcm("p2", "P|Incidence fiscale", "inc",
 `La demande d’un médicament vital est parfaitement inélastique. L’État taxe les producteurs de 6 € par boîte. Qui supporte la taxe ?`,
 ["Les producteurs, en totalité","Les consommateurs, en totalité","Chacun pour moitié","Personne, car Q ne change pas"], 1,
 `Demande verticale : la quantité ne bouge pas et le prix monte de 6 €. P2 = P1 + t : le producteur garde son prix net, les consommateurs paient tout.`,
 ["Ce serait le cas avec une offre parfaitement inélastique.","Bonne réponse : P2 = P1 + 6.","Il faudrait des élasticités égales en valeur absolue.","La quantité est constante, mais la taxe est bien payée : RF = 6 × Q."],
 "Cas limites : demande verticale, le consommateur paie tout ; offre verticale, le producteur paie tout.");

qcm("p3", "P|Recettes fiscales", "tax inc",
 `Un ministre veut le plus de recettes possible avec une taxe unitaire donnée. Quel bien doit-il taxer ?`,
 ["Un bien à demande et offre élastiques","Un bien à demande élastique et offre inélastique","Un bien à demande et offre inélastiques","Un bien à demande inélastique et offre élastique"], 2,
 `RF = t × Q2. Plus les deux côtés sont inélastiques, moins Q baisse, plus RF est élevée. C’est l’exemple de la cigarette.`,
 ["Q s’effondre : recettes faibles.","Q baisse un peu : mieux, mais pas le maximum.","Bonne réponse : Q2 reste proche de Q1.","Q baisse un peu : mieux, mais pas le maximum."],
 "Recettes maximales là où la quantité résiste.");

qcm("p4", "P|Taxe sur la valeur", "tax",
 `Quel est l’effet d’une TVA de 21 % sur la courbe d’offre ?`,
 ["Elle se déplace parallèlement vers le haut","Elle se déplace parallèlement vers le bas","Elle ne bouge pas, seule D se déplace","Elle pivote et s’écarte quand P augmente"], 3,
 `La taxe est un <b>pourcentage</b> du prix : faible quand le prix est bas, élevée quand il est haut. L’écart avec l’offre de départ grandit : la courbe <b>pivote</b>.`,
 ["C’est l’effet d’une taxe <b>unitaire</b>, montant fixe.","Ce serait une subvention unitaire.","Une taxe payée par le producteur touche l’offre.","Bonne réponse."],
 "Montant fixe : parallèle. Pourcentage : pivot.",
 { graph:{ schema:true, xmax:10, ymax:10, curves:[{a:0,b:1.4,k:"O",l:"O"},{a:0,b:.95,k:"O2",l:"O + TVA"}] } });

calc("p5", "P|Subvention unitaire", "tax", 10,
 `L’État soutient le vélo électrique. Qd = 300 − 2P et Qo = 4P − 60 (P en dizaines d’euros, Q en milliers). Il verse 15 (soit 150 €) par vélo aux producteurs.`,
 [["Équilibre avant subvention ?", [["Pe",60],["Qe",180]], `300 − 2P = 4P − 60 → 360 = 6P → <b>P = 60</b>, <b>Q = 180</b>.`],
  ["Équilibre après subvention ?", [["Pe’",50],["Qe’",200]], `Le producteur reçoit P + 15 : Qo’ = 4(P + 15) − 60 = 4P. 300 − 2P = 4P → <b>P = 50</b>, <b>Q = 200</b>.`],
  ["Coût pour l’État (en milliers × dizaines d’euros), et gain unitaire des consommateurs puis des producteurs ?", [["Coût",3000],["Gain des consommateurs",10],["Gain des producteurs",5]], `<p>Coût = 15 × 200 = <b>3.000</b>, soit 30 millions d’euros. Consommateurs : 60 − 50 = <b>10</b>. Producteurs : (50 + 15) − 60 = <b>5</b>.</p>`]],
 "Subvention = taxe à l’envers : remplace P par (P + s) dans l’offre. Le côté le moins élastique en profite le plus.");

qcm("p6", "P|Prix plafond et long terme", "pla",
 `Une ville plafonne les loyers sous le loyer d’équilibre. Pourquoi la pénurie de logements s’aggrave-t-elle avec le temps ?`,
 ["L’offre devient plus élastique","La demande devient verticale","Le plafond cesse de s’appliquer","Le loyer d’équilibre s’effondre"], 0,
 `À long terme, les propriétaires ont le temps de vendre ou de réaffecter leurs biens : l’offre est plus élastique, donc Qo recule davantage au même loyer plafonné.`,
 ["Bonne réponse : c’est le graphique « O CT, O LT » du cours.","Avec le temps, la demande devient plutôt plus élastique.","S’il ne s’appliquait plus, la pénurie disparaîtrait.","Rien ne le provoque."],
 "Long terme = courbes plus plates = déséquilibre plus grand.",
 { graph:{ schema:true, xmax:10, ymax:10, curves:[{a:10,b:-1,k:"D",l:"D"},{a:2.5,b:.5,k:"O",l:"O CT"},{a:-3,b:1.6,k:"O2",l:"O LT"}], hl:[[3,"plafond"]], pts:[[5,5,"E"],[4,3,""],[1.8,3,""],[7,3,"Qd"]] } });

qcm("p7", "P|Marché noir", "pla",
 `Qd = 100 − 5P et Qo = 5P − 20. L’État fixe un plafond de 8 €. Jusqu’à quel prix un acheteur est-il prêt à monter au marché noir pour la dernière unité offerte ?`,
 ["12 €","16 €","20 €","8 €"], 1,
 `À 8 €, Qo = 20. Le prix de réserve pour la 20e unité se lit sur la <b>demande</b> : 20 = 100 − 5P → <b>P = 16 €</b>. (Équilibre : P = 12.)`,
 ["12 € est le prix d’équilibre.","Bonne réponse : le prix de réserve Pb du cours.","20 € est le prix où Qd s’annule.","8 € est le plafond."],
 "Prix du marché noir : prends la quantité offerte au plafond et remonte jusqu’à la demande.",
 { graph:{ xmax:110, ymax:22, xs:20, ys:4, curves:[{a:100,b:-5,k:"D",l:"D"},{a:-20,b:5,k:"O",l:"O"}], hl:[[8,"plafond"]], pts:[[40,12,"E"],[20,8,"Qo"],[20,16,"Pb"]] } });

qcm("p8", "P|Externalité à la consommation", "ext",
 `La vaccination protège aussi les personnes non vaccinées. Que peut-on dire ?`,
 ["CmS est supérieur à Cm","BmS est inférieur à Bm","CmS est inférieur à Cm","BmS est supérieur à Bm"], 3,
 `Se vacciner est une <b>consommation</b>, avec un bénéfice pour des tiers : externalité positive à la consommation. Le bénéfice marginal social dépasse le bénéfice individuel : le marché seul en consomme trop peu.`,
 ["Externalité négative à la <b>production</b>.","Externalité négative à la consommation (tabac).","Externalité positive à la <b>production</b> (R&amp;D).","Bonne réponse."],
 "Consommation : on compare BmS et Bm. Production : CmS et Cm.", { graph:G3.cp });

qcm("p9", "P|Externalité négative", "ext",
 `En présence d’une externalité négative à la production non corrigée, le marché libre aboutit à :`,
 ["une quantité trop élevée et un prix trop bas","une quantité trop faible et un prix trop haut","une quantité trop élevée et un prix trop haut","une quantité trop faible et un prix trop bas"], 0,
 `Le producteur ignore le coût imposé aux tiers : Cm &lt; CmS. On produit plus que l’optimum social, vendu à un prix qui ne reflète pas ce coût.`,
 ["Bonne réponse : point 1 au lieu du point 2.","Ce serait la situation d’un monopole.","Prix et quantité ne vont pas ensemble dans ce sens ici.","Une offre plus faible ferait monter le prix."],
 "Pollution gratuite = trop de production, prix trop bas. La taxe corrige les deux.", { graph:G3.en });

calc("p10", "P|Taxe pigouvienne", "ext tax", 10,
 `Une cimenterie pollue une rivière. Demande : Qd = 120 − P. Coût marginal privé (offre) : P = Q + 20. Chaque unité produite cause un dommage de 20 € aux riverains.`,
 [["Équilibre du marché libre ?", [["Q1",50],["P1 (€)",70]], `P = Q + 20 et P = 120 − Q → 2Q = 100 → <b>Q1 = 50</b>, <b>P1 = 70</b>.`],
  ["Optimum social ?", [["Q2",40],["P2 (€)",80]], `CmS = Q + 20 + 20 = Q + 40. 120 − Q = Q + 40 → <b>Q2 = 40</b>, <b>P2 = 80</b>.`],
  ["Taxe pigouvienne et recette fiscale ?", [["Taxe par unité (€)",20],["Recette fiscale (€)",800]], `La taxe est égale au dommage : <b>20 €</b>, pour que O + t = CmS. RF = 20 × 40 = <b>800 €</b>.`]],
 "Taxe pigouvienne = valeur du dommage par unité. L’offre taxée se confond avec le CmS.");

qcm("p11", "P|Plancher contraignant", "pla",
 `Qd = 90 − 3P et Qo = 6P. L’État hésite entre un plancher de 9 € et un plancher de 12 €. Quelle quantité s’échange dans chaque cas ?`,
 ["63 puis 54","54 puis 72","60 puis 54","54 puis 54"], 2,
 `Pe : 90 − 3P = 6P → P = 10, Q = 60. Plancher 9 € &lt; 10 : sans effet, <b>60</b>. Plancher 12 € &gt; 10 : côté court Qd = 90 − 36 = <b>54</b>.`,
 ["63 est Qd à 9 €, mais le prix reste à 10 €.","54 est Qo à 9 €, 72 est Qo à 12 €.","Bonne réponse.","À 9 €, le marché reste à l’équilibre."],
 "Plancher sous Pe : on oublie. Plancher au-dessus : Qd.");

qcm("p12", "P|Gérer un surplus", "pla",
 `Pour gérer le surplus créé par un prix plancher, l’État impose des quotas. À quel niveau fixer la production totale ?`,
 ["À Qo au prix plancher","À la quantité d’équilibre","À Qo moins Qd au prix plancher","À Qd au prix plancher"], 3,
 `Les quotas ramènent Qo à <b>Qd</b> au prix plancher : tout ce qui est produit est vendu, sans achat public.`,
 ["C’est la production qui crée le surplus.","À Qe, il resterait un surplus, car Qd(plancher) &lt; Qe.","C’est la taille du surplus, à supprimer.","Bonne réponse."],
 "Trois façons de gérer un surplus : acheter, imposer des quotas, stimuler la demande.");

qcm("p13", "P|Taxe et recette des producteurs", "tax",
 `Une taxe unitaire t fait passer le marché de P1 et Q1 à P2 et Q2. Que devient la recette nette des producteurs ?`,
 ["P2 × Q2","P1 × Q2","(P2 − t) × Q2","(P1 + t) × Q2"], 2,
 `Le producteur encaisse P2 mais reverse t par unité vendue : il garde (P2 − t) sur Q2 unités. C’est moins que P1 × Q1 : prix net et quantité ont tous deux baissé.`,
 ["C’est la dépense des consommateurs, taxe comprise.","P1 n’est plus perçu.","Bonne réponse.","Le consommateur ne paie jamais P1 + t, sauf demande verticale."],
 "Après une taxe : prix payé P2, prix net P2 − t, toujours sur Q2.", { par:1 });

qcm("p14", "P|Côté court", "pla",
 `Le prix du pain est plafonné sous l’équilibre. L’État subventionne ensuite les boulangers. Que devient la quantité échangée, tant que le plafond reste contraignant ?`,
 ["Elle augmente","Elle diminue","Elle ne change pas","On ne peut pas savoir"], 0,
 `Plafond contraignant : l’échange est fixé par le côté court, l’<b>offre</b>. La subvention déplace O → droite : Qo au prix plafond augmente, donc l’échange aussi, et la pénurie diminue.`,
 ["Bonne réponse.","Le contraire : l’offre augmente.","Ce serait vrai pour un choc de demande.","Si : on sait que le plafond mord."],
 "Sous un plafond, seule l’offre compte. Au-dessus d’un plancher, seule la demande compte.");

/* ---------- SYNTHÈSE ---------- */
syn("0. Pourquoi l’État intervient", [
 ["Quatre formes d’intervention",0,`<p>L’équilibre de marché, même efficace, n’est pas forcément socialement souhaitable. L’État peut :</p><ul><li>contrôler les prix ;</li><li>taxer ou subventionner ;</li><li>produire et distribuer des biens et services publics ;</li><li>réguler, c’est-à-dire interdire certains agissements.</li></ul>`] ]);
syn("1. Le contrôle des prix", [
 ["Contraignant ou non ?",1,`${tb("|Contraignant si|Sinon","Prix plancher (minimum)|au-dessus de Pe|aucun effet","Prix plafond (maximum)|en dessous de Pe|aucun effet")}<p>Un plancher interdit les baisses, un plafond interdit les hausses. Première étape de tout exercice : <b>calculer Pe</b>.</p>`],
 ["Prix plancher : surplus",1,`<p>Plancher &gt; Pe → Qo &gt; Qd → <b>surplus</b>. On échange Qd, le côté court.</p><p><b>À quoi il sert</b> : garantir une recette aux producteurs, constituer des réserves, assurer un salaire minimal.</p><p><b>Gérer le surplus</b> : l’État achète, impose des quotas (Qo ramenée à Qd) ou augmente la demande par une subvention.</p><p><b>Risques</b> : baisse illégale des prix, entreprises moins poussées à être efficaces.</p>`,[G3.plan]],
 ["Prix plafond : pénurie",1,`<p>Plafond &lt; Pe → Qd &gt; Qo → <b>pénurie</b>. On échange Qo, le côté court.</p><p><b>À quoi il sert</b> : l’équité, l’accès de tous au bien.</p><p><b>Risques</b> : files d’attente et discrimination, offre qui recule encore à long terme (loyers), marché noir.</p><p><b>Gérer la pénurie</b> : rationner, réduire la demande en subventionnant les substituts, subventionner les offreurs ou produire soi-même.</p>`,[G3.plaf]],
 ["Le marché noir",0,`<p>Certains acheteurs acceptent de payer jusqu’à leur <b>prix de réserve</b> Pb, lu sur la demande à la quantité Qo. Le marché parallèle peut ramener à l’équilibre et rendre une partie du surplus perdu (perte sèche).</p>`] ]);
syn("2. Les taxes indirectes", [
 ["Taxe unitaire et taxe sur la valeur",1,`${tb("|Taxe unitaire|Taxe sur la valeur","Montant|fixe par unité|pourcentage du prix","Exemple|accises par litre d’alcool|TVA de 21 %","Offre|déplacement <b>parallèle</b> vers le haut|<b>pivot</b> : l’écart grandit avec le prix")}<p>Le producteur doit obtenir un prix qui couvre la taxe pour offrir la même quantité qu’avant.</p>`],
 ["Effets d’une taxe unitaire",1,`<ul><li>P monte de P1 à P2, avec <b>P1 &lt; P2 &lt; P1 + t</b>.</li><li>Q baisse de Q1 à Q2.</li><li>Consommateurs : paient P2 au lieu de P1.</li><li>Producteurs : reçoivent P2 − t au lieu de P1. Recette de P1 × Q1 à (P2 − t) × Q2.</li></ul>`,[G3.tax]],
 ["Recettes fiscales et parts",1,`<p><b>RF = t × Q2</b></p><ul><li>Consommateurs : (P2 − P1) × Q2</li><li>Producteurs : (P1 − (P2 − t)) × Q2</li></ul><p>La somme des deux redonne t × Q2 : c’est ta vérification.</p>`],
 ["Incidence : qui paie vraiment ?",1,`<p>Le côté dont l’élasticité-prix est la <b>plus faible</b> supporte le plus la taxe.</p>${tb("Cas|Le prix|Paie le plus","Demande inélastique ou offre élastique|monte beaucoup|les consommateurs","Demande élastique ou offre inélastique|monte peu|les producteurs")}<p>Offre et demande inélastiques : Q baisse peu, donc recettes fiscales élevées (cigarette).</p>`,[G3.inel]],
 ["Calculer une taxe ou une subvention",1,`<p><b>Taxe</b> : remplace P par (P − t) dans l’offre. <b>Subvention</b> : remplace P par (P + s).</p><p>Exemple du TP : Qo = 2P, Qd = 125 − 3P, t = 5 → Qo’ = 2(P − 5) → P passe de 25 à 27 €, le net à 22 €.</p><p>Coût d’une subvention = s × quantité après la mesure.</p>`] ]);
syn("3. Les externalités", [
 ["Définition",1,`<p>L’action d’un agent influence le bien-être d’un <b>tiers</b> qui ne paie ou ne reçoit <b>rien</b> en contrepartie. Positive : un bénéfice pour le tiers. Négative : un coût.</p>`],
 ["Les 4 types",1,`${tb("|Négative|Positive","Production|CmS &gt; Cm : usine polluante, bruit d’aéroport, surpêche|CmS &lt; Cm : R&amp;D, apiculteur, formation","Consommation|BmS &lt; Bm : tabac, embouteillages, musique forte|BmS &gt; Bm : vaccination, éducation, transports en commun")}<p>Rappel : offre = coût marginal individuel, demande = bénéfice marginal individuel.</p>`,[G3.en,G3.ep,G3.cn,G3.cp]],
 ["La taxe pigouvienne",1,`<p>Elle corrige une externalité <b>négative à la production</b>. Son montant est celui de l’externalité, pour que <b>O + taxe = CmS</b>. Résultat : P ↑, Q ↓, optimum social.</p>`],
 ["Internaliser une externalité",0,`<p>Internaliser = faire entrer le coût ou le bénéfice des tiers dans le calcul de l’agent.</p><ul><li>Négative à la production : O → gauche.</li><li>Positive à la production : O → droite.</li><li>Négative à la consommation : D → gauche.</li><li>Positive à la consommation : D → droite.</li></ul>`] ]);

_c.EXAMS = [
 { s:"Janvier 2026", on:"3 QCM sur 10", pts:"1,8", d:"si les 10 QCM (6 points) ont le même poids : plafond, incidence fiscale, taxe pigouvienne.", v:1.8 },
 { s:"Août 2025", on:"1 QCM sur 3 et toute la théorie", pts:"10", d:"8 points de théorie sur la taxe unitaire, et 2 points de QCM si les 3 QCM (6 points) ont le même poids.", v:10 } ];
_c.PATTERNS = [
 { t:"Le prix imposé qui ne sert à rien", n:"2010, 2011, août 2025, syllabus", d:"Un plafond au-dessus de Pe ou un plancher en dessous. Les mauvaises réponses donnent Qd ou Qo au prix imposé. En janvier 2011, le même plancher mord avant le choc et plus après.", ex:["m3-a25-2","m3-a11-app","m3-t1"] },
 { t:"« Réduire le déséquilibre »", n:"Janvier 2026, syllabus", d:"On te donne un marché bloqué et quatre mesures. Il faut savoir s’il y a pénurie ou surplus, puis traduire chaque mesure en déplacement de D ou de O.", ex:["m3-a26-5","m3-s4"] },
 { t:"Qui supporte la taxe ?", n:"Août 2025, janvier 2026, syllabus", d:"Des élasticités en mots, jamais en chiffres. La réponse tient en une phrase : le côté le moins élastique.", ex:["m3-a26-6","m3-a25-th","m3-t3"] },
 { t:"La théorie en cascade sur la taxe unitaire", n:"Août 2025", d:"Définition, graphique, conséquences, formules, puis un second graphique avec des élasticités imposées. Le correctif donne des demi-points à chaque élément.", ex:["m3-a25-th"] },
 { t:"Externalité : production ou consommation, positive ou négative", n:"Janvier 2026, syllabus", d:"On teste si tu sais quelle courbe bouge et dans quel sens. Pigou = négative à la production.", ex:["m3-a26-7","m3-s9","m3-s10"] } ];
_c.TRAPS = [
 ["Hypothèses","Appliquer un plafond ou un plancher sans vérifier","Calcule toujours Pe avant."],
 ["Calcul","Donner Qd sous un plafond","Côté court : sous un plafond, c’est Qo ; au-dessus d’un plancher, c’est Qd."],
 ["Énoncé","« Ne va-t-il pas se produire », « ne permet-elle pas »","Écris V ou F devant chaque proposition, puis cherche le F."],
 ["Énoncé","« Électricité produite avec du gaz »","C’est un facteur de production, pas un substitut : la demande de gaz monte."],
 ["Calcul","Ajouter t à la quantité ou à l’intercept","Remplace P par (P − t) dans l’offre et développe."],
 ["Unités","Recette fiscale = t","RF = t × Q2, en euros. t est en euros par unité."],
 ["Signes","Prix net plus élevé que l’ancien prix","Le net P2 − t est toujours sous P1."],
 ["Hypothèses","Offre parfaitement inélastique","La quantité échangée ne bouge pas, quoi que fasse l’État."],
 ["Vocabulaire","CmS et BmS inversés","Production : coût (Cm). Consommation : bénéfice (Bm)."],
 ["Graphique","TVA dessinée parallèle","Pourcentage = pivot."] ];
_c.FORMULAS = [
 ["Plancher contraignant","P plancher > Pe","Surplus = Qo − Qd, échange = Qd"],
 ["Plafond contraignant","P plafond < Pe","Pénurie = Qd − Qo, échange = Qo"],
 ["Offre avec taxe unitaire","Qo’ = c + d(P − t)","Déplacement parallèle vers le haut de t"],
 ["Offre avec subvention","Qo’ = c + d(P + s)","Déplacement parallèle vers le bas de s"],
 ["Encadrement du nouveau prix","P1 < P2 < P1 + t","Sauf élasticités extrêmes"],
 ["Prix net du producteur","P2 − t","Inférieur à P1"],
 ["Recettes fiscales","RF = t × Q2","Quantité après taxe"],
 ["Part des consommateurs","(P2 − P1) × Q2","Grande si demande inélastique"],
 ["Part des producteurs","(P1 − (P2 − t)) × Q2","Grande si offre inélastique"],
 ["Part unitaire des consommateurs (droites)","t × d / (|b| + d)","b = pente de Qd, d = pente de Qo"],
 ["Taxe pigouvienne","O + t = CmS","t = dommage par unité"],
 ["Coût d’une subvention","s × Q après subvention",""],
 ["Coût d’un prix garanti","P garanti × (Qo − Qd)","L’État rachète le surplus"] ];
_c.COMPARE = [
 { t:"Plancher et plafond", h:["","Plancher","Plafond"], r:[["Protège","les producteurs","les consommateurs"],["Mord si","au-dessus de Pe","en dessous de Pe"],["Crée","un surplus","une pénurie"],["Échange","Qd","Qo"],["Risque","ventes illégales sous le prix","marché noir au-dessus du prix"]] },
 { t:"Taxe unitaire et TVA", h:["","Unitaire","Sur la valeur"], r:[["Montant","fixe","% du prix"],["Offre","parallèle","pivot"],["Exemple","accises","21 %"]] },
 { t:"Externalités", h:["","Production","Consommation"], r:[["Négative","CmS > Cm","BmS < Bm"],["Positive","CmS < Cm","BmS > Bm"],["Courbe concernée","offre","demande"]] },
 { t:"Taxe et subvention aux producteurs", h:["","Taxe","Subvention"], r:[["Offre","vers le haut (gauche)","vers le bas (droite)"],["P et Q","P ↑, Q ↓","P ↓, Q ↑"],["Pour l’État","recette","coût"]] } ];
_c.REFLEXES = ["Prix imposé : je calcule Pe d’abord.","Prix bloqué : l’échange est le plus petit de Qd et Qo.","Le moins élastique paie le plus.","Taxe : P − t dans l’offre. Subvention : P + s.","RF = t × Q2, jamais t tout seul.","Pigou : externalité négative à la production, P ↑ et Q ↓.","Pénurie : je pousse O à droite ou D à gauche."];
_c.CARDS = [
 ["Quand un prix plancher est-il contraignant ?","Quand il est au-dessus du prix d’équilibre."],
 ["Quand un prix plafond est-il contraignant ?","Quand il est en dessous du prix d’équilibre."],
 ["Quantité échangée sous un plafond contraignant ?","Qo, le côté court."],
 ["Quantité échangée avec un plancher contraignant ?","Qd, le côté court."],
 ["Trois façons de gérer un surplus ?","Achats de l’État, quotas, hausse de la demande."],
 ["Trois façons de gérer une pénurie ?","Rationner, subventionner les substituts, subventionner les offreurs ou produire soi-même."],
 ["Que devient l’offre avec une taxe unitaire ?","Elle se déplace parallèlement vers le haut, de t."],
 ["Que devient l’offre avec une TVA ?","Elle pivote : l’écart grandit avec le prix."],
 ["Encadrement du prix après une taxe ?","P1 < P2 < P1 + t."],
 ["Formule des recettes fiscales ?","t × Q2."],
 ["Part de la taxe payée par les consommateurs ?","(P2 − P1) × Q2."],
 ["Part de la taxe payée par les producteurs ?","(P1 − (P2 − t)) × Q2."],
 ["Qui supporte le plus une taxe ?","Le côté du marché le moins élastique."],
 ["Demande très élastique : le prix monte beaucoup ou peu ?","Peu. Les producteurs supportent la plus grande part."],
 ["Définis une externalité.","L’action d’un agent influence le bien-être d’un tiers, sans compensation monétaire."],
 ["Externalité négative à la production : CmS et Cm ?","CmS > Cm."],
 ["Externalité positive à la consommation : BmS et Bm ?","BmS > Bm. Exemple : la vaccination."],
 ["À quoi sert une taxe pigouvienne ?","À corriger une externalité négative à la production : O + taxe = CmS."] ];
