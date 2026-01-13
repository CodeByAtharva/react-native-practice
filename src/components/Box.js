import react from "react";
import { View, Text , StyleSheet} from "react-native"

const Box= (props)=>{
    const backgroundStyle={
        backgroundColor:props.color
    }
    return(

        <View style={[style.box,backgroundStyle]}>
        <Text style={style.txt}>{props.color} {props.name}</Text>
    </View>
    )
}

const style= StyleSheet.create({
    box:{
    
    borderRadius:4,
    padding:10,
    alignItems:"center",
    marginBottom:10
    },
     txt:{
    color:"white",
    fontWeight:"800",
    padding:5
  },
})

export default Box;