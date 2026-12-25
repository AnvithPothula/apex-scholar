import React, { useState } from 'react';
import { Readout, SimCard, Slider } from './plot';

// Who knows the truth, scene by scene: dramatic irony in "San Manuel Bueno, mártir", "El hijo" (AP Spanish Literature
// Unit 5) and "La casa de Bernarda Alba" (Unit 6) (1.E, 1.F). Original to Apex; the scenes are told in our own words.
// Each track has one letter per scene: see STATES.
export const STATES = {
  N: { label: 'No lo sabe', color: 'bg-info-500' },
  S: { label: 'Sospecha', color: 'bg-warning-500' },
  K: { label: 'Lo sabe', color: 'bg-success-500' },
  D: { label: 'Duda de todo', color: 'bg-error-500' },
  V: { label: 'Vivo', color: 'bg-success-500' },
  T: { label: 'Miedo', color: 'bg-warning-500' },
  M: { label: 'Muerto', color: 'bg-error-500' },
  '-': { label: 'No está', color: 'bg-base-700' },
};
export const STORIES = {
  manuel: {
    title: '¿Quién sabe el secreto de don Manuel?',
    help: 'El secreto: el cura no puede creer en la vida eterna. (Slide through the scenes to see who knows it.)',
    scenes: [
      ['El Credo', 'Todo el pueblo reza a una voz. Al llegar a la vida eterna, don Manuel se calla. Ángela ya deja una pista para el lector.'],
      ['Ángela se confiesa', 'Ella siente que es él quien necesita consuelo. Nota una tristeza que no entiende.'],
      ['Lázaro vuelve', 'Llega de América sin fe. Después de oír al cura, piensa que es demasiado inteligente para creer todo lo que enseña.'],
      ['Paseos junto al lago', 'Don Manuel le confiesa la verdad a Lázaro. El lector todavía no lo ve: solo sabe que pasean.'],
      ['La comunión', 'Lázaro comulga delante de todos. El pueblo cree que se ha convertido, y don Manuel tiembla.'],
      ['Lázaro habla', 'Ese mismo día le cuenta todo a su hermana. Ángela y el lector lo saben a la vez.'],
      ['Muere don Manuel', 'Muere en la iglesia mientras el pueblo reza el Credo. Todos lo llaman santo.'],
      ['Muere Lázaro', 'Ángela queda sola con el secreto.'],
      ['Ángela escribe', 'Le oculta el secreto al obispo y lo escribe para nosotros. Pero ya no sabe qué vio y qué soñó.'],
    ],
    tracks: [['D. Manuel', 'KKKKKKK--'], ['Lázaro', '--SKKKKK-'], ['Ángela', 'NSSSSKKKD'], ['El pueblo', 'NNNNNNNNN'], ['El lector', 'SSSSSKKKD']],
    say: (n) => (n === 8 ? 'El pueblo nunca lo sabe. El lector sabe lo mismo que Ángela, y por eso también duda.' : ''),
  },
  hijo: {
    title: '¿Qué pasa y qué cree el padre?',
    help: 'Mueve el tiempo. Compara la realidad con lo que cree el padre. (Drag the time and compare the rows.)',
    scenes: [
      ['Por la mañana', 'El chico de trece años sale a cazar con su escopeta. El padre le pide que vuelva a la hora de almorzar.'],
      ['Las diez', 'Suena un disparo. El padre lo reconoce y piensa en dos palomas menos. En realidad, el hijo acaba de morir.'],
      ['Las doce', 'El hijo no ha vuelto. El padre se distrae con su trabajo.'],
      ['Las doce y media', 'El padre recuerda una bala y se da cuenta de que después del tiro no ha oído nada más. Sale a buscarlo.'],
      ['En el monte', 'No encuentra ningún rastro. Está seguro de que su hijo ha muerto al cruzar un alambrado.'],
      ['Casi las tres', 'De pronto el padre ve llegar a su hijo y lo abraza. El lector también respira.'],
      ['La vuelta', 'El padre camina feliz, con el brazo sobre los hombros del chico.'],
      ['La última línea', 'El narrador nos lo dice: el padre va solo. Su hijo está muerto desde las diez.'],
    ],
    tracks: [['La realidad', 'VMMMMMMM'], ['El padre', 'VVVTMVVV'], ['El lector', 'VVTTTVVM']],
    say: (n) => (n === 5 || n === 6 ? 'La primera vez, el lector cree la alucinación, porque el narrador no avisa.' : n === 7 ? 'Solo el padre sigue engañado.' : ''),
  },
  bernarda: {
    title: '¿Quién sabe lo de Adela y Pepe?',
    help: 'El secreto: Adela ama a Pepe el Romano, el novio de su hermana, y lo ve de noche. (Slide through the scenes to see who knows it.)',
    scenes: [
      ['El luto', 'Acto I. Bernarda vuelve del funeral y anuncia ocho años de luto. Las puertas se cierran.'],
      ['El vestido verde', 'Acto I. Adela se pone un vestido verde. Cuando oye que Pepe se casará con Angustias, su reacción es demasiado fuerte.'],
      ['La hora no coincide', 'Acto II. Angustias dice que Pepe se fue de su ventana a la una y media. Otras lo oyeron irse a las cuatro.'],
      ['La Poncia habla', 'Acto II. La criada le dice a Adela, a solas, que conoce su secreto. Le pide que espere.'],
      ['El retrato', 'Acto II. Desaparece el retrato de Pepe y lo tenía Martirio. La Poncia avisa a Bernarda, pero ella no quiere escuchar.'],
      ['La cena', 'Acto III. Angustias cuenta que Pepe está distraído. Bernarda cree que en su casa todo está en calma.'],
      ['El bastón', 'Acto III. Martirio descubre a su hermana y llama a la madre. Adela lo confiesa y rompe el bastón de Bernarda.'],
      ['El disparo', 'Acto III. Bernarda dispara y falla. Martirio deja creer a Adela que Pepe ha muerto, y Adela se encierra.'],
      ['¡Silencio!', 'Acto III. Adela se ha ahorcado. Bernarda ordena decir que su hija murió virgen y prohíbe llorar.'],
    ],
    tracks: [['Adela', 'KKKKKKKK-'], ['La Poncia', 'NNSKKKKKK'], ['Martirio', 'NSSSKKKKK'], ['Angustias', 'NNNNNSKKK'], ['Bernarda', 'NNNNNNKKK'], ['El pueblo', 'NNNNNNNNN'], ['El público', 'NSSKKKKKK']],
    say: (n) => (n === 4 || n === 5 ? 'El público sabe más que Bernarda: es ironía dramática.' : n === 8 ? 'Ella sabe la verdad y la tapa para que el pueblo no la sepa.' : ''),
  },
};
/** Scenes where two tracks disagree. Exported for tests. */
export const apart = (a, b) => [...a].flatMap((x, i) => (x === b[i] ? [] : [i]));

