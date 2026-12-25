/**
 * AP Spanish Literature and Culture Unit 5: La Generación del 98 y el
 * Modernismo — study pack.
 *
 * Written against the AP Spanish Literature and Culture CED effective Fall
 * 2023. Covers the unit's five required works: Unamuno's "San Manuel Bueno,
 * mártir", Machado's "He andado muchos caminos", Martí's "Nuestra América",
 * Darío's "A Roosevelt" and Quiroga's "El hijo", with the CED's themes,
 * comparative works and literary terms. Written mainly in Spanish with English
 * glosses, like Units 1–4.
 *
 * Machado, Martí, Darío and Quiroga are quoted from public-domain texts,
 * checked against Wikisource and textos.info, with modern spelling. Unamuno's
 * novel (1931) is told in our own words, because it may still be protected in
 * the United States until 2027. The Opisso cartoon (1905) is described from
 * the copy at Ohio State's Billy Ireland Cartoon Library.
 *
 * Simulations: verdad-lab (new) and scansion-lab (three new verses).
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
  slug: 'ap-spanish-literature-and-culture/unit-5',
  subject: 'AP Spanish Literature and Culture',
  unit: 'Unit 5: La Generación del 98 y el Modernismo',
  examWeight: 'no unit weighting (works from every unit can appear)',
  intro:
    'Un cura que no puede creer, un caminante, dos escritores que avisan a América y un padre que no quiere ver la verdad. Las cinco obras de esta unidad preguntan quiénes somos cuando el mundo cambia. ' +
    '(Five required works from 1891 to the 1930s, taught mostly in Spanish with English help.)',
  sections: [
    {
      id: 'Contexto',
      ced: 'Unit 5 overview; 2.E',
      title: '1898: una derrota y dos movimientos',
      minutes: 6,
      summary:
        'España pierde sus últimas colonias y se pregunta quién es: es la Generación del 98. En América nace el Modernismo, que primero busca belleza y después habla de política.',
      body: String.raw`### Preguntas esenciales del CED
- ¿Cómo ayudan o dañan los individuos a su **comunidad**?
- ¿Cómo influye la historia en la expresión de la **identidad**?
- ¿Qué efecto tiene mezclar imágenes **históricas y mitológicas**?

### El año 1898
En la guerra contra los Estados Unidos, España pierde **Cuba, Puerto Rico, Filipinas y Guam**. En España lo llamaron "el Desastre". Fue el final de un imperio de cuatro siglos.

### Dos respuestas
| Movimiento | Qué busca |
|---|---|
| **Generación del 98** (España) | Pensar: ¿qué es España?, ¿qué sentido tiene vivir? |
| **Modernismo** (América) | Crear: belleza, música y una voz americana |

### La Generación del 98
Unamuno y Machado escriben con un estilo **sencillo**. Les interesan los pueblos, el paisaje, la fe, la duda y el paso del tiempo.

### El Modernismo
Nace en América y después llega a España. Era la primera vez que un movimiento en español hacía ese viaje.

1. **Primera etapa:** elegancia, mundos exóticos, símbolos y música en el verso.
2. **Segunda etapa:** interés por la **política** y por la identidad de América. Aquí está "A Roosevelt".

### Las cinco obras
| Obra | Género | Autor |
|---|---|---|
| "Nuestra América" | Ensayo | José Martí |
| "A Roosevelt" | Poema | Rubén Darío |
| "He andado muchos caminos" | Poema | Antonio Machado |
| *San Manuel Bueno, mártir* | Novela corta | Miguel de Unamuno |
| "El hijo" | Cuento | Horacio Quiroga |

Martí es de **Cuba**, Darío es de **Nicaragua**, Quiroga es de **Uruguay**, y Machado y Unamuno son de **España**.`,
      blocks: [
        sort('¿Generación del 98 o Modernismo?', ['Generación del 98', 'Modernismo'],
          ['Pregunta por el sentido de España después de la derrota', 'Generación del 98', 'La crisis de 1898 le da su nombre.'],
          ['Nace en América y luego influye en España', 'Modernismo', 'El viaje va de América a Europa.'],
          ['Busca imágenes elegantes y musicales', 'Modernismo', 'Es propio de su primera etapa.'],
          ['Usa un estilo sobrio y mira a los pueblos', 'Generación del 98', 'Machado y Unamuno son buenos ejemplos.'],
          ['En su segunda etapa defiende la identidad de América', 'Modernismo', 'Darío lo hace en “A Roosevelt”.']),
        timeline('Ordena la época', [
          [1891, 'Martí publica “Nuestra América”'],
          [1895, 'Martí muere en la guerra de Cuba'],
          [1898, 'España pierde sus últimas colonias'],
          [1905, 'Darío publica “A Roosevelt” en un libro'],
          [1931, 'Sale “San Manuel Bueno, mártir”'],
        ]),
      ],
      precheck: ask('¿Qué pasó en 1898?',
        ['España perdió sus últimas colonias', 'Perdió la guerra contra los Estados Unidos.'],
        ['Empezó la Guerra Civil española', 'Empezó en 1936.'],
        ['Colón llegó a América', 'Llegó en 1492.'],
        ['México se independizó', 'Fue en 1821.']),
      checkpoints: [
        ask('¿Qué tienen en común la Generación del 98 y la segunda etapa del Modernismo?',
          ['Las dos se preguntan por la identidad de sus pueblos', 'Una mira a España y la otra a América.'],
          ['Las dos rechazan hablar de la historia', 'La historia es el centro de muchas obras.'],
          ['Las dos nacen en Nicaragua', 'La Generación del 98 es española.'],
          ['Las dos imitan el Neoclasicismo', 'Ninguna busca esas reglas.']),
        ask('Un poema de 1896 describe cisnes, palacios y princesas con versos muy musicales. ¿Qué es?',
          ['Modernismo de la primera etapa', 'Busca la belleza y la elegancia.'],
          ['Modernismo de la segunda etapa', 'Esa etapa es más política.'],
          ['Naturalismo', 'El Naturalismo muestra lo más duro de la vida.'],
          ['Generación del 98', 'Prefiere un estilo sobrio.']),
      ],
      revisit:
        'En 1898 España pierde Cuba, Puerto Rico, Filipinas y Guam. Generación del 98: duda, pueblo, sobriedad. Modernismo: nace en América, primero belleza y después política.',
    },
    {
      id: 'Martí',
      ced: '1.B, 1.C, 2.E, 2.G',
      title: '“Nuestra América”: conocerse para ser libres',
      minutes: 10,
      summary:
        'Martí pide a los pueblos de América que se conozcan, que se unan y que creen sus propias formas de gobierno. Avisa de un vecino fuerte que no los conoce.',
      body: String.raw`### El autor y el momento
**José Martí** (1853–1895) nació en La Habana y vivió muchos años en Nueva York. Publicó este ensayo en **1891**, cuando casi toda la América española ya era independiente, pero Cuba no. Murió luchando por la independencia de Cuba.

"Nuestra América" es la América hispana. La **otra** América es la del Norte.

### 1. Despertar
> Cree el aldeano vanidoso que el mundo entero es su aldea...

El **aldeano** (*villager*) no ve a "los gigantes que llevan siete leguas en las botas". Martí pide una defensa especial:

> Trincheras de ideas valen más que trincheras de piedra.

### 2. Unirse
> ¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!

Los árboles son los **países**. En fila, forman un muro.

### 3. Gobernar con lo propio
> El gobierno ha de nacer del país.

El mal político copia leyes de Francia o de los Estados Unidos. El buen político **conoce** a su gente: indios, negros, campesinos y criollos.

> Injértese en nuestras repúblicas el mundo; pero el tronco ha de ser el de nuestras repúblicas.

*Injertar* = to graft. Martí **no rechaza** lo extranjero. Quiere que crezca en un tronco americano.

### 4. Crear
> El vino, de plátano; y si sale agrio, ¡es nuestro vino!

### 5. Hacerse conocer
> El desdén del vecino formidable, que no la conoce, es el peligro mayor de nuestra América...

El **vecino** son los Estados Unidos. Martí no pide odio. Dice que hay que darse a conocer pronto, para que el vecino la respete.

### Contra el racismo
> No hay odio de razas, porque no hay razas.

Es una idea muy avanzada para 1891. Para Martí, todos los seres humanos comparten una sola identidad.

### Términos literarios
| Término | En el ensayo |
|---|---|
| **Metáfora** | El árbol, el tronco, el gigante |
| **Metonimia** | "Del Bravo a Magallanes" = toda la región |
| **Símil** | Andar unidos "como la plata en las raíces de los Andes" |
| **Antítesis** | Ideas / piedra; crear / copiar |
| **Símbolo** | "El tigre": el viejo poder que puede volver |

El **tono** mezcla urgencia, orgullo y enseñanza. Muchas frases son cortas, como un refrán. Así se recuerdan fácilmente.`,
      blocks: [
        sort('¿Qué representa?', ['Países de América', 'Peligro', 'Lo propio'],
          ['Los árboles en fila', 'Países de América', 'Juntos cierran el paso.'],
          ['El gigante de las siete leguas', 'Peligro', 'Es un poder que puede pasar por encima de los pueblos.'],
          ['El vino de plátano', 'Lo propio', 'Es mejor crear que copiar.'],
          ['El tigre que vuelve de noche', 'Peligro', 'Es la vieja opresión, que sigue viva en la república.'],
          ['El tronco del injerto', 'Lo propio', 'Lo extranjero crece sobre una base americana.'],
          ['Los hermanos que deben juntar las manos', 'Países de América', 'Martí les pide que dejen de pelear por la misma tierra.']),
        sort('¿Lo apoyaría Martí?', ['Sí', 'No'],
          ['Enseñar la historia de los incas en la escuela', 'Sí', 'Pide que se enseñe “al dedillo”.'],
          ['Copiar la constitución de Francia sin cambios', 'No', 'El gobierno debe nacer del país.'],
          ['Leer libros extranjeros para aplicar ideas', 'Sí', '“Leen para aplicar, pero no para copiar.”'],
          ['Odiar al pueblo de los Estados Unidos', 'No', 'Dice que no se debe suponer en él una maldad natural.'],
          ['Gobernar sin contar con los indígenas', 'No', 'América se salva “con sus indios”.']),
      ],
      precheck: ask('¿A qué se refiere “nuestra América”?',
        ['A los pueblos hispanos de América', 'Martí los separa de la América del Norte.'],
        ['A los Estados Unidos', 'Ese es el “vecino formidable”.'],
        ['Solo a Cuba', 'Habla “del Bravo a Magallanes”.'],
        ['A España', 'España fue la potencia colonial.']),
      checkpoints: [
        ask('¿Qué defiende la imagen del injerto y el tronco?',
          ['Se pueden recibir ideas de afuera si la base es americana.', 'El mundo se injerta, y el tronco es propio.'],
          ['Hay que cerrar la puerta a toda idea extranjera.', 'Martí dice “injértese... el mundo”.'],
          ['América debe copiar a Europa.', 'Copiar es el error que critica.'],
          ['La agricultura es la mejor economía.', 'Es una metáfora política.']),
        ask('¿Cuál es, según Martí, “el peligro mayor de nuestra América”?',
          ['El desprecio de un vecino poderoso que no la conoce', 'Por eso urge que la conozca.'],
          ['La falta de playas y de comercio', 'El ensayo no habla de eso.'],
          ['El exceso de escuelas', 'Pide mejores universidades americanas.'],
          ['La poesía de Darío', 'Martí no la menciona.']),
      ],
      revisit:
        'Martí, Cuba, 1891, ensayo. Despertar, unirse, gobernar con lo propio, crear, darse a conocer. Árboles = países; gigante = poder que amenaza; tigre = vieja opresión. No hay razas.',
    },
    {
      id: 'Darío',
      ced: '1.C, 1.D, 2.E, 3.E',
      title: '“A Roosevelt”: un poema que responde a un presidente',
      minutes: 10,
      summary:
        'Darío habla con Theodore Roosevelt. Reconoce la fuerza de los Estados Unidos, pero le opone la cultura, la historia y la fe de la América española.',
      body: String.raw`### El autor y el momento
**Rubén Darío** (1867–1916) nació en Nicaragua y es la gran figura del **Modernismo**. En **1903**, el gobierno de Roosevelt apoyó la separación de Panamá, y así los Estados Unidos consiguieron la zona del canal. Darío escribió el poema en 1904 y lo publicó en *Cantos de vida y esperanza* (1905).

### 1. El Cazador
> ¡Es con voz de la Biblia, o verso de Walt Whitman,  
> que habría que llegar hasta ti, Cazador!  
> ¡Primitivo y moderno, sencillo y complicado,  
> con un algo de Washington y cuatro de Nemrod!

**Nemrod** es un cazador poderoso de la Biblia. Roosevelt cazaba de verdad, y la palabra también sugiere otra cosa: un país que **caza** a otros.

> Eres los Estados Unidos,  
> eres el futuro invasor  
> de la América ingenua que tiene sangre indígena,  
> que aún reza a Jesucristo y aún habla en español.

### 2. "No."
> Crees que la vida es incendio,  
> que el progreso es erupción;  
> que en donde pones la bala  
> el porvenir pones.  
> No.

Ese "No" ocupa un verso entero. Es el **punto de giro**.

### 3. Fuerza y dinero
> Juntáis al culto de Hércules el culto de Mammón...

**Hércules** es la fuerza y **Mammón** es la riqueza.

### 4. La otra América
> Mas la América nuestra, que tenía poetas  
> desde los viejos tiempos de Netzahualcóyotl...

> la América del grande Moctezuma, del Inca,  
> la América fragante de Cristóbal Colón,  
> la América católica, la América española...

Darío une raíces **indígenas, españolas y clásicas**. Esa América "vive. / Y sueña. Y ama, y vibra; y es la hija del Sol".

### 5. El aviso final
> Tened cuidado. ¡Vive la América española!  
> Hay mil cachorros sueltos del León Español.

> Y, pues contáis con todo, falta una cosa: ¡Dios!

**Vocabulario:** *ingenua* = innocent; *porvenir* = future; *estremecerse* = to shudder; *mas* = pero; *cachorros* = cubs; *férreas garras* = iron claws.

### Forma y figuras
| Término | En el poema |
|---|---|
| **Apóstrofe** | "habría que llegar hasta ti, Cazador" |
| **Metonimia** | "Eres los Estados Unidos": el presidente por el país |
| **Antítesis** | "Primitivo y moderno" |
| **Prosopopeya** | América "sueña" y "ama" |
| **Anáfora** | "la América..., la América..." |
| **Símbolo** | León = España; cachorros = sus pueblos |

Los versos tienen **distinta longitud**, y el CED lo relaciona con el **verso libre**. Pero muchos son **alejandrinos** (14 sílabas), el verso favorito del Modernismo. Muchos versos comparten una rima asonante en **-ó**: *Cazador, invasor, español, temblor, León*.

### Un tono doble
Darío empieza con **"tú"** y luego usa **"vosotros"**: pasa de un hombre a un pueblo. Admira ("eres culto, eres hábil") y ataca a la vez. Por eso su aviso tiene más fuerza.`,
      blocks: [
        sim('scansion-lab', 'moctezuma'),
        sort('¿De qué América habla?', ['Estados Unidos', 'América española'],
          ['Hércules y Mammón', 'Estados Unidos', 'Son la fuerza y el dinero.'],
          ['Netzahualcóyotl y sus poetas', 'América española', 'La poesía es más antigua que la conquista.'],
          ['El Cazador y el Riflero', 'Estados Unidos', 'Son nombres para Roosevelt.'],
          ['“La hija del Sol”', 'América española', 'Recuerda las religiones indígenas.'],
          ['Los cachorros del León', 'América española', 'El León es España.'],
          ['“Férreas garras”', 'Estados Unidos', 'Son las garras que quieren atrapar a América.']),
      ],
      precheck: ask('¿A quién le habla la voz poética?',
        ['A Theodore Roosevelt', 'El recurso se llama apóstrofe.'],
        ['A Walt Whitman', 'Solo lo menciona como modelo de voz.'],
        ['A Cristóbal Colón', 'Aparece como parte de la historia.'],
        ['A Dios', 'Dios es la última palabra, pero no el destinatario.']),
      checkpoints: [
        ask('¿Qué efecto tiene el verso “No.”?',
          ['Detiene la lista de lo que Roosevelt cree y la niega.', 'Su brevedad marca el giro del poema.'],
          ['Muestra que la voz no sabe qué decir.', 'La voz está muy segura.'],
          ['Empieza una historia de amor.', 'El tema es político.'],
          ['Niega que los Estados Unidos sean fuertes.', 'Después dice que “son potentes y grandes”.']),
        ask('¿Cuál es la idea del último verso?',
          ['El poder y el dinero no bastan si falta lo espiritual.', 'Lo tienen todo, pero “falta una cosa: ¡Dios!”.'],
          ['Los Estados Unidos ya ganaron.', 'El verso les quita la victoria.'],
          ['América necesita más armas.', 'No habla de armas para América.'],
          ['Roosevelt es un dios.', 'Es lo contrario.']),
      ],
      revisit:
        'Darío, Nicaragua, 1905, segunda etapa del Modernismo. Cazador, “No.”, Hércules y Mammón, la América nuestra, cachorros del León, Dios. Apóstrofe, metonimia, antítesis, anáfora.',
    },
    {
      id: 'Machado',
      ced: '1.B, 1.C, 2.F',
      title: '“He andado muchos caminos”: dos clases de gente',
      minutes: 7,
      summary:
        'Un viajero compara a los soberbios, que creen saberlo todo, con la gente sencilla, que trabaja y vive sin prisa. Al final, todos descansan bajo la tierra.',
      body: String.raw`### El autor
**Antonio Machado** (1875–1939) nació en Sevilla. El poema está en *Soledades, galerías y otros poemas* (**1907**). Su voz es sencilla y piensa mientras camina.

### El poema
> He andado muchos caminos,  
> he abierto muchas veredas,  
> he navegado en cien mares  
> y he atracado en cien riberas.
>
> En todas partes he visto  
> caravanas de tristeza,  
> soberbios y melancólicos  
> borrachos de sombra negra,
>
> y pedantones al paño  
> que miran, callan y piensan  
> que saben, porque no beben  
> el vino de las tabernas.
>
> Mala gente que camina  
> y va apestando la tierra...
>
> Y en todas partes he visto  
> gentes que danzan o juegan,  
> cuando pueden, y laboran  
> sus cuatro palmos de tierra.
>
> Nunca, si llegan a un sitio,  
> preguntan adónde llegan.  
> Cuando caminan, cabalgan  
> a lomos de mula vieja,
>
> y no conocen la prisa  
> ni aun en los días de fiesta.  
> Donde hay vino, beben vino,  
> donde no hay vino, agua fresca.
>
> Son buenas gentes que viven,  
> laboran, pasan y sueñan,  
> y en un día como tantos,  
> descansan bajo la tierra.

**Vocabulario:** *veredas* = paths; *atracado* = docked; *riberas* = shores; *soberbios* = arrogant people; *pedantones al paño* = know-it-alls watching from the side; *apestando* = stinking up; *palmos* = small bits of land; *a lomos de* = on the back of.

### El contraste
| Mala gente | Buenas gentes |
|---|---|
| Miran, callan y juzgan | Danzan, juegan y laboran |
| No beben el vino del pueblo | Beben lo que hay |
| "Apestan" la tierra | Trabajan la tierra |

La palabra **tierra** aparece tres veces y cambia de sentido: el mundo, el campo y la tumba.

### Términos literarios
| Término | En el poema |
|---|---|
| **Hipérbole** | "cien mares", "cien riberas" |
| **Metáfora** | "caravanas de tristeza" |
| **Símbolo** | El camino = la vida |
| **Imagen** | La mula vieja y el agua fresca |

La forma es un **romance**: versos de **ocho sílabas** con rima asonante (**e-a**) en los pares: *veredas, riberas, tristeza, negra*. Es una forma popular, y el poema defiende al **pueblo**. Forma y tema dicen lo mismo.

### El final
*Descansan bajo la tierra* es un **eufemismo** para la muerte. No hay drama. La muerte es parte de "un día como tantos".

### Comparar
| Obra | Relación |
|---|---|
| "Caminante, son tus huellas", Machado | La vida como camino |
| "Canción del pirata", Espronceda | Un viajero que rechaza la sociedad |
| "Walking around", Neruda | Un caminante cansado de la ciudad |
| "La muralla", Guillén | Quién entra y quién no en la comunidad |`,
      blocks: [
        sim('scansion-lab', 'vino'),
        sort('¿Mala gente o buenas gentes?', ['Mala gente', 'Buenas gentes'],
          ['Creen saber más que los demás', 'Mala gente', '“Piensan que saben.”'],
          ['No conocen la prisa', 'Buenas gentes', 'Viven el momento.'],
          ['Juzgan a los que beben en las tabernas', 'Mala gente', 'Se separan del pueblo.'],
          ['Trabajan “cuatro palmos de tierra”', 'Buenas gentes', 'Tienen poco y lo cuidan.'],
          ['Son “borrachos de sombra negra”', 'Mala gente', 'Están llenos de amargura, no de vino.']),
      ],
      precheck: ask('¿Qué representa el camino en el poema?',
        ['La vida y la experiencia', 'El viajero habla de lo que ha visto al vivir.'],
        ['Una carretera nueva', 'Es un símbolo.'],
        ['La guerra de 1898', 'El poema no la menciona.'],
        ['Un viaje de negocios', 'No compra ni vende nada.']),
      checkpoints: [
        ask('¿Por qué es importante que Machado use un romance?',
          ['Es una forma popular y sencilla, como la gente que admira.', 'La forma refuerza el tema.'],
          ['Porque todos los romances hablan de amor.', 'El romance es una forma poética.'],
          ['Porque tiene catorce versos.', 'Eso es un soneto.'],
          ['Porque no tiene rima.', 'Tiene rima asonante en los pares.']),
        ask('¿Qué crítica hace la frase “piensan que saben, porque no beben el vino de las tabernas”?',
          ['Critica a quienes confunden estar lejos del pueblo con ser sabios.', 'Su orgullo no es conocimiento.'],
          ['Critica a los que beben demasiado.', 'Critica a los que no beben y juzgan.'],
          ['Critica el precio del vino.', 'No habla de dinero.'],
          ['Critica a los campesinos por no estudiar.', 'La voz está de su lado.']),
      ],
      revisit:
        'Machado, 1907, Generación del 98. Romance: ocho sílabas, rima e-a. Soberbios contra gente sencilla. Camino = vida; tierra = mundo, campo y tumba. Hipérbole, metáfora, símbolo, imagen.',
    },
    {
      id: 'Unamuno I',
      ced: '1.A, 1.F, 1.H',
      title: '“San Manuel Bueno, mártir”: la historia de un secreto',
      minutes: 9,
      summary:
        'Don Manuel es el cura más querido del pueblo, pero no puede creer en la vida eterna. Lo oculta para que su gente viva en paz. Ángela, la narradora, guarda el secreto y lo escribe.',
      body: String.raw`### El autor
**Miguel de Unamuno** (1864–1936) nació en Bilbao y fue profesor en Salamanca. Toda su vida pensó en una lucha: la **razón** dice que morimos, y el **corazón** quiere ser inmortal. La novela salió en **1931**.

### Los personajes
| Personaje | Quién es |
|---|---|
| **Don Manuel** | El cura, amado como un santo |
| **Ángela Carballino** | La narradora |
| **Lázaro** | Su hermano, que vuelve de América sin fe |
| **Blasillo** | Un joven con discapacidad que repite las palabras de don Manuel |
| **El pueblo** | Valverde de Lucerna, junto a un lago y una montaña |

### La trama
1. El **obispo** quiere hacer beato a don Manuel. Ángela decide escribir lo que sabe.
2. Recuerda sus obras: ayuda a los enfermos, corta leña para los pobres y toca el tamboril en los bailes. **Nunca** quiere estar solo ni sin trabajo.
3. Cuando el pueblo reza el **Credo**, él se calla en las palabras sobre la vida eterna.
4. **Lázaro** vuelve y desconfía de los curas. Pero ve que este es diferente.
5. La madre muere. Don Manuel le pide a Lázaro que le prometa rezar por ella.
6. Los dos hombres pasean junto al lago. Lázaro descubre la verdad: don Manuel **no puede creer**.
7. Lázaro **comulga** (*takes communion*) delante de todos, para dar alegría al pueblo. Después se lo cuenta todo a Ángela.
8. Don Manuel muere en la iglesia, delante de su gente. **Blasillo** muere con él, tomado de su mano.
9. Lázaro sigue su obra y también muere. Ángela queda sola con el secreto.

### ¿Por qué miente don Manuel?
Él piensa que la verdad **mataría** la alegría de la gente sencilla. Su idea se resume en un deseo: que el pueblo **viva** y que **sueñe**. Compara la religión con el **opio**, una medicina que calma el dolor, y acepta darla. Dice que él mismo toma otro opio: el trabajo sin descanso.

### ¿Por qué "mártir"?
Un mártir sufre por su fe. Don Manuel sufre por la fe **de los otros**. Vive en una lucha diaria contra la tristeza y nadie lo sabe.

### Usa la simulación
Mueve las escenas y mira **cuándo** aprende la verdad cada persona. Fíjate en el pueblo y en el lector.`,
      blocks: [
        sim('verdad-lab', 'manuel'),
        order('Ordena la novela', 'toca los hechos en el orden en que ocurren', 'Ángela vuelve del colegio', 'Lázaro vuelve de América', 'Muere la madre', 'Lázaro comulga ante el pueblo', 'Muere don Manuel', 'Muere Lázaro', 'Ángela escribe su memoria'),
      ],
      precheck: ask('¿Cuál es el secreto de don Manuel?',
        ['No puede creer en la vida después de la muerte', 'Lo oculta para proteger a su pueblo.'],
        ['Robó dinero de la iglesia', 'Vive con muy poco y lo da todo.'],
        ['Es el padre de Ángela', 'Es su padre espiritual, no su padre real.'],
        ['Quiere irse a América', 'Nunca quiere dejar su pueblo.']),
      checkpoints: [
        ask('¿Por qué comulga Lázaro si no cree?',
          ['Para dar paz al pueblo, como hace don Manuel', 'Acepta la misión del cura.'],
          ['Porque tuvo una visión en América', 'Vuelve de América sin fe.'],
          ['Porque el obispo se lo ordena', 'El obispo no participa en esa escena.'],
          ['Para burlarse de la iglesia', 'Lo hace con respeto.']),
        ask('¿Qué detalle del Credo es la primera pista?',
          ['Don Manuel se calla en las palabras sobre la vida eterna', 'La voz del pueblo cubre su silencio.'],
          ['Don Manuel se ríe', 'Nunca se burla.'],
          ['Blasillo sale de la iglesia', 'Blasillo está siempre cerca del cura.'],
          ['El pueblo olvida la oración', 'El pueblo la sabe y la dice unido.']),
      ],
      revisit:
        'Unamuno, 1931. Don Manuel no puede creer y lo oculta para que el pueblo viva en paz. Lázaro lo descubre, comulga y se lo cuenta a Ángela. El pueblo nunca lo sabe. Blasillo muere con él.',
    },
    {
      id: 'Unamuno II',
      ced: '1.C, 1.E, 1.F',
      title: '“San Manuel Bueno, mártir”: símbolos, narradora y metaficción',
      minutes: 9,
      summary:
        'El lago, la montaña, la nieve y los nombres tienen un sentido simbólico. Ángela duda de su propia memoria, y Unamuno aparece al final como si solo hubiera encontrado el texto.',
      body: String.raw`### Los símbolos
| Símbolo | Puede significar |
|---|---|
| **El lago** | La duda, y también la tentación de la muerte |
| **La montaña** | La fe firme, que sube al cielo |
| **La villa sumergida** | Las creencias de los muertos, que aún suenan |
| **La nieve** | En la montaña queda, y en el lago desaparece: fe y duda |
| **El nogal** (*walnut tree*) | La fe de su infancia. Su ataúd es de esa madera |

El lago **refleja** el cielo. Para quien duda, el cielo quizá sea solo eso: un reflejo.

### Los nombres hablan
- **Manuel** viene de *Emmanuel*, "Dios con nosotros", un nombre de Cristo.
- **Ángela** es una mensajera, como los ángeles.
- **Lázaro** es el hombre que Jesús resucitó. Aquí "resucita" a una vida nueva, pero sin fe en la eternidad.

Hay más paralelos con Cristo. Don Manuel grita en la iglesia las palabras de Jesús en la cruz, cuando pregunta a Dios por qué lo ha abandonado. El pueblo cree oír la voz de Cristo. El lector sabe que también es **su propia** pregunta.

### La narradora
Ángela escribe cuando ya tiene más de cincuenta años. ¿Es una **narradora fidedigna** (*reliable*)?

- **A favor:** estuvo allí y quiere ser sincera.
- **En contra:** quiere mucho a don Manuel, no lo vio todo y conoce una parte solo por Lázaro.
- **Al final** dice que no sabe distinguir entre lo que vio y lo que soñó.

Su texto tiene **ambigüedad**. Ella piensa que los dos hombres murieron creyendo, aunque pensaban que no creían.

### Metaficción
En las últimas páginas habla **Unamuno**. Dice que el manuscrito llegó a sus manos y que no va a explicar cómo. También menciona a un personaje de otra novela suya, ***Niebla***. Así juega con la frontera entre **realidad y ficción**. Eso se llama **metaficción**.

### Términos literarios
| Término | En la novela |
|---|---|
| **Flashback** | Toda la historia es un recuerdo |
| **Desdoblamiento** | El cura público y el hombre privado |
| **Yuxtaposición** | Lago y montaña, fe y duda |
| **Punto de vista** | Primera persona, testigo |

### Comparar
| Obra | Relación |
|---|---|
| "Borges y yo", Borges | El yo público y el yo privado |
| *Niebla*, Unamuno | Un personaje discute con su autor |`,
      blocks: [
        sort('¿Qué recurso es?', ['Símbolo', 'Metaficción', 'Desdoblamiento', 'Flashback'],
          ['La montaña como la fe firme', 'Símbolo', 'Una cosa concreta representa una idea.'],
          ['El autor cuenta que recibió el manuscrito', 'Metaficción', 'La ficción habla de sí misma.'],
          ['El santo del altar y el hombre que duda', 'Desdoblamiento', 'Un solo personaje tiene dos caras.'],
          ['Ángela, ya mayor, vuelve a sus diez años', 'Flashback', 'Salta al pasado.'],
          ['El lago que refleja el cielo', 'Símbolo', 'Une la duda con el deseo de cielo.'],
          ['Se nombra a un personaje de otra novela del autor', 'Metaficción', 'Es Augusto Pérez, de “Niebla”.']),
        sort('¿Ayuda o daña la fiabilidad de Ángela?', ['La ayuda', 'La daña'],
          ['Conoció a don Manuel durante años', 'La ayuda', 'Es testigo directa.'],
          ['Escribe mucho tiempo después', 'La daña', 'La memoria cambia.'],
          ['Lo quiere como a un padre', 'La daña', 'Su cariño influye en lo que cuenta.'],
          ['Admite sus propias dudas', 'La ayuda', 'Es sincera sobre sus límites, aunque eso crea ambigüedad.'],
          ['No oyó las charlas junto al lago', 'La daña', 'Solo sabe lo que le contó Lázaro.']),
      ],
      precheck: ask('¿Qué es la metaficción?',
        ['Una ficción que habla de sí misma como ficción', 'Unamuno entra en su propia novela.'],
        ['Una historia sin personajes', 'La novela tiene varios.'],
        ['Un poema muy largo', 'No es un género de poesía.'],
        ['Una noticia real', 'Juega con lo real, pero es ficción.']),
      checkpoints: [
        ask('¿Qué interpretación de la nieve tiene mejor apoyo?',
          ['La montaña la conserva y el lago la hace desaparecer: son la fe y la duda.', 'El contraste está en la naturaleza del pueblo.'],
          ['Es solo una descripción del clima.', 'Aparece en momentos clave y don Manuel la llama misterio.'],
          ['Anuncia una guerra.', 'No hay guerra en la novela.'],
          ['Representa la riqueza del obispo.', 'No hay relación.']),
        ask('¿Qué efecto tiene que Ángela dude de su memoria al final?',
          ['El lector debe decidir qué es verdad.', 'La forma imita el tema de la fe y la duda.'],
          ['Demuestra que don Manuel no existió.', 'El texto no llega a esa conclusión.'],
          ['Convierte la novela en una comedia.', 'El tono sigue siendo serio.'],
          ['Prueba que Lázaro mintió.', 'No hay ninguna prueba de eso.']),
      ],
      revisit:
        'Lago = duda; montaña = fe; nieve = las dos. Manuel como Cristo, Ángela mensajera, Lázaro resucitado. Narradora testigo con dudas. Metaficción: Unamuno habla al final. Compara con “Borges y yo”.',
    },
    {
      id: 'Quiroga',
      ced: '1.E, 1.F, 3.C',
      title: '“El hijo”: lo que un padre no puede ver',
      minutes: 9,
      summary:
        'Un padre viudo deja que su hijo salga a cazar. El chico muere, pero el padre sufre una alucinación y cree volver con él. El narrador nos dice la verdad en la última frase.',
      body: String.raw`### El autor
**Horacio Quiroga** (1878–1937) nació en Uruguay y vivió en **Misiones**, en la selva del norte de Argentina. Su vida tuvo varias muertes trágicas, algunas por armas de fuego. "El hijo" está en su libro *Más allá* (1935).

### La historia
1. Es un día de verano. El padre dice: "Ten cuidado, chiquito", y su hijo de **trece años** sale con la escopeta.
2. Suena un **disparo**. El padre piensa: "Dos palomas de menos en el monte".
3. A las **doce**, el hijo no ha vuelto.
4. A las doce y media, el padre sale a buscarlo, sin sombrero y sin machete.
5. No quiere gritar su nombre. Llamarlo sería "la confesión de su muerte".
6. De pronto **ve** a su hijo. Lo abraza y vuelven juntos.
7. El narrador termina así:

> Sonríe de alucinada felicidad... Pues ese padre va solo.

El hijo está enredado en un **alambre de púa** (*barbed wire*), "muerto desde las diez de la mañana".

### Pistas que el lector pasa por alto
- El padre tiene la vista débil y sufre **alucinaciones**. Ya vio una vez a su hijo "envuelto en sangre", y no era verdad.
- El disparo suena **una sola vez** y después hay silencio.
- La naturaleza está "detenida", como si esperara.
- El hijo de la visión habla poco y dice que no mató las garzas.

El narrador **no miente**, pero tampoco avisa. Mezcla su voz con la mente del padre. Por eso vivimos la alucinación con él.

### Términos literarios
| Término | En el cuento |
|---|---|
| **Ambiente** | La selva, el calor, el sol vertical |
| **Prosopopeya** | La naturaleza "se siente satisfecha de sí" |
| **Fluir de conciencia** | Frases cortadas: "ha muerto su hijo al cruzar un..." |
| **Desdoblamiento** | El padre sabe y no quiere saber |
| **Ambigüedad** | ¿Ve al hijo o lo imagina? |

El **fluir de conciencia** (*stream of consciousness*) copia el pensamiento, con saltos y sin orden. Los puntos suspensivos muestran lo que el padre **no puede decir**.

### Temas
- **La construcción de la realidad:** la mente crea lo que necesita para vivir.
- **Las relaciones familiares:** el padre educó a su hijo para ser independiente. ¿Tuvo culpa? El cuento no lo juzga.

### Comparar
| Obra | Relación |
|---|---|
| "No oyes ladrar los perros", Rulfo | Un padre que carga con su hijo |
| *The Hunter's Return*, Thomas Cole | El cazador vuelve a casa y la familia lo espera |
| *San Manuel Bueno, mártir* | Una ilusión que ayuda a vivir |

En el cuadro de **Cole** (1845), el regreso es feliz y hay luz sobre las montañas. En Quiroga, el regreso **parece** igual, pero es falso.`,
      blocks: [
        sim('verdad-lab', 'hijo'),
        sort('¿Realidad o mente del padre?', ['Realidad', 'Mente del padre'],
          ['Suena un disparo por la mañana', 'Realidad', 'Es el tiro que mata al hijo.'],
          ['“Dos palomas de menos”', 'Mente del padre', 'Es su explicación, y es falsa.'],
          ['El hijo le acaricia la cabeza', 'Mente del padre', 'Es parte de la alucinación.'],
          ['El padre camina solo bajo el sol', 'Realidad', 'Lo dice el narrador al final.'],
          ['El hijo cuenta que siguió a las garzas', 'Mente del padre', 'El hijo ya estaba muerto.']),
      ],
      precheck: ask('¿Cuándo muere el hijo?',
        ['Por la mañana, cuando suena el disparo', '“Muerto desde las diez de la mañana.”'],
        ['Por la tarde, al volver a casa', 'Esa vuelta no es real.'],
        ['Por la noche', 'El cuento termina antes.'],
        ['No muere', 'La última frase lo confirma.']),
      checkpoints: [
        ask('¿Por qué no llama el padre a su hijo al principio?',
          ['Decir su nombre en voz alta sería aceptar que ha muerto.', 'El silencio protege su esperanza.'],
          ['Porque está enojado con él.', 'Lo busca con amor y miedo.'],
          ['Para no asustar a las palomas.', 'Ya no piensa en la caza.'],
          ['Porque el hijo no puede oír nunca.', 'El hijo hablaba con él por la mañana.']),
        ask('¿Cómo engaña el narrador al lector sin mentir?',
          ['Cuenta la visión del padre como si fuera un hecho.', 'Solo la última frase separa la mente de la realidad.'],
          ['Dice que el hijo vive para siempre.', 'No lo dice.'],
          ['Oculta que el padre sufre alucinaciones.', 'Lo dice al principio, y por eso es una pista.'],
          ['Cambia el nombre de los personajes.', 'Los personajes no tienen nombre propio.']),
      ],
      revisit:
        'Quiroga, Misiones. Disparo a las diez, búsqueda, alucinación, regreso falso. El narrador mezcla su voz con la mente del padre. Fluir de conciencia, ambigüedad, desdoblamiento. Compara con Rulfo.',
    },
    {
      id: 'Texto y arte',
      ced: '4.A, 4.B, 2.C',
      title: 'Pregunta 2: comparar un texto con una obra de arte',
      minutes: 8,
      summary:
        'En quince minutos comparas un tema en un texto y en una obra de arte, y lo unes a un movimiento, un género o una técnica. No describas dos veces: compara.',
      body: String.raw`### Lo que pide la pregunta 2
Es una **respuesta corta** (*Text and Art Comparison*). Vale el **7,5%** del examen, y se recomiendan **15 minutos**. Tienes que hacer dos cosas:

1. **Comparar** cómo aparece un tema en el texto y en la obra de arte.
2. **Relacionar** el tema con un período, movimiento, género o técnica.

La guía de puntos da **3** por contenido y **3** por lengua. Para el 3 de contenido hay que *comparar* con pruebas **de las dos obras**. Si solo las describes por separado, no llegas.

### Un ejemplo: Darío y una caricatura
El CED une "A Roosevelt" con ***Roosevelt as the Rising Sun of Yankee Imperialism***, un dibujo del español **Opisso** de 1905. Esto es lo que se ve:

- Roosevelt lleva una **armadura** (*armor*) de caballero y una corona de **laurel**.
- Tiene una **espada** en una mano y una rama en la otra.
- Un pie está en **Filipinas** y el otro en **Cuba**.
- Detrás salen **rayos**, como si él fuera el sol.
- Caen papeles con la palabra **VOTE**, y hay un cañón en el suelo.

### De ver a comparar
| Tema: el imperialismo | Darío | Opisso |
|---|---|---|
| **Fuerza** | "Cazador", "garras" | Espada, armadura |
| **Territorio** | "futuro invasor" | Pies sobre dos islas |
| **Técnica** | Metonimia | Exageración visual |
| **¿Quién responde?** | América habla | Casi nadie |

**Una idea fuerte:** los dos convierten a un hombre en todo un país. La diferencia es que el poema le da **voz a América**, y el dibujo solo muestra al gigante.

### Un modelo breve
*En "A Roosevelt" y en el dibujo de Opisso se critica el imperialismo de los Estados Unidos. Darío usa la metonimia "Eres los Estados Unidos", y Opisso pone los pies del presidente sobre Cuba y Filipinas. En ambos, un hombre representa el poder de una nación. Sin embargo, el poema opone a esa fuerza la cultura de "la América nuestra", mientras que el dibujo no muestra resistencia organizada. Esta preocupación política es propia de la segunda etapa del Modernismo.*

### Plan para 15 minutos
1. **2 min:** subraya el tema y el movimiento de la pregunta.
2. **4 min:** busca dos detalles del texto y dos de la obra.
3. **8 min:** escribe. Usa *mientras que*, *en cambio* y *ambos*.
4. **1 min:** revisa acentos y concordancia.`,
      blocks: [
        sort('¿Describe o compara?', ['Solo describe', 'Compara'],
          ['En el dibujo hay una espada y una corona.', 'Solo describe', 'Falta el texto.'],
          ['Ambas obras convierten a Roosevelt en símbolo de una nación.', 'Compara', 'Une las dos obras con una idea.'],
          ['El poema habla de Hércules y Mammón.', 'Solo describe', 'Falta la obra de arte.'],
          ['El dibujo muestra al vencedor, mientras que el poema da voz a América.', 'Compara', 'Señala una diferencia con sentido.'],
          ['Los rayos del sol exageran su poder, igual que la palabra “Cazador”.', 'Compara', 'Une dos detalles con el mismo efecto.']),
        sort('¿Con qué obra lo unirías?', ['A Roosevelt', 'Nuestra América', 'El hijo', 'San Manuel Bueno, mártir'],
          ['Un cuadro de un cazador que vuelve con su familia', 'El hijo', 'El CED propone “The Hunter’s Return”, de Cole.'],
          ['Una caricatura de un presidente con espada', 'A Roosevelt', 'Las dos hablan del imperialismo.'],
          ['Un mural de pueblos distintos que se dan la mano', 'Nuestra América', 'Martí pide unión.'],
          ['Un retrato de una cara con una máscara', 'San Manuel Bueno, mártir', 'Trata de la imagen pública y la privada.']),
      ],
      precheck: ask('¿Qué necesita la respuesta para obtener 3 puntos de contenido?',
        ['Comparar con pruebas de las dos obras y unir el tema al movimiento', 'Así lo pide la guía.'],
        ['Contar toda la vida del autor', 'No es lo que se pregunta.'],
        ['Describir solo la obra de arte', 'Faltan el texto y la comparación.'],
        ['Escribir cinco párrafos con conclusión', 'Es una respuesta corta, no un ensayo.']),
      checkpoints: [
        ask('¿Qué frase compara mejor las dos obras?',
          ['Darío llama a Roosevelt “futuro invasor”, y Opisso lo dibuja con un pie en cada isla: ambos muestran una conquista.', 'Usa una prueba de cada obra y una idea común.'],
          ['El dibujo es en blanco y negro, y el poema tiene muchos versos.', 'Son datos sin relación con el tema.'],
          ['Darío nació en Nicaragua, y Opisso era español.', 'Es información sobre los autores.'],
          ['Me gusta más el poema porque es famoso.', 'Es una opinión.']),
        ask('Tienes el cuadro de Cole y “El hijo”. ¿Qué contraste sirve mejor?',
          ['El regreso es real y feliz en el cuadro, y es una alucinación en el cuento.', 'Compara el mismo momento con sentidos opuestos.'],
          ['En el cuadro hay árboles, y en el cuento también.', 'Es una semejanza sin interpretación.'],
          ['El cuadro es grande, y el cuento es corto.', 'No habla del tema.'],
          ['Cole pintaba, y Quiroga escribía.', 'Es verdad, pero no analiza nada.']),
      ],
      revisit:
        'Pregunta 2: 15 minutos, 7,5%. Compara el tema con pruebas de las dos obras y únelo al movimiento. Opisso: armadura, espada, pies en Cuba y Filipinas. Palabras: ambos, mientras que, en cambio.',
    },
  ],
};

export default pack;
