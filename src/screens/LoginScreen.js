import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useDispatch } from 'react-redux';
import { AuthHeader, Divider, InputField, PrimaryButton } from '../components/ui';
import { login } from '../store/slices/userSlice';
import { THEME } from '../theme/theme';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Champs manquants', 'Veuillez remplir votre email et mot de passe.');
      return;
    }
    dispatch(login({ email, name: 'Client Mauritanie Shop' }));
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar style="dark" />

      <AuthHeader
        title="Bon retour 👋"
        subtitle="Connectez-vous pour accéder à vos boutiques et suivre vos commandes."
      />

      <View style={styles.form}>
        <InputField
          label="Email"
          icon="mail-outline"
          placeholder="votre@email.mr"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <InputField
          label="Mot de passe"
          icon="lock-closed-outline"
          placeholder="Minimum 8 caractères"
          value={password}
          onChangeText={setPassword}
          secureEntry
        />

        <TouchableOpacity style={styles.forgotRow} onPress={() => Alert.alert('Réinitialisation', 'Un lien sera envoyé à votre adresse email.')}>
          <Text style={styles.forgotText}>Mot de passe oublié ?</Text>
        </TouchableOpacity>

        <PrimaryButton label="Se connecter" onPress={handleLogin} style={styles.submitButton} />

        <Divider label="ou" />

        <View style={styles.footerRow}>
          <Text style={styles.mutedText}>Pas encore de compte ?</Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.inlineAction}> Créer un profil</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Trust row */}
      <View style={styles.trustRow}>
        {['🔒 Sécurisé', '💳 Kalbe', '📦 Suivi'].map((item) => (
          <View key={item} style={styles.trustItem}>
            <Text style={styles.trustText}>{item}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: THEME.bg,
  },
  content: {
    paddingHorizontal: 22,
    paddingBottom: 40,
  },
  form: {
    backgroundColor: THEME.card,
    borderRadius: 24,
    padding: 22,
    borderWidth: 1,
    borderColor: THEME.line,
    shadowColor: THEME.shadow,
    shadowOpacity: 0.05,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  forgotRow: {
    alignSelf: 'flex-end',
    marginTop: -6,
    marginBottom: 20,
  },
  forgotText: {
    color: THEME.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  submitButton: {
    marginBottom: 0,
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 4,
  },
  mutedText: {
    color: THEME.muted,
    fontSize: 14,
  },
  inlineAction: {
    color: THEME.primary,
    fontSize: 14,
    fontWeight: '800',
  },
  trustRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginTop: 28,
  },
  trustItem: {
    backgroundColor: THEME.card,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: THEME.line,
  },
  trustText: {
    color: THEME.muted,
    fontSize: 12,
    fontWeight: '600',
  },
});
