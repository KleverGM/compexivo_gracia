import { Container, Paper, Typography, Stack, Button } from "@mui/material";
import { Link } from "react-router-dom";

export default function AdminHomePage() {
  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Panel Admin</Typography>

        <Typography variant="h6" sx={{ mb: 1, mt: 2 }}>Laboratorio (PostgreSQL)</Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
          <Button variant="contained" color="primary" component={Link} to="/admin/lab-tests">CRUD Lab Tests</Button>
          <Button variant="contained" color="primary" component={Link} to="/admin/lab-orders">CRUD Lab Orders</Button>
        </Stack>
      </Paper>
    </Container>
  );
}