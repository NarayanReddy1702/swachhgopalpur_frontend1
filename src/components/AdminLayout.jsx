import React, { useMemo } from "react";
import {
  Typography,
  Card,
  CardContent,
  Grid,
  Container,
  Paper,
} from "@mui/material";
import Header from "./Header";
import Navigation from "./Navigation";
import Footer from "./Footer";
import StatusTable from "./StatusTables";

const AdminLayout = ({
  userRole,
  tableName,
  tableColumns,
  tableRows,
  loading,
  onEdit,
  setSelectedRow,
  rawUpdate,
}) => {
  // Calculate Stock for all rows (existing and updated)
  const calculatedRows = useMemo(() => {
    return tableRows?.map((row) => {
      const generation = Number(row.moKhataGeneration) || 0;
      const sold = Number(row.sold) || 0;
      return {
        ...row,
        moKhataStock: generation - sold, // Stock = Generation - Sold
        sold,
      };
    });
  }, [tableRows]);

  return (
    <>
      <Header />
      <Navigation userRole={userRole} />
      <Container maxWidth="xl">
        <Card sx={{ mb: 3, mt: 6 }}>
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  mb={2}
                  sx={{ fontSize: { xs: "1.2rem", md: "1.5rem" } }}
                >
                  {tableName}
                </Typography>

                <Paper
                  sx={{
                    minHeight: "350px",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {loading ? (
                    <Typography p={3}>Loading...</Typography>
                  ) : calculatedRows?.length > 0 ? (
                    <StatusTable
                      columns={tableColumns}
                      rows={calculatedRows} // <-- use calculated rows
                      onEdit={onEdit}
                      onUpdate={rawUpdate} // <-- handleUpdate
                      updateButtonColor="#f97316"
                    />
                  ) : (
                    <Typography p={3}>No data found.</Typography>
                  )}
                </Paper>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Container>
      <Footer />
    </>
  );
};

export default AdminLayout;
