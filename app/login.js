import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native'

import { useState } from 'react'
import { useRouter } from 'expo-router'
import AsyncStorage from '@react-native-async-storage/async-storage'

// ✅ ADD THIS
const API_URL = process.env.EXPO_PUBLIC_API_URL // adjust path if needed

export default function Login() {
  const router = useRouter()

  const [mobile, setMobile] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)

const handleLogin = async () => {
  if (!mobile || !password) {
    alert('Enter mobile and password')
    return
  }

  setLoading(true)

  try {
    console.log('API_URL:', API_URL)

    const res = await fetch(`${API_URL}/api/stafflogin/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mobile, password }),
    })

    const data = await res.json()
    console.log('Response:', data)

    if (data.status) {
      if (!data.token) {
        alert('Token not coming from API')
        return
      }

      await AsyncStorage.setItem('token', data.token)
      router.replace('/tabs/home')
    } else {
      alert(data.message || 'Login failed')
    }

  } catch (err) {
    console.log('ERROR:', err)
    alert('Network error')
  } finally {
    setLoading(false)
  }
}

  return (
    <View style={styles.container}>

      <Text style={styles.title}>Staff Login</Text>
      <Text style={styles.subtitle}>Welcome back 👋</Text>

      <TextInput
        placeholder="Enter Mobile Number"
        style={styles.input}
        value={mobile}
        onChangeText={setMobile}
        keyboardType="numeric"
      />

      <View style={styles.passwordWrap}>
        <TextInput
          placeholder="Enter Password"
          style={styles.input}
          secureTextEntry={!showPassword}
          value={password}
          onChangeText={setPassword}
        />

        <Text
          style={styles.eye}
          onPress={() => setShowPassword(!showPassword)}
        >
          {showPassword ? '🙈' : '👁️'}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        disabled={loading}
      >
        <Text style={styles.btnText}>
          {loading ? 'Logging in...' : 'Login'}
        </Text>
      </TouchableOpacity>

    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#f8fafc'
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center'
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: 30,
    color: '#64748b'
  },
  input: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    padding: 12,
    marginBottom: 15,
    borderRadius: 8,
    backgroundColor: '#fff'
  },
  passwordWrap: {
    position: 'relative'
  },
  eye: {
    position: 'absolute',
    right: 15,
    top: 14,
    fontSize: 16
  },
  button: {
    backgroundColor: '#0d9488',
    padding: 14,
    borderRadius: 8,
    marginTop: 10
  },
  btnText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: 'bold'
  }
})