/* ===== DROIT, PARTIE 3 ===== */
chapter({ id:"d3", course:"droit", n:"3", t:"Le droit des sûretés",
  themes:{ gen:"Sûretés réelles et personnelles", hyp:"Hypothèque et mandat hypothécaire", cau:"Cautionnement", gag:"Gage" },
  prof:{ intro:"Une logique unique : que se passe-t-il si le débiteur ne paie pas ? Le créancier se tourne vers un <b>bien</b> (gage, hypothèque) ou vers une <b>personne</b> (caution). Le tableau des bénéfices de discussion et de division est le point le plus facile à interroger.", ...PROFD,
    absent:"Les numéros d’articles des lois de 1851 et de 2013 figurent en notes de bas de page : ne les apprends pas en priorité." } });

qcm("p1", "P|Réelle ou personnelle", "gen", `Pour garantir le crédit de sa fille, un père s’engage à payer si elle ne paie pas. De quelle sûreté s’agit-il ?`,
 ["Une sûreté réelle, le gage avec registre","Une sûreté réelle, l’hypothèque","Une sûreté personnelle, le cautionnement","Un mandat hypothécaire"], 2, `La garantie est l’engagement d’une <b>personne</b>, pas un bien.`,
 ["Le gage porte sur un bien meuble.","L’hypothèque porte sur un immeuble.","Bonne réponse.","Le mandat donne le pouvoir de prendre une hypothèque plus tard."],
 "Un bien : sûreté réelle. Une personne : sûreté personnelle.");
qcm("p2", "P|Gage ou hypothèque", "gen", `Quelle sûreté réelle convient pour un immeuble de bureaux ?`,
 ["Le gage","L’hypothèque","Le cautionnement","La facture acceptée"], 1, `Immeuble : hypothèque. Meuble : gage.`,
 ["Il porte sur un bien <b>meuble</b>.","Bonne réponse.","C’est une sûreté personnelle.","Ce n’est pas une sûreté."],
 "Meuble → gage. Immeuble → hypothèque.");
qcm("p3", "P|Constituer une hypothèque", "hyp", `Que faut-il pour qu’une hypothèque conventionnelle soit constituée et inscrite ?`,
 ["Un simple accord oral","Un acte authentique et une inscription","Un courriel de la banque","Un acte sous seing privé non authentifié"], 1, `Acte authentique, ou acte sous seing privé <b>authentifié</b> par un juge ou un notaire, puis inscription au registre des hypothèques.`,
 ["L’hypothèque exige un acte.","Bonne réponse.","Un écrit informel ne suffit pas.","Il doit être authentifié."],
 "Hypothèque = notaire + registre. D’où les frais.");
qcm("p4", "P|Rang des créanciers", "hyp", `Trois banques ont une hypothèque sur la même maison, datées du 3 mars, du 10 janvier et du 25 juin. Qui est payée en premier ?`,
 ["Celle qui a prêté le plus","Celle du 3 mars","Celle du 10 janvier","Celle du 25 juin","Toutes, au prorata"], 2, `C’est l’<b>ancienneté</b> de l’hypothèque qui fixe le rang.`,
 ["Le montant ne compte pas.","Elle vient en deuxième.","Bonne réponse.","Elle vient en troisième.","Le prorata vaut pour les créanciers sans préférence."],
 "Premier inscrit, premier payé.");
calc("p5", "P|Répartir le prix de vente", "hyp", 5, `La maison d’un débiteur est vendue 200.000 € aux enchères, frais déjà déduits. Hypothèque A, de 2015 : 150.000 € dus. Hypothèque B, de 2019 : 80.000 € dus.`,
 [["Combien reçoit chaque créancier hypothécaire ? Combien reste-t-il dû à B ?", [["A (€)", 150000], ["B (€)", 50000], ["Reste dû à B (€)", 30000]], `A est la plus ancienne : elle est payée en entier. B prend le solde, $200000 - 150000$. Pour les 30.000 € restants, B n’a plus de préférence.`]],
 "On sert les créanciers dans l’ordre des rangs, jusqu’à épuisement.");
qcm("p6", "P|Mandat hypothécaire", "hyp", `Quel est l’avantage du mandat hypothécaire pour l’emprunteur ?`,
 ["Il évite les frais de l’hypothèque au départ","Il protège mieux la banque","Il empêche toute saisie de l’immeuble","Il supprime l’obligation de rembourser"], 0, `Pas de constitution d’hypothèque, donc pas de droits d’enregistrement et d’hypothèque.`,
 ["Bonne réponse.","C’est l’inverse : garantie plus faible pour la banque.","La banque peut convertir le mandat en hypothèque.","La dette reste entière."],
 "Mandat : moins cher, mais la banque peut le convertir <b>à tout moment</b>.");
