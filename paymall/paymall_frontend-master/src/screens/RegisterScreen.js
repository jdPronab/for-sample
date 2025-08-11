import React, {useState, createRef, useContext, useEffect} from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  Text,
  Image,
  KeyboardAvoidingView,
  Keyboard,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { signInContext, userContext } from '../contexts/contexts';
import AsyncStorage from '@react-native-async-storage/async-storage';
import verifyInstance from '../apis/verifyInstance';
import useAxiosFunction from '../hooks/useAxiosFunction';
import axios from 'axios';

const RegisterScreen = (props) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [userPassword, setUserPassword] = useState('');
  const [confirmedPassword, setConfirmedPassword] = useState('');
  const [refCode, setRefCode] = useState('');
  const [errortext, setErrortext] = useState('');
  const [otp, setOtp] = useState(null)
  const [openOtpField, setOpenOtpField] = useState(false)
  const [otpBtnDisabled, setOtpBtnDisabled] = useState(false)
  const [showOtpSentMes, setShowOtpSentMes] = useState(false)
  const [disableOtpField, setDisableOtpField] = useState(false)
  const [verified, setVerified] = useState(false)

  const [
    isRegistraionSuccess,
    setIsRegistraionSuccess
  ] = useState(false);
  const [refEditable, setRefEditable] = useState(true);

  const phoneNumberInputRef = createRef();
  const passwordInputRef = createRef();
  const confirmedPasswordInputRef = createRef();
  const refCodeInputRef = createRef();
  const otpInputRef = createRef();

  const {user, setUser} = useContext(userContext);
  const {signed, setSigned, superUser, setSuperUser} = useContext(signInContext);

  // if the url contains ref code then assign it here
  useEffect(() => {
    if (props.route.params){
      const passedParrams = props.route.params;
      const {code} = passedParrams;
      if (code){
        setRefCode(code)
        setRefEditable(false);
      }
    }
  }, [])

  const handleSubmitButton = () => {
    setErrortext('');
    const reg = /^\d{10}$/;
    if (!reg.test(phoneNumber)) {
      alert('Please enter a valid mobile number');
      return;
    }
    if (userPassword !== confirmedPassword) {
      alert('Password did not match with Confirm Password');
      return;
    }

    const payload = {phone_number: phoneNumber, password: userPassword}
    axios
      .post(`/auth/register/`, payload)
      .then(response => {
        const {token} = response.data;
        axios
          .get('/user/', 
          {headers: {
            Authorization: token ? `Token ${token}` : '',
          }})
          .then(response => {
            const user = response.data;
            setUser(user);
            setSuperUser(user.is_staff)
            AsyncStorage.setItem('user_id', user.id);
            console.log("User is set")
          })
          .catch(error =>{});
        // We set the returned token as the default authorization header
        axios.defaults.headers.common["Authorization"] = `Token ${token}`;
        AsyncStorage.setItem('token', token);
        
        axios
          .post('/referral/add/', {"code": refCode},
          {headers: {
            Authorization: token ? `Token ${token}` : '',
          }})
          .then(response => {
            console.log("Referred")
          })
          .catch(error =>{console.log("Error: err")});
        
        
        // Navigate to the home screen
        setSigned(true);
        // setIsRegistraionSuccess(true)
        // this.props.navigation.navigate("Home", {screen: 'HomeScreen'});
      })
      .catch(error => {});
  };


  const sendOtp = () => {
    let phoneNum = phoneNumber
    let phone = "+91".concat(phoneNum)

    verifyInstance.post('/verify/send/', {"phone": phone}, {timeout: 3500})
    .then(res => {
      setOpenOtpField(true)
      setOtpBtnDisabled(true)
      setShowOtpSentMes(true)
    })
    .catch(err => {
    })

  }

  const checkVerification = () => {
    let phoneNum = phoneNumber
    let phone = "+91".concat(phoneNum)
    let code = otp

    verifyInstance.post('/verify/check/', {"phone": phone, "code": code}, {timeout: 3500})
    .then(res => {
      setDisableOtpField(true)
      setVerified(true)
    })
    .catch(err => {
    })
  }

  if (isRegistraionSuccess) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: '#307ecc',
          justifyContent: 'center',
        }}>
        <Text style={styles.successTextStyle}>
          Registration Successful
        </Text>
        <TouchableOpacity
          style={styles.buttonStyle}
          activeOpacity={0.5}
          onPress={() => props.navigation.navigate('Home', {screen: 'HomeScreen'})}>
          <Text style={styles.buttonTextStyle}>Login Now</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{flex: 1, backgroundColor: '#307ecc'}}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          justifyContent: 'center',
          alignContent: 'center',
        }}>
        <View style={{marginTop: 70}}>
        <KeyboardAvoidingView enabled>
          <View style={styles.SectionStyle}>
            <TextInput
              style={styles.inputStyle}
              onChangeText={(PhoneNumber) => setPhoneNumber(PhoneNumber)}
              underlineColorAndroid="#f000"
              importantForAutofill='no'
              autoComplete='off'
              placeholder="Enter Mobile Number"
              placeholderTextColor="#8b9cb5"
              keyboardType="number-pad"
              ref={phoneNumberInputRef}
              returnKeyType="next"
              onSubmitEditing={() =>
                refCodeInputRef.current &&
                refCodeInputRef.current.focus()
              }
              blurOnSubmit={false}
            />
            <TouchableOpacity 
              onPress={sendOtp}
              disabled={otpBtnDisabled}
              style={{backgroundColor: otpBtnDisabled ? 'blue' : 'red', alignItems:'center', justifyContent: 'center', padding: 10, borderRadius: 10}}>
              <Text>Send Otp</Text>
            </TouchableOpacity>
          </View>
          {openOtpField ?
            <View style={styles.SectionStyle}>
            <TextInput
              style={styles.inputStyle}
              editable = {!disableOtpField}
              onChangeText={(code) => setOtp(code)}
              underlineColorAndroid="#f000"
              importantForAutofill='no'
              autoComplete='off'
              placeholder="Enter OTP"
              placeholderTextColor="#8b9cb5"
              keyboardType="number-pad"
              ref={otpInputRef}
              returnKeyType="next"
              onSubmitEditing={() =>
                refCodeInputRef.current &&
                refCodeInputRef.current.focus()
              }
              blurOnSubmit={false}
            />
            <TouchableOpacity 
              onPress={checkVerification}
              style={{backgroundColor: verified ? 'blue' : 'red', alignItems:'center', justifyContent: 'center', padding: 10, borderRadius: 10}}>
              <Text>{verified ? "Verified" : "Verify Otp"}</Text>
            </TouchableOpacity>
            </View>
            : ''
          }
          <View style={styles.SectionStyle}>
            <TextInput
              style={styles.inputStyle}
              editable = {refEditable}
              onChangeText={(RefCode) => setRefCode(RefCode)}
              underlineColorAndroid="#f000"
              importantForAutofill='no'
              placeholder="Enter Rerral code"
              autoComplete='off'
              value={ (refCode !== '') ? refCode : ''}
              placeholderTextColor="#8b9cb5"
              // keyboardType="number-pad"
              ref={refCodeInputRef}
              returnKeyType="next"
              onSubmitEditing={() =>
                passwordInputRef.current &&
                passwordInputRef.current.focus()
              }
              blurOnSubmit={false}
            />
          </View>
          <View style={styles.SectionStyle}>
            <TextInput
              style={styles.inputStyle}
              onChangeText={(UserPassword) =>
                setUserPassword(UserPassword)
              }
              underlineColorAndroid="#f000"
              importantForAutofill='no'
              autoComplete='off'
              placeholder="Enter Password"
              placeholderTextColor="#8b9cb5"
              ref={passwordInputRef}
              returnKeyType="next"
              secureTextEntry={true}
              onSubmitEditing={() =>
                confirmedPasswordInputRef.current &&
                confirmedPasswordInputRef.current.focus()
              }
              blurOnSubmit={false}
            />
          </View>
          <View style={styles.SectionStyle}>
            <TextInput
              style={styles.inputStyle}
              onChangeText={(ConfirmedPassword) =>
                setConfirmedPassword(ConfirmedPassword)
              }
              underlineColorAndroid="#f000"
              importantForAutofill='no'
              autoComplete='off'
              placeholder="Confirm Password"
              placeholderTextColor="#8b9cb5"
              ref={confirmedPasswordInputRef}
              returnKeyType="next"
              secureTextEntry={true}
              onSubmitEditing={Keyboard.dismiss}
              blurOnSubmit={false}
            />
          </View>
          {errortext != '' ? (
            <Text style={styles.errorTextStyle}>
              {errortext}
            </Text>
          ) : null}
          <TouchableOpacity
            disabled={!verified}
            style={[{backgroundColor: verified ? "#7DE24E" : "#647d59"}, styles.buttonStyle]}
            activeOpacity={0.5}
            onPress={handleSubmitButton}>
            <Text style={styles.buttonTextStyle}>REGISTER</Text>
          </TouchableOpacity>
        </KeyboardAvoidingView>
        </View>
      </ScrollView>
    </View>
  );
};
export default RegisterScreen;

const styles = StyleSheet.create({
  SectionStyle: {
    flexDirection: 'row',
    height: 40,
    marginTop: 20,
    marginLeft: 35,
    marginRight: 35,
    margin: 10,
  },
  buttonStyle: {
    // backgroundColor: '#7DE24E',
    borderWidth: 0,
    color: '#FFFFFF',
    borderColor: '#7DE24E',
    height: 40,
    alignItems: 'center',
    borderRadius: 30,
    marginLeft: 35,
    marginRight: 35,
    marginTop: 20,
    marginBottom: 20,
  },
  buttonTextStyle: {
    color: '#FFFFFF',
    paddingVertical: 10,
    fontSize: 16,
  },
  inputStyle: {
    flex: 1,
    color: 'white',
    paddingLeft: 15,
    paddingRight: 15,
    borderWidth: 1,
    borderRadius: 30,
    borderColor: '#dadae8',
  },
  errorTextStyle: {
    color: 'red',
    textAlign: 'center',
    fontSize: 14,
  },
  successTextStyle: {
    color: 'white',
    textAlign: 'center',
    fontSize: 18,
    padding: 30,
  },
});