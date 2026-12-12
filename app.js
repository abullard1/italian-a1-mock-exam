"use strict";(()=>{var A=[{id:"A",code:"Sezione A",title:"Ascolto",recommendedMinutes:20,maxPoints:20,itemCountLabel:"16 quesiti",instructions:"Leggi le domande. Ascolta ogni registrazione due volte. Scegli la risposta corretta. Per le domande 11–16, ascolta le sei situazioni e rispondi."},{id:"B",code:"Sezione B",title:"Lettura",recommendedMinutes:20,maxPoints:20,itemCountLabel:"15 quesiti",instructions:"Leggi attentamente il testo, gli avvisi e gli annunci. Rispondi a tutte le domande scegliendo una sola opzione per ciascun quesito."},{id:"C",code:"Sezione C",title:"Grammatica",recommendedMinutes:30,maxPoints:30,itemCountLabel:"30 quesiti",instructions:"Completa gli esercizi scrivendo la forma corretta negli spazi o scegliendo l’opzione richiesta. Rispetta gli accenti e gli apostrofi."},{id:"D",code:"Sezione D",title:"Lessico e comunicazione",recommendedMinutes:10,maxPoints:10,itemCountLabel:"10 quesiti",instructions:"Scegli l’espressione più adatta alla situazione nei dialoghi e completa il testo utilizzando le parole del riquadro."},{id:"E",code:"Sezione E",title:"Scrittura",recommendedMinutes:20,maxPoints:20,itemCountLabel:"2 prove",instructions:"Svolgi entrambe le prove di produzione scritta rispettando le indicazioni. Il conteggio delle parole è puramente indicativo e non blocca la consegna."}],g=[{id:"ascolto_1",filename:"ascolto_1.mp3",title:"Traccia 1 — Due amici",subtitle:"Domande A01–A05 · 30 s lettura · 2 ascolti (10 s pausa) · 20 s controllo",readSeconds:30,pauseSeconds:10,checkSeconds:20,questionIds:["A01","A02","A03","A04","A05"]},{id:"ascolto_2",filename:"ascolto_2.mp3",title:"Traccia 2 — Alla stazione",subtitle:"Domande A06–A10 · 30 s lettura · 2 ascolti (10 s pausa) · 20 s controllo",readSeconds:30,pauseSeconds:10,checkSeconds:20,questionIds:["A06","A07","A08","A09","A10"]},{id:"ascolto_3",filename:"ascolto_3.mp3",title:"Traccia 3 — Situazioni quotidiane",subtitle:"Domande A11–A16 · 45 s lettura · 2 ascolti (15 s pausa) · 30 s controllo",readSeconds:45,pauseSeconds:15,checkSeconds:30,questionIds:["A11","A12","A13","A14","A15","A16"]}],x=[{id:"vero",label:"V",text:"Vero"},{id:"falso",label:"F",text:"Falso"}],E=[{id:"A01",section:"A",group:"ascolto_1",type:"choice",prompt:"Quando va Paolo al mercato?",options:[{id:"A",label:"A",text:"Venerdì mattina"},{id:"B",label:"B",text:"Sabato mattina"},{id:"C",label:"C",text:"Domenica pomeriggio"}]},{id:"A02",section:"A",group:"ascolto_1",type:"choice",prompt:"Con chi va al mercato?",options:[{id:"A",label:"A",text:"Con sua sorella"},{id:"B",label:"B",text:"Con Marta"},{id:"C",label:"C",text:"Con sua madre"}]},{id:"A03",section:"A",group:"ascolto_1",type:"choice",prompt:"Quanti pomodori devono comprare?",options:[{id:"A",label:"A",text:"Un chilo"},{id:"B",label:"B",text:"Due chili"},{id:"C",label:"C",text:"Mezzo chilo"}]},{id:"A04",section:"A",group:"ascolto_1",type:"choice",prompt:"A che ora mangiano la pizza?",options:[{id:"A",label:"A",text:"Alle dodici e mezza"},{id:"B",label:"B",text:"Alle undici"},{id:"C",label:"C",text:"Alle tre"}]},{id:"A05",section:"A",group:"ascolto_1",type:"choice",prompt:"Che cosa deve fare la sorella nel pomeriggio?",options:[{id:"A",label:"A",text:"Andare al cinema"},{id:"B",label:"B",text:"Studiare"},{id:"C",label:"C",text:"Lavorare"}]},{id:"A06",section:"A",group:"ascolto_2",type:"choice",prompt:"Dove vuole andare il cliente?",options:[{id:"A",label:"A",text:"A Padova"},{id:"B",label:"B",text:"A Venezia"},{id:"C",label:"C",text:"A Bologna"}]},{id:"A07",section:"A",group:"ascolto_2",type:"choice",prompt:"Che tipo di biglietto compra?",options:[{id:"A",label:"A",text:"Solo andata"},{id:"B",label:"B",text:"Solo ritorno"},{id:"C",label:"C",text:"Andata e ritorno"}]},{id:"A08",section:"A",group:"ascolto_2",type:"choice",prompt:"A che ora parte il treno?",options:[{id:"A",label:"A",text:"10:20"},{id:"B",label:"B",text:"10:40"},{id:"C",label:"C",text:"11:00"}]},{id:"A09",section:"A",group:"ascolto_2",type:"choice",prompt:"Da quale binario parte il treno?",options:[{id:"A",label:"A",text:"Binario 2"},{id:"B",label:"B",text:"Binario 4"},{id:"C",label:"C",text:"Binario 8"}]},{id:"A10",section:"A",group:"ascolto_2",type:"choice",prompt:"Quanto costa il biglietto?",options:[{id:"A",label:"A",text:"10 euro"},{id:"B",label:"B",text:"20 euro"},{id:"C",label:"C",text:"12 euro"}]},{id:"A11",section:"A",group:"ascolto_3",type:"choice",prompt:"Situazione 1: dov'è la biblioteca?",options:[{id:"A",label:"A",text:"Vicino alla mensa"},{id:"B",label:"B",text:"Dentro la stazione"},{id:"C",label:"C",text:"Di fronte al cinema"}]},{id:"A12",section:"A",group:"ascolto_3",type:"choice",prompt:"Situazione 2: quanto costano insieme il cappuccino e il cornetto?",options:[{id:"A",label:"A",text:"1,50 €"},{id:"B",label:"B",text:"2,50 €"},{id:"C",label:"C",text:"3,00 €"}]},{id:"A13",section:"A",group:"ascolto_3",type:"choice",prompt:"Situazione 3: perché l'uomo non va al cinema?",options:[{id:"A",label:"A",text:"Deve lavorare"},{id:"B",label:"B",text:"Non gli piace il cinema"},{id:"C",label:"C",text:"Deve studiare"}]},{id:"A14",section:"A",group:"ascolto_3",type:"boolean",prompt:"Situazione 4: oggi la lezione è alle quattordici.",options:x},{id:"A15",section:"A",group:"ascolto_3",type:"boolean",prompt:"Situazione 5: oggi Luca ha mal di schiena.",options:x},{id:"A16",section:"A",group:"ascolto_3",type:"boolean",prompt:"Situazione 6: la ragazza cerca una camera da gennaio.",options:x}],P={title:"La vita di Elena",instructions:"Leggi il testo e scegli la risposta corretta.",text:"Mi chiamo Elena, ho ventidue anni e sono spagnola. Studio economia all'università di Padova e abito qui da tre mesi. Vivo in un appartamento vicino all'università con una studentessa italiana. Normalmente vado a lezione in bicicletta. Il martedì ho lezione dalle nove alle dodici. Nel tempo libero mi piace cucinare e uscire con gli amici. Sabato ho visitato Venezia e ho fatto molte foto. Domenica non sono uscita: brutto tempo e mal di testa!"},ot=[{id:"notice-mario",heading:"FRUTTA E VERDURA DA MARIO",lines:["Lunedì–sabato: 08:00–13:00 / 16:00–19:30","Domenica: chiuso","Mele: €2,00/kg · Pere: €3,00/kg · Pomodori: €2,50/kg"]},{id:"notice-luca",heading:"MESSAGGIO DA LUCA",lines:["Ciao Giulia! Martedì ci vediamo alle sei e mezza di sera davanti alla biblioteca? Studiamo un po' e poi andiamo a mangiare una pizza. Porta il tuo libro d'italiano, per favore. A presto!"]},{id:"notice-biblioteca",heading:"BIBLIOTECA UNIVERSITARIA",lines:["Lunedì–venerdì: 09:00–20:00. Sabato: 09:00–13:00. Domenica: chiuso. Per entrare è necessaria la tessera dello studente. Non è possibile mangiare in sala lettura."]}],st="Abbina ogni persona all'annuncio più adatto. Usa ogni lettera al massimo una volta. Ci sono due annunci in più.",z=[{id:"A",text:"Palestra Centro: aperta tutti i giorni dalle 7 alle 22. Corsi di sport per studenti."},{id:"B",text:"Affittasi camera singola vicino all'università. Disponibile da febbraio. 390 euro al mese."},{id:"C",text:"Cinema Europa: film italiano con sottotitoli, venerdì alle 21. Biglietti studenti: 5 euro."},{id:"D",text:"Mercato in Piazza: frutta e verdura fresca, ogni mattina dalle 8 alle 13."},{id:"E",text:"Corso di cucina: impariamo a preparare la pasta. Sabato dalle 15 alle 18."},{id:"F",text:"Farmacia San Marco: aperta anche la domenica. Medicinali e prodotti per la salute."},{id:"G",text:"Libreria Centrale: libri nuovi e usati. Lunedì–sabato, 9–19."}],M=z.map(r=>({id:r.id,label:r.id,text:`${r.id} — ${r.text}`})),y=[{id:"B01",section:"B",group:"B1",type:"choice",prompt:"Da quanto tempo Elena abita a Padova?",options:[{id:"A",label:"A",text:"Da due settimane"},{id:"B",label:"B",text:"Da tre mesi"},{id:"C",label:"C",text:"Da un anno"}]},{id:"B02",section:"B",group:"B1",type:"choice",prompt:"Con chi abita Elena?",options:[{id:"A",label:"A",text:"Con due amiche spagnole"},{id:"B",label:"B",text:"Con sua sorella"},{id:"C",label:"C",text:"Con una studentessa italiana"}]},{id:"B03",section:"B",group:"B1",type:"choice",prompt:"Come va normalmente a lezione?",options:[{id:"A",label:"A",text:"A piedi"},{id:"B",label:"B",text:"In autobus"},{id:"C",label:"C",text:"In bicicletta"}]},{id:"B04",section:"B",group:"B1",type:"choice",prompt:"A che ora finisce la lezione del martedì?",options:[{id:"A",label:"A",text:"Alle dodici"},{id:"B",label:"B",text:"Alle nove"},{id:"C",label:"C",text:"Alle due"}]},{id:"B05",section:"B",group:"B1",type:"choice",prompt:"Che cosa ha fatto sabato?",options:[{id:"A",label:"A",text:"Ha studiato a casa"},{id:"B",label:"B",text:"Ha visitato Venezia"},{id:"C",label:"C",text:"Ha lavorato"}]},{id:"B06",section:"B",group:"B2",type:"boolean",prompt:"Il negozio di Mario è aperto la domenica mattina.",options:x},{id:"B07",section:"B",group:"B2",type:"boolean",prompt:"Mezzo chilo di mele costa un euro.",options:x},{id:"B08",section:"B",group:"B2",type:"boolean",prompt:"Luca propone un incontro alle 18:30.",options:x},{id:"B09",section:"B",group:"B2",type:"boolean",prompt:"Giulia deve portare il suo libro d'italiano.",options:x},{id:"B10",section:"B",group:"B2",type:"boolean",prompt:"Il sabato la biblioteca è aperta fino alle venti.",options:x},{id:"B11",section:"B",group:"B3",type:"match",prompt:"Sara cerca una stanza per vivere a Padova da febbraio.",options:M},{id:"B12",section:"B",group:"B3",type:"match",prompt:"Marco vuole vedere un film in italiano venerdì sera.",options:M},{id:"B13",section:"B",group:"B3",type:"match",prompt:"Anna vuole comprare delle verdure fresche questa mattina.",options:M},{id:"B14",section:"B",group:"B3",type:"match",prompt:"Davide vuole imparare a fare la pasta.",options:M},{id:"B15",section:"B",group:"B3",type:"match",prompt:"Giulia ha mal di gola e cerca una farmacia aperta di domenica.",options:M}],nt={groupId:"C2",title:"C2 — Una giornata all'università",instructions:"Completa il testo con il presente indicativo dei verbi tra parentesi.",lines:[[{text:"Mi chiamo Matteo e "},{itemId:"C07",cue:"(essere)"},{text:" uno studente. Io "},{itemId:"C08",cue:"(avere)"},{text:" vent'anni. Ogni mattina "},{itemId:"C09",cue:"(svegliarsi)"},{text:" alle sette. Dopo colazione, io e Luca "},{itemId:"C10",cue:"(andare)"},{text:" all'università. Noi "},{itemId:"C11",cue:"(studiare)"},{text:" italiano. La nostra amica Sara "},{itemId:"C12",cue:"(finire)"},{text:" le lezioni alle quattro. La sera i miei amici "},{itemId:"C13",cue:"(uscire)"},{text:" spesso."}]]},rt={groupId:"C4",title:"C4 — Al mercato",instructions:"Completa il dialogo con gli articoli, i possessivi o la forma corretta dei verbi.",lines:[[{text:"A: Ti "},{itemId:"C19",cue:"(piacere)"},{text:" gli spaghetti?"}],[{text:"B: Sì, e mi "},{itemId:"C20",cue:"(piacere)"},{text:" anche cucinare."}],[{text:"A: Compriamo "},{itemId:"C21",cue:"(articolo partitivo)"},{text:" spinaci?"}],[{text:"B: Sì! E dobbiamo comprare la torta per la festa di Marco. È il "},{itemId:"C22",cue:"(possessivo di lui)"},{text:" compleanno."}],[{text:"A: "},{itemId:"C23",cue:"(Quanto / Quanta / Quanti / Quante)"},{text:" mele prendiamo?"}],[{text:"B: Sei. Le mele costano poco e sono molto "},{itemId:"C24",cue:"(buono)"},{text:"."}]]},v=[{id:"C01",section:"C",group:"C1",type:"fill",prompt:"Articolo determinativo: ___ studente"},{id:"C02",section:"C",group:"C1",type:"fill",prompt:"Articolo determinativo: ___ amiche"},{id:"C03",section:"C",group:"C1",type:"fill",prompt:"Articolo indeterminativo: ___ zaino"},{id:"C04",section:"C",group:"C1",type:"fill",prompt:"Articolo indeterminativo: ___ università"},{id:"C05",section:"C",group:"C1",type:"fill",prompt:"Scrivi al plurale: la città italiana"},{id:"C06",section:"C",group:"C1",type:"fill",prompt:"Scrivi al plurale: il ragazzo francese"},{id:"C07",section:"C",group:"C2",type:"fill",prompt:"Mi chiamo Matteo e ___ (essere) uno studente.",ariaContext:"C07: Mi chiamo Matteo e [essere] uno studente"},{id:"C08",section:"C",group:"C2",type:"fill",prompt:"Io ___ (avere) vent'anni.",ariaContext:"C08: Io [avere] vent'anni"},{id:"C09",section:"C",group:"C2",type:"fill",prompt:"Ogni mattina ___ (svegliarsi) alle sette.",ariaContext:"C09: Ogni mattina [svegliarsi] alle sette"},{id:"C10",section:"C",group:"C2",type:"fill",prompt:"Dopo colazione, io e Luca ___ (andare) all'università.",ariaContext:"C10: io e Luca [andare] all'università"},{id:"C11",section:"C",group:"C2",type:"fill",prompt:"Noi ___ (studiare) italiano.",ariaContext:"C11: Noi [studiare] italiano"},{id:"C12",section:"C",group:"C2",type:"fill",prompt:"La nostra amica Sara ___ (finire) le lezioni alle quattro.",ariaContext:"C12: La nostra amica Sara [finire] le lezioni"},{id:"C13",section:"C",group:"C2",type:"fill",prompt:"La sera i miei amici ___ (uscire) spesso.",ariaContext:"C13: i miei amici [uscire] spesso"},{id:"C14",section:"C",group:"C3",type:"fill",prompt:"Ragazzi, ___ (volere, voi) venire con noi?"},{id:"C15",section:"C",group:"C3",type:"fill",prompt:"Mi dispiace, non ___ (potere, io) uscire."},{id:"C16",section:"C",group:"C3",type:"fill",prompt:"Tu ___ (venire) al cinema stasera?"},{id:"C17",section:"C",group:"C3",type:"fill",prompt:"La lezione comincia ___ nove."},{id:"C18",section:"C",group:"C3",type:"fill",prompt:"Domani andiamo ___ supermercato. (preposizione a + articolo)"},{id:"C19",section:"C",group:"C4",type:"fill",prompt:"Ti ___ (piacere) gli spaghetti?",ariaContext:"C19: Ti [piacere] gli spaghetti?"},{id:"C20",section:"C",group:"C4",type:"fill",prompt:"Sì, e mi ___ (piacere) anche cucinare.",ariaContext:"C20: mi [piacere] anche cucinare"},{id:"C21",section:"C",group:"C4",type:"fill",prompt:"Compriamo ___ (articolo partitivo) spinaci?",ariaContext:"C21: Compriamo [articolo partitivo] spinaci?"},{id:"C22",section:"C",group:"C4",type:"fill",prompt:"È il ___ (possessivo di lui) compleanno.",ariaContext:"C22: È il [possessivo di lui] compleanno"},{id:"C23",section:"C",group:"C4",type:"fill",prompt:"___ (Quanto / Quanta / Quanti / Quante) mele prendiamo?",ariaContext:"C23: [Quanto/Quanta/Quanti/Quante] mele prendiamo?"},{id:"C24",section:"C",group:"C4",type:"fill",prompt:"Le mele costano poco e sono molto ___ (buono).",ariaContext:"C24: sono molto [buono]"},{id:"C25",section:"C",group:"C5",type:"choice",prompt:"In questa piazza ___ due bar.",options:[{id:"ce",label:"A",text:"c'è"},{id:"ci_sono",label:"B",text:"ci sono"},{id:"e",label:"C",text:"è"}]},{id:"C26",section:"C",group:"C5",type:"choice",prompt:"Prendo il caffè e ___ bevo senza zucchero.",options:[{id:"lo",label:"A",text:"lo"},{id:"la",label:"B",text:"la"},{id:"le",label:"C",text:"le"}]},{id:"C27",section:"C",group:"C5",type:"fill",prompt:"Hai mal di gola? Non ___ (fumare, imperativo negativo tu)!"},{id:"C28",section:"C",group:"C6",type:"fill",prompt:"Ieri noi ___ (mangiare, passato prossimo) al ristorante."},{id:"C29",section:"C",group:"C6",type:"fill",prompt:"Ieri Sara ___ (fare, passato prossimo) una torta."},{id:"C30",section:"C",group:"C6",type:"fill",prompt:"In questo momento Marco ___ (leggere, stare + gerundio) un libro."}],R=["panetteria","ombrello","dentista","bicicletta","nonno","farmacia","stazione"],D=R.map(r=>({id:r,label:r,text:r})),lt={groupId:"D2",title:"D2 — Completa il testo con le parole del riquadro",instructions:"Usa ogni parola al massimo una volta. Ci sono due parole in più.",lines:[[{text:"Oggi piove, quindi prendo l'"},{itemId:"D06"},{text:". Prima vado in "},{itemId:"D07"},{text:" a comprare il pane. Poi vado dal "},{itemId:"D08"},{text:" perché ho mal di denti. Nel pomeriggio visito il padre di mia madre, cioè mio "},{itemId:"D09"},{text:". Domani, se c'è il sole, vado all'università in "},{itemId:"D10"},{text:"."}]]},k=[{id:"D01",section:"D",group:"D1",type:"choice",prompt:"«Buongiorno, come sta?» — «___»",options:[{id:"A",label:"A",text:"Molto bene, grazie. E Lei?"},{id:"B",label:"B",text:"Ho vent'anni."},{id:"C",label:"C",text:"Sono le nove."}]},{id:"D02",section:"D",group:"D1",type:"choice",prompt:"«Scusi, dov'è la stazione?» — «___»",options:[{id:"A",label:"A",text:"Costa cinque euro."},{id:"B",label:"B",text:"Vada dritto, poi giri a destra."},{id:"C",label:"C",text:"Una bottiglia d'acqua."}]},{id:"D03",section:"D",group:"D1",type:"choice",prompt:"«Vuoi venire a cena con noi?» — «___»",options:[{id:"A",label:"A",text:"Sono tedesco."},{id:"B",label:"B",text:"Due chili, grazie."},{id:"C",label:"C",text:"Volentieri! A che ora?"}]},{id:"D04",section:"D",group:"D1",type:"choice",prompt:"«Abbiamo finito di mangiare.» — «___»",options:[{id:"A",label:"A",text:"Il conto, per favore."},{id:"B",label:"B",text:"Un biglietto, per favore."},{id:"C",label:"C",text:"Dov'è la fermata?"}]},{id:"D05",section:"D",group:"D1",type:"choice",prompt:"«È il mio compleanno!» — «___»",options:[{id:"A",label:"A",text:"Buon viaggio!"},{id:"B",label:"B",text:"Tanti auguri!"},{id:"C",label:"C",text:"Buon appetito!"}]},{id:"D06",section:"D",group:"D2",type:"match",prompt:"Oggi piove, quindi prendo l'___.",options:D,ariaContext:"D06: prendo l'[parola]"},{id:"D07",section:"D",group:"D2",type:"match",prompt:"Prima vado in ___ a comprare il pane.",options:D,ariaContext:"D07: vado in [parola] a comprare il pane"},{id:"D08",section:"D",group:"D2",type:"match",prompt:"Poi vado dal ___ perché ho mal di denti.",options:D,ariaContext:"D08: vado dal [parola] perché ho mal di denti"},{id:"D09",section:"D",group:"D2",type:"match",prompt:"Nel pomeriggio visito il padre di mia madre, cioè mio ___.",options:D,ariaContext:"D09: cioè mio [parola]"},{id:"D10",section:"D",group:"D2",type:"match",prompt:"Domani, se c'è il sole, vado all'università in ___.",options:D,ariaContext:"D10: vado all'università in [parola]"}],X=[...E,...y,...v,...k],w=[{id:"E1",title:"E1 — Descrivi l'immagine (20–40 parole)",instructions:"Guarda l'immagine e descrivi la situazione. Scrivi dove sono le persone, che cosa fanno e che cosa c'è sul tavolo. Scrivi 20–40 parole.",minWords:20,maxWords:40,hasImage:!0,altTaskPrompt:"Alternativa accessibile (senza immagine): immagina due amici o studenti seduti al tavolo di un bar all’aperto. Scrivi dove sono, che cosa fa ciascuna persona (per esempio leggere, usare il telefono, parlare) e che cosa ordinano o hanno sul tavolo. Scrivi 20–40 parole."},{id:"E2",title:"E2 — Un messaggio a un amico (15–30 parole)",instructions:"Scrivi un messaggio a un amico italiano. Invitalo a mangiare una pizza, indica il giorno, l'ora e il luogo dell'incontro. Scrivi 15–30 parole.",minWords:15,maxWords:30,hasImage:!1}],F={E1:[{id:"completion",label:"Task completion (E1)",maxPoints:4,description:"Setting (1 pt), people & actions (up to 2 pts), table contents (1 pt)."},{id:"grammar",label:"Grammar",maxPoints:3,description:"3 = mostly accurate A1 forms; 2 = several errors but clear; 1 = frequent errors affecting meaning; 0 = no interpretable Italian."},{id:"vocabulary",label:"Vocabulary",maxPoints:2,description:"2 = suitable and understandable; 1 = limited or some wrong choices; 0 = cannot convey relevant information."},{id:"coherence",label:"Coherence and orthography",maxPoints:1,description:"1 = understandable sequence, reasonable spelling and length; 0 = substantially incomplete/disorganized or unintelligible."}],E2:[{id:"completion",label:"Task completion (E2)",maxPoints:4,description:"Invitation (1 pt), day (1 pt), time (1 pt), meeting place (1 pt)."},{id:"grammar",label:"Grammar",maxPoints:3,description:"3 = mostly accurate A1 forms; 2 = several errors but clear; 1 = frequent errors affecting meaning; 0 = no interpretable Italian."},{id:"vocabulary",label:"Vocabulary",maxPoints:2,description:"2 = suitable and understandable; 1 = limited or some wrong choices; 0 = cannot convey relevant information."},{id:"coherence",label:"Coherence and orthography",maxPoints:1,description:"1 = understandable sequence, reasonable spelling and length; 0 = substantially incomplete/disorganized or unintelligible."}]},S=[{id:"X01",section:"X",group:"U7",type:"fill",prompt:"Ieri Anna ___ (andare, passato prossimo) a Verona."},{id:"X02",section:"X",group:"U7",type:"fill",prompt:"Marco e Luca ___ (alzarsi, passato prossimo) presto."},{id:"X03",section:"X",group:"U7",type:"fill",prompt:"Noi non ___ (vedere, passato prossimo) il film."},{id:"X04",section:"X",group:"U7",type:"fill",prompt:"Possessivo di io: Queste sono le ___ chiavi."},{id:"X05",section:"X",group:"U7",type:"fill",prompt:"Possessivo di tu: Dove sono i ___ libri?"},{id:"X06",section:"X",group:"U7",type:"fill",prompt:"Possessivo di noi: Questa è la ___ casa."},{id:"X07",section:"X",group:"U7",type:"fill",prompt:"Possessivo di voi: Dove sono le ___ borse?"},{id:"X08",section:"X",group:"U7",type:"fill",prompt:"Possessivo di loro: Questi sono i ___ biglietti."},{id:"X09",section:"X",group:"U7",type:"choice",prompt:"Compro le mele e ___ mangio.",options:[{id:"li",label:"A",text:"li"},{id:"la",label:"B",text:"la"},{id:"le",label:"C",text:"le"}]},{id:"X10",section:"X",group:"U7",type:"choice",prompt:"Non sono ___ stato in Sicilia.",options:[{id:"gia",label:"A",text:"già"},{id:"mai",label:"B",text:"mai"},{id:"sempre",label:"C",text:"sempre"}]},{id:"X11",section:"X",group:"U7",type:"choice",prompt:"In quale stanza dormi?",options:[{id:"cucina",label:"A",text:"in cucina"},{id:"camera",label:"B",text:"in camera da letto"},{id:"bagno",label:"C",text:"in bagno"}]},{id:"X12",section:"X",group:"U7",type:"choice",prompt:"Ho comprato due libri. ___ leggo domani.",options:[{id:"Li",label:"A",text:"Li"},{id:"Le",label:"B",text:"Le"},{id:"Lo",label:"C",text:"Lo"}]}],K=[{id:"G01",promptBefore:"Voi ",promptAfter:" (prendere) l'autobus ogni giorno.",acceptedAnswers:["prendete"],displayAnswer:"prendete"},{id:"G02",promptBefore:"Loro ",promptAfter:" (dormire) otto ore.",acceptedAnswers:["dormono"],displayAnswer:"dormono"},{id:"G03",promptBefore:"Voi ",promptAfter:" (fare) sport?",acceptedAnswers:["fate"],displayAnswer:"fate"},{id:"G04",promptBefore:"Io ",promptAfter:" (dovere) studiare.",acceptedAnswers:["devo"],displayAnswer:"devo"},{id:"G05",promptBefore:"Vado a Roma ",promptAfter:" treno.",acceptedAnswers:["in"],displayAnswer:"in"},{id:"G06",promptBefore:"",promptAfter:" libro qui è mio. (questo/quello)",acceptedAnswers:["questo"],displayAnswer:"Questo"},{id:"G07",promptBefore:"Guarda ",promptAfter:" zaino laggiù! (questo/quello, accordo)",acceptedAnswers:["quello"],displayAnswer:"quello"},{id:"G08",promptBefore:"La stazione ",promptAfter:" vicino al centro. (è/c'è)",acceptedAnswers:["è"],displayAnswer:"è"},{id:"G09",promptBefore:"La pasta è molto ",promptAfter:". (buono/bene, accordo)",acceptedAnswers:["buona"],displayAnswer:"buona"},{id:"G10",promptBefore:"Parli italiano molto ",promptAfter:". (buono/bene)",acceptedAnswers:["bene"],displayAnswer:"bene"},{id:"G11",promptBefore:"Marco, ",promptAfter:" (bere, imperativo tu) molta acqua!",acceptedAnswers:["bevi"],displayAnswer:"bevi"},{id:"G12",promptBefore:"Ragazzi, ",promptAfter:" (girare, imperativo voi) a destra!",acceptedAnswers:["girate"],displayAnswer:"girate"},{id:"G13",promptBefore:"",promptAfter:" (andare, imperativo noi) al cinema!",acceptedAnswers:["andiamo"],displayAnswer:"andiamo"},{id:"G14",promptBefore:"È il libro ",promptAfter:" studente. (di + articolo)",acceptedAnswers:["dello"],displayAnswer:"dello"},{id:"G15",promptBefore:"Vorrei ",promptAfter:" acqua. (articolo partitivo)",acceptedAnswers:["dell'"],displayAnswer:"dell'"},{id:"G16",promptBefore:"Lavoro qui ",promptAfter:" due mesi.",acceptedAnswers:["da"],displayAnswer:"da"},{id:"G17",promptBefore:"Quanto fa caldo! Oggi c'è ",promptAfter:". (il sole/la neve)",acceptedAnswers:["il sole"],displayAnswer:"il sole"},{id:"G18",promptBefore:"Sono le otto meno un quarto. (scrivi HH:MM) ",promptAfter:"",acceptedAnswers:["07:45"],displayAnswer:"07:45"},{id:"G19",promptBefore:"Il padre di mio padre è mio ",promptAfter:".",acceptedAnswers:["nonno"],displayAnswer:"nonno"},{id:"G20",promptBefore:"Vai spesso in palestra? — Sì, ci vado ",promptAfter:" giorno. (ogni/mai)",acceptedAnswers:["ogni"],displayAnswer:"ogni"}],T=[{id:"O1",title:"Prova O1 — Presentazione personale",durationHint:"1–2 min",prompt:"Come ti chiami? Di dove sei? Quanti anni hai? Che cosa studi? Dove abiti?"},{id:"O2",title:"Prova O2 — Routine e tempo libero",durationHint:"1–2 min",prompt:"A che ora ti svegli? Che cosa fai normalmente la mattina? Che cosa ti piace fare nel tempo libero?"},{id:"O3",title:"Prova O3 — Descrizione dell'immagine",durationHint:"1–2 min",prompt:"Descrivi l'immagine. Dove sono le persone? Che cosa fanno?",hasImage:!0},{id:"O4",title:"Prova O4 — Gioco di ruolo al bar",durationHint:"1–2 min",prompt:"Sei al bar. Ordina da mangiare e da bere, chiedi il prezzo e saluta.",partnerCue:"Certo. Altro? Sono quattro euro."},{id:"O5",title:"Prova O5 — Passato recente e invito",durationHint:"1–2 min",prompt:"Che cosa hai fatto ieri? Invita un amico a fare qualcosa domani. Proponi un orario e un luogo."}],O=[{id:"fulfillment",label:"Task fulfillment",maxPoints:4,description:"Addresses all parts of the prompts clearly at A1 level."},{id:"intelligibility",label:"Intelligibility & pronunciation",maxPoints:2,description:"Comprehensible pronunciation, stress and pacing (requires human/partner evaluation)."},{id:"grammar",label:"Grammar",maxPoints:2,description:"Appropriate control of core A1 structures (presente, passato prossimo, agreement)."},{id:"vocabulary",label:"Vocabulary",maxPoints:2,description:"Adequate everyday A1 vocabulary for introductions, routine, café and invitations."}];var ct={A01:{id:"A01",correctOptionId:"B",displayAnswer:"B — Sabato mattina",feedback:"Paolo dice «Sabato mattina».",unitTags:["U3","Ascolto"]},A02:{id:"A02",correctOptionId:"A",displayAnswer:"A — Con sua sorella",feedback:"Dice «vado con mia sorella».",unitTags:["U4","Ascolto"]},A03:{id:"A03",correctOptionId:"C",displayAnswer:"C — Mezzo chilo",feedback:"Un chilo di mele, mezzo chilo di pomodori.",unitTags:["U4","Ascolto"]},A04:{id:"A04",correctOptionId:"A",displayAnswer:"A — Alle dodici e mezza",feedback:"Dodici e mezza = 12:30.",unitTags:["U3","Ascolto"]},A05:{id:"A05",correctOptionId:"B",displayAnswer:"B — Studiare",feedback:"Deve studiare per un esame.",unitTags:["U3","Ascolto"]},A06:{id:"A06",correctOptionId:"B",displayAnswer:"B — A Venezia",feedback:"Chiede un biglietto per Venezia.",unitTags:["U5","Ascolto"]},A07:{id:"A07",correctOptionId:"C",displayAnswer:"C — Andata e ritorno",feedback:"Chiede andata e ritorno.",unitTags:["U5","Ascolto"]},A08:{id:"A08",correctOptionId:"A",displayAnswer:"A — 10:20",feedback:"Dieci e venti; le undici sono l'arrivo nella versione lunga.",unitTags:["U3","U5","Ascolto"]},A09:{id:"A09",correctOptionId:"B",displayAnswer:"B — Binario 4",feedback:"Binario quattro.",unitTags:["U5","Ascolto"]},A10:{id:"A10",correctOptionId:"C",displayAnswer:"C — 12 euro",feedback:"Dodici euro.",unitTags:["U4","U5","Ascolto"]},A11:{id:"A11",correctOptionId:"A",displayAnswer:"A — Vicino alla mensa",feedback:"È vicino alla mensa.",unitTags:["U2","Ascolto"]},A12:{id:"A12",correctOptionId:"B",displayAnswer:"B — 2,50 €",feedback:"1,50 + 1 = 2,50.",unitTags:["U4","U5","Ascolto"]},A13:{id:"A13",correctOptionId:"C",displayAnswer:"C — Deve studiare",feedback:"Ha un esame domani.",unitTags:["U3","Ascolto"]},A14:{id:"A14",correctOptionId:"falso",displayAnswer:"Falso",feedback:"È alle quindici, non alle quattordici.",unitTags:["U3","Ascolto"]},A15:{id:"A15",correctOptionId:"vero",displayAnswer:"Vero",feedback:"Luca dice che ha mal di schiena.",unitTags:["U6","Ascolto"]},A16:{id:"A16",correctOptionId:"vero",displayAnswer:"Vero",feedback:"Ha bisogno della camera da gennaio.",unitTags:["U2","U5","Ascolto"]},B01:{id:"B01",correctOptionId:"B",displayAnswer:"B — Da tre mesi",feedback:"Da tre mesi.",unitTags:["U1","Lettura"]},B02:{id:"B02",correctOptionId:"C",displayAnswer:"C — Con una studentessa italiana",feedback:"Vive con una studentessa italiana.",unitTags:["U1","U2","Lettura"]},B03:{id:"B03",correctOptionId:"C",displayAnswer:"C — In bicicletta",feedback:"In bicicletta.",unitTags:["U2","U5","Lettura"]},B04:{id:"B04",correctOptionId:"A",displayAnswer:"A — Alle dodici",feedback:"Dalle nove alle dodici.",unitTags:["U3","Lettura"]},B05:{id:"B05",correctOptionId:"B",displayAnswer:"B — Ha visitato Venezia",feedback:"Ha visitato Venezia e ha fatto foto.",unitTags:["U5","U6","Lettura"]},B06:{id:"B06",correctOptionId:"falso",displayAnswer:"Falso",feedback:"Domenica: chiuso.",unitTags:["U3","U4","Lettura"]},B07:{id:"B07",correctOptionId:"vero",displayAnswer:"Vero",feedback:"Due euro al chilo.",unitTags:["U4","Lettura"]},B08:{id:"B08",correctOptionId:"vero",displayAnswer:"Vero",feedback:"Sei e mezza di sera.",unitTags:["U3","Lettura"]},B09:{id:"B09",correctOptionId:"vero",displayAnswer:"Vero",feedback:"Luca lo chiede nel messaggio.",unitTags:["U3","U4","Lettura"]},B10:{id:"B10",correctOptionId:"falso",displayAnswer:"Falso",feedback:"Sabato chiude alle tredici.",unitTags:["U3","Lettura"]},B11:{id:"B11",correctOptionId:"B",displayAnswer:"B",feedback:"Camera disponibile da febbraio.",unitTags:["U2","Lettura"]},B12:{id:"B12",correctOptionId:"C",displayAnswer:"C",feedback:"Cinema, venerdì alle 21.",unitTags:["U3","Lettura"]},B13:{id:"B13",correctOptionId:"D",displayAnswer:"D",feedback:"Mercato ogni mattina.",unitTags:["U4","Lettura"]},B14:{id:"B14",correctOptionId:"E",displayAnswer:"E",feedback:"Corso di cucina.",unitTags:["U4","Lettura"]},B15:{id:"B15",correctOptionId:"F",displayAnswer:"F",feedback:"Farmacia aperta domenica.",unitTags:["U6","Lettura"]},C01:{id:"C01",acceptedAnswers:["lo"],displayAnswer:"lo",feedback:"s + consonante.",unitTags:["U4"]},C02:{id:"C02",acceptedAnswers:["le"],displayAnswer:"le",feedback:"Femminile plurale.",unitTags:["U4"]},C03:{id:"C03",acceptedAnswers:["uno"],displayAnswer:"uno",feedback:"Davanti a z.",unitTags:["U4"]},C04:{id:"C04",acceptedAnswers:["un'"],displayAnswer:"un'",feedback:"Femminile davanti a vocale.",unitTags:["U2"]},C05:{id:"C05",acceptedAnswers:["le città italiane"],displayAnswer:"le città italiane",feedback:"Città invariabile, accordo.",unitTags:["U2"]},C06:{id:"C06",acceptedAnswers:["i ragazzi francesi"],displayAnswer:"i ragazzi francesi",feedback:"Accordo maschile plurale.",unitTags:["U2"]},C07:{id:"C07",acceptedAnswers:["sono"],displayAnswer:"sono",feedback:"Essere, io.",unitTags:["U1"]},C08:{id:"C08",acceptedAnswers:["ho"],displayAnswer:"ho",feedback:"Avere, io.",unitTags:["U1"]},C09:{id:"C09",acceptedAnswers:["mi sveglio"],displayAnswer:"mi sveglio",feedback:"Riflessivo, io.",unitTags:["U3"]},C10:{id:"C10",acceptedAnswers:["andiamo"],displayAnswer:"andiamo",feedback:"Andare, noi.",unitTags:["U3"]},C11:{id:"C11",acceptedAnswers:["studiamo"],displayAnswer:"studiamo",feedback:"-are, noi.",unitTags:["U3"]},C12:{id:"C12",acceptedAnswers:["finisce"],displayAnswer:"finisce",feedback:"-isc-, lei.",unitTags:["U3"]},C13:{id:"C13",acceptedAnswers:["escono"],displayAnswer:"escono",feedback:"Uscire, loro.",unitTags:["U3"]},C14:{id:"C14",acceptedAnswers:["volete"],displayAnswer:"volete",feedback:"Modale, voi.",unitTags:["U3"]},C15:{id:"C15",acceptedAnswers:["posso"],displayAnswer:"posso",feedback:"Modale, io.",unitTags:["U3"]},C16:{id:"C16",acceptedAnswers:["vieni"],displayAnswer:"vieni",feedback:"Irregolare, tu.",unitTags:["U3"]},C17:{id:"C17",acceptedAnswers:["alle"],displayAnswer:"alle",feedback:"A + le.",unitTags:["U3"]},C18:{id:"C18",acceptedAnswers:["al"],displayAnswer:"al",feedback:"A + il.",unitTags:["U4"]},C19:{id:"C19",acceptedAnswers:["piacciono"],displayAnswer:"piacciono",feedback:"Soggetto plurale.",unitTags:["U4"]},C20:{id:"C20",acceptedAnswers:["piace"],displayAnswer:"piace",feedback:"Con infinito.",unitTags:["U4"]},C21:{id:"C21",acceptedAnswers:["degli"],displayAnswer:"degli",feedback:"Di + gli.",unitTags:["U4"]},C22:{id:"C22",acceptedAnswers:["suo"],displayAnswer:"suo",feedback:"Possessivo concorda con compleanno.",unitTags:["U4"]},C23:{id:"C23",acceptedAnswers:["quante"],displayAnswer:"quante",feedback:"Femminile plurale.",unitTags:["U4"]},C24:{id:"C24",acceptedAnswers:["buone"],displayAnswer:"buone",feedback:"Accordo femminile plurale.",unitTags:["U4"]},C25:{id:"C25",correctOptionId:"ci_sono",displayAnswer:"ci sono",feedback:"Esistenza, plurale.",unitTags:["U2","U5"]},C26:{id:"C26",correctOptionId:"lo",displayAnswer:"lo",feedback:"Pronome diretto maschile singolare.",unitTags:["U5"]},C27:{id:"C27",acceptedAnswers:["fumare"],displayAnswer:"fumare",feedback:"Non + infinito.",unitTags:["U6"]},C28:{id:"C28",acceptedAnswers:["abbiamo mangiato"],displayAnswer:"abbiamo mangiato",feedback:"Avere + participio.",unitTags:["U5"]},C29:{id:"C29",acceptedAnswers:["ha fatto"],displayAnswer:"ha fatto",feedback:"Participio irregolare.",unitTags:["U6"]},C30:{id:"C30",acceptedAnswers:["sta leggendo"],displayAnswer:"sta leggendo",feedback:"Stare + gerundio.",unitTags:["U6"]},D01:{id:"D01",correctOptionId:"A",displayAnswer:"A — Molto bene, grazie. E Lei?",feedback:"Saluto formale.",unitTags:["U1"]},D02:{id:"D02",correctOptionId:"B",displayAnswer:"B — Vada dritto, poi giri a destra.",feedback:"Indicazione stradale.",unitTags:["U2","U5"]},D03:{id:"D03",correctOptionId:"C",displayAnswer:"C — Volentieri! A che ora?",feedback:"Accettare un invito.",unitTags:["U3"]},D04:{id:"D04",correctOptionId:"A",displayAnswer:"A — Il conto, per favore.",feedback:"Al ristorante.",unitTags:["U5"]},D05:{id:"D05",correctOptionId:"B",displayAnswer:"B — Tanti auguri!",feedback:"Auguri di compleanno.",unitTags:["U4"]},D06:{id:"D06",correctOptionId:"ombrello",displayAnswer:"ombrello",feedback:"Pioggia.",unitTags:["U6"]},D07:{id:"D07",correctOptionId:"panetteria",displayAnswer:"panetteria",feedback:"Compra il pane.",unitTags:["U4"]},D08:{id:"D08",correctOptionId:"dentista",displayAnswer:"dentista",feedback:"Mal di denti.",unitTags:["U6"]},D09:{id:"D09",correctOptionId:"nonno",displayAnswer:"nonno",feedback:"Padre della madre.",unitTags:["U4"]},D10:{id:"D10",correctOptionId:"bicicletta",displayAnswer:"bicicletta",feedback:"Mezzo di trasporto; «in bicicletta».",unitTags:["U2","U5"]},X01:{id:"X01",acceptedAnswers:["è andata"],displayAnswer:"è andata",feedback:"Essere + feminine singular participle.",unitTags:["U7"]},X02:{id:"X02",acceptedAnswers:["si sono alzati"],displayAnswer:"si sono alzati",feedback:"Reflexive past with essere.",unitTags:["U7"]},X03:{id:"X03",acceptedAnswers:["abbiamo visto"],displayAnswer:"abbiamo visto",feedback:"Irregular participle.",unitTags:["U7"]},X04:{id:"X04",acceptedAnswers:["mie"],displayAnswer:"mie",feedback:"Feminine plural possessive.",unitTags:["U4","U7"]},X05:{id:"X05",acceptedAnswers:["tuoi"],displayAnswer:"tuoi",feedback:"Masculine plural possessive.",unitTags:["U4","U7"]},X06:{id:"X06",acceptedAnswers:["nostra"],displayAnswer:"nostra",feedback:"Feminine singular possessive.",unitTags:["U4","U7"]},X07:{id:"X07",acceptedAnswers:["vostre"],displayAnswer:"vostre",feedback:"Feminine plural possessive.",unitTags:["U4","U7"]},X08:{id:"X08",acceptedAnswers:["loro"],displayAnswer:"loro",feedback:"Invariable possessive.",unitTags:["U4","U7"]},X09:{id:"X09",correctOptionId:"le",displayAnswer:"le",feedback:"Direct object feminine plural.",unitTags:["U5","U7"]},X10:{id:"X10",correctOptionId:"mai",displayAnswer:"mai",feedback:"Non … mai.",unitTags:["U7"]},X11:{id:"X11",correctOptionId:"camera",displayAnswer:"in camera da letto",feedback:"House vocabulary.",unitTags:["U2","U7"]},X12:{id:"X12",correctOptionId:"Li",displayAnswer:"Li",feedback:"Direct object masculine plural.",unitTags:["U5","U7"]}},L={E1:"Due persone sono al bar. La ragazza legge un libro e il ragazzo usa il telefono. Sul tavolo ci sono due caffè e un cornetto.",E2:"Ciao Marco! Vuoi mangiare una pizza con me sabato? Ci vediamo alle sette davanti alla stazione. Fammi sapere! A presto!"},dt=[{id:"ascolto_1",title:"Traccia 1 — Due amici",lines:[{speaker:"Paolo (M)",text:"Ciao Marta! Sabato mattina vado al mercato. Tu che programmi hai?"},{speaker:"Marta (F1)",text:"Ciao Paolo! Sabato lavoro. Vai al mercato da solo? Che cosa devi comprare?"},{speaker:"Paolo (M)",text:"No, vado con mia sorella. Dobbiamo comprare un chilo di mele e mezzo chilo di pomodori. Poi, alle dodici e mezza, mangiamo una pizza."},{speaker:"Marta (F1)",text:"Che bello! E nel pomeriggio andate al cinema insieme?"},{speaker:"Paolo (M)",text:"Io sì, ma mia sorella no. Deve studiare per un esame. Ci vediamo domenica!"}]},{id:"ascolto_2",title:"Traccia 2 — Alla stazione",lines:[{speaker:"Cliente (M)",text:"Buongiorno, vorrei un biglietto per Venezia, per favore."},{speaker:"Biglietteria (F2)",text:"Buongiorno! Vuole partire oggi o domani?"},{speaker:"Cliente (M)",text:"Oggi, per favore."},{speaker:"Biglietteria (F2)",text:"Solo andata o andata e ritorno?"},{speaker:"Cliente (M)",text:"Andata e ritorno, grazie. A che ora parte il prossimo treno?"},{speaker:"Biglietteria (F2)",text:"Il prossimo treno parte alle dieci e venti."},{speaker:"Cliente (M)",text:"E a che ora arriva a Venezia?"},{speaker:"Biglietteria (F2)",text:"Alle undici. Il treno parte dal binario quattro."},{speaker:"Cliente (M)",text:"Perfetto. Quanto costa il biglietto?"},{speaker:"Biglietteria (F2)",text:"Dodici euro. Paga in contanti o con la carta?"},{speaker:"Cliente (M)",text:"Con la carta, grazie."},{speaker:"Biglietteria (F2)",text:"Ecco il biglietto. Buon viaggio!"}]},{id:"ascolto_3",title:"Traccia 3 — Situazioni quotidiane",lines:[{situation:1,speaker:"Narratore",text:"Numero uno."},{situation:1,speaker:"Voce F1",text:"Scusa, sai dov'è la biblioteca?"},{situation:1,speaker:"Voce M",text:"Sì, è vicino alla mensa. Vai sempre dritto e poi gira a sinistra."},{situation:2,speaker:"Narratore",text:"Numero due."},{situation:2,speaker:"Voce M",text:"Buongiorno, vorrei un cappuccino e un cornetto."},{situation:2,speaker:"Voce F2",text:"Certo! Il cappuccino costa un euro e cinquanta e il cornetto un euro."},{situation:3,speaker:"Narratore",text:"Numero tre."},{situation:3,speaker:"Voce F1",text:"Vuoi venire al cinema stasera?"},{situation:3,speaker:"Voce M",text:"Mi dispiace, non posso. Domani ho un esame e devo studiare."},{situation:4,speaker:"Narratore",text:"Numero quattro."},{situation:4,speaker:"Voce F2",text:"Attenzione, studenti! Oggi la lezione di italiano è alle quindici, nell'aula dodici. La lezione non è alle quattordici."},{situation:5,speaker:"Narratore",text:"Numero cinque."},{situation:5,speaker:"Voce M",text:"Ciao, sono Luca. Ieri ho giocato a calcio con i miei amici. Oggi ho mal di schiena e resto a casa."},{situation:6,speaker:"Narratore",text:"Numero sei."},{situation:6,speaker:"Voce F1",text:"Cerco una camera singola a Padova, vicino all'università. Posso spendere quattrocento euro al mese. Ho bisogno della camera da gennaio."}]}];var J=`<svg viewBox="0 0 680 390" width="680" height="390" role="img" aria-labelledby="cafe-scene-title cafe-scene-desc" class="exam-scene-svg" xmlns="http://www.w3.org/2000/svg">
  <title id="cafe-scene-title">Illustrazione per la prova di descrizione</title>
  <desc id="cafe-scene-desc">Scena illustrata in stile editoriale per l'esercizio di descrizione: ambiente esterno con un tavolo, due persone sedute e alcuni oggetti sul tavolo.</desc>

  <!-- Sky & outdoor background -->
  <rect x="0" y="0" width="680" height="270" fill="#ECEAE2"/>
  <!-- Sidewalk / terrace paving -->
  <rect x="0" y="270" width="680" height="120" fill="#DCD7C9"/>
  <line x1="0" y1="270" x2="680" y2="270" stroke="#B7B09E" stroke-width="2"/>
  <line x1="0" y1="312" x2="680" y2="312" stroke="#CEC8B8" stroke-width="1"/>
  <line x1="0" y1="355" x2="680" y2="355" stroke="#CEC8B8" stroke-width="1"/>

  <!-- Cafe building facade (left & center) -->
  <rect x="34" y="54" width="430" height="216" fill="#F7F5EE" stroke="#9C9584" stroke-width="2"/>
  <!-- Arched cafe window -->
  <path d="M90 270 V142 A68 68 0 0 1 226 142 V270 Z" fill="#DFE7EC" stroke="#858E94" stroke-width="2"/>
  <line x1="158" y1="74" x2="158" y2="270" stroke="#858E94" stroke-width="2"/>
  <line x1="90" y1="172" x2="226" y2="172" stroke="#858E94" stroke-width="2"/>
  <!-- Cafe glass door -->
  <rect x="276" y="108" width="134" height="162" fill="#E4EAEF" stroke="#858E94" stroke-width="2"/>
  <line x1="343" y1="108" x2="343" y2="270" stroke="#858E94" stroke-width="2"/>
  <circle cx="333" cy="196" r="3.5" fill="#5D594F"/>
  <circle cx="353" cy="196" r="3.5" fill="#5D594F"/>

  <!-- Striped cafe awning (clearly signals outdoor cafe, no text) -->
  <g stroke="#5F4336" stroke-width="1.5">
    <polygon points="24,54 474,54 494,104 4,104" fill="#9B3B2E"/>
    <polygon points="80,54 136,54 140,104 72,104" fill="#F5EFE2"/>
    <polygon points="192,54 248,54 252,104 188,104" fill="#F5EFE2"/>
    <polygon points="304,54 360,54 366,104 302,104" fill="#F5EFE2"/>
    <polygon points="416,54 468,54 486,104 420,104" fill="#F5EFE2"/>
  </g>
  <!-- Awning scalloped edge -->
  <path d="M4 104 Q24 118 44 104 Q64 118 84 104 Q104 118 124 104 Q144 118 164 104 Q184 118 204 104 Q224 118 244 104 Q264 118 284 104 Q304 118 324 104 Q344 118 364 104 Q384 118 404 104 Q424 118 444 104 Q464 118 494 104" fill="none" stroke="#5F4336" stroke-width="2"/>

  <!-- Outdoor tree & planter on the right (outdoor setting) -->
  <rect x="556" y="218" width="66" height="52" rx="4" fill="#A66D4F" stroke="#5A3B2B" stroke-width="2"/>
  <rect x="550" y="210" width="78" height="12" rx="2" fill="#BA7E5E" stroke="#5A3B2B" stroke-width="2"/>
  <rect x="583" y="152" width="12" height="58" fill="#6F533E"/>
  <circle cx="589" cy="126" r="44" fill="#6C8A67" stroke="#455E41" stroke-width="2"/>
  <circle cx="562" cy="146" r="24" fill="#7C9A76" stroke="#455E41" stroke-width="1.5"/>
  <circle cx="614" cy="144" r="26" fill="#5D7B59" stroke="#455E41" stroke-width="1.5"/>

  <!-- Sun in upper right sky (outdoor cue) -->
  <circle cx="612" cy="48" r="20" fill="#E9C76B" stroke="#C4A042" stroke-width="1.5"/>

  <!-- Left chair -->
  <g stroke="#3F3C36" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M126 208 V352"/>
    <path d="M126 286 H208 V352"/>
    <path d="M142 286 L132 352"/>
    <path d="M196 286 L206 352"/>
    <rect x="122" y="278" width="90" height="10" rx="3" fill="#6B5E50" stroke="#3F3C36" stroke-width="2"/>
  </g>

  <!-- Right chair -->
  <g stroke="#3F3C36" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none">
    <path d="M554 208 V352"/>
    <path d="M554 286 H472 V352"/>
    <path d="M538 286 L548 352"/>
    <path d="M484 286 L474 352"/>
    <rect x="468" y="278" width="90" height="10" rx="3" fill="#6B5E50" stroke="#3F3C36" stroke-width="2"/>
  </g>

  <!-- LEFT PERSON: Woman student reading an open book -->
  <g id="person-left">
    <!-- Legs & shoes -->
    <path d="M168 286 L220 296 L232 346" stroke="#2D4356" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M158 288 L208 302 L212 348" stroke="#38536B" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <ellipse cx="238" cy="350" rx="14" ry="6" fill="#2B2A28"/>
    <ellipse cx="218" cy="352" rx="13" ry="6" fill="#3D3A36"/>
    <!-- Hair back -->
    <path d="M142 150 C128 168 132 214 146 226 L186 224 C194 202 194 166 182 150 Z" fill="#463125"/>
    <!-- Torso / sweater -->
    <path d="M144 214 C144 198 188 198 196 218 L202 284 H140 Z" fill="#2F6B60" stroke="#224D45" stroke-width="2"/>
    <!-- Neck & Head -->
    <rect x="160" y="182" width="14" height="18" rx="4" fill="#EAC1A4"/>
    <circle cx="168" cy="164" r="22" fill="#EAC1A4" stroke="#8C6348" stroke-width="1.8"/>
    <!-- Hair front / bangs -->
    <path d="M146 160 C148 138 186 136 190 158 C180 150 162 150 146 160 Z" fill="#463125"/>
    <!-- Eye looking down toward book -->
    <path d="M174 165 Q179 169 183 166" fill="none" stroke="#362820" stroke-width="2" stroke-linecap="round"/>
    <!-- Gentle smile -->
    <path d="M174 176 Q180 179 184 175" fill="none" stroke="#8C5B44" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Arms holding open book -->
    <path d="M164 216 L204 238 L228 228" stroke="#2F6B60" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <circle cx="228" cy="228" r="7" fill="#EAC1A4" stroke="#8C6348" stroke-width="1.5"/>
    <!-- Open book (distinctly visible above table edge) -->
    <g transform="translate(216, 188) rotate(-8)">
      <!-- Left cover & page -->
      <path d="M0 10 L26 2 L28 42 L2 48 Z" fill="#FAF8F2" stroke="#3A4A58" stroke-width="2"/>
      <!-- Right cover & page -->
      <path d="M26 2 L54 12 L52 50 L28 42 Z" fill="#FFFDF8" stroke="#3A4A58" stroke-width="2"/>
      <!-- Book spine & blue outer jacket -->
      <path d="M-2 12 L26 4 L56 14 L54 52 L28 44 L0 50 Z" fill="none" stroke="#2E547A" stroke-width="2.5"/>
      <!-- Printed page lines (no real words) -->
      <line x1="6" y1="16" x2="21" y2="11" stroke="#9AA3AB" stroke-width="1.5"/>
      <line x1="6" y1="23" x2="21" y2="18" stroke="#9AA3AB" stroke-width="1.5"/>
      <line x1="6" y1="30" x2="21" y2="25" stroke="#9AA3AB" stroke-width="1.5"/>
      <line x1="33" y1="13" x2="48" y2="18" stroke="#9AA3AB" stroke-width="1.5"/>
      <line x1="33" y1="20" x2="48" y2="25" stroke="#9AA3AB" stroke-width="1.5"/>
      <line x1="33" y1="27" x2="48" y2="32" stroke="#9AA3AB" stroke-width="1.5"/>
    </g>
    <!-- Second hand stabilizing book -->
    <circle cx="250" cy="222" r="6.5" fill="#EAC1A4" stroke="#8C6348" stroke-width="1.5"/>
  </g>

  <!-- RIGHT PERSON: Man student using a smartphone -->
  <g id="person-right">
    <!-- Legs & shoes -->
    <path d="M512 286 L462 296 L450 346" stroke="#3E4348" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <path d="M522 288 L472 304 L468 348" stroke="#4D5359" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <ellipse cx="444" cy="350" rx="14" ry="6" fill="#2A2927"/>
    <ellipse cx="464" cy="352" rx="13" ry="6" fill="#3C3B38"/>
    <!-- Torso / shirt -->
    <path d="M484 218 C492 198 536 198 536 214 L540 284 H478 Z" fill="#3D5A80" stroke="#283D58" stroke-width="2"/>
    <!-- Neck & Head -->
    <rect x="504" y="182" width="14" height="18" rx="4" fill="#E3B697"/>
    <circle cx="510" cy="164" r="22" fill="#E3B697" stroke="#845C42" stroke-width="1.8"/>
    <!-- Short dark hair -->
    <path d="M488 158 C490 137 528 136 534 156 C534 164 530 172 526 174 C526 162 522 152 508 152 C498 152 492 156 488 158 Z" fill="#2E2622"/>
    <!-- Eye looking down at phone -->
    <path d="M495 166 Q500 170 504 166" fill="none" stroke="#2C221D" stroke-width="2" stroke-linecap="round"/>
    <!-- Neutral attentive mouth -->
    <path d="M495 176 Q500 178 505 176" fill="none" stroke="#7E523B" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Arms holding smartphone -->
    <path d="M514 216 L474 238 L448 222" stroke="#3D5A80" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    <!-- Smartphone held in hands, clearly visible screen glow -->
    <g transform="translate(426, 186) rotate(12)">
      <rect x="0" y="0" width="22" height="38" rx="4" fill="#22262C" stroke="#111317" stroke-width="1.8"/>
      <rect x="3" y="4" width="16" height="29" rx="1.5" fill="#CFE7F5"/>
      <!-- Subtle screen lines -->
      <line x1="6" y1="10" x2="16" y2="10" stroke="#7AA2BC" stroke-width="1.6"/>
      <line x1="6" y1="16" x2="14" y2="16" stroke="#7AA2BC" stroke-width="1.6"/>
      <line x1="6" y1="22" x2="16" y2="22" stroke="#7AA2BC" stroke-width="1.6"/>
    </g>
    <!-- Hands gripping smartphone -->
    <circle cx="445" cy="222" r="7" fill="#E3B697" stroke="#845C42" stroke-width="1.5"/>
    <circle cx="430" cy="214" r="6" fill="#E3B697" stroke="#845C42" stroke-width="1.5"/>
  </g>

  <!-- CAFE TABLE (center foreground) -->
  <g id="cafe-table">
    <!-- Pedestal leg & base -->
    <rect x="334" y="264" width="12" height="86" fill="#3F3C36"/>
    <path d="M294 352 Q340 342 386 352" fill="none" stroke="#3F3C36" stroke-width="7" stroke-linecap="round"/>
    <!-- Tabletop -->
    <rect x="218" y="252" width="244" height="14" rx="4" fill="#F4F1E8" stroke="#4D483F" stroke-width="2.2"/>
    <rect x="224" y="266" width="232" height="5" fill="#C9C2B2"/>
  </g>

  <!-- ITEMS ON TABLE: Two cups (left & right) + one croissant on a plate (center) -->
  <g id="table-items">
    <!-- Cup 1 (left) -->
    <ellipse cx="272" cy="252" rx="22" ry="4" fill="#FFFFFF" stroke="#57534B" stroke-width="1.8"/>
    <path d="M258 232 H286 L283 250 H261 Z" fill="#FFFFFF" stroke="#57534B" stroke-width="2" stroke-linejoin="round"/>
    <path d="M286 236 C294 236 294 246 284 246" fill="none" stroke="#57534B" stroke-width="2"/>
    <!-- Subtle steam above cup 1 -->
    <path d="M267 226 Q264 220 268 214" fill="none" stroke="#9B968A" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M276 225 Q279 219 275 213" fill="none" stroke="#9B968A" stroke-width="1.5" stroke-linecap="round"/>

    <!-- Plate & Croissant (center) -->
    <ellipse cx="342" cy="251" rx="34" ry="5.5" fill="#FFFFFF" stroke="#57534B" stroke-width="1.8"/>
    <!-- Distinct curved croissant shape -->
    <path d="M316 246 C318 232 332 225 342 225 C352 225 366 232 368 246 C363 249 356 247 353 244 C347 247 337 247 331 244 C328 247 321 249 316 246 Z" fill="#D59445" stroke="#7A4C1A" stroke-width="2" stroke-linejoin="round"/>
    <!-- Croissant segment creases -->
    <path d="M333 227 Q331 236 333 244" fill="none" stroke="#8C5820" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M351 227 Q353 236 351 244" fill="none" stroke="#8C5820" stroke-width="1.8" stroke-linecap="round"/>
    <path d="M342 226 V245" fill="none" stroke="#A66B2A" stroke-width="1.4" stroke-linecap="round"/>

    <!-- Cup 2 (right) -->
    <ellipse cx="412" cy="252" rx="22" ry="4" fill="#FFFFFF" stroke="#57534B" stroke-width="1.8"/>
    <path d="M398 232 H426 L423 250 H401 Z" fill="#FFFFFF" stroke="#57534B" stroke-width="2" stroke-linejoin="round"/>
    <path d="M398 236 C390 236 390 246 400 246" fill="none" stroke="#57534B" stroke-width="2"/>
    <!-- Subtle steam above cup 2 -->
    <path d="M408 226 Q405 220 409 214" fill="none" stroke="#9B968A" stroke-width="1.5" stroke-linecap="round"/>
    <path d="M417 225 Q420 219 416 213" fill="none" stroke="#9B968A" stroke-width="1.5" stroke-linecap="round"/>
  </g>
</svg>`;var j=class{elements=new Map;sources=new Map;health=new Map;runtime=new Map;activeTimer=null;activeTrackId=null;mode="exam";onChange;onPassCompleted;constructor(t,e,i,a){this.mode=e,this.onChange=i,this.onPassCompleted=a;for(let o of g){let s=window.__EMBEDDED_AUDIO__?.[o.id],n=s??`./assets/audio/${o.filename}`,c=s?"embedded":"local";this.sources.set(o.id,{url:n,kind:c}),this.health.set(o.id,{id:o.id,filename:o.filename,sourceKind:c,status:"checking",duration:null});let d=t[o.id]??0;this.runtime.set(o.id,{id:o.id,phase:e==="exam"&&d>=2?"completed":"idle",phaseSecondsLeft:0,currentTime:0,duration:0,completedPasses:d,errorMessage:null}),this.createAudioElement(o,n)}}createAudioElement(t,e){let i=this.elements.get(t.id);i&&(i.pause(),i.removeAttribute("src"),i.load());let a=new Audio;return a.preload="metadata",a.src=e,a.addEventListener("loadedmetadata",()=>{let o=Number.isFinite(a.duration)?a.duration:0;if(o>0){let s=this.health.get(t.id);s.status="ready",s.duration=o,s.errorMessage=void 0;let n=this.runtime.get(t.id);n.duration=o}else{let s=this.health.get(t.id);s.status="error",s.errorMessage="Durata audio non valida."}this.onChange()}),a.addEventListener("timeupdate",()=>{let o=this.runtime.get(t.id);o.currentTime=a.currentTime,Number.isFinite(a.duration)&&a.duration>0&&(o.duration=a.duration),this.onChange()}),a.addEventListener("ended",()=>{let o=this.runtime.get(t.id);o.phase==="playing"&&(o.currentTime=o.duration,o.completedPasses+=1,this.onPassCompleted(t.id,o.completedPasses),this.mode==="exam"?o.completedPasses===1?this.startCountdown(t.id,"pause_between",t.pauseSeconds,()=>{this.playPass(t.id)}):o.completedPasses>=2&&this.startCountdown(t.id,"checking",t.checkSeconds,()=>{let s=this.runtime.get(t.id);s.phase="completed",s.phaseSecondsLeft=0,this.activeTrackId=null,this.onChange()}):(o.phase="idle",o.currentTime=0,this.activeTrackId=null),this.onChange())}),a.addEventListener("error",()=>{let o=this.health.get(t.id),s=this.runtime.get(t.id),n="Impossibile riprodurre la traccia audio. Riprova o carica un file MP3 locale.";o.status==="checking"&&(o.status="error",o.errorMessage=n),s.phase==="playing"&&(s.phase="error",s.errorMessage=n,this.clearTimer()),this.onChange()}),this.elements.set(t.id,a),a.load(),a}setMode(t,e){this.stopAll(),this.mode=t;for(let i of g){let a=this.runtime.get(i.id);a.completedPasses=e[i.id]??0,a.phase=t==="exam"&&a.completedPasses>=2?"completed":"idle",a.phaseSecondsLeft=0,a.currentTime=0,a.errorMessage=null}this.onChange()}getHealth(){return g.map(t=>({...this.health.get(t.id)}))}allAudioReady(){return g.every(t=>this.health.get(t.id)?.status==="ready")}getRuntime(t){return{...this.runtime.get(t)}}getAudioElement(t){return this.elements.get(t)}async importLocalFile(t,e){let i=g.find(c=>c.id===t);if(!i)throw new Error(`Unknown track ${t}`);this.stopAll();let a=this.sources.get(t);a?.objectUrl&&URL.revokeObjectURL(a.objectUrl);let o=URL.createObjectURL(e);this.sources.set(t,{url:o,kind:"imported",objectUrl:o}),this.health.set(t,{id:t,filename:e.name,sourceKind:"imported",status:"checking",duration:null});let s=this.runtime.get(t);s.errorMessage=null,s.phase==="error"&&(s.phase="idle");let n=this.createAudioElement(i,o);return await new Promise(c=>{let d=()=>c();n.addEventListener("loadedmetadata",d,{once:!0}),n.addEventListener("error",d,{once:!0}),window.setTimeout(d,4e3)}),this.onChange(),{...this.health.get(t)}}startExamProtocol(t,e=!1){let i=g.find(o=>o.id===t);if(!i)return;let a=this.runtime.get(t);if(this.mode==="exam"&&a.completedPasses>=2){a.phase="completed",this.onChange();return}if(this.stopAll(t),a.errorMessage=null,this.mode==="study"||e||a.completedPasses>=1){this.playPass(t);return}this.startCountdown(t,"reading",i.readSeconds,()=>{this.playPass(t)})}skipCurrentCountdown(t){let e=this.runtime.get(t);this.activeTrackId===t&&(e.phase==="reading"||e.phase==="pause_between"?(this.clearTimer(),this.playPass(t)):e.phase==="checking"&&(this.clearTimer(),e.phase="completed",e.phaseSecondsLeft=0,this.activeTrackId=null,this.onChange()))}async retryPlayback(t){let e=this.runtime.get(t);e.errorMessage=null,await this.playPass(t)}pauseStudyPlayback(t){if(this.mode!=="study")return;let e=this.elements.get(t),i=this.runtime.get(t);e&&(e.paused?this.playPass(t,!1):(e.pause(),i.phase="idle",this.onChange()))}seekStudyPlayback(t,e){if(this.mode!=="study")return;let i=this.elements.get(t),a=this.runtime.get(t);!i||!Number.isFinite(i.duration)||i.duration<=0||(i.currentTime=Math.max(0,Math.min(i.duration,e)),a.currentTime=i.currentTime,this.onChange())}async playPass(t,e=!0){let i=this.elements.get(t),a=this.runtime.get(t);if(i){if(this.mode==="exam"&&a.completedPasses>=2){a.phase="completed",this.onChange();return}if(this.stopAll(t),this.activeTrackId=t,a.phase="playing",a.phaseSecondsLeft=0,a.errorMessage=null,e){try{i.currentTime=0}catch{}a.currentTime=0}this.onChange();try{await i.play()}catch{a.phase="error",a.errorMessage="Riproduzione bloccata o non riuscita. Premi «Riprova» per avviare questo ascolto (il tentativo non è stato conteggiato).",this.activeTrackId=null,this.onChange()}}}startCountdown(t,e,i,a){this.clearTimer(),this.activeTrackId=t;let o=this.runtime.get(t);o.phase=e,o.phaseSecondsLeft=i,this.onChange();let s=Date.now()+i*1e3;this.activeTimer=window.setInterval(()=>{let n=Math.max(0,Math.ceil((s-Date.now())/1e3));o.phaseSecondsLeft=n,n<=0?(this.clearTimer(),a()):this.onChange()},250)}clearTimer(){this.activeTimer!==null&&(window.clearInterval(this.activeTimer),this.activeTimer=null)}stopAll(t){this.clearTimer();for(let e of g){if(t&&e.id===t)continue;let i=this.elements.get(e.id),a=this.runtime.get(e.id);i&&!i.paused&&i.pause(),(a.phase==="playing"||a.phase==="reading"||a.phase==="pause_between"||a.phase==="checking")&&(a.phase=this.mode==="exam"&&a.completedPasses>=2?"completed":"idle",a.phaseSecondsLeft=0)}t||(this.activeTrackId=null)}};function U(r){if(typeof r!="string")return"";let t=r.normalize("NFC");return t=t.replace(/[\u2018\u2019\u201B\u02BC\u2032`]/g,"'"),t=t.replace(/\s+/g," ").trim(),t=t.replace(/[.!?,;:]+$/g,"").trim(),t=t.replace(/\s*'\s*/g,"'"),t=t.toLocaleLowerCase("it-IT"),t}function I(r){let t=r.trim();return t?t.split(/\s+/).length:0}function h(r){let t=Math.round((r+Number.EPSILON)*10)/10;return Number.isInteger(t)?String(t):t.toFixed(1)}function b(r){let t=Math.round((r+Number.EPSILON)*10)/10;return`${Number.isInteger(t)?String(t):t.toFixed(1)}%`}function ut(r,t){let e=ct[r.id];if(!e)throw new Error(`Missing answer key entry for item ${r.id}`);let i=typeof t=="string"?t:"",a=i.trim().length===0,o=!1,s="(senza risposta)";if(r.type==="fill"){if(!a){s=i.trim();let n=U(i);o=(e.acceptedAnswers??[]).map(d=>U(d)).includes(n)}}else if(!a){let n=r.options?.find(c=>c.id===i);s=n?r.type==="choice"?`${n.label} — ${n.text}`:n.text:i,o=i===e.correctOptionId}return{id:r.id,section:r.section,group:r.group,prompt:r.prompt,candidateRaw:i,candidateDisplay:s,correctDisplay:e.displayAnswer,isBlank:a,isCorrect:o,feedback:e.feedback,unitTags:e.unitTags}}function pt(r,t,e){let i=I(t),a=i===0,o=F[r],s=o.every(c=>{let d=e[c.id];return typeof d=="number"&&Number.isInteger(d)&&d>=0&&d<=c.maxPoints}),n=s?o.reduce((c,d)=>c+e[d.id],0):null;return{id:r,text:t,wordCount:i,isBlank:a,status:s?"graded":"pending",score:n,maxPoints:10,rubric:e}}function q(r,t,e,i){let a=t.map(u=>ut(u,e[u.id])),o=a.filter(u=>u.isCorrect).length,s=a.filter(u=>u.isBlank).length,n=t.length-s,c=o/t.length*i,d=o/t.length*100;return{results:a,summary:{section:r,correctCount:o,totalItems:t.length,answeredCount:n,unansweredCount:s,rawPoints:c,maxPoints:i,percentage:d}}}function H(r){let t=q("A",E,r.answers,20),e=q("B",y,r.answers,20),i=q("C",v,r.answers,30),a=q("D",k,r.answers,10),o=t.summary.rawPoints+e.summary.rawPoints+i.summary.rawPoints+a.summary.rawPoints,s=o/80*100,n=pt("E1",r.writing.E1,r.writingRubric.E1),c=pt("E2",r.writing.E2,r.writingRubric.E2),d=(n.score??0)+(c.score??0),u=n.status==="graded"&&c.status==="graded",$=n.status==="graded"||c.status==="graded",C=o+d,f=u?o+d:null,_=f!==null?f/100*100:null;return{sections:{A:t.summary,B:e.summary,C:i.summary,D:a.summary},items:[...t.results,...e.results,...i.results,...a.results],objectivePoints:o,objectiveMax:80,objectivePercentage:s,writing:{E1:n,E2:c,gradedPoints:d,maxPoints:20,allGraded:u,anyGraded:$},provisionalTotal:C,completeTotal:f,completePercentage:_,readinessTarget:80,meetsReadinessTarget:f!==null?f>=80:null}}function V(r){let t=S.map(a=>ut(a,r[a.id])),e=t.filter(a=>a.isCorrect).length,i=t.filter(a=>a.isBlank).length;return{items:t,correctCount:e,totalItems:12,answeredCount:S.length-i,unansweredCount:i,percentage:e/S.length*100}}function G(r){let t=O.every(i=>{let a=r[i.id];return typeof a=="number"&&Number.isInteger(a)&&a>=0&&a<=i.maxPoints}),e=t?O.reduce((i,a)=>i+r[a.id],0):null;return{status:t?"graded":"pending",score:e,maxPoints:10,rubric:r}}function mt(r,t){let e=U(t);return e?r.acceptedAnswers.some(i=>U(i)===e):!1}function Z(r){let t=H(r),e=r.unit7.status==="submitted"?V(r.unit7.answers):null,i=r.oral.status!=="not_started"?G(r.oral.rubric):null,a=t.writing.allGraded?"graded":t.writing.anyGraded?"partial":"pending";return{reportVersion:1,exportedAt:new Date().toISOString(),examTitle:"UniPD CLA — Italiano A1 Bianco (Simulazione completa, Volentieri! A1)",contextNote:"Practice simulation aligned with Volentieri! A1 (Units 0-6 main exam, Unit 7 separate diagnostic). 80/100 is a practice readiness target, not an official pass mark.",attemptId:r.attemptId,mode:r.mode,status:r.status,startedAt:r.startedAt?new Date(r.startedAt).toISOString():null,submittedAt:r.submittedAt?new Date(r.submittedAt).toISOString():null,submissionReason:r.submissionReason,scores:{objectiveTotal:t.objectivePoints,objectiveDisplay:`${h(t.objectivePoints)} / 80`,objectiveMax:80,objectivePercentage:t.objectivePercentage,sections:{A:{correct:t.sections.A.correctCount,total:t.sections.A.totalItems,points:t.sections.A.rawPoints,displayPoints:`${h(t.sections.A.rawPoints)} / 20`,max:20,percentage:t.sections.A.percentage},B:{correct:t.sections.B.correctCount,total:t.sections.B.totalItems,points:t.sections.B.rawPoints,displayPoints:`${h(t.sections.B.rawPoints)} / 20`,max:20,percentage:t.sections.B.percentage},C:{correct:t.sections.C.correctCount,total:t.sections.C.totalItems,points:t.sections.C.rawPoints,displayPoints:`${h(t.sections.C.rawPoints)} / 30`,max:30,percentage:t.sections.C.percentage},D:{correct:t.sections.D.correctCount,total:t.sections.D.totalItems,points:t.sections.D.rawPoints,displayPoints:`${h(t.sections.D.rawPoints)} / 10`,max:10,percentage:t.sections.D.percentage}},writing:{status:a,gradedPoints:t.writing.gradedPoints,maxPoints:20,E1:{status:t.writing.E1.status,score:t.writing.E1.score,wordCount:t.writing.E1.wordCount,isBlank:t.writing.E1.isBlank,rubric:r.writingRubric.E1},E2:{status:t.writing.E2.status,score:t.writing.E2.score,wordCount:t.writing.E2.wordCount,isBlank:t.writing.E2.isBlank,rubric:r.writingRubric.E2}},provisionalTotal:t.provisionalTotal,provisionalDisplay:`${h(t.provisionalTotal)} / 100 (provisional)`,completeTotal:t.completeTotal,completeDisplay:t.completeTotal!==null?`${h(t.completeTotal)} / 100`:null,readinessBenchmark:80},objectiveItems:t.items,errors:t.items.filter(o=>!o.isCorrect).map(o=>({id:o.id,section:o.section,candidateDisplay:o.candidateDisplay,correctDisplay:o.correctDisplay,isBlank:o.isBlank,feedback:o.feedback,unitTags:o.unitTags})),writingResponses:{E1:{prompt:r.writing.E1AltUsed?w[0].altTaskPrompt??w[0].instructions:w[0].instructions,altTaskUsed:r.writing.E1AltUsed,text:r.writing.E1,wordCount:t.writing.E1.wordCount,modelAnswer:L.E1},E2:{prompt:w[1].instructions,text:r.writing.E2,wordCount:t.writing.E2.wordCount,modelAnswer:L.E2}},unit7Diagnostic:e?{status:r.unit7.status,score:e.correctCount,maxPoints:12,percentage:e.percentage,items:e.items.map(o=>({id:o.id,prompt:o.prompt,candidateDisplay:o.candidateDisplay,correctDisplay:o.correctDisplay,isBlank:o.isBlank,isCorrect:o.isCorrect,feedback:o.feedback,unitTags:o.unitTags}))}:null,oralPractice:i?{status:r.oral.status,score:i.score,maxPoints:10,notes:r.oral.notes,rubric:r.oral.rubric}:null}}function Y(r){let t=Z(r),e=[];if(e.push("===================================================================="),e.push("ITALIAN A1 BIANCO — PRACTICE EXAM ATTEMPT REPORT (UniPD CLA)"),e.push("===================================================================="),e.push(`Attempt ID:   ${t.attemptId}`),e.push(`Mode:         ${t.mode}`),e.push(`Started:      ${t.startedAt??"n/a"}`),e.push(`Submitted:    ${t.submittedAt??"n/a"} (${t.submissionReason??"n/a"})`),e.push(`Exported:     ${t.exportedAt}`),e.push(""),e.push("--- SCORE SUMMARY ---"),e.push(`Section A (Ascolto):                 ${t.scores.sections.A.displayPoints} (${t.scores.sections.A.correct}/${t.scores.sections.A.total}, ${b(t.scores.sections.A.percentage)})`),e.push(`Section B (Lettura):                 ${t.scores.sections.B.displayPoints} (${t.scores.sections.B.correct}/${t.scores.sections.B.total}, ${b(t.scores.sections.B.percentage)})`),e.push(`Section C (Grammatica):              ${t.scores.sections.C.displayPoints} (${t.scores.sections.C.correct}/${t.scores.sections.C.total}, ${b(t.scores.sections.C.percentage)})`),e.push(`Section D (Lessico e comunicazione): ${t.scores.sections.D.displayPoints} (${t.scores.sections.D.correct}/${t.scores.sections.D.total}, ${b(t.scores.sections.D.percentage)})`),e.push(`Objective Subtotal (A-D):            ${t.scores.objectiveDisplay} (${b(t.scores.objectivePercentage)})`),e.push(`Section E (Scrittura):               E1=${t.scores.writing.E1.score!==null?`${t.scores.writing.E1.score}/10`:"pending"}${t.scores.writing.E1.isBlank?" [blank]":""}, E2=${t.scores.writing.E2.score!==null?`${t.scores.writing.E2.score}/10`:"pending"}${t.scores.writing.E2.isBlank?" [blank]":""}`),t.scores.completeDisplay?e.push(`COMPLETE TOTAL:                      ${t.scores.completeDisplay} (Diagnostic readiness benchmark: 80/100)`):e.push(`PROVISIONAL TOTAL (writing pending): ${t.scores.provisionalDisplay} (Objective only: ${t.scores.objectiveDisplay})`),e.push(""),e.push("--- ERRORS & UNANSWERED ITEMS (OBJECTIVE A-D) ---"),t.errors.length===0)e.push("None — all 71 objective items answered correctly.");else for(let i of t.errors){let a=i.isBlank?"UNANSWERED":"INCORRECT";e.push(`[${i.id}] (${a}) Your answer: "${i.candidateDisplay}" | Correct: "${i.correctDisplay}" | ${i.feedback} [${i.unitTags.join(", ")}]`)}e.push(""),e.push("--- ALL OBJECTIVE ANSWERS (A01-D10) ---");for(let i of t.objectiveItems){let a=i.isCorrect?"OK":i.isBlank?"BLANK":"WRONG";e.push(`[${i.id}] ${a} | Candidate: "${i.candidateDisplay}" | Key: "${i.correctDisplay}" | ${i.feedback} (${i.unitTags.join(", ")})`)}if(e.push(""),e.push("--- SECTION E: WRITING RESPONSES (FOR GRADING) ---"),e.push(""),e.push(`E1 (${t.writingResponses.E1.wordCount} words${t.writingResponses.E1.altTaskUsed?", accessible alternate task":""}):`),e.push(`Prompt: ${t.writingResponses.E1.prompt}`),e.push("Candidate text:"),e.push(t.writingResponses.E1.text.trim()||"(no response written)"),e.push(`Rubric: completion=${t.scores.writing.E1.rubric.completion??"-"}/4, grammar=${t.scores.writing.E1.rubric.grammar??"-"}/3, vocabulary=${t.scores.writing.E1.rubric.vocabulary??"-"}/2, coherence=${t.scores.writing.E1.rubric.coherence??"-"}/1 | Total=${t.scores.writing.E1.score??"pending"}/10`),t.scores.writing.E1.rubric.notes.trim()&&e.push(`Grader notes: ${t.scores.writing.E1.rubric.notes.trim()}`),e.push(`Reference example (not the only valid response): ${t.writingResponses.E1.modelAnswer}`),e.push(""),e.push(`E2 (${t.writingResponses.E2.wordCount} words):`),e.push(`Prompt: ${t.writingResponses.E2.prompt}`),e.push("Candidate text:"),e.push(t.writingResponses.E2.text.trim()||"(no response written)"),e.push(`Rubric: completion=${t.scores.writing.E2.rubric.completion??"-"}/4, grammar=${t.scores.writing.E2.rubric.grammar??"-"}/3, vocabulary=${t.scores.writing.E2.rubric.vocabulary??"-"}/2, coherence=${t.scores.writing.E2.rubric.coherence??"-"}/1 | Total=${t.scores.writing.E2.score??"pending"}/10`),t.scores.writing.E2.rubric.notes.trim()&&e.push(`Grader notes: ${t.scores.writing.E2.rubric.notes.trim()}`),e.push(`Reference example (not the only valid response): ${t.writingResponses.E2.modelAnswer}`),e.push(""),t.unit7Diagnostic){e.push("--- SEPARATE UNIT 7 DIAGNOSTIC (DOES NOT AFFECT MAIN SCORE) ---"),e.push(`Score: ${t.unit7Diagnostic.score} / 12 (${b(t.unit7Diagnostic.percentage)})`);for(let i of t.unit7Diagnostic.items){let a=i.isCorrect?"OK":i.isBlank?"BLANK":"WRONG";e.push(`[${i.id}] ${a} | Candidate: "${i.candidateDisplay}" | Key: "${i.correctDisplay}" | ${i.feedback}`)}e.push("")}if(t.oralPractice){e.push("--- SEPARATE OPTIONAL ORAL PRACTICE (DOES NOT AFFECT MAIN SCORE) ---"),e.push(`Score: ${t.oralPractice.score!==null?`${t.oralPractice.score} / 10`:"pending"}`);for(let[i,a]of Object.entries(t.oralPractice.notes))a.trim()&&e.push(`[${i}] Notes: ${a.trim()}`);e.push("")}return e.join(`
`)}var gt="unipd_cla_a1_bianco_exam_v1";function Q(){return{completion:null,grammar:null,vocabulary:null,coherence:null,notes:""}}function ht(){return{fulfillment:null,intelligibility:null,grammar:null,vocabulary:null,notes:""}}function N(r="light"){return{schemaVersion:1,attemptId:`att_${Date.now().toString(36)}_${Math.random().toString(36).slice(2,7)}`,mode:"exam",status:"not_started",startedAt:null,deadlineAt:null,submittedAt:null,submissionReason:null,activeView:"setup",activeMainSection:"A",answers:{},flagged:{},writing:{E1:"",E2:"",E1AltUsed:!1},writingRubric:{E1:Q(),E2:Q()},audioPasses:{ascolto_1:{completedPasses:0,hasStarted:!1},ascolto_2:{completedPasses:0,hasStarted:!1},ascolto_3:{completedPasses:0,hasStarted:!1}},unit7:{status:"not_started",startedAt:null,deadlineAt:null,submittedAt:null,answers:{}},drill:{answers:{},checked:{}},oral:{status:"not_started",currentTaskIndex:0,startedAt:null,deadlineAt:null,submittedAt:null,noMicMode:!0,notes:{},rubric:ht()},theme:r}}function bt(){try{let r=window.localStorage.getItem(gt);if(!r)return N();let t=JSON.parse(r);if(!t||t.schemaVersion!==1)return N();let e=N(t.theme==="dark"?"dark":"light");return{...e,...t,schemaVersion:1,answers:{...e.answers,...t.answers??{}},flagged:{...e.flagged,...t.flagged??{}},writing:{...e.writing,...t.writing??{}},writingRubric:{E1:{...Q(),...t.writingRubric?.E1??{}},E2:{...Q(),...t.writingRubric?.E2??{}}},audioPasses:{ascolto_1:{completedPasses:t.audioPasses?.ascolto_1?.completedPasses??0,hasStarted:!!t.audioPasses?.ascolto_1?.hasStarted},ascolto_2:{completedPasses:t.audioPasses?.ascolto_2?.completedPasses??0,hasStarted:!!t.audioPasses?.ascolto_2?.hasStarted},ascolto_3:{completedPasses:t.audioPasses?.ascolto_3?.completedPasses??0,hasStarted:!!t.audioPasses?.ascolto_3?.hasStarted}},unit7:{...e.unit7,...t.unit7??{},answers:{...t.unit7?.answers??{}}},drill:{answers:{...t.drill?.answers??{}},checked:{...t.drill?.checked??{}}},oral:{...e.oral,...t.oral??{},notes:{...t.oral?.notes??{}},rubric:{...ht(),...t.oral?.rubric??{}}}}}catch{return N()}}function W(r){try{window.localStorage.setItem(gt,JSON.stringify(r))}catch{}}function vt(r){let t=N(r);return W(t),t}function m(r,t=18){return`<svg width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${r}</svg>`}var p={clock:()=>m('<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/>'),volume:()=>m('<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.8 5.2a9.5 9.5 0 0 1 0 13.6"/>'),play:()=>m('<polygon points="6 4 20 12 6 20 6 4"/>'),pause:()=>m('<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>'),flag:(r=!1)=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="${r?"currentColor":"none"}" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 21V4"/><path d="M4 5h12l-2 5 2 5H4"/></svg>`,check:()=>m('<polyline points="20 6 9 17 4 12"/>',16),x:()=>m('<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',16),alert:()=>m('<circle cx="12" cy="12" r="9"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>',16),sun:()=>m('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/>'),moon:()=>m('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>'),download:()=>m('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',16),upload:()=>m('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>',16),mic:()=>m('<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/>',16),micOff:()=>m('<line x1="2" y1="2" x2="22" y2="22"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12"/><path d="M15 9.34V5a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2"/><line x1="12" y1="19" x2="12" y2="22"/>',16),reset:()=>m('<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',16),copy:()=>m('<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',16),book:()=>m('<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',16),chevronRight:()=>m('<polyline points="9 18 15 12 9 6"/>',16),chevronLeft:()=>m('<polyline points="15 18 9 12 15 6"/>',16)};function l(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function B(r){let t=Math.max(0,Math.floor(r)),e=Math.floor(t/3600),i=Math.floor(t%3600/60),a=t%60;return e>0?`${String(e).padStart(2,"0")}:${String(i).padStart(2,"0")}:${String(a).padStart(2,"0")}`:`${String(i).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function it(r){if(!Number.isFinite(r)||r<0)return"0:00";let t=Math.floor(r),e=Math.floor(t/60),i=t%60;return`${e}:${String(i).padStart(2,"0")}`}var at=class{root;state;audio;modal=null;reviewFilter="all";timerHandle=null;copyToast="";llmStatus={E1:"",E2:""};llmEndpoint="http://127.0.0.1:11434/v1/chat/completions";llmModel="qwen2.5:7b-instruct";mediaRecorder=null;recordingTaskId=null;recordedChunks=[];oralRecordings={};oralError="";constructor(t){this.root=t,this.state=bt(),this.applyTheme();let e={ascolto_1:this.state.audioPasses.ascolto_1.completedPasses,ascolto_2:this.state.audioPasses.ascolto_2.completedPasses,ascolto_3:this.state.audioPasses.ascolto_3.completedPasses};this.audio=new j(e,this.state.mode,()=>this.onAudioStateChanged(),(i,a)=>{this.state.audioPasses[i]={completedPasses:a,hasStarted:!0},W(this.state)}),window.__EXAM_AUDIO__=this.audio,this.state.status==="in_progress"&&this.state.mode==="exam"&&this.state.deadlineAt!==null&&Date.now()>=this.state.deadlineAt&&this.submitMainExam("timeout"),this.startTickLoop(),this.bindGlobalEvents(),this.render()}applyTheme(){document.documentElement.dataset.theme=this.state.theme}persist(){W(this.state)}startTickLoop(){this.timerHandle!==null&&window.clearInterval(this.timerHandle),this.timerHandle=window.setInterval(()=>{let t=Date.now();if(this.state.status==="in_progress"&&this.state.mode==="exam"&&this.state.deadlineAt!==null){let e=Math.ceil((this.state.deadlineAt-t)/1e3);if(e<=0){this.submitMainExam("timeout");return}let i=this.root.querySelector("[data-global-timer]");i&&(i.textContent=B(e),i.closest(".status-chip")?.classList.toggle("timer-urgent",e<=600))}if(this.state.unit7.status==="in_progress"&&this.state.unit7.deadlineAt!==null){let e=Math.max(0,Math.ceil((this.state.unit7.deadlineAt-t)/1e3)),i=this.root.querySelector("[data-unit7-timer]");i&&(i.textContent=B(e))}if(this.state.oral.status==="in_progress"&&this.state.oral.deadlineAt!==null){let e=Math.max(0,Math.ceil((this.state.oral.deadlineAt-t)/1e3)),i=this.root.querySelector("[data-oral-timer]");i&&(i.textContent=B(e))}},250)}onAudioStateChanged(){if(this.state.activeView==="setup"){let t=this.root.querySelector("[data-audio-health-container]");t&&(t.innerHTML=this.renderAudioHealthMarkup());let e=this.audio.allAudioReady(),i=this.root.querySelector('[data-action="start-exam"]');i&&this.state.mode==="exam"&&(i.disabled=!e);let a=this.root.querySelector("[data-audio-warning]");a&&(a.hidden=e||this.state.mode!=="exam");return}if(this.state.activeView==="A")for(let t of g){let e=this.root.querySelector(`[data-audio-panel="${t.id}"]`);e&&(e.innerHTML=this.renderAudioPanelInner(t.id))}}getAnsweredCount(t){return t?t==="E"?(this.state.writing.E1.trim().length>0?1:0)+(this.state.writing.E2.trim().length>0?1:0):this.getItemsForSection(t).filter(i=>(this.state.answers[i.id]??"").trim().length>0).length:X.filter(i=>(this.state.answers[i.id]??"").trim().length>0).length}getItemsForSection(t){switch(t){case"A":return E;case"B":return y;case"C":return v;case"D":return k;case"E":return[]}}getFlaggedCount(){return Object.values(this.state.flagged).filter(Boolean).length}isMainReadOnly(){return this.state.status==="submitted"}startExam(){if(this.state.mode==="exam"&&!this.audio.allAudioReady())return;let t=Date.now();this.state.status="in_progress",this.state.startedAt=t,this.state.deadlineAt=this.state.mode==="exam"?t+6e3*1e3:null,this.state.activeView="A",this.state.activeMainSection="A",this.audio.setMode(this.state.mode,{ascolto_1:this.state.audioPasses.ascolto_1.completedPasses,ascolto_2:this.state.audioPasses.ascolto_2.completedPasses,ascolto_3:this.state.audioPasses.ascolto_3.completedPasses}),this.persist(),this.render(),window.scrollTo({top:0,behavior:"instant"})}submitMainExam(t){this.state.status!=="submitted"&&(this.audio.stopAll(),this.state.status="submitted",this.state.submittedAt=Date.now(),this.state.submissionReason=t,this.state.activeView="results",this.modal=null,this.persist(),this.render(),window.scrollTo({top:0,behavior:"instant"}))}resetExam(){this.audio.stopAll(),this.stopOralRecording(),this.state=vt(this.state.theme),this.modal=null,this.reviewFilter="all",this.audio.setMode("exam",{ascolto_1:0,ascolto_2:0,ascolto_3:0}),this.render(),window.scrollTo({top:0,behavior:"instant"})}setView(t){t==="results"&&this.state.status!=="submitted"||(t==="A"||t==="B"||t==="C"||t==="D"||t==="E")&&this.state.status==="not_started"||(t!=="A"&&this.audio.stopAll(),this.state.activeView=t,(t==="A"||t==="B"||t==="C"||t==="D"||t==="E")&&(this.state.activeMainSection=t),this.persist(),this.render(),window.scrollTo({top:0,behavior:"instant"}))}updateHeaderAndRailCounts(){let t=this.getAnsweredCount(),e=this.root.querySelector("[data-progress-label]");e&&(e.textContent=`${t} / 71`);let i=this.root.querySelector("[data-rail-total-count]");i&&(i.textContent=`${t} / 71`);let a=this.root.querySelector("[data-rail-section-count]");if(a){let s=a.dataset.railSectionCount,n=s==="E"?2:this.getItemsForSection(s).length;a.textContent=`${this.getAnsweredCount(s)}/${n}`}let o=this.root.querySelector("[data-rail-flag-count]");o&&(o.textContent=String(this.getFlaggedCount()));for(let s of A){let n=this.root.querySelector(`[data-tab-count="${s.id}"]`);if(n){let c=s.id==="E"?2:this.getItemsForSection(s.id).length;n.textContent=`${this.getAnsweredCount(s.id)}/${c}`}}}updateNavPill(t){let e=this.root.querySelector(`[data-nav-item="${t}"]`);if(!e)return;let i=(this.state.answers[t]??"").trim().length>0,a=!!this.state.flagged[t];e.classList.toggle("is-answered",i),e.classList.toggle("is-flagged",a)}updateDuplicateHintsAndUsedChips(t){let e=t==="B3"?y.filter(a=>a.group==="B3"):k.filter(a=>a.group==="D2"),i={};for(let a of e){let o=this.state.answers[a.id]??"";o&&(i[o]=(i[o]??0)+1)}for(let a of e){let o=this.state.answers[a.id]??"",s=this.root.querySelector(`[data-dup-hint="${a.id}"]`);s&&(s.textContent=o&&i[o]>1?"Opzione selezionata più di una volta — puoi cambiarla o azzerarla.":"")}if(t==="B3")for(let a of z){let o=this.root.querySelector(`[data-b3-notice="${a.id}"]`);o&&o.classList.toggle("is-used",(i[a.id]??0)>0)}else for(let a of R){let o=this.root.querySelector(`[data-d2-chip="${a}"]`);o&&o.classList.toggle("is-used",(i[a]??0)>0)}}bindGlobalEvents(){document.addEventListener("keydown",t=>{t.key==="Escape"&&this.modal!==null&&(this.modal=null,this.render())}),this.root.addEventListener("click",t=>{let e=t.target?.closest("[data-action]");if(!e)return;switch(e.dataset.action){case"toggle-theme":this.state.theme=this.state.theme==="light"?"dark":"light",this.applyTheme(),this.persist(),this.render();break;case"select-mode":{let a=e.dataset.mode;this.state.status==="not_started"&&(a==="exam"||a==="study")&&(this.state.mode=a,this.audio.setMode(a,{ascolto_1:0,ascolto_2:0,ascolto_3:0}),this.persist(),this.render());break}case"start-exam":this.startExam();break;case"resume-exam":this.setView(this.state.status==="submitted"?"results":this.state.activeMainSection);break;case"nav-view":{let a=e.dataset.view;a&&this.setView(a);break}case"jump-item":{let a=e.dataset.navItem;if(!a)break;let o=document.getElementById(`item-${a}`);o&&(o.scrollIntoView({behavior:"smooth",block:"center"}),o.querySelector("input, select, textarea, button")?.focus({preventScroll:!0}));break}case"toggle-flag":{if(this.isMainReadOnly())break;let a=e.dataset.itemId;if(!a)break;let o=!this.state.flagged[a];this.state.flagged[a]=o,this.persist(),e.setAttribute("aria-pressed",String(o)),e.innerHTML=`${p.flag(o)} <span>${o?"Contrassegnata":"Rivedi"}</span>`,e.closest(".question-block")?.classList.toggle("is-flagged",o),this.updateNavPill(a),this.updateHeaderAndRailCounts();break}case"audio-start":{let a=e.dataset.track,o=e.dataset.skipReading==="true";a&&this.audio.startExamProtocol(a,o);break}case"audio-skip-phase":{let a=e.dataset.track;a&&this.audio.skipCurrentCountdown(a);break}case"audio-retry":{let a=e.dataset.track;a&&this.audio.retryPlayback(a);break}case"audio-study-toggle":{let a=e.dataset.track;a&&this.audio.pauseStudyPlayback(a);break}case"toggle-e1-alt":{if(this.isMainReadOnly())break;this.state.writing.E1AltUsed=!this.state.writing.E1AltUsed,this.persist(),this.render();break}case"open-submit-modal":this.state.status==="in_progress"&&(this.modal="submit_confirm",this.render());break;case"confirm-submit":this.submitMainExam("manual");break;case"open-reset-modal":this.modal="reset_confirm",this.render();break;case"confirm-reset":this.resetExam();break;case"close-modal":this.modal=null,this.render();break;case"set-review-filter":{let a=e.dataset.filter;a&&(this.reviewFilter=a,this.render());break}case"mark-writing-zero":{let a=e.dataset.taskId;(a==="E1"||a==="E2")&&(this.state.writingRubric[a]={completion:0,grammar:0,vocabulary:0,coherence:0,notes:this.state.writingRubric[a].notes||"Nessun testo consegnato (0 punti)."},this.persist(),this.render());break}case"export-json":this.downloadFile(`italian-a1-attempt-${this.state.attemptId}.json`,JSON.stringify(Z(this.state),null,2),"application/json;charset=utf-8");break;case"export-txt":this.downloadFile(`italian-a1-report-${this.state.attemptId}.txt`,Y(this.state),"text/plain;charset=utf-8");break;case"copy-txt":{let a=Y(this.state);navigator.clipboard?.writeText(a).then(()=>{this.copyToast="Report copiato negli appunti.",this.render(),window.setTimeout(()=>{this.copyToast="",this.render()},3e3)});break}case"llm-grade-writing":{let a=e.dataset.taskId;(a==="E1"||a==="E2")&&this.runLocalLlmGrader(a);break}case"start-unit7":this.state.unit7.status="in_progress",this.state.unit7.startedAt=Date.now(),this.state.unit7.deadlineAt=Date.now()+600*1e3,this.persist(),this.render();break;case"submit-unit7":this.state.unit7.status="submitted",this.state.unit7.submittedAt=Date.now(),this.persist(),this.render();break;case"reset-unit7":this.state.unit7={status:"in_progress",startedAt:Date.now(),deadlineAt:Date.now()+600*1e3,submittedAt:null,answers:{}},this.persist(),this.render();break;case"check-drill-item":{let a=e.dataset.drillId;a&&(this.state.drill.checked[a]=!0,this.persist(),this.render());break}case"check-drill-all":for(let a of K)this.state.drill.checked[a.id]=!0;this.persist(),this.render();break;case"reset-drill":this.state.drill={answers:{},checked:{}},this.persist(),this.render();break;case"start-oral":this.state.oral.status="in_progress",this.state.oral.startedAt=Date.now(),this.state.oral.deadlineAt=Date.now()+600*1e3,this.state.oral.currentTaskIndex=0,this.persist(),this.render();break;case"oral-toggle-nomic":this.stopOralRecording(),this.state.oral.noMicMode=!this.state.oral.noMicMode,this.oralError="",this.persist(),this.render();break;case"oral-prev":this.stopOralRecording(),this.state.oral.currentTaskIndex=Math.max(0,this.state.oral.currentTaskIndex-1),this.persist(),this.render();break;case"oral-next":this.stopOralRecording(),this.state.oral.currentTaskIndex=Math.min(T.length-1,this.state.oral.currentTaskIndex+1),this.persist(),this.render();break;case"oral-record-toggle":{let a=e.dataset.oralTaskId;if(!a)break;this.recordingTaskId===a?this.stopOralRecording():this.startOralRecording(a);break}case"finish-oral":this.stopOralRecording(),this.state.oral.status="submitted",this.state.oral.submittedAt=Date.now(),this.persist(),this.render();break;case"reset-oral":this.stopOralRecording(),this.state.oral={status:"in_progress",currentTaskIndex:0,startedAt:Date.now(),deadlineAt:Date.now()+600*1e3,submittedAt:null,noMicMode:this.state.oral.noMicMode,notes:{},rubric:{fulfillment:null,intelligibility:null,grammar:null,vocabulary:null,notes:""}},this.persist(),this.render();break}}),this.root.addEventListener("input",t=>{let e=t.target;if(e instanceof HTMLInputElement&&e.dataset.fillItem){if(this.isMainReadOnly())return;let i=e.dataset.fillItem;this.state.answers[i]=e.value,this.persist(),this.updateNavPill(i),this.updateHeaderAndRailCounts();return}if(e instanceof HTMLTextAreaElement&&e.dataset.writingTask){if(this.isMainReadOnly())return;let i=e.dataset.writingTask;this.state.writing[i]=e.value,this.persist();let a=I(e.value),o=this.root.querySelector(`[data-word-count="${i}"]`);o&&(o.textContent=`${a} ${a===1?"parola":"parole"}`),this.updateHeaderAndRailCounts();return}if(e instanceof HTMLInputElement&&e.dataset.audioSeek){let i=e.dataset.audioSeek;this.audio.seekStudyPlayback(i,Number(e.value));return}if(e instanceof HTMLInputElement&&e.dataset.unit7Fill){if(this.state.unit7.status==="submitted")return;this.state.unit7.answers[e.dataset.unit7Fill]=e.value,this.persist();return}if(e instanceof HTMLInputElement&&e.dataset.drillInput){this.state.drill.answers[e.dataset.drillInput]=e.value,this.persist();return}if(e instanceof HTMLTextAreaElement&&e.dataset.rubricNotes){let i=e.dataset.rubricNotes;this.state.writingRubric[i].notes=e.value,this.persist();return}if(e instanceof HTMLTextAreaElement&&e.dataset.oralNote){this.state.oral.notes[e.dataset.oralNote]=e.value,this.persist();return}if(e instanceof HTMLTextAreaElement&&e.dataset.oralRubricNotes!==void 0){this.state.oral.rubric.notes=e.value,this.persist();return}if(e instanceof HTMLInputElement&&e.dataset.llmField==="endpoint"){this.llmEndpoint=e.value;return}if(e instanceof HTMLInputElement&&e.dataset.llmField==="model"){this.llmModel=e.value;return}}),this.root.addEventListener("change",t=>{let e=t.target;if(e instanceof HTMLInputElement&&e.type==="file"&&e.dataset.importAudio){let i=e.dataset.importAudio,a=e.files?.[0];a&&this.audio.importLocalFile(i,a);return}if(e instanceof HTMLInputElement&&e.type==="radio"&&e.dataset.choiceItem){if(this.isMainReadOnly())return;let i=e.dataset.choiceItem;this.state.answers[i]=e.value,this.persist(),this.updateNavPill(i),this.updateHeaderAndRailCounts();return}if(e instanceof HTMLSelectElement&&e.dataset.matchItem){if(this.isMainReadOnly())return;let i=e.dataset.matchItem;this.state.answers[i]=e.value,this.persist(),this.updateNavPill(i),this.updateHeaderAndRailCounts();let a=e.dataset.matchGroup;a&&this.updateDuplicateHintsAndUsedChips(a);return}if(e instanceof HTMLInputElement&&e.type==="radio"&&e.dataset.unit7Choice){if(this.state.unit7.status==="submitted")return;this.state.unit7.answers[e.dataset.unit7Choice]=e.value,this.persist();return}if(e instanceof HTMLSelectElement&&e.dataset.rubricTask&&e.dataset.rubricCrit){let i=e.dataset.rubricTask,a=e.dataset.rubricCrit;this.state.writingRubric[i][a]=e.value===""?null:Number(e.value),this.persist(),this.render();return}if(e instanceof HTMLSelectElement&&e.dataset.oralRubricCrit){let i=e.dataset.oralRubricCrit;this.state.oral.rubric[i]=e.value===""?null:Number(e.value),this.persist(),this.render();return}})}downloadFile(t,e,i){let a=new Blob([e],{type:i}),o=URL.createObjectURL(a),s=document.createElement("a");s.href=o,s.download=t,document.body.appendChild(s),s.click(),s.remove(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}async runLocalLlmGrader(t){let e=this.state.writing[t].trim();if(!e){this.llmStatus[t]="Testo vuoto: puoi assegnare 0 direttamente con la rubrica manuale.",this.render();return}this.llmStatus[t]="Valutazione locale in corso...",this.render();let i=w.find(o=>o.id===t),a=["Grade this Italian A1 writing task strictly according to the rubric.",`Task: ${i.title} — ${i.instructions}`,`Candidate response: """${e}"""`,'Return ONLY valid JSON with integer keys: {"completion":0..4,"grammar":0..3,"vocabulary":0..2,"coherence":0..1,"justification":"short note explaining each criterion"}.',"Do not require matching any single sample answer; minor errors are compatible with A1 communication. Do not penalize proper names or personal facts."].join(`
`);try{let o=await fetch(this.llmEndpoint.trim(),{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({model:this.llmModel.trim(),temperature:.1,messages:[{role:"user",content:a}]})});if(!o.ok)throw new Error(`HTTP ${o.status}`);let c=((await o.json()).choices?.[0]?.message?.content??"").match(/\{[\s\S]*\}/);if(!c)throw new Error("Risposta non in formato JSON.");let d=JSON.parse(c[0]);this.state.writingRubric[t]={completion:Math.max(0,Math.min(4,Math.round(d.completion))),grammar:Math.max(0,Math.min(3,Math.round(d.grammar))),vocabulary:Math.max(0,Math.min(2,Math.round(d.vocabulary))),coherence:Math.max(0,Math.min(1,Math.round(d.coherence))),notes:d.justification??""},this.llmStatus[t]="Rubrica compilata dal modello locale. Puoi modificare manualmente ogni criterio.",this.persist()}catch(o){this.llmStatus[t]=`Valutazione locale non disponibile (${o instanceof Error?o.message:"errore di rete"}). Usa la rubrica manuale qui sopra.`}this.render()}async startOralRecording(t){if(this.oralError="",!navigator.mediaDevices?.getUserMedia||typeof MediaRecorder>"u"){this.oralError="Registrazione microfono non supportata in questo browser. Usa la modalità senza microfono.",this.render();return}try{let e=await navigator.mediaDevices.getUserMedia({audio:!0});this.recordedChunks=[];let i=new MediaRecorder(e);i.ondataavailable=a=>{a.data.size>0&&this.recordedChunks.push(a.data)},i.onstop=()=>{e.getTracks().forEach(o=>o.stop());let a=new Blob(this.recordedChunks,{type:i.mimeType||"audio/webm"});this.oralRecordings[t]&&URL.revokeObjectURL(this.oralRecordings[t]),this.oralRecordings[t]=URL.createObjectURL(a),this.recordingTaskId=null,this.mediaRecorder=null,this.render()},this.mediaRecorder=i,this.recordingTaskId=t,i.start(),this.render()}catch{this.oralError="Permesso microfono negato o non disponibile. Puoi continuare in modalità senza microfono.",this.state.oral.noMicMode=!0,this.persist(),this.render()}}stopOralRecording(){this.mediaRecorder&&this.mediaRecorder.state!=="inactive"&&this.mediaRecorder.stop()}render(){let t=this.state.activeView,e=this.state.status!=="not_started";this.root.innerHTML=`
      ${this.renderHeader()}
      ${e?this.renderSectionTabs():""}
      <main id="main-content" class="app-main" tabindex="-1">
        ${t==="setup"?this.renderSetup():t==="results"?this.renderResults():t==="unit7"?this.renderUnit7():t==="drill"?this.renderDrill():t==="oral"?this.renderOral():this.renderMainSection(t)}
      </main>
      ${this.renderModal()}
    `}renderHeader(){let t=this.state.status==="in_progress",e=this.state.status==="submitted",i=t&&this.state.mode==="exam"&&this.state.deadlineAt!==null?Math.max(0,Math.ceil((this.state.deadlineAt-Date.now())/1e3)):6e3;return`
      <header class="app-header">
        <div class="header-inner">
          <div class="brand">
            <h1 class="brand-title">Italiano A1 Bianco — Esame di simulazione</h1>
            <span class="brand-sub">UniPD CLA · Volentieri! A1</span>
          </div>
          <div class="header-controls">
            ${this.state.status!=="not_started"?`<span class="status-chip ${this.state.mode==="exam"?"mode-exam":"mode-study"}">${this.state.mode==="exam"?"Modalità esame":"Modalità studio"}</span>`:""}
            ${t&&this.state.mode==="exam"?`<span class="status-chip ${i<=600?"timer-urgent":""}" aria-live="off" title="Tempo rimanente">
                    ${p.clock()}
                    <span data-global-timer>${B(i)}</span>
                  </span>`:t&&this.state.mode==="study"?`<span class="status-chip">${p.clock()} <span>Senza limite di tempo</span></span>`:""}
            ${this.state.status!=="not_started"?`<span class="status-chip" title="Quesiti oggettivi compilati">
                    <span data-progress-label>${this.getAnsweredCount()} / 71</span>
                  </span>`:""}
            ${t?'<button type="button" class="btn btn-primary btn-sm" data-action="open-submit-modal">Consegna esame</button>':""}
            ${e?'<button type="button" class="btn btn-sm" data-action="nav-view" data-view="results">Risultati e revisione</button>':""}
            ${this.state.status!=="not_started"?`<button type="button" class="btn btn-ghost btn-sm" data-action="open-reset-modal" title="Azzera tentativo">${p.reset()}<span>Azzera</span></button>`:""}
            <button type="button" class="btn btn-ghost btn-sm" data-action="toggle-theme" aria-label="Cambia tema chiaro o scuro">
              ${this.state.theme==="light"?p.moon():p.sun()}
            </button>
          </div>
        </div>
      </header>
    `}renderSectionTabs(){let t=this.state.activeView,e=this.state.status==="submitted",i=e||this.state.mode==="study";return`
      <nav class="section-nav-bar" aria-label="Sezioni dell'esame">
        <div class="section-nav-inner" role="tablist">
          ${A.map(a=>{let o=a.id==="E"?2:this.getItemsForSection(a.id).length,s=this.getAnsweredCount(a.id),n=t===a.id;return`
              <button
                type="button"
                role="tab"
                class="sec-tab ${n?"active":""}"
                aria-selected="${n}"
                data-action="nav-view"
                data-view="${a.id}"
              >
                <span>${a.id} · ${a.title}</span>
                <span class="sec-tab-count" data-tab-count="${a.id}">${s}/${o}</span>
              </button>
            `}).join("")}
          ${e?`<button type="button" role="tab" class="sec-tab ${t==="results"?"active":""}" aria-selected="${t==="results"}" data-action="nav-view" data-view="results">
                  <span>Risultati</span>
                </button>`:""}
          ${i?`
                <button type="button" role="tab" class="sec-tab ${t==="unit7"?"active":""}" aria-selected="${t==="unit7"}" data-action="nav-view" data-view="unit7">
                  <span>Unità 7 (/12)</span>
                </button>
                <button type="button" role="tab" class="sec-tab ${t==="drill"?"active":""}" aria-selected="${t==="drill"}" data-action="nav-view" data-view="drill">
                  <span>Ripasso (20)</span>
                </button>
                <button type="button" role="tab" class="sec-tab ${t==="oral"?"active":""}" aria-selected="${t==="oral"}" data-action="nav-view" data-view="oral">
                  <span>Orale (/10)</span>
                </button>
              `:""}
        </div>
      </nav>
    `}renderAudioHealthMarkup(){return this.audio.getHealth().map(e=>{let i=g.find(s=>s.id===e.id),a=e.status==="ready"?`<span class="badge badge-ok">${p.check()} Pronto · ${it(e.duration??0)}</span>`:e.status==="checking"?'<span class="badge badge-neutral">Verifica in corso...</span>':`<span class="badge badge-err">${p.alert()} Non disponibile</span>`,o=e.sourceKind==="embedded"?"incorporato":e.sourceKind==="imported"?"importato":"locale";return`
          <div class="audio-health-row" data-health-track="${e.id}">
            <div class="audio-health-meta">
              ${p.volume()}
              <strong>${l(i.title)}</strong>
              <span class="badge badge-neutral">${l(i.filename)} · ${o}</span>
              ${a}
            </div>
            <label class="btn btn-sm" aria-label="Sostituisci ${l(i.filename)}">
              ${p.upload()}
              <span>Sostituisci</span>
              <input type="file" accept="audio/mpeg,audio/mp3,audio/*" class="sr-only" data-import-audio="${e.id}" />
            </label>
          </div>
        `}).join("")}renderSetup(){let t=this.audio.allAudioReady(),e=this.state.status==="in_progress",i=this.state.status==="submitted";return`
      <div class="sheet sheet-narrow">
        <h1>Simulazione d'esame — Italiano A1 Bianco (UniPD CLA)</h1>
        <p class="lead">
          Simulazione completa di preparazione per la prova finale del corso Erasmus di Italiano A1 Bianco
          (Università di Padova, Centro Linguistico di Ateneo, docente Luigi Pescina, 16 dicembre 2026 ore 10:30,
          3 ECTS con valutazione idoneo/non idoneo; il requisito di frequenza del 70% non coincide con la soglia d'esame),
          allineata al manuale <em>Volentieri! Corso di lingua e cultura italiana, livello A1</em> (Loescher, ISBN 9788858335901).
          Poiché la struttura esatta della prova docente non è pubblicata nell'avviso del corso, questa è una simulazione
          completa allineata al libro di testo e non una replica ufficiale dell'esame.
        </p>

        <table class="data-table">
          <thead>
            <tr>
              <th>Sezione</th>
              <th class="num">Quesiti</th>
              <th class="num">Minuti consigliati</th>
              <th class="num">Punti</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>A — Ascolto</td><td class="num">16</td><td class="num">20</td><td class="num">20</td></tr>
            <tr><td>B — Lettura</td><td class="num">15</td><td class="num">20</td><td class="num">20</td></tr>
            <tr><td>C — Grammatica</td><td class="num">30</td><td class="num">30</td><td class="num">30</td></tr>
            <tr><td>D — Lessico e comunicazione</td><td class="num">10</td><td class="num">10</td><td class="num">10</td></tr>
            <tr><td>E — Scrittura</td><td class="num">2 prove</td><td class="num">20</td><td class="num">20</td></tr>
          </tbody>
          <tfoot>
            <tr>
              <td>Totale prova principale (Unità 0–6)</td>
              <td class="num">71 + 2</td>
              <td class="num">100</td>
              <td class="num">100</td>
            </tr>
          </tfoot>
        </table>

        <p class="lead" style="font-size: 0.9rem;">
          Timer globale unico di 100 minuti (puoi passare liberamente tra le sezioni; consegna automatica allo scadere).
          Soglia diagnostica di prontezza: <strong>80/100</strong> (parametro interno di preparazione, non soglia ufficiale).
          L'estensione su <strong>Unità 7 (/12)</strong>, il ripasso mirato e la <strong>prova orale (/10)</strong> sono separati e non modificano il punteggio principale.
        </p>

        <h2>Modalità di svolgimento</h2>
        <div class="mode-selector" role="group" aria-label="Seleziona modalità">
          <button
            type="button"
            class="mode-option"
            aria-pressed="${this.state.mode==="exam"}"
            data-action="select-mode"
            data-mode="exam"
          >
            <span class="mode-option-title">Modalità esame (100 minuti)</span>
            <span class="mode-option-desc">
              Timer continuo non pausabile, massimo 2 ascolti completati per traccia, correttore ortografico disattivato,
              soluzioni e trascrizioni nascoste fino alla consegna.
            </span>
          </button>
          <button
            type="button"
            class="mode-option"
            aria-pressed="${this.state.mode==="study"}"
            data-action="select-mode"
            data-mode="study"
          >
            <span class="mode-option-title">Modalità studio (senza timer)</span>
            <span class="mode-option-desc">
              Stessi quesiti senza limite di tempo, riascolto libero con barra di avanzamento,
              accesso immediato a diagnostica Unità 7, ripasso mirato e prova orale.
            </span>
          </button>
        </div>

        <h2>Verifica tracce audio (Sezione A)</h2>
        <p class="lead" style="font-size: 0.9rem; margin-bottom: 10px;">
          La modalità esame richiede che tutte e tre le tracce audio locali siano verificate prima dell'avvio.
          Puoi eventualmente importare file locali con i nomi esatti (<code>ascolto_1.mp3</code>, <code>ascolto_2.mp3</code>, <code>ascolto_3.mp3</code>).
        </p>
        <div class="audio-health-list" data-audio-health-container>
          ${this.renderAudioHealthMarkup()}
        </div>

        <div class="callout callout-warn" data-audio-warning ${t||this.state.mode!=="exam"?"hidden":""}>
          <strong>Audio in attesa di verifica:</strong> attendi il caricamento oppure importa i file MP3 locali per abilitare la modalità esame.
        </div>

        <div class="btn-row" style="margin-top: 22px;">
          ${e||i?`<button type="button" class="btn btn-primary" data-action="resume-exam">
                  ${i?"Apri risultati e revisione":"Riprendi esame in corso"}
                </button>
                <button type="button" class="btn" data-action="open-reset-modal">Inizia un nuovo tentativo</button>`:`<button
                  type="button"
                  class="btn btn-primary"
                  data-action="start-exam"
                  ${this.state.mode==="exam"&&!t?"disabled":""}
                >
                  Inizia la simulazione
                </button>`}
          ${this.state.mode==="study"?`<button type="button" class="btn" data-action="nav-view" data-view="unit7">Apri diagnostica Unità 7 (/12)</button>
                 <button type="button" class="btn" data-action="nav-view" data-view="drill">Apri ripasso mirato (20)</button>
                 <button type="button" class="btn" data-action="nav-view" data-view="oral">Apri prova orale (/10)</button>`:""}
        </div>
      </div>
    `}renderMainSection(t){let e=A.find(c=>c.id===t),i=A.findIndex(c=>c.id===t),a=i>0?A[i-1]:null,o=i<A.length-1?A[i+1]:null,s=this.isMainReadOnly(),n="";return t==="A"?n=this.renderSectionA():t==="B"?n=this.renderSectionB():t==="C"?n=this.renderSectionC():t==="D"?n=this.renderSectionD():n=this.renderSectionE(),`
      <div class="exam-grid">
        <section class="sheet" aria-labelledby="section-heading">
          ${s?`<div class="callout callout-ok">
                  <strong>Esame consegnato (sola lettura).</strong> Le risposte sono bloccate.
                  <button type="button" class="btn btn-sm" style="margin-left: 10px;" data-action="nav-view" data-view="results">Vai a risultati e correzioni</button>
                </div>`:""}
          <h1 id="section-heading">${l(e.code)} — ${l(e.title)}</h1>
          <p class="lead" style="font-size: 0.9rem; margin-bottom: 10px;">
            ${l(e.itemCountLabel)} · Tempo consigliato: ${e.recommendedMinutes} minuti · Valore: ${e.maxPoints} punti
          </p>
          <div class="instructions-box">${l(e.instructions)}</div>

          ${n}

          <div class="section-footer">
            <div>
              ${a?`<button type="button" class="btn" data-action="nav-view" data-view="${a.id}">
                      ${p.chevronLeft()} <span>${a.id} · ${a.title}</span>
                    </button>`:""}
            </div>
            <div class="btn-row">
              ${o?`<button type="button" class="btn btn-primary" data-action="nav-view" data-view="${o.id}">
                      <span>${o.id} · ${o.title}</span> ${p.chevronRight()}
                    </button>`:s?'<button type="button" class="btn btn-primary" data-action="nav-view" data-view="results">Risultati e revisione</button>':'<button type="button" class="btn btn-primary" data-action="open-submit-modal">Consegna esame</button>'}
            </div>
          </div>
        </section>
        ${this.renderNavRail(t)}
      </div>
    `}renderNavRail(t){let e=this.getItemsForSection(t),i=this.getFlaggedCount();return`
      <aside class="nav-rail" aria-label="Navigazione quesiti">
        <div class="nav-rail-title">
          <span>Quesiti Sezione ${t}</span>
          <span class="tabular" style="font-size: 0.8rem; color: var(--ink-muted);" data-rail-section-count="${t}">
            ${t==="E"?`${this.getAnsweredCount("E")}/2`:`${this.getAnsweredCount(t)}/${e.length}`}
          </span>
        </div>
        ${t==="E"?`<div class="btn-row" style="margin-bottom: 14px;">
                <button type="button" class="btn btn-sm" data-action="jump-item" data-nav-item="E1">E1 · Immagine</button>
                <button type="button" class="btn btn-sm" data-action="jump-item" data-nav-item="E2">E2 · Messaggio</button>
              </div>`:`<div class="item-grid">
                ${e.map(a=>{let o=(this.state.answers[a.id]??"").trim().length>0,s=!!this.state.flagged[a.id];return`<button
                      type="button"
                      class="nav-pill ${o?"is-answered":""} ${s?"is-flagged":""}"
                      data-action="jump-item"
                      data-nav-item="${a.id}"
                      aria-label="Vai al quesito ${a.id}${o?", compilato":", non compilato"}${s?", contrassegnato":""}"
                    >${a.id}</button>`}).join("")}
              </div>`}
        <div class="rail-legend">
          <span><span class="legend-dot" style="background: var(--ok);"></span>Compilato</span>
          <span><span class="legend-dot" style="background: var(--warn);"></span>Da rivedere (<span data-rail-flag-count>${i}</span>)</span>
        </div>
        <hr class="divider" style="margin: 12px 0;" />
        <div style="font-size: 0.84rem; color: var(--ink-muted); margin-bottom: 10px;">
          Avanzamento oggettivo totale: <strong class="tabular" data-rail-total-count>${this.getAnsweredCount()} / 71</strong>
        </div>
        ${this.state.status==="in_progress"?'<button type="button" class="btn btn-primary" style="width: 100%;" data-action="open-submit-modal">Consegna esame</button>':'<button type="button" class="btn btn-primary" style="width: 100%;" data-action="nav-view" data-view="results">Vai ai risultati</button>'}
      </aside>
    `}renderAudioPanelInner(t){let e=g.find(c=>c.id===t),i=this.audio.getRuntime(t),a=this.state.mode==="study",o=!a&&(i.completedPasses>=2||this.isMainReadOnly()),s=i.duration>0?Math.min(100,i.currentTime/i.duration*100):0,n="Pronta per l’avvio";return i.phase==="reading"?n=`Lettura domande: ${i.phaseSecondsLeft} s`:i.phase==="playing"?n=`Riproduzione in corso (ascolto ${i.completedPasses+1}${a?"":" di 2"})`:i.phase==="pause_between"?n=`Pausa tra i due ascolti: ${i.phaseSecondsLeft} s`:i.phase==="checking"?n=`Controllo risposte: ${i.phaseSecondsLeft} s`:i.phase==="completed"?n="Due ascolti completati":i.phase==="error"&&(n="Errore di riproduzione"),`
      <div class="audio-panel-header">
        <div>
          <h3 class="audio-panel-title">${l(e.title)}</h3>
          <p class="audio-panel-sub">${l(e.subtitle)}</p>
        </div>
        <span class="badge ${i.phase==="error"?"badge-err":i.phase==="completed"?"badge-ok":"badge-neutral"}">
          ${a?`Ascolti: ${i.completedPasses} (studio)`:`Ascolti completati: ${i.completedPasses} / 2`}
        </span>
      </div>

      ${i.phase==="error"&&i.errorMessage?`<div class="callout callout-err" style="margin: 8px 0 12px;">${l(i.errorMessage)}</div>`:""}

      ${a?`<input
              type="range"
              class="audio-scrubber"
              min="0"
              max="${i.duration>0?i.duration.toFixed(1):100}"
              step="0.5"
              value="${i.currentTime.toFixed(1)}"
              aria-label="Avanzamento ${l(e.title)}"
              data-audio-seek="${t}"
            />`:`<div class="audio-progress-track" role="progressbar" aria-label="Avanzamento ${l(e.title)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(s)}">
              <div class="audio-progress-fill" style="width: ${s.toFixed(1)}%;"></div>
            </div>`}

      <div class="audio-controls-row">
        <span class="tabular" style="font-size: 0.86rem; color: var(--ink-muted);">
          <strong>${l(n)}</strong> · ${it(i.currentTime)} / ${it(i.duration)}
        </span>
        <div class="btn-row">
          ${a?`<button type="button" class="btn btn-primary btn-sm" data-action="audio-study-toggle" data-track="${t}">
                  ${i.phase==="playing"?`${p.pause()} <span>Pausa</span>`:`${p.play()} <span>Riproduci</span>`}
                </button>`:i.phase==="error"?`<button type="button" class="btn btn-primary btn-sm" data-action="audio-retry" data-track="${t}">
                    ${p.play()} <span>Riprova ascolto</span>
                  </button>`:i.phase==="idle"&&!o?`<button type="button" class="btn btn-primary btn-sm" data-action="audio-start" data-track="${t}">
                      ${p.play()} <span>${i.completedPasses===0?`Avvia lettura (${e.readSeconds} s) e ascolto`:"Avvia 2° ascolto"}</span>
                    </button>
                    ${i.completedPasses===0?`<button type="button" class="btn btn-sm" data-action="audio-start" data-track="${t}" data-skip-reading="true">
                            Ascolta subito
                          </button>`:""}`:i.phase==="reading"||i.phase==="pause_between"||i.phase==="checking"?`<button type="button" class="btn btn-sm" data-action="audio-skip-phase" data-track="${t}">
                        ${i.phase==="checking"?"Termina controllo":"Avvia subito ascolto"}
                      </button>`:i.phase==="playing"?'<span class="badge badge-neutral">Riproduzione in corso</span>':`<span class="badge badge-ok">${p.check()} Completata</span>`}
        </div>
      </div>
    `}renderSectionA(){return g.map(t=>{let e=E.filter(i=>i.group===t.id);return`
        <div class="audio-panel" data-audio-panel="${t.id}">
          ${this.renderAudioPanelInner(t.id)}
        </div>
        <div class="question-list">
          ${e.map(i=>this.renderObjectiveQuestionBlock(i)).join("")}
        </div>
      `}).join('<hr class="divider" />')}renderSectionB(){let t=y.filter(o=>o.group==="B1"),e=y.filter(o=>o.group==="B2"),i=y.filter(o=>o.group==="B3"),a={};for(let o of i){let s=this.state.answers[o.id]??"";s&&(a[s]=(a[s]??0)+1)}return`
      <h2>B1 — ${l(P.title)}</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 10px;">${l(P.instructions)}</p>
      <article class="reading-passage" aria-label="Testo di lettura: ${l(P.title)}">
        <p style="margin: 0;">${l(P.text)}</p>
      </article>
      <div class="question-list">
        ${t.map(o=>this.renderObjectiveQuestionBlock(o)).join("")}
      </div>

      <hr class="divider" />

      <h2>B2 — Leggi gli avvisi e indica Vero o Falso</h2>
      <div class="notices-grid">
        ${ot.map(o=>`
            <article class="notice-box" aria-labelledby="${o.id}">
              <h3 id="${o.id}" class="notice-heading">${l(o.heading)}</h3>
              ${o.lines.map(s=>`<p>${l(s)}</p>`).join("")}
            </article>
          `).join("")}
      </div>
      <div class="question-list">
        ${e.map(o=>this.renderObjectiveQuestionBlock(o)).join("")}
      </div>

      <hr class="divider" />

      <h2>B3 — Abbina le persone agli annunci</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 10px;">${l(st)}</p>
      <div class="match-layout">
        <div class="match-notices-panel" aria-label="Annunci da A a G">
          ${z.map(o=>`
              <div class="match-notice-row ${(a[o.id]??0)>0?"is-used":""}" data-b3-notice="${o.id}">
                <span class="match-letter">${o.id}</span>
                <span>${l(o.text)}</span>
              </div>
            `).join("")}
        </div>
        <div class="question-list">
          ${i.map(o=>{let s=this.state.answers[o.id]??"",n=!!this.state.flagged[o.id],c=s!==""&&(a[s]??0)>1;return`
                <div class="question-block ${n?"is-flagged":""}" id="item-${o.id}">
                  <div class="question-head">
                    <label class="question-prompt" for="select-${o.id}">
                      <span class="q-id">${o.id}</span>${l(o.prompt)}
                    </label>
                    ${this.renderFlagButton(o.id,n)}
                  </div>
                  <select
                    id="select-${o.id}"
                    class="select-input select-input-full"
                    data-match-item="${o.id}"
                    data-match-group="B3"
                    ${this.isMainReadOnly()?"disabled":""}
                  >
                    <option value="">— Seleziona un annuncio (A–G) —</option>
                    ${(o.options??[]).map(d=>`<option value="${l(d.id)}" ${s===d.id?"selected":""}>${l(d.id)} — ${l(z.find(u=>u.id===d.id)?.text.slice(0,56)??"")}…</option>`).join("")}
                  </select>
                  <div class="dup-hint" data-dup-hint="${o.id}" aria-live="polite">
                    ${c?"Opzione selezionata più di una volta — puoi cambiarla o azzerarla.":""}
                  </div>
                </div>
              `}).join("")}
        </div>
      </div>
    `}renderClozeParagraph(t,e,i){let a=this.isMainReadOnly(),o=this.state.mode==="exam"?'spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"':'autocomplete="off"',s={};if(i==="match")for(let n of e){let c=this.state.answers[n.id]??"";c&&(s[c]=(s[c]??0)+1)}return`
      <h2>${l(t.title)}</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 10px;">${l(t.instructions)}</p>
      ${i==="match"?`<div class="word-bank" aria-label="Riquadro delle parole disponibili">
              ${R.map(n=>`<span class="word-chip ${(s[n]??0)>0?"is-used":""}" data-d2-chip="${l(n)}">${l(n)}</span>`).join("")}
            </div>`:""}
      <div class="cloze-box">
        ${t.lines.map(n=>`
              <p class="cloze-line">
                ${n.map(c=>{if(c.text!==void 0)return l(c.text);let d=c.itemId,u=e.find(f=>f.id===d),$=this.state.answers[d]??"",C=u.ariaContext??`${d}: ${u.prompt}`;if(i==="match"){let f=$!==""&&(s[$]??0)>1;return`
                        <span class="cloze-slot" id="item-${d}">
                          <span class="cloze-tag">[${d}]</span>
                          <select
                            class="select-input cloze-select"
                            aria-label="${l(C)}"
                            data-match-item="${d}"
                            data-match-group="D2"
                            ${a?"disabled":""}
                          >
                            <option value="">— scegli —</option>
                            ${R.map(_=>`<option value="${l(_)}" ${$===_?"selected":""}>${l(_)}</option>`).join("")}
                          </select>
                          <span class="dup-hint" data-dup-hint="${d}" style="margin: 0; font-size: 0.76rem;">${f?"(duplicata)":""}</span>
                        </span>
                      `}return`
                      <span class="cloze-slot" id="item-${d}">
                        <span class="cloze-tag">[${d}]</span>
                        <input
                          type="text"
                          class="text-input cloze-input"
                          value="${l($)}"
                          aria-label="${l(C)}"
                          data-fill-item="${d}"
                          ${o}
                          ${a?"disabled":""}
                        />
                        ${c.cue?`<span class="cloze-cue">${l(c.cue)}</span>`:""}
                      </span>
                    `}).join("")}
              </p>
            `).join("")}
      </div>
    `}renderSectionC(){let t=v.filter(n=>n.group==="C1"),e=v.filter(n=>n.group==="C2"),i=v.filter(n=>n.group==="C3"),a=v.filter(n=>n.group==="C4"),o=v.filter(n=>n.group==="C5"),s=v.filter(n=>n.group==="C6");return`
      <h2>C1 — Articoli e accordo</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 12px;">Completa con l'articolo richiesto o scrivi al plurale.</p>
      <div class="question-list">${t.map(n=>this.renderObjectiveQuestionBlock(n)).join("")}</div>

      <hr class="divider" />
      ${this.renderClozeParagraph(nt,e,"fill")}

      <hr class="divider" />
      <h2>C3 — Programmi e preposizioni</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 12px;">Completa le frasi con la forma corretta.</p>
      <div class="question-list">${i.map(n=>this.renderObjectiveQuestionBlock(n)).join("")}</div>

      <hr class="divider" />
      ${this.renderClozeParagraph(rt,a,"fill")}

      <hr class="divider" />
      <h2>C5 — La città, il ristorante e la salute</h2>
      <div class="question-list">${o.map(n=>this.renderObjectiveQuestionBlock(n)).join("")}</div>

      <hr class="divider" />
      <h2>C6 — Ieri e oggi</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 12px;">Usa il passato prossimo o stare + gerundio, come indicato.</p>
      <div class="question-list">${s.map(n=>this.renderObjectiveQuestionBlock(n)).join("")}</div>
    `}renderSectionD(){let t=k.filter(i=>i.group==="D1"),e=k.filter(i=>i.group==="D2");return`
      <h2>D1 — Completa i dialoghi</h2>
      <p class="lead" style="font-size: 0.92rem; margin-bottom: 12px;">Scegli l'espressione più adatta alla situazione.</p>
      <div class="question-list">${t.map(i=>this.renderObjectiveQuestionBlock(i)).join("")}</div>

      <hr class="divider" />
      ${this.renderClozeParagraph(lt,e,"match")}
    `}renderSectionE(){let t=this.isMainReadOnly(),e=this.state.mode==="exam"?'spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"':"";return w.map(i=>{let a=this.state.writing[i.id],o=I(a),s=i.id==="E1"&&this.state.writing.E1AltUsed;return`
        <div class="question-block" id="item-${i.id}" style="margin-bottom: 22px;">
          <h2 style="margin-top: 0;">${l(i.title)}</h2>
          <p class="lead" style="font-size: 0.95rem; margin-bottom: 12px;">
            ${l(s&&i.altTaskPrompt?i.altTaskPrompt:i.instructions)}
          </p>
          ${i.hasImage?`
                ${s?"":`<figure class="scene-frame" style="margin-left: 0; margin-right: 0;">
                        ${J}
                      </figure>`}
                <div style="margin-bottom: 12px;">
                  <button type="button" class="btn btn-sm" data-action="toggle-e1-alt" ${t?"disabled":""}>
                    ${s?"Mostra l'immagine originale":"Usa alternativa accessibile senza immagine"}
                  </button>
                </div>
              `:""}
          <label class="sr-only" for="writing-${i.id}">Testo per ${l(i.title)}</label>
          <textarea
            id="writing-${i.id}"
            class="textarea-input"
            data-writing-task="${i.id}"
            placeholder="Scrivi qui la tua risposta in italiano..."
            ${e}
            ${t?"disabled":""}
          >${l(a)}</textarea>
          <div class="word-counter-row">
            <span class="tabular">
              Conteggio: <strong data-word-count="${i.id}">${o} ${o===1?"parola":"parole"}</strong>
              (fascia indicativa: ${i.minWords}–${i.maxWords} parole)
            </span>
            <span>${this.state.mode==="exam"?"Correttore ortografico disattivato":"Modalità studio"}</span>
          </div>
        </div>
      `}).join("")}renderFlagButton(t,e){return this.isMainReadOnly()?"":`
      <button
        type="button"
        class="flag-btn"
        aria-pressed="${e}"
        data-action="toggle-flag"
        data-item-id="${t}"
      >
        ${p.flag(e)}
        <span>${e?"Contrassegnata":"Rivedi"}</span>
      </button>
    `}renderObjectiveQuestionBlock(t){let e=this.state.answers[t.id]??"",i=!!this.state.flagged[t.id],a=this.isMainReadOnly(),o=this.state.mode==="exam"?'spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"':'autocomplete="off"';if(t.type==="fill")return`
        <div class="question-block ${i?"is-flagged":""}" id="item-${t.id}">
          <div class="question-head">
            <label class="question-prompt" for="fill-${t.id}">
              <span class="q-id">${t.id}</span>${l(t.prompt)}
            </label>
            ${this.renderFlagButton(t.id,i)}
          </div>
          <input
            id="fill-${t.id}"
            type="text"
            class="text-input text-input-wide"
            value="${l(e)}"
            data-fill-item="${t.id}"
            placeholder="Scrivi la risposta..."
            ${o}
            ${a?"disabled":""}
          />
        </div>
      `;let s=t.type==="boolean"||t.section==="C"&&t.type==="choice";return`
      <fieldset class="question-block ${i?"is-flagged":""}" id="item-${t.id}" style="margin: 0;">
        <div class="question-head">
          <legend class="question-prompt" style="padding: 0;">
            <span class="q-id">${t.id}</span>${l(t.prompt)}
          </legend>
          ${this.renderFlagButton(t.id,i)}
        </div>
        <div class="options-group ${s?"options-inline":""}">
          ${(t.options??[]).map(n=>`
                <label class="option-label">
                  <input
                    type="radio"
                    name="q-${t.id}"
                    value="${l(n.id)}"
                    data-choice-item="${t.id}"
                    ${e===n.id?"checked":""}
                    ${a?"disabled":""}
                  />
                  ${t.type==="choice"?`<span class="option-key">${l(n.label)}</span>`:""}
                  <span>${l(n.text)}</span>
                </label>
              `).join("")}
        </div>
      </fieldset>
    `}renderResults(){let t=H(this.state),e=t.items.filter(o=>this.reviewFilter==="errors"?!o.isCorrect:this.reviewFilter==="flagged"?!!this.state.flagged[o.id]:this.reviewFilter==="A"||this.reviewFilter==="B"||this.reviewFilter==="C"||this.reviewFilter==="D"?o.section===this.reviewFilter:!0),i=t.items.filter(o=>o.isBlank).length,a=t.items.filter(o=>!o.isBlank&&!o.isCorrect).length;return`
      <div class="sheet">
        <h1>Risultati e revisione dell'esame</h1>
        <p class="lead">
          ${this.state.submissionReason==="timeout"?"Il tempo di 100 minuti è scaduto e l’esame è stato consegnato automaticamente.":"Esame consegnato. Di seguito trovi il punteggio oggettivo, la rubrica per la produzione scritta, le correzioni ragionate e le trascrizioni audio."}
        </p>

        <div class="score-banner">
          <div class="score-tile">
            <p class="score-tile-label">Punteggio oggettivo (A–D)</p>
            <p class="score-tile-value">${h(t.objectivePoints)} / 80</p>
            <p class="score-tile-note">${b(t.objectivePercentage)} · ${a} errori · ${i} senza risposta</p>
          </div>
          <div class="score-tile">
            <p class="score-tile-label">Produzione scritta (Sezione E)</p>
            <p class="score-tile-value">
              ${t.writing.allGraded?`${t.writing.gradedPoints} / 20`:t.writing.anyGraded?`${t.writing.gradedPoints} / 20 (parziale)`:"In attesa"}
            </p>
            <p class="score-tile-note">
              E1: ${t.writing.E1.status==="graded"?`${t.writing.E1.score}/10`:t.writing.E1.isBlank?"non consegnata (in attesa)":"da valutare"} ·
              E2: ${t.writing.E2.status==="graded"?`${t.writing.E2.score}/10`:t.writing.E2.isBlank?"non consegnata (in attesa)":"da valutare"}
            </p>
          </div>
          <div class="score-tile">
            <p class="score-tile-label">${t.completeTotal!==null?"Punteggio completo":"Punteggio provvisorio"}</p>
            <p class="score-tile-value">
              ${t.completeTotal!==null?`${h(t.completeTotal)} / 100`:`${h(t.provisionalTotal)} / 100*`}
            </p>
            <p class="score-tile-note">
              ${t.completeTotal!==null?t.meetsReadinessTarget?"Raggiunto obiettivo diagnostico (≥ 80/100; non è la soglia ufficiale).":"Sotto obiettivo diagnostico di preparazione (80/100; non è la soglia ufficiale).":"*Provvisorio finché E1 ed E2 non sono valutate con la rubrica."}
            </p>
          </div>
        </div>

        <table class="data-table">
          <thead>
            <tr>
              <th>Sezione</th>
              <th class="num">Corrette</th>
              <th class="num">Non risposte</th>
              <th class="num">Percentuale</th>
              <th class="num">Punteggio</th>
            </tr>
          </thead>
          <tbody>
            ${["A","B","C","D"].map(o=>{let s=t.sections[o],n=A.find(c=>c.id===o);return`
                  <tr>
                    <td>${o} — ${l(n.title)}</td>
                    <td class="num">${s.correctCount} / ${s.totalItems}</td>
                    <td class="num">${s.unansweredCount}</td>
                    <td class="num">${b(s.percentage)}</td>
                    <td class="num"><strong>${h(s.rawPoints)} / ${s.maxPoints}</strong></td>
                  </tr>
                `}).join("")}
            <tr>
              <td>E — Scrittura (valutazione manuale / rubrica)</td>
              <td class="num">${(t.writing.E1.status==="graded"?1:0)+(t.writing.E2.status==="graded"?1:0)} / 2 valutate</td>
              <td class="num">${(t.writing.E1.isBlank?1:0)+(t.writing.E2.isBlank?1:0)} vuote</td>
              <td class="num">${t.writing.allGraded?b(t.writing.gradedPoints/20*100):"—"}</td>
              <td class="num"><strong>${t.writing.allGraded?`${t.writing.gradedPoints} / 20`:"In attesa"}</strong></td>
            </tr>
          </tbody>
        </table>

        <div class="btn-row" style="margin: 18px 0 26px;">
          <button type="button" class="btn btn-primary" data-action="export-json">${p.download()}<span>Esporta tentativo (JSON)</span></button>
          <button type="button" class="btn" data-action="export-txt">${p.download()}<span>Esporta report testo (.txt)</span></button>
          <button type="button" class="btn" data-action="copy-txt">${p.copy()}<span>Copia report (.txt)</span></button>
          <button type="button" class="btn" data-action="nav-view" data-view="unit7">Diagnostica Unità 7 (/12)</button>
          <button type="button" class="btn" data-action="nav-view" data-view="drill">Ripasso mirato (20)</button>
          <button type="button" class="btn" data-action="nav-view" data-view="oral">Prova orale (/10)</button>
        </div>
        ${this.copyToast?`<div class="callout callout-ok">${l(this.copyToast)}</div>`:""}

        <hr class="divider" />

        <h2>Valutazione produzione scritta (Sezione E — /20)</h2>
        <p class="lead" style="font-size: 0.92rem;">
          Valuta ciascuna prova per criterio (interi) oppure esporta il report .txt/.json per la correzione tramite un agente locale.
          Un testo vuoto resta <em>in attesa</em> finché non assegni esplicitamente 0 nella rubrica.
        </p>

        ${["E1","E2"].map(o=>this.renderWritingRubricCard(o)).join("")}

        <details class="transcript-block" style="margin-top: 16px;">
          <summary>Opzionale: valutazione locale tramite endpoint LLM compatibile OpenAI (disattivata per impostazione predefinita)</summary>
          <div style="margin-top: 12px;">
            <p style="font-size: 0.88rem; color: var(--ink-muted); margin-top: 0;">
              Nessun dato viene inviato automaticamente. Solo premendo i pulsanti qui sotto il testo viene inviato all'endpoint locale configurato (es. Ollama / llama.cpp).
            </p>
            <div class="btn-row" style="margin-bottom: 10px;">
              <label style="font-size: 0.85rem;">Endpoint:
                <input type="text" class="text-input" style="width: 300px;" value="${l(this.llmEndpoint)}" data-llm-field="endpoint" />
              </label>
              <label style="font-size: 0.85rem;">Modello:
                <input type="text" class="text-input" style="width: 190px;" value="${l(this.llmModel)}" data-llm-field="model" />
              </label>
            </div>
            <div class="btn-row">
              <button type="button" class="btn btn-sm" data-action="llm-grade-writing" data-task-id="E1">Valuta E1 con LLM locale</button>
              <button type="button" class="btn btn-sm" data-action="llm-grade-writing" data-task-id="E2">Valuta E2 con LLM locale</button>
            </div>
            ${this.llmStatus.E1?`<p style="font-size: 0.85rem; margin: 8px 0 0;"><strong>E1:</strong> ${l(this.llmStatus.E1)}</p>`:""}
            ${this.llmStatus.E2?`<p style="font-size: 0.85rem; margin: 6px 0 0;"><strong>E2:</strong> ${l(this.llmStatus.E2)}</p>`:""}
          </div>
        </details>

        <hr class="divider" />

        <h2>Trascrizioni audio (Sezione A — disponibili solo dopo la consegna)</h2>
        ${dt.map(o=>`
            <details class="transcript-block">
              <summary>${l(o.title)}</summary>
              <ul class="transcript-list">
                ${o.lines.map(s=>`<li>${s.situation?`<strong>[Sit. ${s.situation}]</strong> `:""}<strong>${l(s.speaker)}:</strong> ${l(s.text)}</li>`).join("")}
              </ul>
            </details>
          `).join("")}

        <hr class="divider" />

        <h2>Revisione dettagliata dei quesiti oggettivi (A–D)</h2>
        <div class="btn-row" style="margin: 12px 0 18px;" role="group" aria-label="Filtra revisione">
          ${[["all",`Tutti (${t.items.length})`],["errors",`Errori e vuote (${a+i})`],["flagged",`Contrassegnati (${this.getFlaggedCount()})`],["A","Sezione A"],["B","Sezione B"],["C","Sezione C"],["D","Sezione D"]].map(([o,s])=>`<button type="button" class="btn btn-sm ${this.reviewFilter===o?"btn-primary":""}" data-action="set-review-filter" data-filter="${o}">${s}</button>`).join("")}
        </div>

        ${e.length===0?'<p class="lead">Nessun quesito corrisponde al filtro selezionato.</p>':e.map(o=>`
                    <article class="review-row ${o.isCorrect?"is-correct":"is-wrong"}">
                      <div class="review-meta">
                        <div>
                          <span class="q-id">${o.id}</span>
                          <strong>${l(o.prompt)}</strong>
                        </div>
                        <div class="btn-row" style="gap: 6px;">
                          ${o.unitTags.map(s=>`<span class="badge badge-neutral">${l(s)}</span>`).join("")}
                          <span class="badge ${o.isCorrect?"badge-ok":o.isBlank?"badge-warn":"badge-err"}">
                            ${o.isCorrect?`${p.check()} Corretta`:o.isBlank?"Senza risposta (0)":`${p.x()} Errata`}
                          </span>
                        </div>
                      </div>
                      <div style="font-size: 0.9rem; display: flex; gap: 18px; flex-wrap: wrap; margin-bottom: 4px;">
                        <span>La tua risposta: <strong>${l(o.candidateDisplay)}</strong></span>
                        <span>Soluzione: <strong>${l(o.correctDisplay)}</strong></span>
                      </div>
                      <div style="font-size: 0.87rem; color: var(--ink-muted);">${l(o.feedback)}</div>
                    </article>
                  `).join("")}
      </div>
    `}renderWritingRubricCard(t){let e=w.find(d=>d.id===t),i=this.state.writing[t],a=I(i),o=this.state.writingRubric[t],s=F[t],c=s.every(d=>o[d.id]!==null)?s.reduce((d,u)=>d+o[u.id],0):null;return`
      <div class="question-block" style="margin-bottom: 18px;">
        <div class="review-meta">
          <h3 style="margin: 0;">${l(e.title)}</h3>
          <span class="badge ${c!==null?"badge-ok":"badge-warn"}">
            ${c!==null?`Valutata: ${c} / 10`:a===0?"Testo vuoto — in attesa":"In attesa di valutazione"}
          </span>
        </div>
        <div class="reading-passage" style="font-family: var(--font-sans); font-size: 0.94rem; padding: 14px 16px; margin: 10px 0;">
          ${i.trim()?l(i):"<em>(Nessuna risposta scritta dal candidato)</em>"}
        </div>
        <div style="font-size: 0.85rem; color: var(--ink-muted); margin-bottom: 10px;">
          Parole scritte: <strong class="tabular">${a}</strong> (fascia consigliata: ${e.minWords}–${e.maxWords})
          ${a===0?`<button type="button" class="btn btn-sm" style="margin-left: 10px;" data-action="mark-writing-zero" data-task-id="${t}">Assegna 0/10 (testo vuoto)</button>`:""}
        </div>
        <div class="rubric-grid">
          ${s.map(d=>{let u=o[d.id];return`
                <div class="rubric-row">
                  <div style="max-width: 56ch;">
                    <strong>${l(d.label)} (0–${d.maxPoints})</strong>
                    <div style="font-size: 0.84rem; color: var(--ink-muted);">${l(d.description)}</div>
                  </div>
                  <select
                    class="select-input"
                    aria-label="${l(t)} ${l(d.label)}"
                    data-rubric-task="${t}"
                    data-rubric-crit="${d.id}"
                  >
                    <option value="">—</option>
                    ${Array.from({length:d.maxPoints+1},($,C)=>`<option value="${C}" ${u===C?"selected":""}>${C} / ${d.maxPoints}</option>`).join("")}
                  </select>
                </div>
              `}).join("")}
        </div>
        <label style="display: block; font-size: 0.85rem; font-weight: 600; margin-top: 8px;">
          Note del valutatore (${t}):
          <textarea
            class="textarea-input"
            style="min-height: 70px; margin-top: 4px;"
            data-rubric-notes="${t}"
            placeholder="Commento sui criteri o sugli errori principali..."
          >${l(o.notes)}</textarea>
        </label>
        <details class="transcript-block" style="margin-top: 10px;">
          <summary>Esempio di risposta modello (solo riferimento, non unica soluzione valida)</summary>
          <p style="margin: 8px 0 0; font-size: 0.92rem;">${l(L[t])}</p>
        </details>
      </div>
    `}renderUnit7(){let t=this.state.unit7,e=t.status==="submitted",i=e?V(t.answers):null,a=t.status==="in_progress"&&t.deadlineAt?Math.max(0,Math.ceil((t.deadlineAt-Date.now())/1e3)):600;return`
      <div class="sheet sheet-narrow">
        <h1>Estensione diagnostica — Unità 7 e ripasso del manuale (/12)</h1>
        <p class="lead">
          Sezione diagnostica indipendente (12 quesiti, 1 punto ciascuno, 10 minuti consigliati).
          <strong>Il punteggio di questa sezione è separato e non modifica in alcun modo il risultato dell'esame principale (/100).</strong>
        </p>

        ${t.status==="not_started"?'<button type="button" class="btn btn-primary" data-action="start-unit7">Avvia diagnostica Unità 7 (10 min consigliati)</button>':`
              <div class="btn-row" style="justify-content: space-between; margin-bottom: 18px;">
                <span class="status-chip">
                  ${p.clock()}
                  <span data-unit7-timer>${e?"Completata":B(a)}</span>
                </span>
                <div class="btn-row">
                  ${e?'<button type="button" class="btn" data-action="reset-unit7">Ripeti Unità 7</button>':'<button type="button" class="btn btn-primary" data-action="submit-unit7">Verifica diagnostica Unità 7</button>'}
                </div>
              </div>

              ${i?`<div class="callout callout-ok" style="margin-bottom: 18px;">
                      <strong>Punteggio diagnostica Unità 7 (separato): ${i.correctCount} / 12 (${b(i.percentage)})</strong>
                    </div>`:""}

              <div class="question-list">
                ${S.map(o=>{let s=t.answers[o.id]??"",n=i?.items.find(c=>c.id===o.id);return`
                    <div class="question-block">
                      <div class="question-head">
                        <label class="question-prompt" for="u7-${o.id}">
                          <span class="q-id">${o.id}</span>${l(o.prompt)}
                        </label>
                        ${n?`<span class="badge ${n.isCorrect?"badge-ok":"badge-err"}">${n.isCorrect?"Corretta":"Errata"}</span>`:""}
                      </div>
                      ${o.type==="fill"?`<input
                              id="u7-${o.id}"
                              type="text"
                              class="text-input text-input-wide"
                              value="${l(s)}"
                              data-unit7-fill="${o.id}"
                              autocomplete="off"
                              spellcheck="false"
                              ${e?"disabled":""}
                            />`:`<div class="options-group options-inline">
                              ${(o.options??[]).map(c=>`
                                    <label class="option-label">
                                      <input
                                        type="radio"
                                        name="u7-${o.id}"
                                        value="${l(c.id)}"
                                        data-unit7-choice="${o.id}"
                                        ${s===c.id?"checked":""}
                                        ${e?"disabled":""}
                                      />
                                      <span>${l(c.text)}</span>
                                    </label>
                                  `).join("")}
                            </div>`}
                      ${n?`<div style="margin-top: 8px; font-size: 0.88rem; color: var(--ink-muted);">
                              Soluzione: <strong>${l(n.correctDisplay)}</strong> — ${l(n.feedback)}
                            </div>`:""}
                    </div>
                  `}).join("")}
              </div>
            `}
      </div>
    `}renderDrill(){return`
      <div class="sheet sheet-narrow">
        <h1>Ripasso mirato opzionale (20 esercizi non valutati)</h1>
        <p class="lead">
          Esercizi mirati sulle forme chiave del manuale non incluse nella sezione C principale.
          Le soluzioni rimangono nascoste finché non premi «Verifica». Non incide sul punteggio dell'esame.
        </p>
        <div class="btn-row" style="margin-bottom: 18px;">
          <button type="button" class="btn btn-primary btn-sm" data-action="check-drill-all">Verifica tutti</button>
          <button type="button" class="btn btn-sm" data-action="reset-drill">Azzera esercizi</button>
        </div>
        <div class="question-list">
          ${K.map(t=>{let e=this.state.drill.answers[t.id]??"",i=!!this.state.drill.checked[t.id],a=i?mt(t,e):!1;return`
              <div class="question-block">
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap;">
                  <label for="drill-${t.id}" style="font-size: 0.95rem; font-weight: 500;">
                    <span class="q-id">${t.id}</span>
                    ${l(t.promptBefore)}
                    <input
                      id="drill-${t.id}"
                      type="text"
                      class="text-input cloze-input"
                      value="${l(e)}"
                      data-drill-input="${t.id}"
                      autocomplete="off"
                      spellcheck="false"
                    />
                    ${l(t.promptAfter)}
                  </label>
                  <button type="button" class="btn btn-sm" data-action="check-drill-item" data-drill-id="${t.id}">Verifica</button>
                </div>
                ${i?`<div style="margin-top: 8px; font-size: 0.88rem;">
                        <span class="badge ${a?"badge-ok":"badge-err"}">${a?"Corretta":"Da rivedere"}</span>
                        <span style="margin-left: 8px; color: var(--ink-muted);">Risposta attesa: <strong>${l(t.displayAnswer)}</strong></span>
                      </div>`:""}
              </div>
            `}).join("")}
        </div>
      </div>
    `}renderOral(){let t=this.state.oral,e=T[t.currentTaskIndex]??T[0],i=t.status==="in_progress"&&t.deadlineAt?Math.max(0,Math.ceil((t.deadlineAt-Date.now())/1e3)):600,a=G(t.rubric);return`
      <div class="sheet sheet-narrow">
        <h1>Prova orale opzionale (5–10 minuti · punteggio separato /10)</h1>
        <p class="lead">
          Un prompt alla volta, senza risposte modello durante la prova. Puoi esercitarti ad alta voce in modalità senza microfono
          oppure registrare localmente la tua voce (le registrazioni restano solo in memoria nel browser).
          La prova orale è indipendente dal punteggio principale (/100) e la pronuncia richiede valutazione umana o di un partner.
        </p>

        ${t.status==="not_started"?`<div class="btn-row">
                <button type="button" class="btn btn-primary" data-action="start-oral">Avvia prova orale</button>
              </div>`:t.status==="in_progress"?`
                <div class="btn-row" style="justify-content: space-between; margin-bottom: 16px;">
                  <div class="btn-row">
                    <span class="status-chip">${p.clock()} <span data-oral-timer>${B(i)}</span></span>
                    <span class="badge badge-neutral">Prova ${t.currentTaskIndex+1} di ${T.length} · ${l(e.durationHint)}</span>
                  </div>
                  <button type="button" class="btn btn-sm" data-action="oral-toggle-nomic">
                    ${t.noMicMode?`${p.micOff()} <span>Modalità senza microfono (attiva)</span>`:`${p.mic()} <span>Registrazione microfono (attiva)</span>`}
                  </button>
                </div>

                ${this.oralError?`<div class="callout callout-warn">${l(this.oralError)}</div>`:""}

                <div class="question-block">
                  <h2 style="margin-top: 0;">${l(e.title)}</h2>
                  <p class="instructions-box" style="font-size: 1.04rem;">${l(e.prompt)}</p>
                  ${e.hasImage?`<figure class="scene-frame" style="margin-left: 0; margin-right: 0;">${J}</figure>`:""}
                  ${e.partnerCue?`<div class="callout">
                          <strong>Battuta del partner / esaminatore:</strong> «${l(e.partnerCue)}»
                        </div>`:""}
                  ${t.noMicMode?'<p style="font-size: 0.87rem; color: var(--ink-muted);">Modalità senza microfono attiva: rispondi ad alta voce da solo o con un partner.</p>':`<div class="btn-row" style="margin: 12px 0;">
                          <button type="button" class="btn ${this.recordingTaskId===e.id?"btn-danger":"btn-primary"} btn-sm" data-action="oral-record-toggle" data-oral-task-id="${e.id}">
                            ${p.mic()}
                            <span>${this.recordingTaskId===e.id?"Interrompi registrazione":"Registra localmente"}</span>
                          </button>
                          ${this.oralRecordings[e.id]?`<audio controls src="${this.oralRecordings[e.id]}"></audio>`:""}
                        </div>`}
                  <label style="display: block; font-size: 0.86rem; font-weight: 600; margin-top: 10px;">
                    Appunti del partner / autovalutazione (opzionale):
                    <textarea class="textarea-input" style="min-height: 76px; margin-top: 4px;" data-oral-note="${e.id}" placeholder="Annota parole chiave o punti da rivedere...">${l(t.notes[e.id]??"")}</textarea>
                  </label>
                </div>

                <div class="section-footer">
                  <button type="button" class="btn" data-action="oral-prev" ${t.currentTaskIndex===0?"disabled":""}>
                    ${p.chevronLeft()} <span>Precedente</span>
                  </button>
                  <div class="btn-row">
                    ${t.currentTaskIndex<T.length-1?`<button type="button" class="btn btn-primary" data-action="oral-next"><span>Prossima prova</span> ${p.chevronRight()}</button>`:'<button type="button" class="btn btn-primary" data-action="finish-oral">Concludi e apri rubrica orale (/10)</button>'}
                  </div>
                </div>
              `:`
                <div class="callout callout-ok">
                  <strong>Prova orale conclusa.</strong>
                  Punteggio rubrica (separato): <strong>${a.score!==null?`${a.score} / 10`:"In attesa di valutazione"}</strong>
                </div>
                <p class="lead" style="font-size: 0.9rem;">
                  Nota: la qualità della pronuncia e l'intelligibilità non vengono stimate automaticamente senza valutazione audio da parte di un esaminatore o partner.
                </p>
                <div class="rubric-grid">
                  ${O.map(o=>{let s=t.rubric[o.id];return`
                      <div class="rubric-row">
                        <div>
                          <strong>${l(o.label)} (0–${o.maxPoints})</strong>
                          <div style="font-size: 0.84rem; color: var(--ink-muted);">${l(o.description)}</div>
                        </div>
                        <select class="select-input" aria-label="Orale ${l(o.label)}" data-oral-rubric-crit="${o.id}">
                          <option value="">—</option>
                          ${Array.from({length:o.maxPoints+1},(n,c)=>`<option value="${c}" ${s===c?"selected":""}>${c} / ${o.maxPoints}</option>`).join("")}
                        </select>
                      </div>
                    `}).join("")}
                </div>
                <label style="display: block; font-size: 0.86rem; font-weight: 600; margin-top: 10px;">
                  Note complessive prova orale:
                  <textarea class="textarea-input" style="min-height: 76px; margin-top: 4px;" data-oral-rubric-notes>${l(t.rubric.notes)}</textarea>
                </label>
                <div class="btn-row" style="margin-top: 16px;">
                  <button type="button" class="btn" data-action="reset-oral">Ripeti prova orale</button>
                </div>
              `}
      </div>
    `}renderModal(){if(!this.modal)return"";if(this.modal==="submit_confirm"){let t=this.getAnsweredCount(),e=71-t,i=this.getAnsweredCount("E"),a=this.getFlaggedCount();return`
        <div class="modal-backdrop" role="presentation">
          <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <h2 id="modal-title">Confermi la consegna dell'esame?</h2>
            <p>
              Dopo la consegna le risposte diventeranno di sola lettura e verranno mostrati i punteggi, le correzioni e le trascrizioni audio.
            </p>
            <div class="callout" style="margin-bottom: 18px;">
              <div>Quesiti oggettivi compilati: <strong class="tabular">${t} / 71</strong> (senza risposta: <strong class="tabular">${e}</strong>)</div>
              <div>Prove di scrittura compilate: <strong class="tabular">${i} / 2</strong></div>
              <div>Quesiti contrassegnati da rivedere: <strong class="tabular">${a}</strong></div>
            </div>
            <div class="btn-row" style="justify-content: flex-end;">
              <button type="button" class="btn" data-action="close-modal">Torna all'esame</button>
              <button type="button" class="btn btn-primary" data-action="confirm-submit">Conferma e consegna</button>
            </div>
          </div>
        </div>
      `}return`
      <div class="modal-backdrop" role="presentation">
        <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <h2 id="modal-title">Azzerare il tentativo corrente?</h2>
          <p>
            Tutte le risposte salvate, il conteggio degli ascolti, il timer e la valutazione della scrittura verranno eliminati in modo definitivo.
          </p>
          <div class="btn-row" style="justify-content: flex-end;">
            <button type="button" class="btn" data-action="close-modal">Annulla</button>
            <button type="button" class="btn btn-danger" data-action="confirm-reset">Azzera tutto</button>
          </div>
        </div>
      </div>
    `}},At=document.getElementById("app");At&&new at(At);})();