qcm("p7", "P|Faiblesse du mandat", "hyp", `Pourquoi le mandat hypothécaire est-il une garantie plus faible pour la banque ?`,
 ["Parce qu’il doit être notarié","Parce qu’il s’éteint après un an","Parce qu’il ne porte que sur des meubles","Parce qu’une autre banque peut la devancer"], 3, `Entre l’octroi du crédit et l’inscription, le bien peut être hypothéqué au profit d’un autre créancier, qui aura un meilleur rang.`,
 ["Il est bien constitué par acte authentique, mais cela ne l’affaiblit pas.","Aucun délai de ce type dans ton cours.","Il porte sur des immeubles.","Bonne réponse."],
 "Tant que l’hypothèque n’est pas inscrite, elle n’a pas de rang.");
qcm("p8", "P|Fin de l’hypothèque", "hyp", `Le crédit garanti par une hypothèque est entièrement remboursé. Que devient l’inscription ?`,
 ["Elle disparaît sans aucune démarche","Elle doit être radiée du registre","Elle passe à la caution","Elle reste valable à vie"], 1, `L’obligation principale a disparu, donc l’hypothèque est éteinte. Le créancier doit faire <b>radier</b> l’inscription ; à défaut, le débiteur saisit le tribunal.`,
 ["Une démarche de radiation est nécessaire.","Bonne réponse.","Aucun rapport.","L’obligation garantie n’existe plus."],
 "Éteinte par paiement ou par <b>mainlevée</b>, puis radiation.");
qcm("p9", "P|Bénéfice de discussion", "cau", `La banque poursuit directement la caution. Celle-ci répond : « Agissez d’abord contre l’emprunteur. » Qu’invoque-t-elle ?`,
 ["Le bénéfice de division","Le bénéfice de discussion","Le droit de préférence","La mainlevée"], 1, `La caution simple est un débiteur <b>subsidiaire</b>.`,
 ["Il partage la dette entre plusieurs cautions.","Bonne réponse.","Il appartient au créancier gagiste ou hypothécaire.","Elle met fin à une hypothèque."],
 "<b>Discussion</b> : discute d’abord avec le débiteur. <b>Division</b> : divise entre cautions.");
calc("p10", "P|Combien doit chaque caution ?", "cau", 6, `Trois cautions garantissent un crédit. Il reste 90.000 € impayés et l’emprunteur est insolvable.`,
 [["Cautionnement simple : combien la banque peut-elle réclamer à une caution ?", [["€", 30000]], `Bénéfice de division : parts égales, $90000/3$.`],
  ["Cautionnement solidaire entre cautions : combien peut-elle réclamer à une seule caution ?", [["€", 90000]], `Les cautions ont renoncé à la division : la banque choisit l’une d’elles pour le tout.`],
  ["Dans ce deuxième cas, quel bénéfice les cautions gardent-elles ?", [["Bénéfice", { opt:["Discussion","Division","Aucun"], v:0 }]], `Elles perdent les deux seulement si elles sont solidaires <b>avec le débiteur principal</b>.`]],
 "Solidaires entre elles : − division. Solidaires avec le débiteur : − division et − discussion.");
qcm("p11", "P|Gage sans dépossession", "gag", `Une boulangerie donne son four en gage et continue à l’utiliser. Que faut-il pour que le gage soit opposable aux tiers ?`,
 ["Remettre le four au créancier","Un acte notarié","L’enregistrer au registre national des Gages","L’inscrire au registre des hypothèques"], 2, `Depuis la loi du 11 juillet 2013, la dépossession n’est plus exigée ; en contrepartie, il faut une <b>publicité</b>.`,
 ["Possible, mais plus obligatoire.","Un acte sous seing privé suffit.","Bonne réponse.","Il concerne les immeubles."],
 "Sans dépossession → registre des Gages.");
qcm("p12", "P|Objet du gage", "gag", `Lequel de ces biens ne peut pas être mis en gage ?`,
 ["Un tableau","Un terrain","Un portefeuille de titres","Une machine","Une somme d’argent"], 1, `Le gage porte sur un bien <b>mobilier</b>, corporel ou incorporel.`,
 ["Meuble corporel.","Bonne réponse.","Meuble incorporel.","Meuble corporel.","Meuble."],
 "Immeuble ? Alors hypothèque.");
