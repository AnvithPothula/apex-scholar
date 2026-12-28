import React, { useState } from 'react';
import { Readout, SimCard, btn } from './plot';

// Taking a long Latin sentence apart: the main clause first, then one added piece at a time. AP Latin 2–6. Original to Apex.
// Latin: Pliny, Epistulae 6.7, 6.16, 6.20, 7.27, 10.6 and 10.90, Ovid, Metamorphoses 8 and 15, Vergil, Aeneid, Perpetua, and Sulpicia (public domain). The literal translations were written for this app.
// `la` and `en` hold [text, piece id] in Latin and in English order. `in` names the piece that a piece depends on.
export const SENTENCES = [
  {
    id: 'cloud', unit: 2, label: 'The cloud', from: 'Pliny, 6.16.4',
    la: [['Nonum Kal. Septembres', 'date'], ['hora fere septima', 'hour'], ['mater mea indicat ei', 'main'], ['apparere nubem', 'said'], ['inusitata et magnitudine et specie.', 'kind']],
    en: [['On the ninth day before the Kalends of September,', 'date'], ['at about the seventh hour,', 'hour'], ['my mother points out to him', 'main'], ['that a cloud', 'said'], ['of unusual size and shape', 'kind'], ['is appearing', 'said']],
    pieces: {
      date: { kind: 'Date', why: 'The Romans counted back from fixed days. Nine days before September 1, counting both ends, is August 24.' },
      hour: { kind: 'Ablative of time when', why: 'Hora septima is ablative. The day had 12 hours from sunrise, so the seventh hour starts at about noon.' },
      main: { kind: 'Main clause', why: 'Indicat is a present tense verb used for a past event, which makes the story vivid. Ei is dative.' },
      said: { kind: 'Indirect statement', why: 'After a verb of showing, the subject (nubem) is accusative and the verb (apparere) is an infinitive.' },
      kind: { kind: 'Ablative of description', why: 'Magnitudine and specie are ablative and say what the cloud was like.', in: 'said' },
    },
  },
  {
    id: 'helm', unit: 2, label: 'Into danger', from: 'Pliny, 6.16.10',
    la: [['rectumque cursum recta gubernacula in periculum tenet', 'main'], ['adeo solutus metu,', 'free'], ['ut omnes illius mali motus omnes figuras', 'result'], ['ut deprenderat oculis', 'as'], ['dictaret enotaretque.', 'result']],
    en: [['and he holds a straight course and a straight rudder into the danger,', 'main'], ['so free from fear', 'free'], ['that he dictated and noted all the movements, all the shapes of that evil', 'result'], ['as he had caught them with his eyes', 'as']],
    pieces: {
      main: { kind: 'Main clause', why: 'Tenet is the main verb. It has two objects: cursum and gubernacula.' },
      free: { kind: 'Participle phrase', why: 'Solutus (freed) agrees with the subject. Metu is ablative: free from fear. Adeo (so) tells you to expect a result.' },
      result: { kind: 'Result clause', why: 'Ut with the subjunctives dictaret and enotaret, after adeo: “so … that.”', in: 'free' },
      as: { kind: 'Ut with the indicative', why: 'Deprenderat is indicative, so this ut means “as.” It is not a result or a purpose.', in: 'result' },
    },
  },
  {
    id: 'calm', unit: 2, label: 'Calming a friend', from: 'Pliny, 6.16.12',
    la: [['Quo tunc', 'wind'], ['avunculus meus', 'main'], ['secundissimo invectus,', 'wind'], ['complectitur trepidantem consolatur hortatur,', 'main'], ['utque timorem eius sua securitate leniret,', 'aim'], ['deferri in balineum', 'bath'], ['iubet', 'main']],
    en: [['My uncle', 'main'], [', carried in by this wind, which was then very favorable,', 'wind'], ['embraces the frightened man, comforts him, encourages him, and', 'main'], [', to ease that man’s fear by his own calm,', 'aim'], ['gives the order', 'main'], ['to be carried to the bath', 'bath']],
    pieces: {
      main: { kind: 'Main clause', why: 'One subject and four verbs: complectitur, consolatur, hortatur, iubet. The first three are deponent: passive forms with active meanings.' },
      wind: { kind: 'Participle phrase', why: 'Quo starts a new sentence, so translate it as “this.” It refers to the wind. Secundissimo is superlative: very favorable.' },
      aim: { kind: 'Purpose clause', why: 'Ut with the subjunctive leniret says what he wants to do.' },
      bath: { kind: 'Infinitive after iubet', why: 'Deferri is a present passive infinitive: to be carried.' },
    },
  },
  {
    id: 'carts', unit: 2, label: 'The carriages', from: 'Pliny, 6.20.8',
    la: [['Nam vehicula', 'main'], ['quae produci iusseramus,', 'who'], ['quamquam in planissimo campo,', 'though'], ['in contrarias partes agebantur, ac ne', 'main'], ['lapidibus', 'stones'], ['quidem', 'main'], ['fulta', 'stones'], ['in eodem vestigio quiescebant.', 'main']],
    en: [['For the carriages', 'main'], ['that we had ordered to be brought out', 'who'], [', although on very level ground,', 'though'], ['were being driven in opposite directions, and did not stay in the same place,', 'main'], ['even when propped with stones', 'stones']],
    pieces: {
      main: { kind: 'Main clause', why: 'Vehicula is the subject of both agebantur and quiescebant. Ne … quidem means “not even” and goes around the word it stresses.' },
      who: { kind: 'Relative clause', why: 'Quae matches vehicula: neuter plural. Iusseramus is pluperfect: we had ordered.' },
      though: { kind: 'Quamquam phrase', why: 'There is no verb. Supply “they were.” Planissimo is superlative: very level.' },
      stones: { kind: 'Participle phrase', why: 'Fulta (propped) agrees with vehicula. Lapidibus is ablative of means: with stones.' },
    },
  },
  {
    id: 'groan', unit: 2, label: 'Not a groan', from: 'Pliny, 6.20.17',
    la: [['Possem gloriari', 'main'], ['non gemitum mihi, non vocem parum fortem in tantis periculis excidisse,', 'boast'], ['nisi', 'if'], ['me cum omnibus, omnia mecum perire', 'belief'], ['misero, magno tamen mortalitatis solacio credidissem.', 'if']],
    en: [['I could boast', 'main'], ['that no groan and no cry without courage escaped me in such great dangers,', 'boast'], ['if I had not believed, as a sad but great comfort for being mortal,', 'if'], ['that I was dying with everyone, and everything with me', 'belief']],
    pieces: {
      main: { kind: 'Main clause', why: 'Possem is imperfect subjunctive: I could (but I don’t).' },
      boast: { kind: 'Indirect statement', why: 'After gloriari, gemitum and vocem are accusative subjects of the infinitive excidisse.' },
      if: { kind: 'Condition', why: 'Nisi (if not) with the pluperfect subjunctive credidissem: it is contrary to fact.' },
      belief: { kind: 'Indirect statement', why: 'After credidissem. Perire serves both halves: me perire and omnia perire.', in: 'if' },
    },
  },
  {
    id: 'chains', unit: 3, label: 'Chains at night', from: 'Pliny, 7.27.5',
    la: [['Per silentium noctis', 'when'], ['sonus ferri, et', 'main'], ['si attenderes acrius,', 'if'], ['strepitus vinculorum', 'main'], ['longius primo, deinde e proximo', 'where'], ['reddebatur.', 'main']],
    en: [['In the silence of the night', 'when'], ['the sound of iron and', 'main'], [', if you listened more closely,', 'if'], ['the rattle of chains', 'main'], [', at first farther away, then from close by,', 'where'], ['was heard', 'main']],
    pieces: {
      main: { kind: 'Main clause', why: 'Reddebatur is imperfect passive: it was given back, or was heard, again and again. It is singular and goes with each noise in turn.' },
      when: { kind: 'Per with the accusative', why: 'Per means “through” or “during.” Noctis is genitive: of the night.' },
      if: { kind: 'Condition', why: 'Si means “if.” Attenderes is imperfect subjunctive: if you listened. Acrius is a comparative adverb.' },
      where: { kind: 'Adverbs of place and time', why: 'Longius is comparative: farther away. Primo … deinde means “at first … then.” The noise is coming closer.' },
    },
  },
  {
    id: 'busy', unit: 3, label: 'A busy mind', from: 'Pliny, 7.27.7',
    la: [['Ipse', 'main'], ['ad scribendum', 'gerund'], ['animum oculos manum intendit,', 'main'], ['ne vacua mens', 'aim'], ['audita simulacra et inanes', 'what'], ['sibi', 'aim'], ['metus', 'what'], ['fingeret.', 'aim']],
    en: [['He himself directs his mind, eyes and hand', 'main'], ['to writing', 'gerund'], [', so that his idle mind would not invent', 'aim'], ['the ghosts he had heard about and empty fears', 'what'], ['for itself', 'aim']],
    pieces: {
      main: { kind: 'Main clause', why: 'Intendit has three objects with no “and” between them: animum, oculos, manum.' },
      gerund: { kind: 'Gerund with ad', why: 'Scribendum is a noun made from scribo. Ad with a gerund shows purpose: to writing, for writing.' },
      aim: { kind: 'Negative purpose clause', why: 'Ne with the subjunctive fingeret: so that … not. Its subject is vacua mens, and sibi refers back to it.' },
      what: { kind: 'Objects of fingeret', why: 'Audita is a participle with simulacra: ghosts that had been heard about. Inanes goes with metus, which is accusative plural here.', in: 'aim' },
    },
  },
  {
    id: 'water', unit: 3, label: 'A thirsty colony', from: 'Pliny, 10.90.2',
    la: [['Pecunia', 'main'], ['curantibus nobis', 'abl'], ['contracta', 'money'], ['non deerit,', 'main'], ['si tu, domine, hoc genus operis', 'if'], ['et salubritati et amoenitati valde sitientis coloniae', 'dat'], ['indulseris.', 'if']],
    en: [['The money', 'main'], [', collected', 'money'], ['with us taking care of it', 'abl'], [',', 'money'], ['will not be lacking', 'main'], [', if you, my lord, grant this kind of work', 'if'], ['to both the health and the pleasure of a very thirsty colony', 'dat']],
    pieces: {
      main: { kind: 'Main clause', why: 'Deerit is the future of desum, to be lacking.' },
      money: { kind: 'Perfect passive participle', why: 'Contracta agrees with pecunia: having been collected.' },
      abl: { kind: 'Ablative absolute', why: 'Curantibus nobis: a pronoun and a present participle, both ablative.', in: 'money' },
      if: { kind: 'Condition', why: 'Indulseris is future perfect: if you (will) have granted. English uses the present. Domine is vocative.' },
      dat: { kind: 'Datives with indulgeo', why: 'Et … et means “both … and.” Sitientis is a present participle in the genitive, with coloniae.', in: 'if' },
    },
  },
  {
    id: 'advice', unit: 3, label: 'A missed step', from: 'Pliny, 10.6.1',
    la: [['Sed cum annos eius et censum', 'when'], ['sicut praeceperas', 'as'], ['ederem,', 'when'], ['admonitus sum', 'main'], ['a peritioribus', 'who'], ['debuisse me ante ei Alexandrinam civitatem impetrare, deinde Romanam,', 'said'], ['quoniam esset Aegyptius.', 'why']],
    en: [['But when I was reporting his age and property', 'when'], [', as you had instructed', 'as'], [',', 'when'], ['I was advised', 'main'], ['by more experienced people', 'who'], ['that I ought to have obtained Alexandrian citizenship for him first, then Roman', 'said'], [', because he was an Egyptian', 'why']],
    pieces: {
      main: { kind: 'Main clause', why: 'Admonitus sum is perfect passive: I was advised.' },
      when: { kind: 'Cum clause', why: 'Cum with the imperfect subjunctive ederem: when I was reporting.' },
      as: { kind: 'Sicut clause', why: 'Praeceperas is pluperfect indicative: as you had instructed.', in: 'when' },
      who: { kind: 'Ablative of agent', why: 'A or ab with a person after a passive verb: by. Peritioribus is a comparative adjective used as a noun.' },
      said: { kind: 'Indirect statement', why: 'After admonitus sum, me is the accusative subject of the infinitive debuisse. Ante is an adverb here: first.' },
      why: { kind: 'Reason', why: 'Esset is subjunctive because this is the advisers’ reason, reported by Pliny.', in: 'said' },
    },
  },
  {
    id: 'longing', unit: 3, label: 'Her letters', from: 'Pliny, 6.7.3',
    la: [['Sed eo magis', 'main'], ['ad desiderium tui', 'for'], ['accendor:', 'main'], ['nam', 'why'], ['cuius litterae tantum habent suavitatis,', 'whose'], ['huius sermonibus quantum dulcedinis inest!', 'why']],
    en: [['But I am set on fire all the more', 'main'], ['with longing for you', 'for'], [': for how much sweetness there is in the conversation of the woman', 'why'], ['whose letters have so much charm', 'whose']],
    pieces: {
      main: { kind: 'Main clause', why: 'Accendor is passive: I am set on fire. It is a metaphor. Eo magis means “all the more.”' },
      for: { kind: 'Ad phrase', why: 'Literally “to a longing.” Tui is genitive and shows the object of the longing: for you.' },
      why: { kind: 'Reason, as an exclamation', why: 'Dulcedinis is genitive with quantum: how much (of) sweetness. Sermonibus is dative after inest: is in.' },
      whose: { kind: 'Relative clause', why: 'Cuius is genitive: whose. It comes before huius, the word it describes. Suavitatis is genitive with tantum.', in: 'why' },
    },
  },
  {
    id: 'wings', unit: 4, label: 'The middle path', from: 'Ovid, Met. 8.203–205',
    la: [['Medio … ut limite curras,', 'cmd'], ['Icare,', 'voc'], ['moneo,', 'main'], ['ne,', 'fear'], ['si demissior ibis,', 'low'], ['unda gravet pennas,', 'fear'], ['si celsior,', 'high'], ['ignis adurat.', 'fear']],
    en: [['I advise you', 'main'], [', Icarus,', 'voc'], ['to run along the middle path', 'cmd'], [', so that', 'fear'], [', if you go too low,', 'low'], ['the water will not weigh down your wings, and', 'fear'], [', if you go too high,', 'high'], ['the fire will not burn them', 'fear']],
    pieces: {
      main: { kind: 'Main clause', why: 'Moneo is the main verb: I advise. It comes in the middle of the advice.' },
      voc: { kind: 'Vocative', why: 'Icare is the vocative of Icarus: the person he speaks to.' },
      cmd: { kind: 'Indirect command', why: 'Ut with the subjunctive curras after moneo. Medio goes with limite: the pair is ablative and shows the route.' },
      fear: { kind: 'Negative purpose clause', why: 'Ne with the subjunctives gravet and adurat: so that … not.' },
      low: { kind: 'Condition', why: 'Ibis is future: if you (will) go. Demissior is comparative: lower, or too low.', in: 'fear' },
      high: { kind: 'Condition', why: 'Supply ibis again. Celsior is comparative: higher, or too high.', in: 'fear' },
    },
  },
  {
    id: 'proem', unit: 4, label: 'The first sentence', from: 'Vergil, Aeneid 1.1–3',
    la: [['Arma virumque cano,', 'main'], ['Troiae', 'from'], ['qui primus', 'who'], ['ab oris', 'from'], ['Italiam,', 'to'], ['fato profugus,', 'exile'], ['Laviniaque', 'to'], ['venit', 'who'], ['litora.', 'to']],
    en: [['I sing of arms and of a man', 'main'], [', who first came', 'who'], [', an exile because of fate,', 'exile'], ['to Italy and the shores of Lavinium', 'to'], ['from the coast of Troy', 'from']],
    pieces: {
      main: { kind: 'Main clause', why: 'Cano is the main verb. Its objects come first: arma and virum.' },
      who: { kind: 'Relative clause', why: 'Qui refers to virum: the man is Aeneas. Venit is perfect here: came.' },
      from: { kind: 'Ab with the ablative', why: 'Ab oris: from the shores. Troiae is genitive and stands two words before its phrase.', in: 'who' },
      to: { kind: 'Accusatives of place to which', why: 'Italiam and litora have no preposition. Prose would use ad or in. Lavinia is an adjective and goes with litora.', in: 'who' },
      exile: { kind: 'Description of the man', why: 'Profugus agrees with qui. Fato is ablative of cause: because of fate, or by fate.', in: 'who' },
    },
  },
  {
    id: 'rumor', unit: 4, label: 'What Juno heard', from: 'Vergil, Aeneid 1.19–20',
    la: [['Progeniem', 'said'], ['sed enim', 'main'], ['Troiano a sanguine', 'blood'], ['duci', 'said'], ['audierat,', 'main'], ['Tyrias olim quae verteret arces.', 'who']],
    en: [['But in fact she had heard', 'main'], ['that a line of descendants was being drawn', 'said'], ['from Trojan blood', 'blood'], ['that would one day overturn the Tyrian strongholds', 'who']],
    pieces: {
      main: { kind: 'Main clause', why: 'Audierat is short for audiverat, pluperfect: she had heard. The subject is Juno.' },
      said: { kind: 'Indirect statement', why: 'After audierat, progeniem is the accusative subject of the passive infinitive duci.' },
      blood: { kind: 'Ablative of origin', why: 'Troiano a sanguine: the preposition stands between the adjective and its noun.', in: 'said' },
      who: { kind: 'Relative clause with a purpose', why: 'Quae refers to progeniem. The subjunctive verteret shows what the line was meant to do. Tyrias goes with arces, five words later.', in: 'said' },
    },
  },
  {
    id: 'lucky', unit: 4, label: 'Three times lucky', from: 'Vergil, Aeneid 1.94–96',
    la: [['O terque quaterque beati,', 'main'], ['quis', 'who'], ['ante ora patrum', 'before'], ['Troiae sub moenibus altis', 'under'], ['contigit oppetere!', 'who']],
    en: [['O three and four times fortunate', 'main'], ['are those to whom it fell to die', 'who'], ['before the faces of their fathers', 'before'], ['under the high walls of Troy', 'under']],
    pieces: {
      main: { kind: 'Exclamation', why: 'Beati is vocative plural. Aeneas calls out to the men who died at Troy. There is no verb.' },
      who: { kind: 'Relative clause', why: 'Quis is a short form of quibus, dative plural: to whom. Contigit is impersonal: it happened, it fell to.' },
      before: { kind: 'Ante with the accusative', why: 'Ora is the plural of os, face or mouth. Patrum is genitive plural.', in: 'who' },
      under: { kind: 'Sub with the ablative', why: 'Moenibus altis goes with sub. Troiae is genitive and comes first.', in: 'who' },
    },
  },
  {
    id: 'spear', unit: 4, label: 'If only', from: 'Vergil, Aeneid 2.54–56',
    la: [['Et, si fata deum, si mens non laeva fuisset,', 'if'], ['impulerat', 'main'], ['ferro', 'means'], ['Argolicas foedare latebras,', 'to'], ['Troiaque nunc staret.', 'now']],
    en: [['And he would have driven us', 'main'], ['to tear open the Greek hiding place', 'to'], ['with iron', 'means'], [', if the fates of the gods and our own minds had not been set against us,', 'if'], ['and Troy would now be standing', 'now']],
    pieces: {
      main: { kind: 'Main clause', why: 'Impulerat is indicative, literally “he had driven us.” You expect a subjunctive. The indicative shows how close it came.' },
      to: { kind: 'Infinitive with impulerat', why: 'Foedare: to spoil or tear open. Argolicas … latebras goes around the infinitive.' },
      means: { kind: 'Ablative of means', why: 'Ferro is literally “with iron,” so with weapons.', in: 'to' },
      if: { kind: 'Condition', why: 'Fuisset is pluperfect subjunctive: it is contrary to fact in the past. Deum is short for deorum.' },
      now: { kind: 'Present result', why: 'Staret is imperfect subjunctive with nunc: contrary to fact now.' },
    },
  },
  {
    id: 'crime', unit: 4, label: 'They blame him', from: 'Vergil, Aeneid 2.229–231',
    la: [['Et scelus expendisse merentem', 'said'], ['Laocoonta', 'said'], ['ferunt,', 'main'], ['sacrum qui', 'who'], ['cuspide', 'tip'], ['robur laeserit', 'who'], ['et tergo sceleratam intorserit hastam.', 'back']],
    en: [['And they say', 'main'], ['that Laocoön deserved it and has paid for his crime', 'said'], [', because he damaged the sacred wood', 'who'], ['with his spear point', 'tip'], ['and hurled his wicked spear into its back', 'back']],
    pieces: {
      main: { kind: 'Main clause', why: 'Ferunt here means “they say.” The subject is the crowd.' },
      said: { kind: 'Indirect statement', why: 'Laocoonta is a Greek accusative and the subject of the infinitive expendisse. Merentem agrees with it: deserving it.' },
      who: { kind: 'Relative clause that gives a reason', why: 'Laeserit is subjunctive: this is the crowd’s reason, not a fact that Aeneas accepts.', in: 'said' },
      tip: { kind: 'Ablative of means', why: 'Cuspide: with the point of his spear.', in: 'who' },
      back: { kind: 'Second half of the clause', why: 'Intorserit has the same subject. Tergo is dative: into its back. Sceleratam goes with hastam.', in: 'who' },
    },
  },
  {
    id: 'child', unit: 5, label: 'A little Aeneas', from: 'Vergil, Aeneid 4.327–330',
    la: [['saltem si qua mihi de te suscepta fuisset', 'had'], ['ante fugam', 'before'], ['suboles,', 'had'], ['si quis mihi parvulus aula luderet Aeneas,', 'were'], ['qui te tamen ore referret,', 'who'], ['non equidem omnino capta ac deserta viderer.', 'main']],
    en: [['I would not seem altogether captured and abandoned', 'main'], [', if at least I had had some child by you', 'had'], ['before you fled', 'before'], [', if some little Aeneas were playing in my palace', 'were'], ['who would still recall you by his face', 'who']],
    pieces: {
      main: { kind: 'Main clause', why: 'Viderer is imperfect subjunctive: I would seem. It is the result of the two if clauses, and none of it is true.' },
      had: { kind: 'Contrary to fact, in the past', why: 'Pluperfect subjunctive: if I had had, but I didn’t. After si, qua is short for aliqua, and it goes with suboles.' },
      before: { kind: 'Ante with the accusative', why: 'Ante fugam: before your flight.', in: 'had' },
      were: { kind: 'Contrary to fact, now', why: 'Imperfect subjunctive: if he were playing, but he isn’t. Parvulus is a diminutive: a tiny little Aeneas.' },
      who: { kind: 'Relative clause', why: 'Qui is the child. Ore is ablative: by his face. Referret means to bring back, recall.', in: 'were' },
    },
  },
  {
    id: 'thanks', unit: 5, label: 'I will not deny it', from: 'Vergil, Aeneid 4.333–336',
    la: [['ego', 'main'], ['te,', 'said'], ['quae plurima fando enumerare vales,', 'which'], ['numquam, regina, negabo', 'main'], ['promeritam,', 'said'], ['nec me meminisse pigebit Elissae', 'elissa'], ['dum memor ipse mei, dum spiritus hos regit artus.', 'while']],
    en: [['Queen, I will never deny', 'main'], ['that you have earned my thanks', 'said'], ['for the very many things that you can list in speaking', 'which'], [', and I will not be sorry to remember Elissa', 'elissa'], ['as long as I remember myself, as long as breath rules these limbs', 'while']],
    pieces: {
      main: { kind: 'Main clause', why: 'Negabo is future: I will never deny.' },
      said: { kind: 'Indirect statement', why: 'After negabo, te is the accusative subject and promeritam (esse) the infinitive. Esse is left out.' },
      which: { kind: 'Relative clause', why: 'Quae plurima: the very many things which. Fando is a gerund in the ablative: by speaking.', in: 'said' },
      elissa: { kind: 'Second main clause', why: 'Pigebit is impersonal: it will not displease me. Memini takes the genitive, Elissae. Elissa is Dido’s other name.' },
      while: { kind: 'Two dum clauses', why: 'Memor also takes a genitive, mei. Sum is left out: while I am mindful of myself.', in: 'elissa' },
    },
  },
  {
    id: 'moon', unit: 5, label: 'Like the moon', from: 'Vergil, Aeneid 6.450–455',
    la: [['inter quas Phoenissa recens a vulnere Dido errabat silva in magna;', 'main'], ['quam', 'when'], ['Troius heros', 'tears'], ['ut primum iuxta stetit agnovitque per umbras obscuram,', 'when'], ['qualem', 'moon'], ['primo', 'month'], ['qui', 'who'], ['surgere', 'rise'], ['mense', 'month'], ['aut videt aut vidisse putat', 'who'], ['per nubila', 'rise'], ['lunam,', 'moon'], ['demisit lacrimas dulcique adfatus amore est', 'tears']],
    en: [['Among them Phoenician Dido, fresh from her wound, was wandering in a great wood', 'main'], [', and the Trojan hero shed tears and spoke to her with sweet love', 'tears'], ['as soon as he stood near and recognized her, dim among the shadows', 'when'], [', like the moon', 'moon'], ['that someone sees, or thinks that he has seen,', 'who'], ['rising through the clouds', 'rise'], ['at the start of the month', 'month']],
    pieces: {
      main: { kind: 'Main clause', why: 'Phoenissa … Dido is the subject, and recens agrees with her. Errabat is imperfect: she was wandering.' },
      tears: { kind: 'Second main clause', why: 'Troius heros is the subject. Its two verbs, demisit and adfatus est, come four lines later.' },
      when: { kind: 'Ut with the indicative', why: 'Ut primum means as soon as. Quam is Dido, the object of agnovit, and obscuram agrees with quam.', in: 'tears' },
      moon: { kind: 'Simile', why: 'Qualem … lunam: just like the moon. Both are accusative, like quam and obscuram.', in: 'when' },
      who: { kind: 'Relative clause', why: 'Qui has no antecedent: a person who. Vidisse is a perfect infinitive after putat: thinks that he has seen.', in: 'moon' },
      rise: { kind: 'Infinitive', why: 'Surgere depends on videt: sees it rising.', in: 'who' },
      month: { kind: 'Ablative of time', why: 'Primo … mense: at the first part of the month, when the moon is only a thin crescent.', in: 'rise' },
    },
  },
  {
    id: 'exile', unit: 5, label: 'Metabus runs', from: 'Vergil, Aeneid 11.539–543',
    la: [['pulsus ob invidiam regno virisque superbas', 'driven'], ['Priverno antiqua', 'when'], ['Metabus', 'main'], ['cum excederet urbe,', 'when'], ['infantem', 'main'], ['fugiens media inter proelia belli', 'fleeing'], ['sustulit exsilio comitem,', 'main'], ['matrisque vocavit nomine Casmillae', 'name'], ['mutata parte', 'part'], ['Camillam.', 'name']],
    en: [['Metabus took his baby along as a companion for his exile', 'main'], ['when he was leaving the ancient city of Privernum', 'when'], [', driven from his kingdom because of hatred and his arrogant strength', 'driven'], [', fleeing through the middle of the battles of the war', 'fleeing'], [', and he called her Camilla from the name of her mother, Casmilla', 'name'], [', with part of it changed', 'part']],
    pieces: {
      main: { kind: 'Main clause', why: 'Sustulit is the perfect of tollo. Comitem stands beside infantem: the baby as a companion. Exsilio is dative: for his exile.' },
      when: { kind: 'Cum clause', why: 'Cum with the imperfect subjunctive excederet: when he was leaving. Cum comes late, after three words of its own clause.' },
      driven: { kind: 'Perfect passive participle', why: 'Pulsus agrees with Metabus. Regno is ablative of separation: from his kingdom.', in: 'when' },
      fleeing: { kind: 'Present participle', why: 'Fugiens is nominative, so it is Metabus who flees. Media goes with proelia.' },
      name: { kind: 'Second main clause', why: 'Vocavit … Camillam. Matris and Casmillae are genitive, and nomine is ablative.' },
      part: { kind: 'Ablative absolute', why: 'Mutata parte: with a part changed. Casmilla loses its s.', in: 'name' },
    },
  },
  {
    id: 'names', unit: 5, label: 'Keep the name', from: 'Vergil, Aeneid 12.819–824',
    la: [['illud te,', 'main'], ['nulla fati quod lege tenetur,', 'which'], ['pro Latio obtestor, pro maiestate tuorum:', 'main'], ['cum iam conubiis pacem felicibus (esto) component, cum iam leges et foedera iungent,', 'when'], ['ne vetus indigenas nomen mutare Latinos', 'order'], ['neu Troas fieri', 'become'], ['iubeas', 'order'], ['Teucrosque vocari', 'become']],
    en: [['I beg this of you for Latium, for the dignity of your own people', 'main'], [', a thing that no law of fate controls', 'which'], [':', 'order'], ['when they soon make peace with happy marriages (so be it), when they soon join laws and treaties,', 'when'], ['do not order the native Latins to change their old name', 'order'], ['or to become Trojans and be called Teucrians', 'become']],
    pieces: {
      main: { kind: 'Main clause', why: 'Obtestor is deponent, so it is active: I beg. It has two objects, te and illud. The subject is Juno.' },
      which: { kind: 'Relative clause', why: 'Quod refers to illud. Literally: which is held by no law of fate. Tenetur is passive.' },
      order: { kind: 'Indirect command', why: 'Ne … iubeas is what she begs for. Iubeas takes an accusative and an infinitive: Latinos … mutare.' },
      when: { kind: 'Two cum clauses', why: 'Cum with the future indicative, component and iungent: when they will make, when they will join.', in: 'order' },
      become: { kind: 'Two more infinitives', why: 'Neu means and not. Fieri is the infinitive of fio, and vocari is passive: to be called.', in: 'order' },
    },
  },
  {
    id: 'belt', unit: 5, label: 'The belt', from: 'Vergil, Aeneid 12.940–944',
    la: [['et iam iamque magis cunctantem flectere sermo coeperat,', 'main'], ['infelix umero cum apparuit alto balteus', 'when'], ['et notis fulserunt cingula bullis', 'shone'], ['Pallantis pueri,', 'boy'], ['victum quem vulnere Turnus straverat', 'whom'], ['atque umeris inimicum insigne gerebat.', 'wore']],
    en: [['And now the speech had begun to move him more and more as he hesitated', 'main'], [', when the unlucky sword belt appeared high on the shoulder', 'when'], ['and the strap gleamed with its familiar studs', 'shone'], [', the belt of young Pallas', 'boy'], [', whom Turnus had beaten and laid low with a wound', 'whom'], [', and now he was wearing his enemy’s badge on his own shoulders', 'wore']],
    pieces: {
      main: { kind: 'Main clause', why: 'Sermo is the subject. Coeperat is pluperfect: it had begun. Cunctantem is Aeneas, who is hesitating.' },
      when: { kind: 'Cum with the indicative', why: 'This cum brings the turning point: when suddenly. Infelix waits for its noun, balteus, until the next line.' },
      shone: { kind: 'Second half of the clause', why: 'Notis … bullis is ablative: with familiar studs. Aeneas knows them.', in: 'when' },
      boy: { kind: 'Genitive of possession', why: 'Pallantis pueri: of the boy Pallas. The name comes first in its line.', in: 'when' },
      whom: { kind: 'Relative clause', why: 'Quem is Pallas, and victum agrees with him: whom, beaten, Turnus had laid low.', in: 'boy' },
      wore: { kind: 'Second half of the clause', why: 'Gerebat is imperfect: he was wearing it. The subject is still Turnus.', in: 'whom' },
    },
  },
  {
    id: 'plea', unit: 6, label: 'The plea', from: 'Perpetua, Passio 5',
    la: [['Miserere, filia, canis meis;', 'main'], ['miserere patri,', 'again'], ['si dignus sum', 'if'], ['a te pater vocari;', 'called']],
    en: [['Have pity, daughter, on my gray hairs', 'main'], ['; have pity on your father', 'again'], [', if I am worthy', 'if'], ['to be called father by you', 'called']],
    pieces: {
      main: { kind: 'Main clause', why: 'Miserere looks like an infinitive, but it is the imperative of the deponent misereor. It takes a dative here: canis meis. Filia is vocative.' },
      again: { kind: 'The verb again', why: 'The second miserere has patri in the dative. The repetition at the start is anaphora.' },
      if: { kind: 'Condition', why: 'Si with the indicative sum. He is the father, so the “if” is a reproach.', in: 'again' },
      called: { kind: 'Infinitive with dignus', why: 'Vocari is a present passive infinitive: worthy to be called. A te is the agent: by you.', in: 'if' },
    },
  },
  {
    id: 'birthday', unit: 6, label: 'The birthday', from: 'Sulpicia, birthday poem 1–2',
    la: [['Invisus natalis adest,', 'main'], ['qui', 'who'], ['rure molesto et', 'where'], ['sine Cerintho', 'without'], ['tristis agendus erit.', 'who']],
    en: [['My hateful birthday is here', 'main'], [', which will have to be spent sadly', 'who'], ['in the tiresome countryside', 'where'], ['and without Cerinthus', 'without']],
    pieces: {
      main: { kind: 'Main clause', why: 'Natalis is the birthday, with dies left out. Invisus (hateful) is the first word of the poem.' },
      who: { kind: 'Relative clause', why: 'Agendus erit is a gerundive with a future of sum: it will have to be spent. Tristis agrees with qui, the birthday.' },
      where: { kind: 'Ablative of place', why: 'Rure is “in the countryside.” Like Romae and domi, rus needs no preposition.', in: 'who' },
      without: { kind: 'Prepositional phrase', why: 'Sine takes the ablative. Cerinthus is the name she uses for the man she loves.', in: 'who' },
    },
  },
  {
    id: 'polites', unit: 6, label: 'Polites runs', from: 'Vergil, Aeneid 2.526–529',
    la: [['Ecce autem', 'main'], ['elapsus Pyrrhi de caede', 'escaped'], ['Polites,', 'main'], ['unus natorum Priami,', 'son'], ['per tela, per hostis', 'through'], ['porticibus longis fugit', 'main'], ['et vacua atria lustrat', 'rooms'], ['saucius.', 'hurt']],
    en: [['But look, Polites', 'main'], [', having slipped away from the slaughter of Pyrrhus,', 'escaped'], [', one of the sons of Priam,', 'son'], ['flees down the long colonnades', 'main'], ['through weapons, through enemies,', 'through'], ['and crosses the empty halls', 'rooms'], [', wounded', 'hurt']],
    pieces: {
      main: { kind: 'Main clause', why: 'Polites is the subject and fugit is the verb. Porticibus longis is ablative: along the long colonnades. The present tense makes the story vivid.' },
      escaped: { kind: 'Participle phrase', why: 'Elapsus is the perfect participle of a deponent verb, so it is active: having slipped away. Pyrrhi is the killer, not the victim.' },
      son: { kind: 'Apposition', why: 'Unus renames Polites. Natorum is a partitive genitive: one of the sons.' },
      through: { kind: 'Two prepositional phrases', why: 'Per … per is anaphora with no “and.” Hostis is an accusative plural, the same as hostes.' },
      rooms: { kind: 'Second main verb', why: 'Lustrat has atria as its object. Vacua (empty) shows that nobody is left to help him.' },
      hurt: { kind: 'Adjective held back', why: 'Saucius agrees with Polites, but it waits until the next line. This is enjambment.' },
    },
  },
  {
    id: 'curse', unit: 6, label: 'Priam’s curse', from: 'Vergil, Aeneid 2.535–539',
    la: [['at tibi', 'main'], ['pro scelere, pro talibus ausis', 'for'], ['di,', 'main'], ['si qua est caelo pietas', 'if'], ['quae talia curet,', 'which'], ['persolvant grates dignas et praemia reddant debita,', 'main'], ['qui nati coram me cernere letum fecisti', 'who'], ['et patrios foedasti funere vultus.', 'and']],
    en: [['But may the gods pay you the thanks you deserve and give you the rewards you are owed', 'main'], ['for your crime, for such outrages', 'for'], [', if there is any goodness in heaven', 'if'], ['that cares about such things', 'which'], [', you who made me see my son’s death face to face', 'who'], ['and stained a father’s face with a killing', 'and']],
    pieces: {
      main: { kind: 'Main clause', why: 'Di is the subject. Persolvant and reddant are present subjunctives that make a wish: may the gods pay. “Thanks” and “rewards” are bitter: he means punishment.' },
      for: { kind: 'Two prepositional phrases', why: 'Pro takes the ablative. The repeated pro builds up his anger.' },
      if: { kind: 'Condition', why: 'After si, qua means “any.” Caelo is ablative: in heaven.' },
      which: { kind: 'Relative clause', why: 'Curet is subjunctive because it describes a type: the kind of goodness that cares.', in: 'if' },
      who: { kind: 'Relative clause', why: 'Qui goes with tibi, so the verb is “you”: fecisti. Nati is genitive with letum: the death of my son.' },
      and: { kind: 'Second half of the clause', why: 'Foedasti is short for foedavisti. Patrios … vultus means the face of a father.', in: 'who' },
    },
  },
  {
    id: 'omens', unit: 6, label: 'Signs in the sky', from: 'Ovid, Metamorphoses 15.783–785',
    la: [['arma', 'arms'], ['ferunt', 'main'], ['inter nigras crepitantia nubes', 'crash'], ['terribilesque tubas', 'horns'], ['auditaque', 'heard'], ['cornua', 'horns'], ['caelo', 'heard'], ['praemonuisse nefas.', 'arms']],
    en: [['People say', 'main'], ['that weapons', 'arms'], ['crashing among black clouds', 'crash'], ['and terrifying trumpets and horns', 'horns'], ['heard in the sky', 'heard'], ['gave warning of the crime', 'arms']],
    pieces: {
      main: { kind: 'Main clause', why: 'Ferunt with no subject means “people say.” Ovid reports the signs. He doesn’t say that he saw them.' },
      arms: { kind: 'Indirect statement', why: 'Arma is the accusative subject, and praemonuisse is a perfect infinitive: that they gave warning before. Nefas is its object.' },
      crash: { kind: 'Participle phrase', why: 'Crepitantia agrees with arma. Nigras goes with nubes.', in: 'arms' },
      horns: { kind: 'Two more subjects', why: 'Tubas and cornua are also accusative subjects of praemonuisse.', in: 'arms' },
      heard: { kind: 'Participle phrase', why: 'Audita agrees with cornua. Caelo is ablative: in the sky.', in: 'horns' },
    },
  },
  {
    id: 'work', unit: 6, label: 'The finished work', from: 'Ovid, Metamorphoses 15.871–872',
    la: [['Iamque opus exegi,', 'main'], ['quod nec Iovis ira nec ignis nec poterit', 'which'], ['ferrum', 'iron'], ['nec edax', 'time'], ['abolere', 'which'], ['vetustas.', 'time']],
    en: [['And now I have finished a work', 'main'], ['that neither the anger of Jupiter nor fire will be able to destroy', 'which'], [', nor iron', 'iron'], [', nor hungry old age', 'time']],
    pieces: {
      main: { kind: 'Main clause', why: 'Exegi is perfect, first person: I have finished. Opus is the Metamorphoses itself.' },
      which: { kind: 'Relative clause', why: 'Quod is the object of abolere, and poterit is future. The verb agrees with the nearest subject. Nec comes back again and again (polysyndeton).' },
      iron: { kind: 'Another subject', why: 'Ferrum, iron, stands for the sword. This is metonymy.', in: 'which' },
      time: { kind: 'The last subject', why: 'Edax goes with vetustas: old age that eats. This is personification.', in: 'which' },
    },
  },
];

