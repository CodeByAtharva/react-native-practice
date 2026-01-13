import react from "react";
import { View, Text , StyleSheet} from "react-native"

const Box= (props)=>{
    const backgroundStyle={
        backgroundColor:props.color
    }
    return(

        <View style={[style.box,backgroundStyle]}>
        <Text style={style.txt}>{props.color}</Text>
    </View>
    )
}

const style= StyleSheet.create({
    box:{
    
    borderRadius:4,
    padding:5,
    alignItems:"center",
    marginBottom:4
    },
     txt:{
    color:"white"
  },
})

export default Box;