open("o1", "P|Comparer deux garanties", "hyp gag", 8, `Compare le gage et l’hypothèque : objet, constitution, publicité, rang, réalisation.`,
 ["Objet : meuble corporel ou incorporel / immeuble","Gage : simple convention, acte sous seing privé possible","Hypothèque : acte authentique ou authentifié","Publicité : registre national des Gages / registre des hypothèques","Rang : date de l’enregistrement ou de la prise de possession / date de l’hypothèque","Réalisation : vente aux enchères, et location possible pour le gage","Point commun : sûreté réelle, droit de préférence sur le prix"],
 `${tb("#|Gage|Hypothèque","Objet|meuble, corporel ou incorporel|immeuble","Constitution|convention, sous seing privé possible|acte authentique ou authentifié","Publicité|registre national des Gages, sauf dépossession|registre des hypothèques","Rang|date d’enregistrement, ou de prise de possession|date de l’hypothèque","Réalisation|vente aux enchères ou location|vente aux enchères")}<p>Points communs : ce sont des sûretés <b>réelles</b>, qui donnent un droit de <b>préférence</b> sur le prix.</p>`,
 "Compare toujours critère par critère, jamais en deux paragraphes séparés.");
open("o2", "P|Cas pratique : la mère caution", "cau", 8, `Amina se porte caution du crédit de 60.000 € de son fils. Il cesse de payer. La banque réclame directement les 60.000 € à Amina. Que peut-elle répondre si le contrat parle a) de « cautionnement », sans plus ; b) de « caution solidaire avec le débiteur principal » ?`,
 ["Définition du cautionnement : engagement de payer si le débiteur ne paie pas","a) Cautionnement simple : débiteur subsidiaire","a) Bénéfice de discussion : la banque doit d’abord agir contre le fils","a) Pas de division ici : elle est seule caution","b) Renonciation aux deux bénéfices","b) La banque peut lui réclamer directement le tout","Conclusion claire pour chaque cas"],
 `<p>a) <b>Cautionnement simple.</b> Amina n’est qu’un débiteur accessoire. Elle invoque le <b>bénéfice de discussion</b> : la banque doit d’abord poursuivre son fils. Le bénéfice de division est sans intérêt, car elle est la seule caution. Si le fils ne paie pas, elle devra payer.</p><p>b) <b>Caution solidaire avec le débiteur.</b> Elle a renoncé aux deux bénéfices : la banque peut lui réclamer directement les 60.000 €.</p>`,
 "Cherche le mot « solidaire », puis <b>avec qui</b>.");

syn("1. Deux familles de sûretés", [
 ["Définition",1,`<p>Garantie donnée au créancier pour assurer l’exécution d’un engagement.</p>`],
 ["Réelle ou personnelle",1,`<ul><li><b>Réelle</b> : porte sur un bien. Meuble : <b>gage</b>. Immeuble : <b>hypothèque</b>.</li><li><b>Personnelle</b> : engagement d’une autre personne, le <b>cautionnement</b>.</li></ul>`] ]);
syn("2. L’hypothèque", [
 ["Notion",1,`<p>Droit réel sur un immeuble, qui affecte son prix de vente au paiement d’une créance. Origine <b>légale</b> (fisc) ou <b>conventionnelle</b> (crédit).</p>`],
 ["Constitution",1,`<p>Acte authentique, ou sous seing privé authentifié, puis <b>inscription</b> au registre des hypothèques. Frais élevés.</p>`],
 ["Préférence et rang",1,`<p>Le créancier hypothécaire est payé par préférence. Entre plusieurs, la date fixe le rang.</p>`],
 ["Réalisation et extinction",1,`<p>Débiteur défaillant : vente aux enchères, frais à sa charge. Extinction : fin de l’obligation principale, ou <b>mainlevée</b>. Puis radiation de l’inscription.</p>`],
 ["Hypothèque « pour toute somme »",0,`<p>Elle garantit toutes les dettes du crédité envers la banque, pas seulement le crédit d’origine.</p>`] ]);
syn("3. Le mandat hypothécaire", [
 ["Principe",1,`<p>Le débiteur donne au créancier le <b>pouvoir</b> de prendre plus tard une hypothèque. Acte authentique, à peine de nullité.</p>`],
 ["Pour et contre",1,`<ul><li>Avantage : pas de frais d’hypothèque au départ.</li><li>Danger pour le crédité : la banque peut le convertir à tout moment, sans motif ni avertissement.</li><li>Danger pour la banque : un autre créancier peut s’inscrire avant elle.</li></ul>`] ]);
syn("4. Le cautionnement", [
 ["Deux bénéfices",1,`<ul><li><b>Discussion</b> : renvoyer le créancier vers le débiteur principal.</li><li><b>Division</b> : ne payer que sa part, s’il y a plusieurs cautions.</li></ul>`],
 ["Trois situations",1,tb("Cautionnement|Discussion|Division","simple|oui|oui","solidaire entre cautions|oui|non","solidaire avec le débiteur|non|non")] ]);
