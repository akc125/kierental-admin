const masterBaseUrl = '/masters';

export const routes = {
  HOME: '/',
  DASHBOARD: '/dashboard',
  EQUIPMENTS: '/equipments',
  CUSTOMERS: '/customers',
  LOGIN: '/login',
  VENDORS: '/vendors',
  REPORTS: '/reports',

  MASTER: {
    USERS: `${masterBaseUrl}/users`,
    ROLES: `${masterBaseUrl}/roles`,
    TYPES: `${masterBaseUrl}/types`,
  },
};
