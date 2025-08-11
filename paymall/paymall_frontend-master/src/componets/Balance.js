import React, { Fragment, useEffect, useState } from 'react';
import {View, StyleSheet, Text, Platform} from 'react-native';
import gameAxios from '../apis/game';
import useAxios from '../hooks/useAxios';

const Balance = (props) => {
    const [bal, balError, balLoading, balRefetch] = useAxios({
        axiosInstance: gameAxios,
        method: 'GET',
        url: '/balance/',
        requestConfig: {
            headers: {
                'Content-Type': 'application/json',
            }
        }
    })

    const [balance, setBalance] = useState()
    
    useEffect(() => {
        console.log('reloading balance from inside')
        balRefetch()
        // gameAxios.get('/balance/')
        // .then(res => {
        //     console.log("Balance")
        //     console.log(res)
        // })
    }, [props.reload])

    return (
        // <Fragment>
        //     {balLoading && <Text style={[{flex:1, fontWeight: 'bold', fontSize: 16}, style.whiteText]}>Available balance: Loading...</Text>}

        //     {!balLoading && balError && <Text style={[{flex:1, fontWeight: 'bold', fontSize: 16}, style.whiteText]}>Available balance: {balError}</Text>}

        //     {!balLoading && !balError && bal && <Text style={[{flex:1, fontWeight: 'bold', fontSize: 16}, style.whiteText]}>Available balance: ${bal}</Text>}

        //     {!balLoading && !balError && !bal && <Text style={[{flex:1, fontWeight: 'bold', fontSize: 16}, style.whiteText]}>Available balance: something went wrong!</Text>}
        // </Fragment>
        <Text style={[style.whiteText, style.content, { fontWeight: 'bold', fontSize: 16}, props.style ]}> ₹{bal.balance}</Text>
    );
}

const style = StyleSheet.create({
    whiteText: {
        color: '#fff',
    },

    content: {
        ...Platform.select({
            'web': {
                flex: 1
            }
        })
    }
})

export default Balance;
