import React from 'react';
import styled from 'styled-components';
import GlobalStyle from './styles/GlobalStyles';
import Header from './components/Header';
import About from './components/About';
import Projects from './components/Projects';
import { motion } from 'framer-motion';

function App() {
  return (
    <AppContainer>
      <GlobalStyle />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <Header />
        <About />
        <Projects />
      </motion.div>
    </AppContainer>
  );
}

const AppContainer = styled.div`
  min-height: 100vh;
  padding: 2rem 0;
`;

export default App;
