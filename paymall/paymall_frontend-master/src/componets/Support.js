import { View, Text , TouchableOpacity, Linking} from 'react-native'
import React, { useEffect } from 'react'
import useAxios from '../hooks/useAxios'
import gameAxios from '../apis/game'

const Support = () => {
    const [links, error, loading, refecth] = useAxios({
        axiosInstance: gameAxios,
        method: 'GET',
        url: '/sitesettings/',
    })

    useEffect(() => {
        console.log(links)
    }, [links])

    return (
    <View>
        <Text>Support</Text>
        <TouchableOpacity
        style={{
            paddingVertical: 10,
            backgroundColor: '#00e',
            padding: 10,
            width: 200,
            borderRadius: 10,
        }}
        onPress={() => Linking.openURL(links.telegram_link)}
        >
        <Text style={{color: 'white'}}>Join Telegram</Text>
        </TouchableOpacity>
        {links.contact_number != '' && <Text>Contact Number: {links.contact_number}</Text>}
        {links.telegram_number != '' && <Text>Telegram Number: {links.telegram_number}</Text>}
        {links.email != '' && <Text>Email: {links.email}</Text>}
    </View>
    )
}

export default Support