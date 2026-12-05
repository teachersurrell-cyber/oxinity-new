import { RoomAgentDispatch, RoomConfiguration } from '@livekit/protocol';
import { AccessToken } from 'livekit-server-sdk';
import { getClassroom } from '../../shared/classrooms.js';

const agentName = 'oxinity-ai-student';

function getAllowedOrigins() {
  const origins = new Set(
    (process.env.ALLOWED_ORIGINS ?? '')
      .split(',')
      .map((origin) => origin.trim())
      .filter(Boolean),
  );

  if (process.env.VERCEL_URL) {
    origins.add(`https://${process.env.VERCEL_URL}`);
  }

  if (process.env.NODE_ENV !== 'production') {
    origins.add('http://localhost:3000');
    origins.add('http://localhost:5500');
  }

  return origins;
}

export default async function handler(req, res) {
  const origin = req.headers.origin;
  const allowedOrigins = getAllowedOrigins();

  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Vary', 'Origin');

  if (origin && allowedOrigins.has(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }

  if (req.method === 'OPTIONS') {
    return res.status(origin && allowedOrigins.has(origin) ? 204 : 403).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: 'Use POST to request a classroom token.' });
  }

  if (!origin || !allowedOrigins.has(origin)) {
    return res.status(403).json({ error: 'This website is not allowed to join the classroom service.' });
  }

  const { LIVEKIT_URL, LIVEKIT_API_KEY, LIVEKIT_API_SECRET } = process.env;
  if (!LIVEKIT_URL || !LIVEKIT_API_KEY || !LIVEKIT_API_SECRET) {
    return res.status(503).json({
      error: 'Live classroom is not configured. Set LIVEKIT_URL, LIVEKIT_API_KEY, and LIVEKIT_API_SECRET on Vercel.',
    });
  }

  const { classId, role, identity, name } = req.body ?? {};
  const classroom = getClassroom(classId);
  const validTeacher = role === 'teacher' && /^teacher-\d{3}$/.test(identity ?? '');
  const validStudent = role === 'student' && identity === 'student-demo';

  if (!classroom || (!validTeacher && !validStudent)) {
    return res.status(403).json({ error: 'Your demo account cannot join this class.' });
  }

  const participantName = typeof name === 'string' ? name.trim().slice(0, 80) : '';
  if (!participantName) {
    return res.status(400).json({ error: 'A participant name is required.' });
  }

  try {
    const token = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
      identity,
      name: participantName,
      ttl: '10m',
    });
    token.addGrant({
      roomJoin: true,
      room: classroom.roomName,
      canPublish: true,
      canSubscribe: true,
      canPublishData: true,
    });
    token.roomConfig = new RoomConfiguration({
      agents: [new RoomAgentDispatch({ agentName })],
    });

    return res.status(200).json({
      serverUrl: LIVEKIT_URL,
      participantToken: await token.toJwt(),
    });
  } catch (error) {
    console.error('Unable to create LiveKit classroom token:', error);
    return res.status(500).json({ error: 'Could not create a classroom token. Please try again.' });
  }
}
