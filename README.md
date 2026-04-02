# 🎵 Top 5 músicas – Frontend (React)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Node.js-16+-339933?logo=node.js)
![Docker](https://img.shields.io/badge/Docker-Enabled-2496ED?logo=docker)
![Status](https://img.shields.io/badge/Status-Active-success)

![demo](https://github.com/user-attachments/assets/2f47e293-bc3d-4051-bc04-549725ffbf4f)



Aplicação web desenvolvida em React para exibição das músicas mais tocadas da dupla Tião Carreiro e Pardinho.

Este projeto faz parte da versão 2.0 do sistema original, que foi evoluído de uma aplicação monolítica em PHP para uma arquitetura desacoplada baseada em API REST, com frontend (React) e backend (Laravel).

Além da visualização das músicas, a aplicação permite que usuários autenticados sugiram novos links do YouTube, sujeitos a aprovação por administradores.

## 🔧 Pré-requisitos

Antes de executar o projeto, é necessário ter instalado:

- Node.js (versão 16 ou superior)
- npm ou yarn
- Backend da aplicação em execução (API Laravel)

## ⚙️ Configuração

A aplicação consome dados de uma API. Para configurar a URL do backend, crie um arquivo `.env` na raiz do projeto com a seguinte variável:

REACT_APP_API_URL=http://localhost:8000/api

Ajuste o valor conforme o ambiente em que o backend estiver rodando.

## 🚀 Execução

### Execução local

Clone o repositório:

```
git clone https://github.com/biavitoria/top5-frontend.git
```

Acesse o diretório do projeto:

```
cd top5-frontend
```

Instale as dependências:

```
npm install
```

Inicie a aplicação:

```
npm start
```
### Execução com Docker

Caso prefira utilizar Docker, execute:

```
docker-compose up --build
```

Esse comando irá construir e iniciar a aplicação em ambiente conteinerizado.

A aplicação estará disponível em:

```
http://localhost:3000
```

## 🛠️ Principais bibliotecas

- Material UI (interface)
- React Router DOM (roteamento)
- Fetch API (requisições HTTP)
- Testing Library + Jest (testes)

## 📌 Observações

- Este projeto depende do backend para funcionamento completo
- Certifique-se de que a API esteja ativa antes de iniciar o frontend
- Usuários não autenticados podem apenas visualizar as músicas
- A sugestão de músicas requer autenticação
- Funcionalidades de aprovação e gerenciamento são restritas a administradores

## 🔗 Referência

Projeto original (versão 1.0):  
https://github.com/jansenfelipe/top5-tiao-carreiro
