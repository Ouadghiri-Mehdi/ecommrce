import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Pill, Surface } from './ui';
import { THEME } from '../theme/theme';

export function EmptyStateCard({ icon, title, description, actionLabel, onAction }) {
  return (
    <View style={styles.emptyState}>
      <View style={styles.emptyBadge}>
        {icon
          ? <Ionicons name={icon} size={32} color={THEME.primaryDark} />
          : <Text style={styles.emptyBadgeEmoji}>🛍️</Text>
        }
      </View>
      <Text style={styles.emptyTitle}>{title}</Text>
      <Text style={styles.emptyDescription}>{description}</Text>
      {actionLabel ? (
        <TouchableOpacity style={styles.emptyAction} onPress={onAction}>
          <Text style={styles.emptyActionText}>{actionLabel}</Text>
        </TouchableOpacity>
      ) : null}
    </View>
  );
}

export function CartItemCard({ item, onRemove }) {
  return (
    <Surface style={styles.cartCard}>
      <View style={styles.cartVisual}>
        <Text style={styles.cartVisualText}>{item.emoji || item.name.slice(0, 2).toUpperCase()}</Text>
      </View>
      <View style={styles.cartBody}>
        <Text style={styles.cartItemName} numberOfLines={1}>{item.name}</Text>
        <View style={styles.cartItemMeta}>
          <Ionicons name="cube-outline" size={12} color={THEME.muted} />
          <Text style={styles.cartItemMetaText}> Consolidation standard · Livraison suivie</Text>
        </View>
        <View style={styles.cartItemFooter}>
          <Text style={styles.cartItemPrice}>{item.price} EUR</Text>
          <TouchableOpacity style={styles.removeButton} onPress={onRemove}>
            <Ionicons name="trash-outline" size={14} color={THEME.danger} />
            <Text style={styles.cartRemoveText}> Retirer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Surface>
  );
}

export function OrderCard({ orderNumber, status, total, steps, currentStep = 2 }) {
  return (
    <Surface style={styles.orderCard}>
      <View style={styles.orderTopRow}>
        <View>
          <Text style={styles.orderNumber}>Commande #{orderNumber}</Text>
          <Text style={styles.orderMeta}>Paiement · Transit · Livraison finale</Text>
        </View>
        <Pill label={status} tone="success" />
      </View>

      <View style={styles.timelineWrapper}>
        {steps.map((step, index) => {
          const isActive = index < currentStep;
          const isCurrent = index === currentStep - 1;
          return (
            <View key={step} style={styles.timelineColumn}>
              <View style={[
                styles.timelineDot,
                isActive && styles.timelineDotActive,
                isCurrent && styles.timelineDotCurrent,
              ]}>
                {isActive && <Ionicons name="checkmark" size={8} color="#FFFFFF" />}
              </View>
              {index < steps.length - 1 && (
                <View style={[styles.timelineLine, isActive && styles.timelineLineActive]} />
              )}
            </View>
          );
        })}
      </View>

      <View style={styles.timelineLabelRow}>
        {steps.map((step, index) => (
          <Text
            key={step}
            style={[styles.timelineLabel, index < currentStep && styles.timelineLabelActive]}
            numberOfLines={2}
          >
            {step}
          </Text>
        ))}
      </View>

      <View style={styles.orderFooter}>
        <Text style={styles.orderPrice}>{total}</Text>
        <View style={styles.orderTrackButton}>
          <Ionicons name="location-outline" size={13} color={THEME.primary} />
          <Text style={styles.orderTrackText}> Suivre</Text>
        </View>
      </View>
    </Surface>
  );
}

export function ProfileHeroCard({ initial, name, email, ordersCount, savings }) {
  return (
    <Surface style={styles.profileHero}>
      <View style={styles.profileAvatar}>
        <Text style={styles.profileAvatarText}>{initial}</Text>
      </View>
      <Text style={styles.profileName}>{name}</Text>
      <Text style={styles.profileEmail}>{email}</Text>

      <View style={styles.profilePills}>
        <Pill label="Membre Bronze" tone="dark" />
      </View>

      <View style={styles.profileStats}>
        <View style={styles.profileStatItem}>
          <Text style={styles.profileStatValue}>{ordersCount ?? 0}</Text>
          <Text style={styles.profileStatLabel}>Commandes</Text>
        </View>
        <View style={styles.profileStatDivider} />
        <View style={styles.profileStatItem}>
          <Text style={styles.profileStatValue}>120</Text>
          <Text style={styles.profileStatLabel}>Points</Text>
        </View>
        <View style={styles.profileStatDivider} />
        <View style={styles.profileStatItem}>
          <Text style={styles.profileStatValue}>{savings ?? '0'} €</Text>
          <Text style={styles.profileStatLabel}>Économisé</Text>
        </View>
      </View>
    </Surface>
  );
}

