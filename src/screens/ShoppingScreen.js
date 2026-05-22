import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { CategoryChip, ProductCard } from '../components/commerce';
import { SearchBar, SectionHeader, Surface } from '../components/ui';
import { PRODUCT_CATALOG } from '../data/mockData';
import { addItem } from '../store/slices/cartSlice';
import { THEME } from '../theme/theme';
import { useDispatch } from 'react-redux';

const FILTERS = ['Tout', 'Nouveautés', 'Top notés', 'Promo', 'Livraison rapide'];

export default function ShoppingScreen({ route }) {
  const { store } = route.params;
  const dispatch = useDispatch();
  const [activeFilter, setActiveFilter] = useState('Tout');

  const addToCartHandler = (product) => {
    dispatch(addItem({
      id: `${store.id}-${Date.now()}-${product.id}`,
      name: `${store.name} — ${product.name}`,
      price: product.price,
      emoji: product.emoji,
    }));
    Alert.alert('Ajouté ✓', `${product.name} a été ajouté à votre panier.`);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

      {/* Store header */}
      <Surface style={styles.storeHeader}>
        <View style={[styles.storeHeaderBadge, { backgroundColor: store.color }]}>
          <Text style={styles.storeHeaderCode}>{store.code}</Text>
        </View>
        <View style={styles.storeHeaderBody}>
          <Text style={styles.storeHeaderName}>{store.name}</Text>
          <Text style={styles.storeHeaderCategory}>{store.category}</Text>
          <View style={styles.storeHeaderMeta}>
            <View style={styles.storeEtaBadge}>
              <Ionicons name="time-outline" size={12} color={THEME.muted} />
              <Text style={styles.storeEtaText}> {store.eta}</Text>
            </View>
            <View style={styles.storeShipBadge}>
              <Ionicons name="shield-checkmark-outline" size={12} color={THEME.success} />
              <Text style={styles.storeShipText}> Douanes incluses</Text>
            </View>
          </View>
        </View>
      </Surface>

      {/* Search */}
      <SearchBar
        placeholder={`Rechercher dans ${store.name}...`}
        onPress={() => Alert.alert('Recherche', `Recherche dans ${store.name} bientôt disponible.`)}
      />

      {/* Filters */}
      <SectionHeader eyebrow="Catalogue" title="Articles en vedette" />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
        {FILTERS.map((f) => (
          <CategoryChip
            key={f}
            label={f}
            active={activeFilter === f}
            onPress={() => setActiveFilter(f)}
          />
        ))}
      </ScrollView>

      {/* Product count */}
      <View style={styles.resultRow}>
        <Text style={styles.resultText}>{PRODUCT_CATALOG.length} articles trouvés</Text>
        <View style={styles.sortButton}>
          <Ionicons name="options-outline" size={14} color={THEME.muted} />
          <Text style={styles.sortText}> Trier</Text>
        </View>
      </View>

      {/* Products */}
      {PRODUCT_CATALOG.map((item) => (
        <ProductCard
          key={item.id}
          store={store}
          product={item}
          estimatedMro={(item.price * 60 * 1.33).toFixed(0)}
          onSave={() => Alert.alert('Sauvegardé ♥', `${item.name} ajouté à votre liste de souhaits.`)}
          onAdd={() => addToCartHandler(item)}
        />
      ))}

      {/* Custom order */}
      <View style={styles.customOrderCard}>
        <Text style={styles.customOrderEmoji}>🔗</Text>
        <View style={styles.customOrderBody}>
          <Text style={styles.customOrderTitle}>Produit non trouvé ?</Text>
          <Text style={styles.customOrderDesc}>Collez un lien produit et on l'achète pour vous.</Text>
        </View>
        <View style={styles.customOrderArrow}>
          <Ionicons name="chevron-forward" size={18} color={THEME.primary} />
        </View>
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
    gap: 0,
  },
  storeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    marginBottom: 16,
    gap: 14,
  },
  storeHeaderBadge: {
    width: 52,
    height: 52,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  storeHeaderCode: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '800',
  },
  storeHeaderBody: {
    flex: 1,
  },
  storeHeaderName: {
    color: THEME.text,
    fontSize: 17,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  storeHeaderCategory: {
    color: THEME.muted,
    fontSize: 12,
    marginTop: 2,
  },
  storeHeaderMeta: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 8,
  },
  storeEtaBadge: {
    flexDirection: 'row',
    alignItems: 'center',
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
  storeShipBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.successLight,
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  storeShipText: {
    color: THEME.success,
    fontSize: 11,
    fontWeight: '700',
  },
  filterRow: {
    paddingBottom: 16,
    gap: 0,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultText: {
    color: THEME.muted,
    fontSize: 13,
    fontWeight: '600',
  },
  sortButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.card,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: THEME.line,
  },
  sortText: {
    color: THEME.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  customOrderCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: THEME.line,
    padding: 16,
    marginTop: 8,
    gap: 14,
  },
  customOrderEmoji: {
    fontSize: 28,
  },
  customOrderBody: {
    flex: 1,
  },
  customOrderTitle: {
    color: THEME.text,
    fontSize: 14,
    fontWeight: '800',
  },
  customOrderDesc: {
    color: THEME.muted,
    fontSize: 12,
    marginTop: 3,
  },
  customOrderArrow: {
    width: 32,
    height: 32,
    borderRadius: 10,
    backgroundColor: THEME.primaryBg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
