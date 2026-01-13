import react from "react";
import { View, Text, StyleSheet } from "react-native"


const App = () => {
  return (
    <View style={style.container}>

        <Text style={style.header}>Boxes</Text>

      <View style={[style.box1, style.box]}>
        <Text style={style.txt}>Red</Text>
      </View>

      <View style={[style.box2, style.box]}>
        <Text style={style.txt}>Green</Text>
      </View>

      <View style={[style.box3, style.box]}>
        <Text style={style.txt}>Blue</Text>
      </View>

      <View style={[style.box4, style.box]}>
        <Text style={style.txt}>Gray</Text>
      </View>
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
  box1:{
    backgroundColor:"red",
    
  },
  box2:{
    backgroundColor:"blue",
    },
  box3:{
    backgroundColor:"green",
 },
  box4:{
    backgroundColor:"gray",
  }

})

export default App;