/* ===== DROIT, PARTIE 2 ===== */
chapter({ id:"d2", course:"droit", n:"2", t:"Le droit de la preuve",
  themes:{ pri:"Principes et charge de la preuve", mod:"Cinq modes de preuve", ent:"Preuve et entreprises", fac:"Facture et comptabilité", nou:"Nouveautés du livre 8" },
  prof:{ intro:"Six pages, mais très faciles à transformer en cas pratique : <b>qui</b> prouve <b>contre qui</b> ? La réponse change selon que chacun est une entreprise ou non.", ...PROFD,
    absent:"Les règles de preuve entre particuliers (écrit exigé au-dessus d’un certain montant) ne sont pas développées dans ton syllabus." } });

qcm("p1", "P|Preuve contre une entreprise", "ent", `Une cliente, particulière, veut prouver un accord conclu avec une entreprise. Quelles preuves peut-elle utiliser ?`,
 ["Uniquement un acte authentique","Uniquement un écrit signé","Tous les modes de preuve","Uniquement des témoins sous serment"], 2, `Article 8.11 : <b>contre</b> une entreprise, la preuve est libre, même pour celui qui n’en est pas une.`,
 ["La preuve est libre.","La preuve est libre : un courriel ou un SMS convient aussi.","Bonne réponse.","La preuve est libre."],
 "Regarde <b>contre qui</b> on prouve : c’est lui qui compte.");
qcm("p2", "P|Preuve contre un particulier", "ent", `Une entreprise veut prouver une commande contre un particulier. Quelle affirmation est correcte ?`,
 ["La liberté de la preuve ne joue pas pour elle","Elle peut utiliser tous les modes de preuve","Sa comptabilité suffit à faire preuve","Elle n’a rien à prouver"], 0, `La liberté de la preuve joue <b>contre</b> les entreprises ou <b>entre</b> elles, pas en leur faveur contre un particulier.`,
 ["Bonne réponse.","Ce serait vrai dans l’autre sens.","Sa comptabilité n’a pas de force probante contre un non-entrepreneur.","Celui qui réclame doit prouver."],
 "La loi protège le plus faible : l’entreprise n’a pas le même avantage que son client.");
qcm("p3", "P|Facture sans réponse, entre entreprises", "fac", `Une SRL reçoit la facture d’un fournisseur et ne réagit pas pendant des mois. Quel est l’effet ?`,
 ["Aucun, le silence ne vaut jamais acceptation","La facture devient nulle","La facture fait preuve contre la SRL","La facture vaut acte authentique"], 2, `Non contestée dans un délai raisonnable, elle fait preuve contre l’entreprise de l’acte juridique allégué, sauf preuve contraire.`,
 ["Faux pour une entreprise.","Aucune règle ne le prévoit.","Bonne réponse.","Une facture n’est pas reçue par un officier public."],
 "Entreprise : conteste une facture fausse <b>tout de suite</b>, par écrit.");
qcm("p4", "P|Facture sans réponse, particulier", "fac", `Un étudiant ne conteste pas une facture reçue par la poste. Peut-on considérer qu’il l’a acceptée ?`,
 ["Oui, comme pour une entreprise","Non, sauf silence circonstancié","Oui, après un délai de 30 jours","Non, et rien ne peut le changer"], 1, `Le simple silence d’un non-entrepreneur ne vaut pas acceptation.`,
 ["La règle est différente pour un particulier.","Bonne réponse.","Aucun délai fixe n’est prévu.","Il reste l’exception du silence circonstancié."],
 "Silence d’une entreprise : preuve. Silence d’un particulier : rien, sauf circonstances.");
qcm("p5", "P|Facture acceptée par un particulier", "fac", `Un particulier accepte tacitement une facture. Quelle est sa valeur ?`,
 ["Un aveu indivisible","Un acte sous seing privé","Une preuve absolue","Une présomption de fait"], 3, `Le juge peut en déduire la dette, mais le particulier peut combattre la présomption.`,
 ["Ce terme concerne la comptabilité invoquée contre l’entreprise.","Il n’a rien signé.","Même contre une entreprise, la preuve contraire est admise.","Bonne réponse."],
 "Acceptée par une entreprise : fait preuve. Par un particulier : présomption de fait.");
qcm("p6", "P|Comptabilité entre entreprises", "fac", `À quelle condition la comptabilité d’une entreprise a-t-elle force probante contre une autre entreprise ?`,
 ["Si elle est tenue par un expert-comptable","Si les deux comptabilités concordent","Si le tribunal en ordonne la production","Si elle est publiée au Moniteur belge"], 1, `Dans les autres cas, le juge en apprécie librement la valeur.`,
 ["Ce n’est pas la condition légale.","Bonne réponse.","Produire n’est pas prouver.","Aucun rapport."],
 "Entre entreprises : <b>concordance</b> des deux comptabilités.");
