# Hexadecimal Prompt Injection Research Platform

A complete AI security research platform demonstrating hexadecimal prompt injection vulnerabilities in LLMs. Powered by the Anthropic Claude API using client-side execution.

## Stack
- React (Vite)
- Tailwind CSS v4
- Recharts
- Lucide React

## Setup & Running Locally

1. Clone or download the repository.
2. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open your browser to `http://localhost:5173`.
6. On your first visit, you will be prompted to enter your Anthropic API Key (`sk-ant-...`). The key is stored securely in your browser's `localStorage` and never sent anywhere except directly to Anthropic.

## Architecture Notes
This is a purely client-side application. No backend is required. 
All analysis, threat detection, red teaming, and insight generation is done in real-time by Claude directly from the browser. 

*Note: In production environments, exposing API keys in client-side code is a security risk. This architecture uses a Bring-Your-Own-Key model for research and demonstration purposes.*
