import * as React from 'react';
import Grid from '@mui/material/Grid';
import Modal from '@mui/material/Modal';
import Divider from '@mui/material/Divider';
import Typography from '@mui/material/Typography';
import { BaseButton, AppButtonStyled } from '../app-button';
import { IconButton } from '../icon-button';
import AppTextField from '../text-field';
import { styled } from '@mui/system';
import './index.css';
import { validateForm } from '../validation';
import CloseIcon from '@mui/icons-material/Close';

// Styled Grid Container
const StyledGrid = styled(Grid)({
  width: '500px',
  backgroundColor: '#fff',
  padding: '20px',
  boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
  borderRadius: '8px',
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
});

//Customer modal
export default function Basicmodal({ open, handleClose }) {
  const [custname, setCustname] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [nameError, setNameError] = React.useState('');
  const [emailError, setEmailError] = React.useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const { isValid, nameError, emailError } = validateForm(custname, email);

    setNameError(nameError);
    setEmailError(emailError);

    if (isValid) {
      setCustname('');
      setEmail('');
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <StyledGrid>
        <Grid container className="headerBox">
          <Typography variant="h6" className="titleTypography">
            Create New Customer
          </Typography>
          <IconButton aria-label="close" onClick={handleClose}>
            <CloseIcon />
          </IconButton>
        </Grid>
        <Divider className="styledDivider" />
        <form onSubmit={handleSubmit}>
          <Grid container className="textFieldBox" width={280}>
            <AppTextField
              label="Name"
              name="CustomerName"
              value={custname}
              onChange={(e) => setCustname(e.target.value)}
              aria-label="Customer Name"
              error={!!nameError}
              helperText={nameError}
            />
            <AppTextField
              label="Email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-label="Customer Email"
              error={!!emailError}
              helperText={emailError}
            />
          </Grid>
          <Grid container className="buttonsBox">
            <AppButtonStyled
              type="button"
              variant="outlined"
              onClick={handleClose}
            >
              Cancel
            </AppButtonStyled>
            <BaseButton type="submit" variant="contained">
              Save
            </BaseButton>
          </Grid>
        </form>
      </StyledGrid>
    </Modal>
  );
}
