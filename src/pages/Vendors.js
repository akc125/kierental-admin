import * as React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import SearchIcon from '@mui/icons-material/Search';
import { BaseButton } from '../core/components/app-button';
import TableList from '../core/components/table-list';
import Vendormodal from '../core/components/modal/Vendor';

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
    gap: '1px',
  },
  searchField: {
    width: '450px',
    marginRight: '10px',
    backgroundColor: '#ffffff',
  },
};

const Vendors = () => {
  const [rows] = React.useState([
    {
      id: 1,
      name: 'Jane Cooper',
      email: 'janecooper@gmail.com',
      equipment: 2,
      createdOn: '12 Jan 2023',
    },
    {
      id: 2,
      name: 'Esther Howard',
      email: 'estherhoward@gmail.com',
      equipment: 3,
      createdOn: '12 Jan 2023',
    },
    {
      id: 3,
      name: 'Wade Warren',
      email: 'wadewarren@gmail.com',
      equipment: 3,
      createdOn: '12 Jan 2023',
    },
    {
      id: 4,
      name: 'Cameron Williamson',
      email: 'cameronwilliamson@gmail.com',
      equipment: 2,
      createdOn: '12 Jan 2023',
    },
    {
      id: 5,
      name: 'Leslie Alexander',
      email: 'lesliealexander@gmail.com',
      equipment: 5,
      createdOn: '12 Jan 2023',
    },
    {
      id: 6,
      name: 'Guy Hawkins',
      email: 'guyhawkins@gmail.com',
      equipment: 6,
      createdOn: '12 Jan 2023',
    },
    {
      id: 7,
      name: 'Robert Fox',
      email: 'robertfox@gmail.com',
      equipment: 7,
      createdOn: '12 Jan 2023',
    },
    {
      id: 8,
      name: 'Jacob Jones',
      email: 'jacobjones@gmail.com',
      equipment: 2,
      createdOn: '12 Jan 2023',
    },
  ]);

  const [searchQuery, setSearchQuery] = React.useState('');
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);
  const [modalOpen, setModalOpen] = React.useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = React.useState(false);
  const [modalType, setModalType] = React.useState('');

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

  const handleCreate = () => {
    setModalType('create');
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setDeleteModalOpen(false);
  };

  const handleDelete = () => {
    setModalType('delete');
    setDeleteModalOpen(true);
  };

  const filteredRows = rows.filter(
    (row) =>
      row.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      row.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Box sx={useStyles.container}>
      <Box sx={useStyles.header}>
        <Typography variant="h6" sx={{ color: 'black', fontWeight: 'bold' }}>
          Vendor
        </Typography>
        <Box sx={useStyles.searchBox}>
          <TextField
            placeholder="search"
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
          <BaseButton
            sx={{ marginRight: 10 }}
            variant="contained"
            color="primary"
            onClick={handleCreate}
          >
            Create
          </BaseButton>
        </Box>
      </Box>
      <TableList
        rows={rows}
        page={page}
        rowsPerPage={rowsPerPage}
        handleChangePage={handleChangePage}
        handleChangeRowsPerPage={handleChangeRowsPerPage}
        filteredRows={filteredRows}
        onDeleteClick={handleDelete}
      />

      {/* Vendor Modal */}
      <Vendormodal
        modalType={modalType}
        open={modalOpen || deleteModalOpen}
        close={handleCloseModal}
      />
    </Box>
  );
};

export default Vendors;
