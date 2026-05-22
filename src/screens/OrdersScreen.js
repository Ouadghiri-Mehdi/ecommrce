import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useSelector } from 'react-redux';
import { CalloutCard } from '../components/commerce';
import { EmptyStateCard, OrderCard } from '../components/account';
import { ORDER_STEPS } from '../data/mockData';
import { THEME } from '../theme/theme';

export default function OrdersScreen() {
  const orders = useSelector((state) => state.orders.list);

  return (
    <View style={styles.screen}>
      {orders.length === 0 ? (
        <EmptyStateCard
          badge="--"
          title="Aucune commande"
          description="Vos prochaines commandes apparaitront ici avec leur statut."
        />
      ) : (
        <FlatList
          data={orders}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.list}
          ListHeaderComponent={
            <CalloutCard
              eyebrow="Suivi"
              title="Vos commandes doivent inspirer confiance."
              description="Une bonne application e-commerce montre clairement l etat, le montant et la progression logistique."
              buttonLabel="Voir le support"
              onPress={() => {}}
            />
          }
          renderItem={({ item, index }) => (
            <OrderCard
              orderNumber={1000 + index}
              status={item.status}
              total={`${item.total.toFixed(0)} MRO`}
              steps={ORDER_STEPS}
            />
          )}
        />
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
    paddingBottom: 40,
  },
});
