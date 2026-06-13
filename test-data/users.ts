export interface User {
  email:      string;
  password:   string;
  firstName?: string;
  lastName?:  string;
  role:       'user' | 'admin' | 'none';
}

export const Users: Record<string, User> = {
  standard: {
    email:     process.env.USER_EMAIL    || 'user@example.com',
    password:  process.env.USER_PASSWORD || 'User@1234',
    firstName: 'John',
    lastName:  'Doe',
    role:      'user',
  },
  admin: {
    email:     process.env.ADMIN_EMAIL    || 'admin@example.com',
    password:  process.env.ADMIN_PASSWORD || 'Admin@1234',
    firstName: 'Admin',
    lastName:  'User',
    role:      'admin',
  },
  invalid: {
    email:    'invalid@example.com',
    password: 'WrongPassword',
    role:     'none',
  },
  locked: {
    email:    'locked@example.com',
    password: 'Locked@1234',
    role:     'user',
  },
};
