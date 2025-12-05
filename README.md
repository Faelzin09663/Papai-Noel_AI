# Papai Noel AI - SENAI 🎅✨

Bem-vindo ao **Papai Noel AI**, uma aplicação web interativa onde as crianças podem conversar com o Papai Noel e embarcar em experiências mágicas de Realidade Aumentada (AR).

## 🚀 Funcionalidades

- **Chat com Papai Noel**: Converse em tempo real com o Papai Noel, impulsionado pela inteligência artificial do Google Gemini.
- **Experiências AR**: Escolha entre três aventuras mágicas:
  1. **Viagem Mágica**: Um tour por vilas geladas e praias tropicais.
  2. **Polo Norte VR**: Um passeio de trenó virtual.
  3. **Passeio Noturno**: Um voo mágico pela cidade iluminada.
- **Design Festivo**: Interface temática de Natal com neve caindo e cores vibrantes.

## 🛠️ Tecnologias

- **Frontend**: React, Vite, TypeScript
- **Estilização**: Tailwind CSS, Framer Motion (animações)
- **IA**: Google Gemini API (`gemini-2.5-flash`)
- **Ícones**: Lucide React

## 📦 Como Rodar o Projeto

1. **Instale as dependências**:
   ```bash
   npm install
   ```

2. **Configure a API Key**:
   Crie um arquivo `.env` na raiz do projeto e adicione sua chave da API do Gemini:
   ```env
   VITE_GEMINI_API_KEY=sua_chave_aqui
   ```

3. **Inicie o servidor de desenvolvimento**:
   ```bash
   npm run dev
   ```

4. **Acesse**:
   Abra seu navegador em `http://localhost:5173` (ou a porta indicada no terminal).

## 📝 Estrutura do Projeto

- `src/App.tsx`: Componente principal e layout.
- `src/hooks/useGeminiChat.ts`: Lógica de comunicação com a IA (com proteção contra loops e timeouts).
- `src/components/ARModal.tsx`: Modal de seleção das experiências AR.
- `src/assets/`: Imagens e logos (incluindo o logo do SENAI/App).

## 🎅 Ho Ho Ho! Feliz Natal!
