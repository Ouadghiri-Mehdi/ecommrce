import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useSelector } from 'react-redux';
import SplashScreen from '../screens/SplashScreen';
import LoginScreen from '../screens/LoginScreen';
import SignUpScreen from '../screens/SignUpScreen';
import HomeScreen from '../screens/HomeScreen';
import ShoppingScreen from '../screens/ShoppingScreen';
import CartScreen from '../screens/CartScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import OrdersScreen from '../screens/OrdersScreen';
import ProfileScreen from '../screens/ProfileScreen';
import { THEME } from '../theme/theme';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const tabScreenOptions = ({ route }) => ({
  headerShown: false,
  tabBarStyle: styles.tabBar,
  tabBarActiveTintColor: THEME.primary,
  tabBarInactiveTintColor: '#8E8B85',
  tabBarLabelStyle: styles.tabBarLabel,
  tabBarIcon: ({ focused }) => {
    const glyphMap = {
      Home: '01',
      Cart: '02',
      Orders: '03',
      Profile: '04',
    };

    return (
      <View style={[styles.tabIcon, focused && styles.tabIconActive]}>
        <Text style={[styles.tabIconText, focused && styles.tabIconTextActive]}>{glyphMap[route.name]}</Text>
      </View>
    );
  },
});

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="SignUp" component={SignUpScreen} />
    </Stack.Navigator>
  );
}

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="HomeScreen" component={HomeScreen} options={{ title: 'Accueil' }} />
      <Stack.Screen name="Shopping" component={ShoppingScreen} options={{ title: 'Catalogue' }} />
    </Stack.Navigator>
  );
}

function CartStack() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="CartScreen" component={CartScreen} options={{ title: 'Panier' }} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Paiement' }} />
    </Stack.Navigator>
  );
}

function OrdersStack() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="OrdersScreen" component={OrdersScreen} options={{ title: 'Commandes' }} />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} options={{ title: 'Profil' }} />
    </Stack.Navigator>
  );
}

function AppTabs() {
  return (
    <Tab.Navigator screenOptions={tabScreenOptions}>
      <Tab.Screen name="Home" component={HomeStack} options={{ title: 'Accueil' }} />
      <Tab.Screen name="Cart" component={CartStack} options={{ title: 'Panier' }} />
      <Tab.Screen name="Orders" component={OrdersStack} options={{ title: 'Commandes' }} />
      <Tab.Screen name="Profile" component={ProfileStack} options={{ title: 'Profil' }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const [isLoading, setIsLoading] = useState(true);
  const isAuth = useSelector((state) => state.user.isAuth);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return <NavigationContainer>{isAuth ? <AppTabs /> : <AuthStack />}</NavigationContainer>;
}

const stackOptions = {
  headerShadowVisible: false,
  headerStyle: { backgroundColor: THEME.bg },
  headerTintColor: THEME.text,
  headerTitleStyle: { fontWeight: '700' },
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 14,
    height: 78,
    borderRadius: 30,
    backgroundColor: '#FFF8F1',
    borderWidth: 1,
    borderColor: '#F0E1D1',
    borderTopWidth: 0,
    paddingBottom: 10,
    paddingTop: 10,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  tabBarLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
  tabIcon: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F1ECE4',
  },
  tabIconActive: {
    backgroundColor: '#F1D2B5',
  },
  tabIconText: {
    color: '#8E8B85',
    fontSize: 10,
    fontWeight: '800',
  },
  tabIconTextActive: {
    color: THEME.primaryDark,
  },
});
