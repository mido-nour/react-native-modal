import { Text, View, Pressable, Modal } from 'react-native';
import React, { useState } from 'react';

export default function App() {
  
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <View
      style={{
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
     
      <Pressable onPress={openModal}>
        <Text>Show modal message</Text>
      </Pressable>

      
      <Modal
        visible={modalOpen}
        transparent={true}
        animationType="none"
        onRequestClose={closeModal}
      >
        
        <View
          style={{
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0,0,0,0.3)',
          }}
        >
          
          <View
            style={{
              width: '80%',
              backgroundColor: 'white',
              padding: 20,
              borderRadius: 10,
              alignItems: 'center',
            }}
          >
            <Text style={{ marginBottom: 20 }}>
              This is modal...
            </Text>
            <Pressable onPress={closeModal}>
              <Text>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </View>
  );
}
