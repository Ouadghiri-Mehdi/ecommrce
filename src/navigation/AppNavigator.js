import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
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

const TAB_ICONS = {
  Home:    { active: 'home',           inactive: 'home-outline' },
  Cart:    { active: 'bag',            inactive: 'bag-outline' },
  Orders:  { active: 'receipt',        inactive: 'receipt-outline' },
  Profile: { active: 'person',         inactive: 'person-outline' },
};

function tabScreenOptions({ route }) {
  return {
    headerShown: false,
    tabBarStyle: styles.tabBar,
    tabBarActiveTintColor: THEME.primary,
    tabBarInactiveTintColor: '#A0A8B4',
    tabBarLabelStyle: styles.tabBarLabel,
    tabBarIcon: ({ focused, color }) => {
      const icons = TAB_ICONS[route.name];
      return (
        <View style={[styles.tabIconWrap, focused && styles.tabIconWrapActive]}>
          <Ionicons
            name={focused ? icons.active : icons.inactive}
            size={22}
            color={color}
          />
        </View>
      );
    },
  };
}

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
      <Stack.Screen name="CartScreen" component={CartScreen} options={{ title: 'Mon Panier' }} />
      <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Paiement' }} />
    </Stack.Navigator>
  );
}

function OrdersStack() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="OrdersScreen" component={OrdersScreen} options={{ title: 'Mes Commandes' }} />
    </Stack.Navigator>
  );
}

function ProfileStack() {
  return (
    <Stack.Navigator screenOptions={stackOptions}>
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} options={{ title: 'Mon Profil' }} />
    </Stack.Navigator>
  );
}

function AppTabs() {
  const cartCount = useSelector((state) => state.cart.total);

  return (
    <Tab.Navigator screenOptions={tabScreenOptions}>
      <Tab.Screen name="Home" component={HomeStack} options={{ title: 'Accueil' }} />
      <Tab.Screen
        name="Cart"
        component={CartStack}
        options={{
          title: 'Panier',
          tabBarBadge: cartCount > 0 ? cartCount : undefined,
          tabBarBadgeStyle: styles.tabBadge,
        }}
      />
      <Tab.Screen name="Orders" component={OrdersStack} options={{ title: 'Commandes' }} />
      <Tab.Screen name="Profile" component={ProfileStack} options={{ title: 'Profil' }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  const [isLoading, setIsLoading] = useState(true);
  const isAuth = useSelector((state) => state.user.isAuth);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <SplashScreen />;

  return (
    <NavigationContainer>
      {isAuth ? <AppTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}

const stackOptions = {
  headerShadowVisible: false,
  headerStyle: { backgroundColor: THEME.bg },
  headerTintColor: THEME.text,
  headerTitleStyle: { fontWeight: '800', fontSize: 17 },
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 14,
    height: 72,
    borderRadius: 28,
    backgroundColor: THEME.card,
    borderWidth: 1,
    borderColor: THEME.line,
    borderTopWidth: 1,
    borderTopColor: THEME.line,
    paddingBottom: 8,
    paddingTop: 8,
    shadowColor: THEME.shadow,
    shadowOpacity: 0.10,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 6,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '700',
    marginTop: 2,
  },
  tabIconWrap: {
    width: 40,
    height: 32,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIconWrapActive: {
    backgroundColor: THEME.primaryBg,
  },
  tabBadge: {
    backgroundColor: THEME.primary,
    fontSize: 10,
    fontWeight: '800',
    minWidth: 18,
    height: 18,
  },
});
