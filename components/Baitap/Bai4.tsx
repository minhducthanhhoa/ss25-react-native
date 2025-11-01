import React, { useRef, useState } from 'react';
import { View, StyleSheet, Pressable, Text, Animated } from 'react-native';

const Bai4 = () => {
  const progressAnim = useRef(new Animated.Value(0)).current;
  
  const [isAnimating, setIsAnimating] = useState(false);

  const startProgress = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    
    progressAnim.setValue(0); 

    Animated.timing(progressAnim, {
      toValue: 100, 
      duration: 3000, 
      useNativeDriver: false, 
    }).start(({ finished }) => {
      if (finished) {
        setIsAnimating(false);
      }
    });
  };

  const widthInterpolate = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'], 
    extrapolate: 'clamp', 
  });

  return (
    <View style={styles.container}>
      <View style={styles.progressBarContainer}>
        <Animated.View 
          style={[
            styles.progressBar,
            { width: widthInterpolate } 
          ]}
        />
      </View>

      <Pressable 
        onPress={startProgress}
        style={({ pressed }) => [
          styles.button,
          { opacity: pressed || isAnimating ? 0.6 : 1.0 } 
        ]}
        disabled={isAnimating}
      >
        <Text style={styles.buttonText}>
          {isAnimating ? 'Đang chạy...' : 'Start Progress'}
        </Text>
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
    padding: 20,
  },
  progressBarContainer: {
    width: '90%',
    height: 20,
    backgroundColor: '#e0e0e0', 
    borderRadius: 10,
    overflow: 'hidden', 
    marginBottom: 40,
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#2ecc71', 
  },
  button: {
    backgroundColor: '#3498db',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  }
});

export default Bai4;