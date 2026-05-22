import React from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { ProfileHeroCard, SettingsRow } from '../components/account';
import { Surface } from '../components/ui';
import { logout } from '../store/slices/userSlice';
import { THEME } from '../theme/theme';

const SETTINGS_SECTIONS = [
  {
    title: 'Mon compte',
    items: [
      { icon: 'location-outline', title: 'Mes adresses', subtitle: 'Gérer mes adresses de livraison', badge: '1' },
      { icon: 'card-outline', title: 'Paiement Kalbe', subtitle: 'Gérer ma carte Kalbe enregistrée' },
      { icon: 'notifications-outline', title: 'Notifications', subtitle: 'Alertes commandes et promotions' },
    ],
  },
  {
    title: 'Commandes & Livraisons',
    items: [
      { icon: 'receipt-outline', title: 'Historique commandes', subtitle: 'Toutes vos commandes passées' },
      { icon: 'cube-outline', title: 'Suivi en cours', subtitle: 'Voir vos colis en transit' },
      { icon: 'return-down-back-outline', title: 'Retours & Remboursements', subtitle: 'Procédure de retour simplifiée' },
    ],
  },
  {
    title: 'Support & Aide',
    items: [
      { icon: 'logo-whatsapp', title: 'Support WhatsApp', subtitle: 'Réponse en moins de 4h' },
      { icon: 'help-circle-outline', title: 'Centre d\'aide (FAQ)', subtitle: 'Questions fréquentes' },
      { icon: 'document-text-outline', title: 'Conditions & Confidentialité', subtitle: 'CGU, RGPD' },
    ],
  },
];

export default function ProfileScreen() {
  const user = useSelector((state) => state.user.user);
  const orders = useSelector((state) => state.orders.list);
  const dispatch = useDispatch();

  const totalSavings = orders.length > 0 ? Math.round(orders.length * 12) : 0;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <ProfileHeroCard
        initial={(user?.name || 'U')[0].toUpperCase()}
        name={user?.name || 'Utilisateur'}
        email={user?.email || 'email@example.mr'}
        ordersCount={orders.length}
        savings={totalSavings}
      />

      {SETTINGS_SECTIONS.map((section) => (
        <View key={section.title} style={styles.sectionBlock}>
          <Surface style={styles.sectionCard}>
            {section.items.map((item, i) => (
              <SettingsRow
                key={item.title}
                icon={item.icon}
                title={item.title}
                subtitle={item.subtitle}
                badge={item.badge}
                onPress={() => Alert.alert(item.title, item.subtitle)}
              />
            ))}
          </Surface>
        </View>
      ))}

      {/* Logout */}
      <Surface style={styles.logoutCard}>
        <SettingsRow
          icon="log-out-outline"
          title="Se déconnecter"
          subtitle="Retour à l'écran de connexion"
          danger
          onPress={() => dispatch(logout())}
        />
      </Surface>

      <View style={styles.versionRow}>
        {/* version placeholder */}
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
    padding: 18,
    paddingBottom: 120,
  },
  sectionBlock: {
    marginBottom: 14,
  },
  sectionCard: {
    overflow: 'hidden',
    padding: 0,
  },
  logoutCard: {
    overflow: 'hidden',
    padding: 0,
    marginBottom: 14,
  },
  versionRow: {
    height: 10,
  },
});
