import react from "react"
import {View, Text,Button} from "react-native"

const Home = ({navigation}) =>{
    return(
        <View style={{flex:1,justifyContent:"center",alignItems:"center",}}>
            <Text style={{margin:10}}>Home page</Text>
            <Button title="Details"
            
            onPress={()=>navigation.navigate("Profile")}
            />
        </View>
    )
}

export default Home