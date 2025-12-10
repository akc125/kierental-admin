import React, { useState, useEffect } from 'react';
import { Button, Grid, Typography, Box } from '@mui/material';
import SearchBar from '../../core/components/search-bar/searchBar'; 
import TypeTable from '../../core/components/table/TypesTable'; 
import Pagination from '@mui/material/Pagination';


const useStyles = () => ({
  container: {
    backgroundColor: '#f5f5f5',
    minHeight: '100vh',
    padding: 5,
  },
  header: {
    paddingTop: 3,
  },
  gridContainer: {
    marginBottom: 2,
  },
  title: {
    paddingBottom: 2,
    fontWeight: 'bold',
  },
  pagination: {
    marginTop: 2,
    display: 'flex',
    justifyContent: 'center',
  },
  button: {
    marginLeft: 2,
  }
});

const Type = () => {
  const styles = useStyles(); 
  const [types, setTypes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(1);
  const rowsPerPage = 8;

  useEffect(() => {
    setTypes([
      { id: 1, title: 'Rollers', createdOn: '12 Jan 2023' },
      { id: 2, title: 'Excavators', createdOn: '12 Jan 2023' },
      { id: 3, title: 'Loaders', createdOn: '12 Jan 2023' },
      { id: 4, title: 'Bulldozers', createdOn: '12 Jan 2023' },
      { id: 5, title: 'Trenchers', createdOn: '12 Jan 2023' },
      { id: 6, title: 'Graders', createdOn: '12 Jan 2023' },
      { id: 7, title: 'Dumpers', createdOn: '12 Jan 2023' },
      { id: 8, title: 'Tippers', createdOn: '12 Jan 2023' },
      { id: 9, title: 'Dumpers', createdOn: '12 Jan 2023' },
      { id: 10, title: 'Tippers', createdOn: '12 Jan 2023' },
    ]);
  }, []);

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handlePageChange = (event, newPage) => {
    setPage(newPage);
  };

  const filteredTypes = types.filter((type) =>
    type.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedTypes = filteredTypes.slice((page - 1) * rowsPerPage, page * rowsPerPage);

  return (
    <Box sx={styles.container}>
      <Box sx={styles.header}>
        <Grid container justifyContent="space-between" alignItems="center" sx={styles.gridContainer}>
          <Grid item>
            <Typography variant="h5" sx={styles.title}>Type</Typography>
          </Grid>
          <Grid item>
            <SearchBar onSearch={handleSearch} />
            <Button variant="contained" color="primary" sx={styles.button}>Create</Button>
          </Grid>
        </Grid>
        <TypeTable types={paginatedTypes} />
        {filteredTypes.length > rowsPerPage && (
          <Pagination
            count={Math.ceil(filteredTypes.length / rowsPerPage)}
            page={page}
            onChange={handlePageChange}
            sx={styles.pagination}
          />
        )}
      </Box>
    </Box>
  );
};

export default Type;
