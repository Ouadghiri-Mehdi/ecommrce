import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSelector } from 'react-redux';
import { CATEGORY_PILLS, SERVICE_BENEFITS, STORES, TESTIMONIALS } from '../data/mockData';
import { BenefitCard, CalloutCard, CategoryChip, HeroBanner, StoreCard, TestimonialCard } from '../components/commerce';
import { SectionHeader, Surface } from '../components/ui';
import { THEME } from '../theme/theme';

export default function HomeScreen({ navigation }) {
  const cartCount = useSelector((state) => state.cart.items.length);

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <StatusBar style="dark" />

      <HeroBanner
        leftLabel="MVP Curated"
        rightLabel={`${cartCount} article${cartCount > 1 ? 's' : ''}`}
        title="Achetez en Europe, recevez a Nouakchott."
        subtitle="Une experience plus premium, plus claire et plus rassurante pour vos achats cross-border."
        stats={[
          { value: '5-10 j', label: 'Delai moyen' },
          { value: 'Incl.', label: 'Douanes' },
          { value: 'Local', label: 'Paiement' },
        ]}
      />

      <SectionHeader eyebrow="Selection" title="Boutiques en vue" action="Voir tout" />

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoryRow}>
        {CATEGORY_PILLS.map((category) => <CategoryChip key={category} label={category} />)}
      </ScrollView>

      <View style={styles.storeGrid}>
        {STORES.map((store) => (
          <StoreCard key={store.id} store={store} onPress={() => navigation.navigate('Shopping', { store })} />
        ))}
      </View>

      <SectionHeader eyebrow="Experience" title="Comment ca marche" />

      <Surface style={styles.processCard}>
        {[
          ['01', 'Choisissez une boutique', 'Nous centralisons vos achats depuis des enseignes partenaires.'],
          ['02', 'Validez votre panier', 'Le cout global est affiche de facon simple et lisible.'],
          ['03', 'Payez localement', 'La commande est confirmee et prete a etre traitee.'],
          ['04', 'Suivez la livraison', 'Le parcours reste visible jusqu a la remise finale.'],
        ].map(([index, title, description]) => (
          <View key={index} style={styles.processRow}>
            <Text style={styles.processIndex}>{index}</Text>
            <View style={styles.processBody}>
              <Text style={styles.processTitle}>{title}</Text>
              <Text style={styles.processDescription}>{description}</Text>
            </View>
          </View>
        ))}
      </Surface>

      <SectionHeader eyebrow="Confiance" title="Pourquoi les clients reviennent" />

      <View style={styles.benefitStack}>
        {SERVICE_BENEFITS.map((benefit) => (
          <BenefitCard key={benefit.title} title={benefit.title} description={benefit.description} />
        ))}
      </View>

      <SectionHeader eyebrow="Avis clients" title="Social proof" />

      {TESTIMONIALS.map((item) => (
        <TestimonialCard key={item.id} quote={item.quote} author={`${item.name} - ${item.location}`} />
      ))}

      <CalloutCard
        eyebrow="Commande personnalisee"
        title="Collez un lien produit et laissez-nous le gerer."
        description="Tres utile quand un article n apparait pas encore dans le catalogue ou quand vous achetez sur une boutique niche."
        buttonLabel="Importer un lien produit"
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
    paddingBottom: 120,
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
  processCard: {
    padding: 18,
  },
  processRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  processIndex: {
    width: 38,
    color: THEME.primary,
    fontSize: 20,
    fontWeight: '800',
  },
  processBody: {
    flex: 1,
  },
  processTitle: {
    color: THEME.text,
    fontSize: 15,
    fontWeight: '800',
    marginBottom: 3,
  },
  processDescription: {
    color: THEME.muted,
    fontSize: 13,
    lineHeight: 20,
  },
  benefitStack: {
    marginBottom: 22,
  },
});
