import React, { useState, useEffect } from 'react';
import { View, Text, ActivityIndicator, Button, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import auth from '@react-native-firebase/auth';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';

// --- Definición de Stacks ---
const Stack = createNativeStackNavigator();

// 1. Stack de Autenticación (Cuando el usuario NO está logueado)
function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

// 2. Stack de la App (Cuando el usuario SÍ está logueado y verificado)
// Por ahora, solo es una pantalla temporal de "Bienvenida"
function AppStack() {
  return (
    <View style={styles.container}>
      <Text style={styles.titleText}>¡Bienvenido!</Text>
      <Text>Aquí irán tus reportes.</Text>
      <Button title="Cerrar Sesión" onPress={() => auth().signOut()} />
    </View>
  );
}

// 3. El Navegador Raíz
const RootNavigator = () => {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // onAuthStateChanged se suscribe a los cambios de login/logout
    const subscriber = auth().onAuthStateChanged(userState => {
      // Solo consideramos al usuario si está logueado Y verificado
      if (userState && userState.emailVerified) {
        setUser(userState);
      } else {
        setUser(null);
      }
      // Indicamos que ya terminó la inicialización
      setInitializing(false);
    });
    return subscriber; // Se desuscribe al desmontar el componente
  }, []);

  // Muestra un "cargando" mientras Firebase revisa el estado del usuario
  if (initializing) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // Si no hay usuario (o no está verificado), muestra el AuthStack.
  // Si hay usuario, muestra el AppStack.
  return user ? <AppStack /> : <AuthStack />;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  titleText: {
    fontSize: 24,
  },
});

export default RootNavigator;
