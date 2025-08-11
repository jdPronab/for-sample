import React from "react";
import {
    View, 
    Text,
    StyleSheet,
} from "react-native";

class TitleText extends React.Component{
    render(){
        const {title, value} = this.props;
        return( 
            <View style={style.promotionCodeContainer}>
                <Text style={style.promotionCodeText}>{title}</Text>
                <Text style={style.promotionCodeCode}>{value}</Text>
            </View>
        );
    }
}


const style = StyleSheet.create({
    promotionCodeContainer: {
      paddingVertical: 10,
    },
  
    promotionCodeText: {
      paddingVertical: 4,
    },
  
    promotionCodeCode: {
      fontSize: 16,
      paddingVertical: 4,
    },
  });


export default TitleText;