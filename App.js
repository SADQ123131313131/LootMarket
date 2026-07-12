import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView, StyleSheet, View, Text, TouchableOpacity, FlatList } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import CreatePostScreen from './src/screens/CreatePostScreen';
import NotificationsScreen from './src/screens/NotificationsScreen';
import ProfileScreen from './src/screens/ProfileScreen';
import LoginScreen from './src/screens/LoginScreen';
import IntroScreen from './src/screens/IntroScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const MainTabs = ({ userPhone, setUserPhone }) => (
  <Tab.Navigator
    screenOptions={{
      headerShown: false,
      tabBarStyle: styles.tabBar,
      tabBarActiveTintColor: '#FFD700',
      tabBarInactiveTintColor: '#aaa',
      tabBarLabelStyle: styles.tabLabel,
    }}
  >
    <Tab.Screen name="Home" options={{ title: 'الرئيسية' }}>
      {props => <HomeScreen {...props} userPhone={userPhone} />}
    </Tab.Screen>
    <Tab.Screen name="Marketplace" component={CreatePostScreen} options={{ title: 'السوق' }} />
    <Tab.Screen name="Notifications" component={NotificationsScreen} options={{ title: 'الإشعارات' }} />
    <Tab.Screen name="Profile" options={{ title: 'الملف الشخصي' }}>
      {props => <ProfileScreen {...props} userPhone={userPhone} setUserPhone={setUserPhone} />}
    </Tab.Screen>
  </Tab.Navigator>
);

const App = () => {
  const [userPhone, setUserPhone] = useState('');
  const [showIntro, setShowIntro] = useState(true);

  return (
    <NavigationContainer>
      <SafeAreaView style={styles.root}>
        <StatusBar style="light" translucent={false} />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {showIntro ? (
            <Stack.Screen name="Intro">
              {props => (
                <IntroScreen
                  {...props}
                  onLoginPress={() => setShowIntro(false)}
                  onGuestPress={() => {
                    setUserPhone('guest');
                    setShowIntro(false);
                  }}
                />
              )}
            </Stack.Screen>
          ) : !userPhone ? (
            <Stack.Screen name="Login">
              {props => <LoginScreen {...props} onLogin={setUserPhone} />}
            </Stack.Screen>
          ) : (
            <Stack.Screen name="MainTabs">
              {props => <MainTabs {...props} userPhone={userPhone} setUserPhone={setUserPhone} />}
            </Stack.Screen>
          )}
        </Stack.Navigator>
      </SafeAreaView>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#121212',
  },
  tabBar: {
    backgroundColor: '#181818',
    borderTopColor: '#2a2a2a',
    height: 72,
    paddingBottom: 8,
    paddingTop: 8,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '700',
  },
});

export default App;
