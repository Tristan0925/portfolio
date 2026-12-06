import { getPool, reportDatabaseError } from './db.js';

const validInterests = new Set(['project', 'job', 'collaboration', 'question']);
const validContactMethods = new Set(['email', 'video']);

export default async function contactHandler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const { name, email, interest, contactMethod, message, consent } = req.body ?? {};
  const trimmedName = typeof name === 'string' ? name.trim() : '';
  const trimmedEmail = typeof email === 'string' ? email.trim() : '';
  const trimmedMessage = typeof message === 'string' ? message.trim() : '';
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

  if (
    trimmedName.length < 1 ||
    trimmedName.length > 120 ||
    !validEmail ||
    trimmedEmail.length > 254 ||
    !validInterests.has(interest) ||
    !validContactMethods.has(contactMethod) ||
    trimmedMessage.length > 3000 ||
    consent !== true
  ) {
    return res.status(400).json({
      error: 'Please provide valid contact details and agree to the response consent.',
    });
  }

  try {
    await getPool().query(
      `INSERT INTO contact_messages
         (name, email, interest, contact_method, message, consent)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [trimmedName, trimmedEmail, interest, contactMethod, trimmedMessage, consent],
    );

    return res.status(201).json({ message: 'Your inquiry was saved.' });
  } catch (error) {
    return reportDatabaseError(res, error, 'Saving contact inquiry');
  }
}
