import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Pill, Surface } from './ui';
import { THEME } from '../theme/theme';

export function EmptyStateCard({ badge, title, description }) {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyBadge}>
        <Text style={styles.emptyBadgeText}>{badge}</Text>
      </View>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyDescription}>{description}</Text>
    </View>
  );
}

export function CartItemCard({ item, onRemove }) {
  return (
    <Surface style={styles.cartCard}>
      <View style={styles.cartVisual}>
        <Text style={styles.cartVisualText}>{item.name.slice(0, 2).toUpperCase()}</Text>
      </View>
      <View style={styles.cartBody}>
        <Text style={styles.cartItemName}>{item.name}</Text>
        <Text style={styles.cartItemMeta}>Consolidation standard • Livraison suivie</Text>
        <View style={styles.cartItemFooter}>
          <Text style={styles.cartItemPrice}>{item.price} EUR</Text>
          <Text style={styles.cartRemoveText} onPress={onRemove}>Retirer</Text>
        </View>
      </View>
    </Surface>
  );
}

export function OrderCard({ orderNumber, status, total, steps }) {
  return (
    <Surface style={styles.orderCard}>
      <View style={styles.orderTopRow}>
        <View>
          <Text style={styles.orderNumber}>Commande #{orderNumber}</Text>
          <Text style={styles.orderMeta}>Paiement local, traitement, livraison finale</Text>
        </View>
        <Pill label={status} />
      </View>

      <View style={styles.timelineRow}>
        {steps.map((step, index) => (
          <View key={step} style={styles.timelineColumn}>
            <View style={[styles.timelineDot, index < 3 && styles.timelineDotActive]} />
            <Text style={[styles.timelineText, index < 3 && styles.timelineTextActive]}>{step}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.orderPrice}>{total}</Text>
    </Surface>
  );
}

export function ProfileHeroCard({ initial, name, email }) {
  return (
    <Surface style={styles.profileHero}>
      <View style={styles.profileAvatar}>
        <Text style={styles.profileAvatarText}>{initial}</Text>
      </View>
      <Text style={styles.profileName}>{name}</Text>
      <Text style={styles.profileEmail}>{email}</Text>
      <View style={styles.profilePills}>
        <Pill label="Membre Bronze" tone="light" />
        <Pill label="Points 120" />
      </View>
    </Surface>
  );
}

export function SettingsRow({ title, subtitle, badge }) {
  return (
    <View style={styles.settingsRow}>
      <View style={styles.settingsBody}>
        <Text style={styles.settingsTitle}>{title}</Text>
        <Text style={styles.settingsSubtitle}>{subtitle}</Text>
      </View>
      {badge ? <Pill label={badge} tone="light" /> : <Text style={styles.settingsAction}>Ouvrir</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  emptyBadge: {
    width: 70,
    height: 70,
    borderRadius: 24,
    backgroundColor: '#EADBC8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  emptyBadgeText: {
    color: THEME.primaryDark,
    fontSize: 22,
    fontWeight: '800',
  },
  emptyTitle: {
    color: THEME.text,
    fontSize: 24,
    fontWeight: '800',
  },
  emptyDescription: {
    color: THEME.muted,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 10,
  },
  cartCard: {
    flexDirection: 'row',
    padding: 16,
    marginBottom: 12,
  },
  cartVisual: {
    width: 64,
    height: 64,
    borderRadius: 20,
    backgroundColor: '#F1E2CF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cartVisualText: {
    color: THEME.primaryDark,
    fontWeight: '800',
    fontSize: 16,
  },
  cartBody: {
    flex: 1,
  },
  cartItemName: {
    color: THEME.text,
    fontSize: 16,
    fontWeight: '800',
  },
  cartItemMeta: {
    color: THEME.muted,
    fontSize: 13,
    marginTop: 5,
  },
  cartItemFooter: {
    marginTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cartItemPrice: {
    color: THEME.primary,
    fontSize: 17,
    fontWeight: '800',
  },
  cartRemoveText: {
    color: THEME.danger,
    fontSize: 12,
    fontWeight: '800',
  },
  orderCard: {
    padding: 18,
    marginBottom: 12,
  },
  orderTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  orderNumber: {
    color: THEME.text,
    fontSize: 16,
    fontWeight: '800',
  },
  orderMeta: {
    color: THEME.muted,
    fontSize: 13,
    marginTop: 6,
  },
  timelineRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  timelineColumn: {
    flex: 1,
    alignItems: 'center',
  },
  timelineDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#D9CEC0',
    marginBottom: 8,
  },
  timelineDotActive: {
    backgroundColor: THEME.success,
  },
  timelineText: {
    color: '#A39584',
    fontSize: 11,
    textAlign: 'center',
    paddingHorizontal: 4,
  },
  timelineTextActive: {
    color: THEME.text,
    fontWeight: '700',
  },
  orderPrice: {
    color: THEME.primary,
    fontSize: 20,
    fontWeight: '800',
    marginTop: 16,
  },
  profileHero: {
    alignItems: 'center',
    padding: 24,
    marginBottom: 16,
    backgroundColor: THEME.secondary,
    borderColor: THEME.secondary,
  },
  profileAvatar: {
    width: 76,
    height: 76,
    borderRadius: 26,
    backgroundColor: '#F0D2B0',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  profileAvatarText: {
    color: THEME.primaryDark,
    fontSize: 28,
    fontWeight: '800',
  },
  profileName: {
    color: '#FFF9F0',
    fontSize: 24,
    fontWeight: '800',
  },
  profileEmail: {
    color: '#D6E4E1',
    fontSize: 14,
    marginTop: 6,
  },
  profilePills: {
    flexDirection: 'row',
    marginTop: 16,
  },
  settingsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6DA',
  },
  settingsBody: {
    flex: 1,
    marginRight: 12,
  },
  settingsTitle: {
    color: THEME.text,
    fontSize: 15,
    fontWeight: '800',
  },
  settingsSubtitle: {
    color: THEME.muted,
    fontSize: 13,
    marginTop: 4,
  },
  settingsAction: {
    color: THEME.primary,
    fontWeight: '700',
    fontSize: 12,
  },
});
