import { routes } from './routes';

const navigation = [
  { id: 1, title: 'Dashboard', path: routes.DASHBOARD },
  { id: 2, title: 'Equipments', path: routes.EQUIPMENTS },
  { id: 3, title: 'Customers', path: routes.CUSTOMERS },
  { id: 4, title: 'Vendors', path: routes.VENDORS },
  { id: 5, title: 'Reports', path: routes.REPORTS },
  {
    id: 6,
    title: 'Master',
    children: [
      { id: 1, title: 'Users', path: routes.MASTER.USERS },
      { id: 2, title: 'Roles', path: routes.MASTER.ROLES },
      { id: 3, title: 'Types', path: routes.MASTER.TYPES },
    ],
  },
];

export default navigation;
