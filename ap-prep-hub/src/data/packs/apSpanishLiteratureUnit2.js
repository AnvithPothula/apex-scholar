/**
 * AP Spanish Literature and Culture Unit 2: El siglo XVI — study pack.
 *
 * Written against the AP Spanish Literature and Culture CED effective Fall
 * 2023. Covers the unit's five required works: Lazarillo de Tormes (Prólogo;
 * Tratados 1, 2, 3, 7), the two sections of Visión de los vencidos, Cortés's
 * "Segunda carta de relación" and Garcilaso's Soneto XXIII, with the CED's
 * themes, comparative works and literary terms. Written mainly in Spanish
 * with English glosses, like Unit 1.
 *
 * Lazarillo, Cortés and Garcilaso are public domain and quoted briefly. Visión
 * de los vencidos (León-Portilla, 1959) is in copyright, so it is only
 * paraphrased. Simulation: scansion-lab (sinalefa and metrical syllables).
 *
 * Import-free so scripts/prerender.mjs can load it.
 */

/** A question from its choices, right one first: [choice, why]. */
const ask = (question, ...choices) => ({
  question,
  choices: choices.map(([c]) => c),
  answer: 0,
  explanations: choices.map(([, why], i) => `${i ? 'Incorrect' : 'Correct'}. ${why}`),
});
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket, why })) } });
const timeline = (title, events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, ...(when ? { when } : {}) })) } });

