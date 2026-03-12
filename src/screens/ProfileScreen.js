import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import  AsyncStorage  from '@react-native-async-storage/async-storage'
const ProfileScreen = () => {
  const [user,setUser] = useState(null)

  useEffect(() => {
    getUser()
  },[])

  const getUser = async() => {
    const data = await AsyncStorage.getItem("user")
    setUser(JSON.parse(data))
  }
  return (
    <View style={{padding:20,marginVertical:20,width:"90%",alignSelf:'center',backgroundColor:'#FFF',borderRadius:10,elevation:3}}>
      <Text style={{fontSize:18}}>{user?.firstName} {user?.lastName}</Text>
      <Text style={{fontSize:18}}>{user?.email}</Text>
    </View>
  )
}

export default ProfileScreen

const styles = StyleSheet.create({})