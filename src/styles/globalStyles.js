import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
  :root {
    /* Superfícies e Bordas */
    --background-color: #121214;
    --background-cards-color: #18181b;
    --border-cards-color: #27272a;
    --border-hover-unselected-color: #3f3f46;
    --overlay-backdrop-color: rgba(18, 18, 20, 0.75);

    /* Identidade e Ações */
    --primary-color: #ffffff;
    --secondary-color: #ccff00;
    --hover-active-button-background-color: #9bbe0c;
    --hover-active-button-border: 2px solid #495a06;
    --active-buttons-background-color: #87a510;
    --pressed-button-background-color: #bfe919;

    /* Textos */
    --primary-text-color: #ffffff;
    --secondary-text-color: #000000;
    --muted-text-color: #a1a1aa;
    --tertiary-text-color: #71717a;

    /* Feedback e Alertas */
    --alert-color: #d32f2f;
    --confirmation-color: #4caf50;
    --background-active-color: #7be13a;
    --hover-inactive-button-background-color: rgba(239, 68, 68, 0.5);
    --inactive-buttons-background-color: rgba(239, 68, 68, 0.25);

    /* Matrícula (Home do Aluno) */
    --active-enrollment-color: #166534;
    --inactive-enrollment-color: transparent;
    --active-point-color: var(--background-active-color);
    --inactive-point-color: #dc2626;

    /* Status da Academia (Home do Aluno) */
    --status-empty-bg: rgba(34, 197, 94, 0.15);
    --status-empty-border: rgba(34, 197, 94, 0.3);
    --status-empty-icon: #22c55e;
    --status-moderate-bg: rgba(234, 179, 8, 0.15);
    --status-moderate-border: rgba(234, 179, 8, 0.3);
    --status-moderate-icon: #eab308;
    --status-full-bg: rgba(239, 68, 68, 0.15);
    --status-full-border: rgba(239, 68, 68, 0.3);
    --status-full-icon: #ef4444;

    /* Seleção e Badges de Planos */
    --rgba-secondary-color: rgba(163, 230, 53, 0.08);
    --rgba-secondary-border: rgba(163, 230, 53, 0.25);
    --rgba-hover-color: #a3e635;
    --upgrade-plan-background-color: rgba(163, 230, 53, 0.16);
    --upgrade-plan-text-color: #a3e635;
    --downgrade-plan-background-color: rgba(251, 191, 36, 0.16);
    --downgrade-plan-text-color: #fbbf24;

    /* Botões de Status (Painel Admin) */
    --background-empty-button-color: #d0f0c0;
    --background-moderate-button-color: #ffffc5;
    --background-full-button-color: #dfbcb2;
    --border-empty-button-color: 2px solid #4caf50;
    --border-moderate-button-color: 2px solid #f59e0b;
    --border-full-button-color: 2px solid #ef4444;
    --pointIcon-empty-button-color: #4caf50;
    --pointIcon-moderate-button-color: #f59e0b;
    --pointIcon-full-button-color: #ef4444;
    --pointIcon-deactivated-button-color: #27272a;
    --deactivated-buttons-background-color: #27272a;
    --deactivated-buttons-text-color: #80808a;
    --deactivated-buttons-border-color: 2px solid #3f3f46;
    --deactivated-buttons-hover-color: #323238;

    /* Tipografia Fluida */
    --title-h1-style-font-size: clamp(1.5rem, 2.5vw, 1.85rem);
    --title-h1-style-font-weight: 700;
    --title-h3-style-font-size: clamp(1.1rem, 1.8vw, 1.3rem);
    --title-h3-style-font-weight: 700;
    --paragraph-sm-style-font-size: 0.9rem;
    --paragraph-sm-style-font-weight: 400;
    --paragraph-h3-style-font-size: 1rem;
    --paragraph-h3-style-font-weight: 400;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }

  html::-webkit-scrollbar,
  body::-webkit-scrollbar {
    display: none;
  }

  body {
    background-color: var(--background-color);
    color: var(--primary-text-color);
    font-family: 'Roboto', sans-serif;
    min-height: 100vh;
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
  }

  button,
  input,
  textarea,
  select {
    font-family: inherit;
    color: inherit;
  }

  button {
    cursor: pointer;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  input:focus,
  textarea:focus,
  select:focus {
    outline: none;
  }

  input[type='number']::-webkit-outer-spin-button,
  input[type='number']::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }
`;

export default GlobalStyles;
