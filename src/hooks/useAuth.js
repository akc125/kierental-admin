import { useContext } from 'react';

import { AuthContext } from '../libs/context/AuthContext';

export const useAuth = () => useContext(AuthContext);
