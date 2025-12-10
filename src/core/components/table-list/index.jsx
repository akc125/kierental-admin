import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
} from '@mui/material';
import {
  VisibilityIconButton,
  EditIconButton,
  DeleteIconButton,
} from '../icon';

const useStyles = {
  paper: {
    width: '97%',
    overflow: 'hidden',
    marginLeft: '7px',
  },
  tableHead: {
    backgroundColor: 'grey.300',
  },
  tableCellHead: {
    padding: '3px',
    paddingRight: '70px',
    color: 'black',
  },
  tableCellBody: {
    padding: '3px',
    paddingLeft: '3px',
    color: 'black',
  },
  actionsCell: {
    padding: '3px',
    display: 'flex',
    gap: '10px',
    justifyContent: 'center',
  },
  actionsHeader: {
    padding: '3px',
    paddingLeft: '30px',
    display: 'flex',
    justifyContent: 'center',
    color: 'black',
  },
};

const TableList = ({
  page,
  rowsPerPage,
  handleChangePage,
  handleChangeRowsPerPage,
  filteredRows,
  onDeleteClick,
}) => {
  return (
    <Paper sx={useStyles.paper}>
      <TableContainer>
        <Table aria-label="vendor table">
          <TableHead sx={useStyles.tableHead}>
            <TableRow>
              <TableCell sx={useStyles.tableCellHead}>No</TableCell>
              <TableCell sx={useStyles.tableCellHead}>Name</TableCell>
              <TableCell sx={useStyles.tableCellHead}>Email</TableCell>
              <TableCell sx={useStyles.tableCellHead}>
                No of Equipment&apos;s
              </TableCell>
              <TableCell sx={useStyles.tableCellHead}>Created On</TableCell>
              <TableCell sx={useStyles.actionsHeader}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, index) => (
                <TableRow key={row.id}>
                  <TableCell sx={useStyles.tableCellBody}>
                    {String(page * rowsPerPage + index + 1).padStart(2, '0')}
                  </TableCell>
                  <TableCell sx={useStyles.tableCellBody}>{row.name}</TableCell>
                  <TableCell sx={useStyles.tableCellBody}>
                    {row.email}
                  </TableCell>
                  <TableCell sx={useStyles.tableCellBody}>
                    {row.equipment}
                  </TableCell>
                  <TableCell sx={useStyles.tableCellBody}>
                    {row.createdOn}
                  </TableCell>
                  <TableCell sx={useStyles.actionsCell}>
                    <VisibilityIconButton />
                    <EditIconButton />
                    <DeleteIconButton onClick={() => onDeleteClick(row)} />
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        component="div"
        count={filteredRows.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Paper>
  );
};

export { VisibilityIconButton, EditIconButton, DeleteIconButton };

export default TableList;
