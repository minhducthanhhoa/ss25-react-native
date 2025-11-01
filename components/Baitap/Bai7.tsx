import React, { useRef } from 'react';
import { View, StyleSheet, Pressable, Animated, Text } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; 

const Bai7 = () => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.9,
      friction: 5,   
      tension: 100,  
      useNativeDriver: true, 
    }).start();
  };
  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1, 
      friction: 3, 
      tension: 100,
      useNativeDriver: true, 
    }).start();
  };

  const AnimatedIcon = Animated.createAnimatedComponent(MaterialCommunityIcons);
  
  return (
    <View style={styles.container}>
      <Pressable 
        onPress={() => console.log('Button Pressed!')}
        onPressIn={handlePressIn} 
        onPressOut={handlePressOut} 
      >

        <AnimatedIcon 
          name="emoticon-happy" 
          size={80} 
          color="#FFC107" 
          style={{ 
            transform: [{ scale: scaleAnim }] 
          }}
        />
        <Text style={styles.labelText}>Nhấn và giữ!</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  labelText: {
    marginTop: 10,
    fontSize: 16,
    color: '#333',
    textAlign: 'center',
  }
});

export default Bai7;