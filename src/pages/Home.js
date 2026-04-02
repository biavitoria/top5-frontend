import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Card,
  Button,
  TextField,
  Box,
  Avatar,
  Pagination,
  Snackbar,
  Alert,
  IconButton,
  Chip
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import SaveIcon from "@mui/icons-material/Save";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const [top5, setTop5] = useState([]);
  const [outras, setOutras] = useState({ data: [], last_page: 1 });
  const [page, setPage] = useState(1);
  const [url, setUrl] = useState("");
  const [snack, setSnack] = useState({ open: false, message: "", severity: "info" });

  const [editando, setEditando] = useState(null);
  const [novoTitulo, setNovoTitulo] = useState("");
  const [novoLink, setNovoLink] = useState("");

  const token = localStorage.getItem("token");
  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = Boolean(user?.is_admin);
  const navigate = useNavigate();

  const getYoutubeId = (url) => {
    const regExp = /(?:youtube\.com.*(?:\?|&)v=|youtu\.be\/)([^&]+)/;
    const match = url.match(regExp);
    return match ? match[1] : null;
  };

  const carregar = () => {
    fetch("http://127.0.0.1:8000/api/musicas/top5")
      .then(res => res.json())
      .then(data => setTop5(data.data || data));

    fetch(`http://127.0.0.1:8000/api/musicas/outras?page=${page}`)
      .then(res => res.json())
      .then(data => {
        setOutras({
          data: data.data || data,
          last_page: data.last_page || 1
        });
      });
  };

  useEffect(() => {
    carregar();
  }, [page]);

  const enviarMusica = async () => {
    if (!token) return;

    const res = await fetch("http://127.0.0.1:8000/api/musicas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({ youtube_url: url })
    });

    if (res.ok) {
      setSnack({ open: true, message: "Música enviada!", severity: "success" });
      setUrl("");
      carregar();
    } else {
      setSnack({ open: true, message: "Erro ao enviar", severity: "error" });
    }
  };

  const excluir = (id) => {
    fetch(`http://127.0.0.1:8000/api/musicas/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` }
    }).then(() => {
      setSnack({ open: true, message: "Excluído!", severity: "success" });
      carregar();
    });
  };

  const salvar = (id) => {
    fetch(`http://127.0.0.1:8000/api/musicas/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        titulo: novoTitulo,
        youtube_url: novoLink
      })
    }).then(() => {
      setEditando(null);
      setSnack({ open: true, message: "Atualizado!", severity: "success" });
      carregar();
    });
  };

  const formatViews = (views) => {
    if (!views) return "0";

    if (views >= 1000000) return (views / 1000000).toFixed(1) + "M";
    if (views >= 1000) return (views / 1000).toFixed(1) + "K";

    return views;
  };

  return (
    <Box sx={{ background: "#f6f1eb", minHeight: "100vh" }}>

      {/* HERO */}
      <Box sx={{
        height: 260,
        backgroundImage: "url('https://raw.githubusercontent.com/jansenfelipe/top5-tiao-carreiro/refs/heads/master/public/background.jpg')",
        backgroundSize: "cover",
        filter: "sepia(0.4) saturate(1.2)",
        position: "relative",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
      }}>
        <Box sx={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to bottom, rgba(41, 20, 1, 0.74), rgba(58, 30, 2, 0.85))"
        }} />
        <Box sx={{ zIndex: 2, textAlign: "center", color: "white" }}>
          <Avatar src="https://akamai.sscdn.co/uploadfile/letras/albuns/5/6/3/4/175031694541530.jpg"
            sx={{ width: 100, height: 100, margin: "auto", border: "3px solid white" }}
          />
          <Typography variant="h4" sx={{ mt: 2, fontWeight: 600 }}>
            Top 5 Músicas Mais Tocadas
          </Typography>
          <Typography variant="p" sx={{fontSize: 20, mt: 2, fontWeight: 600 }}>
            Tião Carreiro & Pardinho
          </Typography>
        </Box>
      </Box>

      <Container maxWidth="md" sx={{ mt: 4 }}>

        {/* INPUT */}
        {token ? (
          <Card sx={{ p: 3, mb: 4, borderRadius: 4, boxShadow: 3 }}>
            <Typography sx={{ mb: 2, fontWeight: 500 }}>
              Sugerir nova música
            </Typography>

            <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", sm: "row" }
              }}>
              <TextField
                fullWidth
                placeholder="Link do YouTube"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
              />
              <Button
                variant="contained"
                onClick={enviarMusica}
                sx={{ background: "#6d4c41", px: 4 }}
              >
                Enviar
              </Button>
            </Box>
          </Card>
        ) : (
          <Card
            sx={{
              p: 3,
              mb: 4,
              borderRadius: 4,
              boxShadow: 3,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",   // centraliza horizontal
              justifyContent: "center", // centraliza vertical (se tiver altura)
              textAlign: "center"     // centraliza texto
            }}
          >
            <Typography sx={{ fontWeight: 500 }}>
              Faça login para sugerir uma música
            </Typography>

            <Button
              variant="contained"
              onClick={() => navigate("/login")}
              sx={{ mt: 2, background: "#6d4c41" }}
            >
              Ir para login
            </Button>
          </Card>
        )}

        {/* TOP 5 */}
        {top5.map((m, i) => {
          const thumb = getYoutubeId(m.youtube_url);

          return (
            <Card
              key={m.id}
              sx={{
                mb: 2,
                p: 2,
                borderRadius: 4,
                display: "flex",
                gap: 2,
                alignItems: "center",
                flexWrap: "wrap",
                boxShadow: 3,
                transition: "0.2s",
                cursor: "pointer",

                "&:hover": {
                  transform: "scale(1.01)",
                  boxShadow: 6
                }
              }}
            >
              {/* RANK */}
              <Typography sx={{
                fontSize: 22,
                fontWeight: 700,
                color: "#6d4c41",
                width: 30,
                textAlign: "center"
              }}>
                {i + 1}
              </Typography>

              {/* THUMB */}
              <img
                src={`https://img.youtube.com/vi/${thumb}/hqdefault.jpg`}
                style={{
                  width: "100%",
                  maxWidth: 120,
                  height: "auto",
                  objectFit: "cover",
                  borderRadius: 10
                }}
              />

              {/* INFO */}
              <Box sx={{ flex: 1 }}>
                {editando === m.id ? (
                  <>
                    <TextField
                      fullWidth
                      value={novoTitulo}
                      onChange={(e) => setNovoTitulo(e.target.value)}
                      sx={{ mb: 1 }}
                    />
                    <TextField
                      fullWidth
                      value={novoLink}
                      onChange={(e) => setNovoLink(e.target.value)}
                    />
                  </>
                ) : (
                  <>
                    {/* TÍTULO */}
                    <Typography
                      sx={{
                        fontWeight: 600,
                        fontSize: 16,
                        lineHeight: 1.2,
                        transition: "0.2s",
                        wordBreak: "break-word",

                        ".MuiCard-root:hover &": {
                          color: "#6d4c41"
                        }
                      }}
                    >
                      {m.titulo}
                    </Typography>

                    {/* VIEWS */}
                    <Typography sx={{
                      fontSize: 12,
                      color: "#777",
                      mt: 0.5
                    }}>
                      {formatViews(m.views)} visualizações
                    </Typography>
                  </>
                )}
              </Box>

              {/* PLAY */}
              <Button
                href={m.youtube_url}
                target="_blank"
                sx={{
                  minWidth: 0,
                  background: "#6d4c41",
                  color: "white",
                  borderRadius: "10px",
                  width: 50,
                  height: 35,
                  ":hover": { background: "#5d4037" }
                }}
              >
                ▶
              </Button>

              {/* ADMIN */}
              {!!isAdmin && (
                <>
                  {editando === m.id ? (
                    <IconButton onClick={() => salvar(m.id)}>
                      <SaveIcon />
                    </IconButton>
                  ) : (
                    <IconButton onClick={() => {
                      setEditando(m.id);
                      setNovoTitulo(m.titulo);
                      setNovoLink(m.youtube_url);
                    }}>
                      <EditIcon />
                    </IconButton>
                  )}

                  <IconButton onClick={() => excluir(m.id)}>
                    <DeleteIcon />
                  </IconButton>
                </>
              )}
            </Card>
          );
        })}

        {/* OUTRAS */}
        <Typography sx={{ mt: 4, mb: 2, fontWeight: 600 }}>
          Outras músicas
        </Typography>

        {outras.data.map((m) => {
          const thumb = getYoutubeId(m.youtube_url);

          return (
            <Card key={m.id} sx={{
              mb: 1,
              p: 2,
              borderRadius: 3,
              display: "flex",
              alignItems: "center",
              gap: 2,
              background: "#fff",
              opacity: 0.9
            }}>
              {/* THUMB PEQUENA */}
              <img
                src={`https://img.youtube.com/vi/${thumb}/hqdefault.jpg`}
                style={{ width: 70, borderRadius: 8 }}
              />

              {/* CONTEÚDO */}
              {editando === m.id ? (
                <Box sx={{ flex: 1 }}>
                  <TextField
                    fullWidth
                    value={novoTitulo}
                    onChange={(e) => setNovoTitulo(e.target.value)}
                    sx={{ mb: 1 }}
                  />
                  <TextField
                    fullWidth
                    value={novoLink}
                    onChange={(e) => setNovoLink(e.target.value)}
                  />
                </Box>
              ) : (
                <Typography sx={{ flex: 1 }}>
                  {m.titulo}
                </Typography>
              )}

              {/* AÇÕES */}
              <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
                <Button href={m.youtube_url} target="_blank">
                  ▶
                </Button>

                {!!isAdmin && (
                  <>
                    {editando === m.id ? (
                      <IconButton onClick={() => salvar(m.id)}>
                        <SaveIcon />
                      </IconButton>
                    ) : (
                      <IconButton onClick={() => {
                        setEditando(m.id);
                        setNovoTitulo(m.titulo);
                        setNovoLink(m.youtube_url);
                      }}>
                        <EditIcon />
                      </IconButton>
                    )}

                    <IconButton onClick={() => excluir(m.id)}>
                      <DeleteIcon />
                    </IconButton>
                  </>
                )}
              </Box>
            </Card>
          );
        })}

        <Box sx={{ display: "flex", justifyContent: "center", mt: 3 }}>
          <Pagination
            count={outras.last_page}
            page={page}
            onChange={(e, v) => setPage(v)}
          />
        </Box>
      </Container>

      <Snackbar
        open={snack.open}
        autoHideDuration={3000}
        onClose={() => setSnack({ ...snack, open: false })}
      >
        <Alert severity={snack.severity}>
          {snack.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Home;