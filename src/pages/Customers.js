import React, { useState, useEffect } from 'react';
import { Grid, Typography, Box } from '@mui/material';
import SearchBar from '../core/components/search-bar/searchBar';
import CustomersTable from '../core/components/table/CustomersTable'; 
import Pagination from '@mui/material/Pagination';
import { BaseButton } from '../core/components/app-button';
import Customermodal from '../core/components/modal';

const Customers = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const rowsPerPage = 8; 

  useEffect(() => {
    setCustomers([
      { id: '01', name: 'Jane Cooper', email: 'janecooper@example.com', createdOn: '12 Jan 2023' },
      { id: '02', name: 'Esther Howard', email: 'estherhoward@example.com', createdOn: '12 Jan 2023' },
      { id: '03', name: 'Wade Warren', email: 'wadewarren@example.com', createdOn: '12 Jan 2023' },
      { id: '04', name: 'Cameron Williamson', email: 'cameronwilliamson@example.com', createdOn: '12 Jan 2023' },
      { id: '05', name: 'Leslie Alexander', email: 'lesliealexander@example.com', createdOn: '12 Jan 2023' },
      { id: '06', name: 'Guy Hawkins', email: 'guyhawkins@example.com', createdOn: '12 Jan 2023' },
      { id: '07', name: 'Robert Fox', email: 'robertfox@example.com', createdOn: '12 Jan 2023' },
      { id: '08', name: 'Jacob John', email: 'jacobjohn@example.com', createdOn: '12 Jan 2023' },
      { id: '09', name: 'Alice Smith', email: 'alicesmith@example.com', createdOn: '12 Jan 2023' },
      { id: '10', name: 'John Doe', email: 'johndoe@example.com', createdOn: '12 Jan 2023' },
      { id: '11', name: 'Liam Brown', email: 'liambrown@example.com', createdOn: '12 Jan 2023' },
      ]);
  }, []);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const handleOpen = () => setModalOpen(true);
  const handleClose = () => setModalOpen(false);

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedCustomers = filteredCustomers.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  return (
    <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', padding: 5 }}>
      <Box sx={{ paddingTop: 3 }}>
        <Grid container justifyContent="space-between" alignItems="center" sx={{ marginBottom: 2 }}>
          <Grid item>
            <Typography variant="h5" sx={{ paddingBottom: 2, fontWeight: 'bold' }}>Customers</Typography>
          </Grid>
          <Grid item>
            <SearchBar onSearch={handleSearch} />
            <BaseButton variant="contained" color="primary" onClick={handleOpen}>
              Create
            </BaseButton>
            <Customermodal open={modalOpen} handleClose={handleClose} />
          </Grid>
        </Grid>
        <CustomersTable customers={paginatedCustomers} />
        <Pagination
          count={Math.ceil(filteredCustomers.length / rowsPerPage)}
          page={page}
          onChange={handlePageChange}
          sx={{ marginTop: 2, display: 'flex', justifyContent: 'center' }}
        />
      </Box>
    </Box>
  );
};

export default Customers;
