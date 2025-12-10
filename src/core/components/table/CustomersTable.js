import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Paper } from '@mui/material';
import { Visibility, Edit, Delete } from '@mui/icons-material';

const CustomersTable = ({ customers }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead sx={{ backgroundColor: '#f0f0f0' }}>
          <TableRow>
            <TableCell sx={{ fontWeight: 'bold', borderRight: '1px solid #e0e0e0' }}>No</TableCell>
            <TableCell sx={{ fontWeight: 'bold', borderRight: '1px solid #e0e0e0'}}>Name</TableCell>
            <TableCell sx={{ fontWeight: 'bold', borderRight: '1px solid #e0e0e0', textAlign: 'center' }}>Email</TableCell>
            <TableCell sx={{ fontWeight: 'bold', borderRight: '1px solid #e0e0e0', textAlign: 'right', paddingLeft: '8px'}}>Created On</TableCell>
            <TableCell sx={{ fontWeight: 'bold', textAlign: 'right'}}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {customers.map((customer, index) => (
            <TableRow key={customer.id}>
              <TableCell>{index + 1 + ((customers.length / 8) * (Math.floor(index / 8)))}</TableCell>
              <TableCell padding="none">{customer.name}</TableCell>
              <TableCell padding="none" sx={{ textAlign: 'center' }}>{customer.email}</TableCell>
              <TableCell sx={{ padding: '6px 14px', textAlign: 'right' }}>{customer.createdOn}</TableCell>
              <TableCell padding="none" sx={{ textAlign: 'right' }}>
                <IconButton sx={{ fontSize: '0.9rem' }}><Visibility sx={{ fontSize: '0.9rem' }} /></IconButton>
                <IconButton sx={{ fontSize: '0.9rem' }}><Edit sx={{ fontSize: '0.9rem' }} /></IconButton>
                <IconButton sx={{ color: 'red', fontSize: '0.9rem' }}><Delete sx={{ fontSize: '0.9rem' }} /></IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default CustomersTable;
