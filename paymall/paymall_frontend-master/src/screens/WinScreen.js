import React, {useState, useEffect} from 'react';
import { Platform, ScrollView, StyleSheet, View, Text, SafeAreaView, TouchableOpacity, FlatList, Modal } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import JoinModal from '../componets/JoinModal';
import CountdownTimer from '../componets/CountdownTimer';
import Balance from '../componets/Balance';
import useAxios from '../hooks/useAxios';
import gameAxios from '../apis/game';
import ResultTable from '../componets/ResultTable';
import WinOrders from '../componets/WinOrders';

const WinScreen = ({navigation, route}) => {
    const [openModal, setOpenModal] = useState(false);
    const [modalFor, setModalFor] = useState("");
    const [disabled, setDisabled] = useState(false)
    const [resultReload, setResultReload] = useState(0)
    const [reloadBalanceTriger, setReloaBalanceTriger] = useState(0)
    const [reloadOrderTriger, setReloadOrderTriger] = useState(0)
    const [game, gameError, gameLoading, gameRefetch] = useAxios({
        axiosInstance: gameAxios,
        method: 'GET',
        url: '/gameid/',
        requestConfig: {
            headers: {
                'Content-Type': 'application/json',
            }
        }
    })
    
    const handleOpeningModal = (name) => {
        setModalFor(name)
        setOpenModal(!openModal);
    }

    const disableCallback = () =>{
        setDisabled(true);
    }
    const enableCallback = () =>{
        setDisabled(false);
    }

    const reloadTimer = () => {
        gameRefetch()
        setResultReload(prev => prev + 1)
        balanceReloader()
    }

    const balanceReloader = () => {
        setReloaBalanceTriger(prev => prev + 1)
    }

    const orderReloader = () => {
        setReloadOrderTriger(prev => prev + 1)
    }

    const reloadAll = () => {
        orderReloader()
        reloadTimer()
        balanceReloader()
    }

    useEffect(() => {balanceReloader()}, [])
    
    return (
        <SafeAreaView style={{ flex: 1}}>
            <ScrollView>
            <View style={style.container}>
                {openModal && 
                    <JoinModal 
                        gameId={game.gameid} 
                        modalFor={modalFor} 
                        toggleModal={() => handleOpeningModal('')} 
                        balanceReloader={balanceReloader}
                        orderReloader={orderReloader}
                    />}
                <View style={style.topContent}>
                    <Text style={style.whiteText}>
                        Available balance:
                        <Balance reload={reloadBalanceTriger} />
                    </Text>
                    
                    <View style={style.topCTA}>
                        <View style={style.topCTAFisrtChild}>
                            <TouchableOpacity 
                                style={[style.rechargeBtn]}
                                onPress={() => {navigation.navigate("Profile", {screen: 'RechargeScreen'})}}
                            >
                                <Text style={style.whiteText}>Recharge</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={[style.CTAItem, style.trendBtn]}
                                onPress={() => {navigation.navigate("TrendScreen")}}
                            >
                                <Text style={style.darkText}>Trend</Text>
                            </TouchableOpacity>
                        </View>
                        <TouchableOpacity
                            onPress={() => reloadAll()}
                        >
                            <MaterialCommunityIcons
                                name="refresh"
                                color="#fff"
                                size= {24} />
                        </TouchableOpacity>
                    </View>
                </View>
                <View style={style.spare}>
                    <View style={style.spareHeading}>
                        <Text style={[{textAlign: 'center'}]}>Spare</Text>
                    </View>
                    <View style={style.countDownHeading}>
                        <View style={style.periodWithTrophy}>
                            <MaterialCommunityIcons 
                                name='trophy'
                                color='#000'
                                size={24}
                            />
                            <Text>Period</Text>
                        </View>
                        <Text>Count Down</Text>
                    </View>
                    <View style={style.countDown}>
                        <Text>{game.gameid}</Text>
                        <CountdownTimer targetDate={game.game_end_at} disabledCallback={disableCallback} enabledCallback={enableCallback} reloadTimerCallback={reloadTimer}/>
                    </View>
                    <View style={style.joinBtnContainer}>
                        <View style={style.joinColorBtns}>
                            <TouchableOpacity 
                                style={[disabled? {"backgroundColor": '#000'} : style.joinGreen, style.joinBtnDimension]}
                                onPress={() => handleOpeningModal("green")}
                                disabled={disabled}
                            >   
                                
                                <Text style={style.whiteText}>Join Green</Text>
                            </TouchableOpacity>
                            <TouchableOpacity 
                                style={[disabled? {"backgroundColor": '#000'} : style.joinViolet, style.joinBtnDimension]}
                                onPress={() => handleOpeningModal('violet')}
                                disabled={disabled}
                            >
                                <Text style={style.whiteText}>Join Violet</Text>
                            </TouchableOpacity>
                            <TouchableOpacity style={[disabled? {"backgroundColor": '#000'} : style.joinRed, style.joinBtnDimension]} onPress={ () => handleOpeningModal('red')} disabled={disabled}>
                                <Text style={style.whiteText}>Join Red</Text>
                            </TouchableOpacity>
                        </View>
                        <View style={style.joinNumContainer}>
                            <View style={style.joinNumBtns}>
                                <TouchableOpacity disabled={disabled} style={[disabled? {"backgroundColor": '#000'} : style.numBtn, style.numBtnDimension]} onPress={() => handleOpeningModal('0')}>
                                    <Text style={style.whiteText}>0</Text>
                                </TouchableOpacity>
                                <TouchableOpacity disabled={disabled} style={[disabled? {"backgroundColor": '#000'} : style.numBtn, style.numBtnDimension]} onPress={() => handleOpeningModal('1')}>
                                    <Text style={style.whiteText}>1</Text>
                                </TouchableOpacity>
                                <TouchableOpacity disabled={disabled} style={[disabled? {"backgroundColor": '#000'} : style.numBtn, style.numBtnDimension]} onPress={() => handleOpeningModal('2')}>
                                    <Text style={style.whiteText}>2</Text>
                                </TouchableOpacity>
                                <TouchableOpacity disabled={disabled} style={[disabled? {"backgroundColor": '#000'} : style.numBtn, style.numBtnDimension]} onPress={() => handleOpeningModal('3')}>
                                    <Text style={style.whiteText}>3</Text>
                                </TouchableOpacity>
                                <TouchableOpacity disabled={disabled} style={[disabled? {"backgroundColor": '#000'} : style.numBtn, style.numBtnDimension]} onPress={() => handleOpeningModal('4')}>
                                    <Text style={style.whiteText}>4</Text>
                                </TouchableOpacity>
                            </View>
                            <View style={style.joinNumBtns}>
                                <TouchableOpacity disabled={disabled} style={[disabled? {"backgroundColor": '#000'} : style.numBtn, style.numBtnDimension]} onPress={() => handleOpeningModal('5')}>
                                    <Text style={style.whiteText}>5</Text>
                                </TouchableOpacity>
                                <TouchableOpacity disabled={disabled} style={[disabled? {"backgroundColor": '#000'} : style.numBtn, style.numBtnDimension]} onPress={() => handleOpeningModal('6')}>
                                    <Text style={style.whiteText}>6</Text>
                                </TouchableOpacity>
                                <TouchableOpacity disabled={disabled} style={[disabled? {"backgroundColor": '#000'} : style.numBtn, style.numBtnDimension]} onPress={() => handleOpeningModal('7')}>
                                    <Text style={style.whiteText}>7</Text>
                                </TouchableOpacity>
                                <TouchableOpacity disabled={disabled} style={[disabled? {"backgroundColor": '#000'} : style.numBtn, style.numBtnDimension]} onPress={() => handleOpeningModal('8')}>
                                    <Text style={style.whiteText}>8</Text>
                                </TouchableOpacity>
                                <TouchableOpacity disabled={disabled} style={[disabled? {"backgroundColor": '#000'} : style.numBtn, style.numBtnDimension]} onPress={() => handleOpeningModal('9')}>
                                    <Text style={style.whiteText}>9</Text>
                                </TouchableOpacity>
                            </View>
                        </View>
                    </View>
                </View>
                <View style={style.redordContainer}>
                    <View style={style.recordHeading}>
                        <MaterialCommunityIcons 
                            name='trophy'
                            color='gray'
                            size= {24}
                        />
                        <Text>Spare Record</Text>
                    </View>
                    <View style={style.recordListHeading}>
                        <ResultTable reload={resultReload}/>
                    </View>
                    <View style={{alignItems: 'center', padding: 30}}>
                        <Text>My Orders</Text>
                    </View>
                    <View>
                        <WinOrders reload={reloadOrderTriger} resultReload={resultReload}/>
                    </View>
                    <View style={{alignItems: 'center', padding: 30}}>
                        <TouchableOpacity
                            style={style.rechargeBtn}
                            onPress={() => {navigation.navigate("Profile", {screen: 'OrdersScreen'})}}
                        >
                            <Text style={{color: 'white'}}>All Orders</Text>
                        </TouchableOpacity>  
                    </View>
                </View>
            </View>
            </ScrollView>
        </SafeAreaView>
    );
}

