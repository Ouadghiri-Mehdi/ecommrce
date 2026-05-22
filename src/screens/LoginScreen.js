import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useDispatch } from 'react-redux';
import { AuthHeader, Surface } from '../components/ui';
import { login } from '../store/slices/userSlice';
import { THEME } from '../theme/theme';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Erreur', 'Veuillez remplir tous les champs.');
      return;
    }
    dispatch(login({ email, name: 'Client Mauritanie Shop' }));
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <StatusBar style="dark" />
      <AuthHeader
        title="Connexion elegante"
        subtitle="Connectez-vous pour retrouver vos boutiques, vos commandes et votre suivi."
      />

      <Surface style={styles.card}>
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="votre@email.mr"
          placeholderTextColor="#8D95A3"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={styles.label}>Mot de passe</Text>
        <TextInput
          style={styles.input}
          placeholder="Minimum 8 caracteres"
          placeholderTextColor="#8D95A3"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.primaryButton} onPress={handleLogin}>
          <Text style={styles.primaryButtonText}>Entrer dans l'app</Text>
        </TouchableOpacity>

        <View style={styles.footerRow}>
          <Text style={styles.mutedText}>Nouveau compte ?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.inlineAction}> Creer un profil</Text>
          </TouchableOpacity>
        </View>
      </Surface>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: THEME.bg,
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 36,
  },
  card: {
    padding: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    color: THEME.text,
    marginBottom: 8,
  },
  input: {
    height: 54,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: THEME.line,
    backgroundColor: THEME.panel,
    paddingHorizontal: 16,
    fontSize: 15,
    color: THEME.text,
    marginBottom: 16,
  },
  primaryButton: {
    height: 54,
    borderRadius: 18,
    backgroundColor: THEME.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryButtonText: {
    color: '#FFF6EC',
    fontSize: 15,
    fontWeight: '800',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 18,
  },
  mutedText: {
    color: THEME.muted,
    fontSize: 14,
  },
  inlineAction: {
    color: THEME.primary,
    fontSize: 14,
    fontWeight: '700',
  },
});
