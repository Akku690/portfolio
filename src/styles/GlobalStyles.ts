import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  :root {
    --primary: #0A192F;
    --secondary: #64FFDA;
    --text: #8892B0;
    --light-text: #CCD6F6;
    --background: #0A192F;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Inter', sans-serif;
  }

  body {
    background: var(--background);
    color: var(--text);
    overflow-x: hidden;
  }

  h1, h2, h3, h4, h5, h6 {
    color: var(--light-text);
  }

  a {
    text-decoration: none;
    color: var(--secondary);
  }
`;

export default GlobalStyle;