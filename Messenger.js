import React from 'react';
import Messenger from './Messenger';
import { View, Text, StyleSheet } from 'react-native';

const Messenger = () => {
  const [ngan,setNgan] =useState("Enter Name: ");
  return (
    <View style={styles.container}>
      <Text>
        
      </Text>
      
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default Messenger;