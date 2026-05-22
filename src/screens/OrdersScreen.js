import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSelector } from 'react-redux';
import { EmptyStateCard, OrderCard } from '../components/account';
import { ORDER_STEPS } from '../data/mockData';
import { THEME } from '../theme/theme';

export default function OrdersScreen({ navigation }) {
  const orders = useSelector((state) => state.orders.list);

  if (orders.length === 0) {
    return (
      <View style={styles.screen}>
        <EmptyStateCard
          icon="receipt-outline"
          title="Aucune commande"
          description="Vos prochaines commandes apparaîtront ici avec leur statut de livraison en temps réel."
          actionLabel="Commencer mes achats"
          onAction={() => navigation.navigate('Home')}
        />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <FlatList
        data={orders}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <View style={styles.headerLeft}>
              <Text style={styles.headerCount}>{orders.length} commande{orders.length > 1 ? 's' : ''}</Text>
              <Text style={styles.headerSub}>Toutes vos commandes en un coup d'œil</Text>
            </View>
            <View style={styles.headerBadge}>
              <Ionicons name="time-outline" size={14} color={THEME.secondary} />
              <Text style={styles.headerBadgeText}> En cours</Text>
            </View>
          </View>
        }
        renderItem={({ item, index }) => (
          <OrderCard
            orderNumber={1000 + index}
            status={item.status}
            total={`${item.total.toFixed(0)} MRO`}
            steps={ORDER_STEPS}
            currentStep={2}
          />
        )}
        ListFooterComponent={
          <View style={styles.supportCard}>
            <Ionicons name="chatbubble-ellipses-outline" size={20} color={THEME.secondary} />
            <View style={styles.supportBody}>
              <Text style={styles.supportTitle}>Besoin d'aide ?</Text>
              <Text style={styles.supportDesc}>Notre équipe répond via WhatsApp en moins de 4h.</Text>
            </View>
            <View style={styles.supportArrow}>
              <Ionicons name="logo-whatsapp" size={20} color="#25D366" />
            </View>
          </View>
        }
      />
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
    paddingBottom: 120,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  headerLeft: {},
  headerCount: {
    color: THEME.text,
    fontSize: 20,
    fontWeight: '800',
    letterSpacing: -0.3,
  },
  headerSub: {
    color: THEME.muted,
    fontSize: 13,
    marginTop: 3,
  },
  headerBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.secondaryLight,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  headerBadgeText: {
    color: THEME.secondary,
    fontSize: 12,
    fontWeight: '700',
  },
  supportCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: THEME.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: THEME.line,
    padding: 16,
    marginTop: 8,
    gap: 12,
  },
  supportBody: {
    flex: 1,
  },
  supportTitle: {
    color: THEME.text,
    fontSize: 14,
    fontWeight: '800',
  },
  supportDesc: {
    color: THEME.muted,
    fontSize: 12,
    marginTop: 2,
  },
  supportArrow: {
    width: 38,
    height: 38,
    borderRadius: 13,
    backgroundColor: '#E8F8EF',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
