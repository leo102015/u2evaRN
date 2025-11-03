import React, { useState } from 'react';
import { View, StyleSheet, Alert, Text } from 'react-native';
import { TextInput, Button, Card, Title } from 'react-native-paper';
import auth from '@react-native-firebase/auth';

// El prop "navigation" es inyectado automáticamente por React Navigation
const LoginScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor, introduce correo y contraseña.');
      return;
    }
    setLoading(true);

    auth()
      .signInWithEmailAndPassword(email, password)
      .then((userCredential) => {
        const user = userCredential.user;

        // AQUÍ ESTÁ LA VALIDACIÓN CLAVE
        if (user.emailVerified) {
          console.log('Usuario verificado, iniciando sesión...');
          // En este punto, el RootNavigator (que haremos después)
          // detectará el usuario logueado y nos moverá al AppStack.
        } else {
          Alert.alert(
            'Verificación requerida',
            'Tu cuenta aún no ha sido verificada. Por favor, revisa tu correo.'
          );
          auth().signOut(); // Cerramos sesión para que no quede logueado
        }
      })
      .catch((error) => {
        Alert.alert('Error de inicio de sesión', error.message);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Iniciar Sesión</Title>
          <TextInput
            label="Correo Electrónico"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.input}
            mode="outlined"
          />
          <TextInput
            label="Contraseña"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            style={styles.input}
            mode="outlined"
          />
          <Button
            mode="contained"
            onPress={handleLogin}
            loading={loading}
            disabled={loading}
            style={styles.button}
          >
            Entrar
          </Button>
          <Button
            mode="text"
            onPress={() => navigation.navigate('Register')} // Navega a la pantalla de Registro
            disabled={loading}
            style={styles.button}
          >
            ¿No tienes cuenta? Regístrate
          </Button>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  card: {
    borderRadius: 8,
    elevation: 4,
  },
  title: {
    textAlign: 'center',
    marginBottom: 20,
  },
  input: {
    marginBottom: 10,
  },
  button: {
    marginTop: 10,
  },
});

export default LoginScreen;
