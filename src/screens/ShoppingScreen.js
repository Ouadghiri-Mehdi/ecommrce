import React from 'react';
import { Alert, ScrollView, StyleSheet } from 'react-native';
import { CalloutCard, CategoryChip, ProductCard } from '../components/commerce';
import { SectionHeader } from '../components/ui';
import { PRODUCT_CATALOG } from '../data/mockData';
import { addItem } from '../store/slices/cartSlice';
import { THEME } from '../theme/theme';
import { useDispatch } from 'react-redux';

export default function ShoppingScreen({ route }) {
  const { store } = route.params;
  const dispatch = useDispatch();

  const addToCartHandler = (product) => {
    dispatch(
      addItem({
        id: `${store.id}-${Date.now()}-${product.id}`,
        name: `${store.name} ${product.name}`,
        price: product.price,
      })
    );
    Alert.alert('Ajoute au panier', `${product.name} a ete ajoute a votre panier.`);
  };

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <CalloutCard
        eyebrow={store.code}
        title={store.name}
        description="Collection selectionnee avec une presentation plus premium et plus lisible."
        buttonLabel="Voir les offres du jour"
        onPress={() => {}}
      />

      <SectionHeader eyebrow="Catalogue" title="Pieces en vedette" />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
        {['Tout', 'Nouveautes', 'Top notes', 'Promo', 'Livraison rapide'].map((filter) => (
          <CategoryChip key={filter} label={filter} />
        ))}
      </ScrollView>

      {PRODUCT_CATALOG.map((item) => (
        <ProductCard
          key={item.id}
          store={store}
          product={item}
          estimatedMro={(item.price * 60 * 1.33).toFixed(0)}
          onSave={() => Alert.alert('Wishlist', `${item.name} a ete sauvegarde.`)}
          onAdd={() => addToCartHandler(item)}
        />
      ))}

      <CalloutCard
        eyebrow="Service"
        title="Besoin d un produit d une autre boutique ?"
        description="Le flux e-commerce doit aussi gerer les cas reels: commandes sur lien, demandes specifiques et sourcing hors catalogue."
        buttonLabel="Demander un achat sur lien"
        onPress={() => Alert.alert('Commande personnalisee', 'Ce flux sera branche a une vraie demande client.')}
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
  filterRow: {
    paddingBottom: 16,
  },
});
