import {Text, Button, View, Alert, StyleSheet, TouchableOpacity} from 'react-native'
export function Dhave() {
    return (
        <View style={style.tex}>
          <Text style={{color: 'black'}}>Dont't have an account?</Text>
          <Text style={style.two}>              Sing up</Text>
        </View>
    )
}
const style = StyleSheet.create({
    tex: {
        top: 130
    },
    two: {
        color: 'blue',
        justifyContent: 'center',
        alignContent: 'center'
    }
})
