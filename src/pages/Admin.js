import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import TextField from '@mui/material/TextField';
import {
  Container,
  Typography,
  Card,
  Button,
  Box,
  Chip,
  Link
} from "@mui/material";

function Admin() {
  const [musicas, setMusicas] = useState([]);
  const [editando, setEditando] = useState(null);
  const [novoTitulo, setNovoTitulo] = useState("");
  const [novoLink, setNovoLink] = useState("");
  const token = localStorage.getItem("token");

  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const carregar = () => {
    fetch("http://127.0.0.1:8000/api/musicas/pendentes", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => setMusicas(data.data || data));
  };

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (!user.is_admin) {
      alert("Acesso restrito ao administrador");
      navigate("/");
      return;
    }

    carregar();
  }, []);

  const aprovar = (id) => {
    fetch(`http://127.0.0.1:8000/api/musicas/${id}/aprovar`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${token}` },
    }).then(() => carregar());
  };

  const reprovar = (id) => {
    fetch(`http://127.0.0.1:8000/api/musicas/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    }).then(() => carregar());
  };

  const salvar = (id) => {
    fetch(`http://127.0.0.1:8000/api/musicas/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        titulo: novoTitulo,
        youtube_url: novoLink,
      }),
    }).then(() => {
      setEditando(null);
      carregar();
    });
  };

  return (
    <Box sx={{ background: "#f4f4f4", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="md">

        {/* TÍTULO */}
        <Typography variant="h4" sx={{ mb: 4, fontWeight: 600 }}>
          Painel Administrativo
        </Typography>

        {/* SEM DADOS */}
        {musicas.length === 0 && (
          <Card sx={{ p: 3, textAlign: "center" }}>
            <Typography>Nenhuma sugestão pendente</Typography>
          </Card>
        )}

        {/* LISTA */}
        {Array.isArray(musicas) && musicas.length > 0 ? (
          musicas.map((musica) => (
            <Card
              key={musica.id}
              sx={{
                p: 3,
                mb: 3,
                borderRadius: 3,
                boxShadow: 3,
                transition: "0.2s",
                "&:hover": { boxShadow: 6 },
              }}
            >
              <Box sx={{ mb: 2 }}>
                {editando === musica.id ? (
                  <TextField
                    fullWidth
                    value={novoTitulo}
                    onChange={(e) => setNovoTitulo(e.target.value)}
                  />
                ) : (
                  <Typography variant="h6">{musica.titulo}</Typography>
                )}
                <Chip
                  label="Sugestão pendente"
                  color="warning"
                  size="small"
                  sx={{ mt: 1 }}
                />
              </Box>

              <Typography sx={{ fontSize: 14, color: "#666" }}>Link:</Typography>
              <Link
                href={musica.youtube_url}
                target="_blank"
                underline="hover"
                sx={{ display: "block", mb: 2 }}
              >
                {musica.youtube_url}
              </Link>

              <Typography sx={{ fontSize: 14, color: "#666" }}>Sugerido por:</Typography>
              <Typography sx={{ mb: 2 }}>
                {musica.user?.name || "Usuário desconhecido"}
              </Typography>

              <Box sx={{ display: "flex", gap: 2 }}>
                <Button
                  variant="contained"
                  color="success"
                  onClick={() => aprovar(musica.id)}
                >
                  Aprovar
                </Button>

                <Button
                  variant="contained"
                  color="error"
                  onClick={() => reprovar(musica.id)}
                >
                  Reprovar
                </Button>

                {editando === musica.id ? (
                  <Button variant="outlined" onClick={() => salvar(musica.id)}>Salvar</Button>
                ) : (
                  <Button
                    onClick={() => {
                      setEditando(musica.id);
                      setNovoTitulo(musica.titulo);
                      setNovoLink(musica.youtube_url);
                    }}
                    variant="outlined"
                  >
                    Editar
                  </Button>
                )}
              </Box>
            </Card>
          ))
        ) : (
          <Card sx={{ p: 3, textAlign: "center" }}>
            <Typography>Nenhuma sugestão pendente</Typography>
          </Card>
        )}
      </Container>
    </Box>
  );
}

export default Admin;
