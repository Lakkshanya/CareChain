// src/navigation/AppNavigator.tsx

import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import SignUpScreen from '../screens/SignUpScreen';
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import ApplicantsScreen from '../screens/ApplicantsScreen';
import FindCandidatesScreen from '../screens/FindCandidatesScreen';
import MessagesScreen from '../screens/MessagesScreen';

import { RootStackParamList, MainTabParamList } from '../types/types';

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// Jobs Screen Placeholder
const JobsScreen = () => (
  <View style={styles.placeholderContainer}>
    <Ionicons name="briefcase-outline" size={64} color="#94A3B8" />
  </View>
);

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: '#1E40AF',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarIconStyle: styles.tabBarIcon,
      }}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? styles.activeTabIcon : undefined}>
              {focused && (
                <LinearGradient
                  colors={['#1E40AF', '#1E3A8A']}
                  style={styles.activeTabBackground}
                />
              )}
              <Ionicons name="home" size={size} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Candidates"
        component={ApplicantsScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? styles.activeTabIcon : undefined}>
              {focused && (
                <LinearGradient
                  colors={['#1E40AF', '#1E3A8A']}
                  style={styles.activeTabBackground}
                />
              )}
              <Ionicons name="people" size={size} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Search"
        component={FindCandidatesScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? styles.activeTabIcon : undefined}>
              {focused && (
                <LinearGradient
                  colors={['#1E40AF', '#1E3A8A']}
                  style={styles.activeTabBackground}
                />
              )}
              <Ionicons name="search" size={size} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Jobs"
        component={JobsScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? styles.activeTabIcon : undefined}>
              {focused && (
                <LinearGradient
                  colors={['#1E40AF', '#1E3A8A']}
                  style={styles.activeTabBackground}
                />
              )}
              <Ionicons name="briefcase" size={size} color={color} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Messages"
        component={MessagesScreen}
        options={{
          tabBarIcon: ({ color, size, focused }) => (
            <View style={focused ? styles.activeTabIcon : undefined}>
              {focused && (
                <LinearGradient
                  colors={['#1E40AF', '#1E3A8A']}
                  style={styles.activeTabBackground}
                />
              )}
              <Ionicons name="chatbubbles" size={size} color={color} />
            </View>
          ),
          tabBarBadge: 3,
          tabBarBadgeStyle: styles.badge,
        }}
      />
    </Tab.Navigator>
  );
};

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SignUp"
        screenOptions={{
          headerShown: false,
          gestureEnabled: true,
          gestureDirection: 'horizontal',
          cardStyleInterpolator: ({ current, layouts }) => {
            return {
              cardStyle: {
                transform: [
                  {
                    translateX: current.progress.interpolate({
                      inputRange: [0, 1],
                      outputRange: [layouts.screen.width, 0],
                    }),
                  },
                ],
              },
            };
          },
        }}
      >
        <Stack.Screen 
          name="SignUp" 
          component={SignUpScreen}
          options={{
            gestureEnabled: false,
          }}
        />
        <Stack.Screen 
          name="Login" 
          component={LoginScreen}
        />
        <Stack.Screen 
          name="Main" 
          component={MainTabs}
          options={{
            gestureEnabled: false,
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    elevation: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    height: 70,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    borderTopWidth: 0,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '600',
    marginTop: -4,
  },
  tabBarIcon: {
    marginTop: 4,
  },
  activeTabIcon: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTabBackground: {
    position: 'absolute',
    width: 48,
    height: 32,
    borderRadius: 16,
    opacity: 0.15,
  },
  badge: {
    backgroundColor: '#EF4444',
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '700',
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    top: 4,
  },
  placeholderContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default AppNavigator;