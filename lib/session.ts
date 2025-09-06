import type { SessionOptions } from 'iron-session';

export const sessionOptions: SessionOptions = {
  password: process.env.SESSION_PASSWORD || 'change-me-change-me-change-me-change-me-123456',
  cookieName: 'luxe_session',
  cookieOptions: {
    secure: true,
    sameSite: 'lax',
    httpOnly: true,
    path: '/',
  },
};
