import react from "react"
import {View, Text,Button} from "react-native"

const Profile = ({navigation}) =>{
    return(
        <View style={{flex:1, justifyContent:"center",alignItems:"center"}}>
            <Text style={{margin:10}}   >This is Profile page</Text>
            <Button
            title="Home"
            onPress={()=>navigation.navigate("Home")}
            />
        </View>
    )
}

export default Profile;