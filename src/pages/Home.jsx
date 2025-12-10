import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { routes } from '../libs/navigation/routes';

const Home = () => {
  const navigate = useNavigate();
  useEffect(() => {
    navigate(routes.LOGIN);
  }, []);
  return <div>Home</div>;
};

export default Home;
