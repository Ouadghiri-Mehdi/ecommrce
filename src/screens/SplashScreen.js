import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { THEME } from '../theme/theme';

export default function SplashScreen() {
  return (
    <View style={styles.root}>
      <StatusBar style="light" />
      <View style={styles.orbLarge} />
      <View style={styles.orbSmall} />
      <Text style={styles.kicker}>Cross-border commerce</Text>
      <Text style={styles.brand}>Mauritanie Shop</Text>
      <Text style={styles.text}>
        Une interface plus nette pour acheter, centraliser et suivre vos commandes.
      </Text>
      <ActivityIndicator color="#FFF4E8" size="large" style={styles.loader} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: THEME.primaryDark,
    paddingHorizontal: 28,
    justifyContent: 'center',
  },
  orbLarge: {
    position: 'absolute',
    top: 80,
    right: -30,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  orbSmall: {
    position: 'absolute',
    bottom: 130,
    left: -40,
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(231,181,106,0.22)',
  },
  kicker: {
    color: '#F6D9BF',
    fontSize: 13,
    textTransform: 'uppercase',
    letterSpacing: 2,
    marginBottom: 10,
  },
  brand: {
    color: '#FFFFFF',
    fontSize: 38,
    lineHeight: 46,
    fontWeight: '800',
  },
  text: {
    color: '#F5EDE5',
    fontSize: 16,
    lineHeight: 25,
    marginTop: 14,
    maxWidth: 320,
  },
  loader: {
    marginTop: 28,
  },
});
