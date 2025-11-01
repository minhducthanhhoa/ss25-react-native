import React, { useRef, useState } from 'react';
import { View, StyleSheet, Pressable, Text, Animated } from 'react-native';

const MODAL_HEIGHT = 300;
const INITIAL_TRANSLATE_Y = MODAL_HEIGHT; 

const Bai6 = () => {
  const slideAnim = useRef(new Animated.Value(INITIAL_TRANSLATE_Y)).current;
  
  const opacityAnim = useRef(new Animated.Value(0)).current; 

  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = (open: boolean) => {
    setIsOpen(open);

    const slideToValue = open ? 0 : INITIAL_TRANSLATE_Y; 
    const opacityToValue = open ? 1 : 0; 

    Animated.parallel([
      Animated.spring(slideAnim, {
        toValue: slideToValue,
        tension: 40,
        friction: 7,
        useNativeDriver: true, 
      }),
      Animated.timing(opacityAnim, {
        toValue: opacityToValue,
        duration: 300, 
        useNativeDriver: true, 
      }),
    ]).start();
  };

  return (
    <View style={styles.container}>
      <Pressable 
        onPress={() => toggleModal(true)}
        style={[styles.buttonBase, styles.openButton]}
        disabled={isOpen}
      >
        <Text style={styles.buttonText}>
          Open Modal
        </Text>
      </Pressable>

      <Animated.View 
          pointerEvents={isOpen ? 'auto' : 'none'} 
          style={[
            styles.overlay,
            { opacity: opacityAnim }
          ]}
      >
        <Pressable 
            style={StyleSheet.absoluteFill} 
            onPress={() => toggleModal(false)} 
        />
      </Animated.View>
    
      <Animated.View 
        style={[
          styles.modal,
          { 
            transform: [{ translateY: slideAnim }]
          }
        ]}
      >
        <View style={styles.modalContent}>
          <Text style={styles.modalText}>
            Modal đã trượt lên cùng Overlay!
          </Text>
          
          <Pressable 
            onPress={() => toggleModal(false)}
            style={[styles.buttonBase, styles.closeButton]}
          >
            <Text style={styles.buttonText}>
              Close Modal
            </Text>
          </Pressable>
        </View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  buttonBase: {
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    minWidth: 150,
    alignItems: 'center',
  },
  openButton: {
    backgroundColor: '#2ecc71', 
  },
  closeButton: {
    backgroundColor: '#3498db',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1,
  },
  modal: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: MODAL_HEIGHT,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    zIndex: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 10,
  },
  modalContent: {
    flex: 1,
    padding: 20,
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  modalText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default Bai6;