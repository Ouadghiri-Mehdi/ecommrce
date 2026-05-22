import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../theme/theme';
import { GhostButton, Pill, PrimaryButton, SecondaryButton, Surface } from './ui';

export function HeroBanner({ leftLabel, rightLabel, title, subtitle, stats }) {
  return (
    <View style={styles.heroCard}>
      <View style={styles.heroDeco1} />
      <View style={styles.heroDeco2} />
      <View style={styles.heroTopRow}>
        <Pill label={leftLabel} tone="dark" />
        <View style={styles.heroBadgeRight}>
          <Ionicons name="bag-outline" size={13} color="#FFF8F1" />
          <Text style={styles.heroBadgeText}>{rightLabel}</Text>
        </View>
      </View>
      <Text style={styles.heroTitle}>{title}</Text>
      <Text style={styles.heroSubtitle}>{subtitle}</Text>
      <View style={styles.heroStatsRow}>
        {stats.map((stat, index) => (
          <View key={stat.label} style={[styles.heroStatCard, index < stats.length - 1 && styles.heroStatCardBorder]}>
            <Text style={styles.heroStatValue}>{stat.value}</Text>
            <Text style={styles.heroStatLabel}>{stat.label}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

export function CategoryChip({ label, active, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.categoryChip, active && styles.categoryChipActive]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Text style={[styles.categoryChipText, active && styles.categoryChipTextActive]}>{label}</Text>
    </TouchableOpacity>
  );
}

export function StoreCard({ store, onPress }) {
  return (
    <TouchableOpacity style={styles.storeCard} onPress={onPress} activeOpacity={0.88}>
      <View style={[styles.storeBadge, { backgroundColor: store.color }]}>
        <Text style={styles.storeBadgeText}>{store.code}</Text>
      </View>
      <Text style={styles.storeName}>{store.name}</Text>
      <Text style={styles.storeDescription}>{store.description}</Text>
      <View style={styles.storeFooter}>
        <View style={styles.storeEta}>
          <Ionicons name="time-outline" size={11} color={THEME.muted} />
          <Text style={styles.storeEtaText}>{store.eta}</Text>
        </View>
        <Text style={styles.storeLink}>Explorer →</Text>
      </View>
    </TouchableOpacity>
  );
}

export function BenefitCard({ icon, title, description }) {
  return (
    <Surface style={styles.benefitCard}>
      <Text style={styles.benefitIcon}>{icon}</Text>
      <View style={styles.benefitBody}>
        <Text style={styles.benefitTitle}>{title}</Text>
        <Text style={styles.benefitDescription}>{description}</Text>
      </View>
    </Surface>
  );
}

export function TestimonialCard({ quote, author, initials }) {
  return (
    <Surface style={styles.testimonialCard}>
      <View style={styles.testimonialHeader}>
        <View style={styles.testimonialAvatar}>
          <Text style={styles.testimonialAvatarText}>{initials || author.slice(0, 2).toUpperCase()}</Text>
        </View>
        <View style={styles.testimonialStars}>
          {[1, 2, 3, 4, 5].map((i) => (
            <Ionicons key={i} name="star" size={12} color={THEME.accent} />
          ))}
        </View>
      </View>
      <Text style={styles.testimonialQuote}>"{quote}"</Text>
      <Text style={styles.testimonialAuthor}>{author}</Text>
    </Surface>
  );
}

export function ProductCard({ store, product, estimatedMro, onSave, onAdd }) {
  return (
    <Surface style={styles.productCard}>
      <View style={[styles.productVisual, { backgroundColor: store.color + '18' }]}>
        <Text style={styles.productEmoji}>{product.emoji || store.code}</Text>
        <View style={styles.productTagBadge}>
          <Text style={styles.productTagText}>{product.tag}</Text>
        </View>
      </View>
      <View style={styles.productBody}>
        <View style={styles.productTopRow}>
          <Text style={styles.productTitle} numberOfLines={1}>{product.name}</Text>
        </View>
        <View style={styles.ratingRow}>
          <Ionicons name="star" size={12} color={THEME.accent} />
          <Text style={styles.ratingText}>{product.rating}</Text>
          <Text style={styles.ratingCount}>({product.reviews})</Text>
        </View>
        <Text style={styles.productDescription} numberOfLines={2}>{product.description}</Text>
        <View style={styles.metaRow}>
          <Text style={styles.oldPrice}>{product.oldPrice} €</Text>
          <View style={styles.shippingRow}>
            <Ionicons name="cube-outline" size={11} color={THEME.success} />
            <Text style={styles.shippingBadge}> {product.shipping}</Text>
          </View>
        </View>
        <View style={styles.productFooter}>
          <View>
            <Text style={styles.productPrice}>{product.price} EUR</Text>
            <Text style={styles.totalHint}>≈ {estimatedMro} MRO livré</Text>
          </View>
          <View style={styles.productActions}>
            <TouchableOpacity style={styles.saveButton} onPress={onSave}>
              <Ionicons name="heart-outline" size={18} color={THEME.primary} />
            </TouchableOpacity>
            <SecondaryButton label="Ajouter" onPress={onAdd} style={styles.addButton} />
          </View>
        </View>
      </View>
    </Surface>
  );
}

export function ComparisonCard({ merchantPrice, totalMro }) {
  return (
    <Surface style={styles.compareCard}>
      <Text style={styles.compareTitle}>Récapitulatif des frais</Text>
      <View style={styles.compareRow}>
        <Text style={styles.compareLabel}>Prix marchand</Text>
        <Text style={styles.compareValue}>{merchantPrice}</Text>
      </View>
      <View style={[styles.compareRow, styles.compareRowFinal]}>
        <Text style={styles.compareLabelFinal}>Total rendu Mauritanie</Text>
        <Text style={styles.compareFinal}>{totalMro}</Text>
      </View>
      <View style={styles.compareHintRow}>
        <Ionicons name="shield-checkmark-outline" size={13} color={THEME.success} />
        <Text style={styles.compareHint}> Douanes, service et livraison déjà inclus.</Text>
      </View>
    </Surface>
  );
}

export function ReassuranceCard({ items }) {
  return (
    <Surface style={styles.reassuranceCard}>
      <Text style={styles.reassuranceTitle}>Ce que vous payez couvre</Text>
      {items.map((item) => (
        <View key={item} style={styles.reassuranceRow}>
          <Ionicons name="checkmark-circle" size={16} color={THEME.success} />
          <Text style={styles.reassuranceItem}> {item}</Text>
        </View>
      ))}
    </Surface>
  );
}

export function CalloutCard({ eyebrow, title, description, buttonLabel, onPress }) {
  return (
    <Surface style={styles.calloutCard}>
      <Text style={styles.calloutEyebrow}>{eyebrow}</Text>
      <Text style={styles.calloutTitle}>{title}</Text>
      <Text style={styles.calloutDescription}>{description}</Text>
      <PrimaryButton label={buttonLabel} onPress={onPress} style={styles.calloutButton} />
    </Surface>
  );
}

export function PromoBanner({ eyebrow, title, label, onPress }) {
  return (
    <TouchableOpacity style={styles.promoBanner} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.promoContent}>
        <Text style={styles.promoEyebrow}>{eyebrow}</Text>
        <Text style={styles.promoTitle}>{title}</Text>
        <View style={styles.promoButton}>
          <Text style={styles.promoButtonText}>{label}</Text>
          <Ionicons name="arrow-forward" size={13} color={THEME.secondary} />
        </View>
      </View>
      <Text style={styles.promoEmoji}>✈️</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  heroCard: {
    borderRadius: 28,
    backgroundColor: THEME.secondary,
    padding: 22,
    marginBottom: 24,
    overflow: 'hidden',
    position: 'relative',
  },
  heroDeco1: {
    position: 'absolute',
    top: -30,
    right: -30,
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  heroDeco2: {
    position: 'absolute',
    bottom: -20,
    left: -20,
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(232,184,90,0.15)',
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  heroBadgeRight: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
    gap: 5,
  },
  heroBadgeText: {
    color: '#FFF8F1',
    fontSize: 12,
    fontWeight: '700',
  },
  heroTitle: {
    color: '#FBF7F0',
    fontSize: 27,
    lineHeight: 33,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  heroSubtitle: {
    color: '#C4DDD8',
    marginTop: 12,
    fontSize: 14,
    lineHeight: 22,
  },
  heroStatsRow: {
    flexDirection: 'row',
    marginTop: 22,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 18,
    overflow: 'hidden',
  },
  heroStatCard: {
    flex: 1,
    paddingVertical: 14,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  heroStatCardBorder: {
    borderRightWidth: 1,
    borderRightColor: 'rgba(255,255,255,0.12)',
  },
  heroStatValue: {
    color: '#FFF7ED',
    fontSize: 15,
    fontWeight: '800',
  },
  heroStatLabel: {
    color: '#9DC6BF',
    marginTop: 3,
    fontSize: 11,
    fontWeight: '600',
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 999,
    backgroundColor: THEME.card,
    borderWidth: 1,
    borderColor: THEME.line,
    marginRight: 8,
  },
  categoryChipActive: {
    backgroundColor: THEME.primary,
    borderColor: THEME.primary,
  },
  categoryChipText: {
    color: THEME.textSoft,
    fontSize: 13,
    fontWeight: '700',
  },
  categoryChipTextActive: {
    color: '#FFFFFF',
  },
  storeCard: {
    width: '48%',
    backgroundColor: THEME.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: THEME.line,
    padding: 16,
    marginBottom: 12,
    shadowColor: THEME.shadow,
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  storeBadge: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  storeBadgeText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  storeName: {
    fontSize: 16,
    fontWeight: '800',
    color: THEME.text,
    letterSpacing: -0.2,
  },
  storeDescription: {
    color: THEME.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
    marginBottom: 12,
  },
  storeFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  storeEta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: THEME.bgDeep,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  storeEtaText: {
    color: THEME.muted,
    fontSize: 11,
    fontWeight: '700',
  },
  storeLink: {
    color: THEME.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  benefitCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    marginBottom: 10,
    gap: 14,
  },
  benefitIcon: {
    fontSize: 24,
    marginTop: 2,
  },
  benefitBody: {
    flex: 1,
  },
  benefitTitle: {
    color: THEME.text,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 4,
  },
  benefitDescription: {
    color: THEME.muted,
    fontSize: 13,
    lineHeight: 20,
  },
  testimonialCard: {
    padding: 18,
    marginBottom: 10,
  },
  testimonialHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  testimonialAvatar: {
    width: 34,
    height: 34,
    borderRadius: 11,
    backgroundColor: THEME.secondaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  testimonialAvatarText: {
    color: THEME.secondary,
    fontSize: 12,
    fontWeight: '800',
  },
  testimonialStars: {
    flexDirection: 'row',
    gap: 2,
  },
  testimonialQuote: {
    color: THEME.text,
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '600',
    fontStyle: 'italic',
  },
  testimonialAuthor: {
    color: THEME.primary,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 10,
  },
  productCard: {
    flexDirection: 'row',
    marginBottom: 12,
    overflow: 'hidden',
  },
  productVisual: {
    width: 100,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    margin: 12,
    marginRight: 0,
    position: 'relative',
    minHeight: 110,
  },
  productEmoji: {
    fontSize: 36,
  },
  productTagBadge: {
    position: 'absolute',
    top: 8,
    left: 6,
    backgroundColor: THEME.accent,
    borderRadius: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  productTagText: {
    color: '#3D2800',
    fontSize: 9,
    fontWeight: '800',
  },
  productBody: {
    flex: 1,
    padding: 12,
  },
  productTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  productTitle: {
    color: THEME.text,
    fontSize: 15,
    fontWeight: '800',
    flex: 1,
    letterSpacing: -0.2,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    gap: 3,
  },
  ratingText: {
    color: THEME.text,
    fontSize: 12,
    fontWeight: '700',
  },
  ratingCount: {
    color: THEME.muted,
    fontSize: 11,
  },
  productDescription: {
    marginTop: 6,
    color: THEME.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
    gap: 10,
  },
  oldPrice: {
    color: THEME.placeholder,
    fontSize: 12,
    textDecorationLine: 'line-through',
  },
  shippingRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  shippingBadge: {
    color: THEME.success,
    fontSize: 11,
    fontWeight: '700',
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  productPrice: {
    color: THEME.primary,
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  totalHint: {
    color: THEME.muted,
    fontSize: 10,
    marginTop: 2,
  },
  productActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  saveButton: {
    width: 36,
    height: 36,
    borderRadius: 12,
    backgroundColor: THEME.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButton: {
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  compareCard: {
    padding: 18,
    marginBottom: 14,
  },
  compareTitle: {
    color: THEME.text,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 14,
  },
  compareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: THEME.lineLight,
  },
  compareRowFinal: {
    borderBottomWidth: 0,
    paddingTop: 12,
    marginTop: 4,
  },
  compareLabel: {
    color: THEME.muted,
    fontSize: 14,
  },
  compareLabelFinal: {
    color: THEME.text,
    fontSize: 15,
    fontWeight: '700',
  },
  compareValue: {
    color: THEME.text,
    fontSize: 14,
    fontWeight: '700',
  },
  compareFinal: {
    color: THEME.primary,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  compareHintRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    backgroundColor: THEME.successLight,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  compareHint: {
    color: THEME.success,
    fontSize: 12,
    fontWeight: '600',
  },
  reassuranceCard: {
    padding: 18,
    marginTop: 14,
  },
  reassuranceTitle: {
    color: THEME.text,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 12,
  },
  reassuranceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  reassuranceItem: {
    color: THEME.muted,
    fontSize: 13,
    lineHeight: 20,
    flex: 1,
  },
  calloutCard: {
    padding: 20,
    marginBottom: 20,
    backgroundColor: THEME.accentBg,
    borderColor: THEME.accentLight,
  },
  calloutEyebrow: {
    color: THEME.primary,
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
  },
  calloutTitle: {
    color: THEME.text,
    fontSize: 20,
    lineHeight: 27,
    fontWeight: '800',
    marginTop: 8,
    letterSpacing: -0.3,
  },
  calloutDescription: {
    color: THEME.muted,
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 16,
  },
  calloutButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 20,
    height: 46,
  },
  promoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: THEME.accentLight,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: THEME.accent,
    padding: 18,
    marginBottom: 24,
  },
  promoContent: {
    flex: 1,
  },
  promoEyebrow: {
    color: THEME.warning,
    fontSize: 10,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  promoTitle: {
    color: THEME.text,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.2,
    lineHeight: 22,
  },
  promoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 4,
  },
  promoButtonText: {
    color: THEME.secondary,
    fontSize: 13,
    fontWeight: '700',
  },
  promoEmoji: {
    fontSize: 38,
    marginLeft: 12,
  },
});
