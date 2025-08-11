import React, {useContext, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {createMaterialTopTabNavigator} from '@react-navigation/material-top-tabs';
import * as Clipboard from 'expo-clipboard';
import TitleHeader from '../componets/TitleHeader';
import TitleText from '../componets/TitleText';
import CButton from '../componets/CButton';
import Level from '../componets/Level';
import useAxios from '../hooks/useAxios';
import gameAxios from '../apis/game';

import {userContext} from '../contexts/contexts';

const TopTab = createMaterialTopTabNavigator();

const PromotionScreen = ({orute}) => {

  const [level1, error1, loading1, reFetch1] = useAxios({
    axiosInstance: gameAxios,
    method: 'GET',
    url: `/referrals/level1/`,
  })
  const [level2, error2, loading2, reFetch2] = useAxios({
    axiosInstance: gameAxios,
    method: 'GET',
    url: `/referrals/level2/`,
  })
  const [level3, error3, loading3, reFetch3] = useAxios({
    axiosInstance: gameAxios,
    method: 'GET',
    url: `/referrals/level2/`,
  })

  const {user} = useContext(userContext);
  const title = "Bonus";
  const balance = 666;
  const promotionCode = user.referral_code;
  const promotionLink = 'https://asdf.com/register?code='.concat(promotionCode);
  const levels = ['level1', 'level2', 'level3']
  const [level, setLevel] = useState('')
  const [total, setTotal] = useState(0)
  const [result, setResult] = useState([])

  

  useEffect(() => {
    setTotal(level1.length + level2.length + level3.length)
  }, [level1, level2, level3])

  const copyPromotionLink = async () => {
    await Clipboard.setStringAsync(promotionLink);
    alert("Copied to clipboard");
  }

  const updateResult = (value) => {
    setLevel(value)
    value == 'level1' ? setResult(level1) : 
    value == 'level2' ? setResult(level2) : 
    value == 'level3' ? setResult(level3) : 
    ''
  }

  return (
    <ScrollView>
      <View style={{flex: 1, marginHorizontal: 16}}>
        <View style={style.infoContainer}>
          <View>
            <Text style={style.centerText}>Total People:{"\n"} {total}</Text>
          </View>
        </View>
        <TitleText style={style.botomBorder} title={'My Promotion Code'} value={promotionCode}/>
        <View style={style.separator} />
        <TitleText title={'My Promotion Link'} value={promotionLink}/>
        <View style={style.separator} />
        <CButton style={style.copyBtn} text="Copy link" onPress={() => copyPromotionLink()} />
      </View>
      <View style={style.showReferralsContainer}>
        <View style={{flexDirection: 'row'}}>
        { levels.map(value =>  (
          <TouchableOpacity 
              style={
                [{
                  backgroundColor: 
                    level === value ? '#787877' : '#ffe'
                }, style.pbtn]}
                key={value}
                onPress={() => updateResult(value)}
          >
            <Text style={[{color: '#000'}]}>
              {value.at(0).toUpperCase().concat("evel", " ", value.at(-1), " (", value == 'level1' ? level1.length : value == 'level2' ? level2.length : value == 'level3' ? level3.length : 0, ")")}
            </Text>
          </TouchableOpacity>
          ))}
        </View>
        <Level result={result}/>
      </View>
    </ScrollView>
  )
}


const style = StyleSheet.create({
  centerText: {
    textAlign: 'center',
  },

  infoContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginVertical: 15
  },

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

  separator: {
    height: 1,
    backgroundColor: '#808080',
    width: '100%',
  },

  copyBtn: {
    marginVertical: 30,
    width: 100,
    alignItems: 'center',
    backgroundColor: '#DDDDDD',
    padding: 10,
    borderRadius: 10,
    alignSelf: 'center',
  },

  pbtn: {
    width: 80,
    height: 40,

    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

    borderRadius: 10,
  },

  showReferralsContainer: {
    // flex: 1,
  },
});



export default PromotionScreen