export function SettingsRow({ icon, title, subtitle, badge, onPress, danger }) {
  return (
    <TouchableOpacity style={styles.settingsRow} onPress={onPress} activeOpacity={0.75}>
      {icon ? (
        <View style={[styles.settingsIconBox, danger && styles.settingsIconBoxDanger]}>
          <Ionicons name={icon} size={18} color={danger ? THEME.danger : THEME.secondary} />
        </View>
      ) : null}
      <View style={styles.settingsBody}>
        <Text style={[styles.settingsTitle, danger && styles.settingsTitleDanger]}>{title}</Text>
        {subtitle ? <Text style={styles.settingsSubtitle}>{subtitle}</Text> : null}
      </View>
      {badge
        ? <Pill label={badge} tone="light" />
        : <Ionicons name="chevron-forward" size={16} color={THEME.placeholder} />
      }
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
  },
  emptyBadge: {
    width: 76,
    height: 76,
    borderRadius: 26,
    backgroundColor: THEME.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  emptyBadgeEmoji: {
    fontSize: 34,
  },
  emptyTitle: {
    color: THEME.text,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  emptyDescription: {
    color: THEME.muted,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 10,
  },
  emptyAction: {
    marginTop: 20,
    backgroundColor: THEME.primary,
    borderRadius: 14,
    paddingHorizontal: 24,
    paddingVertical: 12,
  },
  emptyActionText: {
    color: '#FFF',
    fontWeight: '800',
    fontSize: 14,
  },
  cartCard: {
    flexDirection: 'row',
    padding: 14,
    marginBottom: 10,
    alignItems: 'center',
  },
  cartVisual: {
    width: 60,
    height: 60,
    borderRadius: 18,
    backgroundColor: THEME.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  cartVisualText: {
    fontSize: 26,
  },
  cartBody: {
    flex: 1,
  },
  cartItemName: {
    color: THEME.text,
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  cartItemMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  cartItemMetaText: {
    color: THEME.muted,
    fontSize: 11,
  },
  cartItemFooter: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cartItemPrice: {
    color: THEME.primary,
    fontSize: 16,
    fontWeight: '800',
  },
  removeButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.dangerLight,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  cartRemoveText: {
    color: THEME.danger,
    fontSize: 12,
    fontWeight: '700',
  },
  orderCard: {
    padding: 18,
    marginBottom: 12,
  },
  orderTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 18,
  },
  orderNumber: {
    color: THEME.text,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  orderMeta: {
    color: THEME.muted,
    fontSize: 12,
    marginTop: 4,
  },
  timelineWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timelineColumn: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  timelineDot: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: THEME.lineLight,
    borderWidth: 2,
    borderColor: THEME.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timelineDotActive: {
    backgroundColor: THEME.success,
    borderColor: THEME.success,
  },
  timelineDotCurrent: {
    backgroundColor: THEME.primary,
    borderColor: THEME.primary,
  },
  timelineLine: {
    flex: 1,
    height: 2,
    backgroundColor: THEME.line,
    marginHorizontal: 2,
  },
  timelineLineActive: {
    backgroundColor: THEME.success,
  },
  timelineLabelRow: {
    flexDirection: 'row',
    marginTop: 8,
    marginBottom: 14,
  },
  timelineLabel: {
    flex: 1,
    color: THEME.placeholder,
    fontSize: 10,
    fontWeight: '600',
    textAlign: 'center',
  },
  timelineLabelActive: {
    color: THEME.text,
    fontWeight: '700',
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: THEME.lineLight,
    paddingTop: 12,
  },
  orderPrice: {
    color: THEME.primary,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  orderTrackButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.primaryBg,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  orderTrackText: {
    color: THEME.primary,
    fontSize: 12,
    fontWeight: '700',
  },
  profileHero: {
    alignItems: 'center',
    padding: 24,
    marginBottom: 16,
    backgroundColor: THEME.secondary,
    borderColor: THEME.secondary,
  },
  profileAvatar: {
    width: 74,
    height: 74,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  profileAvatarText: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: '800',
  },
  profileName: {
    color: '#FFF9F0',
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  profileEmail: {
    color: 'rgba(255,255,255,0.55)',
    fontSize: 13,
    marginTop: 4,
  },
  profilePills: {
    marginTop: 12,
    marginBottom: 20,
  },
  profileStats: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 10,
    width: '100%',
  },
  profileStatItem: {
    flex: 1,
    alignItems: 'center',
  },
  profileStatDivider: {
    width: 1,
    backgroundColor: 'rgba(255,255,255,0.15)',
    marginVertical: 4,
  },
  profileStatValue: {
    color: '#FFF9F0',
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  profileStatLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 11,
    marginTop: 3,
    fontWeight: '600',
  },
  settingsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: THEME.lineLight,
    gap: 14,
  },
  settingsIconBox: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: THEME.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsIconBoxDanger: {
    backgroundColor: THEME.dangerLight,
  },
  settingsBody: {
    flex: 1,
  },
  settingsTitle: {
    color: THEME.text,
    fontSize: 14,
    fontWeight: '700',
  },
  settingsTitleDanger: {
    color: THEME.danger,
  },
  settingsSubtitle: {
    color: THEME.muted,
    fontSize: 12,
    marginTop: 2,
  },
});