const pack = {
  slug: 'ap-spanish-literature-and-culture/unit-2',
  subject: 'AP Spanish Literature and Culture',
  unit: 'Unit 2: El siglo XVI',
  examWeight: 'no unit weighting (works from every unit can appear)',
  intro:
    'El siglo XVI tiene dos escenarios. En España empieza el Renacimiento, con un pícaro hambriento y un soneto perfecto. En América, la conquista se cuenta desde dos lados. ' +
    '(Five required works from Renaissance Spain and the conquest of Mexico, taught mostly in Spanish with English help.)',
  sections: [
    {
      id: 'Contexto',
      ced: 'Unit 2 overview; 2.C, 2.E',
      title: 'Renacimiento y conquista',
      minutes: 5,
      summary:
        'El Renacimiento trae a España las formas italianas y la admiración por Grecia y Roma. Al mismo tiempo, España conquista el imperio mexica. Cada texto de la unidad tiene un narrador con intereses propios.',
      body: String.raw`### Preguntas esenciales del CED
- ¿Cómo afecta el contexto histórico a la literatura del siglo XVI?
- ¿Cómo afecta la cultura del escritor a la manera de contar la historia?
- ¿Cómo sabemos si un narrador es **fidedigno** (*reliable*)?

### Los dos escenarios
| En España | En América |
|---|---|
| **Carlos V** gobierna un gran imperio | **Hernán Cortés** llega a México en 1519 |
| Hay mucha riqueza, y también hambre | **Tenochtitlan**, la capital mexica, cae en 1521 |
| La Iglesia y la Inquisición tienen mucho poder | Los vencidos conservan su memoria en náhuatl |
| El **honor** y las apariencias importan | Llegan la lengua española y el cristianismo |

(English: Spain is rich on paper but many people are hungry. In Mexico, the conquest is told by the winners and by the defeated.)

### El Renacimiento
- Se inspira en la antigüedad **clásica** (Grecia y Roma).
- Pone al **ser humano**, la **belleza** y la **naturaleza** en el centro.
- Trae de Italia el **soneto** y el verso de **once sílabas**.

Con el Renacimiento comienza el **Siglo de Oro** de la literatura española.

### Las cinco obras
| Obra | Género | ¿Quién habla? |
|---|---|---|
| *Lazarillo de Tormes* | Novela picaresca | Lázaro, un pregonero |
| "Los presagios" | Crónica indígena | Informantes mexicas |
| "Segunda carta de relación" | Carta, crónica | Cortés |
| "Se ha perdido el pueblo mexica" | Elegía | Un poeta mexica |
| Soneto XXIII | Soneto | Una voz que aconseja a una dama |`,
      blocks: [
        timeline('Ordena los acontecimientos', [
          [1492, 'Cae Granada y Colón llega a América'],
          [1519, 'Cortés llega a México'],
          [1520, 'Cortés escribe la “Segunda carta de relación”'],
          [1521, 'Cae Tenochtitlan'],
          [1543, 'Se publica la poesía de Garcilaso, ya muerto'],
          [1554, 'Se publican las primeras ediciones conocidas del Lazarillo'],
        ]),
      ],
      precheck: ask('¿Qué significa que un narrador no sea fidedigno?',
        ['Que el lector tiene razones para dudar de lo que cuenta.', 'Puede tener intereses propios o no saberlo todo. (An unreliable narrator.)'],
        ['Que habla en tercera persona.', 'La persona gramatical no decide si es fidedigno.'],
        ['Que escribe en verso.', 'La forma no tiene que ver con la confianza.'],
        ['Que es un personaje histórico.', 'Un personaje histórico también puede mentir o exagerar.']),
      checkpoints: [
        ask('¿Qué forma poética llega a España desde Italia en el Renacimiento?',
          ['El soneto', 'Tiene catorce versos endecasílabos.'],
          ['El romance', 'Es una forma medieval española.'],
          ['El exemplo', 'Es prosa medieval.'],
          ['El corrido', 'Es una forma mexicana posterior.']),
        ask('¿Por qué es útil leer a Cortés junto con los textos mexicas?',
          ['Porque cuentan la conquista desde perspectivas opuestas.', 'Comparar puntos de vista es una destreza central de la unidad.'],
          ['Porque los escribió el mismo autor.', 'Son voces distintas.'],
          ['Porque todos son sonetos.', 'Hay una carta, una crónica y una elegía.'],
          ['Porque todos celebran la conquista.', 'Los textos mexicas la presentan como una tragedia.']),
      ],
      revisit:
        'Renacimiento: modelos clásicos, belleza, soneto, once sílabas. España: imperio, hambre, honor. México: 1519–1521. Pregunta clave: ¿quién habla, a quién y con qué interés?',
    },
    {
      id: 'Lazarillo I',
      ced: '1.C.i–iii, 2.C',
      title: 'Lazarillo de Tormes: Prólogo y Tratados 1 y 2',
      minutes: 9,
      summary:
        'Lázaro cuenta su vida en una carta a “Vuestra Merced”. De niño sirve a un ciego y después a un clérigo. Los dos lo dejan pasar hambre, y él aprende a engañar para sobrevivir.',
      body: String.raw`### La obra
*La vida de Lazarillo de Tormes* es **anónima**. El autor quizás ocultó su nombre porque critica a la Iglesia. Las primeras ediciones que conocemos son de **1554**, y poco después la Inquisición la prohibió.

Es la primera **novela picaresca**. Sus rasgos:
- un **pícaro**: un joven pobre que vive de su ingenio
- narración en **primera persona**, como una autobiografía
- estructura en **episodios**: un amo en cada tratado
- **sátira** de la sociedad

### Prólogo
Lázaro escribe a **"Vuestra Merced"**, una persona importante que quiere saber de **"el caso"**. Decide empezar por el principio, para que se vea cuánto mérito tiene quien sube desde abajo.

Vuestra Merced es el **narratorio**: la persona a quien se dirige el narrador. (*The narratee, not the reader.*)

### Tratado 1: el ciego
- Lázaro nace junto al río **Tormes**. Su padre roba en un molino. Su madre, viuda, vive con **Zaide**, un hombre negro que también roba para alimentarlos.
- Su madre lo entrega a un **ciego** que pide limosna.
- **El toro de piedra:** el ciego le dice que ponga el oído en la estatua y le golpea la cabeza contra ella. Lección: hay que estar siempre alerta. Lázaro siente que despierta de su inocencia.
- **El vino:** Lázaro bebe en secreto por un agujero del jarro. El ciego se lo rompe en la cara.
- **Las uvas:** el ciego come de dos en dos. Lázaro no protesta y come de tres en tres. El ciego adivina el engaño por su **silencio**.
- **La venganza:** Lázaro hace que el ciego salte contra un pilar de piedra, y se escapa.

### Tratado 2: el clérigo de Maqueda
- El **clérigo** es muy avaro. Guarda el pan bajo llave en un **arcaz** (*chest*).
- Lázaro consigue una copia de la llave y culpa a los **ratones** y a una **culebra**.
- Duerme con la llave en la boca. Su respiración la hace silbar, el clérigo cree que es la culebra y le da un golpe terrible. Después lo echa.

El clérigo debería dar caridad, y es peor que el ciego. Esa es la **ironía** y la crítica religiosa.`,
      blocks: [
        sort('¿Con qué amo ocurre?', ['El ciego', 'El clérigo'],
          ['El golpe contra el toro de piedra', 0, 'Es la primera lección de Lázaro.'],
          ['El pan guardado en un arcaz con llave', 1, 'El clérigo es muy avaro.'],
          ['Las uvas comidas de tres en tres', 0, 'El ciego descubre el engaño por el silencio.'],
          ['La culpa cae en los ratones y en una culebra', 1, 'Así explica Lázaro el pan que falta.'],
          ['El salto contra el pilar', 0, 'Es la venganza de Lázaro.'],
          ['La llave que silba en la boca', 1, 'El clérigo cree que oye a la culebra.']),
      ],
      precheck: ask('¿Quién es “Vuestra Merced”?',
        ['El narratorio, la persona a quien Lázaro escribe.', 'Le ha pedido que explique “el caso”.'],
        ['El primer amo de Lázaro.', 'El primer amo es el ciego.'],
        ['El autor de la obra.', 'El autor es anónimo.'],
        ['El padre de Lázaro.', 'Su padre trabaja en un molino.']),
      checkpoints: [
        ask('¿Qué aprende Lázaro del golpe contra el toro de piedra?',
          ['Que está solo y tiene que ser astuto.', 'En ese momento pierde la inocencia.'],
          ['Que los animales son peligrosos.', 'Es una estatua.'],
          ['Que debe volver con su madre.', 'Sigue con el ciego.'],
          ['Que el ciego es una persona buena.', 'El golpe muestra su crueldad.']),
        ask('¿Por qué es irónico el comportamiento del clérigo?',
          ['Porque un hombre de la Iglesia deja pasar hambre a un niño.', 'Debería ser un ejemplo de caridad.'],
          ['Porque no puede ver.', 'Ese es el ciego.'],
          ['Porque regala todo su pan.', 'Lo guarda bajo llave.'],
          ['Porque no cree en las culebras.', 'Sí cree que hay una culebra en la casa.']),
      ],
      revisit:
        'Anónimo, 1554, primera novela picaresca. Carta a Vuestra Merced (narratorio) sobre “el caso”. Ciego: toro, vino, uvas, pilar. Clérigo: arcaz, llave, culebra. Hambre, ingenio, crítica a la Iglesia.',
    },
    {
      id: 'Lazarillo II',
      ced: '1.C.ii–v, 2.G',
      title: 'Lazarillo de Tormes: Tratados 3 y 7',
      minutes: 8,
      summary:
        'El escudero vive de apariencias y Lázaro acaba alimentándolo. Al final, Lázaro es pregonero y acepta un matrimonio sospechoso. Llama a eso su buena fortuna, y el lector tiene que decidir si le cree.',
      body: String.raw`### Tratado 3: el escudero
En Toledo, Lázaro sirve a un **escudero** (*squire*) bien vestido. Piensa que por fin va a comer.

- La casa está vacía, **"lóbrega y oscura"**, y no hay comida.
- El escudero finge que ya ha comido. Sale a la calle con un **palillo** (*toothpick*) en los dientes, para parecer satisfecho.
- Lázaro pide limosna y **comparte su comida con él**. Los papeles se invierten: el criado mantiene al amo.
- El escudero no trabaja, porque trabajar mancharía su **honra**.
- Cuando llegan los acreedores, el **amo abandona al criado**.

Lázaro siente **compasión** por él, porque es pobre y no es cruel. La crítica va contra una sociedad que prefiere **parecer** a **ser**.

### Tratado 7: "la cumbre de toda buena fortuna"
- Lázaro consigue un oficio real: es **pregonero** (*town crier*) en Toledo.
- El **arcipreste de San Salvador** lo casa con su criada.
- La gente dice que ella es la amante del arcipreste. Ese es **"el caso"**.
- El arcipreste le aconseja que mire solo su **provecho**. Lázaro acepta, y pide a sus amigos que no hablen del tema.

Dice que está en "la cumbre de toda buena fortuna". Pero ha cambiado su **honra** por seguridad.

### ¿Podemos creerle?
Lázaro es un **narrador no fidedigno** porque:
1. Tiene un motivo: necesita **defenderse** ante Vuestra Merced.
2. Elige qué contar y qué callar.
3. Hay distancia entre lo que dice (soy feliz) y lo que vemos.

### Términos literarios
| Término | En la obra |
|---|---|
| **Antihéroe** | Lázaro miente y roba, y aun así nos importa |
| **Flashback** | El adulto cuenta su niñez para explicar su presente |
| **Hipérbole** | La exageración del hambre y de los golpes |
| **Alusión** | El ciego se compara con figuras bíblicas y clásicas |
| **Literatura autoconsciente** | Lázaro habla del acto de escribir su propia vida |

**Obras comparativas:** *El hombre que se convirtió en perro* (Dragún), *Historia de la vida del Buscón* (Quevedo) y "El garrotillo" (Goya).`,
      blocks: [
        sort('¿Qué critica cada episodio?', ['La hipocresía religiosa', 'La obsesión con la honra', 'La crueldad con los pobres'],
          ['Un clérigo come bien y deja migas a su criado', 0, 'Predica la caridad y no la practica.'],
          ['Un hidalgo hambriento sale a la calle con un palillo', 1, 'Finge que ha comido para mantener las apariencias.'],
          ['Un ciego golpea a un niño para divertirse', 2, 'El niño no tiene quien lo proteja.'],
          ['Un arcipreste casa a su criada para tapar los rumores', 0, 'Un hombre de la Iglesia oculta su propia conducta.'],
          ['Un hombre prefiere pasar hambre a trabajar con las manos', 1, 'El trabajo mancharía su honra.']),
      ],
      precheck: ask('¿Por qué lleva el escudero un palillo en la boca?',
        ['Para que la gente crea que ha comido.', 'Vive de las apariencias.'],
        ['Porque acaba de comer carne.', 'No ha comido nada.'],
        ['Porque es una costumbre de los ciegos.', 'El escudero no es ciego.'],
        ['Para amenazar a Lázaro.', 'No es cruel con él.']),
      checkpoints: [
        ask('¿Qué es “el caso” que Lázaro tiene que explicar?',
          ['El rumor sobre su esposa y el arcipreste.', 'Toda la carta prepara esta explicación.'],
          ['El robo del pan del clérigo.', 'Es un episodio de su niñez.'],
          ['La muerte del ciego.', 'Lázaro se escapa sin saber qué le pasó.'],
          ['La deuda del escudero.', 'Esa deuda no explica la carta.']),
        ask('¿Qué prueba mejor que Lázaro no es un narrador fidedigno?',
          ['Escribe para defender su reputación ante una persona poderosa.', 'Tiene un motivo claro para presentar los hechos a su favor.'],
          ['Usa la primera persona.', 'Un narrador en primera persona puede ser fidedigno.'],
          ['Nació junto a un río.', 'Es un dato, no una razón para dudar.'],
          ['Tuvo varios amos.', 'El número de amos no afecta a su credibilidad.']),
      ],
      revisit:
        'Escudero: honra, palillo, casa vacía, amo que abandona al criado. Final: pregonero, arcipreste, “el caso”. Narrador no fidedigno, antihéroe, flashback, narratorio. Tema: parecer y ser.',
    },
    {
      id: 'Presagios',
      ced: '1.C, 2.E',
      title: 'Visión de los vencidos: “Los presagios”',
      minutes: 6,
      summary:
        'Los informantes de Sahagún recuerdan ocho señales extrañas que aparecieron antes de la llegada de los españoles. Fuego, agua y voces anuncian un desastre que nadie sabe explicar.',
      body: String.raw`### El origen del texto
**Fray Bernardino de Sahagún**, un fraile español, recogió después de la conquista los recuerdos de **informantes mexicas** en **náhuatl**. En 1959, el historiador mexicano **Miguel León-Portilla** publicó *Visión de los vencidos*, una antología de estos y otros textos en español.

Así, el texto tiene varias voces entre los hechos y el lector: los testigos, el fraile, el traductor y el editor.

### Los ocho presagios (*omens*)
| Presagio | Qué se vio o se oyó |
|---|---|
| 1 | Una llama o espiga de **fuego** en el cielo, durante un año |
| 2 | El templo de **Huitzilopochtli** arde solo. El agua no apaga el fuego |
| 3 | Un **rayo** sin trueno cae sobre otro templo |
| 4 | Un **cometa** cruza el cielo de día |
| 5 | El agua del **lago** hierve y destruye casas |
| 6 | Una **mujer** llora de noche por sus hijos |
| 7 | Un **pájaro** gris con un espejo en la cabeza. Motecuhzoma ve en él gente armada |
| 8 | Personas **deformes** que desaparecen cuando él las mira |

### Cómo funciona
- **Simbolismo:** el fuego y el agua destruyen lo sagrado y las casas. Anuncian la caída de la ciudad. El **espejo** muestra el futuro.
- **Paralelismo:** cada presagio empieza con una fórmula parecida y en orden numerado. Parece una lista ritual.
- **Ambigüedad:** nadie sabe qué significan las señales. Ni los sabios de Motecuhzoma pueden explicarlas.
- **Polisíndeton:** la repetición de "y" da un ritmo lento y oral.

### Una pregunta crítica
Los relatos se recogieron **después** de la derrota. Quizás la memoria buscó señales para dar sentido al desastre. Por eso el tema es **la construcción de la realidad**.

**Comparar con:** *El códice Mendoza*, "Folio 2 recto".`,
      blocks: [
        sort('¿Qué recurso es?', ['Simbolismo', 'Paralelismo', 'Ambigüedad', 'Polisíndeton'],
          ['Cada presagio se presenta con la misma estructura', 1, 'Se repite la forma de la frase.'],
          ['Los sabios no pueden decir qué significan las señales', 2, 'El sentido queda abierto.'],
          ['El templo en llamas representa el fin de un mundo', 0, 'Un objeto concreto representa una idea.'],
          ['“Y lloraba, y gritaba, y corría”', 3, 'La conjunción “y” se repite. (El ejemplo es inventado.)']),
      ],
      precheck: ask('¿Quiénes cuentan “Los presagios”?',
        ['Informantes mexicas', 'Sahagún recogió sus recuerdos en náhuatl.'],
        ['Hernán Cortés', 'Él escribe las cartas de relación.'],
        ['El rey Carlos V', 'Él recibe las cartas de Cortés.'],
        ['Un poeta italiano', 'El texto viene de México.']),
      checkpoints: [
        ask('¿Qué ve Motecuhzoma en el espejo del pájaro?',
          ['Gente armada que se acerca', 'Es un anuncio de la conquista.'],
          ['El rostro de Cortés dormido', 'No aparece en el texto.'],
          ['Una ciudad en paz', 'La visión es de guerra.'],
          ['Su propia coronación', 'La visión mira hacia un futuro terrible.']),
        ask('¿Por qué importa que el texto se recogiera después de la conquista?',
          ['Porque la memoria pudo dar un sentido nuevo a las señales.', 'Los narradores ya conocían el final.'],
          ['Porque demuestra que los presagios son falsos.', 'No lo demuestra. Solo invita a leer con cuidado.'],
          ['Porque lo escribió Cortés.', 'Los narradores son mexicas.'],
          ['Porque entonces nadie hablaba náhuatl.', 'Los informantes hablaban en náhuatl.']),
      ],
      revisit:
        'Informantes de Sahagún, en náhuatl; antología de León-Portilla (1959). Ocho presagios: fuego, templo, rayo, cometa, lago, mujer, pájaro con espejo, deformes. Simbolismo, paralelismo, ambigüedad, polisíndeton.',
    },
    {
      id: 'Cortés',
      ced: '1.C, 2.D–2.E',
      title: '“Segunda carta de relación” (Hernán Cortés)',
      minutes: 7,
      summary:
        'Cortés describe Tenochtitlan al rey Carlos V con asombro. También quiere justificar sus acciones, porque salió de Cuba sin permiso. Admira la ciudad y a la vez la presenta como un premio para España.',
      body: String.raw`### Situación
**1520.** Cortés escribe al emperador **Carlos V**. Había ido a México **contra las órdenes** del gobernador de Cuba, Diego Velázquez. Necesita que el rey lo perdone y lo apoye.

El **narratorio** es el rey. Eso explica el tono respetuoso ("Vuestra Alteza") y lo que Cortés decide destacar.

### Qué describe
- **La ciudad:** está dentro de una laguna salada. Se entra por **calzadas** (*causeways*) anchas, y muchas calles son de agua, con canoas.
- **El mercado:** dice que la plaza es **"tan grande como dos veces la ciudad de Salamanca"** y que cada día van más de sesenta mil personas. Hay oro, plata, ropa, aves, hierbas, miel y pescado.
- **El orden:** cada mercancía tiene su calle, y hay jueces que vigilan las ventas.
- **Los templos:** los llama **"mezquitas"**. Cuenta que derribó los ídolos y puso imágenes de la Virgen.
- **Mutezuma:** describe su riqueza, sus jardines y las ceremonias de su mesa.

### Cómo escribe
| Recurso | Efecto |
|---|---|
| **Enumeración** | La lista de productos muestra abundancia y riqueza |
| **Polisíndeton / asíndeton** | Con muchas "y", todo se acumula. Sin conjunciones, todo va rápido |
| **Comparación con España** | El rey puede imaginar lo desconocido |
| **"No sabré decir..."** | Dice que no tiene palabras, y así aumenta el asombro |

### Leer entre líneas
Cortés es un **narrador testigo** (*eyewitness*): estuvo allí. Pero ser testigo no es ser **imparcial**.

- Llama "mezquitas" a los templos porque mira México con los ojos de la **Reconquista**.
- Cuanto más rica es la ciudad, más valioso es lo que él ofrece al rey.

**Comparar con:** Bernal Díaz del Castillo, *Historia verdadera de la conquista de la Nueva España*, y el mural de Diego Rivera sobre Tenochtitlan.`,
      blocks: [
        sort('¿Admiración o interés propio?', ['Admiración por la ciudad', 'Defensa de sus propios intereses'],
          ['La plaza es dos veces Salamanca y tiene de todo', 0, 'Compara para mostrar su asombro.'],
          ['Todo lo que hace es para servir a Vuestra Alteza', 1, 'Recuerda que Cortés desobedeció a Velázquez.'],
          ['Cada mercancía se vende en su propia calle, con mucho orden', 0, 'Reconoce la organización mexica.'],
          ['Quita los ídolos y pone imágenes cristianas', 1, 'Se presenta como defensor de la fe ante el rey.'],
          ['Dice que no tiene palabras para tanta grandeza', 0, 'Es una forma de elogio.']),
      ],
      precheck: ask('¿A quién escribe Cortés?',
        ['Al emperador Carlos V', 'Necesita su perdón y su apoyo.'],
        ['A Mutezuma', 'Mutezuma aparece en la carta como personaje.'],
        ['A Diego Velázquez', 'Cortés había desobedecido a Velázquez.'],
        ['A Sahagún', 'Sahagún trabaja años después.']),
      checkpoints: [
        ask('¿Por qué llama Cortés “mezquitas” a los templos mexicas?',
          ['Porque interpreta lo nuevo con ideas de la Reconquista.', 'Usa la palabra que un español conocía para un templo no cristiano.'],
          ['Porque los mexicas eran musulmanes.', 'Tenían su propia religión.'],
          ['Porque los templos eran españoles.', 'Los construyeron los mexicas.'],
          ['Porque Mutezuma se lo pidió.', 'La palabra es de Cortés.']),
        ask('¿Qué efecto tiene la larga enumeración de productos del mercado?',
          ['Transmite la abundancia y la riqueza de la ciudad.', 'También muestra al rey lo que puede ganar.'],
          ['Hace que la ciudad parezca pobre.', 'Produce el efecto contrario.'],
          ['Critica a los comerciantes.', 'Cortés admira el orden del mercado.'],
          ['Crea una rima consonante.', 'El texto es prosa.']),
      ],
      revisit:
        '1520, a Carlos V (narratorio). Cortés desobedeció a Velázquez y se justifica. Laguna, calzadas, mercado (dos veces Salamanca), “mezquitas”. Narrador testigo, enumeración, polisíndeton, asíndeton.',
    },
    {
      id: 'Pueblo mexica',
      ced: '1.C, 2.E, 2.G',
      title: 'Visión de los vencidos: “Se ha perdido el pueblo mexica”',
      minutes: 5,
      summary:
        'Esta elegía llora la caída de Tenochtitlan en 1521. La voz pide a sus amigos que lloren con ella. Las imágenes de lágrimas, humo y agua amarga muestran un mundo destruido.',
      body: String.raw`### Qué es
Es un **canto** compuesto en náhuatl por un poeta mexica anónimo, después de la derrota de **1521**. León-Portilla lo incluye en *Visión de los vencidos*.

Es una **elegía**: un poema que lamenta una muerte o una pérdida. Aquí la pérdida es la de **todo un pueblo**.

### Qué cuenta (paráfrasis)
- El **llanto** se extiende por **Tlatelolco**, el último lugar donde resistieron los mexicas.
- La gente huye por el agua. La ciudad queda abandonada, y se levanta el **humo**.
- La voz habla a sus **amigos** y les pide que lloren, porque han perdido la nación mexicana.
- El **agua y la comida** se han vuelto amargas.
- El **Dador de la vida**, un dios, ha permitido esto en Tlatelolco.
- Los jefes mexicas son llevados **prisioneros**, y se animan cantando.

### Recursos
| Término | En el poema |
|---|---|
| **Elegía** | Lamenta la pérdida del pueblo |
| **Apóstrofe** | Habla directamente a los amigos: *llorad* |
| **Imagen** | Lágrimas, humo, agua amarga. Se ven y se saborean |
| **Tono** | Dolor, y también dignidad |
| **Cesura** | Pausas dentro del verso, como un sollozo |

### Comparar con el "Romance de la pérdida de Alhama"
| | Alhama | Pueblo mexica |
|---|---|---|
| **Pérdida** | Una ciudad musulmana, 1482 | La capital mexica, 1521 |
| **Voz** | Narrador, rey, alfaquí | Un "nosotros" colectivo |
| **Culpa** | El rey | No hay un culpable humano claro |

Los dos dan voz a los **vencidos** frente a un poder que crece: el tema del **imperialismo**.`,
      blocks: [
        sort('¿De qué obra es? “Alhama” o “Pueblo mexica”', ['Romance de Alhama', 'Se ha perdido el pueblo mexica'],
          ['Un estribillo repite el lamento', 0, '“¡Ay de mi Alhama!”'],
          ['La voz habla en plural y pide a sus amigos que lloren', 1, 'Es un “nosotros” colectivo.'],
          ['Un rey quema las cartas', 0, 'También mata al mensajero.'],
          ['El agua y la comida saben amargas', 1, 'Hasta lo necesario para vivir está perdido.'],
          ['Un alfaquí explica por qué llegó el castigo', 0, 'Culpa al rey.']),
      ],
      precheck: ask('¿Qué es una elegía?',
        ['Un poema que lamenta una pérdida', 'Aquí se pierde todo un pueblo.'],
        ['Un poema que celebra una boda', 'El tono es de duelo.'],
        ['Una carta a un rey', 'Eso describe la carta de Cortés.'],
        ['Un cuento con moraleja', 'Eso describe un exemplo.']),
      checkpoints: [
        ask('¿Qué recurso usa la voz cuando se dirige a sus amigos?',
          ['Apóstrofe', 'Habla directamente a alguien.'],
          ['Hipérbaton', 'Es un cambio en el orden de las palabras.'],
          ['Flashback', 'Es una vuelta al pasado.'],
          ['Hipérbole', 'Es una exageración.']),
        ask('¿Qué comparten esta elegía y el “Romance de la pérdida de Alhama”?',
          ['Dan voz a los vencidos.', 'Las dos lamentan una derrota militar.'],
          ['Las dos están escritas por Cortés.', 'Las dos son anónimas.'],
          ['Las dos tienen catorce versos.', 'Eso describe un soneto.'],
          ['Las dos celebran una victoria.', 'Las dos lloran una pérdida.']),
      ],
      revisit:
        'Elegía mexica anónima tras 1521. Tlatelolco, llanto, humo, agua amarga, jefes prisioneros. Apóstrofe, imagen, cesura, tono de duelo digno. Comparar con Alhama: la voz de los vencidos.',
    },
    {
      id: 'Garcilaso',
      ced: '1.C, 2.C',
      title: 'Soneto XXIII (Garcilaso de la Vega)',
      minutes: 9,
      summary:
        'La voz aconseja a una dama joven que disfrute de su belleza antes de que el tiempo la destruya. Es el gran ejemplo español del carpe diem, en un soneto de endecasílabos.',
      body: String.raw`### El poeta
**Garcilaso de la Vega** (c. 1501–1536) fue soldado y poeta en la corte de Carlos V. Junto con su amigo **Juan Boscán**, adaptó el soneto italiano al español.

### El poema
> En tanto que de rosa y azucena  
> se muestra la color en vuestro gesto,  
> y que vuestro mirar ardiente, honesto,  
> enciende al corazón y lo refrena;  
>
> y en tanto que el cabello, que en la vena  
> del oro se escogió, con vuelo presto,  
> por el hermoso cuello blanco, enhiesto,  
> el viento mueve, esparce y desordena;  
>
> coged de vuestra alegre primavera  
> el dulce fruto, antes que el tiempo airado  
> cubra de nieve la hermosa cumbre.  
>
> Marchitará la rosa el viento helado,  
> todo lo mudará la edad ligera,  
> por no hacer mudanza en su costumbre.  

### Qué dice
| Parte | Idea |
|---|---|
| **Cuartetos** | *Mientras* eres joven y bella... |
| **Primer terceto** | ...disfruta ahora: **carpe diem** |
| **Segundo terceto** | El tiempo lo cambia todo. Solo su costumbre de cambiar no cambia |

### La forma
- 14 versos: dos **cuartetos** y dos **tercetos**.
- Versos **endecasílabos** (11 sílabas).
- **Rima consonante** (coinciden vocales y consonantes): **ABBA ABBA CDE DCE**.

### Los recursos
| Recurso | Ejemplo |
|---|---|
| **Cromatismo** | Rosa (rojo), azucena (blanco), oro, nieve |
| **Metáfora** | "alegre primavera" = juventud; "nieve" = canas; "cumbre" = cabeza |
| **Anáfora** | "En tanto que... y en tanto que..." |
| **Hipérbaton** | "Marchitará la rosa el viento helado": el sujeto es *el viento helado* |
| **Símbolo** | La rosa representa la belleza que dura poco |
| **Apóstrofe** | "coged": habla directamente a la dama |

### Cómo contar las sílabas
1. Une la vocal final de una palabra con la vocal inicial de la siguiente (**sinalefa**).
2. Mira la última palabra: **aguda** +1, **llana** 0, **esdrújula** −1.

**Comparar con:** Soneto CLXVI de **Góngora** (Unidad 3), que tiene el mismo tema y un final mucho más oscuro, y *El nacimiento de Venus* de Botticelli.`,
      blocks: [
        { type: 'sim', sim: 'scansion-lab', props: { preset: 'coged' } },
        sort('¿Qué recurso es?', ['Cromatismo', 'Metáfora', 'Hipérbaton', 'Apóstrofe'],
          ['“rosa y azucena”, rojo y blanco en la cara', 0, 'Los colores describen la belleza.'],
          ['“nieve” en la “hermosa cumbre” para hablar del pelo blanco', 1, 'La cabeza es una montaña con nieve.'],
          ['“Marchitará la rosa el viento helado”', 2, 'El orden normal es: el viento helado marchitará la rosa.'],
          ['“coged” dirigido a la dama', 3, 'La voz le habla directamente.'],
          ['“vuestra alegre primavera” para hablar de la juventud', 1, 'Una estación representa una edad.']),
      ],
      precheck: ask('¿Qué significa carpe diem?',
        ['Aprovecha el momento', 'Es el consejo del poema: “coged... el dulce fruto”.'],
        ['Recuerda que vas a morir', 'Eso es memento mori.'],
        ['El amor lo vence todo', 'Es otra frase latina.'],
        ['Todo tiempo pasado fue mejor', 'Es una idea de Jorge Manrique.']),
      checkpoints: [
        ask('En “Marchitará la rosa el viento helado”, ¿cuál es el sujeto?',
          ['el viento helado', 'El viento marchita la rosa. El orden está cambiado por hipérbaton.'],
          ['la rosa', 'La rosa recibe la acción.'],
          ['la dama', 'No aparece en este verso.'],
          ['la primavera', 'Aparece en otro verso.']),
        ask('¿Cuántas sílabas métricas tiene “el viento mueve, esparce y desordena”?',
          ['Once', 'Hay trece sílabas y dos sinalefas: ve‿es y ce‿y.'],
          ['Trece', 'Faltan las sinalefas.'],
          ['Doce', 'Falta una sinalefa.'],
          ['Ocho', 'Eso sería un octosílabo.']),
      ],
      revisit:
        'Garcilaso: carpe diem. 2 cuartetos + 2 tercetos, 11 sílabas, ABBA ABBA CDE DCE. Cromatismo, metáfora (primavera, nieve), anáfora “en tanto que”, hipérbaton, apóstrofe. Comparar con Góngora CLXVI.',
    },
    {
      id: 'Análisis',
      ced: '2.C, 2.G, 5.A–5.B, 6.A',
      title: 'Comparar las obras en el examen',
      minutes: 6,
      summary:
        'Compara por temas, no obra por obra. Una buena tesis nombra las dos obras, dice en qué se parecen o se diferencian, y explica por qué importa. Cada idea necesita un ejemplo concreto.',
      body: String.raw`### Temas que unen las obras
| Tema | Obras |
|---|---|
| **Las sociedades en contacto** | Cortés, los dos textos de *Visión de los vencidos*, Lázaro (Zaide) |
| **La construcción de la realidad** | Lázaro, Cortés, "Los presagios" |
| **El tiempo y el espacio** | Garcilaso |
| **Las divisiones socioeconómicas** | *Lazarillo* |

### De una tesis débil a una fuerte
- **Débil:** "Cortés y los mexicas hablan de la conquista."
- **Fuerte:** "Mientras Cortés presenta Tenochtitlan como una riqueza para el rey, la elegía mexica la recuerda como un mundo perdido, y esto muestra cómo la perspectiva construye la historia."

La tesis fuerte nombra las dos obras, muestra la **diferencia** y dice **qué significa**.

### Un párrafo que funciona
1. **Idea:** los dos narradores quieren convencer a su narratorio.
2. **Ejemplo 1:** Lázaro escribe a Vuestra Merced para explicar "el caso".
3. **Ejemplo 2:** Cortés escribe al rey después de desobedecer a Velázquez.
4. **Análisis:** por eso cada uno elige qué contar, y el lector tiene que leer con duda.

### Palabras para comparar
| Semejanza | Diferencia |
|---|---|
| *Al igual que...* | *A diferencia de...* |
| *Ambas obras...* | *Mientras que...* |
| *De la misma manera...* | *En cambio...* |

### Errores comunes
- Resumir la trama sin analizar.
- Nombrar un recurso sin explicar su **efecto**.
- Decir "el autor" cuando habla el **narrador** o la **voz poética**. Lázaro no es el autor.`,
      blocks: [
        sort('¿Resumen o análisis?', ['Resumen', 'Análisis'],
          ['Lázaro sirve primero a un ciego y después a un clérigo.', 0, 'Solo cuenta la trama.'],
          ['El silencio de Lázaro con las uvas muestra que ya ha aprendido a engañar.', 1, 'Explica el sentido del episodio.'],
          ['Cortés describe el mercado de Tenochtitlan.', 0, 'Dice de qué trata, y nada más.'],
          ['La enumeración del mercado convierte la ciudad en un premio para el rey.', 1, 'Une un recurso con su efecto.'],
          ['En el soneto, la nieve sugiere que la vejez es tan segura como el invierno.', 1, 'Interpreta una metáfora.']),
      ],
      precheck: ask('¿Quién habla en el Lazarillo?',
        ['Lázaro, el narrador', 'El autor es anónimo y no es el mismo que el narrador.'],
        ['El autor anónimo', 'El autor inventa la voz de Lázaro.'],
        ['Vuestra Merced', 'Es quien recibe la carta.'],
        ['El arcipreste', 'Es un personaje del Tratado 7.']),
      checkpoints: [
        ask('¿Cuál es la mejor tesis para comparar a Lázaro y a Cortés?',
          ['Los dos escriben a una persona poderosa y ajustan su relato para justificarse.', 'Es una idea que se puede defender con ejemplos de las dos obras.'],
          ['Los dos son del siglo XVI.', 'Es un dato.'],
          ['Lázaro es pobre y Cortés describe una ciudad.', 'Son dos datos sin relación.'],
          ['Las dos obras son interesantes.', 'Es una opinión sin análisis.']),
        ask('¿Qué falta en esta frase? “Garcilaso usa cromatismo con rosa y azucena.”',
          ['Explicar el efecto', 'Por ejemplo: los colores presentan una belleza viva que el tiempo va a apagar.'],
          ['Contar la vida de Garcilaso', 'La biografía no sustituye el análisis.'],
          ['Copiar todo el poema', 'Basta con una cita breve.'],
          ['Nombrar diez recursos más', 'Es mejor explicar bien uno.']),
      ],
      revisit:
        'Organiza por idea, no por obra. Tesis: las dos obras + relación + significado. Recurso → ejemplo → efecto. Narrador ≠ autor. Conectores: al igual que, a diferencia de, mientras que.',
    },
  ],
};

export default pack;
