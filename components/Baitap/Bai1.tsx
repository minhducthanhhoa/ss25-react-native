import React, { useRef } from 'react';
import { View, StyleSheet, Pressable, Animated } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons'; 

const LIKE_COLOR = '#FF0000';

const Bai1 = () => {
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePress = () => {
    scaleAnim.setValue(1); 

    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.3,
        duration: 150, 
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150, 
        useNativeDriver: true,
      }),
    ]).start(); 
  };

  const AnimatedIcon = Animated.createAnimatedComponent(MaterialCommunityIcons);

  return (
    <View style={styles.container}>
      <Pressable 
        onPress={handlePress}
        style={({ pressed }) => [
          { opacity: pressed ? 0.8 : 1.0 }
        ]}
      >
        <AnimatedIcon 
          name="heart" 
          size={50} 
          color={LIKE_COLOR} 
          style={{ transform: [{ scale: scaleAnim }] }}
        />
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
});

export default Bai1;