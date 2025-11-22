import { TextInputProps, StyleSheet, TextInput, View, TouchableOpacity } from 'react-native';
import { Colors } from './tokens';
import { useState } from 'react';
import { EyeClosed, EyeOpened } from '../assets/icons/eye-closed';

export function Input(props: TextInputProps & { isPassword?: boolean }) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholderTextColor={Colors.grey}
        secureTextEntry={props.isPassword && !isPasswordVisible}
        {...props}
      />
      {props.isPassword && (
        <TouchableOpacity 
          style={styles.eyeIcon}
          onPress={() => setIsPasswordVisible(!isPasswordVisible)}
        >
          {isPasswordVisible ? <EyeOpened /> : <EyeClosed />}
        </TouchableOpacity>
      )}
    </View>
  );
} 

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: '100%',
    top: -30
  },
  input: {
    height: 52,
    backgroundColor: Colors.white,
    paddingHorizontal: 121,
    borderRadius: 12,
    color: Colors.black,
    fontSize: 16,
    width: '100%',
    borderWidth: 1,
    borderColor: Colors.grey,
    textAlign: 'left'
  },
  eyeIcon: {
    position: 'absolute',
    right: 15,
    top: 15,
    zIndex: 1,
  }
});