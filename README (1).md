# Catálogo Sombrio - Aplicativo

Aplicativo mobile para organizar fichas de personagens de RPG, desenvolvido como trabalho da disciplina de desenvolvimento de aplicativos.

Esta é a parte **frontend** do projeto. Ele consome uma API REST que está em outro repositório.

---

## Funcionalidades

O aplicativo implementa o CRUD completo da entidade Ficha:

- **Cadastrar** uma ficha com nome, classe, raça e nível
- **Listar** todas as fichas salvas no backend
- **Editar** uma ficha existente
- **Excluir** uma ficha, com confirmação

Todos os dados ficam salvos no backend, em um banco MongoDB.

---

## Tecnologias

- React Native
- Expo
- Fetch API para a comunicação com o backend

---

## Como rodar o projeto

### 1. Pré-requisitos

- Node.js instalado
- O backend do projeto rodando (veja o repositório da API)
- Aplicativo Expo Go instalado no celular, ou um emulador configurado

### 2. Instalar as dependências

```bash
npm install
```

### 3. Configurar o endereço da API

Abra o arquivo `src/api.js` e ajuste a constante `URL_BASE`.

Se você for testar **no navegador ou em um emulador no próprio computador**, pode deixar como está:

```javascript
const URL_BASE = "http://localhost:3000/api/fichas";
```

Se for testar **no celular com o Expo Go**, `localhost` não funciona, porque o celular é outro aparelho na rede. Troque pelo IP do computador:

```javascript
const URL_BASE = "http://192.168.0.15:3000/api/fichas";
```

Para descobrir o IP, rode `ipconfig` no Windows ou `ifconfig` no Linux e procure o endereço IPv4 da sua rede local. O celular e o computador precisam estar na mesma rede Wi-Fi.

### 4. Iniciar o aplicativo

```bash
npx expo start
```

Um QR Code aparece no terminal. Leia o código com o aplicativo Expo Go para abrir o projeto no celular.

---

## Estrutura do projeto

```
frontend/
├── App.js             Tela principal com o formulário e a lista
├── app.json           Configurações do Expo
└── src/
    └── api.js         Funções de comunicação com o backend
```

---

## Observação

Se o aplicativo exibir a mensagem "Não foi possível carregar as fichas", verifique se o servidor do backend está rodando e se o endereço configurado em `src/api.js` está correto.

---

## Autoria

Desenvolvido por Laiza Maria, 2026.
