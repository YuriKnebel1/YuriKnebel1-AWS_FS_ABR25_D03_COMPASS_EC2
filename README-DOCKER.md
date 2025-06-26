# 🎮 Compass Games List - Docker

## Como rodar com Docker

### 1. Iniciar tudo:

```bash
docker-compose up -d --build
```

### 2. Acessar:

- **App**: http://localhost (através do nginx)
- **API**: http://localhost/api (através do nginx)
- **Frontend direto**: http://localhost:5173
- **Backend direto**: http://localhost:3000

### 3. Ver logs:

```bash
docker-compose logs -f
```

### 4. Parar tudo:

```bash
docker-compose down
```

### 5. Limpar volumes (apaga dados):

```bash
docker-compose down -v
```

## Serviços:

- **postgres**: Banco de dados (porta 5432)
- **backend**: API Node.js (porta 3000)
- **frontend**: React com Vite (porta 5173)
- **nginx**: Reverse proxy (porta 80)

## Estrutura:

- Cada serviço tem seu próprio Dockerfile
- Nginx faz proxy para frontend e backend
- Hot reload funciona no frontend (Vite HMR)

É isso! 🚀