qcm("p7", "P|Comptabilité invoquée contre son auteur", "fac", `Un créancier invoque la comptabilité d’une entreprise contre elle-même. Quelle règle s’applique, si cette comptabilité est régulière ?`,
 ["Il peut n’en retenir que les lignes favorables","Il doit l’accepter en bloc, sans la diviser","Il ne peut pas l’invoquer","Il doit d’abord obtenir l’accord de l’entreprise"], 1, `C’est une forme d’<b>aveu indivisible</b>. L’indivisibilité tombe si la comptabilité est irrégulière.`,
 ["Interdit, sauf comptabilité irrégulière.","Bonne réponse.","On peut toujours l’invoquer contre elle.","Aucun accord n’est nécessaire."],
 "Contre soi-même : aveu. Et un aveu se prend <b>en entier</b>.");
qcm("p8", "P|Présomption", "mod", `Un voisin prouve qu’il y avait de la fumée et une odeur de brûlé. Le juge en déduit qu’il y a eu un incendie. De quel mode de preuve s’agit-il ?`,
 ["L’aveu","Le serment","La présomption","L’écrit"], 2, `D’un fait <b>connu</b>, le juge déduit un fait <b>inconnu</b>.`,
 ["Personne ne reconnaît un fait contre soi.","Aucune déclaration solennelle d’une partie.","Bonne réponse.","Aucun document."],
 "Présomption = déduction du juge.");
qcm("p9", "P|Serment ou témoignage", "mod", `Quelle différence y a-t-il entre la preuve par témoins et le serment ?`,
 ["Le témoin est un tiers, pas l’auteur du serment","Le témoin écrit, celui qui prête serment parle","Le serment n’existe qu’en droit pénal","Le témoin ne prête jamais serment"], 0, `Le <b>serment</b> est la déclaration solennelle d’une <b>partie</b>. Le <b>témoin</b> relate ce qu’il a vu ou entendu.`,
 ["Bonne réponse.","Les deux sont des déclarations.","Il est un mode de preuve civil.","Le témoin est justement entendu sous serment."],
 "Piège : le témoin prête serment, mais ce n’est pas « le serment » comme mode de preuve.");
qcm("p10", "P|Charge de la preuve", "pri", `Lina réclame 2.000 € à Tom. Tom répond qu’il a déjà remboursé. Qui doit prouver quoi ?`,
 ["Lina prouve le prêt et le non-remboursement","Tom prouve qu’il n’a jamais rien reçu","Lina prouve le prêt, Tom prouve le remboursement","Le juge prouve les deux faits"], 2, `Celui qui réclame prouve sa prétention ; celui qui se dit <b>libéré</b> prouve sa libération.`,
 ["Elle n’a pas à prouver un fait négatif.","Il ne le prétend pas.","Bonne réponse.","Le juge apprécie les preuves, il ne les apporte pas."],
 "Deux temps : qui réclame, prouve ; qui se dit libéré, prouve.");
qcm("p11", "P|Degré de preuve", "nou", `Quel degré de preuve le nouveau Code civil exige-t-il en principe pour un acte juridique ?`,
 ["Une certitude absolue","Une simple possibilité","L’intime conviction du créancier","Un degré raisonnable de certitude"], 3, `Pour un fait négatif, ou un fait positif presque impossible à prouver, la <b>vraisemblance</b> suffit.`,
 ["C’était l’ancienne exigence.","Trop peu.","C’est le juge qui apprécie.","Bonne réponse."],
 "Principe : certitude raisonnable. Faits difficiles : vraisemblance.");
const PV = ["Libre","Pas libre"];
calc("p12", "P|Preuve libre ou non ?", "ent", 5, `Dans chaque cas, la preuve est-elle libre au sens de l’article 8.11 du Code civil ?`,
 [["Situations", [["Une SA prouve contre une SRL", { opt:PV, v:0 }], ["Une étudiante prouve contre un magasin", { opt:PV, v:0 }], ["Un garage prouve contre un particulier", { opt:PV, v:1 }], ["On prouve contre une avocate un achat pour son cabinet", { opt:PV, v:0 }], ["On prouve contre une avocate l’achat d’un cadeau pour son fils", { opt:PV, v:1 }]],
  `Entre entreprises, ou contre une entreprise : libre. L’entreprise contre un particulier : pas libre. L’avocate est une entreprise, mais un cadeau pour son fils est <b>manifestement étranger</b> à son activité : la liberté ne joue pas.`]],
 "Deux questions : contre qui ? et l’acte concerne-t-il l’entreprise ?");
