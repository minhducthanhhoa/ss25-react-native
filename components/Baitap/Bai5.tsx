import React, { useRef, useState } from 'react';
import { View, StyleSheet, Pressable, Text, Animated, Dimensions } from 'react-native';

const SCREEN_HEIGHT = Dimensions.get('window').height;
const MODAL_HEIGHT = 300;
const INITIAL_TRANSLATE_Y = MODAL_HEIGHT; 

const Bai5 = () => {
  const slideAnim = useRef(new Animated.Value(INITIAL_TRANSLATE_Y)).current;
  
  const [isOpen, setIsOpen] = useState(false);

  const toggleModal = (open: boolean) => {
    setIsOpen(open); 

    const toValue = open ? 0 : INITIAL_TRANSLATE_Y; 

    Animated.spring(slideAnim, {
      toValue: toValue,
      tension: 40,    
      friction: 7,     
      useNativeDriver: true, 
    }).start();
  };

  return (
    <View style={styles.container}>
      <Pressable 
        onPress={() => toggleModal(true)}
        style={[styles.button, styles.openButton]}
        disabled={isOpen}
      >
        <Text style={styles.buttonText}>
          Open Modal
        </Text>
      </Pressable>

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
            Modal đã trượt lên thành công!
          </Text>
        
          <Pressable 
            onPress={() => toggleModal(false)}
            style={styles.button}
          >
            <Text style={styles.buttonText}>
              Close Modal
            </Text>
          </Pressable>
        </View>
      </Animated.View>
      
      {isOpen && (
        <Pressable 
            onPress={() => toggleModal(false)} 
            style={styles.overlay} 
        />
      )}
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
  openButton: {
    backgroundColor: '#2ecc71',
  },
  button: {
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#3498db',
    minWidth: 150,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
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
  overlay: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', 
    zIndex: 1, 
  }
});

export default Bai5;