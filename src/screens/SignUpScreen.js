import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useDispatch } from 'react-redux';
import { AuthHeader, InputField, PrimaryButton } from '../components/ui';
import { login } from '../store/slices/userSlice';
import { THEME } from '../theme/theme';

export default function SignUpScreen({ navigation }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();

  const handleSignUp = () => {
    if (!name || !email || !password) {
      Alert.alert('Champs manquants', 'Veuillez remplir tous les champs obligatoires.');
      return;
    }
    dispatch(login({ email, name }));
  };

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar style="dark" />

      <AuthHeader
        title="Créez votre compte"
        subtitle="Rejoignez des milliers de Mauritaniens qui achètent en Europe."
      />

      <View style={styles.form}>
        <InputField
          label="Nom complet *"
          icon="person-outline"
          placeholder="Votre nom"
          value={name}
          onChangeText={setName}
          autoCapitalize="words"
        />

        <InputField
          label="Téléphone (WhatsApp)"
          icon="call-outline"
          placeholder="+222 XX XX XX XX"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <InputField
          label="Email *"
          icon="mail-outline"
          placeholder="votre@email.mr"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
        />

        <InputField
          label="Mot de passe *"
          icon="lock-closed-outline"
          placeholder="Minimum 8 caractères"
          value={password}
          onChangeText={setPassword}
          secureEntry
        />

        {/* Terms */}
        <View style={styles.termsRow}>
          <View style={styles.termsDot} />
          <Text style={styles.termsText}>
            En créant un compte, vous acceptez nos{' '}
            <Text style={styles.termsLink}>Conditions d'utilisation</Text>
            {' '}et notre{' '}
            <Text style={styles.termsLink}>Politique de confidentialité</Text>.
          </Text>
        </View>

        <PrimaryButton label="Créer mon compte" onPress={handleSignUp} />
      </View>

      <View style={styles.footerRow}>
        <Text style={styles.mutedText}>Déjà inscrit ?</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={styles.inlineAction}> Se connecter</Text>
        </TouchableOpacity>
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
  termsRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: THEME.bgDeep,
    borderRadius: 14,
    padding: 14,
    gap: 10,
    marginBottom: 20,
  },
  termsDot: {
    width: 16,
    height: 16,
    borderRadius: 5,
    backgroundColor: THEME.success,
    marginTop: 1,
  },
  termsText: {
    flex: 1,
    color: THEME.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  termsLink: {
    color: THEME.primary,
    fontWeight: '700',
  },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 22,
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
});
