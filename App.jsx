/**
 * Archivo principal de la aplicación.
 * Este archivo envuelve toda la app en los Providers necesarios.
 */
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { Provider as PaperProvider } from 'react-native-paper'; // Importamos el Provider de Paper
import RootNavigator from './src/navigation/RootNavigator'; // Importamos nuestro navegador raíz
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App = () => {
  return (
    // 1. SafeAreaProvider (para evitar que el contenido se ponga detrás de la barra de estado/notch)
    <SafeAreaProvider>
      {/* 2. PaperProvider (para que funcionen los estilos de Material Design) */}
      <PaperProvider>
        {/* 3. NavigationContainer (para que funcione React Navigation) */}
        <NavigationContainer>
          {/* 4. RootNavigator (nuestro controlador de pantallas) */}
          <RootNavigator />
        </NavigationContainer>
      </PaperProvider>
    </SafeAreaProvider>
  );
};

export default App;
