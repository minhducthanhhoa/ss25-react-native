import React, { useRef, useState } from 'react';
import { View, StyleSheet, Pressable, Text, Animated } from 'react-native';

const TARGET_WIDTH = 250;
const INITIAL_WIDTH = 100;
const ANIMATION_DURATION = 1000; 

const Bai2 = () => {
  const widthAnim = useRef(new Animated.Value(INITIAL_WIDTH)).current;
  
  const [isExpanded, setIsExpanded] = useState(false);

  const handleToggleWidth = () => {
    const toValue = isExpanded ? INITIAL_WIDTH : TARGET_WIDTH;

    Animated.timing(widthAnim, {
      toValue: toValue,
      duration: ANIMATION_DURATION,
      useNativeDriver: false, 
    }).start(() => {
      setIsExpanded(!isExpanded);
    });
  };

  return (
    <View style={styles.container}>
      <Animated.View 
        style={[
          styles.animatedBox, 
          { width: widthAnim } 
        ]} 
      />

      <Pressable 
        onPress={handleToggleWidth}
        style={styles.button}
      >
        <Text style={styles.buttonText}>
          Toggle Width ({isExpanded ? 'Về 100' : 'Lên 250'})
        </Text>
      </Pressable>

      <Text style={styles.note}>
        *Lưu ý: useNativeDriver phải là FALSE vì width là thuộc tính layout.
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  animatedBox: {
    height: 100,
    backgroundColor: 'teal', 
    marginBottom: 40,
    borderRadius: 8,
  },
  button: {
    backgroundColor: '#3498db',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  note: {
    marginTop: 20,
    fontSize: 12,
    color: '#c0392b', 
    textAlign: 'center',
  }
});

export default Bai2;