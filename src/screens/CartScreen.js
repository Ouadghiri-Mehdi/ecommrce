import React from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { ComparisonCard } from '../components/commerce';
import { CartItemCard, EmptyStateCard } from '../components/account';
import { PrimaryButton } from '../components/ui';
import { removeItem } from '../store/slices/cartSlice';
import { THEME } from '../theme/theme';

export default function CartScreen({ navigation }) {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  const estimatedMro = (subtotal * 60 * 1.33).toFixed(0);

  if (cart.items.length === 0) {
    return (
      <View style={styles.screen}>
        <EmptyStateCard
          icon="bag-outline"
          title="Votre panier est vide"
          description="Parcourez nos boutiques et ajoutez vos articles préférés pour commencer."
          actionLabel="Explorer les boutiques"
          onAction={() => navigation.navigate('Home')}
        />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={cart.items}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <>
            {/* Cart summary top */}
            <View style={styles.summaryBanner}>
              <View style={styles.summaryBannerLeft}>
                <Text style={styles.summaryBannerCount}>{cart.items.length} article{cart.items.length > 1 ? 's' : ''}</Text>
                <Text style={styles.summaryBannerLabel}>dans votre panier</Text>
              </View>
              <TouchableOpacity
                style={styles.continueButton}
                onPress={() => navigation.navigate('Home')}
              >
                <Ionicons name="add" size={14} color={THEME.primary} />
                <Text style={styles.continueText}> Continuer</Text>
              </TouchableOpacity>
            </View>

            <ComparisonCard merchantPrice={`${subtotal.toFixed(2)} EUR`} totalMro={`${estimatedMro} MRO`} />
          </>
        }
        ListFooterComponent={<View style={{ height: 20 }} />}
        renderItem={({ item }) => (
          <CartItemCard item={item} onRemove={() => dispatch(removeItem(item.id))} />
        )}
      />

      {/* Checkout tray */}
      <View style={styles.checkoutTray}>
        <View style={styles.trayRow}>
          <View>
            <Text style={styles.trayLabel}>Sous-total estimé</Text>
            <Text style={styles.trayValue}>{subtotal.toFixed(2)} EUR</Text>
            <Text style={styles.trayHint}>≈ {estimatedMro} MRO livré à Nouakchott</Text>
          </View>
        </View>
        <PrimaryButton
          label="Passer à la commande →"
          onPress={() => navigation.navigate('Checkout')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: THEME.bg,
  },
  list: {
    padding: 18,
    paddingBottom: 20,
  },
  summaryBanner: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: THEME.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: THEME.line,
    padding: 16,
    marginBottom: 14,
  },
  summaryBannerLeft: {},
  summaryBannerCount: {
    color: THEME.text,
    fontSize: 18,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  summaryBannerLabel: {
    color: THEME.muted,
    fontSize: 13,
    marginTop: 2,
  },
  continueButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.primaryBg,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 9,
  },
  continueText: {
    color: THEME.primary,
    fontSize: 13,
    fontWeight: '700',
  },
  checkoutTray: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 18,
    backgroundColor: THEME.card,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: THEME.line,
    padding: 18,
    shadowColor: THEME.shadow,
    shadowOpacity: 0.10,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -4 },
    elevation: 8,
    gap: 14,
  },
  trayRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  trayLabel: {
    color: THEME.muted,
    fontSize: 12,
    fontWeight: '600',
  },
  trayValue: {
    color: THEME.text,
    fontSize: 24,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginTop: 2,
  },
  trayHint: {
    color: THEME.muted,
    fontSize: 11,
    marginTop: 2,
  },
});
