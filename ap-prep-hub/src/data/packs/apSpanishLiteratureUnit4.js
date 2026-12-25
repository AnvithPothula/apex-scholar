/**
 * AP Spanish Literature and Culture Unit 4: La literatura romántica, realista
 * y naturalista — study pack.
 *
 * Written against the AP Spanish Literature and Culture CED effective Fall
 * 2023. Covers the unit's three required works: Heredia's "En una tempestad",
 * Bécquer's Rima LIII and Pardo Bazán's "Las medias rojas", with the CED's
 * themes, comparative works and literary terms. Written mainly in Spanish with
 * English glosses, like Units 1–3.
 *
 * All three works are in the public domain. Quotations were checked against
 * Wikisource, with modern spelling. Simulation: scansion-lab (endecasílabos
 * and heptasílabos by Heredia and Bécquer).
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
/** Sorting activity: each item names its bucket. */
const sort = (title, buckets, ...items) => ({ type: 'sim', sim: 'sort-buckets', props: { title, buckets, items: items.map(([label, bucket, why]) => ({ label, bucket: buckets.indexOf(bucket), why })) } });
const timeline = (title, events) => ({ type: 'sim', sim: 'timeline-order', props: { title, events: events.map(([year, label, when]) => ({ year, label, ...(when ? { when } : {}) })) } });
/** An order with no dates. */
const order = (title, instruction, ...events) => ({ type: 'sim', sim: 'timeline-order', props: { title, hideYears: true, instruction, events: events.map((label, i) => ({ year: i + 1, label })) } });
const verse = (preset) => ({ type: 'sim', sim: 'scansion-lab', props: { preset } });

