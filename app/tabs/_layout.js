import { useEffect, useState } from 'react'
import { Redirect, Tabs } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { View, StyleSheet, ActivityIndicator, Text } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function TabLayout() {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true)
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = await AsyncStorage.getItem('token')
        setIsLoggedIn(Boolean(token))
      } catch (error) {
        setIsLoggedIn(false)
      } finally {
        setIsCheckingAuth(false)
      }
    }

    checkAuth()
  }, [])

  if (isCheckingAuth) {
    return (
      <View style={styles.authGate}>
        <View style={styles.loaderCard}>
          <ActivityIndicator size="large" color="#0ea5e9" />
          <Text style={styles.loaderTitle}>Please wait...</Text>
          <Text style={styles.loaderSubtitle}>Checking your login session</Text>
        </View>
      </View>
    )
  }

  if (!isLoggedIn) {
    return <Redirect href="/login" />
  }

  return (
    <Tabs
      initialRouteName="home"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,

        tabBarLabelStyle: {
          fontSize: 12,
          marginTop: -4,
          fontWeight: '500',
        },

        tabBarIcon: ({ color, focused }) => {
          let iconName

          if (route.name === 'home') {
            iconName = focused ? 'home' : 'home-outline'
          } else if (route.name === 'Attendance') {
            iconName = focused ? 'calendar' : 'calendar-outline'
          } else if (route.name === 'Leave') {
            iconName = focused ? 'document-text' : 'document-text-outline'
          } else if (route.name === 'ProfileScreen') {
            iconName = focused ? 'person' : 'person-outline'
          }

          return (
            <View style={styles.iconWrap}>
              <Ionicons name={iconName} size={22} color={color} />
            </View>
          )
        },

        tabBarActiveTintColor: '#0ea5e9',
        tabBarInactiveTintColor: '#94a3b8',
      })}
    >
      <Tabs.Screen name="home" options={{ title: 'Dashboard' }} />
      <Tabs.Screen name="Attendance" options={{ title: 'Attendance' }} />
      <Tabs.Screen name="Leave" options={{ title: 'Leave' }} />
      <Tabs.Screen name="ProfileScreen" options={{ title: 'Profile' }} />
    </Tabs>
  )
}

const styles = StyleSheet.create({
  authGate: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 20,
  },
  loaderCard: {
    width: '100%',
    maxWidth: 320,
    backgroundColor: '#fff',
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 28,
    paddingHorizontal: 18,
    elevation: 5,
  },
  loaderTitle: {
    marginTop: 14,
    fontSize: 16,
    fontWeight: '700',
    color: '#0f172a',
  },
  loaderSubtitle: {
    marginTop: 6,
    fontSize: 13,
    color: '#64748b',
  },
  tabBar: {
    position: 'absolute',
    height: 70,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    backgroundColor: '#fff',
    elevation: 10,
  },

  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },
})