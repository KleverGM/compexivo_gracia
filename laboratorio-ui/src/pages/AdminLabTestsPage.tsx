import { useEffect, useState } from "react";
import {
  Container, Paper, Typography, TextField, Button, Stack,
  Table, TableHead, TableRow, TableCell, TableBody, IconButton, Alert, Checkbox, FormControlLabel
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

import { type LabTest, listLabTestsApi, createLabTestApi, updateLabTestApi, deleteLabTestApi } from "../api/labTests.api";

export default function AdminLabTestsPage() {
  const [items, setItems] = useState<LabTest[]>([]);
  const [testName, setTestName] = useState("");
  const [sampleType, setSampleType] = useState("");
  const [price, setPrice] = useState("");
  const [isAvailable, setIsAvailable] = useState(true);
  const [editId, setEditId] = useState<number | null>(null);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await listLabTestsApi();
      setItems(data.results);
    } catch {
      setError("No se pudo cargar lab tests. ¿Login? ¿Token admin?");
    }
  };

  useEffect(() => { load(); }, []);

  const save = async () => {
    try {
      setError("");
      if (!testName.trim()) return setError("Test name es requerido");
      if (!sampleType.trim()) return setError("Sample type es requerido");
      if (!price.trim()) return setError("Price es requerido");

      const payload = {
        test_name: testName.trim(),
        sample_type: sampleType.trim(),
        price: price.trim(),
        is_available: isAvailable,
      };

      if (editId) await updateLabTestApi(editId, payload);
      else await createLabTestApi(payload);

      setTestName("");
      setSampleType("");
      setPrice("");
      setIsAvailable(true);
      setEditId(null);
      await load();
    } catch {
      setError("No se pudo guardar lab test. ¿Token admin?");
    }
  };

  const startEdit = (item: LabTest) => {
    setEditId(item.id);
    setTestName(item.test_name);
    setSampleType(item.sample_type);
    setPrice(item.price);
    setIsAvailable(item.is_available);
  };

  const remove = async (id: number) => {
    try {
      setError("");
      await deleteLabTestApi(id);
      await load();
    } catch {
      setError("No se pudo eliminar lab test. ¿Órdenes asociadas? ¿Token admin?");
    }
  };

  const clearForm = () => {
    setTestName("");
    setSampleType("");
    setPrice("");
    setIsAvailable(true);
    setEditId(null);
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Admin Lab Tests (Privado)</Typography>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

        <Stack spacing={2} sx={{ mb: 2 }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField
              label="Test Name"
              value={testName}
              onChange={(e) => setTestName(e.target.value)}
              fullWidth
              placeholder="Hemograma completo"
            />
            <TextField
              label="Sample Type"
              value={sampleType}
              onChange={(e) => setSampleType(e.target.value)}
              fullWidth
              placeholder="Sangre"
            />
          </Stack>

          <Stack direction={{ xs: "column", md: "row" }} spacing={2}>
            <TextField
              label="Price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              type="number"
              placeholder="25.00"
              sx={{ width: 220 }}
            />
            <FormControlLabel
              control={<Checkbox checked={isAvailable} onChange={(e) => setIsAvailable(e.target.checked)} />}
              label="Available"
            />

            <Button variant="contained" onClick={save}>{editId ? "Actualizar" : "Crear"}</Button>
            <Button variant="outlined" onClick={clearForm}>Limpiar</Button>
            <Button variant="outlined" onClick={load}>Refrescar</Button>
          </Stack>
        </Stack>

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Test Name</TableCell>
              <TableCell>Sample Type</TableCell>
              <TableCell>Price</TableCell>
              <TableCell>Available</TableCell>
              <TableCell align="right">Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>{item.id}</TableCell>
                <TableCell>{item.test_name}</TableCell>
                <TableCell>{item.sample_type}</TableCell>
                <TableCell>${item.price}</TableCell>
                <TableCell>{item.is_available ? "✓" : "✗"}</TableCell>
                <TableCell align="right">
                  <IconButton onClick={() => startEdit(item)}><EditIcon /></IconButton>
                  <IconButton onClick={() => remove(item.id)}><DeleteIcon /></IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}