const pack = {
  slug: 'ap-spanish-literature-and-culture/unit-4',
  subject: 'AP Spanish Literature and Culture',
  unit: 'Unit 4: La literatura romántica, realista y naturalista',
  examWeight: 'no unit weighting (works from every unit can appear)',
  intro:
    'Un poeta se enfrenta solo a un huracán. Otro sabe que un amor no va a volver. Y una joven gallega paga muy caro un par de medias. En estas tres obras, la literatura pasa del sentimiento a la realidad más dura. ' +
    '(Three required works from the 1800s and early 1900s, taught mostly in Spanish with English help.)',
  sections: [
    {
      id: 'Contexto',
      ced: 'Unit 4 overview; 2.C, 2.E',
      title: 'Romanticismo, Realismo y Naturalismo',
      minutes: 6,
      summary:
        'El Romanticismo pone el sentimiento y la libertad en el centro. El Realismo describe la sociedad como es. El Naturalismo añade pesimismo: el ambiente decide la vida de las personas.',
      body: String.raw`### Preguntas esenciales del CED
- ¿Cómo usan los autores el **tiempo y el espacio** para crear un estado de ánimo?
- ¿Cómo aparecen en un texto las características de un **movimiento literario**?
- ¿Cómo se transforma un personaje por su relación con otros o con su **ambiente**?

### Tres maneras de mirar el mundo
| Movimiento | Qué busca |
|---|---|
| **Romanticismo** | Emoción, libertad, individuo |
| **Realismo** | La vida diaria, con detalle |
| **Naturalismo** | Lo más duro, con pesimismo |

### El Romanticismo
Es una reacción contra el **Neoclasicismo** (*Neoclassicism*), que quería orden, simetría y objetividad. El romántico prefiere:
- el **yo** y sus sentimientos;
- la **naturaleza** salvaje, que refleja lo que siente la voz;
- la libertad para **romper normas**, también en la forma del poema;
- los ideales, aunque sean imposibles.

### El Realismo y el Naturalismo
En la segunda mitad del siglo XIX, muchos autores se cansan de los ideales. El **Realismo** observa a la clase media y a los pobres, usa detalles exactos y copia el **habla regional**.

El **Naturalismo** va más lejos. Piensa que la herencia y el ambiente **determinan** a las personas (*determinism*). Muestra violencia, pobreza y enfermedad, y sus finales suelen ser tristes.

### Las tres obras
| Obra | Género | Autor |
|---|---|---|
| "En una tempestad" | Poema | José María Heredia |
| Rima LIII | Poema | Gustavo Adolfo Bécquer |
| "Las medias rojas" | Cuento | Emilia Pardo Bazán |

Heredia es de **Cuba**, Bécquer es de **Sevilla** y Pardo Bazán es de **Galicia**, en el noroeste de España.`,
      blocks: [
        sort('¿Romántico o naturalista?', ['Romanticismo', 'Naturalismo'],
          ['La voz habla con la tormenta', 'Romanticismo', 'La naturaleza refleja la emoción del yo.'],
          ['El ambiente decide el destino de un personaje', 'Naturalismo', 'Esa idea se llama determinismo.'],
          ['Se busca un ideal imposible', 'Romanticismo', 'El idealismo es una marca romántica.'],
          ['Se describen la pobreza y los golpes sin adornos', 'Naturalismo', 'Muestra lo más duro de la realidad.'],
          ['El poeta rompe las normas de la métrica', 'Romanticismo', 'Es una reacción contra el orden neoclásico.']),
        timeline('Ordena las obras del siglo', [
          [1822, 'Heredia firma “En una tempestad”'],
          [1835, 'Espronceda publica la “Canción del pirata”'],
          [1871, 'Salen las Rimas de Bécquer, ya muerto el autor'],
          [1883, 'Pardo Bazán defiende el naturalismo en “La cuestión palpitante”'],
          [1914, 'Se publica “Las medias rojas”'],
        ]),
      ],
      precheck: ask('¿Contra qué movimiento reacciona el Romanticismo?',
        ['El Neoclasicismo', 'Los románticos rechazan sus reglas y su objetividad.'],
        ['El Naturalismo', 'El Naturalismo llega después.'],
        ['El Realismo', 'El Realismo reacciona contra el Romanticismo.'],
        ['El Boom', 'Eso es del siglo XX.']),
      checkpoints: [
        ask('¿Qué separa mejor el Naturalismo del Realismo?',
          ['Su visión pesimista: el ambiente determina a la persona', 'Los dos observan la realidad, pero el Naturalismo cree en el determinismo.'],
          ['Que habla de reyes y de dioses', 'Prefiere personajes pobres y comunes.'],
          ['Que no describe lugares', 'Describe el ambiente con mucho detalle.'],
          ['Que siempre termina bien', 'Sus finales suelen ser tristes.']),
        ask('Un poema presenta a un hombre solo ante el mar, que grita su deseo de libertad. ¿A qué movimiento pertenece?',
          ['Al Romanticismo', 'Reúne el yo, la naturaleza y la libertad.'],
          ['Al Realismo', 'No describe la vida diaria de una sociedad.'],
          ['Al Naturalismo', 'No hay determinismo ni pobreza.'],
          ['Al Neoclasicismo', 'Ese movimiento prefiere el orden y la razón.']),
      ],
      revisit:
        'Romanticismo: yo, emoción, naturaleza, libertad. Realismo: sociedad, detalle, habla regional. Naturalismo: realismo más determinismo y pesimismo. Obras: Heredia, Bécquer, Pardo Bazán.',
    },
    {
      id: 'Heredia I',
      ced: '1.A, 1.C.iii, 2.C',
      title: '“En una tempestad”: el camino de la tormenta',
      minutes: 9,
      summary:
        'La voz siente llegar un huracán, lo ve crecer y queda sola con él. Al final, la tormenta la eleva hasta Dios.',
      body: String.raw`### El autor
**José María Heredia** (1803–1839) nació en Santiago de Cuba. Firmó este poema en septiembre de **1822**. Poco después tuvo que ir al exilio por apoyar la independencia de Cuba.

### 1. La llegada
> Huracán, huracán, venir te siento,  
> y en tu soplo abrasado  
> respiro entusiasmado  
> del señor de los aires el aliento.

La primera palabra ya habla **con** el huracán. La voz no tiene miedo: respira *entusiasmado*.

### 2. El mundo espera
> La tierra en calma  
> siniestra, misteriosa,  
> contempla con pavor su faz terrible.

Hasta el **toro**, símbolo de fuerza, está inquieto y llama a la tempestad con sus **bramidos** (*bellows*). El sol se cubre con un "velo de muerte".

### 3. El gigante
> ¿No le veis? ¡Cuál desenvuelve  
> su manto aterrador y majestuoso...!  
> ¡Gigante de los aires, te saludo...!

### 4. La lluvia
> Al fin, mundo fatal, nos separamos:  
> el huracán y yo solos estamos.

La lluvia borra el cielo, las colinas y el bosque. Este es el **punto de giro**: el mundo desaparece, y la voz se alegra.

### 5. El encuentro con Dios
> ¡Sublime tempestad! ¡Cómo en tu seno,  
> de tu solemne inspiración henchido,  
> al mundo vil y miserable olvido  
> y alzo la frente, de delicia lleno!

La voz oye a Dios en las nubes y termina así: "su alta majestad trémulo adoro".

**Vocabulario:** *soplo* = breath, gust; *aliento* = breath; *pavor* = terror; *faz* = face; *manto* = cloak; *seno* = heart, bosom; *henchido* = filled; *vil* = low; *trémulo* = trembling; *dó* = dónde.

### La transformación
| Al principio | Al final |
|---|---|
| Siente el viento | Oye a Dios |
| Está en el mundo | Olvida el mundo "vil" |
| Mira hacia afuera | Llora y adora |`,
      blocks: [
        order('Ordena la tormenta', 'toca los momentos en el orden del poema', 'La voz siente venir el huracán', 'El toro escarba el suelo', 'El sol se oscurece', 'La lluvia lo tapa todo', 'La voz queda sola con el huracán', 'La voz adora a Dios'),
        verse('huracan'),
      ],
      precheck: ask('¿Qué siente la voz en la primera estrofa?',
        ['Entusiasmo', 'Lo dice ella misma: “respiro entusiasmado”.'],
        ['Aburrimiento', 'Las exclamaciones muestran lo contrario.'],
        ['Odio por la naturaleza', 'La voz admira el huracán.'],
        ['Celos', 'El poema no habla de un amor.']),
      checkpoints: [
        ask('¿Qué significa “el huracán y yo solos estamos”?',
          ['La tormenta ha borrado el mundo, y la voz se une a ella.', 'Es el centro del poema: el yo frente a la naturaleza.'],
          ['La voz se perdió y pide ayuda.', 'No pide ayuda. Se alegra de dejar el “mundo fatal”.'],
          ['El huracán ya terminó.', 'Está en su momento más fuerte.'],
          ['La voz vuelve con su familia.', 'Se separa de los demás.']),
        ask('¿Cómo cambia la voz al final?',
          ['Pasa de admirar la tormenta a sentir la presencia de Dios.', 'Oye el eco de su voz y lo adora.'],
          ['Pasa del amor al odio.', 'No hay odio hacia la tormenta.'],
          ['Pierde la fe.', 'Ocurre lo contrario.'],
          ['Decide destruir la naturaleza.', 'Adora la fuerza que ve en ella.']),
      ],
      revisit:
        'Llegada, espera, gigante, lluvia, Dios. Verso clave: “el huracán y yo solos estamos”. La naturaleza eleva al yo desde el mundo “vil” hasta lo divino. Heredia, Cuba, 1822.',
    },
    {
      id: 'Heredia II',
      ced: '1.C.i, 1.C.iii, 2.C',
      title: '“En una tempestad”: forma y figuras',
      minutes: 7,
      summary:
        'El poema mezcla versos de once y de siete sílabas sin estrofas fijas. El apóstrofe y la prosopopeya convierten el huracán en un ser vivo.',
      body: String.raw`### Un poema que se mueve como el viento
- Combina **endecasílabos** (11 sílabas) y **heptasílabos** (7 sílabas).
- Es un **poema no estrófico**: sus partes tienen distinta longitud y no siguen un molde fijo.
- Las preguntas, las exclamaciones y los puntos suspensivos **cortan** el ritmo.

La forma imita la tormenta. También es una elección **romántica**, porque la emoción manda más que la regla.

### Términos literarios
| Término | En el poema |
|---|---|
| **Apóstrofe** | "Huracán, huracán, venir te siento" |
| **Prosopopeya** | El huracán tiene "brazos" y "manto" |
| **Metonimia** | "Al trono del Señor" = al cielo |
| **Aliteración** | "Hiere y aterra al suelo" |
| **Metáfora** | "El carro del Señor" = el trueno |

- **Apóstrofe:** la voz habla con algo o alguien que no puede contestar.
- **Prosopopeya:** se dan rasgos humanos a algo que no es humano (*personification*).
- **Metonimia:** una cosa se nombra con otra **relacionada**. Un trono no se parece al cielo, pero está unido al poder de Dios.
- **Aliteración:** se repite un sonido. La **r** fuerte suena como el trueno.

### Lo sublime
Los románticos llaman **sublime** a algo tan grande que da **miedo y placer** a la vez. Busca las parejas de palabras: el manto es "aterrador y majestuoso". Esa mezcla es la clave del tono.

### Comparar
| Obra | Semejanza |
|---|---|
| *El caminante sobre el mar de nubes*, Friedrich | Una persona sola ante la naturaleza |
| *Hurricane at Tarpon Bend*, Brandien | La fuerza de un huracán |
| "Canción del pirata", Espronceda | La libertad lejos de la sociedad |
| Salmo XVII, Quevedo | El paisaje lleva a una idea más alta |

En el cuadro de **Friedrich**, el hombre está de espaldas sobre una roca y mira la niebla. Como la voz de Heredia, no se esconde. **La diferencia:** el cuadro es silencioso, y el poema grita.`,
      blocks: [
        verse('soplo'),
        sort('Nombra la figura', ['Apóstrofe', 'Prosopopeya', 'Metonimia', 'Aliteración'],
          ['“¡Gigante de los aires, te saludo...!”', 'Apóstrofe', 'Habla directamente con el huracán.'],
          ['“Los brazos rapidísimos enarca”', 'Prosopopeya', 'Un huracán no tiene brazos.'],
          ['“Al trono del Señor” por el cielo', 'Metonimia', 'El trono está relacionado con el poder de Dios.'],
          ['“Hiere y aterra al suelo”', 'Aliteración', 'Se repite el sonido de la r.'],
          ['“Los pajarillos tiemblan”, y los bosques “responden”', 'Prosopopeya', 'Los bosques contestan como personas.']),
      ],
      precheck: ask('¿Cuántas sílabas tiene un heptasílabo?',
        ['Siete', 'Hepta- significa siete.'],
        ['Ocho', 'Eso es un octosílabo.'],
        ['Once', 'Eso es un endecasílabo.'],
        ['Catorce', 'Eso es un alejandrino.']),
      checkpoints: [
        ask('¿Qué relación hay entre la forma y el tema?',
          ['Los versos desiguales y cortados imitan el movimiento de la tormenta.', 'La forma libre refuerza la emoción romántica.'],
          ['La forma fija da una sensación de orden.', 'El poema no tiene estrofas fijas.'],
          ['Es un soneto porque habla de Dios.', 'No tiene catorce versos ni ese esquema.'],
          ['No hay relación.', 'El ritmo cambia con la tormenta.']),
        ask('¿Cuál es el mejor argumento para llamar romántico a este poema?',
          ['Un yo libre encuentra lo sublime en una naturaleza salvaje.', 'Une el individuo, la emoción y la naturaleza.'],
          ['Describe con objetividad la vida de los campesinos.', 'Eso se acerca al Realismo.'],
          ['Respeta todas las reglas clásicas.', 'Las rompe.'],
          ['Cuenta una historia de amor.', 'El Romanticismo no habla solo de amor.']),
      ],
      revisit:
        'Endecasílabos y heptasílabos, poema no estrófico. Apóstrofe, prosopopeya, metonimia, aliteración. Lo sublime: miedo y placer. Compara con Friedrich y con Espronceda.',
    },
    {
      id: 'Bécquer',
      ced: '1.C.i, 1.F, 2.C',
      title: 'Rima LIII: “Volverán las oscuras golondrinas”',
      minutes: 9,
      summary:
        'La naturaleza se repite cada año, pero los momentos de un amor son únicos. La voz le dice a su antigua amada que nadie la querrá igual.',
      body: String.raw`### El autor
**Gustavo Adolfo Bécquer** (1836–1870) nació en Sevilla. Escribió cuando el Romanticismo ya terminaba, y por eso se le llama **posromántico**. Su tono es más íntimo y sencillo que el de Heredia. Sus *Rimas* se publicaron en **1871**, después de su muerte.

### El poema
> Volverán las oscuras golondrinas  
> en tu balcón sus nidos a colgar,  
> y, otra vez, con el ala a sus cristales  
> jugando llamarán.
>
> Pero aquellas que el vuelo refrenaban  
> tu hermosura y mi dicha a contemplar,  
> aquellas que aprendieron nuestros nombres...  
> esas... ¡no volverán!
>
> Volverán las tupidas madreselvas  
> de tu jardín las tapias a escalar,  
> y otra vez a la tarde, aun más hermosas,  
> sus flores se abrirán;
>
> pero aquellas, cuajadas de rocío,  
> cuyas gotas mirábamos temblar  
> y caer, como lágrimas del día...  
> esas... ¡no volverán!
>
> Volverán del amor en tus oídos  
> las palabras ardientes a sonar;  
> tu corazón de su profundo sueño  
> tal vez despertará;
>
> pero mudo y absorto y de rodillas,  
> como se adora a Dios ante su altar,  
> como yo te he querido... desengáñate,  
> ¡así no te querrán!

**Vocabulario:** *golondrinas* = swallows; *nidos* = nests; *refrenaban* = slowed; *dicha* = happiness; *tupidas madreselvas* = thick honeysuckle; *tapias* = garden walls; *cuajadas de rocío* = covered in dew; *absorto* = entranced; *desengáñate* = face the truth.

### La estructura
El poema tiene **tres pares** de estrofas. La primera dice qué **volverá** y la segunda dice qué **no volverá**.

| Volverá | No volverá |
|---|---|
| Las golondrinas | Las que sabían "nuestros nombres" |
| Las madreselvas | Las que miraban juntos |
| Palabras de amor | Un amor como el suyo |

Va **de afuera hacia adentro**: del balcón al jardín, y del jardín al corazón.

### Términos literarios
| Término | En el poema |
|---|---|
| **Anáfora** | "Volverán..." abre tres estrofas |
| **Paralelismo** | Se repite la estructura "Volverán / pero" |
| **Hipérbaton** | "en tu balcón sus nidos a colgar" |
| **Encabalgamiento** | La frase sigue en el verso siguiente |
| **Pie quebrado** | El último verso de cada estrofa es más corto |

En orden normal: *Las oscuras golondrinas volverán a colgar sus nidos en tu balcón*.

El **pie quebrado** tiene aquí siete sílabas, y los otros versos tienen once. El verso corto suena como un golpe: "¡no volverán!".

### El tono
Hay **nostalgia**, pero también **orgullo** y un poco de reproche. *Desengáñate* es un mandato duro. La voz no pide que ella regrese. Le dice lo que ha perdido.`,
      blocks: [
        verse('nidos'),
        sort('¿Volverá o no volverá?', ['Volverá', 'No volverá'],
          ['Golondrinas en el balcón', 'Volverá', 'La naturaleza se repite cada año.'],
          ['Las golondrinas que aprendieron sus nombres', 'No volverá', 'Eran testigos de ese amor.'],
          ['Las flores de la madreselva', 'Volverá', 'Se abrirán “aun más hermosas”.'],
          ['Palabras ardientes en los oídos de ella', 'Volverá', 'Otros le hablarán de amor.'],
          ['Alguien que la quiera “de rodillas”', 'No volverá', '“¡Así no te querrán!”']),
      ],
      precheck: ask('¿Qué son las golondrinas?',
        ['Pájaros que se van y vuelven cada año', 'Por eso son una imagen del tiempo que se repite.'],
        ['Flores de jardín', 'Las flores son las madreselvas.'],
        ['Cartas de amor', 'El poema no habla de cartas.'],
        ['Hermanas de la amada', 'Son aves (swallows).']),
      checkpoints: [
        ask('¿Qué contraste organiza todo el poema?',
          ['El tiempo que se repite en la naturaleza y el tiempo único del amor', '“Volverán” se opone a “no volverán”.'],
          ['La ciudad y el campo', 'Ese contraste no aparece.'],
          ['La vida y la guerra', 'No se habla de guerra.'],
          ['La riqueza y la pobreza', 'Eso es más propio de “Las medias rojas”.']),
        ask('¿Qué efecto tiene la comparación “como se adora a Dios ante su altar”?',
          ['Presenta el amor de la voz como algo sagrado y total.', 'Es un símil que hace único ese amor.'],
          ['Muestra que la voz es sacerdote.', 'Es una comparación, no un oficio.'],
          ['Critica la religión.', 'Usa la adoración como modelo de amor.'],
          ['Dice que ella murió.', 'La voz le habla, y dice que otros la amarán.']),
      ],
      revisit:
        'Tres pares: volverá / no volverá. Balcón, jardín, corazón. Anáfora, paralelismo, hipérbaton, encabalgamiento, pie quebrado de siete sílabas. Nostalgia y orgullo. Posromántico, 1871.',
    },
    {
      id: 'Pardo Bazán I',
      ced: '1.A, 1.C.iii, 2.D',
      title: '“Las medias rojas”: la trama y el ambiente',
      minutes: 8,
      summary:
        'Ildara quiere emigrar a América. Su padre ve sus medias nuevas, entiende el plan y la golpea. Ella pierde un ojo y un diente, y el barco ya no la acepta.',
      body: String.raw`### La autora
**Emilia Pardo Bazán** (1851–1921) nació en La Coruña, en **Galicia**. Llevó el debate sobre el Naturalismo a España y defendió la educación de las mujeres.

### La historia
1. **Ildara** entra en casa cargada de leña. Es muy pobre, y cocina patatas, berzas (*cabbage*) y judías secas.
2. Al agacharse junto al fuego, su padre, el **tío Clodio**, ve "una media roja, de algodón".
3. Él pregunta de dónde sacó el dinero. Ella **miente**: dice que vendió unos huevos al abad.
4. El narrador cuenta la **verdad**: un **gancho** (*a recruiter of emigrants*) le dio dinero como señal para el viaje.
5. Clodio la golpea en la cara.
6. Ildara pierde un diente y queda **tuerta** (*blind in one eye*).
7. "Y nunca más el barco la recibió."

### Los personajes
| Personaje | Qué quiere |
|---|---|
| **Ildara** | Salir de la pobreza |
| **Clodio** | Que ella se quede y trabaje |
| **Mariola**, la prima | Ya fue marcada por su madre |

El padre no actúa solo por furia. Es viudo y casi no puede cultivar la tierra que tiene "en arriendo" (*rented*). Si ella se va, él se queda **solo y sin trabajo**.

### Ambiente y atmósfera
- El **ambiente** es el lugar y la sociedad: una casa de campo en Galicia, pobre y con lluvia.
- La **atmósfera** es la sensación que deja: encierro, humo y peligro.

La leña está húmeda y da "una humareda acre". El lector siente que **falta el aire** antes de que empiece la violencia.

### El habla de Galicia
Los **regionalismos** dan realismo a los diálogos:

| En el cuento | Español general |
|---|---|
| *novidá* | novedad |
| *ninguén* | nadie |
| *merqué* | compré |
| *mociña* | muchacha joven |`,
      blocks: [
        order('Ordena el cuento', 'toca los hechos en el orden en que ocurren en la escena', 'Ildara entra con la leña', 'Clodio ve la media roja', 'Ildara dice que vendió huevos', 'Clodio la golpea en la cara', 'El médico habla de la retina', 'El barco no la recibe'),
        sort('¿Quién lo piensa o lo quiere?', ['Ildara', 'Clodio'],
          ['Ir a un país “donde el oro rueda por las calles”', 'Ildara', 'Es su sueño de emigrar.'],
          ['Que las mujeres de bien van descalzas', 'Clodio', 'Usa la tradición contra su hija.'],
          ['Seguir en la tierra arrendada', 'Clodio', 'Le tiene un cariño “maquinal, absurdo”.'],
          ['Proteger su cara', 'Ildara', 'Su belleza es la base de su plan.'],
          ['No quedarse solo', 'Clodio', 'Es viudo y casi no puede trabajar.']),
      ],
      precheck: ask('¿De dónde sale en realidad el dinero para las medias?',
        ['Del gancho, como adelanto del viaje', 'Le dio cinco pesos “de señal”.'],
        ['De unos huevos vendidos al abad', 'Eso es lo que Ildara le dice a su padre.'],
        ['De un regalo de Mariola', 'Mariola aparece por otra razón.'],
        ['De Clodio', 'Clodio no sabía nada.']),
      checkpoints: [
        ask('¿Por qué golpea Clodio precisamente la cara?',
          ['Si pierde su belleza, Ildara no podrá emigrar.', 'El final lo confirma: el barco pide gente sana y con “dentadura completa”.'],
          ['Quiere que ella vaya al médico.', 'La lleva tarde y de mala gana.'],
          ['Ella le pegó primero.', 'Ildara solo se defiende.'],
          ['No le gustan las medias rojas de algodón.', 'Las medias son solo la señal del plan.']),
        ask('¿Qué hace la mención de Mariola?',
          ['Anticipa la violencia y muestra que es común.', 'Su propia madre la dejó marcada.'],
          ['Presenta a la mejor amiga que ayuda a Ildara.', 'Mariola no ayuda en la escena.'],
          ['Explica quién compró las medias.', 'No tiene relación con la compra.'],
          ['Añade humor.', 'Es un recuerdo de miedo.']),
      ],
      revisit:
        'Leña, media roja, mentira de los huevos, el gancho, los golpes, tuerta, el barco. Clodio teme quedarse solo. Galicia pobre y húmeda, humo, encierro. Regionalismos: novidá, ninguén, merqué.',
    },
    {
      id: 'Pardo Bazán II',
      ced: '1.C.i, 1.C.v, 2.C, 2.E',
      title: '“Las medias rojas”: símbolos, narrador y crítica',
      minutes: 8,
      summary:
        'El narrador omnisciente sabe lo que nadie dice. Las medias son un símbolo de libertad que se convierte en castigo. El cuento critica la pobreza y el poder del padre.',
      body: String.raw`### Un narrador que lo sabe todo
El **narrador omnisciente** conoce los pensamientos de los dos:
- el **sueño** de Ildara y el trato con el gancho;
- el **miedo** de Clodio a quedarse solo.

Por eso el lector sabe que ella miente **antes** de los golpes. Eso crea tensión.

La voz parece fría. Cuenta los golpes sin comentarios largos, casi como un informe médico: "un desprendimiento de la retina". Esa distancia es típica del **Naturalismo**.

### Los símbolos
| Símbolo | Puede significar |
|---|---|
| **Medias rojas** | Libertad, deseo, y la sangre que vendrá |
| **Fuego y humo** | La furia que crece |
| **Barco** | Un futuro posible |
| **Ojo perdido** | El futuro que ya no puede ver |

### Figuras
| Término | En el cuento |
|---|---|
| **Prosopopeya** | La llama es "lamedora de la negra panza del pote" |
| **Sinestesia** | "un negro terciopeloso" |
| **Descripción** | La uña de Clodio, "color de ámbar oscuro" |
| **Ironía** | Las medias del viaje impiden el viaje |

La **sinestesia** mezcla dos sentidos. El negro se **ve**, y el terciopelo (*velvet*) se **toca**.

### Por qué es naturalista
1. Los personajes son pobres, y el ambiente los **encierra**.
2. La violencia **se repite** en las familias (Mariola, Ildara).
3. El cuerpo se describe con detalles duros.
4. El final no deja esperanza.

### La construcción del género
En su mundo, el valor de Ildara está en su **cara** y en su **trabajo**. Su padre controla las dos cosas. El narrador dice que ya es mayor de edad, "libre de la autoridad paterna". La ley se lo permite, pero **la fuerza se lo quita**.

El sueño también es engañoso. El gancho gana dinero con las jóvenes, y los que emigran "han de ir sanos". El barco también trata a las personas como **cuerpos**.

### Comparar
| Obra | Relación |
|---|---|
| "¡Adiós, Cordera!", Clarín | Campesinos y pérdida |
| "El hijo", Quiroga | Un padre y un final violento |
| *Paseo a orillas del mar*, Sorolla | Mujeres ricas, con tiempo libre |
| *Tamalada*, Lomas Garza | Una familia unida en la cocina |

En **Sorolla**, dos mujeres vestidas de blanco pasean por la playa. En el cuento, unas medias baratas son un escándalo. La **clase social** decide quién puede vestirse como quiere.`,
      blocks: [
        sort('¿Qué recurso es?', ['Prosopopeya', 'Sinestesia', 'Ironía', 'Regionalismo'],
          ['La llama “lamedora”', 'Prosopopeya', 'Lame el pote como un ser vivo.'],
          ['“Un negro terciopeloso”', 'Sinestesia', 'Une la vista y el tacto.'],
          ['Las medias pagadas para el viaje lo hacen imposible', 'Ironía', 'El resultado es lo contrario de lo esperado.'],
          ['“No se las debo a ninguén”', 'Regionalismo', '“Ninguén” es gallego.'],
          ['“¿Qué novidá es esa?”', 'Regionalismo', 'Imita el habla de los campesinos.']),
      ],
      precheck: ask('¿Qué sabe un narrador omnisciente?',
        ['Lo que piensan y sienten todos los personajes', 'Conoce el sueño de Ildara y el miedo de Clodio.'],
        ['Solo lo que él mismo vivió', 'Eso es un narrador protagonista.'],
        ['Solo lo que se ve desde afuera', 'Eso es un narrador observador.'],
        ['Nada de los personajes', 'Los conoce por dentro.']),
      checkpoints: [
        ask('¿Qué interpretación de las medias rojas tiene mejor apoyo en el texto?',
          ['Representan el deseo de una vida propia, y anuncian la sangre.', 'Vienen del dinero del viaje y causan la golpiza.'],
          ['Representan el amor de Clodio por su hija.', 'Clodio las rechaza con furia.'],
          ['Son solo un detalle de color.', 'Son el título y la causa del conflicto.'],
          ['Muestran que la familia es rica.', 'Son baratas, de algodón, y aun así sorprenden.']),
        ask('¿Qué rasgo del final es más naturalista?',
          ['El ambiente y la violencia cierran toda salida.', 'No hay justicia ni esperanza.'],
          ['Un héroe salva a Ildara.', 'Nadie la salva.'],
          ['La naturaleza la consuela.', 'Eso sería más romántico.'],
          ['Clodio pide perdón.', 'El texto no lo cuenta.']),
      ],
      revisit:
        'Narrador omnisciente y frío. Medias: libertad, deseo, sangre. Prosopopeya, sinestesia, ironía, regionalismos. Naturalismo: encierro y violencia que se repite. Género y clase deciden el destino.',
    },
    {
      id: 'Comparar',
      ced: '3.A, 5.B, 5.C',
      title: 'Comparar dos textos en el examen',
      minutes: 7,
      summary:
        'El ensayo de comparación pide una tesis, no dos resúmenes. Compara cómo cada autor desarrolla el mismo tema con sus recursos.',
      body: String.raw`### Lo que pide la pregunta 4
La **pregunta 4** es un ensayo de comparación de textos (*Text Comparison*). Recibes dos textos y un tema. Tienes que explicar **cómo** los recursos literarios de cada uno desarrollan ese tema.

El CED avisa de un error muy común: escribir una **respuesta corta** en lugar de un ensayo. Un ensayo necesita **introducción con tesis, párrafos de desarrollo y conclusión**.

### Heredia y Bécquer: la naturaleza y el tiempo
| | Heredia | Bécquer |
|---|---|---|
| **Naturaleza** | Salvaje, única | Suave, se repite |
| **El yo** | Olvida el mundo | Recuerda un amor |
| **Tono** | Exaltado | Nostálgico |

### De un resumen a una tesis
- **Débil:** *Los dos poemas hablan de la naturaleza.*
- **Mejor:** *Los dos poetas usan la naturaleza para hablar del yo.*
- **Fuerte:** *Heredia usa el apóstrofe y la prosopopeya para que la tormenta eleve al yo hasta Dios. Bécquer, en cambio, usa el paralelismo para mostrar que la naturaleza vuelve y el amor no.*

La tesis fuerte nombra **el tema, los recursos y la diferencia**.

### Un plan de cinco pasos
1. **Lee la pregunta** y subraya el tema.
2. En cada texto, marca **dos o tres recursos**.
3. Escribe la **tesis**.
4. Organiza los párrafos **por idea**, no solo por autor.
5. En cada párrafo pon **cita + recurso + efecto**.

### Frases útiles
- *Ambos textos presentan...*
- *A diferencia de..., en este poema...*
- *Mediante el uso de..., la voz poética...*
- *Este recurso refuerza la idea de...*`,
      blocks: [
        sort('¿Resumen o análisis?', ['Resumen', 'Análisis'],
          ['Clodio golpea a su hija y ella pierde un ojo.', 'Resumen', 'Solo cuenta lo que pasa.'],
          ['La anáfora “volverán” imita los ciclos de la naturaleza.', 'Análisis', 'Une un recurso con su efecto.'],
          ['El poema de Heredia trata de un huracán.', 'Resumen', 'Dice el asunto, no el efecto.'],
          ['El tono frío del narrador hace más dura la violencia.', 'Análisis', 'Explica qué logra el narrador.'],
          ['El verso corto detiene el ritmo y subraya la pérdida.', 'Análisis', 'Explica el pie quebrado.']),
        sort('¿De qué obra es la idea?', ['En una tempestad', 'Rima LIII', 'Las medias rojas'],
          ['El yo se alegra de dejar el mundo', 'En una tempestad', '“Al fin, mundo fatal, nos separamos.”'],
          ['Lo que se perdió era irrepetible', 'Rima LIII', '“Esas... ¡no volverán!”'],
          ['El cuerpo de una mujer decide su futuro', 'Las medias rojas', 'El barco exige ojos y dientes sanos.'],
          ['La naturaleza lleva hasta Dios', 'En una tempestad', 'La voz se eleva “al trono del Señor”.'],
          ['La pobreza encierra a una familia', 'Las medias rojas', 'Es una idea naturalista.']),
      ],
      precheck: ask('¿Qué debe tener una buena tesis de comparación?',
        ['El tema, los recursos y una diferencia o semejanza', 'Así el lector sabe qué vas a demostrar.'],
        ['El resumen de los dos textos', 'El resumen no es un argumento.'],
        ['Solo los nombres de los autores', 'Falta la idea.'],
        ['Tu opinión sobre qué texto es más bonito', 'La pregunta pide análisis.']),
      checkpoints: [
        ask('¿Cuál es la mejor tesis para comparar Rima LIII y “En una tempestad”?',
          ['En los dos la naturaleza revela al yo, pero Bécquer la usa para medir una pérdida y Heredia para acercarse a Dios.', 'Tiene un tema común y una diferencia clara.'],
          ['Los dos poemas son muy buenos y famosos.', 'Es una opinión sin análisis.'],
          ['Bécquer nació en Sevilla y Heredia en Cuba.', 'Es un dato, no una tesis.'],
          ['En un poema hay pájaros y en el otro hay un toro.', 'Es una observación sin interpretación.']),
        ask('Quieres probar que Ildara no puede escapar de su ambiente. ¿Qué cita sirve mejor?',
          ['“Y nunca más el barco la recibió”', 'Cierra la única salida que tenía.'],
          ['“¿Qué novidá es esa?”', 'Muestra el habla regional.'],
          ['“Vendí al abade unos huevos”', 'Es la mentira que cuenta.'],
          ['“una media roja, de algodón”', 'Presenta el objeto, pero no el encierro.']),
      ],
      revisit:
        'Pregunta 4: ensayo completo con tesis. Tema + recursos + diferencia. Párrafos por idea, con cita, recurso y efecto. Heredia: naturaleza única que eleva. Bécquer: naturaleza que vuelve, amor que no.',
    },
  ],
};

export default pack;
