import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { THEME } from '../theme/theme';
import { GhostButton, Pill, PrimaryButton, SecondaryButton, Surface } from './ui';

export function HeroBanner({ leftLabel, rightLabel, title, subtitle, stats }) {
  return (
    <View style={styles.heroCard}>
      <View style={styles.heroTopRow}>
        <Pill label={leftLabel} />
        <Pill label={rightLabel} tone="dark" />
      </View>
      <Text style={styles.heroTitle}>{title}</Text>
      <Text style={styles.heroSubtitle}>{subtitle}</Text>

      <View style={styles.heroStatsRow}>
        {stats.map((stat, index) => (
          <Surface key={stat.label} style={[styles.heroStatCard, index === stats.length - 1 && styles.heroStatCardLast]}>
            <Text style={styles.heroStatValue}>{stat.value}</Text>
            <Text style={styles.heroStatLabel}>{stat.label}</Text>
          </Surface>
        ))}
      </View>
    </View>
  );
}

export function CategoryChip({ label }) {
  return (
    <View style={styles.categoryChip}>
      <Text style={styles.categoryChipText}>{label}</Text>
    </View>
  );
}

export function StoreCard({ store, onPress }) {
  return (
    <TouchableOpacity style={styles.storeCard} onPress={onPress}>
      <View style={[styles.storeBadge, { backgroundColor: store.color }]}>
        <Text style={styles.storeBadgeText}>{store.code}</Text>
      </View>
      <Text style={styles.storeName}>{store.name}</Text>
      <Text style={styles.storeCategory}>{store.category}</Text>
      <View style={styles.storeMetaRow}>
        <Pill label={store.eta} tone="light" />
        <Text style={styles.storeLink}>Explorer</Text>
      </View>
    </TouchableOpacity>
  );
}

export function BenefitCard({ title, description }) {
  return (
    <Surface style={styles.benefitCard}>
      <Text style={styles.benefitTitle}>{title}</Text>
      <Text style={styles.benefitDescription}>{description}</Text>
    </Surface>
  );
}

export function TestimonialCard({ quote, author }) {
  return (
    <Surface style={styles.testimonialCard}>
      <Text style={styles.testimonialQuote}>"{quote}"</Text>
      <Text style={styles.testimonialAuthor}>{author}</Text>
    </Surface>
  );
}

export function ProductCard({ store, product, estimatedMro, onSave, onAdd }) {
  return (
    <Surface style={styles.productCard}>
      <View style={styles.productVisual}>
        <Text style={styles.productVisualText}>{store.code}</Text>
      </View>
      <View style={styles.productBody}>
        <View style={styles.productTopRow}>
          <Text style={styles.productTitle}>{product.name}</Text>
          <Pill label={product.tag} tone="light" />
        </View>
        <Text style={styles.rating}>{product.rating} / 5 - {product.reviews} avis</Text>
        <Text style={styles.productDescription}>
          Produit de demonstration avec codes e-commerce plus realistes: promo, note client et promesse logistique.
        </Text>
        <View style={styles.metaRow}>
          <Text style={styles.oldPrice}>{product.oldPrice} EUR</Text>
          <Text style={styles.shippingBadge}>{product.shipping}</Text>
        </View>
        <View style={styles.productFooter}>
          <View>
            <Text style={styles.productPrice}>{product.price} EUR</Text>
            <Text style={styles.totalHint}>Estime livre: {estimatedMro} MRO</Text>
          </View>
          <View style={styles.productActions}>
            <GhostButton label="Sauver" onPress={onSave} />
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
      <Text style={styles.compareTitle}>Comparaison simple</Text>
      <View style={styles.compareRow}>
        <Text style={styles.compareLabel}>Prix marchand</Text>
        <Text style={styles.compareValue}>{merchantPrice}</Text>
      </View>
      <View style={styles.compareRow}>
        <Text style={styles.compareLabel}>Prix rendu Mauritanie</Text>
        <Text style={styles.compareFinal}>{totalMro}</Text>
      </View>
      <Text style={styles.compareHint}>
        Douanes, service et livraison locale deja integres dans le total affiche.
      </Text>
    </Surface>
  );
}

