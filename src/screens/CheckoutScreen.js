import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { ComparisonCard, ReassuranceCard } from '../components/commerce';
import { PrimaryButton, Surface } from '../components/ui';
import { clear } from '../store/slices/cartSlice';
import { addOrder } from '../store/slices/ordersSlice';
import { THEME } from '../theme/theme';

export default function CheckoutScreen() {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  const EUR_TO_MRO = 60;
  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  const commission = subtotal * 0.18;
  const shipping = 500;
  const customs = subtotal * 0.15;
  const totalMRO = (subtotal + commission + customs) * EUR_TO_MRO + shipping;

  const handlePay = () => {
    dispatch(addOrder({ id: Date.now(), total: totalMRO, status: 'Confirmee' }));
    dispatch(clear());
    Alert.alert('Commande confirmee', 'Votre commande a ete enregistree avec succes.');
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Surface style={styles.summaryHero}>
        <Text style={styles.summaryEyebrow}>Resume financier</Text>
        <Text style={styles.summaryTitle}>Un checkout plus propre et plus transparent.</Text>
        <Text style={styles.summarySubtitle}>
          Chaque ligne reste visible pour installer de la confiance avant validation.
        </Text>
      </Surface>

      <ComparisonCard merchantPrice={`${subtotal.toFixed(2)} EUR`} totalMro={`${totalMRO.toFixed(0)} MRO`} />

      <Surface style={styles.summaryCard}>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Sous-total produits</Text>
          <Text style={styles.summaryValue}>{subtotal.toFixed(2)} EUR</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Commission service</Text>
          <Text style={styles.summaryValue}>{commission.toFixed(2)} EUR</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Douanes estimees</Text>
          <Text style={styles.summaryValue}>{customs.toFixed(2)} EUR</Text>
        </View>
        <View style={styles.summaryRow}>
          <Text style={styles.summaryLabel}>Livraison locale</Text>
          <Text style={styles.summaryValue}>{shipping} MRO</Text>
        </View>
        <View style={styles.divider} />
        <View style={styles.summaryRow}>
          <Text style={styles.totalLabel}>Total final</Text>
          <Text style={styles.totalValue}>{totalMRO.toFixed(0)} MRO</Text>
        </View>

        <PrimaryButton label="Confirmer et payer" onPress={handlePay} style={styles.primaryButton} />
      </Surface>

      <ReassuranceCard
        items={[
          'Achat du produit chez le marchand',
          'Gestion logistique et consolidation',
          'Estimation douaniere integree',
          'Livraison finale sur place',
        ]}
      />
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
    paddingBottom: 40,
  },
  summaryHero: {
    padding: 20,
    marginBottom: 16,
    backgroundColor: '#F0E3D4',
  },
  summaryEyebrow: {
    color: THEME.primaryDark,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    fontSize: 12,
    fontWeight: '700',
  },
  summaryTitle: {
    color: THEME.text,
    fontSize: 25,
    lineHeight: 31,
    fontWeight: '800',
    marginTop: 10,
  },
  summarySubtitle: {
    color: THEME.muted,
    marginTop: 10,
    lineHeight: 22,
  },
  summaryCard: {
    padding: 20,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 11,
  },
  summaryLabel: {
    color: THEME.muted,
    fontSize: 14,
  },
  summaryValue: {
    color: THEME.text,
    fontSize: 14,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: THEME.line,
    marginVertical: 10,
  },
  totalLabel: {
    color: THEME.text,
    fontSize: 18,
    fontWeight: '800',
  },
  totalValue: {
    color: THEME.primary,
    fontSize: 22,
    fontWeight: '800',
  },
  primaryButton: {
    marginTop: 22,
  },
});
