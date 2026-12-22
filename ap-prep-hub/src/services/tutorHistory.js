/**
 * What the tutor is sent about earlier turns of a chat. Pure (no firebase, no
 * React). A practice set is saved with only its first question as `content`,
 * and attachments are saved without their data, so both used to be missing
 * from the next question and the tutor made up what it couldn't see.
 */

export const HISTORY_MESSAGES = 12;
const OLD_ANSWER_CHARS = 1500; // answers older than the last two exchanges

const letter = (i) => String.fromCharCode(65 + i);

/** A practice set as the student sees it: every choice, the key, their picks. */
export function describeSet(mcqs, picks = {}) {
  const questions = mcqs.map((q, i) => {
    const pick = picks[i];
    const result = pick === undefined ? 'The student has not answered this one yet.'
      : `The student picked ${letter(pick)} (${pick === q.correctIndex ? 'correct' : 'wrong'}).`;
    return `Question ${i + 1}: ${q.question}\n${q.choices.map((c, j) => `${letter(j)}. ${c}`).join('\n')}\nCorrect answer: ${letter(q.correctIndex)}. ${result}`;
  });
  return `[Practice set of ${mcqs.length} shown to the student as cards, with these letters. Don't give away the answer to one they haven't answered unless they ask.]\n${questions.join('\n\n')}`;
}

/** Gemini parts for one attached file. */
export function fileParts(file) {
  if (file.content) {
    const cut = file.cutShort ? ` (${file.cutShort} Tell the student if their question needs the rest.)` : '';
    return [{ text: `[Attached file: ${file.name}]${cut}\n${file.content}` }];
  }
  // Images, and PDFs with no text in them (scans), which Gemini reads itself.
  if (file.data) {
    return [
      { inline_data: { mime_type: file.mimeType || file.type || 'image/png', data: file.data } },
      { text: `[Attached file: ${file.name}]` },
    ];
  }
  return [{ text: `[The student attached ${file.name} here, but you can no longer open it. If the question needs it, say so and ask them to attach it again. Never guess what it says.]` }];
}

/**
 * Earlier messages as Gemini `contents`. `files` maps a file id to the file
 * with its data (kept in memory for this visit), `picksFor` gives the choices
 * picked in a set. Only the newest attachment message is sent in full again.
 */
export function historyContents(messages, { files = new Map(), picksFor = () => ({}), clean = (s) => s } = {}) {
  const isSet = (m) => m.responseType === 'mcq' && (m.mcqs || m.mcq);
  const lastSet = messages.filter(isSet).pop();
  const lastFiles = messages.filter((m) => m.files?.length).pop();
  let recent = messages.slice(-HISTORY_MESSAGES);
  // The set they're working through stays, however long they talk about it.
  if (lastSet && !recent.includes(lastSet)) recent = [lastSet, ...recent];

  let reusedFiles = false;
  const contents = recent.map((m, i) => {
    if (isSet(m)) {
      const mcqs = m.mcqs || [m.mcq];
      return {
        role: 'model',
        parts: [{
          text: m === lastSet ? [m.intro, describeSet(mcqs, picksFor(m.id))].filter(Boolean).join('\n\n')
            : `[Earlier practice set: ${mcqs.map((q) => String(q.question).slice(0, 100)).join(' | ')}]`,
        }],
      };
    }
    let text = m.type === 'user' ? clean(m.content) : String(m.content || '');
    if (m.type === 'ai' && i < recent.length - 4 && text.length > OLD_ANSWER_CHARS) {
      text = `${text.slice(0, OLD_ANSWER_CHARS)}... [cut for length]`;
    }
    const parts = [{ text }];
    (m.files || []).forEach((f) => {
      const full = m === lastFiles ? files.get(f.id) : null;
      if (full) reusedFiles = true;
      parts.push(...(m === lastFiles ? fileParts(full || { name: f.name }) : [{ text: `[Attached earlier: ${f.name}]` }]));
    });
    return { role: m.type === 'user' ? 'user' : 'model', parts };
  });
  return { contents, reusedFiles };
}