open("o1", "P|Cas pratique : le distributeur", "nou", 9, `Zoé demande 200 € à un distributeur. Rien ne sort, mais son compte est débité. La banque a détruit ses registres. Zoé peut-elle obtenir gain de cause, alors qu’elle n’a aucune preuve ?`,
 ["Principe : c’est à Zoé de prouver ce qu’elle réclame","C’est un fait négatif, presque impossible à prouver","Vraisemblance suffisante pour un fait négatif","Article 8.4, alinéa 5 : le juge peut renverser la charge de la preuve","Conditions : circonstances exceptionnelles, règle manifestement déraisonnable, jugement spécialement motivé","Et mesures d’instruction épuisées, sans preuve suffisante","Conclusion : la banque devra prouver que l’argent est sorti"],
 `<p><b>Principe.</b> Celui qui réclame prouve : Zoé devrait démontrer qu’elle n’a rien reçu.</p><p><b>Tempérament.</b> Le juge peut décider qui supporte la charge de la preuve si l’application du principe est <b>manifestement déraisonnable</b>, dans des circonstances <b>exceptionnelles</b>, par un jugement <b>spécialement motivé</b>, et seulement après avoir ordonné toutes les mesures d’instruction utiles.</p><p><b>Application.</b> Il a demandé les registres : ils sont détruits. Il peut faire peser la preuve sur la banque.</p><p>De plus, « je n’ai rien reçu » est un fait négatif : la vraisemblance suffit.</p>`,
 "C’est l’exemple de ton syllabus. Le renversement est un <b>dernier recours</b>.");
open("o2", "P|Les cinq modes de preuve", "mod", 7, `Cite et définis les cinq modes de preuve du Code civil, puis les deux modes propres au droit de l’entreprise.`,
 ["Écrit : acte authentique (officier public) et acte sous seing privé","Témoins : déclarations sous serment de personnes qui ont vu ou entendu","Présomptions : fait inconnu déduit d’un fait connu","Aveu : reconnaissance d’un fait qui nuit à son auteur","Serment : déclaration solennelle d’une partie devant un juge","Facture","Comptabilité (livres comptables)"],
 `<ul><li><b>Écrit</b> : authentique, reçu par un officier public compétent, ou sous seing privé, signé par les parties.</li><li><b>Témoins</b> : déclarations faites sous serment.</li><li><b>Présomptions</b> : le juge déduit un fait inconnu d’un fait connu.</li><li><b>Aveu</b> : une personne reconnaît un fait de nature à produire contre elle des effets juridiques.</li><li><b>Serment</b> : une partie affirme solennellement devant le juge la véracité de ses dires.</li></ul><p>Entreprises : la <b>facture</b> et la <b>comptabilité</b>.</p>`,
 "Écrit, témoins, présomptions, aveu, serment. Plus deux : facture et comptabilité.");

syn("1. Les principes", [
 ["Charge de la preuve",1,`<p>Celui qui <b>réclame</b> prouve les faits qui fondent sa demande. Celui qui se dit <b>libéré</b> prouve sa libération.</p>`],
 ["Preuve libre",1,`<p><b>Entre</b> entreprises ou <b>contre</b> une entreprise : tous les modes de preuve, courriels et SMS compris.</p><p>Pas de liberté dans deux cas :</p><ul><li>l’entreprise prouve contre un non-entrepreneur ;</li><li>l’acte est manifestement étranger à l’entreprise de la personne physique.</li></ul>`],
 ["Historique",0,`<p>Avant : Code civil pour les particuliers, Code de commerce pour les commerçants. Loi du 15 avril 2018 : article 1348bis. Loi du 13 avril 2019 : <b>livre 8</b> du Code civil, en vigueur depuis le 1<sup>er</sup> novembre 2020.</p>`] ]);
syn("2. Les modes de preuve", [
 ["Cinq modes du Code civil",1,`<ol><li><b>Écrit</b> : acte authentique ou sous seing privé</li><li><b>Témoins</b></li><li><b>Présomptions</b></li><li><b>Aveu</b></li><li><b>Serment</b></li></ol>`],
 ["Facture",1,tb("Destinataire|Acceptée|Non contestée","entreprise|fait preuve contre elle|acceptée après un délai raisonnable","particulier|présomption de fait|rien, sauf silence circonstancié")],
 ["Comptabilité",1,`<ul><li><b>Entre entreprises</b> : force probante si les deux comptabilités concordent ; sinon, le juge apprécie.</li><li><b>Contre l’entreprise qui la tient</b> : oui, aveu indivisible, sauf comptabilité irrégulière.</li><li><b>Contre un particulier</b> : aucune force probante.</li></ul>`],
 ["Pouvoir du juge",0,`<p>Il peut ordonner la production de la comptabilité et protéger les secrets d’affaires.</p>`] ]);
