import React from "react";
import {View, Text, StyleSheet, TouchableOpacity} from "react-native";
import Icon from "react-native-vector-icons/Ionicons";

const AppHeader = ({title, navigation}) => {
  return (
    <View style={styles.container}>

      <Text style={styles.title}>{title}</Text>

      <TouchableOpacity
        style={styles.profileIcon}
        onPress={() => navigation.navigate("Profile")}
      >
        <Icon name="person-circle-outline" size={30} color="#000" />
      </TouchableOpacity>

    </View>
  );
};

export default AppHeader;

const styles = StyleSheet.create({

container:{
  height:60,
  backgroundColor:"#fff",
  flexDirection:"row",
  alignItems:"center",
  justifyContent:"center",
  elevation:5
},

title:{
  fontSize:18,
  fontWeight:"bold"
},

profileIcon:{
  position:"absolute",
  right:15
}

});