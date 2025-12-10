import React, { useState } from 'react';
import { Button, Menu, MenuItem } from '@mui/material';
import TuneIcon from '@mui/icons-material/Tune';

const DropdownButton = ({ onRateChange }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleMenuItemClick = (rate) => {
    onRateChange(rate);
    handleClose();
  };

  return (
    <>
      <Button
        variant="outlined"
        onClick={handleClick}
        sx={{
          borderRadius: '8px',
          border: '1px solid #e0e0e0',
          color: '#1A202C',
          fontWeight: 'bold',
          textTransform: 'none',
          padding: '10px 20px',
          backgroundColor: 'white',
          boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
          display: 'flex',
          alignItems: 'center',
          marginRight: '40px',
        }}
      >
        <TuneIcon sx={{ marginRight: '8px' }} />
        Hourly
      </Button>
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          style: {
            borderRadius: '10px',
            boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
          },
        }}
      >
        <MenuItem onClick={() => handleMenuItemClick(263)}>QAR 263</MenuItem>
        <MenuItem onClick={() => handleMenuItemClick(985)}>QAR 985</MenuItem>
        <MenuItem onClick={() => handleMenuItemClick(498)}>QAR 498</MenuItem>
        <MenuItem onClick={() => handleMenuItemClick(125)}>QAR 125</MenuItem>
        <MenuItem onClick={() => handleMenuItemClick(212)}>QAR 212</MenuItem>
        <MenuItem onClick={() => handleMenuItemClick(253)}>QAR 253</MenuItem>
        <MenuItem onClick={() => handleMenuItemClick(256)}>QAR 256</MenuItem>
        <MenuItem onClick={() => handleMenuItemClick(232)}>QAR 232</MenuItem>
      </Menu>
    </>
  );
};

export default DropdownButton;
