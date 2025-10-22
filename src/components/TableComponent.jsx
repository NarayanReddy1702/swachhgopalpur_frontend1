import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  IconButton,
  Dialog,
  DialogContent,
  DialogTitle,
  Box,
  Typography,
  Divider,
  Chip,
} from "@mui/material";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";
import CloseIcon from "@mui/icons-material/Close";

const TableComponent = ({ columns, rows }) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [openImage, setOpenImage] = useState(false);
  const [selectedImage, setSelectedImage] = useState("");

  const handleChangePage = (_, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleOpenImage = (imageSrc) => {
    const defaultImage =
      "https://media.licdn.com/dms/image/v2/C4D03AQEeEyYzNtDq7g/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1524234561685?e=2147483647&v=beta&t=uHzeaBv3V2z6Tp6wvhzGABlTs9HR-SP-tEX1UbYNn4Q";
    setSelectedImage(imageSrc || defaultImage);
    setOpenImage(true);
  };

  const handleCloseImage = () => {
    setOpenImage(false);
    setSelectedImage("");
  };

  const getStatusColor = (status) => {
    // Orange-600 color
    const orange600 = "#f97316";
    switch ((status || "").toLowerCase()) {
      case "started":
      case "in progress":
        return orange600;
      case "done":
        return "#4CAF50";
      default:
        return "#B0BEC5";
    }
  };

  const formatDateTime = (isoString) => {
    if (!isoString) return "";
    const date = new Date(isoString);
    const options = {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    };
    return date.toLocaleString("en-GB", options).replace(",", "");
  };

  return (
    <>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {columns.map((col) => (
                <TableCell
                  key={col.id}
                  sx={{
                    color: "black",
                    fontWeight: "bold",
                    width: col.width || "auto",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    padding: "10px",
                    textAlign: "center",
                  }}
                >
                  {col.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          <TableBody>
            {rows
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, index) => (
                <TableRow
                  key={index}
                  sx={{
                    backgroundColor: index % 2 === 0 ? "#f5f5f5" : "white",
                    "&:hover": {
                      backgroundColor: "#e3f2fd",
                      cursor: "pointer",
                    },
                  }}
                >
                  {columns.map((col) => (
                    <TableCell
                      key={col.id}
                      sx={{ padding: "10px", textAlign: "center" }}
                    >
                      {col.id === "photo" ? (
                        <IconButton
                          onClick={() => handleOpenImage(row[col.id])}
                        >
                          <PhotoCameraIcon color="primary" />
                        </IconButton>
                      ) : col.id === "status" ? (
                        <Chip
                          label={row[col.id]}
                          sx={{
                            backgroundColor: getStatusColor(row[col.id]),
                            color: "white",
                            fontWeight: "bold",
                          }}
                        />
                      ) : col.id === "dateTime" ? (
                        formatDateTime(row[col.id])
                      ) : col.id === "currentStock" ? (
                        `${row.currentStock} KG`
                      ) : (
                        row[col.id]
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box display="flex" justifyContent="flex-end" p={1} bgcolor="#f5f5f5">
        <TablePagination
          rowsPerPageOptions={[15, 20, 25]}
          component="div"
          count={rows.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Box>

      <Dialog
        open={openImage}
        onClose={handleCloseImage}
        maxWidth="auto"
        fullWidth
        BackdropProps={{ sx: { backgroundColor: "rgba(137, 137, 137, 0.7)" } }}
        sx={{
          "& .MuiDialog-paper": {
            width: "auto",
            maxWidth: selectedImage ? "100%" : "xs",
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 1,
          }}
        >
          <Typography variant="h6">Selected Image</Typography>
          <Divider />
          <IconButton onClick={handleCloseImage} sx={{ color: "black" }}>
            <CloseIcon />
          </IconButton>
        </DialogTitle>

        <DialogContent
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: 2,
          }}
        >
          {selectedImage ? (
            <img
              src={selectedImage}
              alt="Captured"
              style={{
                width: "100%",
                maxWidth: "350px",
                maxHeight: "350px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
          ) : (
            <Typography variant="body1" align="center">
              No Image Available
            </Typography>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};

export default TableComponent;
