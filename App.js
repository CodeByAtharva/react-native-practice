import react from "react";
import { View, Text, StyleSheet, FlatList } from "react-native"
import Box from "./src/components/Box"
import { COLORS } from "./src/components/RawData"

const App = () => {
  return (
    <View style={style.container}>

      <FlatList
        data={COLORS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Box name={item.name} color={item.value} />
  )}

  ListHeaderComponent={<Text style={style.header}>List of Colors</Text> }
      />

    </View>
  )
}

const style = StyleSheet.create({

  header: {
    fontSize: 20,
    fontWeight: "900",
    marginBottom: 20,
    color: "black"
  },
  txt: {
    color: "white"
  },
  container: {
    padding: 20,
    paddingTop: 50,

  },
  box: {
    color: "white",
    borderRadius: 4,
    padding: 5,
    alignItems: "center",
    marginBottom: 4
  },

})

export default App;