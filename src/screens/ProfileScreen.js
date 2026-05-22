import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { CalloutCard } from '../components/commerce';
import { ProfileHeroCard, SettingsRow } from '../components/account';
import { PrimaryButton, Surface } from '../components/ui';
import { logout } from '../store/slices/userSlice';
import { THEME } from '../theme/theme';

export default function ProfileScreen() {
  const user = useSelector((state) => state.user.user);
  const dispatch = useDispatch();

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <ProfileHeroCard
        initial={(user?.name || 'U').slice(0, 1).toUpperCase()}
        name={user?.name || 'Utilisateur'}
        email={user?.email || 'email@example.mr'}
      />

      <Surface style={styles.panel}>
        {[
          ['Adresses', 'Gerer les points de livraison', '2'],
          ['Paiement', 'Suivre les preferences de reglement', null],
          ['Support', 'Acces rapide a l assistance', '24/7'],
          ['Notifications', 'Personnaliser les alertes', null],
        ].map(([title, subtitle, badge]) => (
          <SettingsRow key={title} title={title} subtitle={subtitle} badge={badge} />
        ))}
      </Surface>

      <CalloutCard
        eyebrow="Fidelite"
        title="Montez en gamme avec vos prochaines commandes."
        description="Un bon espace profil ne sert pas seulement a editer des infos. Il pousse aussi la retention et la confiance."
        buttonLabel="Voir mes avantages"
        onPress={() => {}}
      />

      <PrimaryButton label="Se deconnecter" onPress={() => dispatch(logout())} style={styles.logoutButton} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: THEME.bg,
  },
  content: {
    padding: 20,
    paddingBottom: 120,
  },
  panel: {
    padding: 6,
    marginBottom: 16,
  },
  logoutButton: {
    marginTop: 16,
  },
});
