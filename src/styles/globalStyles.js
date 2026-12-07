import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
    * {
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        font-family: "Roboto", sans-serif;
        color: #fff;
        text-decoration: none;

        overflow-y: scroll;
        scrollbar-width: none;
        -ms-overflow-style: none;
        scroll-behavior: smooth
}

    

    body {
        background-color: var(--background-color);
        input[type="number"]::-webkit-outer-spin-button,
        input[type="number"]::-webkit-inner-spin-button {
        -webkit-appearance: none;
         margin: 0;
        }
    }

    input:focus {
    outline: none;
    }

    *::-webkit-scrollbar {
        display: none; 
    } 

    :root {
        --primary-color: #fff;
        --secondary-color: #ccff00;
        --secondary-text-color: #A1A1AA;
        --alert-color: #d32f2f;
        --background-color: #121214;
        --background-cards-color: #18181b;
        --border-cards-color: #27272A;

        --background-active-color: #7BE13A;
        --confirmation-color: #4CAF50;

        /* Title (h1) estilização */
        --title-h1-style-font-size: 1.8rem;
        --title-h1-style-font-weigth: 700;

        /* Sub-Title (h3) estilização */
        --title-h3-style-font-size: 1.3rem;
        --title-h3-style-font-weigth: 700;

        /* paragraph-sm (p) estilização */
        --paragraph-sm-style-font-size: 0.9rem;
        --paragraph-sm-style-font-weigth: 400;

        /* paragraph (p) estilização */
        --paragraph-h3-style-font-size: 1rem;
        --paragraph-h3-style-font-weigth: 400;

        /* Hover botões colors */
        --hover-active-button-background-color: #9bbe0c;
        --hover-active-button-border: 3px solid #495a06;
        --hover-inactive-button-background-color: rgba(239, 68, 68, 0.5);

        /* active-botões colors */
        --active-buttons-background-color: #87A510;
        --inactive-buttons-background-color: rgba(239, 68, 68, 0.25);
        
        /* Cores texto */
        --primary-text-color: #fff;
        --secondary-text-color: #000;
        --tertiary-text-color: #71717a;

        /* Cor de fundo da matrícula (tela de home)  */
        --active-enrollment-color: #166534;
        --inactive-enrollment-color: transparent;

        /* Cor de fundo Status Academia (home) */
        --empty-status-academia: var(--active-enrollment-color)
        --full-status-academia: transparent;

        /* Cor do ponto da matrícula (tela de home)*/
        --active-point-color: var(--background-active-color);
        --inactive-point-color: #DC2626;

        /* Cor secundário RGBA */
        --rgba-secondary-color: rgba(163, 230, 53, 0.08);
        --rgba-hoover-color: #a3e635;

        /* border active */
        --border-hover-unselected-color: #3f3f46;

        --upgrade-plan-background-color: rgba(163, 230, 53, 0.16);
        --upgrade-plan-text-color: #a3e635;
        --downgrade-plan-background-color: rgba(251, 191, 36, 0.16);
        --downgrade-plan-text-color: #fbbf24;

        /* cores de fundo botões status da academia (painel admin)*/
        --background-empty-button-color: #D0F0C0;
        --background-moderate-button-color: #FFFFC5;
        --background-full-button-color: #DFBCB2;
        /* cores da borda botões status*/
        --border-empty-button-color: 2px solid #4CAF50;
        --border-moderate-button-color: 2px solid #F59E0B;
        --border-full-button-color: 2px solid #EF4444;

        /* cores do ícone dos botões status (painel admin) */
        --pointIcon-empty-button-color: #4CAF50;
        --pointIcon-moderate-button-color: #F59E0B;
        --pointIcon-full-button-color: #EF4444;
        //desativado
        --pointIcon-deactivated-button-color: #27272a;

        /* Estilização Status da Academia (painel admin) (desativado) */
        //background
        --deactivated-buttons-background-color: #27272a;
        //texto
        --deactivated-buttons-text-color: #80808a;
        //borda
        --deactivated-buttons-border-color: 2px solid #3f3f46;
        //hover
        --deactivated-buttons-hover-color: #323238;



        --font-size-sm: ;
    }
`;

export default GlobalStyles;