syn("5. Le gage", [
 ["Objet",1,`<p>Bien <b>mobilier</b>, corporel (or, machines, tableaux) ou incorporel (titres, sommes d’argent).</p>`],
 ["Dépossession",1,`<p>Obligatoire autrefois, <b>facultative</b> depuis la loi du 11 juillet 2013. Sans dépossession : enregistrement au <b>registre national des Gages</b> pour être opposable aux tiers.</p>`],
 ["Rang et réalisation",0,`<p>Date d’enregistrement ou de prise de possession. Vente aux enchères ou location.</p>`] ]);

_c.PATTERNS = [ { t:"Discussion ou division", n:"Trois formes de cautionnement", d:"Le tableau à trois lignes du syllabus se transforme en cas chiffré : combien la banque peut-elle réclamer, et à qui ?", ex:["d3-p9","d3-p10","d3-o2"] }, { t:"Choisir et classer une sûreté", n:"Meuble, immeuble ou personne", d:"Commence par la nature du bien : elle désigne la sûreté.", ex:["d3-p1","d3-p2","d3-p12"] }, { t:"Avantages et risques", n:"Mandat hypothécaire", d:"Le syllabus donne le point de vue de la banque <b>et</b> celui du crédité. Lis lequel on te demande.", ex:["d3-p6","d3-p7"] } ];
_c.TRAPS = [ ["Vocabulaire","Discussion et division","Discuter avec le débiteur, diviser entre cautions."],["Énoncé","« Solidaire » sans regarder avec qui","Entre cautions : une seule protection perdue. Avec le débiteur : les deux."],["Raisonnement","Croire que le gage exige encore la dépossession","Plus depuis la loi de 2013."],["Raisonnement","Confondre hypothèque et mandat","Le mandat n’est qu’un pouvoir : aucun rang avant l’inscription."],["Vocabulaire","Débiteur hypothécaire, créancier hypothécaire","Le débiteur est l’emprunteur ; le créancier, la banque."],["Calcul","Partager le prix au prorata entre créanciers hypothécaires","On paie dans l’ordre des rangs."] ];
_c.FORMULAS = [ ["Sûreté","Garantie de la bonne exécution d’un engagement","Réelle ou personnelle"],["Hypothèque","Droit réel sur un immeuble affecté au paiement d’une obligation","Acte authentique et inscription"],["Mandat hypothécaire","Pouvoir de prendre une hypothèque plus tard","Acte authentique"],["Cautionnement","Engagement de payer si le débiteur principal ne paie pas","Contrat entre caution et créancier"],["Bénéfice de discussion","Exiger que le créancier agisse d’abord contre le débiteur","Caution simple"],["Bénéfice de division","Ne payer que sa part entre cautions","Plusieurs cautions, non solidaires"],["Gage","Droit d’être payé par préférence sur un bien meuble","Registre national des Gages"],["Mainlevée","Le créancier renonce à sa garantie","Éteint l’hypothèque"] ];
_c.COMPARE = [ { t:"Hypothèque ou mandat hypothécaire", h:["","Hypothèque","Mandat"], r:[["Effet immédiat","oui, rang acquis","non, simple pouvoir"],["Frais","élevés","faibles au départ"],["Sécurité pour la banque","forte","plus faible"],["Risque pour le crédité","vente du bien","conversion à tout moment"]] } ];
_c.REFLEXES = ["Bien ou personne ?","Meuble ou immeuble ?","Solidaire : avec qui ?","Plusieurs créanciers : je classe les dates."];
_c.CARDS = [ ["Sûreté réelle et sûreté personnelle ?","La première porte sur un bien, la seconde est l’engagement d’une personne."],["Meuble ou immeuble : quelle sûreté ?","Gage pour un meuble, hypothèque pour un immeuble."],["Comment constituer une hypothèque ?","Acte authentique, puis inscription au registre des hypothèques."],["Rang entre créanciers hypothécaires ?","La date de l’hypothèque : la plus ancienne d’abord."],["Avantage du mandat hypothécaire ?","Pas de frais d’hypothèque au départ."],["Bénéfice de discussion ?","Renvoyer le créancier vers le débiteur principal."],["Bénéfice de division ?","Ne payer que sa part s’il y a plusieurs cautions."],["Caution solidaire avec le débiteur principal : quel effet ?","La caution perd les deux bénéfices."],["Gage sans dépossession ?","Enregistrement au registre national des Gages."] ];
