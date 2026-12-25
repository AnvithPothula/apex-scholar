import React, { useRef } from 'react';
import RateForm from './RateForm';
import { buildSimFeedback, readSim, SIM_REASONS } from '../../utils/feedback';
import { sendFeedback } from '../../services/feedbackSender';

/**
 * Wraps anything interactive (a study-pack sim, a lab in a chat, a graph or
 * figure the tutor made) and puts "Rate this simulation" under it. The report
 * carries what the student was looking at: the slider and button settings and
 * the text on the card, plus the block itself when the tutor wrote it.
 */
export default function SimFeedback({ id, thing = 'simulation', spec, children }) {
  const box = useRef(null);
  const onSend = async ({ device, ...form }) => {
    const topic = box.current?.closest('section[id^="topic-"]')?.id.slice(6) || null;
    const { payload, subject, body } = buildSimFeedback({ ...form, id, thing, spec, topic, device, ...readSim(box.current) });
    return sendFeedback(payload, { subject, body });
  };
  return (
    <div className="not-prose">
      <div ref={box}>{children}</div>
      <div className="-mt-3 mb-5 flex flex-wrap items-center gap-x-1 w-[36rem] max-w-full">
        <span className="text-xs text-content-muted">Rate this {thing}</span>
        <RateForm big thing={thing} downLabel={`Report a problem with this ${thing}`} reasons={SIM_REASONS} onSend={onSend}
          downPlaceholder="What did you expect to happen? (optional)" note={`Sends your note and this ${thing}'s current settings.`} />
      </div>
    </div>
  );
}
