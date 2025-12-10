import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Login from './pages/Login';
import PrivateRoute from './core/components/private-route';
import AppProvider from './libs/providers/AppProvider';
import { routes } from './libs/navigation/routes';
import Customers from './pages/Customers';
import Vendors from './pages/Vendors';
import Reports from './pages/Reports';
import Dashboard from './pages/Dashboard';
import Users from './pages/master/Users';
import Roles from './pages/master/Roles';
import Equipments from './pages/Equipments';
import Types from './pages/master/Types';

const App = () => {
  return (
    <AppProvider>
      <Routes>
        <Route path={routes.HOME} element={<Home />} />
        <Route
          path={routes.DASHBOARD}
          element={<PrivateRoute element={<Dashboard />} />}
        />
        <Route
          path={routes.EQUIPMENTS}
          element={<PrivateRoute element={<Equipments />} />}
        />
        <Route
          path={routes.CUSTOMERS}
          element={<PrivateRoute element={<Customers />} />}
        />
        <Route
          path={routes.VENDORS}
          element={<PrivateRoute element={<Vendors />} />}
        />
        <Route
          path={routes.REPORTS}
          element={<PrivateRoute element={<Reports />} />}
        />
        <Route
          path={routes.MASTER.USERS}
          element={<PrivateRoute element={<Users />} />}
        />
        <Route
          path={routes.MASTER.ROLES}
          element={<PrivateRoute element={<Roles />} />}
        />

<Route
          path={routes.MASTER.TYPES}
          element={<PrivateRoute element={<Types />} />}
        />

        <Route path={routes.LOGIN} element={<Login />} />
      </Routes>
    </AppProvider>
  );
};

export default App;