syn("3. Les nouveautés", [
 ["Renverser la charge de la preuve",1,`<p>Article 8.4, alinéa 5. Conditions cumulatives : circonstances <b>exceptionnelles</b>, principe <b>manifestement déraisonnable</b>, mesures d’instruction <b>épuisées</b>, jugement <b>spécialement motivé</b>.</p>`],
 ["Degré de preuve",1,`<p>Principe : degré <b>raisonnable</b> de certitude. Fait négatif, ou fait positif presque impossible à prouver : <b>vraisemblance</b>.</p>`] ]);

_c.PATTERNS = [ { t:"Qui prouve contre qui ?", n:"Cœur de l’article 8.11", d:"Quatre combinaisons entre entreprise et particulier. Dessine une flèche « de… vers… » avant de répondre.", ex:["d2-p1","d2-p2","d2-p12"] }, { t:"La facture non contestée", n:"Répétée deux fois dans le syllabus", d:"Même facture, même silence, mais deux réponses opposées selon le destinataire.", ex:["d2-p3","d2-p4","d2-p5"] }, { t:"Le distributeur automatique", n:"Exemple développé dans le syllabus", d:"Il réunit la charge de la preuve, le fait négatif et le pouvoir du juge.", ex:["d2-o1"] } ];
_c.TRAPS = [ ["Raisonnement","Croire que la preuve est libre dès qu’il y a une entreprise","Elle n’est pas libre si l’entreprise prouve contre un particulier."],["Raisonnement","Oublier les actes étrangers à l’entreprise","Un achat privé d’un indépendant échappe à la liberté de la preuve."],["Vocabulaire","Serment et témoignage sous serment","Le serment vient d’une <b>partie</b>."],["Vocabulaire","Acte authentique et acte sous seing privé","Le premier est reçu par un officier public."],["Raisonnement","Diviser la comptabilité","Elle se prend en bloc, sauf si elle est irrégulière."],["Raisonnement","Renverser la charge de la preuve trop vite","Dernier recours, à conditions strictes."] ];
_c.FORMULAS = [ ["Acte authentique","Écrit reçu par un officier public compétent","Notaire, par exemple"],["Acte sous seing privé","Écrit signé par les parties elles-mêmes",""],["Présomption","Fait inconnu déduit d’un ou plusieurs faits connus","Par le juge"],["Aveu","Reconnaissance d’un fait qui produit des effets contre soi","Indivisible"],["Serment","Déclaration solennelle d’une partie devant le juge",""],["Preuve libre","Tous les modes de preuve sont admis","Entre entreprises ou contre une entreprise"],["Vraisemblance","Éléments sérieux, et alternatives peu crédibles","Fait négatif ou presque impossible à prouver"] ];
_c.COMPARE = [ { t:"Qui prouve contre qui ?", h:["Celui qui prouve","Contre une entreprise","Contre un particulier"], r:[["Une entreprise","preuve libre","preuve non libre"],["Un particulier","preuve libre","règles ordinaires du Code civil"]] } ];
_c.REFLEXES = ["Je dessine la flèche : qui prouve contre qui ?","Facture reçue par une entreprise : je conteste vite.","Fait négatif : la vraisemblance suffit.","Le renversement de la charge est un dernier recours."];
_c.CARDS = [ ["Qui supporte la charge de la preuve ?","Celui qui réclame ; puis celui qui se prétend libéré."],["Quand la preuve est-elle libre ?","Entre entreprises et contre une entreprise."],["Cinq modes de preuve ?","Écrit, témoins, présomptions, aveu, serment."],["Que vaut une facture non contestée par une entreprise ?","Elle fait preuve contre elle, sauf preuve contraire."],["Que vaut une facture non contestée par un particulier ?","Pas d’acceptation, sauf silence circonstancié."],["Que vaut la comptabilité comme preuve entre entreprises ?","Force probante si les deux comptabilités concordent."],["Quel degré de preuve est exigé ?","Un degré raisonnable de certitude."],["Quand la vraisemblance suffit-elle ?","Fait négatif, ou fait positif presque impossible à prouver."],["Conditions pour renverser la charge de la preuve ?","Circonstances exceptionnelles, principe déraisonnable, instruction épuisée, motivation spéciale."] ];
