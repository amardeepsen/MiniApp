import { Button, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useState } from 'react'
import api from "../api/api"
import  AsyncStorage  from '@react-native-async-storage/async-storage'

const LoginScreen = ({ navigation }) => {
  const [username, setUserName] = useState("")
  const [password, setPassword] = useState("")

 

  const handleLogin = async () => {
    try {
      const response = await api.post("/auth/login", {
        username: 'emilys',
        password: 'emilyspass',
      })
      await  AsyncStorage.setItem("token", response.data.token)
      await  AsyncStorage.setItem("user", JSON.stringify(response.data))
      navigation.replace("Home")
    } catch (error) {
      console.log(error)
    }
  }
  return (
    <View>
      <Text style={{ fontSize: 25, padding: 25, color: 'blue', fontWeight: '700' }}>Login Screen</Text>
      <TextInput placeholder='Enter User Name' value={username} onChangeText={setUserName} style={{
        borderWidth: 1,
        marginBottom: 10,
        padding: 10,
        width: "90%",
        alignSelf: 'center'
      }} />
      <TextInput placeholder='Enter Password' value={password} onChangeText={setPassword} style={{
        borderWidth: 1,
        marginBottom: 10,
        padding: 10,
        width: "90%",
        alignSelf: 'center'
      }} />
      <View style={{ width: "90%", alignSelf: 'center' }}>
        <Button title="Login" onPress={() => handleLogin()} />
      </View>
    </View>
  )
}

export default LoginScreen

const styles = StyleSheet.create({})