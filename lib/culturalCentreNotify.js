import { hallParts } from './schedule';
import { sendEmailTo } from './sendAdminNotification';
import { esc } from './bookingEmails';

// Bookings in the Ajivasan Cultural Center (AAPA hall: Cube, Jam Pad,
// Stage 1, Stage 2, any combination, or the whole hall) are also emailed to
// the Cultural Center's own inbox. That inbox gets ONLY these bookings; the
// main admin address keeps getting everything as before.
//
// Override the address with the CULTURAL_CENTRE_EMAIL environment variable.
export const CULTURAL_CENTRE_EMAIL = process.env.CULTURAL_CENTRE_EMAIL || 'ajivasanculturalcentre@ajivasan.com';

export const isCulturalCentre = roomId => Boolean(hallParts(roomId));

// roomIds: every room the booking touches (for a move, both old and new), so
// a booking moved into or out of the Cultural Center is reported too.
export async function notifyCulturalCentre({ roomIds, subject, html }) {
  if (!(roomIds || []).some(isCulturalCentre)) return;
  await sendEmailTo({ to: CULTURAL_CENTRE_EMAIL, subject, html });
}

// Short email for a change an admin made (approve, reject, cancel, move).
export function culturalCentreChangeEmail({ subject, summary, user, adminUrl }) {
  return {
    subject,
    html: `
      <h2>${esc(subject)}</h2>
      <p>${esc(summary)}</p>
      <p style="color:#6b5c47">Done by ${esc(user?.name || 'an admin')}.</p>
      ${adminUrl ? `<p><a href="${adminUrl}">Open the dashboard</a></p>` : ''}
    `,
  };
}