export default function VerdadLab({ preset }) {
  const story = STORIES[preset] || STORIES.manuel;
  const { scenes, tracks } = story;
  const [n, setN] = useState(0);
  const used = Object.keys(STATES).filter((s) => tracks.some(([, t]) => t.includes(s)));
  return (
    <SimCard title={story.title}>
      <p className="text-body-sm text-content-secondary">{story.help}</p>
      <Slider label={`Escena ${n + 1} de ${scenes.length}`} value={n} text={scenes[n][0]} min={0} max={scenes.length - 1} step={1} onChange={setN} />
      <div className="mt-3 space-y-2">
        {tracks.map(([who, t]) => (
          <div key={who} className="flex items-center gap-2">
            <span className="w-20 shrink-0 text-body-sm text-content-primary">{who}</span>
            <div className="flex flex-1 gap-1" role="img" aria-label={`${who}: ${STATES[t[n]].label}`}>
              {[...t].map((s, i) => <span key={i} className={`h-6 flex-1 rounded-sm ${STATES[s].color} ${i > n ? 'opacity-0' : ''} ${i === n ? 'ring-2 ring-content-primary' : ''}`} />)}
            </div>
          </div>
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-caption text-content-secondary">
        {used.map((s) => <li key={s} className="flex items-center gap-1.5"><span aria-hidden="true" className={`h-3 w-3 rounded-sm ${STATES[s].color}`} />{STATES[s].label}</li>)}
      </ul>
      <Readout rows={tracks.map(([who, t]) => [who, STATES[t[n]].label])}>
        <p aria-live="polite">{scenes[n][1]} {story.say(n)}</p>
      </Readout>
    </SimCard>
  );
}
