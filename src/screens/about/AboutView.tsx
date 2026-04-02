import React, { useEffect, useRef } from 'react';
import {
  Animated,
  FlatList,
  KeyboardAvoidingView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { palette } from '../../shared/theme';
import AppText from '../../components/common/appText/AppText';
import { GoogleGenAI } from '@google/genai';
import Icon from 'react-native-vector-icons/Feather';
import Markdown from 'react-native-markdown-display';

export type Message = {
  id: string;
  role: 'user' | 'ai';
  text: string;
};
const AboutView: React.FC = () => {
  const [promptText, setPromptText] = React.useState('');
  const [messages, setMessages] = React.useState<Message[]>([]);

  const listRef = useRef<FlatList>(null);

  useEffect(() => {
    listRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  //AIzaSyDFUEKvGKz_geJOTcWiiAKnE2lVXCW4Zfk (Nirala p)
  //AIzaSyAfuMlIVpEuxCgZyBHJ9nKMkfGs5RBuo8Y (Nirala p FOR ECOM)
  const GEMINI_API_KEY = 'AIzaSyAfuMlIVpEuxCgZyBHJ9nKMkfGs5RBuo8Y';
  const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });

  async function generateContent(promptText: string) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: promptText,
      });
      return response.text;
    } catch (error) {
      console.error('Error generating content:', error);
      return null;
    }
  }

  const handleGenerateContentFromAI = async (promptText: string) => {
    if (!promptText) {
      return;
    }
    try {
      const userMsg: Message = {
        id: Date.now().toString(),
        role: 'user',
        text: promptText,
      };
      setMessages(prev => [...prev, userMsg]);
      setPromptText('');
      const geminiResponse = await generateContent(promptText);
      const aiMsg: Message = {
        id: Date.now().toString() + '-ai',
        role: 'ai',
        text: geminiResponse ?? '',
      };
      setMessages(prev => [...prev, aiMsg]);
    } catch (error) {
      console.error('Error generating content:', error);
    }
  };

  const colorAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(colorAnim, {
          toValue: 1,
          duration: 1200,
          useNativeDriver: false,
        }),
        Animated.timing(colorAnim, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: false,
        }),
      ]),
    ).start();
  }, []);

  const textColor = colorAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['#ff4d4d', '#4d79ff'],
  });

  const UserBubble = ({ text }: { text: string }) => (
    <View style={styles.userBubble}>
      <AppText style={{ color: '#fff' }}>{text}</AppText>
    </View>
  );

  const AiBubble = ({ text }: { text: string }) => (
    <View style={styles.aiBubble}>
      <Markdown>{text}</Markdown>
    </View>
  );

  return (
    <View style={styles.container}>
      <Animated.Text
        style={[
          { color: textColor },
          { fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
        ]}
      >
        {'AI Support – Gemini'}
      </Animated.Text>
      <FlatList
        ref={listRef}
        data={messages}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item }) =>
          item.role === 'user' ? (
            <UserBubble text={item.text} />
          ) : (
            <AiBubble text={item.text} />
          )
        }
      />

      <KeyboardAvoidingView style={styles.inputContainer}>
        <TextInput
          placeholder="Enter your prompt"
          value={promptText}
          onChangeText={setPromptText}
          style={styles.input}
          placeholderTextColor={palette.text}
          multiline={true}
          numberOfLines={4}
        />
        <TouchableOpacity
          activeOpacity={0.5}
          onPress={() => {
            handleGenerateContentFromAI(promptText);
          }}
          style={styles.button}
        >
          <Icon name={'arrow-up'} color={palette.background} size={30} />
        </TouchableOpacity>
      </KeyboardAvoidingView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: palette.background,
    paddingHorizontal: 15,
  },
  input: {
    width: '85%',
    borderColor: palette.textMuted,
    borderWidth: 1,
    paddingHorizontal: 10,
    borderRadius: 8,
    maxHeight: 100,
  },
  scrollContainer: {
    flexGrow: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    borderBottomColor: palette.textMuted,
    paddingVertical: 8,
    width: '100%',
  },
  button: {
    backgroundColor: palette.primaryGreen,
    padding: 10,
    borderRadius: 30,
    alignSelf: 'center',
  },
  userBubble: {
    backgroundColor: palette.primaryGreen,
    padding: 12,
    borderRadius: 14,
    alignSelf: 'flex-end',
    marginBottom: 8,
    maxWidth: '80%',
  },

  aiBubble: {
    backgroundColor: '#f2f2f2',
    padding: 12,
    borderRadius: 14,
    alignSelf: 'flex-start',
    marginBottom: 8,
    maxWidth: '80%',
  },
});

export default React.memo(AboutView);
