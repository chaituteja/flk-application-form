import { createGlobalStyle } from "styled-components";

const GlobalStyle = createGlobalStyle`
  body {
    margin: 0;  
    box-sizing: border-box;
    font-family: sans-serif;
    background-color: #f7f7f7;
  }
  main {
    max-width: 48rem;
    margin-inline: auto;
  }

  h1 {
    font-size: 2.5rem;
  }

  h2 {
    font-size: 2rem;
  }

`;

export default GlobalStyle;
