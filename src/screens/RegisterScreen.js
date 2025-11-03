import React, { useState } from 'react';
import { View, StyleSheet, Alert } from 'react-native';
import { TextInput, Button, Card, Title } from 'react-native-paper';
import auth from '@react-native-firebase/auth';

const RegisterScreen = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor, introduce correo y contraseña.');
      return;
    }
    setLoading(true);

    auth()
      .createUserWithEmailAndPassword(email, password)
      .then((userCredential) => {
        // 1. Enviar correo de verificación
        userCredential.user.sendEmailVerification()
          .then(() => {
            Alert.alert(
              '¡Registro exitoso!',
              'Te hemos enviado un correo de verificación. Por favor, revisa tu bandeja de entrada y luego inicia sesión.'
            );
            auth().signOut(); // Cerramos sesión
            navigation.navigate('Login'); // Enviamos al usuario de vuelta al Login
          });
      })
      .catch((error) => {
        if (error.code === 'auth/email-already-in-use') {
          Alert.alert('Error', 'Ese correo electrónico ya está en uso.');
        } else if (error.code === 'auth/invalid-email') {
          Alert.alert('Error', 'Ese correo electrónico no es válido.');
        } else {
          Alert.alert('Error de registro', error.message);
        }
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <View style={styles.container}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>Crear Cuenta</Title>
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
            placeholder="Mínimo 6 caracteres"
          />
          <Button
            mode="contained"
            onPress={handleRegister}
            loading={loading}
            disabled={loading}
            style={styles.button}
          >
            Registrarse
          </Button>
          <Button
            mode="text"
            onPress={() => navigation.navigate('Login')} // Regresa a Login
            disabled={loading}
            style={styles.button}
          >
            ¿Ya tienes cuenta? Inicia Sesión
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

export default RegisterScreen;
