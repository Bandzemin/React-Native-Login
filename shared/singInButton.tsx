import {Text, Button, View, Alert, StyleSheet, TouchableOpacity} from 'react-native'
export function SingInButton() {
  return (
    <TouchableOpacity style={style.click} onPress={() => Alert.alert('You successful Sing In!')}>
      <Text style={{color: 'white'}}>Sing In</Text>
    </TouchableOpacity>
  )
}

const style = StyleSheet.create({
    click: {
        backgroundColor: 'blue',
        height: 50,
        width: 430,
        top: 90,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center'
    }
})
