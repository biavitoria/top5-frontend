import { AppBar, Toolbar, Typography, Button, Box, Avatar } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";


function Navbar() {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/");
    window.location.reload();
  };

  return (
    <AppBar position="static" sx={{ background: "#8B4513" }}>
      <Toolbar sx={{ flexWrap: "wrap", gap: 1 }}>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          <Box sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            flexGrow: 1,
            minWidth: 0
          }}>
            <Avatar src="https://i.ytimg.com/vi/VWxq5qUP8x0/hqdefault.jpg"
              sx={{
                width: { xs: 50, sm: 80 },
                height: { xs: 50, sm: 80 },
                margin: 1,
                border: "3px solid white"
              }}
            />
            <Typography
              sx={{
                fontSize: { xs: 16, sm: 27 },
                fontWeight: 600,
                display: { xs: "none", sm: "block" }
              }}
            >
              Tião Carreiro & Pardinho
            </Typography>
          </Box>
        </Typography>

        <Box sx={{
          display: "flex",
          gap: 1,
          flexWrap: "wrap",
          justifyContent: "flex-end"
        }}>
          <Button sx={{ fontSize: { xs: 12, sm: 14 } }} color="inherit" component={Link} to="/">
            Home
          </Button>

          {!token && (
            <>
              <Button sx={{ fontSize: { xs: 12, sm: 14 } }} color="inherit" component={Link} to="/login">Login</Button>
              <Button sx={{ fontSize: { xs: 12, sm: 14 } }} color="inherit" component={Link} to="/register">Cadastrar</Button>
            </>
          )}

          {/* ADMIN */}
          {user?.is_admin === 1 && (
            <Button sx={{ fontSize: { xs: 12, sm: 14 } }} color="inherit" component={Link} to="/admin">
              Admin
            </Button>
          )}

          {/* QUALQUER USUÁRIO LOGADO */}
          {token && (
            <Button sx={{ fontSize: { xs: 12, sm: 14 } }} color="inherit" onClick={logout}>
              Sair
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;

