import React, { useState } from 'react';
import { TextField, InputAdornment } from '@mui/material';
import { Search } from '@mui/icons-material';

const SearchBar = ({ onSearch }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleChange = (event) => {
    const term = event.target.value;
    setSearchTerm(term);
    onSearch(term);
  };

  return (
    <TextField
      variant="outlined"
      placeholder="Search"
      value={searchTerm}
      onChange={handleChange}
      style={{
        width: '500px',
        height: '40px',
        backgroundColor: '#ffffff',
      }}
      InputProps={{
        style: { 
          height: '100%', 
          backgroundColor: '#ffffff' 
        }, 
        startAdornment: (
          <InputAdornment position="start">
            <Search />
          </InputAdornment>
        ),
      }}
    />
  );
};

export default SearchBar;