export default WinScreen;

const style = StyleSheet.create({
    container: {
        marginHorizontal: 16,
        marginTop: 24,

        // flex: 1,
        // gap: 20
    },

    container_web: {
        width: 300,
        marginHorizontal: 'auto', 

        // flex: 1,
        // gap: 30
    },

    topContent: {
        // flex: 1,
        backgroundColor: '#009788',
        marginVertical: 20,
        padding: 20,
        // gap: 20,
        height: 100,
    },

    topCTA:{
        flex: 1,
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'row',
    },

    topCTAFisrtChild: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
    },

    CTAItem: {
        marginLeft: 20
    },

    rechargeBtn:{
        backgroundColor: '#2196f3',
        paddingHorizontal: 16,
        paddingVertical: 6,
    },

    trendBtn: {
        backgroundColor: 'ghostwhite',
        paddingHorizontal: 16,
        paddingVertical: 6,
    },

    whiteText: {
        color: '#fff',
    },

    darkText: {
        color: '#000',
    },

    spare: {
        // flex: 6,
        // gap: 16,
        height: 300,
    },

    spareHeading:{
        paddingVertical: 12,
        borderBottomColor: '#000',
        borderBottomWidth: 2,
    },

    countDownHeading: {
        // flex:1,
        flexDirection: 'row',
        // justifyContent: 'space-between',
        alignItems: 'center',
        // height: 200,
    },

    periodWithTrophy: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 20
    },

    countDown: {
        // flex: 1,
        justifyContent: 'space-between',
        flexDirection: 'row',
        alignItems: 'center',
        // height: 200,
    },

    joinBtnContainer: {
        // flex: 1,
        // gap: 16,
        paddingVertical: 20,
        // height: 80,
    },

    joinColorBtns: {
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    joinNumContainer: {
        // flex: 1,
        gap: 16,
        height: Platform.OS === 'android' ? 100 : 50,
        paddingVertical: Platform.OS === 'android' ? 0 : 20,
        ...Platform.select({
            'android': {
                marginTop: 50,
            }
        })
    },

    joinNumBtns: {
        // flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    joinGreen: {
        backgroundColor: 'green',
    },

    joinViolet: {
        backgroundColor: 'violet',
    },

    joinRed: {
        backgroundColor: 'red',
    },

    joinBtnDimension: {
        paddingHorizontal: 10,
        paddingVertical: Platform.OS === 'android' ? 10 : 8,
        height: Platform.OS === 'android' ? 40 : 30,
    },

    numBtn: {
        backgroundColor: '#2196f3',
    },

    numBtnDimension: {
        paddingHorizontal: 24,
        paddingVertical: 8,
    },

    redordContainer: {
        // flex: 1,
        // gap: 20,
        marginTop: 10,
        
    },

    recordHeading: {
        borderBottomColor: 'gray',
        borderBottomWidth: 2,

        // flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        // // gap: 10,

        paddingBottom: 18
    },

    recordListHeading:{
        flex: 1,
        flexDirection: 'row',
        // justifyContent: 'space-between',
        // alignItems: 'center',
    },

})
