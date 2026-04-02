// src/Home.test.js
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Home from "./pages/Home";

test("mostra título Top 5 Músicas Mais Tocadas", () => {
  render(<Home />);
  // Procura pelo título que realmente existe no seu Home.js
  expect(screen.getByText(/Top 5 Músicas Mais Tocadas/i)).toBeInTheDocument();
});

test("mostra o nome do artista", () => {
  render(<Home />);
  // Procura pelo artista que aparece no seu Home.js
  expect(screen.getByText(/Tião Carreiro & Pardinho/i)).toBeInTheDocument();
});

test("mostra seção Outras músicas", () => {
  render(<Home />);
  // Procura pelo texto "Outras músicas"
  expect(screen.getByText(/Outras músicas/i)).toBeInTheDocument();
});