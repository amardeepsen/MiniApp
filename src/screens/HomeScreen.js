
import { StyleSheet, Text, View, ActivityIndicator, FlatList, Image, TextInput, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import api from '../api/api'
import AppHeader from "../components/AppHeader"

const HomeScreen = ({ navigation }) => {
  const [search, setSearch] = useState("")
  const [users, setUsers] = useState([])
  const [favorites, setFavorites] = useState([])
  const [page, setPage] = useState(0)
  const [loading, setLoading] = useState(false)

  const limit = 10

  const toggleFavourite = (id) => {
    if (favorites.includes(id)) {
      setFavorites(favorites.filter((item) => item !== id))
    } else {
      setFavorites([...favorites, id])
    }
  }

  const getUsers = async () => {

    if (loading) return

    setLoading(true)

    const skip = page * limit

    const response = await api.get(`/users?limit=${limit}&skip=${skip}`)
    // console.log("RESPONSE============>", response.data)
    setUsers(prev => [...prev, ...response.data.users])

    setLoading(false)
  }

  const searchUser = async (text) => {
    setSearch(text)

    if (text.length === 0) {
      setUsers([])
      setPage(0)
      getUsers()
      return
    }
    const reponse = await api.get(`/users/search?q=${text}`)
    setUsers(reponse.data.users)
  }


  useEffect(() => {
    if (search.length === 0) {
      getUsers()
    }
  }, [page])

  return (
    <View style={{ flex: 1 }}>

      <AppHeader title="Homescreen" navigation={navigation} />

      <TextInput value={search} onChangeText={searchUser} placeholder='search' style={{ borderWidth: 0.5, width: "90%", alignSelf: 'center', marginVertical: 10, borderRadius: 12, borderColor: 'blue' }} />

      <FlatList
        data={users}
        keyExtractor={(item, index) => item.id + "-" + index}

        renderItem={({ item }) => (
          <View style={styles.card}>
            <TouchableOpacity onPress={()=>toggleFavourite(item.id)} style={{ marginLeft: 'auto' }}>
              <Text style={{ fontSize: 16, borderWidth: 0.5, padding: 5, borderRadius: 5 }}>{favorites.includes(item.id)?"mark":"unmark"}</Text>
            </TouchableOpacity>
            <Image source={{ uri: item.image }} style={{ width: 60, height: 60, borderRadius: 30 }} />
            <Text style={styles.name}>{item.firstName} {item.lastName}</Text>
            <Text style={styles.email}>{item.email}</Text>
          </View>
        )}

        onEndReached={() => {
          if (search.length === 0) {
            setPage(prev => prev + 1)
          }
        }}

        ListFooterComponent={
          loading ? <ActivityIndicator /> : null
        }

      />

    </View>
  )
}

export default HomeScreen


const styles = StyleSheet.create({

  card: {
    backgroundColor: "#fff",
    padding: 15,
    marginVertical: 8,
    marginHorizontal: 12,
    borderRadius: 10,
    elevation: 3
  },

  name: {
    fontSize: 16,
    fontWeight: "bold"
  },

  email: {
    fontSize: 14,
    color: "gray",
    marginTop: 4
  }

})
