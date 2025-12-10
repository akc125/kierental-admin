import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Paper,
} from '@mui/material';
import { Visibility, Edit, Delete } from '@mui/icons-material';

const EquipmentTable = ({ equipments }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead sx={{ backgroundColor: '#f0f0f0' }}>
          <TableRow>
            <TableCell sx={{ borderRight: '1px solid #e0e0e0' }}>No</TableCell>
            <TableCell sx={{ borderRight: '1px solid #e0e0e0' }}>
              Title
            </TableCell>
            <TableCell
              sx={{ borderRight: '1px solid #e0e0e0', textAlign: 'center' }}
            >
              Type
            </TableCell>
            <TableCell
              sx={{
                borderRight: '1px solid #e0e0e0',
                textAlign: 'right',
                paddingLeft: '8px',
              }}
            >
              Created On
            </TableCell>
            <TableCell
              sx={{ borderRight: '1px solid #e0e0e0', textAlign: 'right' }}
            >
              Actions
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {equipments.map((equipment, index) => (
            <TableRow key={equipment.id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell padding="none">{equipment.title}</TableCell>
              <TableCell padding="none" sx={{ textAlign: 'center' }}>
                {equipment.type}
              </TableCell>
              <TableCell sx={{ padding: '6px 14px', textAlign: 'right' }}>
                {equipment.createdOn}
              </TableCell>
              <TableCell padding="none" sx={{ textAlign: 'right' }}>
                <IconButton sx={{ fontSize: '0.9rem' }}>
                  <Visibility sx={{ fontSize: '0.9rem' }} />
                </IconButton>
                <IconButton sx={{ fontSize: '0.9rem' }}>
                  <Edit sx={{ fontSize: '0.9rem' }} />
                </IconButton>
                <IconButton sx={{ color: 'red', fontSize: '0.9rem' }}>
                  <Delete sx={{ fontSize: '0.9rem' }} />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default EquipmentTable;
