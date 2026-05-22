import React, { useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useDispatch, useSelector } from 'react-redux';
import { ReassuranceCard } from '../components/commerce';
import { InputField, PrimaryButton, Surface } from '../components/ui';
import { clear } from '../store/slices/cartSlice';
import { addOrder } from '../store/slices/ordersSlice';
import { THEME } from '../theme/theme';

const STEPS = ['Livraison', 'Paiement', 'Confirmation'];

export default function CheckoutScreen({ navigation }) {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const [step, setStep] = useState(0);

  // Address fields
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');

  // Payment fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const EUR_TO_MRO = 60;
  const subtotal = cart.items.reduce((sum, item) => sum + item.price, 0);
  const commission = +(subtotal * 0.18).toFixed(2);
  const shipping = 500;
  const customs = +(subtotal * 0.15).toFixed(2);
  const totalMRO = +((subtotal + commission + customs) * EUR_TO_MRO + shipping).toFixed(0);

  const handleDeliveryNext = () => {
    if (!fullName || !phone || !address) {
      Alert.alert('Champs manquants', 'Veuillez remplir tous les champs de livraison.');
      return;
    }
    setStep(1);
  };

  const handlePay = () => {
    if (!cardNumber || !cardExpiry || !cardCvv) {
      Alert.alert('Informations carte', 'Veuillez renseigner vos informations Kalbe.');
      return;
    }
    dispatch(addOrder({ id: Date.now(), total: totalMRO, status: 'Confirmée' }));
    dispatch(clear());
    setStep(2);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>

      {/* Step indicator */}
      <View style={styles.stepBar}>
        {STEPS.map((s, i) => (
          <React.Fragment key={s}>
            <View style={styles.stepItem}>
              <View style={[styles.stepCircle, i <= step && styles.stepCircleActive, i < step && styles.stepCircleDone]}>
                {i < step
                  ? <Ionicons name="checkmark" size={14} color="#FFF" />
                  : <Text style={[styles.stepCircleText, i <= step && styles.stepCircleTextActive]}>{i + 1}</Text>
                }
              </View>
              <Text style={[styles.stepLabel, i <= step && styles.stepLabelActive]}>{s}</Text>
            </View>
            {i < STEPS.length - 1 && (
              <View style={[styles.stepConnector, i < step && styles.stepConnectorActive]} />
            )}
          </React.Fragment>
        ))}
      </View>

      {/* STEP 0 — Delivery */}
      {step === 0 && (
        <>
          <Surface style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="location-outline" size={20} color={THEME.secondary} />
              <Text style={styles.sectionTitle}>Adresse de livraison</Text>
            </View>

            <InputField
              label="Nom complet"
              icon="person-outline"
              placeholder="Votre nom complet"
              value={fullName}
              onChangeText={setFullName}
            />
            <InputField
              label="Téléphone WhatsApp"
              icon="call-outline"
              placeholder="+222 XX XX XX XX"
              value={phone}
              onChangeText={setPhone}
              keyboardType="phone-pad"
            />
            <InputField
              label="Quartier / Rue"
              icon="map-outline"
              placeholder="Ex: Tevragh Zeina, Rue 42"
              value={address}
              onChangeText={setAddress}
            />

            <View style={styles.cityRow}>
              <View style={styles.cityBadge}>
                <Ionicons name="location" size={14} color={THEME.secondary} />
                <Text style={styles.cityText}> Nouakchott — Mauritanie</Text>
              </View>
              <Text style={styles.cityHint}>Ville de livraison fixe</Text>
            </View>
          </Surface>

          <PrimaryButton label="Continuer vers le paiement →" onPress={handleDeliveryNext} style={styles.actionButton} />
        </>
      )}

      {/* STEP 1 — Payment */}
      {step === 1 && (
        <>
          {/* Order summary */}
          <Surface style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="receipt-outline" size={20} color={THEME.secondary} />
              <Text style={styles.sectionTitle}>Récapitulatif</Text>
            </View>
            {[
              { label: 'Sous-total produits', value: `${subtotal.toFixed(2)} EUR` },
              { label: 'Commission service (18%)', value: `${commission} EUR` },
              { label: 'Douanes estimées (15%)', value: `${customs} EUR` },
              { label: 'Livraison locale', value: `${shipping} MRO` },
            ].map(({ label, value }) => (
              <View key={label} style={styles.summaryRow}>
                <Text style={styles.summaryLabel}>{label}</Text>
                <Text style={styles.summaryValue}>{value}</Text>
              </View>
            ))}
            <View style={styles.divider} />
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total final</Text>
              <Text style={styles.totalValue}>{totalMRO} MRO</Text>
            </View>
          </Surface>

          {/* Kalbe payment */}
          <Surface style={styles.section}>
            <View style={styles.sectionHeader}>
              <Ionicons name="card-outline" size={20} color={THEME.secondary} />
              <Text style={styles.sectionTitle}>Paiement Kalbe</Text>
            </View>
            <View style={styles.kalbeBadge}>
              <Text style={styles.kalbeEmoji}>💳</Text>
              <View>
                <Text style={styles.kalbeName}>Carte Kalbe (Neotic)</Text>
                <Text style={styles.kalbeDesc}>Visa virtuelle mauritanienne</Text>
              </View>
              <View style={styles.kalbeCheck}>
                <Ionicons name="checkmark-circle" size={20} color={THEME.success} />
              </View>
            </View>

            <InputField
              label="Numéro de carte"
              icon="card-outline"
              placeholder="XXXX XXXX XXXX XXXX"
              value={cardNumber}
              onChangeText={setCardNumber}
              keyboardType="numeric"
              maxLength={19}
            />
            <View style={styles.cardRow}>
              <View style={styles.cardRowHalf}>
                <InputField
                  label="Date d'expiration"
                  icon="calendar-outline"
                  placeholder="MM/AA"
                  value={cardExpiry}
                  onChangeText={setCardExpiry}
                  keyboardType="numeric"
                  maxLength={5}
                />
              </View>
              <View style={styles.cardRowHalf}>
                <InputField
                  label="CVV"
                  icon="lock-closed-outline"
                  placeholder="XXX"
                  value={cardCvv}
                  onChangeText={setCardCvv}
                  keyboardType="numeric"
                  maxLength={3}
                  secureEntry
                />
              </View>
            </View>

            <View style={styles.secureRow}>
              <Ionicons name="shield-checkmark" size={14} color={THEME.success} />
              <Text style={styles.secureText}> Paiement sécurisé SSL · Données chiffrées</Text>
            </View>
          </Surface>

          <ReassuranceCard
            items={[
              'Achat du produit chez le marchand',
              'Gestion logistique et consolidation',
              'Droits de douane inclus dans le total',
              'Livraison finale à Nouakchott',
            ]}
          />

          <PrimaryButton label={`Payer ${totalMRO} MRO`} onPress={handlePay} style={styles.actionButton} />
          <Text style={styles.backLink} onPress={() => setStep(0)}>← Modifier l'adresse</Text>
        </>
      )}

      {/* STEP 2 — Confirmation */}
      {step === 2 && (
        <View style={styles.confirmWrapper}>
          <View style={styles.confirmBadge}>
            <Text style={styles.confirmEmoji}>🎉</Text>
          </View>
          <Text style={styles.confirmTitle}>Commande confirmée !</Text>
          <Text style={styles.confirmSubtitle}>
            Vous recevrez une confirmation par WhatsApp sous peu. Suivez votre commande depuis l'onglet Commandes.
          </Text>
          <View style={styles.confirmDetails}>
            {[
              { icon: 'location-outline', text: `Livraison à : ${fullName}` },
              { icon: 'cash-outline', text: `Montant payé : ${totalMRO} MRO` },
              { icon: 'time-outline', text: 'Délai estimé : 15–25 jours' },
            ].map(({ icon, text }) => (
              <View key={text} style={styles.confirmRow}>
                <Ionicons name={icon} size={16} color={THEME.secondary} />
                <Text style={styles.confirmRowText}>{text}</Text>
              </View>
            ))}
          </View>
          <PrimaryButton
            label="Voir mes commandes"
            onPress={() => navigation.navigate('Orders')}
            style={styles.actionButton}
          />
        </View>
      )}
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
    paddingBottom: 40,
  },
  stepBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    paddingHorizontal: 4,
  },
  stepItem: {
    alignItems: 'center',
  },
  stepCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: THEME.lineLight,
    borderWidth: 2,
    borderColor: THEME.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepCircleActive: {
    borderColor: THEME.primary,
    backgroundColor: THEME.primaryBg,
  },
  stepCircleDone: {
    backgroundColor: THEME.success,
    borderColor: THEME.success,
  },
  stepCircleText: {
    color: THEME.muted,
    fontSize: 13,
    fontWeight: '800',
  },
  stepCircleTextActive: {
    color: THEME.primary,
  },
  stepLabel: {
    color: THEME.muted,
    fontSize: 10,
    fontWeight: '700',
    marginTop: 5,
  },
  stepLabelActive: {
    color: THEME.text,
  },
  stepConnector: {
    flex: 1,
    height: 2,
    backgroundColor: THEME.line,
    marginHorizontal: 4,
    marginBottom: 18,
  },
  stepConnectorActive: {
    backgroundColor: THEME.success,
  },
  section: {
    padding: 18,
    marginBottom: 14,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 18,
  },
  sectionTitle: {
    color: THEME.text,
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  cityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: THEME.secondaryLight,
    borderRadius: 12,
    padding: 12,
  },
  cityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cityText: {
    color: THEME.secondary,
    fontSize: 13,
    fontWeight: '700',
  },
  cityHint: {
    color: THEME.secondaryMid,
    fontSize: 11,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: THEME.lineLight,
  },
  summaryLabel: {
    color: THEME.muted,
    fontSize: 13,
  },
  summaryValue: {
    color: THEME.text,
    fontSize: 13,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: THEME.line,
    marginVertical: 12,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    color: THEME.text,
    fontSize: 16,
    fontWeight: '800',
  },
  totalValue: {
    color: THEME.primary,
    fontSize: 22,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  kalbeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.secondaryLight,
    borderRadius: 14,
    padding: 14,
    marginBottom: 16,
    gap: 12,
  },
  kalbeEmoji: {
    fontSize: 26,
  },
  kalbeName: {
    color: THEME.secondary,
    fontSize: 14,
    fontWeight: '800',
  },
  kalbeDesc: {
    color: THEME.secondaryMid,
    fontSize: 12,
    marginTop: 2,
  },
  kalbeCheck: {
    marginLeft: 'auto',
  },
  cardRow: {
    flexDirection: 'row',
    gap: 12,
  },
  cardRowHalf: {
    flex: 1,
  },
  secureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.successLight,
    borderRadius: 10,
    padding: 10,
    marginTop: 4,
  },
  secureText: {
    color: THEME.success,
    fontSize: 12,
    fontWeight: '600',
  },
  actionButton: {
    marginTop: 8,
    marginBottom: 4,
  },
  backLink: {
    textAlign: 'center',
    color: THEME.muted,
    fontSize: 13,
    fontWeight: '600',
    marginTop: 12,
    padding: 8,
  },
  confirmWrapper: {
    alignItems: 'center',
    paddingTop: 20,
  },
  confirmBadge: {
    width: 86,
    height: 86,
    borderRadius: 30,
    backgroundColor: THEME.successLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  confirmEmoji: {
    fontSize: 40,
  },
  confirmTitle: {
    color: THEME.text,
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
    marginBottom: 10,
  },
  confirmSubtitle: {
    color: THEME.muted,
    fontSize: 14,
    lineHeight: 22,
    textAlign: 'center',
    marginBottom: 24,
  },
  confirmDetails: {
    width: '100%',
    backgroundColor: THEME.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: THEME.line,
    padding: 16,
    gap: 12,
    marginBottom: 24,
  },
  confirmRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  confirmRowText: {
    color: THEME.text,
    fontSize: 14,
    fontWeight: '600',
  },
});
