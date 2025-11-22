import React, { useState } from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { Colors } from './tokens';

export function Cheked() {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <TouchableOpacity style={styles.container} onPress={() => setIsChecked(!isChecked)}>
      <View style={[styles.checkbox, isChecked && styles.checkboxChecked]}>
        {isChecked && <Text style={styles.checkmark}>✓</Text>}
      </View>
      <Text style={styles.text}>Remember me</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 290,
    top: -190,
  },
  checkbox: {
    width: 17,
    height: 17,
    borderWidth: 2,
    borderColor: Colors.black,
    marginRight: 7,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 2,
  },
  checkboxChecked: {
    backgroundColor: Colors.primary,
    
  },
  checkmark: {
    color: Colors.black,
    fontSize: 14,
    fontWeight: 'bold',
  },
  text: {
    fontSize: 16,
    color: Colors.black,
  },
});