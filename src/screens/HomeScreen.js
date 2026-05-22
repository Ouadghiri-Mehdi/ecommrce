import React from 'react';
import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSelector } from 'react-redux';
import {
  CATEGORY_PILLS,
  PROMO_BANNER,
  SERVICE_BENEFITS,
  STORES,
  TESTIMONIALS,
} from '../data/mockData';
import {
  BenefitCard,
  CalloutCard,
  CategoryChip,
  HeroBanner,
  PromoBanner,
  StoreCard,
  TestimonialCard,
} from '../components/commerce';
import { SearchBar, SectionHeader } from '../components/ui';
import { THEME } from '../theme/theme';

export default function HomeScreen({ navigation }) {
  const cartCount = useSelector((state) => state.cart.items.length);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <StatusBar style="dark" />

      {/* Search bar */}
      <SearchBar
        placeholder="Rechercher un produit, une boutique..."
        onPress={() => Alert.alert('Recherche', 'La recherche sera disponible prochainement.')}
      />

      <View style={styles.spacer} />

      {/* Hero */}
      <HeroBanner
        leftLabel="MVP Curated"
        rightLabel={cartCount > 0 ? `${cartCount} article${cartCount > 1 ? 's' : ''}` : 'Panier vide'}
        title="Achetez en Europe, recevez à Nouakchott."
        subtitle="Plus clair, plus rapide, et vraiment fait pour vous."
        stats={[
          { value: '5-10 j', label: 'Délai moyen' },
          { value: 'Inclus', label: 'Douanes' },
          { value: 'Kalbe', label: 'Paiement' },
        ]}
      />

      {/* Promo banner */}
      <PromoBanner
        eyebrow={PROMO_BANNER.eyebrow}
        title={PROMO_BANNER.title}
        label={PROMO_BANNER.label}
        onPress={() => Alert.alert('Offre', 'Promotion disponible ce mois uniquement.')}
      />

      {/* Stores */}
      <SectionHeader eyebrow="Boutiques" title="Où voulez-vous shopper ?" action="Voir tout" />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
        {CATEGORY_PILLS.map((c) => <CategoryChip key={c} label={c} />)}
      </ScrollView>

      <View style={styles.storeGrid}>
        {STORES.map((store) => (
          <StoreCard
            key={store.id}
            store={store}
            onPress={() => navigation.navigate('Shopping', { store })}
          />
        ))}
      </View>

      {/* How it works */}
      <SectionHeader eyebrow="Processus" title="Comment ça marche" />

      <View style={styles.stepsCard}>
        {[
          { step: '01', icon: '🏪', title: 'Choisissez une boutique', desc: 'Amazon, Zara, H&M, Decathlon et bien d\'autres.' },
          { step: '02', icon: '🛒', title: 'Composez votre panier', desc: 'Ajoutez vos articles et visualisez le coût total.' },
          { step: '03', icon: '💳', title: 'Payez en MRO via Kalbe', desc: 'Aucune carte internationale nécessaire.' },
          { step: '04', icon: '📦', title: 'Recevez à Nouakchott', desc: 'Suivi en temps réel jusqu\'à votre porte.' },
        ].map(({ step, icon, title, desc }, i) => (
          <View key={step} style={[styles.stepRow, i > 0 && styles.stepRowBorder]}>
            <View style={styles.stepLeft}>
              <Text style={styles.stepEmoji}>{icon}</Text>
              <Text style={styles.stepNum}>{step}</Text>
            </View>
            <View style={styles.stepBody}>
              <Text style={styles.stepTitle}>{title}</Text>
              <Text style={styles.stepDesc}>{desc}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Benefits */}
      <SectionHeader eyebrow="Avantages" title="Pourquoi nous choisir" />

      <View style={styles.benefitStack}>
        {SERVICE_BENEFITS.map((b) => (
          <BenefitCard key={b.title} icon={b.icon} title={b.title} description={b.description} />
        ))}
      </View>

      {/* Testimonials */}
      <SectionHeader eyebrow="Avis clients" title="Ils nous font confiance" />

      {TESTIMONIALS.map((item) => (
        <TestimonialCard
          key={item.id}
          quote={item.quote}
          author={`${item.name} · ${item.location}`}
          initials={item.initials}
        />
      ))}

      {/* Custom order callout */}
      <CalloutCard
        eyebrow="Commande personnalisée"
        title="Collez un lien produit, on s'occupe du reste."
        description="Utile pour les articles hors catalogue ou les boutiques de niche. Nous gérons l'achat et la livraison."
        buttonLabel="Importer un lien produit"
        onPress={() => Alert.alert('Commande sur lien', 'Ce flux sera connecté à une vraie demande client.')}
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
    padding: 18,
    paddingBottom: 120,
  },
  spacer: {
    height: 16,
  },
  categoryRow: {
    paddingBottom: 16,
  },
  storeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 28,
  },
  stepsCard: {
    backgroundColor: THEME.card,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: THEME.line,
    marginBottom: 28,
    overflow: 'hidden',
  },
  stepRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16,
    gap: 14,
  },
  stepRowBorder: {
    borderTopWidth: 1,
    borderTopColor: THEME.lineLight,
  },
  stepLeft: {
    alignItems: 'center',
    width: 40,
  },
  stepEmoji: {
    fontSize: 22,
    marginBottom: 4,
  },
  stepNum: {
    color: THEME.primary,
    fontSize: 11,
    fontWeight: '800',
  },
  stepBody: {
    flex: 1,
  },
  stepTitle: {
    color: THEME.text,
    fontSize: 14,
    fontWeight: '800',
    marginBottom: 3,
  },
  stepDesc: {
    color: THEME.muted,
    fontSize: 12,
    lineHeight: 18,
  },
  benefitStack: {
    marginBottom: 28,
    gap: 10,
  },
});
