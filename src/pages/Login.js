import React, { useContext, useState } from 'react';
import { Grid, Paper } from '@mui/material';
import { AuthContext } from '../libs/context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { BaseButton } from '../core/components/app-button';
import AppTextField from '../core/components/text-field';
import { styled } from '@mui/system';
//import '../styles/index.css';
import { validateFormLogin } from '../core/components/validation';

const StyledPaper = styled(Paper)(() => ({
  width: '100vw',
  height: '100vh',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  backgroundImage: 'url(login.png)',
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat',
}));

const StyledGrid = styled(Grid)(({ theme }) => ({
  width: '400px',
  height: '310px',
  backgroundColor: theme.palette.primary.main,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  padding: theme.spacing(1),
  gap: theme.spacing(6),
  boxShadow: theme.shadows[7],
  color:'black'
}));

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [usernameError, setUsernameError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const { isValid, usernameError, passwordError } = validateFormLogin(
      username,
      password
    );

    setUsernameError(usernameError);
    setPasswordError(passwordError);

    if (isValid) {
      setUsername('');
      setPassword('');

      login({ username });

      navigate('/dashboard');
    }
  };

  return (
    <StyledPaper>
      <StyledGrid>
        <form onSubmit={handleSubmit}>
          <Grid container className="textFieldBox_login" width={280}>
            <h4>Email ID/Phone number</h4>
            <AppTextField
              label="Enter Email ID/Phone Number"
              className="textFieldBox_login"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              aria-label="Email ID or Phone Number"
              variant="outlined"
              error={!!usernameError}
              helperText={usernameError}
            />
            <h4>Password</h4>
            <AppTextField
              label="Password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              aria-label="Password"
              variant="outlined"
              error={!!passwordError}
              helperText={passwordError}
            />
          </Grid>
          <Grid container marginTop={5}>
            <BaseButton type="submit" fullWidth variant="contained">
              Log in
            </BaseButton>
          </Grid>
        </form>
      </StyledGrid>
    </StyledPaper>
  );
};

export default Login;
