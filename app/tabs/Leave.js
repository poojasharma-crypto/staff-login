import React, { useEffect, useState } from 'react'
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  FlatList
} from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useRouter } from 'expo-router'
import { useBottomTabBarHeight } from '@react-navigation/bottom-tabs'
import axios from 'axios'

export default function Leave() {
  const tabBarHeight = useBottomTabBarHeight()
  const router = useRouter()

  const [leaves, setLeaves] = useState([])
  const [counts, setCounts] = useState({})
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(true)
  const [loadingMore, setLoadingMore] = useState(false)
  const [hasMore, setHasMore] = useState(true)

  // ✅ FETCH API
  const fetchLeaves = async (pageNumber = 1) => {
    try {
      if (pageNumber === 1) setLoading(true)
      else setLoadingMore(true)

      const res = await axios.get(
        `${process.env.EXPO_PUBLIC_API_URL}/api/leave_request?page=${pageNumber}&limit=5`
      )

      console.log("API:", res.data)

      if (res?.data?.success) {
        const newData = res.data.data || []

        setCounts(res.data.counts || {})

        if (pageNumber === 1) {
          setLeaves(newData)
        } else {
          setLeaves(prev => [...prev, ...newData]) // append
        }

        const totalPages = res.data.pagination?.totalPages || 1
        setHasMore(pageNumber < totalPages)
      }

    } catch (err) {
      console.log("ERROR:", err)
    } finally {
      setLoading(false)
      setLoadingMore(false)
    }
  }

  useEffect(() => {
    fetchLeaves(1)
  }, [])

  // ✅ LOAD MORE
  const loadMore = () => {
    if (!hasMore || loadingMore) return

    const nextPage = page + 1
    setPage(nextPage)
    fetchLeaves(nextPage)
  }

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.canGoBack() ? router.back() : router.push('/')}
        >
          <Ionicons name="arrow-back" size={22} color="#fff" />
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Leave</Text>
        <View style={{ width: 22 }} />
      </View>

      {/* LIST */}
      {loading ? (
        <ActivityIndicator size="large" color="#2196F3" style={{ marginTop: 50 }} />
      ) : (
        <FlatList
          data={leaves}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: tabBarHeight + 30 }}

          // ✅ HEADER CONTENT
          ListHeaderComponent={
            <>
              <View style={styles.balanceHeader}>
                <Text style={styles.balanceText}>
                  Leave Balance <Text style={{ color: '#777' }}>(2024)</Text>
                </Text>

                <TouchableOpacity
                  onPress={() => router.push('/ApplyLeave')}
                  style={styles.applyBtn}
                >
                  <Text style={styles.applyText}>Apply Leave</Text>
                  <Ionicons name="chevron-forward" size={16} color="#fff" />
                </TouchableOpacity>
              </View>

              {/* COUNTS */}
              <View style={styles.cardRow}>
                {card(require('../../assets/images/casual.png'), counts?.Casual || 0)}
                {card(require('../../assets/images/sick.png'), counts?.Sick || 0)}
                {card(require('../../assets/images/paid.png'), counts?.Paid || 0)}
                {card(require('../../assets/images/other.png'), counts?.Other || 0)}
              </View>

              {/* TITLE */}
              <View style={styles.recentHeader}>
                <Text style={styles.recentText}>Recent Leave Requests</Text>
              </View>
            </>
          }

          renderItem={({ item }) => <LeaveItem item={item} />}

          onEndReached={loadMore}
          onEndReachedThreshold={0.3}

          ListFooterComponent={
            loadingMore ? (
              <ActivityIndicator size="small" color="#2196F3" style={{ margin: 10 }} />
            ) : null
          }
        />
      )}
    </View>
  )
}

/* CARD */
function card(image, count) {
  return (
    <View style={styles.card}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{count}</Text>
      </View>
      <Image source={image} style={styles.fullImage} />
    </View>
  )
}

