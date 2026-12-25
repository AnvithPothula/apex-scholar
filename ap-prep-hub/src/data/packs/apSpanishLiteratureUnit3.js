/**
 * AP Spanish Literature and Culture Unit 3: El siglo XVII — study pack.
 *
 * Written against the AP Spanish Literature and Culture CED effective Fall
 * 2023. Covers the unit's five required works: Góngora's Soneto CLXVI,
 * Quevedo's Salmo XVII, Sor Juana's "Hombres necios que acusáis", Don Quijote
 * (I: 1–5, 8, 9; II: 74) and El burlador de Sevilla, with the CED's themes,
 * comparative works and literary terms. Written mainly in Spanish with English
 * glosses, like Units 1 and 2.
 *
 * All five works are in the public domain. Quotations were checked against
 * Wikisource and Project Gutenberg. Simulation: scansion-lab (Góngora's
 * endecasílabo and Sor Juana's octosílabo).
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
  slug: 'ap-spanish-literature-and-culture/unit-3',
  subject: 'AP Spanish Literature and Culture',
  unit: 'Unit 3: El siglo XVII',
  examWeight: 'no unit weighting (works from every unit can appear)',
  intro:
    'El imperio pierde fuerza y la literatura llega a su punto más alto. Los autores del Barroco desconfían de las apariencias: la belleza se vuelve polvo, un hidalgo ve gigantes y un seductor cree que siempre habrá tiempo. ' +
    '(Five required works from the Spanish Baroque, taught mostly in Spanish with English help.)',
  sections: [
    {
      id: 'Contexto',
      ced: 'Unit 3 overview; 2.C, 2.E',
      title: 'El Barroco y el desengaño',
      minutes: 5,
      summary:
        'El siglo XVII es la segunda mitad del Siglo de Oro. España entra en decadencia, y el arte barroco habla de desengaño: las cosas no son lo que parecen, y todo se acaba.',
      body: String.raw`### Preguntas esenciales del CED
- ¿Cómo ayuda la **intertextualidad** a crear significado?
- ¿Cómo se transforma un personaje por sus relaciones con otros?
- ¿Qué revela la literatura sobre los **hombres y las mujeres** del siglo XVII?

### El momento histórico
Los reyes son **Felipe III** y **Felipe IV**. España todavía tiene un gran imperio, pero pierde guerras, dinero y población. (*The empire is still huge, but it is losing wars, money and people.*)

### Del Renacimiento al Barroco
| Renacimiento (siglo XVI) | Barroco (siglo XVII) |
|---|---|
| Equilibrio y claridad | Contraste y dificultad |
| La belleza es ideal | La belleza se destruye |
| *Carpe diem* con calma | *Carpe diem* con miedo a la muerte |
| Confianza en el ser humano | **Desengaño** (*disillusionment*) |

### Dos ideas latinas
- ***Carpe diem*:** aprovecha el momento.
- ***Memento mori*:** recuerda que vas a morir.

El Barroco las une: disfruta ahora, **porque** todo termina.

### Dos estilos difíciles
- **Culteranismo** (Góngora): belleza en la **forma**. Metáforas brillantes, palabras cultas y mucho hipérbaton.
- **Conceptismo** (Quevedo): fuerza en las **ideas**. Pocas palabras y muchos sentidos.

### Las cinco obras
| Obra | Género | Autor |
|---|---|---|
| Soneto CLXVI | Soneto | Luis de Góngora |
| Salmo XVII | Soneto | Francisco de Quevedo |
| "Hombres necios" | Redondillas | Sor Juana Inés de la Cruz |
| *Don Quijote* | Novela | Miguel de Cervantes |
| *El burlador de Sevilla* | Teatro | Tirso de Molina |`,
      blocks: [
        timeline('Ordena las obras del siglo', [
          [1582, 'Góngora escribe el Soneto CLXVI'],
          [1605, 'Primera parte del Quijote'],
          [1613, 'Quevedo reúne sus salmos'],
          [1615, 'Segunda parte del Quijote'],
          [1630, 'Se imprime El burlador de Sevilla', 'c. 1630'],
          [1689, 'Se publican los versos de Sor Juana en Madrid'],
        ]),
      ],
      precheck: ask('¿Qué es el desengaño barroco?',
        ['Descubrir que las apariencias son falsas y que todo pasa.', 'Es la actitud central de la época. (Disillusionment.)'],
        ['Una mentira que se dice en broma.', 'Eso es una burla o un engaño.'],
        ['La alegría de ganar una guerra.', 'España perdía poder en esos años.'],
        ['Una regla sobre la rima.', 'Es una visión del mundo, no una regla.']),
      checkpoints: [
        ask('¿Qué une el Barroco con más fuerza que el Renacimiento?',
          ['El carpe diem y el memento mori', 'La invitación a gozar llega con la amenaza de la muerte.'],
          ['La prosa y la religión', 'Eso no distingue las dos épocas.'],
          ['El romance y la novela', 'Son géneros, no actitudes.'],
          ['La calma y la confianza', 'Esas ideas son más renacentistas.']),
        ask('¿Qué describe mejor el culteranismo?',
          ['Metáforas brillantes, palabras cultas e hipérbaton', 'Es el estilo de Góngora.'],
          ['Frases cortas con doble sentido', 'Eso se acerca más al conceptismo de Quevedo.'],
          ['Lenguaje sencillo del pueblo', 'El culteranismo busca lo contrario.'],
          ['Diálogos cómicos en prosa', 'Es un estilo poético.']),
      ],
      revisit:
        'Barroco: decadencia, contraste, desengaño. Carpe diem unido a memento mori. Culteranismo (Góngora): forma. Conceptismo (Quevedo): ideas. Obras: dos sonetos, redondillas, novela y teatro.',
    },
    {
      id: 'Góngora',
      ced: '1.C.i, 2.C, 3.B',
      title: 'Soneto CLXVI: “Mientras por competir con tu cabello”',
      minutes: 8,
      summary:
        'La voz le dice a una joven que goce de su belleza antes de que todo se convierta en nada. Góngora toma el tema de Garcilaso y le da un final mucho más oscuro.',
      body: String.raw`### El poema
> Mientras por competir con tu cabello,  
> oro bruñido al sol relumbra en vano;  
> mientras con menosprecio en medio el llano  
> mira tu blanca frente el lilio bello;
>
> mientras a cada labio, por cogello,  
> siguen más ojos que al clavel temprano,  
> y mientras triunfa con desdén lozano  
> del luciente cristal tu gentil cuello;
>
> goza cuello, cabello, labio, y frente,  
> antes que lo que fue en tu edad dorada  
> oro, lilio, clavel, cristal luciente,
>
> no sólo en plata o víola troncada  
> se vuelva, mas tú y ello juntamente  
> en tierra, en humo, en polvo, en sombra, en nada.

**Vocabulario:** *bruñido* = polished; *relumbra* = shines; *lilio* = lily; *cogello* = cogerlo, to pick it; *clavel* = carnation; *lozano* = full of youth; *víola troncada* = a cut violet.

### La estructura
1. **Cuartetos:** cuatro veces **"mientras"**. Eres joven, y tu belleza vence a la naturaleza.
2. **Primer terceto:** la orden, **"goza"**.
3. **Segundo terceto:** la amenaza. Todo se volverá **nada**.

Todo el soneto es **una sola oración**. El verbo principal, *goza*, tarda ocho versos en llegar.

### Las cuatro comparaciones
| Parte del cuerpo | Compite con | Color |
|---|---|---|
| **Cabello** | oro | dorado |
| **Frente** | lilio | blanco |
| **Labio** | clavel | rojo |
| **Cuello** | cristal | transparente |

Al final cambian los colores. El oro se vuelve **plata**, que son las canas (*gray hair*), y las flores se vuelven una violeta cortada. Este uso del color se llama **cromatismo**.

### Términos literarios
| Término | En el poema |
|---|---|
| **Anáfora** | "Mientras..., mientras..." |
| **Apóstrofe** | Habla a un "tú" |
| **Hipérbaton** | "mira tu blanca frente el lilio bello" |
| **Enumeración y asíndeton** | "oro, lilio, clavel, cristal luciente" |
| **Gradación** | tierra, humo, polvo, sombra, nada |

En orden normal: *tu blanca frente mira el lilio bello con menosprecio*.

### Garcilaso y Góngora
| | Soneto XXIII | Soneto CLXVI |
|---|---|---|
| **Tono** | Un consejo tranquilo | Una advertencia dura |
| **Final** | La edad lo cambia todo | Todo acaba en nada |
| **Época** | Renacimiento | Barroco |

Góngora escribe **sobre** el modelo de Garcilaso. Esa relación entre textos es la **intertextualidad**.`,
      blocks: [
        order('Ordena la gradación final, de lo más sólido a lo que no existe', 'toca las palabras en el orden del poema', 'tierra', 'humo', 'polvo', 'sombra', 'nada'),
        verse('nada'),
      ],
      precheck: ask('¿Qué significa “goza” en el verso 9?',
        ['Disfruta', 'Es un mandato a la joven. (Enjoy.)'],
        ['Llora', 'La voz no le pide que llore.'],
        ['Espera', 'Le pide lo contrario: que no espere.'],
        ['Olvida', 'La voz quiere que recuerde que el tiempo pasa.']),
      checkpoints: [
        ask('¿Qué efecto tiene la gradación del último verso?',
          ['La belleza pierde materia, paso a paso, hasta desaparecer.', 'Cada palabra es menos sólida, y la última es “nada”.'],
          ['La joven se vuelve más hermosa.', 'La gradación baja, no sube.'],
          ['El poema vuelve al tono de los cuartetos.', 'El tono es mucho más oscuro.'],
          ['Describe un paisaje del campo.', 'Son imágenes de la destrucción de la persona.']),
        ask('¿En qué se diferencia más este soneto del Soneto XXIII de Garcilaso?',
          ['En su final, que presenta la aniquilación total.', 'Garcilaso habla de cambio. Góngora habla de nada.'],
          ['En que no tiene catorce versos.', 'Los dos son sonetos.'],
          ['En que habla a un hombre anciano.', 'Los dos hablan a una joven.'],
          ['En que no usa la naturaleza.', 'Los dos comparan a la joven con la naturaleza.']),
      ],
      revisit:
        '“Mientras” ×4 → “goza” → “en nada”. Cabello/oro, frente/lilio, labio/clavel, cuello/cristal. Anáfora, apóstrofe, hipérbaton, asíndeton, gradación, cromatismo. Más oscuro que Garcilaso.',
    },
    {
      id: 'Quevedo',
      ced: '1.C.i, 1.F, 2.C',
      title: 'Salmo XVII: “Miré los muros de la patria mía”',
      minutes: 7,
      summary:
        'La voz mira su patria, el campo, su casa y sus cosas. En todas partes ve vejez y ruina. No encuentra nada que no le recuerde la muerte.',
      body: String.raw`### El poema
> Miré los muros de la patria mía,  
> si un tiempo fuertes, ya desmoronados,  
> de la carrera de la edad cansados,  
> por quien caduca ya su valentía.
>
> Salíme al campo, vi que el sol bebía  
> los arroyos del hielo desatados,  
> y del monte quejosos los ganados,  
> que con sombras hurtó su luz al día.
>
> Entré en mi casa, vi que amancillada  
> de anciana habitación era despojos;  
> mi báculo más corvo y menos fuerte.
>
> Vencida de la edad sentí mi espada,  
> y no hallé cosa en que poner los ojos  
> que no fuese recuerdo de la muerte.

**Vocabulario:** *desmoronados* = crumbled; *caduca* = decays; *arroyos* = streams; *hurtó* = stole; *amancillada* = stained; *despojos* = remains; *báculo* = walking stick; *corvo* = bent.

### El camino de la mirada
La voz va de **afuera hacia adentro**: patria, campo, casa y, por último, sus objetos más personales. El círculo se cierra hasta que solo queda la **muerte**.

Los verbos en pretérito cuentan ese camino: *miré, salí, vi, entré, sentí, no hallé*.

### Los símbolos
| Imagen | Puede significar |
|---|---|
| **Muros** desmoronados | La decadencia de España, o un cuerpo viejo |
| **Sol** que bebe los arroyos | El tiempo que consume la vida |
| **Sombras** del monte | La muerte que se acerca |
| **Casa** manchada | El cuerpo, casa del alma |
| **Báculo** corvo | La debilidad de la vejez |
| **Espada** vencida | La pérdida de la fuerza y del honor |

### Dos lecturas
1. **Política:** la patria es España, un imperio que cae.
2. **Personal:** la patria es la propia vida, y el poema habla de envejecer.

Las dos funcionan a la vez. En un ensayo, menciona la **ambigüedad** y defiéndela con versos.

### Términos literarios
- **Hipérbaton:** "de anciana habitación era despojos" = *era despojos de una habitación anciana*.
- **Enumeración:** muros, arroyos, casa, báculo, espada.
- **Metáfora y símbolo:** casi cada objeto representa la decadencia.
- **Soneto:** dos cuartetos y dos tercetos, endecasílabos, rima **consonante** (ABBA ABBA CDE CDE).

### Comparar
Góngora todavía dice "goza". Quevedo **no ofrece consuelo**: solo queda el *memento mori*.`,
      blocks: [
        order('Ordena el camino de la mirada', 'toca los lugares en el orden del poema', 'Los muros de la patria', 'El campo y los arroyos', 'La casa', 'El báculo', 'La espada', 'La muerte en todas las cosas'),
        sort('¿Góngora o Quevedo?', ['Soneto CLXVI', 'Salmo XVII'],
          ['La voz habla a una joven', 'Soneto CLXVI', 'Hay un apóstrofe: “tu cabello”.'],
          ['La voz habla de su propia experiencia', 'Salmo XVII', 'Usa la primera persona: “miré”, “entré”.'],
          ['Todavía hay tiempo para gozar', 'Soneto CLXVI', 'El mandato es “goza”.'],
          ['Los objetos ya están viejos y gastados', 'Salmo XVII', 'Muros, casa, báculo y espada.'],
          ['Los colores brillantes desaparecen', 'Soneto CLXVI', 'El oro se vuelve plata.']),
      ],
      precheck: ask('¿Qué es un “báculo”?',
        ['Un bastón para caminar', 'Está más corvo y menos fuerte, como su dueño.'],
        ['Una espada', 'La espada aparece un verso después.'],
        ['Un muro', 'Los muros están al principio.'],
        ['Un río pequeño', 'Eso es un arroyo.']),
      checkpoints: [
        ask('¿Cómo se organiza el poema?',
          ['Va de lo público y grande a lo personal y pequeño.', 'Patria, campo, casa, báculo, espada.'],
          ['Va de la muerte al nacimiento.', 'El final es la muerte.'],
          ['Alterna dos voces que discuten.', 'Hay una sola voz.'],
          ['Repite un estribillo.', 'Un soneto no lleva estribillo.']),
        ask('¿Qué ideas apoya mejor la imagen de los muros “ya desmoronados”?',
          ['La decadencia del imperio y el paso del tiempo', 'Los muros protegen una patria, y ya no son fuertes.'],
          ['El orgullo por una ciudad nueva', 'Los muros están en ruinas.'],
          ['El amor por una dama', 'El poema no habla de amor.'],
          ['La alegría de volver al campo', 'El campo también muestra pérdida.']),
      ],
      revisit:
        'De afuera adentro: patria, campo, casa, báculo, espada → muerte. Dos lecturas: España y la vejez. Símbolos, enumeración, hipérbaton. Memento mori sin carpe diem.',
    },
    {
      id: 'Sor Juana',
      ced: '1.C.i, 2.B, 2.E',
      title: '“Hombres necios que acusáis”',
      minutes: 8,
      summary:
        'Sor Juana acusa a los hombres de culpar a las mujeres por lo que ellos mismos causan. Usa la lógica, la antítesis y la paradoja para mostrar una doble moral.',
      body: String.raw`### La autora
**Sor Juana Inés de la Cruz** vivió en la **Nueva España** (México). Era monja, poeta y estudiosa. Entrar en un convento le permitió leer y escribir en una sociedad que limitaba la educación de las mujeres.

### La tesis
> Hombres necios que acusáis  
> a la mujer, sin razón,  
> sin ver que sois la ocasión  
> de lo mismo que culpáis;

(*Foolish men who accuse women without reason, without seeing that you cause the very thing you blame.*)

### El argumento
1. Los hombres **insisten** hasta que la mujer cede. Después la llaman **liviana** (*loose*).
2. Si ella no cede, la llaman **ingrata** y cruel. **Haga lo que haga**, ella pierde.
3. Son como el niño que hace un monstruo, "el coco", y luego le tiene miedo.
4. Son como quien **empaña el espejo** (*fogs the mirror*) y se queja de que no está claro.
5. Quieren a **Thais**, una cortesana, para conquistarla, y a **Lucrecia**, una romana virtuosa, para tenerla.
6. ¿Quién tiene más culpa?

> la que peca por la paga  
> o el que paga por pecar?

### La conclusión
Los hombres tienen la culpa mayor. En su insistencia se juntan **"diablo, carne y mundo"**, los tres enemigos del alma. Sor Juana usa el lenguaje de la Iglesia contra ellos.

### La forma
Son **redondillas**: estrofas de cuatro versos **octosílabos** con rima consonante **abba**. El verso corto parece ligero, y así el ataque llega con más fuerza.

### Términos literarios
| Término | En el poema |
|---|---|
| **Paradoja** | Culpan a la mujer de lo que ellos provocan |
| **Antítesis** | ingrata / liviana; cruel / fácil |
| **Retruécano** | "peca por la paga / paga por pecar" |
| **Aliteración** | La repetición de la **p** en esos versos |
| **Imagen** | El espejo empañado |
| **Tono** | Irónico, indignado y muy lógico |

Un **retruécano** (*chiasmus with a twist*) repite las mismas palabras en orden inverso, y el sentido cambia.

### Tema: el sistema patriarcal
El poema denuncia una **doble moral**: una regla para los hombres y otra para las mujeres. Compáralo con *El burlador de Sevilla*, donde un hombre engaña y las mujeres pierden la honra.`,
      blocks: [
        verse('necios'),
        sort('¿Qué recurso es?', ['Antítesis', 'Retruécano', 'Metáfora'],
          ['“si no os admite, es ingrata, / y si os admite, es liviana”', 'Antítesis', 'Opone dos acusaciones contrarias.'],
          ['“la que peca por la paga / o el que paga por pecar”', 'Retruécano', 'Las palabras se repiten en orden inverso.'],
          ['“él mismo empaña el espejo / y siente que no esté claro”', 'Metáfora', 'El espejo representa la honra de la mujer.'],
          ['“a una culpáis por cruel / y a otra por fácil culpáis”', 'Antítesis', 'Cruel y fácil son opuestos.']),
      ],
      precheck: ask('¿A quién habla la voz del poema?',
        ['A los hombres que critican a las mujeres', 'Los llama “necios”. (Foolish.)'],
        ['A una joven hermosa', 'Eso ocurre en los sonetos de Garcilaso y Góngora.'],
        ['Al rey de España', 'El poema no se dirige a un rey.'],
        ['A las monjas del convento', 'La voz defiende a las mujeres, pero habla a los hombres.']),
      checkpoints: [
        ask('¿Qué demuestra la imagen del espejo?',
          ['Los hombres dañan algo y después se quejan del daño.', 'Empañan el espejo y quieren verlo claro.'],
          ['Las mujeres son vanidosas.', 'El poema las defiende.'],
          ['La belleza dura para siempre.', 'Ese no es el tema de la estrofa.'],
          ['El hombre se arrepiente.', 'La voz critica que no reconozca su culpa.']),
        ask('¿Por qué es eficaz el final con “diablo, carne y mundo”?',
          ['Usa una idea religiosa conocida para acusar a los hombres.', 'Son los tres enemigos del alma, y ella los pone en ellos.'],
          ['Pide perdón por el poema.', 'La conclusión es una acusación.'],
          ['Cambia el tema a la geografía.', '“Mundo” tiene aquí un sentido religioso.'],
          ['Dice que las mujeres son el demonio.', 'La acusación va contra los hombres.']),
      ],
      revisit:
        'Tesis: los hombres causan lo que culpan. Doble moral: ingrata o liviana. Thais y Lucrecia, el coco, el espejo. Redondillas octosílabas abba. Paradoja, antítesis, retruécano, aliteración.',
    },
    {
      id: 'Quijote I',
      ced: '1.C.iii–iv, 2.C, 3.B',
      title: 'Don Quijote, primera parte, capítulos 1–5',
      minutes: 9,
      summary:
        'Un hidalgo lee tantos libros de caballerías que decide ser caballero andante. Se inventa un nombre, un caballo y una dama, y sale al mundo. El mundo no coopera.',
      body: String.raw`### La obra
**Miguel de Cervantes** publicó la primera parte en **1605** y la segunda en **1615**. Es una **parodia** de los libros de caballerías, como *Amadís de Gaula*: imita sus aventuras y su lenguaje para reírse de ellos.

### Capítulo 1: un hidalgo se transforma
> En un lugar de la Mancha, de cuyo nombre no quiero acordarme...

El narrador elige qué contar desde la primera frase. Ya sabemos que no es del todo **fidedigno**.

Un **hidalgo** pobre de unos cincuenta años vende tierras para comprar libros. De tanto leer y tan poco dormir, "se le secó el celebro" (cerebro). Entonces decide ser **caballero andante** y pone nombres a su nuevo mundo:

| Realidad | Nombre nuevo |
|---|---|
| Un hidalgo de aldea | **Don Quijote de la Mancha** |
| Un caballo flaco | **Rocinante** |
| Una labradora, **Aldonza Lorenzo** | **Dulcinea del Toboso** |

Poner nombre es **crear**. Este es el tema de *la construcción de la realidad*.

### Capítulos 2 y 3: la venta
- Llega a una **venta** (*inn*) y ve un **castillo**. Dos prostitutas le parecen damas nobles.
- Vela sus armas junto a un pozo y golpea a unos arrieros que las mueven.
- El **ventero** (*innkeeper*) lo "arma caballero" en una ceremonia falsa, para que se vaya pronto. Finge leer una oración en el libro donde anota la paja y la cebada.

### Capítulo 4: hacer el bien sale mal
- Salva a **Andrés**, un muchacho al que su amo azota. En cuanto don Quijote se va, el amo lo azota **más fuerte**.
- Exige a unos mercaderes que digan que Dulcinea es la más hermosa **sin haberla visto**. Rocinante cae, y un mozo golpea a don Quijote.

La idea es noble y el resultado es malo. Ahí está la **ironía**.

### Capítulo 5: "Yo sé quién soy"
Un vecino, **Pedro Alonso**, lo encuentra en el suelo y lo lleva a casa. Le dice que es el señor Quijana. Él contesta:

> Yo sé quién soy, y sé que puedo ser...

y nombra a los héroes de sus libros. ¿Es locura, o es la **libertad** de elegir quién ser? Cervantes no lo resuelve.

### Términos literarios
**Parodia, sátira, hipérbole, héroe y antihéroe, intertextualidad.** Don Quijote es las dos cosas: tiene valor y justicia, como un héroe, y siempre fracasa, como un antihéroe.`,
      blocks: [
        sort('¿Qué ve don Quijote y qué hay de verdad?', ['Lo que ve don Quijote', 'La realidad'],
          ['Un castillo', 'Lo que ve don Quijote', 'Es una venta junto al camino.'],
          ['Una labradora llamada Aldonza Lorenzo', 'La realidad', 'Él la llama Dulcinea.'],
          ['Dos damas nobles', 'Lo que ve don Quijote', 'Son dos prostitutas en la puerta.'],
          ['Un libro de cuentas de paja y cebada', 'La realidad', 'El ventero finge leer una oración.'],
          ['La princesa más hermosa del mundo', 'Lo que ve don Quijote', 'Nunca habla con ella en estos capítulos.']),
      ],
      precheck: ask('¿Por qué pierde el juicio el hidalgo?',
        ['Lee demasiados libros de caballerías y duerme poco.', 'El narrador dice que se le secó el cerebro.'],
        ['Se cae de un caballo.', 'Las caídas llegan después.'],
        ['Dulcinea lo rechaza.', 'Ella casi no sabe que él existe.'],
        ['El rey lo castiga.', 'Ningún rey interviene.']),
      checkpoints: [
        ask('¿Qué muestra el episodio de Andrés?',
          ['Una buena intención puede causar más daño.', 'El amo lo azota más cuando don Quijote se va.'],
          ['Don Quijote disfruta con el dolor.', 'Quiere hacer justicia.'],
          ['Los amos cumplen siempre su palabra.', 'Este no la cumple.'],
          ['Andrés era un gigante.', 'Es un muchacho.']),
        ask('¿Por qué es una parodia la ceremonia de la venta?',
          ['Imita un rito noble con personas y objetos vulgares.', 'Un ventero y un libro de cuentas hacen de señor y de libro sagrado.'],
          ['Es una ceremonia real del ejército.', 'El ventero la inventa.'],
          ['No contiene ninguna referencia a otros libros.', 'La parodia necesita un modelo, y aquí son los libros de caballerías.'],
          ['Termina con la muerte del ventero.', 'Nadie muere.']),
      ],
      revisit:
        'Parodia de los libros de caballerías. Nombres: don Quijote, Rocinante, Dulcinea (Aldonza). Venta = castillo. Andrés sale peor. “Yo sé quién soy”. Construcción de la realidad, héroe y antihéroe.',
    },
    {
      id: 'Quijote II',
      ced: '1.C.iv–v, 2.C, 3.B',
      title: 'Don Quijote: capítulos 8 y 9, y el final (II, 74)',
      minutes: 9,
      summary:
        'Los molinos enseñan cómo choca la imaginación con la realidad. El capítulo 9 juega con quién cuenta la historia. Al final, don Quijote recupera el juicio y muere como Alonso Quijano.',
      body: String.raw`### Capítulo 8: los molinos de viento
Ahora lo acompaña **Sancho Panza**, un labrador que quiere gobernar una **ínsula** (*island*).

> —¿Qué gigantes? —dijo Sancho Panza.

Don Quijote ve gigantes, y Sancho ve **molinos** (*windmills*). Ataca, y el aspa rompe su lanza. ¿Cómo lo explica? Un **mago enemigo** convirtió a los gigantes en molinos.

Esa explicación es perfecta, porque **nada puede probar que está equivocado**.

| | Don Quijote | Sancho |
|---|---|---|
| **Mira con** | Los libros | Los sentidos |
| **Quiere** | Fama y justicia | Comida y una ínsula |
| **Habla con** | Palabras antiguas y cultas | Refranes y lengua popular |

Después lucha contra un **vizcaíno** (*a Basque*). Justo cuando los dos tienen la espada en alto, el texto **se detiene**. El narrador dice que no encontró más papeles.

### Capítulo 9: ¿quién cuenta esto?
El narrador compra unos cuadernos en árabe en el **Alcaná de Toledo**, un mercado. Son la historia de don Quijote, escrita por **Cide Hamete Benengeli**, un historiador árabe. Un **morisco** se la traduce.

Entonces hay muchas capas:

1. Cide Hamete **escribe**.
2. El morisco **traduce**.
3. El narrador **edita** y comenta.
4. Cervantes **inventa** a los tres.

Esto es **metaficción**: una ficción que habla de cómo se hace la ficción. Y el narrador nos avisa, con burla, de que el autor árabe puede mentir. ¿A quién creemos?

### Segunda parte, capítulo 74
Don Quijote vuelve a casa vencido y enferma. Despierta y dice que ha recuperado la razón:

> yo fui loco, y ya soy cuerdo; fui don Quijote de la Mancha, y soy agora, como he dicho, Alonso Quijano el Bueno.

- Rechaza los libros de caballerías y hace **testamento**. Su sobrina perderá la herencia si se casa con un lector de esos libros.
- **Sancho llora** y le pide que no se muera. Le propone salir al campo, y habla de Dulcinea desencantada.

Se han cambiado los papeles: ahora **Sancho** defiende el sueño. Los críticos hablan de la **quijotización** de Sancho y la **sanchificación** de don Quijote.

### Para el ensayo
¿Es un final feliz? Gana la razón y pierde la vida. Relaciónalo con el **desengaño** del Barroco.

**Comparar con:** *Niebla* (Unamuno), "La noche boca arriba" (Cortázar) y los grabados de Gustave Doré.`,
      blocks: [
        sort('¿De quién es esta mirada?', ['Don Quijote', 'Sancho'],
          ['Son gigantes de brazos largos', 'Don Quijote', 'Quiere luchar contra ellos.'],
          ['Son molinos, y los brazos son aspas', 'Sancho', 'Explica cómo funcionan.'],
          ['Un mago cambió las cosas para quitarme la gloria', 'Don Quijote', 'Así protege su versión.'],
          ['Quiero gobernar una ínsula', 'Sancho', 'Es el premio que espera.'],
          ['En el capítulo 74: no se muera, vamos al campo', 'Sancho', 'Ahora él defiende el sueño.'],
          ['En el capítulo 74: ya soy cuerdo', 'Don Quijote', 'Vuelve a ser Alonso Quijano.']),
      ],
      precheck: ask('¿Quién es Cide Hamete Benengeli?',
        ['El historiador árabe ficticio que escribe la historia', 'Cervantes lo inventa como autor dentro de la novela.'],
        ['El escudero de don Quijote', 'Ese es Sancho Panza.'],
        ['El verdadero autor de la novela', 'El autor real es Cervantes.'],
        ['El dueño de los molinos', 'Los molinos no tienen dueño en la escena.']),
      checkpoints: [
        ask('¿Por qué es metaficción el capítulo 9?',
          ['Cuenta cómo se encontró y se tradujo la propia historia.', 'La novela habla de su propia creación.'],
          ['Tiene muchos personajes.', 'Eso ocurre en casi todas las novelas.'],
          ['Describe una batalla.', 'La batalla no lo hace metaficción.'],
          ['Está escrito en verso.', 'Está en prosa.']),
        ask('¿Cómo ha cambiado Sancho al final?',
          ['Ahora pide seguir con las aventuras que antes dudaba.', 'La imaginación de su amo lo ha transformado.'],
          ['Se alegra de volver a casa solo.', 'Llora por su amo.'],
          ['Se convierte en gigante.', 'Los gigantes solo existen en la imaginación.'],
          ['Quema el testamento.', 'No hace eso.']),
      ],
      revisit:
        'Molinos: libros contra sentidos; el mago lo explica todo. Cap. 9: Cide Hamete, morisco, narrador = metaficción. II, 74: cuerdo, Alonso Quijano, testamento, muerte. Sancho se quijotiza.',
    },
    {
      id: 'Burlador I',
      ced: '1.A, 1.C.iii, 2.B',
      title: 'El burlador de Sevilla: la trama y las burlas',
      minutes: 8,
      summary:
        'Don Juan Tenorio engaña a cuatro mujeres con disfraces y promesas falsas. Mata al padre de una de ellas. Su familia y el rey tardan en castigarlo.',
      body: String.raw`### La obra
*El burlador de Sevilla y convidado de piedra* se atribuye a **Tirso de Molina**, un fraile. Se imprimió hacia **1630**. Creó el mito de **don Juan**.

- **Burlador:** el que engaña y se ríe de otros. (*Trickster, seducer.*)
- **Convidado de piedra:** un invitado de piedra, la estatua del acto III.

### Empieza *in medias res*
La obra abre en el palacio de **Nápoles**, de noche. La duquesa **Isabela** cree que está con su prometido, el duque **Octavio**. Quiere encender una luz:

> —¿Quién eres, hombre?  
> —¿Quién soy? Un hombre sin nombre.

### Las cuatro burlas
| Mujer | Clase social | El engaño |
|---|---|---|
| **Isabela** | Duquesa | Finge ser el duque Octavio |
| **Tisbea** | Pescadora | Le promete matrimonio |
| **Doña Ana** | Noble | Se pone la capa del marqués de la **Mota** |
| **Aminta** | Labradora | Interrumpe su boda y le jura casarse |

Hay un patrón: con las **nobles** usa un **disfraz**, y con las **pobres** usa una **promesa** y su clase social.

### Tisbea
Se burlaba de los hombres que la querían. Don Juan llega medio muerto de un naufragio, ella lo cuida y él la engaña. Ella grita:

> ¡Fuego, fuego, que me quemo,  
> que mi cabaña se abrasa!

El **fuego** es la cabaña, la pasión y la vergüenza. También anuncia el final de don Juan.

### Doña Ana
Ella descubre el engaño y grita. Sale su padre, **don Gonzalo de Ulloa**, el comendador. Don Juan lo **mata**. Culpan al marqués de la Mota.

### ¿Quién más tiene la culpa?
- Su tío, **don Pedro**, lo deja escapar en Nápoles.
- El **rey** quiere arreglarlo todo con matrimonios, porque el padre de don Juan, **don Diego**, es su favorito.

La obra critica **el poder** que protege a los suyos.

### Catalinón
Es el criado y el **gracioso** (*comic servant*). Hace reír, tiene miedo y dice la verdad: avisa a su amo del castigo.`,
      blocks: [
        order('Ordena la trama', 'toca los sucesos en el orden de la obra', 'Isabela descubre que no es Octavio', 'Tisbea salva a don Juan del mar', 'Don Juan mata a don Gonzalo', 'Don Juan interrumpe la boda de Aminta', 'Don Juan invita a cenar a la estatua', 'La estatua le toma la mano'),
        sort('¿Cómo engaña don Juan a cada mujer?', ['Con un disfraz', 'Con una promesa de matrimonio'],
          ['A Isabela', 'Con un disfraz', 'Finge ser el duque Octavio.'],
          ['A Tisbea', 'Con una promesa de matrimonio', 'Ella le da refugio.'],
          ['A doña Ana', 'Con un disfraz', 'Lleva la capa del marqués de la Mota.'],
          ['A Aminta', 'Con una promesa de matrimonio', 'Jura en falso el día de la boda de ella.']),
      ],
      precheck: ask('¿Qué significa “burlador”?',
        ['Un hombre que engaña y se ríe de sus víctimas', 'Don Juan lo dice con orgullo.'],
        ['Un hombre que construye estatuas', 'La estatua es de don Gonzalo.'],
        ['Un criado gracioso', 'Ese es Catalinón.'],
        ['Un marqués de Sevilla', 'El marqués es Mota.']),
      checkpoints: [
        ask('¿Por qué don Juan promete matrimonio a Tisbea y a Aminta?',
          ['Son de clase baja, y casarse con un noble parece una oportunidad.', 'Usa su posición social como parte del engaño.'],
          ['Quiere vivir en el campo.', 'Se va enseguida.'],
          ['El rey se lo ordena.', 'El rey no sabe lo que hace en esos momentos.'],
          ['Está enamorado de las dos.', 'Su mayor gusto es burlar.']),
        ask('¿Qué crítica social hace la obra?',
          ['La familia y el rey protegen a un noble que hace daño.', 'La justicia humana llega tarde.'],
          ['Los pescadores tienen demasiado poder.', 'Tisbea no tiene poder ante él.'],
          ['Las mujeres son las únicas culpables.', 'La obra castiga a don Juan.'],
          ['La Iglesia no debe castigar a nadie.', 'El castigo divino es el centro del final.']),
      ],
      revisit:
        'Isabela (disfraz), Tisbea (promesa), doña Ana (capa de Mota; muere don Gonzalo), Aminta (promesa). In medias res en Nápoles. Fuego. El rey, don Diego y don Pedro lo protegen. Catalinón avisa.',
    },
    {
      id: 'Burlador II',
      ced: '1.C, 1.E, 2.B, 5.B',
      title: 'El burlador de Sevilla: “¡Qué largo me lo fiáis!”',
      minutes: 8,
      summary:
        'Don Juan cree que tendrá tiempo para arrepentirse. La estatua de don Gonzalo le demuestra que no. La obra une el machismo, el tiempo y la justicia divina.',
      body: String.raw`### La frase que se repite
Cuando alguien le avisa del castigo, don Juan responde:

> ¡Qué largo me lo fiáis!

*Fiar* es vender a crédito. La idea es: *me das mucho tiempo para pagar*. (*That bill isn't due for a long time.*) Funciona como un **estribillo**.

Esa confianza es su **falla trágica**: cree que siempre habrá tiempo para arrepentirse. Es un *carpe diem* sin *memento mori*.

### El convidado de piedra
1. Don Juan ve la **estatua** de don Gonzalo en su tumba, le tira de la barba y la **invita a cenar**.
2. La estatua **viene**. Al irse, lo invita a cenar en su capilla.
3. Don Juan va, para demostrar que no tiene miedo. Comen uñas, y unas voces cantan que el plazo es breve.
4. La estatua le pide la mano, y don Juan siente que **se abrasa**.
5. Pide un confesor. Ya es tarde.

> Ésta es justicia de Dios,  
> quien tal hace, que tal pague.

Él había dado **la mano** para prometer matrimonio en falso. Ahora muere **de la mano**. Y él, que quemó a otros con el deseo, muere en el **fuego**. Esto es **ironía** y también justicia.

### Términos teatrales
| Término | Qué es | En la obra |
|---|---|---|
| **Acotación** | Instrucción del autor | "Sale el REY... con una vela" |
| **Aparte** | El personaje habla solo para el público | "¡Qué mal conoces / al burlador de Sevilla!" |
| **Monólogo** | Un personaje habla largo rato | Tisbea en la playa |
| **Diálogo** | Dos o más personajes hablan | Don Juan y Catalinón |
| **Escenario** | El lugar de la acción | Nápoles, Tarragona, Sevilla, Dos Hermanas |
| **Polimetría** | Mezcla de estrofas distintas | **Romance** y **redondilla**, entre otras |

### El final
Muerto don Juan, el rey casa a las parejas. El **orden social** vuelve. Pero lo devolvió **Dios**, no el rey.

### Escribe la tesis
**Pregunta:** ¿Cómo presenta la obra la construcción del género?

- **Débil:** "Don Juan es machista."
- **Fuerte:** "La obra presenta un sistema en el que el hombre gana fama con el engaño y la mujer pierde la honra, y solo la justicia divina rompe esa desigualdad."

Después, une cada recurso con la idea: el **aparte** hace cómplice al público, y el **estribillo** anuncia la caída.

**Comparar con:** "Hombres necios" (Sor Juana), el Soneto CLXVI (Góngora) y *Don Juan Tenorio* (Zorrilla).`,
      blocks: [
        verse('fiais'),
        sort('¿Qué término teatral es?', ['Acotación', 'Aparte', 'Estribillo', 'In medias res'],
          ['“Sale TISBEA, pescadora, con una caña de pescar en la mano”', 'Acotación', 'Es una instrucción para la escena.'],
          ['“¡Qué largo me lo fiáis!”, una y otra vez', 'Estribillo', 'Se repite cada vez que alguien le avisa.'],
          ['“(¡Qué mal conoces / al burlador de Sevilla!)”', 'Aparte', 'Aminta no lo oye, pero el público sí.'],
          ['La obra empieza cuando Isabela ya está con un desconocido', 'In medias res', 'La acción ya está en marcha.']),
      ],
      precheck: ask('¿Qué quiere decir don Juan con “¡Qué largo me lo fiáis!”?',
        ['Que falta mucho tiempo para el castigo', 'Piensa que podrá arrepentirse después.'],
        ['Que la cena dura demasiado', 'No habla de la cena.'],
        ['Que confía mucho en sus amigos', 'Aquí “fiar” es dar tiempo para pagar.'],
        ['Que la carta es muy larga', 'No se refiere a una carta.']),
      checkpoints: [
        ask('¿Por qué es irónico que la estatua le pida la mano?',
          ['Don Juan daba la mano para hacer promesas falsas.', 'El mismo gesto le trae la muerte.'],
          ['Las estatuas suelen ser amables.', 'No explica la relación con el resto de la obra.'],
          ['Don Juan no tiene manos.', 'Sí las tiene.'],
          ['Es una costumbre de los pescadores.', 'El gesto se repite con Isabela, Aminta y otros.']),
        ask('¿Cuál es la mejor tesis para comparar esta obra con “Hombres necios”?',
          ['Las dos denuncian una doble moral, pero Sor Juana la ataca con la lógica y Tirso con un castigo ejemplar.', 'Señala una semejanza, una diferencia y los medios de cada autor.'],
          ['Las dos obras son del siglo XVII.', 'Es un dato, no una tesis.'],
          ['Sor Juana escribe mejor que Tirso.', 'Es una opinión sin análisis literario.'],
          ['En las dos obras hay hombres y mujeres.', 'Es verdad, pero no dice nada específico.']),
      ],
      revisit:
        '“¡Qué largo me lo fiáis!” = estribillo y falla trágica. Estatua: invitación, cena, mano, fuego, sin confesión. Acotación, aparte, monólogo, polimetría (romance, redondilla). Dios castiga lo que el rey tolera.',
    },
  ],
};

export default pack;
