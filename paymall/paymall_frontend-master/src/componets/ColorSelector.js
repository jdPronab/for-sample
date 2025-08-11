import { View, Text, TouchableOpacity } from 'react-native'
import React, { useEffect, useState } from 'react'
import gameAxios from '../apis/game'

const COLORS = {
  'None': 'n',
  'Red': 'r',
  'Green': 'g',
  'Red+Violet': 'rv',
  'Green+Violet': 'gv'
}

const ColorSelector = ({game, disabled}) => {
  const [colors, setColors] = useState(Object.keys(COLORS))
  const [mes, setMess] = useState('')
  const [selectedColor, setSeletedColor] = useState('None')
  
  const updateColor = (color) => {
    setSeletedColor(color)
    setMess('')
    gameAxios.put(`/manualresult/${game.id}/`, {'color': COLORS[color]})
    .then(res => {
      setMess("Color Updated")
    })
  }

  return (
    <View style={{paddingVertical: 10}}>
      {mes && <Text>{mes}</Text>}
      <Text style={{paddingVertical: 10}}>Selected Color: {selectedColor}</Text>
      <View style={{
        gap: 20,
        paddingVartical: 20,
      }}>
      {
        colors.map((color, i) => {
          return (
            <TouchableOpacity
              disabled={disabled}
              key={i}
              onPress={() => updateColor(color)}
              style={{
                backgroundColor: disabled ? 'black' : '#00f',
                padding: 10,
                height: 30,
                alignItems: 'center',
                borderRadius: 10,
                }}
            >
              <Text style={{color: 'white'}}>{color}</Text>
            </TouchableOpacity>
          )
        })
      }
      </View>
    </View>
  )
}

export default ColorSelector