/** Adds a piece with everything it depends on, or removes it with everything that depends on it. Main always stays. Exported for tests. */
export function toggle(pieces, on, id) {
  if (id === 'main') return on;
  if (on.includes(id)) return on.filter((p) => { for (let q = p; q; q = pieces[q].in) if (q === id) return false; return true; });
  const add = [];
  for (let q = id; q && !on.includes(q); q = pieces[q].in) add.unshift(q);
  return [...on, ...add];
}
/** The literal translation of the pieces that are switched on. Exported for tests. */
export const english = (sentence, on) => {
  const text = sentence.en.filter(([, p]) => on.includes(p)).map(([t]) => t).join(' ').replace(/ ([,:;])/g, '$1').replace(/,,/g, ',').replace(/[,\s]+$/, '');
  return `${text[0].toUpperCase()}${text.slice(1)}.`;
};

export default function SentenceLab({ preset }) {
  const [id, setId] = useState(SENTENCES.some((s) => s.id === preset) ? preset : 'cloud');
  // A lesson shows its own unit's sentences; without a preset, all of them.
  const [unit] = useState(SENTENCES.find((s) => s.id === preset)?.unit);
  const [on, setOn] = useState(['main']);
  const [last, setLast] = useState('main');
  const sentence = SENTENCES.find((s) => s.id === id);
  const ids = Object.keys(sentence.pieces);
  const all = on.length === ids.length;
  const pick = (next) => { setId(next); setOn(['main']); setLast('main'); };
  const tap = (p) => { setOn(toggle(sentence.pieces, on, p)); setLast(p); };
  const next = ids.find((p) => !on.includes(p));
  return (
    <SimCard title="Take a sentence apart">
      <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Sentence">
        {SENTENCES.filter((s) => !unit || s.unit === unit).map((s) => <button key={s.id} type="button" role="radio" aria-checked={s.id === id} onClick={() => pick(s.id)} className={btn(s.id === id)}>{s.label}</button>)}
      </div>
      <p className="mt-3 text-body-sm text-content-secondary">The main clause is lit. Tap another part of the Latin to add it to the translation.</p>
      <div lang="la" className="mt-3 rounded bg-base-900 px-3 py-3 leading-9" role="group" aria-label={`Latin sentence from ${sentence.from}`}>
        {sentence.la.map(([text, p], i) => (
          <React.Fragment key={i}>
            <button type="button" aria-pressed={on.includes(p)} onClick={() => tap(p)}
              className={`inline rounded px-1 text-left text-body-lg hover:bg-base-800 ${p === last ? 'underline decoration-2 underline-offset-4' : ''} ${p === 'main' ? 'text-primary-400' : on.includes(p) ? 'text-content-primary' : 'text-content-muted'}`}>
              {text}
            </button>{' '}
          </React.Fragment>
        ))}
      </div>
      <Readout rows={[[sentence.pieces[last].kind, sentence.from]]}>
        <p>{sentence.pieces[last].why}</p>
        <p className="mt-2 text-content-primary" aria-live="polite">{english(sentence, on)}</p>
      </Readout>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" disabled={!next} onClick={() => tap(next)} className={`${btn(false)} disabled:opacity-50`}>Add the next part</button>
        <button type="button" onClick={() => { setOn(all ? ['main'] : ids); setLast('main'); }} className={btn(false)}>{all ? 'Main clause only' : 'Show all'}</button>
      </div>
    </SimCard>
  );
}
