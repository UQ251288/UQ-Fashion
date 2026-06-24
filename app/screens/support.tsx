import React, { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  time: string;
}

export default function SupportScreen() {
  const colorScheme = useColorScheme();
  const themeColors = Colors[colorScheme ?? 'light'];
  
  const scrollViewRef = useRef<ScrollView>(null);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! Welcome to UQ-Fashion Premium Support. I am your automated shopping assistant.',
      sender: 'bot',
      time: '10:00'
    },
    {
      id: '2',
      text: 'How can I assist you today? You can select one of the quick topics below or type a question.',
      sender: 'bot',
      time: '10:01'
    }
  ]);
  const [inputText, setInputText] = useState('');

  const suggestions = [
    { text: 'Where is my order?', reply: 'To track your order, you can check the "My Orders" section in your Profile, or use our Order Tracking layout. The average delivery time is 2-4 business days.' },
    { text: 'How do I return an item?', reply: 'We offer hassle-free returns within 7 days of delivery. Make sure tags are intact and request a pickup via Profile > Return Request.' },
    { text: 'Are vouchers reusable?', reply: 'Each promo code can only be used once per customer account. Keep an eye on our "Promo Vouchers" tab for new discounts!' },
  ];

  const getCurrentTime = () => {
    const now = new Date();
    return `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  };

  const handleSendMessage = (textToSend: string) => {
    if (textToSend.trim() === '') return;

    const userMsg: Message = {
      id: Math.random().toString(),
      text: textToSend,
      sender: 'user',
      time: getCurrentTime()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    
    // Auto-scroll
    setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);

    // Bot Response after short delay
    setTimeout(() => {
      // Find matching reply in suggestions, or default
      const matched = suggestions.find(s => s.text.toLowerCase() === textToSend.toLowerCase());
      const botReplyText = matched 
        ? matched.reply 
        : 'Thank you for your message! Our human agent will join this chat in about 5-10 minutes to help you further.';

      const botMsg: Message = {
        id: Math.random().toString(),
        text: botReplyText,
        sender: 'bot',
        time: getCurrentTime()
      };

      setMessages(prev => [...prev, botMsg]);
      setTimeout(() => scrollViewRef.current?.scrollToEnd({ animated: true }), 100);
    }, 800);
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: themeColors.background }]}>
      {/* Header */}
      <View style={[styles.header, { borderBottomColor: themeColors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color={themeColors.text} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={[styles.headerTitle, { color: themeColors.text }]}>UQ Concierge</Text>
          <View style={styles.onlineBadge}>
            <View style={styles.greenDot} />
            <Text style={[styles.onlineText, { color: themeColors.icon }]}>Always active</Text>
          </View>
        </View>
        <View style={{ width: 24 }} />
      </View>

      <KeyboardAvoidingView 
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Chat Feed */}
        <ScrollView
          ref={scrollViewRef}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.chatFeed}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
        >
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <View 
                key={msg.id} 
                style={[
                  styles.msgWrapper, 
                  isUser ? { alignSelf: 'flex-end' } : { alignSelf: 'flex-start' }
                ]}
              >
                <View 
                  style={[
                    styles.msgBubble,
                    isUser 
                      ? { backgroundColor: themeColors.tint, borderBottomRightRadius: 2 } 
                      : { backgroundColor: colorScheme === 'dark' ? '#1E1E1E' : '#EAE6DF', borderBottomLeftRadius: 2 }
                  ]}
                >
                  <Text style={[styles.msgText, { color: isUser ? '#FFF' : themeColors.text }]}>
                    {msg.text}
                  </Text>
                </View>
                <Text style={[styles.msgTime, { color: themeColors.icon, alignSelf: isUser ? 'flex-end' : 'flex-start' }]}>
                  {msg.time}
                </Text>
              </View>
            );
          })}
        </ScrollView>

        {/* Suggestion Chips */}
        <View style={styles.suggestionsContainer}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.suggestionsScroll}>
            {suggestions.map((sug, i) => (
              <TouchableOpacity
                key={i}
                onPress={() => handleSendMessage(sug.text)}
                style={[styles.suggestionChip, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}
              >
                <Text style={[styles.suggestionChipText, { color: themeColors.text }]}>{sug.text}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Input Bar */}
        <View style={[styles.inputBar, { backgroundColor: themeColors.card, borderTopColor: themeColors.border }]}>
          <TextInput
            style={[styles.textInput, { color: themeColors.text, backgroundColor: colorScheme === 'dark' ? '#121212' : '#F7F4EF', borderColor: themeColors.border }]}
            placeholder="Type your message..."
            placeholderTextColor={themeColors.icon}
            value={inputText}
            onChangeText={setInputText}
            onSubmitEditing={() => handleSendMessage(inputText)}
          />
          <TouchableOpacity 
            onPress={() => handleSendMessage(inputText)}
            style={[styles.sendBtn, { backgroundColor: themeColors.tint }]}
          >
            <Ionicons name="send" size={16} color="#FFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderBottomWidth: 1,
  },
  backBtn: {
    padding: 4,
  },
  headerTitleContainer: {
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 16.5,
    fontWeight: '800',
  },
  onlineBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 2,
  },
  greenDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#2E8B57',
  },
  onlineText: {
    fontSize: 9.5,
    fontWeight: '600',
  },
  chatFeed: {
    paddingHorizontal: 20,
    paddingVertical: 20,
    gap: 16,
  },
  msgWrapper: {
    maxWidth: '75%',
  },
  msgBubble: {
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  msgText: {
    fontSize: 13,
    lineHeight: 18,
  },
  msgTime: {
    fontSize: 9.5,
    marginTop: 4,
  },
  suggestionsContainer: {
    paddingVertical: 10,
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(0,0,0,0.05)',
  },
  suggestionsScroll: {
    paddingHorizontal: 20,
    gap: 8,
  },
  suggestionChip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    borderWidth: 1,
  },
  suggestionChipText: {
    fontSize: 11.5,
    fontWeight: '600',
  },
  inputBar: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderTopWidth: 1,
    alignItems: 'center',
    gap: 10,
  },
  textInput: {
    flex: 1,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    paddingHorizontal: 15,
    fontSize: 13,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
