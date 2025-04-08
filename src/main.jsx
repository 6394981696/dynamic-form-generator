import React from 'react';
import { createRoot } from 'react-dom/client';
import { ChakraProvider } from '@chakra-ui/react'; // ✅ Add this
import App from './App.jsx';

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  <React.StrictMode>
    <ChakraProvider> {/* ✅ Wrap your App with ChakraProvider */}
      <App />
    </ChakraProvider>
  </React.StrictMode>
);
