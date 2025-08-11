import React, {Component} from "react";
import {Text, View, StyleSheet} from 'react-native';

class TitleHeader extends Component{

    render(){
        const {title, balance} = this.props;
        return (
            <View style={style.titleHeaderContainer}>
             <Text style={style.titleText}>{title}: ₹ {balance}</Text>
            </View>
        );
    }
        
}


const style = StyleSheet.create({
    titleHeaderContainer: {
        paddingVertical: 20,
    },

    titleText: {
        fontSize: 20,
        textAlign: 'center',
    },

});


export default TitleHeader
