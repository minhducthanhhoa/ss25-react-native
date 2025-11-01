import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; 

const AnimatedIcon = Animated.createAnimatedComponent(MaterialCommunityIcons);

const Bai3 = () => {
  const spinValue = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const rotationAnimation = Animated.loop(
      Animated.timing(spinValue, {
        toValue: 1, 
        duration: 1500, 
        easing: Easing.linear, 
        useNativeDriver: true, 
      })
    );

    rotationAnimation.start();
    return () => rotationAnimation.stop();
  }, [spinValue]);

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <AnimatedIcon 
        name="loading" 
        size={60} 
        color="#00B0FF" 
        style={{ transform: [{ rotate: spin }] }}
      />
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
});

export default Bai3;