/* ITEM */
function LeaveItem({ item }) {

  const formatDate = (date) => {
    if (!date) return "-"
    return new Date(date).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short'
    })
  }

  const getDays = () => {
    if (!item.start_date || !item.end_date) return "1 day"
    const start = new Date(item.start_date)
    const end = new Date(item.end_date)
    const diff = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1
    return `${diff} day${diff > 1 ? 's' : ''}`
  }

  const getTimeAgo = () => {
    if (!item.created_at) return ""

    const now = new Date()
    const created = new Date(item.created_at)

    const diff = Math.floor((now - created) / (1000 * 60 * 60 * 24))

    if (diff === 0) return "Today"
    if (diff < 7) return `${diff} days ago`
    if (diff < 30) return `${Math.floor(diff / 7)} weeks ago`
    return `${Math.floor(diff / 30)} months ago`
  }

  const status = item.status?.toLowerCase()

  let bgColor = "#E3F2FD"
  let textColor = "#1565C0"
  let iconImage = require('../../assets/images/applied.png')

  if (status === "approved") {
    bgColor = "#E6F7EC"
    textColor = "#2E7D32"
    iconImage = require('../../assets/images/approved.png')
  } 
  else if (status === "rejected") {
    bgColor = "#FDECEA"
    textColor = "#C62828"
    iconImage = require('../../assets/images/rejected.png')
  } 
  else if (status === "pending") {
    bgColor = "#FFF4E5"
    textColor = "#F57C00"
    iconImage = require('../../assets/images/pending.png')
  }

  return (
    <View style={styles.item}>
      <View style={styles.itemLeft}>
        <View style={styles.iconBox}>
          <Image source={iconImage} style={styles.iconImage} />
        </View>

        <View>
          <Text style={styles.itemTitle}>
            {item.leave_type} Leave
          </Text>

          <Text style={styles.itemSub}>
            {formatDate(item.start_date)} – {formatDate(item.end_date)} ({getDays()})
          </Text>
        </View>
      </View>

      <View style={styles.itemRight}>
        <Text style={[
          styles.status,
          { backgroundColor: bgColor, color: textColor }
        ]}>
          {item.status}
        </Text>

        <Text style={styles.time}>
          {getTimeAgo()}
        </Text>
      </View>
    </View>
  )
}

/* STYLES */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F7FB' },

  header: {
    backgroundColor: '#4A90E2',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },

  headerTitle: { color: '#fff', fontSize: 18, fontWeight: '600' },

  balanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 15,
    alignItems: 'center'
  },

  balanceText: { fontSize: 16, fontWeight: '600' },

  applyBtn: {
    flexDirection: 'row',
    backgroundColor: '#2196F3',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignItems: 'center'
  },

  applyText: { color: '#fff', marginRight: 5 },

  cardRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    marginTop: 10
  },

  card: {
    width: '23%',
    aspectRatio: 1,
    borderRadius: 15,
    position: 'relative',
    overflow: 'visible'
  },

  fullImage: { width: '100%', height: '100%' },

 badge: {
  position: 'absolute',
  top: -8,
  right: -8,
  backgroundColor: '#fff',
  minWidth: 28,
  height: 28,
  borderRadius: 14,
  justifyContent: 'center',
  alignItems: 'center',

  zIndex: 999,        // 🔥 VERY IMPORTANT
  elevation: 10       // 🔥 ANDROID FIX
},

  badgeText: { fontSize: 12, fontWeight: 'bold' },

  recentHeader: {
    padding: 15
  },

  recentText: { fontWeight: '600' },

  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 15,
    marginBottom: 10,
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 12
  },

  itemLeft: { flexDirection: 'row', alignItems: 'center' },

  iconBox: {
    width: 40,
    height: 40,
    backgroundColor: '#EAF2FF',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10
  },

  iconImage: {
    width: 26,
    height: 26,
    resizeMode: 'contain'
  },

  itemTitle: { fontWeight: '600' },

  itemSub: { color: '#777', fontSize: 12 },

  itemRight: { alignItems: 'flex-end' },

  status: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 10,
    fontSize: 12
  },

  time: {
    fontSize: 11,
    color: '#777',
    marginTop: 5
  }
})