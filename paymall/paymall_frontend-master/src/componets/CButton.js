import React, {Component} from "react";
import { 
    Text,
    TouchableOpacity,
    StyleSheet,
} from "react-native";

export class CButton extends Component {
  render() {
    const {text, onPress, style} = this.props;
    return (
        <TouchableOpacity
            style={[styles.button, {...style}]}
            onPress={onPress}
        >
            <Text style={styles.text}>{text}</Text>
        </TouchableOpacity>
    )
  }
}

const styles = StyleSheet.create({
    button: {
        width: 100,
        alignItems: 'center',
        backgroundColor: '#DDDDDD',
        padding: 10,
        borderRadius: 10,
    },

    text: {
        fontSize: 16,
        fontWeight: 800,
    }
  });

export default CButton

