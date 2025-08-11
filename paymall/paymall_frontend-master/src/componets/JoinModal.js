import React, {useState, useEffect} from 'react';
import { StyleSheet, View, Text, Pressable, TouchableOpacity} from 'react-native';
import Modal from 'react-native-modal';
import Checkbox from 'expo-checkbox';
import gameAxios from '../apis/game';

const JoinModal = ({gameId, toggleModal, modalFor, balanceReloader, orderReloader}) => {
    const defaultContract = 10;
    const contacts = [defaultContract, defaultContract*10, defaultContract*10*10, defaultContract*10*10*10]
    const colors = ['green', 'violet', 'red'];
    const numbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
    
    let heading = '';
    if (colors.includes(modalFor)){
        heading = "Join ".concat(modalFor.charAt(0).toUpperCase() + modalFor.slice(1))
    }else if (numbers.includes(modalFor)) {
        heading = 'Select '.concat(modalFor);
    }else{
        alert("Error in heading " + modalFor)
    }
    


    const [isModalVisible, setIsModalVisible] = useState(true);
    const [contractValue, setContractValue] = useState(defaultContract);
    const [number, setNumber] = useState(1);
    const [totalMoney, setTotalMoney] = useState(0);

    const [termChecked, setTermChecked] = useState(false)


    useEffect(() => {
        setTotalMoney(contractValue * number)
    }, [contractValue, number]);

    
    const toggleIt = () => {
        setIsModalVisible(false);
        toggleModal();
    }

    const handleContact = (value) => {
        setContractValue(value);
    }

    const increaseNumber = () => {
        setNumber(number + 1);
    }

    const reduceNumber = () => {
        setNumber(number - 1);
    }
    
    const reloadOrder = () => {
        console.log("Reloading order called")
        orderReloader()
    }

    const reloadBalance = () => {
        console.log("Reloading balance called")
        balanceReloader()
    }

    const onConfirm = () => {
        gameAxios.get('/balance/')
        .then(response => 
            {
                const {balance} = response.data;
                if (totalMoney > balance){
                    alert("You don't have enough balance.")
                }else{
                    gameAxios.post('/betting/', {'period_id': gameId, 'betting_for': modalFor, 'amount': totalMoney})
                    .then(response => {
                        const finalBalance = parseFloat(balance) - parseFloat(totalMoney);
                        gameAxios.put('/balance/', {"balance": finalBalance}, {timeout: 20000})
                        .then(response => {
                            console.log("Calling balance Reloader")
                            reloadBalance()
                            reloadOrder()
                        })
                        .catch(error => {
                        })
                    })
                    .catch(error => {
                    })
                    
                }
            }
        )
        .catch(error => {
        })
        console.log("Calling Reloading order")
        reloadOrder()
        toggleIt();
    }

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={isModalVisible}
        >
        <View style={styles.centeredView}>
          <View style={styles.modalView}>
            <View style={styles.modalheader}>
                <Text style={styles.modalText}>{heading}</Text>
            </View>
            <View style={styles.contractContainer}>
                <Text>Contract Money</Text>
                <View  style={styles.contacts}>
                    {contacts.map((value) => {
                        let color = 'green';

                        return (
                            <TouchableOpacity 
                                style={[styles.contact, {backgroundColor: contractValue === value ? 'green' : '#ffe'}]}
                                key={value}
                                onPress={() => handleContact(value)}
                            >
                                <Text style={[styles.textStyle, {color: '#000'}]}>{value}</Text>
                            </TouchableOpacity> 
                        )
                    }
                    )}
                </View>
                <Text>Number</Text>
                <View style={styles.numberSelectorContainer}>
                    <TouchableOpacity
                        style={styles.numberSelectorAction}
                        onPress={() => reduceNumber()}
                        disabled={number <= 1 ? true : false}
                    >
                        <Text style={styles.numberText}>-</Text>
                    </TouchableOpacity>
                    <View>
                        <Text style={styles.numberText}>{number}</Text>
                    </View>
                    <TouchableOpacity
                        style={styles.numberSelectorAction}
                        onPress={() => increaseNumber()}
                    >
                        <Text style={styles.numberText}>+</Text>
                    </TouchableOpacity>
                </View>
                <Text>Total contact money is {totalMoney}</Text>
                {/* <View style={styles.checkboxContainer}>
                    <Checkbox
                        style={styles.checkbox}
                        value={termChecked}
                        onValueChange={setTermChecked}
                        color={termChecked ? '#4630EB' : undefined}
                    />
                    <View style={styles.checkboxContenContainer}>
                        <Text>I agree</Text>
                        <TouchableOpacity
                            style={styles.checkboxPressable}
                        >
                            <Text style={{color: 'blue'}}>PRESALE RULE</Text>
                        </TouchableOpacity>
                    </View>
                </View> */}
                
            </View>
            <View style={styles.ctaContainer}>
                <Pressable
                style={[styles.button, styles.buttonClose]}
                onPress={toggleIt}>
                    <Text style={styles.textStyle}>Cancel</Text>
                </Pressable>
                <Pressable
                style={[styles.button, styles.buttonClose]}
                onPress={() => onConfirm()}>
                    <Text style={styles.textStyle}>Confirm</Text>
                </Pressable>
            </View>  
          </View>
        </View>
      </Modal>
      );
}


const styles = StyleSheet.create({
    centeredView: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 22,
    },
    modalView: {
      backgroundColor: 'white',
    //   padding: 35,
    //   alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.25,
      shadowRadius: 4,
      elevation: 5,

      width: 300,
      height: 400,
    //   padding: 16,
    },
    button: {
    //   borderRadius: 20,
      paddingHorizontal: 20,
      paddingVertical: 10,
      elevation: 2,
    },
    buttonOpen: {
      backgroundColor: '#F194FF',
    },
    buttonClose: {
      backgroundColor: '#2196F3',
    },
    textStyle: {
      color: 'white',
      fontWeight: 'bold',
      textAlign: 'center',
    },
    modalText: {
      marginBottom: 15,
    //   textAlign: 'center',
      fontSize: 25,
      color: '#fff',
    },
    modalheader: {
        backgroundColor: 'blue',
        padding: 10,
    },
    ctaContainer: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        gap: 20,
        padding: 20,
    },
    contractContainer: {
        paddingHorizontal: 20,
        paddingVertical: 10,
    },
    contacts: {
        flexDirection: 'row',
        marginBottom: 10,
        marginTop: 10
    },
    contact: {
        // padding: 8
        // backgroundColor: '#ffe',
        paddingVertical: 10,
        paddingHorizontal: 10,
    },
    numberSelectorContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems:'center',
        marginTop: 10,
        marginBottom: 10,
    },
    numberSelectorAction: {
        backgroundColor: '#f5f5f5',
        paddingHorizontal: 25,
        paddingVertical: 10,
    },
    numberText: {
        fontSize: 24
    },
    checkboxContainer: {
        flexDirection: 'row',
        marginTop: 20,
    },
    checkboxContenContainer: {
        flexDirection: 'row',
        marginLeft: 8,
    },
    checkboxPressable: {
        marginLeft: 8,
    }
  });

export default JoinModal