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

function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});
  const [msg, setMsg] = useState("");

  const navigate = useNavigate();

  const validar = () => {
    let newErrors = {};

    if (!form.name.match(/^[A-Za-zÀ-ÿ\s]{3,}$/)) {
      newErrors.name =
        "Nome inválido (mínimo 3 letras, sem números ou caracteres especiais)";
    }

    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      newErrors.email = "Email inválido";
    }

    if (form.password.length < 6) {
      newErrors.password = "Senha deve ter no mínimo 6 caracteres";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNameChange = (e) => {
    const value = e.target.value.replace(/[^A-Za-zÀ-ÿ\s]/g, "");
    setForm({ ...form, name: value });
  };

  const handleNamePaste = (e) => {
    const paste = e.clipboardData.getData("text");
    if (/[^A-Za-zÀ-ÿ\s]/.test(paste)) {
      e.preventDefault();
    }
  };

  const register = () => {
    setMsg("");

    if (!validar()) return;

    fetch("http://127.0.0.1:8000/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    })
      .then(async (res) => {
        const data = await res.json();

        if (!res.ok) {
          setErrors(data.errors || {});
          throw new Error();
        }

        setMsg("Conta criada com sucesso!");
        setTimeout(() => navigate("/login"), 1500);
      })
      .catch(() => {});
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
            Criar Conta
          </Typography>

          <Typography
            sx={{
              mb: 3,
              textAlign: "center",
              color: "gray"
            }}
          >
            Cadastre-se para sugerir músicas
          </Typography>

          {/* MENSAGEM SUCESSO */}
          {msg && (
            <Alert severity="success" sx={{ mb: 2 }}>
              {msg}
            </Alert>
          )}

          {/* NOME */}
          <TextField
            fullWidth
            label="Nome"
            variant="outlined"
            sx={{ mb: 2 }}
            error={!!errors.name}
            helperText={errors.name}
            value={form.name}
            onChange={handleNameChange}
            onPaste={handleNamePaste}
          />

          {/* EMAIL */}
          <TextField
            fullWidth
            label="Email"
            variant="outlined"
            sx={{ mb: 2 }}
            error={!!errors.email}
            helperText={errors.email}
            value={form.email}
            onChange={(e) =>
              setForm({ ...form, email: e.target.value })
            }
          />

          {/* SENHA */}
          <TextField
            fullWidth
            label="Senha"
            type="password"
            variant="outlined"
            sx={{ mb: 2 }}
            error={!!errors.password}
            helperText={errors.password}
            value={form.password}
            onChange={(e) =>
              setForm({ ...form, password: e.target.value })
            }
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
            onClick={register}
          >
            Cadastrar
          </Button>

          {/* LINK LOGIN */}
          <Typography
            sx={{
              mt: 3,
              textAlign: "center",
              fontSize: 14
            }}
          >
            Já tem conta?{" "}
            <span
              style={{
                color: "#8B4513",
                cursor: "pointer",
                fontWeight: 600
              }}
              onClick={() => navigate("/login")}
            >
              Fazer login
            </span>
          </Typography>
        </Card>
      </Container>
    </Box>
  );
}

export default Register;