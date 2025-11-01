import React, { useRef, useState } from 'react';
import { View, StyleSheet, Pressable, Text, Animated } from 'react-native';

const TOAST_HEIGHT = 60;
const INITIAL_TRANSLATE_Y = -TOAST_HEIGHT * 2; 

const Bai8 = () => {
  const slideAnim = useRef(new Animated.Value(INITIAL_TRANSLATE_Y)).current;
  
  const [isVisible, setIsVisible] = useState(false); 

  const showToast = () => {
    if (isVisible) return; 
    setIsVisible(true);

    const animationSequence = Animated.sequence([
      Animated.spring(slideAnim, {
        toValue: 0, 
        tension: 50,
        friction: 8,
        useNativeDriver: true,
      }),

      Animated.delay(2000),

      Animated.timing(slideAnim, {
        toValue: INITIAL_TRANSLATE_Y, 
        duration: 300,
        useNativeDriver: true,
      }),
    ]);

    animationSequence.start(() => {
      setIsVisible(false);
    });
  };

  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          styles.toast,
          { 
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <Text style={styles.toastText}>
          ✅ Đã hoàn thành tác vụ thành công!
        </Text>
      </Animated.View>

      <Pressable 
        onPress={showToast}
        style={({ pressed }) => [
            styles.button,
            { opacity: pressed || isVisible ? 0.6 : 1.0 } 
        ]}
        disabled={isVisible}
      >
        <Text style={styles.buttonText}>
          Show Toast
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
  },
  toast: {
    position: 'absolute',
    top: 0, 
    width: '90%',
    height: TOAST_HEIGHT,
    alignSelf: 'center',
    backgroundColor: '#333',
    borderRadius: 8,
    padding: 10,
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    zIndex: 10, 
  },
  toastText: {
    color: '#fff',
    fontSize: 16,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#1ABC9C',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 150,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default Bai8;