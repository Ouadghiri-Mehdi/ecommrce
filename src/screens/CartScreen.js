import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { CalloutCard, ComparisonCard, ReassuranceCard } from '../components/commerce';
import { CartItemCard, EmptyStateCard } from '../components/account';
import { PrimaryButton } from '../components/ui';
import { removeItem } from '../store/slices/cartSlice';
import { THEME } from '../theme/theme';

export default function CartScreen({ navigation }) {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  const estimatedMro = (subtotal * 60 * 1.33).toFixed(0);

  return (
    <View style={styles.screen}>
      {cart.items.length === 0 ? (
        <EmptyStateCard
          badge="0"
          title="Panier encore vide"
          description="Commencez par selectionner une boutique pour composer votre prochaine commande."
        />
      ) : (
        <>
          <FlatList
            data={cart.items}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.list}
            ListHeaderComponent={
              <>
                <CalloutCard
                  eyebrow="Panier"
                  title="Revoyez votre selection avant paiement."
                  description="Le bon panier e-commerce rassure sur le contenu, le montant et la prochaine etape."
                  buttonLabel="Continuer vos achats"
                  onPress={() => navigation.navigate('Home')}
                />
                <ComparisonCard merchantPrice={`${subtotal.toFixed(2)} EUR`} totalMro={`${estimatedMro} MRO`} />
              </>
            }
            renderItem={({ item }) => (
              <CartItemCard item={item} onRemove={() => dispatch(removeItem(item.id))} />
            )}
          />

          <View style={styles.checkoutTray}>
            <Text style={styles.checkoutTrayLabel}>Sous-total</Text>
            <Text style={styles.checkoutTrayValue}>{subtotal.toFixed(2)} EUR</Text>
            <Text style={styles.checkoutTrayHint}>Estime rendu Mauritanie: {estimatedMro} MRO</Text>
            <PrimaryButton label="Continuer vers le paiement" onPress={() => navigation.navigate('Checkout')} />
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: THEME.bg,
  },
  list: {
    padding: 20,
    paddingBottom: 160,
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
  },
  checkoutTrayLabel: {
    color: THEME.muted,
    fontSize: 13,
  },
  checkoutTrayValue: {
    color: THEME.text,
    fontSize: 26,
    fontWeight: '800',
    marginTop: 4,
    marginBottom: 6,
  },
  checkoutTrayHint: {
    color: THEME.muted,
    fontSize: 12,
    marginBottom: 14,
  },
});
