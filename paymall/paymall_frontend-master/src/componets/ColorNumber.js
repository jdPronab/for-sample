import React, { useState, useEffect } from 'react';
import { Text } from 'react-native-paper';

const ColorNumber = ({color, number}) => {
    const [clr, setClr] = useState('black')

    useEffect(() => {
        if (color.includes("+")) {
            if (color.includes("red")){
                setClr('red')
            }else if (color.includes("green")){
                setClr('green')
            }
        }else{
            setClr(color)
        }
        
    }, [])

    return (
        <Text style={{color: clr }}>{number}</Text>
    );
}

export default ColorNumber;