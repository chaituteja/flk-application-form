import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;  
    box-sizing: border-box;
    font-family: system-ui, sans-serif;
    background-color: #f7f7f7;
  }
  input, button {
    font-family: inherit;
  }
  main {
    max-width: 48rem;
    margin-inline: auto;
    padding: 0 20px;
  }

  h1 {
    font-size: 2.5rem;
    text-align: center;
  }

  p {
    font-size: 1rem;
    text-align: center;
  }

`;

export default GlobalStyle;
