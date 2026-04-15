const API_URL = process.env.EXPO_PUBLIC_API_URL

// LOGIN API
export const loginApi = async (data) => {
  try {
    const res = await fetch(`${API_URL}/api/stafflogin/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })

    return await res.json()
  } catch (err) {
    console.log('Login API Error:', err)
    throw err
  }
}

// PROFILE API
export const profileApi = async (token) => {
  try {
    const res = await fetch(`${API_URL}/api/stafflogin/profile`, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    return await res.json()
  } catch (err) {
    console.log('Profile API Error:', err)
    throw err
  }
}