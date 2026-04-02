import { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Card,
  Alert
} from "@mui/material";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState("");

  const navigate = useNavigate();

  const login = () => {
    setErro("");

    fetch("http://127.0.0.1:8000/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })
      .then(async (res) => {
        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.message || "Erro no login");
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/");
      })
      .catch(() => {
        setErro("Email ou senha inválidos");
      });
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #3e2723, #8B4513)",
        px: 2
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            p: { xs: 3, sm: 5 },
            borderRadius: 4,
            boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
            backdropFilter: "blur(10px)",
          }}
        >
          {/* TÍTULO */}
          <Typography
            variant="h4"
            sx={{
              mb: 1,
              textAlign: "center",
              fontWeight: 700,
              color: "#3e2723"
            }}
          >
            Bem-vindo
          </Typography>

          <Typography
            sx={{
              mb: 3,
              textAlign: "center",
              color: "gray"
            }}
          >
            Faça login para continuar
          </Typography>

          {/* ERRO */}
          {erro && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {erro}
            </Alert>
          )}

          {/* EMAIL */}
          <TextField
            fullWidth
            label="Email"
            variant="outlined"
            sx={{ mb: 2 }}
            onChange={(e) => setEmail(e.target.value)}
          />

          {/* SENHA */}
          <TextField
            fullWidth
            label="Senha"
            type="password"
            variant="outlined"
            sx={{ mb: 2 }}
            onChange={(e) => setPassword(e.target.value)}
          />

          {/* BOTÃO */}
          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 1,
              py: 1.5,
              fontWeight: 600,
              borderRadius: 2,
              background: "linear-gradient(135deg, #8B4513, #5d4037)",
              transition: "0.3s",
              "&:hover": {
                background: "linear-gradient(135deg, #5d4037, #3e2723)",
                transform: "scale(1.02)"
              }
            }}
            onClick={login}
          >
            Entrar
          </Button>
        </Card>
      </Container>
    </Box>
  );
}

export default Login;