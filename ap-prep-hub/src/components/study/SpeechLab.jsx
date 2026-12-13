import React, { useState } from 'react';

/**
 * Free speech lab (AP U.S. Government Unit 3, topics 3.3 and 3.7).
 *
 * The student sets up a speech case: who is limiting the speech, what was
 * said, and how it is limited, plus the facts that matter for that kind of
 * speech (is the call to break the law immediate, does it disrupt school,
 * which era's test the Court uses). The verdict names the rule and the case
 * behind it, and says how the First Amendment reaches that government at all.
 * Written from the CED (EK 3.3.A.1–2, EK 3.7.A.1); no McCreary MicroSim covers it.
 */

export const ACTORS = {
  congress: 'Congress (a federal law)',
  state: 'A state law',
  school: 'A public school',
  employer: 'A private employer',
};

export const SPEECH = {
  criticism: 'Protesting a war or the government',
  advocacy: 'Urging people to break the law',
  defamation: 'A false claim that harms someone',
};

export const LIMITS = {
  message: 'Punished for its message',
  tpm: 'Time, place and noise rules',
};

const REACH = {
  congress: 'The First Amendment limits Congress directly.',
  state: 'The First Amendment reaches the states through the Fourteenth Amendment\'s due process clause (selective incorporation; speech since Gitlow v. New York, 1925).',
  school: 'A public school is part of state government, so the First Amendment reaches it through the Fourteenth Amendment.',
};

/**
 * @returns {{verdict: 'protected'|'allowed'|'unprotected'|'none', headline: string, rule: string, reach: string|null}}
 */
export function speechRuling({ actor, speech, limit, immediate = false, disrupt = false, test = 'today' }) {
  const reach = REACH[actor] || null;
  const out = (verdict, headline, rule) => ({ verdict, headline, rule, reach });
  if (actor === 'employer') {
    return {
      verdict: 'none',
      headline: 'Not a First Amendment question',
      rule: 'Civil liberties limit government. A private employer can discipline workers for speech unless some other law protects them.',
      reach: null,
    };
  }
  if (limit === 'tpm') {
    return out('allowed', 'The limit is allowed',
      'Time, place and manner rules (no amplified sound after 10 p.m., permits for a march) are allowed when they treat every message the same and leave other ways to be heard.');
  }
  if (speech === 'defamation') {
    return out('unprotected', 'Not protected',
      'Defamation (libel if written, slander if spoken) is not protected, so the person harmed can sue. A public official must also show the speaker knew the claim was false or recklessly ignored the truth (New York Times v. Sullivan, 1964).');
  }
  if (actor === 'school' && disrupt) {
    return out('allowed', 'The school may limit it',
      'Tinker v. Des Moines (1969): schools may limit student speech that substantially disrupts school. Without that disruption, it is protected.');
  }
  if (speech === 'advocacy') {
    if (immediate) {
      return out('unprotected', 'Not protected',
        'Speech meant and likely to produce imminent lawless action is unprotected under both tests: it is a clear and present danger (Schenck, 1919) and meets today\'s narrower test (Brandenburg v. Ohio, 1969).');
    }
    return test === 'schenck'
      ? out('unprotected', 'Not protected (under the 1919 test)',
        'Schenck v. United States (1919): leaflets urging men to resist the wartime draft created a "clear and present danger," so they could be punished. Switch to today\'s test to see how the Court has narrowed this.')
      : out('protected', 'Protected',
        'Today, arguing that people should break a law someday is protected. Only speech meant and likely to cause imminent lawless action can be punished (Brandenburg v. Ohio, 1969, refining Schenck).');
  }
  return actor === 'school'
    ? out('protected', 'Protected',
      'Tinker v. Des Moines (1969): students wearing black armbands to protest the Vietnam War was protected symbolic speech because it did not substantially disrupt school.')
    : out('protected', 'Protected',
      'Political speech is at the core of the First Amendment, including symbolic speech such as wearing an armband. The government cannot punish it for its message.');
}

const TONE = {
  protected: 'border-success-500/50 bg-success-900/30 text-success-400',
  allowed: 'border-warning-500/50 bg-warning-900/30 text-warning-400',
  unprotected: 'border-error-500/50 bg-error-900/30 text-error-400',
  none: 'border-border-strong bg-base-800 text-content-secondary',
};

function Choice({ label, options, value, onChange, cols = 'grid-cols-2' }) {
  return (
    <fieldset className="mb-3">
      <legend className="text-body-sm text-content-muted mb-1.5">{label}</legend>
      <div className={`grid ${cols} gap-2`}>
        {Object.entries(options).map(([id, text]) => (
          <button key={id} type="button" onClick={() => onChange(id)} aria-pressed={value === id}
            className={`px-3 py-2 rounded-md text-body-sm text-left border ${value === id ? 'border-primary-500 text-content-primary bg-base-800' : 'border-border-strong text-content-secondary hover:border-primary-500'}`}>
            {text}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

function Check({ label, checked, onChange }) {
  return (
    <label className="flex items-start gap-2 text-body-sm text-content-secondary mb-2 cursor-pointer">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 accent-primary-500" />
      <span>{label}</span>
    </label>
  );
}

export default function SpeechLab() {
  const [actor, setActor] = useState('state');
  const [speech, setSpeech] = useState('criticism');
  const [limit, setLimit] = useState('message');
  const [immediate, setImmediate] = useState(false);
  const [disrupt, setDisrupt] = useState(false);
  const [test, setTest] = useState('today');
  const r = speechRuling({ actor, speech, limit, immediate, disrupt, test });

  return (
    <div className="my-5 p-4 rounded-lg border border-border-strong bg-base-850">
      <p className="text-label text-content-muted uppercase tracking-wide mb-3">Simulation · is this speech protected?</p>
      <Choice label="Who is limiting the speech?" options={ACTORS} value={actor} onChange={setActor} />
      <Choice label="What was said?" options={SPEECH} value={speech} onChange={setSpeech} cols="grid-cols-1 sm:grid-cols-3" />
      <Choice label="How is it limited?" options={LIMITS} value={limit} onChange={setLimit} />
      {actor === 'school' && limit === 'message' && (
        <Check label="It substantially disrupts classes" checked={disrupt} onChange={setDisrupt} />
      )}
      {speech === 'advocacy' && limit === 'message' && actor !== 'employer' && (
        <>
          <Check label="It urges lawless action right now, and it is likely to happen" checked={immediate} onChange={setImmediate} />
          <Choice label="Which test does the Court use?" options={{ schenck: 'Schenck (1919)', today: 'Today' }} value={test} onChange={setTest} />
        </>
      )}
      <div className={`rounded-md border p-3 ${TONE[r.verdict]}`} aria-live="polite">
        <p className="font-semibold mb-1">{r.headline}</p>
        <p className="text-body-sm text-content-primary">{r.rule}</p>
        {r.reach && <p className="text-body-sm text-content-secondary mt-2">{r.reach}</p>}
      </div>
      <p className="text-caption text-content-muted mt-2">Simplified: real cases turn on more facts than these.</p>
    </div>
  );
}
