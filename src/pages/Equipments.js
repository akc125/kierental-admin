import React, { useState, useEffect } from 'react';
import { Button, Grid, Typography, Box } from '@mui/material';
import SearchBar from '../core/components/search-bar/searchBar';
import EquipmentTable from '../core/components/table/EquipmentTable';
import Pagination from '@mui/material/Pagination';

const Equipments = () => {
  const [equipments, setEquipments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const rowsPerPage = 8;

  useEffect(() => {
    setEquipments([
      {
        id: 1,
        title: 'Pneumatic Rollers',
        type: 'Rollers',
        createdOn: '12 Jan 2023',
      },
      {
        id: 1,
        title: 'Pneumatic Rollers',
        type: 'Rollers',
        createdOn: '12 Jan 2023',
      },
      {
        id: 1,
        title: 'Pneumatic Rollers',
        type: 'Rollers',
        createdOn: '12 Jan 2023',
      },
      {
        id: 1,
        title: 'Pneumatic Rollers',
        type: 'Rollers',
        createdOn: '12 Jan 2023',
      },
      {
        id: 1,
        title: 'Pneumatic Rollers',
        type: 'Rollers',
        createdOn: '12 Jan 2023',
      },
      {
        id: 1,
        title: 'Pneumatic Rollers',
        type: 'Rollers',
        createdOn: '12 Jan 2023',
      },
      {
        id: 1,
        title: 'Pneumatic Rollers',
        type: 'Rollers',
        createdOn: '12 Jan 2023',
      },
      {
        id: 1,
        title: 'Pneumatic Rollers',
        type: 'Rollers',
        createdOn: '12 Jan 2023',
      },
      {
        id: 1,
        title: 'Pneumatic Rollers',
        type: 'Rollers',
        createdOn: '12 Jan 2023',
      },
      {
        id: 1,
        title: 'Pneumatic Rollers',
        type: 'Rollers',
        createdOn: '12 Jan 2023',
      },
    ]);
  }, []);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const filteredEquipments = equipments.filter((equipment) =>
    equipment.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedEquipments = filteredEquipments.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  return (
    <Box sx={{ backgroundColor: '#f5f5f5', minHeight: '100vh', padding: 5 }}>
      <Box sx={{ paddingTop: 3 }}>
        <Grid
          container
          justifyContent="space-between"
          alignItems="center"
          sx={{ marginBottom: 2 }}
        >
          <Grid item>
            <Typography
              variant="h5"
              sx={{ paddingBottom: 2, fontWeight: 'bold' }}
            >
              Equipments
            </Typography>
          </Grid>
          <Grid item>
            <SearchBar onSearch={handleSearch} />
            <Button variant="contained" color="primary" sx={{ marginLeft: 2 }}>
              Create
            </Button>
          </Grid>
        </Grid>
        <EquipmentTable equipments={paginatedEquipments} />
        <Pagination
          count={Math.ceil(filteredEquipments.length / rowsPerPage)}
          page={page}
          onChange={handlePageChange}
          sx={{ marginTop: 2, display: 'flex', justifyContent: 'center' }}
        />
      </Box>
    </Box>
  );
};

export default Equipments;
