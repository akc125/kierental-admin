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
import { validateFormVendor } from '../validation';
import CloseIcon from '@mui/icons-material/Close';
import ErrorOutlineRoundedIcon from '@mui/icons-material/ErrorOutlineRounded';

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

export default function Vendormodal({ modalType, open, close }) {
  const [vendname, setVendname] = React.useState('');
  const [vendemail, setVendemail] = React.useState('');
  const [equipmentNumber, setEquipmentNumber] = React.useState('');
  const [nameError, setNameError] = React.useState('');
  const [emailError, setEmailError] = React.useState('');
  const [equipmentError, setEquipmentError] = React.useState('');
  const [successMessage, setSuccessMessage] = React.useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const { isValid, nameError, emailError, equipmentError } =
      validateFormVendor(vendname, vendemail, equipmentNumber);

    setNameError(nameError);
    setEmailError(emailError);
    setEquipmentError(equipmentError);

    if (isValid) {
      setVendname('');
      setVendemail('');
      setEquipmentNumber('');
      setSuccessMessage('Vendor successfully submitted!');
    }
  };

  const handleDelete = () => {
    console.log('Vendor deleted!');
    close(); // Close delete modal after action
  };

  return (
    <Modal
      open={open}
      onClose={close}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <StyledGrid>
        {modalType === 'create' && (
          <>
            <Grid container className="headerBox">
              <Typography variant="h6" className="titleTypography">
                Create New Vendor
              </Typography>
              <IconButton aria-label="close" onClick={close}>
                <CloseIcon />
              </IconButton>
            </Grid>
            <Divider className="styledDivider" />
            <form onSubmit={handleSubmit}>
              <Grid container className="textFieldBox" width={280}>
                <AppTextField
                  label="Name"
                  name="VendorName"
                  value={vendname}
                  onChange={(e) => setVendname(e.target.value)}
                  aria-label="Vendor Name"
                  error={!!nameError}
                  helperText={nameError}
                />
                <AppTextField
                  label="Email"
                  name="email"
                  value={vendemail}
                  onChange={(e) => setVendemail(e.target.value)}
                  aria-label="Vendor Email"
                  error={!!emailError}
                  helperText={emailError}
                />
                <AppTextField
                  label="Equipment Number"
                  name="equipmentNumber"
                  value={equipmentNumber}
                  onChange={(e) => setEquipmentNumber(e.target.value)}
                  aria-label="Equipment Number"
                  error={!!equipmentError}
                  helperText={equipmentError}
                />
              </Grid>
              <Grid container className="buttonsBox">
                <AppButtonStyled
                  type="button"
                  variant="outlined"
                  onClick={close}
                >
                  Cancel
                </AppButtonStyled>
                <BaseButton type="submit" variant="contained">
                  Save
                </BaseButton>
              </Grid>
            </form>
            {successMessage && (
              <Typography sx={{ color: 'green', marginTop: '10px' }}>
                {successMessage}
              </Typography>
            )}
          </>
        )}
        {modalType === 'delete' && (
          <>
            <ErrorOutlineRoundedIcon sx={{ fontSize: 50, color: 'gray' }} />
            <Typography
              variant="h6"
              component="h2"
              sx={{ mt: 2, color: 'gray.200' }}
            >
              Are you sure?
            </Typography>
            <Typography sx={{ mt: 2 }}>
              You want to delete this record?
            </Typography>
            <Grid
              container
              sx={{ mt: 3, display: 'flex', justifyContent: 'center', gap: 2 }}
            >
              <BaseButton
                variant="contained"
                color="error"
                onClick={handleDelete}
              >
                Delete
              </BaseButton>
              <AppButtonStyled variant="outlined" onClick={close}>
                Cancel
              </AppButtonStyled>
            </Grid>
          </>
        )}
      </StyledGrid>
    </Modal>
  );
}
