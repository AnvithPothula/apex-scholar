/**
 * AP Spanish Literature and Culture Unit 6: Teatro y poesía del siglo XX —
 * study pack.
 *
 * Written against the AP Spanish Literature and Culture CED effective Fall
 * 2023. Covers the unit's eight required works: Lorca's La casa de Bernarda
 * Alba and "Prendimiento de Antoñito el Camborio", Dragún's "El hombre que se
 * convirtió en perro", Neruda's "Walking around", Guillén's "Balada de los dos
 * abuelos", Morejón's "Mujer negra", Julia de Burgos's "A Julia de Burgos" and
 * Storni's "Peso ancestral", with the CED's themes, comparative works and
 * literary terms. Written mainly in Spanish with English glosses.
 *
 * "Prendimiento" (1928) and "Peso ancestral" (1919) are quoted from the
 * public-domain texts on Wikisource, with modern spelling. The other six works
 * may still be protected in the United States, so they are told in our own
 * words, with no more than a word or two quoted.
 *
 * Simulations: verdad-lab (new preset) and scansion-lab (three new verses).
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
const sim = (id, preset) => ({ type: 'sim', sim: id, props: { preset } });

const pack = {
  slug: 'ap-spanish-literature-and-culture/unit-6',
  subject: 'AP Spanish Literature and Culture',
  unit: 'Unit 6: Teatro y poesía del siglo XX',
  examWeight: 'no unit weighting (works from every unit can appear)',
  intro:
    'Una casa cerrada, un hombre que ladra, un gitano preso y varias voces que preguntan “¿quién soy yo?”. Las ocho obras de esta unidad muestran a personas que chocan con las reglas de su sociedad. ' +
    '(Eight required works from 1919 to 1979, taught mostly in Spanish with English help.)',
  sections: [
    {
      id: 'Contexto',
      ced: 'Unit 6 overview; 2.E',
      title: 'Las vanguardias: romper las reglas',
      minutes: 7,
      summary:
        'Dos guerras cambian el mundo, y los escritores buscan formas nuevas. Conoce cuatro corrientes: vanguardia, surrealismo, poesía afrocaribeña y teatro del absurdo.',
      body: String.raw`### Preguntas esenciales del CED
- ¿Para qué presenta un autor los **problemas sociales**?
- ¿Cómo afecta la sociedad a la **identidad** de una persona?
- ¿Cómo aparece la **identidad nacional** en la literatura?

### El momento
La Primera Guerra Mundial (1914–1918) y la **Guerra Civil española** (1936–1939) rompen la confianza en el progreso. El Modernismo elegante ya no parece suficiente.

### Cuatro corrientes
| Corriente | Qué hace |
|---|---|
| **Vanguardia** | Rompe con lo anterior. Usa **verso libre** y metáforas nuevas. |
| **Surrealismo** | Mezcla lo real con los sueños y el inconsciente. |
| **Poesía afrocaribeña** | Usa ritmos, sonidos y temas de raíz africana. Celebra el **mestizaje**. |
| **Teatro del absurdo** | Muestra situaciones imposibles para criticar algo real. |

### Las ocho obras
| Obra | Autor y país |
|---|---|
| "Peso ancestral" (1919) | Alfonsina Storni, Argentina |
| "Prendimiento de Antoñito..." (1928) | Federico García Lorca, España |
| "Balada de los dos abuelos" (1934) | Nicolás Guillén, Cuba |
| "Walking around" (1935) | Pablo Neruda, Chile |
| *La casa de Bernarda Alba* (1936) | Federico García Lorca, España |
| "A Julia de Burgos" (1938) | Julia de Burgos, Puerto Rico |
| "El hombre que se convirtió en perro" (1957) | Osvaldo Dragún, Argentina |
| "Mujer negra" (1979) | Nancy Morejón, Cuba |

### Tres grupos para recordar
1. **La mujer y las reglas:** Bernarda Alba, Julia de Burgos, Storni.
2. **La raíz africana de Cuba:** Guillén, Morejón.
3. **El individuo contra su entorno** (*surroundings*): Antoñito, Neruda, Dragún.`,
      blocks: [
        sort('¿Qué corriente es?', ['Surrealismo', 'Poesía afrocaribeña', 'Teatro del absurdo'],
          ['Un empleado empieza a ladrar en su trabajo', 'Teatro del absurdo', 'Es imposible, pero critica algo real.'],
          ['Los versos imitan el sonido de los tambores', 'Poesía afrocaribeña', 'El ritmo es parte del mensaje.'],
          ['En una ciudad aparecen dientes olvidados dentro de una cafetera', 'Surrealismo', 'Une objetos como en un sueño.'],
          ['El poema reúne a un antepasado de España y a otro de África', 'Poesía afrocaribeña', 'Trata del mestizaje.'],
          ['Los personajes aceptan lo imposible como si fuera normal, y el público se ríe y se asusta', 'Teatro del absurdo', 'La exageración sirve a la crítica.']),
        timeline('Ordena la época', [
          [1919, 'Storni publica “Peso ancestral”'],
          [1928, 'Lorca publica el Romancero gitano'],
          [1934, 'Guillén publica “Balada de los dos abuelos”'],
          [1936, 'Empieza la Guerra Civil y matan a Lorca'],
          [1957, 'Se estrena la obra de Dragún'],
          [1979, 'Morejón publica “Mujer negra” en un libro'],
        ]),
      ],
      precheck: ask('¿Qué es el verso libre?',
        ['Verso sin medida ni rima fijas', 'Muchos poetas de esta época lo prefieren.'],
        ['Verso de ocho sílabas con rima asonante', 'Eso es un romance.'],
        ['Verso de once sílabas en un soneto', 'Un soneto tiene una forma fija.'],
        ['Verso que habla de la libertad', 'El nombre se refiere a la forma y no al tema.']),
      checkpoints: [
        ask('¿Por qué los autores del teatro del absurdo usan situaciones imposibles?',
          ['Para que un problema social real se vea con más claridad', 'La exageración hace visible lo que ya aceptamos.'],
          ['Para que el público olvide sus problemas', 'Quieren lo contrario: que piense.'],
          ['Para imitar la realidad con exactitud', 'Eso es propio del Realismo.'],
          ['Para enseñar una religión', 'No es su propósito.']),
        ask('Un poema de 1931 repite sonidos fuertes, inventa palabras y habla del origen africano de una isla. ¿De qué corriente es?',
          ['Poesía afrocaribeña', 'Tiene elementos auditivos, neologismos y mestizaje.'],
          ['Generación del 98', 'Se centra en España y usa un estilo sobrio.'],
          ['Neoclasicismo', 'Es del siglo XVIII y sigue reglas estrictas.'],
          ['Teatro del absurdo', 'Es un poema, no una obra de teatro.']),
      ],
      revisit:
        'Después de la guerra, los autores rompen reglas. Vanguardia: verso libre. Surrealismo: sueños. Poesía afrocaribeña: ritmo y mestizaje. Teatro del absurdo: lo imposible para criticar lo real.',
    },
    {
      id: 'Bernarda I',
      ced: '1.E, 1.H, 2.E',
      title: 'La casa de Bernarda Alba: la trama',
      minutes: 11,
      summary:
        'Una viuda encierra a sus cinco hijas durante ocho años de luto. Un hombre que nunca aparece en escena rompe la paz de la casa.',
      body: String.raw`### El autor y la obra
**Federico García Lorca** (1898–1936) terminó esta obra en junio de **1936**. Dos meses después lo mataron, al principio de la Guerra Civil. La obra se estrenó en **Buenos Aires** en **1945**.

El subtítulo dice que es un drama de mujeres en los pueblos de España. En escena **solo hay mujeres**.

### Las mujeres de la casa
| Personaje | Quién es |
|---|---|
| **Bernarda** (60) | La madre. Manda con un bastón. |
| **Angustias** (39) | La mayor y la más rica: heredó de su padre, el primer marido. |
| **Magdalena, Amelia** | Hermanas tristes y resignadas. |
| **Martirio** (24) | También ama a Pepe. Siente envidia (*envy*). |
| **Adela** (20) | La menor. Quiere ser libre. |
| **La Poncia** | La criada. Ve todo y avisa. |
| **María Josefa** | La abuela, encerrada por "loca". Dice verdades. |

**Pepe el Romano** nunca sale a escena. Lo vemos por lo que dicen de él.

### Acto I: se cierran las puertas
Bernarda vuelve del entierro de su segundo marido. Impone **ocho años de luto** (*mourning*): no entrará ni el aire de la calle. Pepe quiere casarse con Angustias por su **dinero**. Adela se prueba un **vestido verde**.

### Acto II: crece el secreto
Las hermanas cosen. Las horas no coinciden: Pepe se queda hasta la madrugada, pero no con Angustias. La Poncia descubre la verdad. Martirio roba el **retrato** de Pepe. Fuera, el pueblo castiga a una mujer soltera que mató a su bebé. Bernarda pide que la maten, y Adela grita que no.

### Acto III: la noche
Martirio descubre a Adela con Pepe. Adela **rompe el bastón** de su madre. Bernarda dispara y falla, pero Martirio da a entender que Pepe ha muerto. Adela **se ahorca** (*hangs herself*). Bernarda ordena decir que su hija murió **virgen** y pide silencio.

La primera palabra de Bernarda es "silencio", y la última también.`,
      blocks: [
        sim('verdad-lab', 'bernarda'),
        order('Ordena la trama', 'ordena los hechos de la obra',
          'Bernarda anuncia ocho años de luto',
          'Adela se pone un vestido verde',
          'Encuentran el retrato de Pepe en la cama de Martirio',
          'Adela rompe el bastón de su madre',
          'Bernarda dispara contra Pepe y falla',
          'Bernarda ordena decir que su hija murió virgen'),
      ],
      precheck: ask('¿Por qué quiere Pepe casarse con Angustias?',
        ['Porque ella tiene más dinero', 'Heredó del primer marido de Bernarda.'],
        ['Porque es la más joven', 'La más joven es Adela.'],
        ['Porque Bernarda lo obliga', 'Es él quien la busca, por interés.'],
        ['Porque se aman desde niños', 'Todas saben que no la quiere.']),
      checkpoints: [
        ask('¿Por qué es importante que Pepe el Romano no aparezca en escena?',
          ['Muestra que el poder de los hombres domina la casa aunque no estén', 'Su ausencia pesa más que muchas presencias.'],
          ['Porque ya ha muerto al empezar la obra', 'Está vivo hasta el final.'],
          ['Porque es un personaje inventado por Adela', 'Todas hablan de él y lo oyen.'],
          ['Porque no tiene importancia para la trama', 'Es la causa del conflicto.']),
        ask('¿Qué le importa más a Bernarda cuando muere Adela?',
          ['Lo que pensará el pueblo', 'Manda decir que murió virgen y prohíbe llorar.'],
          ['Pedir perdón a sus hijas', 'No reconoce ninguna culpa.'],
          ['Castigar a La Poncia', 'No habla de eso al final.'],
          ['Casar a Angustias esa misma semana', 'La boda ya no es el tema.']),
      ],
      revisit:
        'Bernarda impone ocho años de luto a cinco hijas. Pepe busca el dinero de Angustias y ve a Adela de noche. Adela rompe el bastón, cree que Pepe ha muerto y se mata. Bernarda pide silencio.',
    },
    {
      id: 'Bernarda II',
      ced: '1.C, 1.E, 1.H, 2.B',
      title: 'La casa de Bernarda Alba: símbolos y tragedia',
      minutes: 10,
      summary:
        'Los colores, el calor, el agua y el bastón cuentan la historia sin palabras. La casa es una cárcel, y la honra importa más que la vida.',
      body: String.raw`### Los símbolos
| Símbolo | Qué sugiere |
|---|---|
| **El bastón** | El poder de Bernarda. Al romperlo, Adela rompe su autoridad. |
| **El negro** | El luto, la muerte y la obediencia. |
| **El verde** | El deseo y la rebeldía. En Lorca también anuncia la muerte. |
| **Las paredes blancas** | La pureza que Bernarda quiere mostrar. Cada acto son menos blancas. |
| **El calor y la sed** | El deseo reprimido (*repressed*). |
| **El caballo** | La pasión que da golpes para salir. |
| **El pozo** (*well*) | Agua quieta: un pueblo sin río y sin libertad. |

### Los nombres hablan
**Angustias**, **Martirio** y **Magdalena** sugieren dolor. **Bernarda** suena a fuerza.

### La imagen pública y la privada
Bernarda vive para la **honra** (*honor in the eyes of others*). Por eso la verdad no importa: importa **que no se sepa**. La Poncia le avisa varias veces, y ella no quiere ver. Esta ceguera es su **falla trágica** (*tragic flaw*).

### ¿Sigue las tres unidades?
- **Lugar:** sí. Todo pasa en la casa, cada vez más adentro.
- **Acción:** sí. Hay un solo conflicto.
- **Tiempo:** no del todo. Va del día a la noche, pero no es un solo día.

### Quién manda
- El **sistema patriarcal** funciona sin hombres en escena: lo defiende una mujer.
- La **clase social** también separa. Bernarda desprecia a los pobres y le recuerda a La Poncia que es una criada.
- Dos mujeres se resisten: **Adela** con su cuerpo y **María Josefa** con su "locura".

### Prefiguración
La mujer castigada por el pueblo al final del Acto II anuncia el destino de Adela. María Josefa también avisa de que ninguna se casará.

### Para comparar
El CED la une con **"La noche buena"**, de Tomás Rivera. En las dos obras, el miedo y el encierro limitan la vida de una mujer.`,
      blocks: [
        sort('¿Qué representa?', ['El control', 'El deseo de libertad'],
          ['El bastón de Bernarda', 'El control', 'Con él golpea y manda.'],
          ['El vestido verde', 'El deseo de libertad', 'Es lo contrario del luto.'],
          ['Las puertas y ventanas cerradas', 'El control', 'La casa se convierte en cárcel.'],
          ['El caballo que golpea la pared', 'El deseo de libertad', 'Es una fuerza encerrada que quiere salir.'],
          ['El luto de ocho años', 'El control', 'La tradición justifica el encierro.'],
          ['Los sueños de la abuela de irse al mar', 'El deseo de libertad', 'El mar se opone al pozo.']),
        sort('¿Qué término literario es?', ['Acotación', 'Prefiguración', 'Ironía dramática'],
          ['El texto indica cómo son las paredes y qué se oye fuera', 'Acotación', 'Son instrucciones para la escena.'],
          ['El castigo de una vecina anuncia lo que le pasará a Adela', 'Prefiguración', 'Un hecho avisa de otro posterior.'],
          ['Bernarda dice que en su casa no pasa nada, y el público sabe que sí', 'Ironía dramática', 'El público sabe más que el personaje.']),
      ],
      precheck: ask('¿Qué significa el bastón de Bernarda?',
        ['Su autoridad', 'Cuando Adela lo rompe, deja de obedecer.'],
        ['Su enfermedad', 'No lo usa solo para caminar.'],
        ['Su amor por el marido', 'No tiene relación con él.'],
        ['Su pobreza', 'Es una familia con dinero en su pueblo.']),
      checkpoints: [
        ask('¿Cuál es la mejor tesis sobre el poder en esta obra?',
          ['Una mujer defiende las mismas reglas patriarcales que hacen sufrir a sus hijas', 'Explica una idea y permite buscar pruebas.'],
          ['Bernarda es mala y Adela es buena', 'Es demasiado simple para un análisis.'],
          ['La obra tiene tres actos y muchos personajes', 'Es un dato y no una interpretación.'],
          ['Los hombres de la obra hablan demasiado', 'Ningún hombre habla en escena.']),
        ask('Las paredes pasan de muy blancas a un blanco azulado. ¿Qué sugiere este cambio?',
          ['La pureza que Bernarda quiere mostrar se va perdiendo', 'El color acompaña al secreto y a la noche.'],
          ['La familia se vuelve más rica', 'El dinero no cambia.'],
          ['La obra pasa a otra casa', 'Es siempre la misma casa.'],
          ['Llega la paz a la familia', 'La tensión aumenta en cada acto.']),
      ],
      revisit:
        'Bastón: poder. Verde: deseo y muerte. Blanco: apariencia. Calor: represión. La honra vale más que la verdad. Bernarda no quiere ver, y esa es su falla trágica. Se compara con “La noche buena”.',
    },
    {
      id: 'Dragún',
      ced: '1.E, 1.H, 2.E',
      title: '“El hombre que se convirtió en perro”: el precio de un trabajo',
      minutes: 9,
      summary:
        'Un hombre sin trabajo acepta el puesto de un perro guardián. Poco a poco deja de ser una persona. Es una sátira del trabajo que deshumaniza.',
      body: String.raw`### El autor y la obra
**Osvaldo Dragún** (1929–1999) nació en Argentina. Esta pieza breve pertenece a ***Historias para ser contadas***, que un grupo de teatro independiente estrenó en **1957**.

### Los personajes no tienen nombre
Son **Actor 1**, **Actor 2**, **Actor 3** y **Actriz**. El Actor 1 es el hombre y la Actriz es su esposa. Los otros dos hacen **muchos papeles**: jefes, médicos, empleados.

Sin nombre, el hombre puede ser **cualquiera de nosotros**.

### La trama
1. El hombre busca trabajo, y no hay ningún puesto libre.
2. Muere el **perro del sereno** (*night watchman*). Le ofrecen su lugar.
3. Acepta "por ahora". Duerme en la casilla, come como un perro y ladra.
4. Su esposa se muda a una habitación con otras mujeres porque el dinero no alcanza.
5. Cuando busca otro empleo, siempre se lo niegan.
6. La esposa está **embarazada** y tiene miedo de que el bebé nazca perro.
7. El hombre huye corriendo a cuatro patas (*on all fours*). Al final solo puede ladrar.

### Cómo está hecho
- **Teatro del absurdo:** una situación imposible se cuenta con total normalidad.
- **Metateatro:** los actores hablan al **público** y dicen que van a representar una historia. No nos dejan olvidar que es teatro.
- **Casi sin decorado:** el cuerpo y la voz lo hacen todo. Las **acotaciones** son esenciales.
- **Lenguaje:** cuando pierde las palabras, pierde su humanidad.

### Qué critica
Una sociedad que valora a la persona solo por **lo que produce**. Nadie obliga al hombre con violencia. Acepta porque tiene hambre, y después **se acostumbra**. Eso da más miedo.

### Para comparar
| Obra | Qué comparten |
|---|---|
| *El delantal blanco* | Los papeles sociales se pueden cambiar como un traje. |
| *Lazarillo de Tormes* | El hambre obliga a servir a un amo. |
| "Las medias rojas" | La pobreza decide el futuro de una persona. |`,
      blocks: [
        order('De hombre a perro', 'ordena los pasos del cambio',
          'Busca trabajo y no encuentra nada',
          'Acepta el lugar del perro del sereno',
          'Su esposa se va a vivir con otras mujeres',
          'Ella le dice que tiene miedo por el bebé',
          'Huye a cuatro patas y solo puede ladrar'),
        sort('¿Qué técnica es?', ['Metateatro', 'Hipérbole', 'Acotación'],
          ['Los actores avisan al público de que van a contar una historia', 'Metateatro', 'El teatro habla de sí mismo.'],
          ['Un mal empleo convierte a un hombre en animal', 'Hipérbole', 'Exagera el daño para que lo veamos.'],
          ['El texto dice cómo debe moverse el actor', 'Acotación', 'No se dice en voz alta.'],
          ['Un actor cambia de papel delante de nosotros', 'Metateatro', 'Vemos que es una representación.']),
      ],
      precheck: ask('¿Qué trabajo acepta el hombre?',
        ['El de un perro guardián que ha muerto', 'Es el único puesto libre.'],
        ['El de sereno', 'El sereno es el dueño del perro.'],
        ['El de médico', 'Un médico aparece como otro personaje.'],
        ['El de actor de teatro', 'Los actores solo cuentan su historia.']),
      checkpoints: [
        ask('¿Por qué los personajes se llaman Actor 1, Actor 2, Actor 3 y Actriz?',
          ['Para mostrar que puede pasarle a cualquiera y que vemos una representación', 'Es universal y metateatral a la vez.'],
          ['Porque el autor olvidó ponerles nombre', 'Es una decisión con sentido.'],
          ['Porque son personas famosas', 'Son lo contrario: gente común.'],
          ['Porque la obra es una biografía', 'Es una historia inventada.']),
        ask('¿Qué comparten el hombre de esta obra y Lazarillo?',
          ['El hambre los hace aceptar un amo que los trata mal', 'La necesidad económica limita su libertad.'],
          ['Los dos terminan ricos', 'Ninguno lo consigue.'],
          ['Los dos cuentan su vida en una carta', 'Solo Lazarillo escribe la suya.'],
          ['Los dos se convierten en animales', 'Eso solo pasa en la obra de Dragún.']),
      ],
      revisit:
        'Dragún, 1957, teatro del absurdo. Un hombre acepta el puesto de un perro y acaba ladrando. Personajes sin nombre, metateatro, hipérbole. Critica una sociedad que solo valora el trabajo.',
    },
    {
      id: 'Antoñito',
      ced: '1.A, 1.B, 1.E, 2.E',
      title: '“Prendimiento de Antoñito el Camborio”: un gitano sin su vara',
      minutes: 11,
      summary:
        'Un joven gitano va a los toros y la Guardia Civil lo detiene. Lorca usa la forma antigua del romance para contar cómo se pierde un mundo.',
      body: String.raw`### El libro
Está en el ***Romancero gitano*** (1928). Lorca toma el **romance** medieval y lo llena de metáforas de vanguardia. **Prendimiento** significa *arrest*.

### 1. El camino
> Antonio Torres Heredia,  
> hijo y nieto de Camborios,  
> con una vara de mimbre  
> va a Sevilla a ver los toros.

El primer verso ya nos da su nombre completo: es un hombre con **familia y orgullo**. La **vara de mimbre** (*willow stick*) es su dignidad. No es un arma.

Corta limones y los tira al agua "hasta que la puso de oro". No roba para vender. Crea **belleza**. Entonces la **Guardia Civil** lo detiene.

### 2. La tarde
> dando una larga torera  
> sobre el mar y los arroyos.

El día se despide como un torero con su capa. El paisaje es hermoso y también amenaza. Antonio vuelve "sin vara de mimbre / entre los cinco **tricornios**". El tricornio es el sombrero de los guardias: una **metonimia**.

### 3. La acusación
> Antonio, ¿quién eres tú?  
> Si te llamaras Camborio,  
> hubieras hecho una fuente  
> de sangre con cinco chorros.

Una voz le reprocha que no luchó. ¿Quién habla? No está claro: hay **ambigüedad**. Puede ser su pueblo, la voz poética o él mismo. Un Camborio de antes habría peleado con los **cinco** guardias.

> ¡Se acabaron los gitanos  
> que iban por el monte solos!

### 4. El calabozo
A las nueve lo encierran (*lock up*), "mientras los guardias civiles / beben **limonada** todos". Él tiró limones por placer, y ellos se beben el jugo. Es una **ironía**.

El cielo brilla "como la grupa de un potro" (*a colt's back*). La libertad sigue fuera.

### La forma
- **Octosílabos** (8 sílabas).
- **Rima asonante en los versos pares:** siempre **o-o** (*Camborios, toros, garboso, ojos*).
- Los versos impares van sueltos.
- Empieza **in medias res**: Antonio ya está en camino.

### Para comparar
- **"Romance de la pérdida de Alhama":** otro romance sobre una pérdida.
- **"Walking around":** otro individuo contra su entorno.`,
      blocks: [
        sim('scansion-lab', 'camborio'),
        sort('¿Libertad o poder?', ['La libertad gitana', 'El poder del Estado'],
          ['La vara de mimbre', 'La libertad gitana', 'Antonio la pierde cuando lo detienen.'],
          ['Los cinco tricornios', 'El poder del Estado', 'Representan a los guardias.'],
          ['Los limones en el agua', 'La libertad gitana', 'Es un gesto libre y bello.'],
          ['El calabozo', 'El poder del Estado', 'Es el final de su camino.'],
          ['Los viejos cuchillos bajo el polvo', 'La libertad gitana', 'Son el recuerdo de un pueblo que luchaba.']),
      ],
      precheck: ask('¿Qué forma tiene el poema?',
        ['Romance', 'Tiene ocho sílabas y rima asonante en los versos pares.'],
        ['Soneto', 'Un soneto tiene 14 versos de 11 sílabas.'],
        ['Silva', 'La silva mezcla versos de 7 y 11 sílabas.'],
        ['Verso libre', 'Aquí hay medida y rima.']),
      checkpoints: [
        ask('Al volver, Antonio va “sin vara de mimbre”. ¿Qué sugiere este detalle?',
          ['Que ha perdido su dignidad y su libertad', 'Se opone al principio, cuando la llevaba.'],
          ['Que la vendió en Sevilla', 'Nunca llegó a Sevilla.'],
          ['Que era un arma peligrosa', 'Es una vara ligera. No la usa para luchar.'],
          ['Que ya no le gustan los toros', 'No se habla de eso.']),
        ask('¿Qué efecto tiene la “limonada” de los guardias?',
          ['Es irónica: ellos disfrutan mientras él está preso por un gesto con limones', 'Une el principio y el final del poema.'],
          ['Demuestra que son amigos de Antonio', 'Lo encierran a la misma hora.'],
          ['Explica por qué hace calor', 'No es una explicación del tiempo.'],
          ['Prueba que Antonio robó para vender', 'Los tiró al agua. No vendió nada.']),
      ],
      revisit:
        'Lorca, 1928, romance. Con vara va a Sevilla y sin vara vuelve entre cinco tricornios. Rima asonante o-o en los pares. Símbolos: vara, limones, limonada. Voz ambigua que lo acusa de no luchar.',
    },
    {
      id: 'Neruda',
      ced: '1.C, 1.E, 1.G',
      title: '“Walking around”: cansado de ser hombre',
      minutes: 9,
      summary:
        'Un hombre camina por la ciudad y todo le cansa, incluso su cuerpo. Neruda usa listas de objetos y mezclas extrañas para mostrar la angustia moderna.',
      body: String.raw`### El autor y el libro
**Pablo Neruda** (1904–1973), poeta de **Chile**, ganó el Premio Nobel en 1971. Este poema sale en ***Residencia en la tierra***, en la edición de **1935**. Es un libro oscuro, cerca del **surrealismo**.

El título está en **inglés**. Significa pasear sin destino.

### Qué dice el poema
1. **Cansancio.** El yo poético está harto de ser hombre. Entra en sastrerías (*tailor shops*) y cines como un cisne de tela: ya no parece vivo.
2. **Deseo de no sentir.** Quiere descansar como las piedras o la lana. Le cansan sus pies, sus uñas, su pelo y su sombra.
3. **Rebeldía absurda.** Imagina asustar a un notario con una flor, o matar a una monja de un modo imposible. Son fantasías contra la **ley** y la **religión**, no planes.
4. **Miedo.** No quiere seguir como una raíz bajo la tierra, medio muerto.
5. **La ciudad enferma.** El lunes lo empuja a hospitales, zapaterías que huelen mal y casas húmedas. Hay paraguas, venenos y ombligos (*belly buttons*) por todas partes.
6. **Sigue andando.** Pasa delante de oficinas y patios. La ropa tendida (*hung laundry*) llora lágrimas lentas y sucias.

No hay solución. El poema termina, y él sigue caminando.

### Los recursos
| Recurso | Cómo aparece |
|---|---|
| **Anáfora** | Varias estrofas empiezan con la misma frase cansada. |
| **Enumeración** | Listas largas de cosas sin orden. Es una *enumeración caótica*. |
| **Polisíndeton** | Repite *y* o *ni*. El ritmo se hace pesado. |
| **Asíndeton** | Quita las conjunciones. El paso se acelera. |
| **Yuxtaposición** | Junta lo bello y lo feo: una flor y un susto. |
| **Personificación** | La ropa llora. El día lunes arde. |
| **Sinestesia** | Mezcla sentidos: un olor produce llanto. |

### El tono
Es de **hastío** (*weariness*) y asco, con humor negro. El **verso libre** ayuda: líneas de largo distinto, como un paseo sin plan.

### Para comparar
- **"Prendimiento de Antoñito":** la sociedad detiene a Antonio desde fuera. Al hablante de Neruda lo encierra una vida de **rutina**.
- **"He andado muchos caminos"** (Machado): otro caminante, pero él encuentra gente buena.`,
      blocks: [
        sort('¿Polisíndeton o asíndeton?', ['Polisíndeton', 'Asíndeton'],
          ['Me duelen la cabeza y los ojos y las manos y los pies', 'Polisíndeton', 'Repite la conjunción “y”.'],
          ['Camino, miro, callo, sigo', 'Asíndeton', 'No hay conjunciones.'],
          ['No quiero calles ni plazas ni tiendas ni gente', 'Polisíndeton', 'Repite “ni”.'],
          ['Con prisa, con rabia, con sueño, con frío', 'Asíndeton', 'La lista no tiene “y”.']),
        order('El camino del poema', 'ordena las ideas del poema',
          'Está cansado y entra en tiendas y cines',
          'Quiere descansar como una piedra',
          'Imagina asustar a un notario',
          'El lunes lo empuja a lugares enfermos',
          'Sigue andando entre ropa que llora'),
      ],
      precheck: ask('¿Qué siente la voz poética en la ciudad?',
        ['Cansancio y asco', 'Hasta su propio cuerpo le cansa.'],
        ['Alegría por el progreso', 'La ciudad moderna le parece enferma.'],
        ['Amor por una vecina', 'No hay una historia de amor.'],
        ['Orgullo de su trabajo', 'Ve las oficinas como lugares tristes.']),
      checkpoints: [
        ask('¿Qué efecto tiene la enumeración caótica?',
          ['El lector siente la misma confusión y el mismo cansancio que el hablante', 'La forma imita la experiencia.'],
          ['Ordena la ciudad en un mapa claro', 'Los objetos no siguen ningún orden.'],
          ['Explica cómo comprar en cada tienda', 'No es un texto práctico.'],
          ['Hace que el poema sea un romance', 'Un romance se define por la medida y la rima.']),
        ask('¿Cómo se deben leer las escenas del notario y de la monja?',
          ['Como fantasías absurdas contra la ley y la religión', 'Expresan frustración con la autoridad.'],
          ['Como un delito real que el poeta confiesa', 'Son imágenes imposibles.'],
          ['Como un recuerdo feliz de la infancia', 'El tono es de rabia y humor negro.'],
          ['Como una defensa de esas profesiones', 'Es lo contrario.']),
      ],
      revisit:
        'Neruda, Residencia en la tierra, 1935. Un hombre harto pasea por una ciudad enferma. Verso libre, anáfora, enumeración caótica, polisíndeton, asíndeton, personificación. No hay solución.',
    },
    {
      id: 'Guillén',
      ced: '1.B, 1.E, 2.E',
      title: '“Balada de los dos abuelos”: dos sombras, una sangre',
      minutes: 9,
      summary:
        'El hablante camina con las sombras de sus dos abuelos, uno africano y otro español. Recuerda la esclavitud y los une en un abrazo.',
      body: String.raw`### El autor y el momento
**Nicolás Guillén** (1902–1989) nació en Cuba, en una familia con raíces africanas y españolas. El poema sale en ***West Indies, Ltd.*** (**1934**). En Cuba, la esclavitud terminó en **1886**, así que el recuerdo estaba cerca.

### Los dos abuelos
| | El abuelo negro | El abuelo blanco |
|---|---|---|
| **Nombre** | Taita Facundo | Don Federico |
| **Objetos** | Lanza, tambor | Gorguera, armadura |
| **Cuerpo** | Pie descalzo, torso de piedra | Ojos fríos, como de vidrio |
| **Grito** | Se muere | Se cansa |

La **gorguera** (*ruff*) es el cuello de los nobles y soldados antiguos. Fíjate en la diferencia: uno dice que **muere** y el otro solo que **se cansa**. No sufren igual.

También los **títulos** son distintos. "Don" muestra respeto social, y "Taita" es una palabra de cariño para un hombre mayor.

### El desarrollo
1. **Presentación:** aparecen las dos sombras.
2. **El viaje:** África, el calor, los barcos y el oro.
3. **La esclavitud:** los barcos llenos de personas, la caña de azúcar y el **látigo** (*whip*). Es la parte más dura.
4. **El encuentro:** uno grita y otro calla. El hablante **los junta** y ellos se abrazan.
5. **El final:** los dos son **del mismo tamaño**. Sueñan, lloran y cantan juntos.

### La música del poema
- **Estribillo** y repeticiones: vuelven los barcos y las sombras.
- **Aliteración** y sonidos oscuros que imitan tambores (*gongos sordos*).
- **Apartes:** entre paréntesis nos dice cuál de los dos habla.
- **Gradación:** el final repite una lista de verbos que se hace **más corta** cada vez, hasta que solo queda **cantar**.

El CED habla de **verso libre**, aunque muchos versos tienen ocho sílabas, como un romance español. El ritmo también es mestizo.

### El mensaje
La identidad cubana nace de los dos. El abrazo **no borra** la violencia: el poema la nombra antes de unirlos.

### Para comparar
- **"Mujer negra"**, de Morejón: la misma historia, contada por una mujer.
- **"Nuestra América"**, de Martí: conocer todas las raíces.`,
      blocks: [
        sort('¿De qué abuelo es?', ['El abuelo negro', 'El abuelo blanco'],
          ['El tambor de cuero y madera', 'El abuelo negro', 'Es un símbolo de su cultura.'],
          ['La armadura gris', 'El abuelo blanco', 'Recuerda a los conquistadores.'],
          ['La gorguera en el cuello', 'El abuelo blanco', 'Era ropa de la nobleza europea.'],
          ['El pie descalzo', 'El abuelo negro', 'Contrasta con la armadura.'],
          ['El nombre Taita Facundo', 'El abuelo negro', 'Taita es un trato de cariño.'],
          ['El nombre don Federico', 'El abuelo blanco', 'Don muestra una posición social.']),
      ],
      precheck: ask('¿Qué representan los dos abuelos?',
        ['Las raíces africanas y españolas de Cuba', 'El hablante es el resultado de las dos.'],
        ['Dos soldados de la misma guerra', 'Vienen de mundos distintos.'],
        ['El pasado y el futuro', 'Los dos son del pasado.'],
        ['Dos amigos de la infancia', 'Son antepasados, en forma de sombras.']),
      checkpoints: [
        ask('Un abuelo dice que muere y el otro que se cansa. ¿Qué muestra este contraste?',
          ['Que el sufrimiento de la esclavitud no fue igual al del colonizador', 'El poema une a los dos sin fingir que vivieron lo mismo.'],
          ['Que el abuelo blanco era más viejo', 'No se habla de la edad.'],
          ['Que los dos trabajaban juntos por elección', 'La esclavitud no era una elección.'],
          ['Que ninguno quería ir a América', 'Uno fue llevado por la fuerza, y el otro no.']),
        ask('¿Qué efecto tiene la gradación final?',
          ['Los verbos se reducen hasta “cantan”, y el dolor termina en una voz común', 'El final es de unión y música.'],
          ['Los dos abuelos desaparecen para siempre', 'Siguen vivos en el canto.'],
          ['El poema se vuelve más triste con cada verso', 'Termina con canto y no con llanto.'],
          ['El hablante elige al abuelo blanco', 'Los dos tienen el mismo tamaño.']),
      ],
      revisit:
        'Guillén, 1934, poesía afrocaribeña. Taita Facundo y don Federico: lanza y armadura. El látigo y los barcos recuerdan la esclavitud. El hablante los junta, del mismo tamaño, y cantan.',
    },
    {
      id: 'Morejón',
      ced: '1.B, 1.E, 1.G, 2.E',
      title: '“Mujer negra”: una voz para cuatro siglos',
      minutes: 9,
      summary:
        'Una sola mujer cuenta la historia de Cuba, desde el barco de esclavos hasta la Revolución de 1959. En cada parte hace algo para ser más libre.',
      body: String.raw`### La autora
**Nancy Morejón** nació en **La Habana** en 1944. Dice que el poema le llegó en un sueño: una mujer apareció en su ventana. Está en ***Parajes de una época*** (**1979**).

### Un "yo" que es muchas
La hablante vive **más de cuatro siglos**. Eso es imposible para una persona. Es la voz **colectiva** de las mujeres negras de Cuba.

### Las etapas
| Etapa | Qué vive | Qué hace |
|---|---|---|
| **El mar** | Cruza el océano a la fuerza. Pierde su costa y su lengua. | **Se rebela** |
| **La casa del amo** | La compran. Tiene un hijo del amo, sin nombre. | **Anda** |
| **El campo** | Siembra, cosecha y no come lo que cosecha. | **Se subleva** (*rises up*) |
| **La tierra** | Entiende que ya no volverá a África. | **Trabaja más** |
| **La guerra** | Vive en un **palenque** y va con las tropas de **Maceo**. | **Va al monte** |
| **La Revolución** | Llega un siglo después, con sus descendientes. | **Baja de la Sierra** |

- **Palenque:** comunidad de personas que escaparon de la esclavitud.
- **Antonio Maceo:** general negro de las guerras de independencia de Cuba.
- **La Sierra:** las montañas desde donde luchó Fidel Castro.

### La forma dice algo
Entre las estrofas hay **un verso muy corto con un verbo**. Está solo, y por eso tiene fuerza. Al leer solo esos versos, tenemos toda la historia: de sufrir a **actuar**.

- **Verso libre**, como una persona que cuenta su vida.
- **Gradación:** cada acción lleva más lejos que la anterior.
- **Del "yo" al "nosotros":** al principio todo le pasa a ella. Al final, la tierra es **nuestra**.

### El tono
Es orgulloso. Hay dolor, pero ella no se presenta como víctima. **Construye** el país.

### Contexto
El final celebra la Revolución y nombra el comunismo. En el examen, **explica** esa visión: el poema la une con la igualdad. No tienes que estar de acuerdo.

### Para comparar
- **"Balada de los dos abuelos":** el nieto une dos herencias. Aquí la mujer habla por sí misma.
- **"Hombres necios":** Sor Juana argumenta contra los hombres. Morejón narra una historia.
- **"Peso ancestral":** el pasado pesa. En Morejón, el pasado da fuerza.`,
      blocks: [
        order('De la esclavitud a la libertad', 'ordena las etapas del poema',
          'Cruza el mar a la fuerza y se rebela',
          'La compran en una plaza y tiene un hijo del amo',
          'Siembra y cosecha para otros',
          'Entiende que su vida está en Cuba y trabaja más',
          'Se va al monte y cabalga con Maceo',
          'Baja de la Sierra con sus descendientes'),
        sort('¿Guillén o Morejón?', ['Balada de los dos abuelos', 'Mujer negra'],
          ['El hablante reúne a dos antepasados', 'Balada de los dos abuelos', 'Un nieto habla de sus dos abuelos.'],
          ['Una mujer cuenta su propia historia', 'Mujer negra', 'La primera persona es la protagonista.'],
          ['Termina con un abrazo y un canto', 'Balada de los dos abuelos', 'Los dos abuelos cantan juntos.'],
          ['Termina con una sociedad nueva', 'Mujer negra', 'La tierra pasa a ser de todos.'],
          ['Usa estribillos y sonidos de tambor', 'Balada de los dos abuelos', 'La música lleva el poema.'],
          ['Usa verbos aislados entre estrofas', 'Mujer negra', 'Cada verbo es un paso hacia la libertad.']),
      ],
      precheck: ask('¿Quién habla en “Mujer negra”?',
        ['Una voz colectiva de las mujeres negras de Cuba', 'Vive más de cuatro siglos en primera persona.'],
        ['Un historiador español', 'Habla una mujer desde dentro de la historia.'],
        ['La esposa de Antonio Maceo', 'Cabalga con sus tropas, pero no es su esposa.'],
        ['Una niña de La Habana en 1979', 'Su memoria empieza en el barco de esclavos.']),
      checkpoints: [
        ask('¿Por qué son importantes los versos cortos entre las estrofas?',
          ['Muestran que ella actúa y no solo sufre', 'Son verbos en primera persona, aislados para darles fuerza.'],
          ['Son el estribillo de un romance', 'Cambian cada vez, y el poema es de verso libre.'],
          ['Repiten lo que dice el amo', 'Son sus propias acciones.'],
          ['Indican el año de cada hecho', 'No hay fechas.']),
        ask('Al final, el poema pasa de “yo” a “nosotros”. ¿Qué sugiere?',
          ['La libertad es de toda una comunidad', 'La tierra ya no es de un amo.'],
          ['La hablante ha olvidado su pasado', 'Recuerda cada etapa.'],
          ['Otra persona cuenta el final', 'Es la misma voz.'],
          ['Ella regresa a África con su familia', 'Se queda en Cuba.']),
      ],
      revisit:
        'Morejón, 1979, verso libre. Una voz colectiva cruza la historia de Cuba. Seis acciones: se rebela, anda, se subleva, trabaja más, va al monte y baja de la Sierra. Del yo al nosotros.',
    },
    {
      id: 'Burgos',
      ced: '1.E, 1.F, 1.G',
      title: '“A Julia de Burgos”: yo contra tú',
      minutes: 8,
      summary:
        'La poeta se escribe a sí misma. La Julia libre acusa a la Julia que obedece a la sociedad. Es un desdoblamiento.',
      body: String.raw`### La autora
**Julia de Burgos** (1914–1953) nació en **Puerto Rico**. Fue maestra y defendió la independencia de la isla y los derechos de la mujer. El poema sale en ***Poema en veinte surcos*** (**1938**).

### El desdoblamiento
**Desdoblarse** (*to split in two*) es verse como dos personas. Aquí las dos se llaman Julia:

| Tú: la Julia pública | Yo: la Julia verdadera |
|---|---|
| Una muñeca fría | Una chispa de verdad |
| Señora elegante | Mujer del pueblo |
| Se riza el pelo y se pinta | La peinan el viento y el sol |
| Obedece a su marido, a su familia, al cura y a la moda | Solo obedece a su corazón |
| Lo debe todo | No debe nada a nadie |

La gente cree que la poeta ataca a otra. La voz responde: la que habla en los versos no eres tú, **soy yo**.

### Los recursos
- **Antítesis:** casi cada estrofa opone *tú* y *yo*.
- **Apóstrofe:** le habla directamente a la otra Julia.
- **Metáforas:** la ropa es la mujer pública, y la **esencia** es la mujer verdadera.
- **Enumeración y asíndeton:** la larga lista de quienes mandan en ella (familia, ropa, joyas, fiestas, el "qué dirán"). Al leerla, uno se ahoga.
- **Alusión:** la Julia libre se compara con **Rocinante**, el caballo de don Quijote. Corre sin freno hacia la justicia.

### El final
Imagina una **multitud** que corre para acabar con la injusticia. La Julia libre va con ellos, con una **tea** (*torch*) en la mano, **contra** la otra Julia. El conflicto personal se vuelve **social**.

### Los temas
- **La dualidad del ser:** la imagen pública y la privada.
- **La construcción del género:** la sociedad enseña a ser "señora".
- **El sistema patriarcal:** otros mandan en su vida.

### Para comparar
- **"Hombres necios":** las dos critican la presión sobre las mujeres. Sor Juana acusa a los hombres, y Burgos se acusa a sí misma.
- ***Girl at Mirror*** (Norman Rockwell): una niña se mira en el espejo y se compara con la foto de una revista.

*Cuidado:* algunas guías dan la fecha de 1943. El poema ya estaba en su primer libro, de 1938.`,
      blocks: [
        sort('¿Qué Julia es?', ['La Julia pública', 'La Julia verdadera'],
          ['Se preocupa por lo que dirá la gente', 'La Julia pública', 'Vive para la mirada de otros.'],
          ['Se compara con Rocinante', 'La Julia verdadera', 'Corre libre hacia la justicia.'],
          ['Necesita joyas, fiestas y vestidos', 'La Julia pública', 'Son parte de la lista de quienes la mandan.'],
          ['Lleva una tea en la mano', 'La Julia verdadera', 'Va con la multitud contra la injusticia.'],
          ['Es una muñeca fría', 'La Julia pública', 'La muñeca no tiene vida propia.'],
          ['Habla en los versos', 'La Julia verdadera', 'La poesía es su voz sincera.']),
      ],
      precheck: ask('¿A quién se dirige la voz poética?',
        ['A la Julia que la sociedad ve', 'Es una parte de ella misma.'],
        ['A una enemiga de su pueblo', 'La gente lo cree, pero la voz dice que no es así.'],
        ['A su madre', 'La madre es una de las personas que la mandan.'],
        ['A don Quijote', 'Solo alude a su caballo.']),
      checkpoints: [
        ask('¿Qué significa la comparación con Rocinante?',
          ['La Julia verdadera corre libre y busca la justicia', 'La alusión la une con el ideal de don Quijote.'],
          ['Las dos Julias son lentas y viejas', 'Aquí el caballo corre sin freno.'],
          ['Ella quiere tener un caballo', 'Es una metáfora.'],
          ['La Julia pública es una heroína', 'La comparación es con el “yo” y no con el “tú”.']),
        ask('La lista de personas y cosas que mandan en Julia es muy larga y casi no tiene conjunciones. ¿Qué efecto tiene?',
          ['El lector siente la presión social que la ahoga', 'La forma acumula y no deja descansar.'],
          ['Muestra que es una mujer muy poderosa', 'La lista enseña quién manda en ella.'],
          ['Hace que el poema parezca una receta', 'No da instrucciones.'],
          ['Demuestra que no tiene familia', 'La familia está en la lista.']),
      ],
      revisit:
        'Burgos, 1938. Desdoblamiento: tú, la muñeca social, contra yo, la verdad. Antítesis, apóstrofe, enumeración, alusión a Rocinante. Al final, la tea y la multitud. Compara con Sor Juana y con Rockwell.',
    },
    {
      id: 'Storni',
      ced: '1.A, 1.B, 1.E',
      title: '“Peso ancestral”: el veneno de una lágrima',
      minutes: 8,
      summary:
        'Los hombres de la familia “no lloran”. Una lágrima de la madre le enseña a la hija cuánto dolor han guardado las mujeres.',
      body: String.raw`### La autora
**Alfonsina Storni** (1892–1938) vivió en **Argentina**. Fue maestra, periodista y madre soltera. El poema es de **1919**.

### El poema completo
> Tú me dijiste: no lloró mi padre;  
> Tú me dijiste: no lloró mi abuelo;  
> No han llorado los hombres de mi raza,  
> Eran de acero.
>
> Así diciendo te brotó una lágrima  
> Y me cayó en la boca... más veneno  
> Yo no he bebido nunca en otro vaso  
> Así pequeño.
>
> Débil mujer, pobre mujer que entiende,  
> Dolor de siglos conocí al beberlo:  
> Oh, el alma mía soportar no puede  
> Todo su peso.

### Paso a paso
1. **Las palabras.** Alguien (casi siempre se lee como **la madre**) repite lo que le enseñaron: los hombres son de **acero** (*steel*).
2. **La lágrima.** Mientras lo dice, llora. Su cuerpo **contradice** sus palabras. La lágrima cae en la boca de la hija y es **veneno**.
3. **El peso.** La hija bebe el dolor de **siglos**. Ahora lo lleva ella, y no puede con él.

### Los símbolos
| Símbolo | Significado |
|---|---|
| **Acero** | El hombre duro que no muestra dolor |
| **Lágrima / veneno** | El dolor que las mujeres guardan y heredan |
| **Vaso pequeño** | Una sola gota contiene siglos |
| **Peso** | La herencia que da título al poema |

La **ironía:** los hombres "no lloran" porque **las mujeres lloran por ellos**.

### La forma
- Tres estrofas de cuatro versos.
- Tres **endecasílabos** (11 sílabas) y un verso de **5**: es un **pie quebrado**.
- El verso corto cae de golpe, como la lágrima. También guarda las palabras clave: *acero, pequeño, peso*.
- Rima asonante **e-o** en los versos pares.
- **Apóstrofe:** le habla a un "tú".

### Para comparar
- **"Hombres necios":** las dos critican reglas distintas para hombres y mujeres.
- **"Mujer negra":** las dos llevan siglos de historia. A una la **aplasta** (*crushes*), y a la otra la levanta.`,
      blocks: [
        sim('scansion-lab', 'vaso'),
        sort('¿Qué idea es?', ['Lo que dice la sociedad', 'Lo que muestra el poema'],
          ['Los hombres son de acero', 'Lo que dice la sociedad', 'Es la frase que se hereda.'],
          ['El dolor pasa de madre a hija', 'Lo que muestra el poema', 'La hija bebe la lágrima.'],
          ['Llorar es de débiles', 'Lo que dice la sociedad', 'Por eso los hombres lo esconden.'],
          ['Callar el dolor hace daño durante siglos', 'Lo que muestra el poema', 'El silencio se convierte en veneno.']),
      ],
      precheck: ask('¿Qué es un pie quebrado?',
        ['Un verso corto entre versos más largos', 'Aquí hay 5 sílabas después de tres versos de 11.'],
        ['Un verso con un error de rima', 'La rima asonante es regular.'],
        ['Una estrofa de catorce versos', 'Eso es un soneto.'],
        ['Una palabra dividida en dos', 'Se refiere a la medida del verso.']),
      checkpoints: [
        ask('La mujer dice que los hombres no lloran y, al decirlo, llora. ¿Qué efecto tiene?',
          ['Es irónico: la lágrima muestra el dolor que las palabras niegan', 'El gesto dice más que la frase.'],
          ['Demuestra que ella miente sobre su familia', 'Repite lo que cree o le enseñaron.'],
          ['Es una escena cómica', 'El tono es serio y triste.'],
          ['Prueba que los hombres sí lloraban delante de todos', 'El poema dice que no lloraban.']),
        ask('¿Por qué el último verso de cada estrofa es tan corto?',
          ['Da un golpe final y destaca una palabra clave', 'Las palabras son acero, pequeño y peso.'],
          ['Porque el poema es un romance', 'Un romance tiene versos de ocho sílabas.'],
          ['Porque faltan palabras en el original', 'Es una forma elegida: el pie quebrado.'],
          ['Porque la madre habla en ese verso', 'Solo en la primera estrofa son palabras de ella.']),
      ],
      revisit:
        'Storni, 1919. Una lágrima de la madre es veneno y dolor de siglos. Tres versos de once sílabas y un pie quebrado de cinco. Símbolos: acero, vaso, peso. Los hombres no lloran y las mujeres cargan con el dolor.',
    },
    {
      id: 'Ensayo',
      ced: '1.E, 5.B–D, 6.C–E',
      title: 'Pregunta 3: el ensayo sobre un solo texto',
      minutes: 9,
      summary:
        'En 35 minutos explicas cómo un texto representa un movimiento o género y un contexto cultural. La clave es unir las dos cosas con pruebas.',
      body: String.raw`### Lo que pide
La pregunta 3 (*Essay: Analysis of a Single Text*) vale el **17,5%** del examen. Se recomiendan **35 minutos**. Te dan un **fragmento** y dos cosas que analizar:

1. Un **período, movimiento, género o técnica** (por ejemplo, el teatro del absurdo).
2. Un **contexto cultural** (por ejemplo, las divisiones socioeconómicas).

### Los puntos
Hay **5** por contenido y **5** por lengua.

| Contenido | Qué hace el ensayo |
|---|---|
| **5** | **Explica** cómo el texto representa **las dos** cosas, con pruebas |
| **4** | Trata las dos, pero una menos |
| **3** | Describe mucho, o solo trata una |
| **2** | Sobre todo **resume** |
| **1** | No responde al tema |

El error más común es **contar la historia**. El lector ya la conoce.

### Una tesis que une las dos partes
- **Débil:** *Esta obra es del teatro del absurdo y habla del trabajo.*
- **Fuerte:** *Dragún usa el absurdo de un hombre que ladra para mostrar cómo la pobreza obliga a aceptar un trato inhumano.*

La fuerte dice **cómo** (el recurso) y **para qué** (la crítica).

### Un párrafo en tres pasos
1. **Idea:** ¿qué quieres probar?
2. **Prueba:** una cita breve o un detalle del fragmento.
3. **Comentario:** ¿cómo demuestra la idea?

**Ejemplo:** *Antoñito vuelve "sin vara de mimbre / entre los cinco tricornios" (prueba). La metonimia convierte a los guardias en sombreros sin rostro, y la vara perdida muestra que el joven ya no es libre (comentario). Así, el romance presenta el choque desigual entre el pueblo gitano y el Estado (idea).*

### Plan para 35 minutos
1. **7 min:** lee y marca dos o tres recursos.
2. **3 min:** escribe la tesis y el orden de tus ideas.
3. **20 min:** introducción breve, dos o tres párrafos, conclusión.
4. **5 min:** revisa verbos, acentos y concordancia.

### Conectores útiles
*Por medio de*, *de este modo*, *esto sugiere que*, *además*, *sin embargo*, *en conclusión*.`,
      blocks: [
        sort('¿Resumen o análisis?', ['Resumen', 'Análisis'],
          ['Bernarda dispara y después Adela se encierra.', 'Resumen', 'Cuenta lo que pasa.'],
          ['El bastón roto muestra que la autoridad de Bernarda se ha terminado para Adela.', 'Análisis', 'Explica el sentido de un símbolo.'],
          ['El hombre acepta el trabajo del perro.', 'Resumen', 'Es un hecho de la trama.'],
          ['Los personajes sin nombre hacen universal la crítica al trabajo.', 'Análisis', 'Une un recurso con su efecto.'],
          ['El hablante de Neruda pasa por tiendas y oficinas.', 'Resumen', 'Falta decir qué significa.'],
          ['El pie quebrado imita la caída de la lágrima.', 'Análisis', 'Relaciona la forma con el contenido.']),
      ],
      precheck: ask('¿Qué dos cosas debe explicar el ensayo de la pregunta 3?',
        ['Un movimiento, género o técnica y un contexto cultural', 'Las dos aparecen en la pregunta.'],
        ['La vida del autor y la fecha exacta de publicación', 'Pueden ayudar, pero no es lo que se pide.'],
        ['Dos textos de épocas distintas', 'Esa es la pregunta 4.'],
        ['Un texto y una obra de arte', 'Esa es la pregunta 2.']),
      checkpoints: [
        ask('¿Cuál es la mejor tesis sobre “Peso ancestral”, el género lírico y el sistema patriarcal?',
          ['Con el apóstrofe y la imagen de la lágrima, Storni denuncia que las mujeres cargan con el dolor que los hombres callan', 'Nombra recursos y explica la crítica.'],
          ['Storni escribió un poema muy triste en 1919', 'No analiza ni responde a la pregunta.'],
          ['En el poema, una mujer llora y su hija bebe la lágrima', 'Es un resumen.'],
          ['El poema tiene tres estrofas y habla de mujeres', 'Describe sin decir para qué.']),
        ask('Un ensayo analiza muy bien el teatro del absurdo, pero no dice nada del contexto cultural. ¿Qué pasa con la nota de contenido?',
          ['No llega a 4 ni a 5, porque falta una de las dos partes', 'La guía pide discutir las dos.'],
          ['Recibe un 5, porque una parte es excelente', 'El 5 exige explicar las dos.'],
          ['Recibe un 0', 'El 0 es para respuestas fuera del tema, sin sentido o que no están en español.'],
          ['No afecta, porque la lengua cuenta más', 'Contenido y lengua valen 5 puntos cada uno.']),
      ],
      revisit:
        'Pregunta 3: 35 minutos, 17,5%. Un texto, dos temas: movimiento o técnica y contexto cultural. Tesis con cómo y para qué. Idea, prueba, comentario. No cuentes la historia.',
    },
  ],
};

export default pack;
