import React from 'react';
import { Grid, Paper, Typography } from '@mui/material';
import { styled } from '@mui/system';

const SidebarPaper = styled(Paper)(({ theme }) => ({
  display: 'flex',
  backgroundColor: '#fff',
  padding: theme.spacing(2),
  position: 'relative',
  height: '150px',
  boxShadow: theme.shadows[3],
  borderRadius: '10px',
}));

const Sidebar = styled('div')({
  width: '10px',
  backgroundColor: '#000',
  position: 'absolute',
  left: 0,
  top: 0,
  bottom: 0,
  borderTopRightRadius: '10px',
  borderBottomRightRadius: '10px',
});

const ContentContainer = styled('div')({
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  flexGrow: 1,
  textAlign: 'center',
});

const NumberText = styled(Typography)({
  fontSize: '2.5rem',
  fontWeight: 'bold',
  color: '#6E6E6E',
  alignItems: 'left',
  marginBottom: '-15.9rem',
  marginLeft: '80%',
  '@media (min-width: 1200px)': {
    marginLeft: '-25.5rem', // Adjusted value for 100% screen size
  },
});

const LabelText = styled(Typography)({
  fontSize: '2.0rem',
  fontWeight: '500',
  marginLeft: '-2.5rem',
  marginTop: '14.3rem',
});

const StatusContainer = styled(Grid)({
  width: '60%',
  display: 'flex',
  justifyContent: 'space-around',
  alignItems: 'center',
  marginTop: '2.3rem',
});

const Divider = styled('div')({
  height: '45px',
  width: '1px',
  backgroundColor: '#000',
  margin: '0 1rem',
});

const Dashboard = () => {
  return (
    <>
      <Typography variant="h5" align="left" color="black" gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={3} paddingTop={5}>
        {/* Customers */}
        <Grid item xs={12} sm={6}>
          <SidebarPaper>
            <Sidebar />
            <ContentContainer>
              <NumberText>250</NumberText>
              <LabelText>Customers</LabelText>
              <StatusContainer container marginLeft={25}>
                <Grid item>
                  <Typography variant="h6">Active</Typography>
                  <Typography variant="body1" fontWeight="bold">
                    130
                  </Typography>
                </Grid>
                <Divider />
                <Grid item>
                  <Typography variant="h6">Inactive</Typography>
                  <Typography variant="body1" fontWeight="bold">
                    68
                  </Typography>
                </Grid>
              </StatusContainer>
            </ContentContainer>
          </SidebarPaper>
        </Grid>

        {/* Vendors */}
        <Grid item xs={12} sm={6}>
          <SidebarPaper>
            <Sidebar />
            <ContentContainer>
              <NumberText>68</NumberText>
              <LabelText>Vendors</LabelText>
              <StatusContainer container marginRight={-40}>
                <Grid item>
                  <Typography variant="h6">Active</Typography>
                  <Typography variant="body1" fontWeight="bold">
                    130
                  </Typography>
                </Grid>
                <Divider />
                <Grid item>
                  <Typography variant="h6">Inactive</Typography>
                  <Typography variant="body1" fontWeight="bold">
                    68
                  </Typography>
                </Grid>
              </StatusContainer>
            </ContentContainer>
          </SidebarPaper>
        </Grid>

        {/* Equipments */}
        <Grid item xs={12} sm={6}>
          <SidebarPaper>
            <Sidebar />
            <ContentContainer>
              <NumberText>128</NumberText>
              <LabelText>Equipments</LabelText>
              <StatusContainer container marginRight={-30}>
                <Grid item>
                  <Typography variant="h6">Active</Typography>
                  <Typography variant="body1" fontWeight="bold">
                    128
                  </Typography>
                </Grid>
                <Divider />
                <Grid item>
                  <Typography variant="h6">Paused</Typography>
                  <Typography variant="body1" fontWeight="bold">
                    02
                  </Typography>
                </Grid>
                <Divider />
                <Grid item>
                  <Typography variant="h6">On Rent</Typography>
                  <Typography variant="body1" fontWeight="bold">
                    68
                  </Typography>
                </Grid>
              </StatusContainer>
            </ContentContainer>
          </SidebarPaper>
        </Grid>
      </Grid>
    </>
  );
};

export default Dashboard;
