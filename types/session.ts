export type User = {
  id: string;
  email: string;
  role: 'admin' | 'user';
};

export type SessionData = {
  user?: User;
};
