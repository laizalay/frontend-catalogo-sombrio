# Catálogo Sombrio - Aplicativo (Frontend)

> Repositório do **aplicativo**. A API que ele consome está em: `https://github.com/laizalay/frontend-catalogo-sombrio`

---

## Sobre a aplicação

O **Catálogo Sombrio** é um organizador de fichas de personagens de RPG. A ideia nasceu da dificuldade de manter fichas de mesa organizadas em papel ou em anotações soltas no celular: o aplicativo centraliza todos os personagens em um só lugar, com os dados salvos em um servidor e acessíveis de qualquer aparelho.

A aplicação é composta por duas partes, desenvolvidas e versionadas separadamente:

| Parte | Tecnologias | Repositório |
|---|---|---|
| **Aplicativo** (este) | React Native, Expo | `catalogo-sombrio-app` |
| **API** | Node.js, Express, MongoDB | `catalogo-sombrio-api` |

O aplicativo não guarda nada localmente: toda informação é enviada para a API, que valida os dados e os persiste em um banco MongoDB. Dessa forma, as fichas continuam existindo mesmo que o aplicativo seja desinstalado.

A entidade principal é a **Ficha**, que representa um personagem e possui quatro atributos: nome, classe, raça e nível. Sobre ela está implementado um CRUD completo, ou seja, as quatro operações básicas de persistência: criar, listar, editar e excluir.

Este projeto é a evolução de um trabalho anterior da mesma temática, originalmente desenvolvido como aplicação web em HTML, CSS e JavaScript puro.

---

## O papel do aplicativo

Esta é a camada com a qual o usuário interage. Ela é responsável por:

- Exibir o formulário de cadastro e a lista de fichas
- Validar os campos antes de enviar, evitando requisições desnecessárias
- Conversar com a API por meio de requisições HTTP
- Tratar os erros de comunicação, avisando o usuário quando o servidor não responde

A interface foi resolvida em uma tela única. O mesmo formulário atende à criação e à edição: ao tocar em "Editar" em um card, os dados daquela ficha são carregados nos campos, o botão principal muda para "Salvar alterações" e surge a opção de cancelar. A exclusão pede confirmação antes de executar.

---

## Funcionalidades

| Operação | Como funciona no aplicativo |
|---|---|
| **Criar** | Formulário com nome, classe, raça e nível |
| **Listar** | Cards carregados da API ao abrir o aplicativo |
| **Editar** | Botão no card que preenche o formulário com os dados existentes |
| **Excluir** | Botão no card, com caixa de confirmação |

---

## Tecnologias

- **React Native** para a construção da interface
- **Expo** como ambiente de desenvolvimento e execução
- **Fetch API** para as requisições HTTP
- **Hooks** `useState` e `useEffect` para o gerenciamento de estado

As chamadas à API ficam isoladas no arquivo `src/api.js`, separadas da interface, de modo que a tela não precise conhecer detalhes de endereço ou de protocolo.

---

## Como rodar o projeto

### 1. Pré-requisitos

- Node.js instalado
- A API do projeto rodando (veja o repositório `catalogo-sombrio-api`)
- Aplicativo Expo Go instalado no celular, ou um emulador configurado

### 2. Clonar e instalar

```bash
git clone https://github.com/laizalay/catalogo-sombrio-app.git
cd catalogo-sombrio-app
npm install
```

### 3. Configurar o endereço da API

Abra o arquivo `src/api.js` e ajuste a constante `URL_BASE`.

Para testar em um emulador no próprio computador, o valor padrão funciona:

```javascript
const URL_BASE = "http://localhost:3000/api/fichas";
```

Para testar no celular com o Expo Go, `localhost` não funciona, porque o celular é outro aparelho na rede. Troque pelo IP do computador:

```javascript
const URL_BASE = "http://192.168.0.15:3000/api/fichas";
```

Para descobrir o IP, rode `ipconfig` no Windows ou `ifconfig` no Linux e procure o endereço IPv4 da rede local. O celular e o computador precisam estar na mesma rede Wi-Fi.

### 4. Iniciar o aplicativo

```bash
npx expo start
```

Um QR Code aparece no terminal. Leia o código com o aplicativo Expo Go para abrir o projeto no celular.

---

## Estrutura do projeto

```
catalogo-sombrio-app/
├── App.js              Tela principal com o formulário e a lista
├── app.json            Configurações do Expo
├── package.json
└── src/
    └── api.js          Funções de comunicação com a API
```

---

## Solução de problemas

**"Não foi possível carregar as fichas"**
O aplicativo não conseguiu falar com a API. Verifique se o servidor do backend está rodando e se o endereço em `src/api.js` está correto.

**A lista fica vazia mesmo com fichas cadastradas**
Provavelmente o aplicativo está apontando para `localhost` enquanto roda no celular. Troque pelo IP da máquina, conforme explicado acima.

---

## Autoria

Desenvolvido por Laiza Maria, 2026.
Atividade da UC de Coding: Mobile
