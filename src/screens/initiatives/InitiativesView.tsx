import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  FlatList,
  Button,
  StyleSheet,
} from 'react-native';
import AppText from '../../components/common/appText/AppText';

export default function ChatScreen() {
  const ws = useRef<WebSocket | null>(null);
  const [message, setMessage] = useState('');
  const [chatMessages, setChatMessages] = useState<string[]>([]);
  const [connectedStatus, setConnectedStatus] = useState<string>('');

  useEffect(() => {
    ws.current = new WebSocket('ws://192.168.50.77:8080'); // your server IP

    ws.current.onopen = () => {
      setConnectedStatus('connected');
      console.log('Connected to WebSocket server');
    };

    ws.current.onmessage = async message => {
      let msg = message.data;

      console.log('Received:', msg);

      setChatMessages(prev => [...prev, msg]); // Save plain text
    };

    ws.current.onerror = err => {
      setConnectedStatus('error');
      console.log('WebSocket Error:', err);
    };

    ws.current.onclose = () => {
      setConnectedStatus('closed');
      console.log('WebSocket closed');
    };

    return () => ws.current?.close();
  }, []);

  const sendMessage = () => {
    if (!message.trim()) return;

    ws.current?.send(message); // Send plain text
    setMessage('');
  };

  const renderItem = ({ item }: { item: string }) => (
    <View style={styles.chatBubble}>
      <Text style={styles.text}>{item}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={chatMessages}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
      />

      <AppText>{connectedStatus}</AppText>
      <View style={styles.inputContainer}>
        <TextInput
          value={message}
          onChangeText={setMessage}
          placeholder="Type a message"
          style={styles.input}
        />
        <Button title="Send" onPress={sendMessage} />
      </View>
    </View>
  );
  
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10, backgroundColor: '#fff' },

  chatBubble: {
    padding: 10,
    backgroundColor: '#e0e0e0',
    marginVertical: 4,
    borderRadius: 10,
    alignSelf: 'flex-start',
    maxWidth: '80%',
  },

  text: {
    fontSize: 16,
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderTopWidth: 1,
    paddingTop: 10,
    borderColor: '#ccc',
  },

  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 8,
    borderRadius: 8,
    marginRight: 10,
  },
});
