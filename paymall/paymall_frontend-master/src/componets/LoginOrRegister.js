import React, { Component, useContext } from 'react';
import { Button, View, Text, TextInput, StyleSheet } from 'react-native';
import axios from 'axios';
import { userContext } from '../contexts/contexts';


class LoginOrRegister extends Component {
  state = {
    phoneNumber: '',
    password: '',
    confirmedPassword: '',
    errors: [],
  }

  onPhoneNumberChange(text) {
    this.setState({ phoneNumber: text });
  }

  onPasswordChange(text) {
    this.setState({ password: text });
  }

  onConfrimPasswordChange(text) {
    this.setState({confirmedPassword: text});
  }

  onSubmit(){
    this.setState({errors: []})
    let error;
    if (this.props.create){
      if (this.state.phoneNumber === ''){
        error = 'Phone number can not be blank';
        this.setState(prevState => {errors: [...prevState.errors, error]});
      }else if (this.state.phoneNumber.length > 10 || this.state.phoneNumber.length < 10) {
        error =  'Phone number can not be longerer or shorter than 10 digists';
        this.setState(prevState => {errors: [...prevState.errors, error]});
      }
            
      let reg = /^\d+/;
      if (!(reg.test(this.state.phoneNumber))){
        error = 'Please only use number in Phone number field';
        this.setState(prevState => {errors: [...prevState.errors, error]});
      }

      if (this.state.password !== this.state.confirmedPassword){
        error = 'Password did not match with Confirm Password';
        this.setState((prevState) => ({errors: [...prevState.errors, error],}))
      }
      if (this.state.errors.length > 0){
        return true;
      }
      return false;
    }
    return false;
  }

  handleRequest() {
    if (this.onSubmit()){
      return
    };
    const endpoint = this.props.create ? 'register' : 'login';
    const payload = {password: this.state.password }
    
    if (this.props.create) {
      payload.phone_number = this.state.phoneNumber
    }else{
      payload.username = this.state.phoneNumber
    }
    
    axios
      .post(`/auth/${endpoint}/`, payload)
      .then(response => {
        const {token} = response.data;
        axios
          .get('/user/', 
          {headers: {
            Authorization: token ? `Token ${token}` : '',
          }})
          .then(response => {
            const user = response.data;
            this.context.setUser(user);
          })
          .catch(error => {});
        // We set the returned token as the default authorization header
        axios.defaults.headers.common["Authorization"] = `Token ${token}`;
        localStorage.setItem('token', token);
        
        
        // Navigate to the home screen
        this.props.setSignedCallback(true);
        // this.props.navigation.navigate("Home", {screen: 'HomeScreen'});
      })
      .catch(error => {});
  }

  renderCreateForm() {
    const { fieldStyle, textInputStyle } = style;
    if (this.props.create) {
      return (
          <View style={fieldStyle}>
            <TextInput
              secureTextEntry
              placeholder="Confirm Password"
              autoCorrect={false}
              onChangeText={this.onConfrimPasswordChange.bind(this)}
              style={textInputStyle}
            />
          </View>
      );
    }
  }

  renderButton() {
    const buttonText = this.props.create ? 'Create' : 'Login';

    return (
      <Button title={buttonText} onPress={this.handleRequest.bind(this)}/>
    );
  }


  renderCreateLink() {
    if (!this.props.create) {
      const { accountCreateTextStyle } = style;
      return (
        <Text style={accountCreateTextStyle}>
          Or 
          <Text style={{ color: 'blue' }} onPress={() => this.props.navigation.navigate('Register')}>
            {' Sign-up'}
          </Text>
        </Text>
      );
    }
  }

  renderErrors(){
    if (this.state.errors.length > 0){
      return(
        this.state.errors.map((error) => {
          <Text>
            {error}
          </Text>
        })
      )
    }
  }

  render() {
    const {
      formContainerStyle,
      fieldStyle,
      textInputStyle,
      buttonContainerStyle,
      accountCreateContainerStyle
    } = style;

    return (
      <View style={{ flex: 1, backgroundColor: 'white' }}>
        {this.renderErrors()}
        <View style={formContainerStyle}>
          <View style={fieldStyle}>
            <TextInput
              placeholder="Phone Number"
              autoCorrect={false}
              autoCapitalize="none"
              onChangeText={this.onPhoneNumberChange.bind(this)}
              style={textInputStyle}
            />
          </View>
          <View style={fieldStyle}>
            <TextInput
              secureTextEntry
              autoCapitalize="none"
              autoCorrect={false}
              placeholder="password"
              onChangeText={this.onPasswordChange.bind(this)}
              style={textInputStyle}
            />
          </View>
          {this.renderCreateForm()}
        </View>
        <View style={buttonContainerStyle}>
          {this.renderButton()}
          <View style={accountCreateContainerStyle}>
            {this.renderCreateLink()}
          </View>
        </View>
      </View>
    );
  }
}

LoginOrRegister.contextType = userContext

const style = StyleSheet.create({
  formContainerStyle: {
    flex: 1,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textInputStyle: {
    flex: 1,
    padding: 15
  },
  fieldStyle: {
    flexDirection: 'row',
    justifyContent: 'center'
  },
  buttonContainerStyle: {
    flex: 1,
    justifyContent: 'center',
    padding: 25
  },
  accountCreateTextStyle: {
    color: 'black'
  },
  accountCreateContainerStyle: {
    padding: 25,
    alignItems: 'center'
  }
});



export default LoginOrRegister;
