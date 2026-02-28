import { Container, Paper, Typography, List, ListItem, ListItemText } from "@mui/material";

export default function AboutPage() {
  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Acerca de</Typography>

        <Typography variant="body1" sx={{ mb: 2 }}>
          Endpoints PostgreSQL usados:
        </Typography>

        <List dense>
          <ListItem><ListItemText primary="GET /api/lab-orders/ (público, paginado)" /></ListItem>
          <ListItem><ListItemText primary="POST /api/auth/login/ (JWT)" /></ListItem>
          <ListItem><ListItemText primary="CRUD /api/lab-tests/ (admin, paginado en LIST)" /></ListItem>
          <ListItem><ListItemText primary="CRUD /api/lab-orders/ (admin, paginado en LIST)" /></ListItem>
        </List>

        <Typography variant="body2" color="text.secondary">
          Base URL: VITE_API_BASE_URL. Arquitectura híbrida: PostgreSQL + MongoDB.
        </Typography>
      </Paper>
    </Container>
  );
}