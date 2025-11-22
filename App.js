import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert, Dimensions, Image, TouchableOpacity, Linking } from 'react-native';
import React from 'react';
import { Input } from './shared/Input';
import { InputTwo } from './shared/Input';
import { Colors } from './shared/tokens';
import { Cheked } from './shared/cheked';
import {SingInButton} from './shared/singInButton'
import {Dhave} from './shared/dhave'
export default function App() {
  const width = Dimensions.get('window').width;
  
  return (
    <View style={styles.container}>
      <View style={styles.wind}>
        <View>
          <Text style={styles.welcome}>Welcome Back</Text>
        </View>
        <View>
          <Text style={styles.request}>Please sing in to your account</Text>
        </View>
        <View style={styles.email}>
          <Text style={{fontSize: 17}}>Email</Text>
        </View>
        <View>
          <Input 
            placeholder='Enter your email'
            placeholderTextColor={Colors.grey}
          />
        </View>
        <View style={styles.password}>
          <Text style={{fontSize: 17}}>Password</Text>
        </View>
        <View style={styles.passwordContainer}>
          <Input 
            placeholder='Enter your password'
            placeholderTextColor={Colors.grey}
            isPassword={true}
          />
        </View>
        <View style={styles.checkedContainer}>
          <Cheked />
        </View>
        <TouchableOpacity onPress={() => Linking.openURL('https://reactnative.dev/docs/button')}>
          <Text style={styles.linkText}>Forgot password?</Text>
        </TouchableOpacity>
        <View style={styles.clickButton}>
          <SingInButton />
        </View>
        <View>
          <Dhave />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.mangol,
    alignItems: 'center',
    justifyContent: 'center'
  },
  wind: {
    backgroundColor: Colors.winter,
    width: 500,
    height: 600,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 15
  },
  welcome: {
    color: Colors.black,
    fontSize: 30,
    fontWeight: '500',
    marginTop: -170,
    position: 'static'
  },
  request: {
    color: Colors.black,
    fontSize: 20,
    marginTop: -130,
    position: 'static'
  },
  email: {
    marginRight: 390,
    marginTop: -290,
    position: 'absolute'
  },
  password: {
    marginRight: 360,
    marginTop: -90,
    position: 'absolute'
  },
  passwordContainer: {
    top: 50
  },
  checkedContainer: {
    position: 'absolute',
    bottom: 50
  },
  linkText: {
    color: 'blue',
    marginLeft: 300,
    marginTop: 30,
    fontSize: 15
  },
  clickButton: {
    marginTop: -50
  },
});