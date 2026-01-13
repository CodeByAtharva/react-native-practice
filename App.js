import react from "react";
import { View, Text, StyleSheet } from "react-native"
import Box from "./src/components/Box"

const App = () => {
  return (
    <View style={style.container}>

        <Text style={style.header}>Boxes</Text>
        <Box color="red"/>
        <Box color="green"/>
        <Box color="blue"/>
        <Box color="violet"/>
    </View>
  )
}

const style = StyleSheet.create({

  header:{
    fontSize:20,
    fontWeight:"700",
    marginBottom:20,
    color:"red"
  },
  txt:{
    color:"white"
  },
  container: {
    padding:20,
    paddingTop:50,

  },
  box:{
    color:"white",
    borderRadius:4,
    padding:5,
    alignItems:"center",
    marginBottom:4
  },

})

export default App;