export function ReassuranceCard({ items }) {
  return (
    <Surface style={styles.reassuranceCard}>
      <Text style={styles.reassuranceTitle}>Ce que vous payez couvre</Text>
      {items.map((item) => (
        <Text key={item} style={styles.reassuranceItem}>- {item}</Text>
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

const styles = StyleSheet.create({
  heroCard: {
    borderRadius: 32,
    backgroundColor: THEME.secondary,
    padding: 22,
    marginBottom: 26,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  heroTitle: {
    color: '#FBF7F0',
    fontSize: 29,
    lineHeight: 35,
    fontWeight: '800',
    maxWidth: 300,
  },
  heroSubtitle: {
    color: '#D3E2DF',
    marginTop: 12,
    fontSize: 15,
    lineHeight: 23,
  },
  heroStatsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 22,
  },
  heroStatCard: {
    flex: 1,
    marginRight: 10,
    paddingVertical: 14,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderColor: 'rgba(255,255,255,0.10)',
  },
  heroStatCardLast: {
    marginRight: 0,
  },
  heroStatValue: {
    color: '#FFF7ED',
    fontSize: 16,
    fontWeight: '800',
  },
  heroStatLabel: {
    color: '#D6E4E1',
    marginTop: 4,
    fontSize: 12,
  },
  categoryChip: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 999,
    backgroundColor: '#FFF8F1',
    borderWidth: 1,
    borderColor: THEME.line,
    marginRight: 10,
  },
  categoryChipText: {
    color: THEME.text,
    fontSize: 13,
    fontWeight: '700',
  },
  storeCard: {
    width: '48%',
    backgroundColor: THEME.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: THEME.line,
    padding: 16,
    marginBottom: 14,
  },
  storeBadge: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  storeBadgeText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
  storeName: {
    fontSize: 17,
    fontWeight: '800',
    color: THEME.text,
  },
  storeCategory: {
    color: THEME.muted,
    marginTop: 4,
    marginBottom: 12,
  },
  storeMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  storeLink: {
    color: THEME.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  benefitCard: {
    padding: 18,
    marginBottom: 12,
  },
  benefitTitle: {
    color: THEME.text,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 6,
  },
  benefitDescription: {
    color: THEME.muted,
    fontSize: 13,
    lineHeight: 21,
  },
  testimonialCard: {
    padding: 18,
    marginBottom: 12,
    backgroundColor: '#FFF8F1',
  },
  testimonialQuote: {
    color: THEME.text,
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '700',
  },
  testimonialAuthor: {
    color: THEME.primary,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 12,
  },
  productCard: {
    flexDirection: 'row',
    padding: 14,
    marginBottom: 14,
  },
  productVisual: {
    width: 92,
    borderRadius: 22,
    backgroundColor: '#EFE2CF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  productVisualText: {
    fontSize: 22,
    fontWeight: '800',
    color: THEME.primaryDark,
  },
  productBody: {
    flex: 1,
  },
  productTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  productTitle: {
    color: THEME.text,
    fontSize: 17,
    fontWeight: '800',
    flex: 1,
    marginRight: 10,
  },
  rating: {
    marginTop: 8,
    color: THEME.secondary,
    fontSize: 12,
    fontWeight: '700',
  },
  productDescription: {
    marginTop: 8,
    color: THEME.muted,
    fontSize: 13,
    lineHeight: 20,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  oldPrice: {
    color: '#9A8F82',
    fontSize: 12,
    textDecorationLine: 'line-through',
    marginRight: 10,
  },
  shippingBadge: {
    color: THEME.success,
    fontSize: 12,
    fontWeight: '700',
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
  },
  productPrice: {
    color: THEME.primary,
    fontSize: 18,
    fontWeight: '800',
  },
  totalHint: {
    color: THEME.muted,
    fontSize: 11,
    marginTop: 4,
  },
  productActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  addButton: {
    marginLeft: 8,
  },
  compareCard: {
    padding: 20,
    marginBottom: 16,
    backgroundColor: '#FFF8F1',
  },
  compareTitle: {
    color: THEME.text,
    fontSize: 17,
    fontWeight: '800',
    marginBottom: 12,
  },
  compareRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
  },
  compareLabel: {
    color: THEME.muted,
    fontSize: 14,
  },
  compareValue: {
    color: THEME.text,
    fontSize: 14,
    fontWeight: '700',
  },
  compareFinal: {
    color: THEME.primary,
    fontSize: 18,
    fontWeight: '800',
  },
  compareHint: {
    color: THEME.muted,
    fontSize: 12,
    lineHeight: 19,
    marginTop: 10,
  },
  reassuranceCard: {
    padding: 20,
    marginTop: 16,
  },
  reassuranceTitle: {
    color: THEME.text,
    fontSize: 16,
    fontWeight: '800',
    marginBottom: 10,
  },
  reassuranceItem: {
    color: THEME.muted,
    fontSize: 13,
    lineHeight: 22,
  },
  calloutCard: {
    padding: 20,
    backgroundColor: '#F0E3D4',
  },
  calloutEyebrow: {
    color: THEME.primaryDark,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.3,
  },
  calloutTitle: {
    color: THEME.text,
    fontSize: 24,
    lineHeight: 30,
    fontWeight: '800',
    marginTop: 10,
  },
  calloutDescription: {
    color: THEME.muted,
    fontSize: 14,
    lineHeight: 22,
    marginTop: 10,
    marginBottom: 16,
  },
  calloutButton: {
    alignSelf: 'flex-start',
    paddingHorizontal: 18,
  },
});
