import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Text } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import CommunicationScreen from './src/screens/CommunicationScreen';
import MoodCameraScreen from './src/screens/MoodCameraScreen';
import ExplainerScreen from './src/screens/ExplainerScreen';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={{
            tabBarActiveTintColor: '#6C63FF',
            tabBarInactiveTintColor: '#999',
            tabBarStyle: { paddingBottom: 4, height: 60 },
            headerStyle: { backgroundColor: '#6C63FF' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: '600' },
          }}
        >
          <Tab.Screen
            name="Communication"
            component={CommunicationScreen}
            options={{
              title: 'Coach',
              tabBarLabel: 'Coach',
              tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>💬</Text>,
            }}
          />
          <Tab.Screen
            name="MoodCheck"
            component={MoodCameraScreen}
            options={{
              title: 'Mood Check',
              tabBarLabel: 'Mood',
              tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>🤗</Text>,
            }}
          />
          <Tab.Screen
            name="Explainer"
            component={ExplainerScreen}
            options={{
              title: 'Simplify',
              tabBarLabel: 'Simplify',
              tabBarIcon: ({ color }) => <Text style={{ fontSize: 20, color }}>📖</Text>,
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
