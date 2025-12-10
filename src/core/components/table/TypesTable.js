import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Paper, Typography } from '@mui/material';
import { Visibility, Edit, Delete } from '@mui/icons-material';

const TypeTable = ({ types }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead sx={{ backgroundColor: '#f0f0f0' }}>
          <TableRow>
            <TableCell sx={{fontWeight: 'bold', borderRight: '1px solid #e0e0e0'}}>
              <Typography variant="body1" fontWeight="bold">No</Typography>
            </TableCell>
            <TableCell sx={{fontWeight: 'bold', borderRight: '1px solid #e0e0e0'}}>
              <Typography variant="body1" fontWeight="bold">Title</Typography>
            </TableCell>
            <TableCell sx={{ borderRight: '1px solid #e0e0e0', textAlign: 'right', paddingLeft: '8px' }}>
              <Typography variant="body1" fontWeight="bold">Created On</Typography>
            </TableCell>
            <TableCell sx={{ borderRight: '1px solid #e0e0e0', textAlign: 'right'}}>
              <Typography variant="body1" fontWeight="bold">Actions</Typography>
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {types.map((type, index) => (
            <TableRow key={type.id}>
              <TableCell>
                <Typography variant="body2">{index + 1}</Typography>
              </TableCell>
              <TableCell padding="none">
                <Typography variant="body2">{type.title}</Typography>
              </TableCell>
              <TableCell sx={{ padding: '6px 14px', textAlign: 'right' }}>
                <Typography variant="body2">{type.createdOn}</Typography>
              </TableCell>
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

export default TypeTable;
