import React, { useState } from 'react';
import { View, Button,Text, StyleSheet } from 'react-native';

export default function ColorChangerApp() {
  const [bgColor, setBgColor] = useState("white");

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
          <Text style={styles.title}>Color Changer App</Text>
      <Button title="LightGreen" onPress={() => setBgColor('lightgreen')} />
      <View style={{ height: 10 }} />  
      <Button title="Light Blue" onPress={() => setBgColor('lightblue')} />
      <View style={{ height: 10 }} /> 
      <Button title="Yellow" onPress={() => setBgColor('yellow')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',   
    padding: 20,
  },
  title: { fontSize: 24, marginBottom: 20 },
});