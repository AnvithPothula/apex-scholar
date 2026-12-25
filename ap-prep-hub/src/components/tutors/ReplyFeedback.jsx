import React from 'react';
import RateForm from '../feedback/RateForm';
import { buildChatFeedback, CHAT_REASONS } from '../../utils/feedback';
import { sendFeedback } from '../../services/feedbackSender';

/**
 * Thumbs up / down under a tutor reply. Sending saves the whole chat, the
 * rated reply and the note (netlify/functions/feedback) and emails a copy.
 */
export default function ReplyFeedback({ reply, messages, meta, user }) {
  const onSend = (form) => {
    const { payload, subject, body } = buildChatFeedback({ ...form, reply, messages, meta });
    return sendFeedback(payload, { subject, body, user });
  };
  return (
    <RateForm thing="answer" downLabel="Report a problem with this answer" reasons={CHAT_REASONS} onSend={onSend}
      downPlaceholder="What should it have said? (optional)" note="Sends this whole chat with your note, so we can see what happened." />
  );
}
