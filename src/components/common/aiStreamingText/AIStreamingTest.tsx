import React, { useEffect, useRef, useState } from 'react';
import { Text, Linking, ScrollView } from 'react-native';
import Markdown from 'react-native-markdown-display';

type Props = {
  text: string;
  chunkSize?: number;
  speed?: number;
  style?: any;
};

const AIStreamingText: React.FC<Props> = ({
  text,
  chunkSize = 3,
  speed = 30,
  style = {},
}) => {
  const [displayed, setDisplayed] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  // Streaming animation
  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      setDisplayed(prev => {
        const next = prev + text.slice(index, index + chunkSize);
        return next;
      });

      index += chunkSize;
      if (index >= text.length) clearInterval(interval);

      // Auto scroll
      setTimeout(() => {
        scrollRef.current?.scrollToEnd({ animated: true });
      }, 10);
    }, speed);

    return () => clearInterval(interval);
  }, [text]);

  // Parse formatting: bold, italic, underline, links
  const parseText = (input: string) => {
    const regex =
      /(https?:\/\/[^\s]+)|(\*\*\*([^*]+)\*\*\*)|(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|("([^"]+)")/g;

    const output: any[] = [];
    let lastIndex = 0;
    let match;

    while ((match = regex.exec(input)) !== null) {
      // Add normal text before match
      if (match.index > lastIndex) {
        output.push({
          text: input.slice(lastIndex, match.index),
          type: 'normal',
        });
      }

      if (match[1]) {
        // URL link
        output.push({ text: match[1], type: 'link' });
      } else if (match[3]) {
        // Bold + italic ***text***
        output.push({ text: match[3], type: 'boldItalic' });
      } else if (match[5]) {
        // Bold **text**
        output.push({ text: match[5], type: 'bold' });
      } else if (match[7]) {
        // Italic *text*
        output.push({ text: match[7], type: 'italic' });
      } else if (match[9]) {
        // Underline "text"
        output.push({ text: match[9], type: 'underline' });
      }

      lastIndex = regex.lastIndex;
    }

    // Remaining text
    if (lastIndex < input.length) {
      output.push({ text: input.slice(lastIndex), type: 'normal' });
    }

    return output;
  };

  const formattedParts = parseText(displayed);

  return (
    <ScrollView ref={scrollRef} style={{ maxHeight: '90%' }}>
      <Markdown>
            {text}
          </Markdown>
      {/* <Text style={style}>
        {formattedParts.map((part, i) => {
          switch (part.type) {
            case 'boldItalic':
              return (
                <Text
                  key={i}
                  style={{ fontWeight: 'bold', fontStyle: 'italic' }}
                >
                  {part.text}
                </Text>
              );

            case 'bold':
              return (
                <Text key={i} style={{ fontWeight: 'bold' }}>
                  {part.text}
                </Text>
              );

            case 'italic':
              return (
                <Text key={i} style={{ fontStyle: 'italic' }}>
                  {part.text}
                </Text>
              );

            case 'underline':
              return (
                <Text key={i} style={{ textDecorationLine: 'underline' }}>
                  {part.text}
                </Text>
              );

            case 'link':
              return (
                <Text
                  key={i}
                  style={{ color: 'blue', textDecorationLine: 'underline' }}
                  onPress={() => Linking.openURL(part.text)}
                >
                  {part.text}
                </Text>
              );

            default:
              return <Text key={i}>{part.text}</Text>;
          }
        })}
      </Text> */}
    </ScrollView>
  );
};

export default AIStreamingText;
