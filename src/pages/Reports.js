import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import ReportTable from '../core/components/table-list/ReportTable';
import DropdownButton from '../core/components/dropdown';

const useStyles = {
  container: {
    width: '100%',
    padding: 2,
    background: 'linear-gradient(135deg, #f5f5f5 30%, #e0e0e0 100%)',
    color: 'black',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '7px',
    marginBottom: '8px',
    marginLeft: '20px',
  },
  searchBox: {
    display: 'flex',
    gap: '10px'
  },
  searchField: {
    width: '450px',
    marginRight: '10px',
    backgroundColor: '#ffffff',
    marginBottom:'5.5px'
  },
};

const Reports = () => {
  const [rows] = React.useState([
    { id: 1, name: 'Rollers- Neo v1728', unitrate: 'QAR 263', quantity: 12 },
    { id: 2, name: 'Rollers - Pneumatic', unitrate: 'QAR 985', quantity: 7 },
    {
      id: 3,
      name: 'Rollers - Pneumatic V2738 ',
      unitrate: 'QAR 498',
      quantity: 2,
    },
    { id: 4, name: 'Rollers - Tandem', unitrate: 'QAR 125', quantity: 5 },
    { id: 5, name: 'Rollers - Tandem II', unitrate: 'QAR 212', quantity: 8 },
    { id: 6, name: 'Rollers - Urban IV', unitrate: 'QAR 253', quantity: 10 },
    {
      id: 7,
      name: 'Rollers - Vibratory ECS',
      unitrate: 'QAR 256',
      quantity: 2,
    },
    { id: 8, name: 'Rollers - W93832  ', unitrate: 'QAR 232', quantity: 1 },
  ]);

  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedRate, setSelectedRate] = React.useState(null);
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const handleChangePage = (newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleRateChange = (rate) => {
    setSelectedRate(rate);
  };

  // Filter logic for search query and hourly rental rate
  const filteredRows = rows.filter((row) => {
    const matchesSearch = row.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    if (selectedRate !== null) {
      // Convert unit rate to integer for comparison
      const unitRateInt = parseInt(row.unitrate.replace(/[^\d]/g, ''));
      return matchesSearch && unitRateInt === selectedRate;
    }

    return matchesSearch;
  });

  return (
    <Box sx={useStyles.container}>
      <Box sx={useStyles.header}>
        <Typography variant="h6" sx={{ color: 'black', fontWeight: 'bold' }}>
          Inventory Report
        </Typography>
        <Box sx={useStyles.searchBox}>
          <TextField
            placeholder="Rollers"
            variant="outlined"
            size="small"
            value={searchQuery}
            onChange={handleSearchChange}
            sx={useStyles.searchField}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
          <DropdownButton onRateChange={handleRateChange} />
        </Box>
      </Box>
      <ReportTable
        rows={rows}
        page={page}
        rowsPerPage={rowsPerPage}
        handleChangePage={handleChangePage}
        handleChangeRowsPerPage={handleChangeRowsPerPage}
        filteredRows={filteredRows}
      />
    </Box>
  );
};

export default Reports;
