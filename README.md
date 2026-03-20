# API RESTful de Produtos com Node.js e MySQL

Este projeto é uma API completa para gerenciamento de produtos, desenvolvida como exercício prático.

## 🚀 Tecnologias Utilizadas

- Node.js
- Express.js
- MySQL
- CORS

## 📋 Rotas Implementadas

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/produtos` | Lista todos os produtos |
| GET | `/produtos/:id` | Busca um produto específico |
| POST | `/produtos` | Cria um novo produto |
| PUT | `/produtos/:id` | Atualiza um produto existente |
| DELETE | `/produtos/:id` | Remove um produto |

## ✅ Validações Implementadas

- [x] Preço não pode ser negativo (em criação e atualização)
- [x] Verificação de produto existente antes de atualizar/deletar
- [x] Campos obrigatórios (nome e preço)

## 🔧 Como Configurar e Executar

### Pré-requisitos
- Node.js instalado
- MySQL instalado e rodando
- Git (opcional)

### Passo a Passo

1. **Clone o repositório**
```bash
git clone https://github.com/SEU-USUARIO/api-produtos-nodejs.git
cd api-produtos-nodejs