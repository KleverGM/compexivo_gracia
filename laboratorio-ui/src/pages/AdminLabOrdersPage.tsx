import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, Alert,
  Select, MenuItem, FormControl, InputLabel, Chip
} from "@mui/material";

import { 
  type LabOrder, 
  type LabOrderStatus,
  listLabOrdersApi, 
  createLabOrderApi, 
  updateLabOrderApi 
} from "../api/labOrders.api";
import { type LabTest, listLabTestsApi } from "../api/labTests.api";

export default function AdminLabOrdersPage() {
  const [orders, setOrders] = useState<LabOrder[]>([]);
  const [tests, setTests] = useState<LabTest[]>([]);
  const [patientName, setPatientName] = useState("");
  const [selectedTestId, setSelectedTestId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const loadOrders = async () => {
    try {
      setError("");
      const data = await listLabOrdersApi();
      setOrders(data.results);
    } catch {
      setError("No se pudo cargar lab orders. ¿Login? ¿Token admin?");
    }
  };

  const loadTests = async () => {
    try {
      const data = await listLabTestsApi();
      setTests(data.results.filter(t => t.is_available));
    } catch {
      console.error("Error loading tests");
    }
  };

  useEffect(() => {
    loadOrders();
    loadTests();
  }, []);

  const createOrder = async () => {
    try {
      setError("");
      if (!patientName.trim()) return setError("Patient name es requerido");
      if (!selectedTestId) return setError("Seleccione un test");

      await createLabOrderApi({
        test: selectedTestId,
        patient_name: patientName.trim(),
        source: "WEB",
      });

      setPatientName("");
      setSelectedTestId(null);
      await loadOrders();
    } catch {
      setError("No se pudo crear order. ¿Token admin?");
    }
  };

  const updateStatus = async (id: number, newStatus: LabOrderStatus) => {
    try {
      setError("");
      await updateLabOrderApi(id, { status: newStatus, source: "WEB" });
      await loadOrders();
    } catch {
      setError("No se pudo actualizar status.");
    }
  };

  const statusColors: Record<LabOrderStatus, "default" | "primary" | "warning" | "success" | "error"> = {
    CREATED: "primary",
    Processing: "warning",
    Completed: "success",
    Cancelled: "error",
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Lab Orders (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField
              label="Patient Name"
              value={patientName}
              onChange={(e) => setPatientName(e.target.value)}
              fullWidth
              placeholder="Juan Pérez"
            />
            
            <FormControl fullWidth>
              <InputLabel>Select Test</InputLabel>
              <Select
                value={selectedTestId || ""}
                onChange={(e) => setSelectedTestId(e.target.value as number)}
                label="Select Test"
              >
                <MenuItem value="">
                  <em>Seleccione un test</em>
                </MenuItem>
                {tests.map((test) => (
                  <MenuItem key={test.id} value={test.id}>
                    {test.test_name} - ${test.price}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <Button variant="contained" onClick={createOrder}>Crear Orden</Button>
            <Button variant="outlined" onClick={loadOrders}>Refrescar</Button>
          </Stack>
        </Stack>

        <Typography variant="h6" sx={{ mb: 2, mt: 3 }}>Órdenes Recientes</Typography>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Patient</TableCell>
              <TableCell>Test</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell align="right">Cambiar Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {orders.map((order) => (
              <TableRow key={order.id}>
                <TableCell>{order.id}</TableCell>
                <TableCell>{order.patient_name}</TableCell>
                <TableCell>{order.test_name}</TableCell>
                <TableCell>
                  <Chip 
                    label={order.status} 
                    color={statusColors[order.status]} 
                    size="small" 
                  />
                </TableCell>
                <TableCell>{new Date(order.created_at).toLocaleString()}</TableCell>
                <TableCell align="right">
                  <Stack direction="row" spacing={1} justifyContent="flex-end">
                    {order.status !== "Processing" && (
                      <Button 
                        size="small" 
                        variant="outlined" 
                        color="warning"
                        onClick={() => updateStatus(order.id, "Processing")}
                      >
                        Processing
                      </Button>
                    )}
                    {order.status !== "Completed" && (
                      <Button 
                        size="small" 
                        variant="outlined" 
                        color="success"
                        onClick={() => updateStatus(order.id, "Completed")}
                      >
                        Complete
                      </Button>
                    )}
                    {order.status !== "Cancelled" && (
                      <Button 
                        size="small" 
                        variant="outlined" 
                        color="error"
                        onClick={() => updateStatus(order.id, "Cancelled")}
                      >
                        Cancel
                      </Button>
                    )}
                  </Stack>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}
