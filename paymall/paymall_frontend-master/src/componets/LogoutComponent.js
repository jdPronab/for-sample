import React, { useContext } from "react";
import { View,
         Text,
        TouchableOpacity,
        StyleSheet,
    } from "react-native";
import axios from "axios";
import { signInContext } from '../contexts/contexts';
import AsyncStorage from "@react-native-async-storage/async-storage";

const LogoutButton = () => {
    const {signed, setSigned} = useContext(signInContext);

    const handleLogout = () => {
        axios
        .get('/auth/logout/')
        .then(response => {
            AsyncStorage.clear();
            setSigned(false)
        })
        .catch(error =>  {});
    }

    return(
        <View style={style.btn}>
            <TouchableOpacity
                onPress={handleLogout}
            >
                <Text style={{color: 'white'}}>Logout</Text>
            </TouchableOpacity>
        </View>
    );
}

export default LogoutButton

const style = StyleSheet.create({
    btn: {
        alignItems: 'center',
        justifyContent: 'center',
        height: 30,
        backgroundColor: 'blue',
    }
})