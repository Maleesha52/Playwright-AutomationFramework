export const Routes = {
  login:          '/login',
  dashboard:      '/dashboard',
  forgotPassword: '/forgot-password',
  profile:        '/profile',
  settings:       '/settings',
  adminDashboard: '/admin/dashboard',
  reports:        '/reports',
};

export const ErrorMessages = {
  invalidCredentials: 'Invalid email or password',
  invalidEmail:       'Please enter a valid email',
  requiredField:      'This field is required',
  sessionExpired:     'Your session has expired',
};

export const SuccessMessages = {
  loginSuccess:     'Welcome back',
  logoutSuccess:    'You have been logged out',
  profileUpdated:   'Profile updated successfully',
  passwordChanged:  'Password changed successfully',
};
