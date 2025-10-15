// src/screens/MessagesScreen.tsx

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  TextInput,
  Animated,
  Alert,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const MessagesScreen: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Unread'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      id: '1',
      title: 'Urgent: ER Physician Needed',
      sender: 'Dr. Amelia Carter',
      preview: 'Thank you for considering my application for the ER Physician position...',
      time: '2m ago',
      unread: true,
    },
    {
      id: '2',
      title: 'Application for Pediatrician',
      sender: 'Dr. Ethan Bennett',
      preview: 'I am writing to express my interest in the Pediatrician role...',
      time: '1h ago',
      unread: true,
    },
    {
      id: '3',
      title: 'Cardiology Position Interview',
      sender: 'Dr. Olivia Hayes',
      preview: 'I would like to schedule an interview for next week...',
      time: '3h ago',
      unread: false,
    },
    {
      id: '4',
      title: 'Documents Submitted',
      sender: 'Dr. Noah Thompson',
      preview: 'All required documents have been submitted for review...',
      time: '1d ago',
      unread: false,
    },
    {
      id: '5',
      title: 'Credential Verification',
      sender: 'Dr. Sophia Clark',
      preview: 'Please find the attached credentials for verification...',
      time: '2d ago',
      unread: false,
    },
  ]);

  const filteredMessages = activeFilter === 'Unread' 
    ? messages.filter(msg => msg.unread)
    : messages.filter(msg => 
        msg.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.sender.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.preview.toLowerCase().includes(searchQuery.toLowerCase())
      );

  const handleMessagePress = (messageId: string, messageTitle: string) => {
    // Mark as read when pressed
    setMessages(prev => prev.map(msg =>
      msg.id === messageId ? { ...msg, unread: false } : msg
    ));
    Alert.alert('Message', `Opening: ${messageTitle}`);
  };

  const handleNewMessage = () => {
    Alert.alert('New Message', 'Compose new message feature would open here');
  };

  const markAllAsRead = () => {
    setMessages(prev => prev.map(msg => ({ ...msg, unread: false })));
    Alert.alert('Success', 'All messages marked as read');
  };

  const getUnreadCount = () => messages.filter(msg => msg.unread).length;

  const MessageCard = ({ message }: any) => {
    const scaleAnim = new Animated.Value(1);

    const handlePressIn = () => {
      Animated.spring(scaleAnim, {
        toValue: 0.98,
        useNativeDriver: true,
      }).start();
    };

    const handlePressOut = () => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
      }).start();
    };

    return (
      <TouchableOpacity
        activeOpacity={0.9}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={() => handleMessagePress(message.id, message.title)}
      >
        <Animated.View style={[styles.messageCard, { transform: [{ scale: scaleAnim }] }]}>
          <LinearGradient
            colors={['#1E40AF', '#1E3A8A']}
            style={styles.messageAvatar}
          >
            <Ionicons name="person" size={24} color="#FFF" />
          </LinearGradient>

          <View style={styles.messageContent}>
            <View style={styles.messageHeader}>
              <View style={styles.messageTitleContainer}>
                <Text 
                  style={[styles.messageTitle, message.unread && styles.unreadTitle]}
                  numberOfLines={1}
                >
                  {message.title}
                </Text>
                {message.unread && <View style={styles.unreadDot} />}
              </View>
              <Text style={styles.messageTime}>{message.time}</Text>
            </View>

            <Text style={styles.messageSender}>{message.sender}</Text>
            
            <Text style={styles.messagePreview} numberOfLines={1}>
              {message.preview}
            </Text>
          </View>

          <Ionicons name="chevron-forward" size={18} color="#CBD5E1" />
        </Animated.View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Messages</Text>
          <Text style={styles.headerSubtitle}>
            {getUnreadCount()} unread {getUnreadCount() === 1 ? 'message' : 'messages'}
          </Text>
        </View>
        <View style={styles.headerActions}>
          {getUnreadCount() > 0 && (
            <TouchableOpacity style={styles.markReadButton} onPress={markAllAsRead}>
              <Text style={styles.markReadText}>Mark all read</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity style={styles.newMessageButton} onPress={handleNewMessage}>
            <Ionicons name="add" size={24} color="#1E40AF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color="#94A3B8" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search messages, senders..."
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity 
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
            >
              <Ionicons name="close-circle" size={18} color="#94A3B8" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterTab, activeFilter === 'All' && styles.activeFilterTab]}
          onPress={() => setActiveFilter('All')}
        >
          <Text style={[styles.filterTabText, activeFilter === 'All' && styles.activeFilterTabText]}>
            All Messages
          </Text>
          <View style={styles.filterCount}>
            <Text style={styles.filterCountText}>{messages.length}</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterTab, activeFilter === 'Unread' && styles.activeFilterTab]}
          onPress={() => setActiveFilter('Unread')}
        >
          <Text style={[styles.filterTabText, activeFilter === 'Unread' && styles.activeFilterTabText]}>
            Unread
          </Text>
          {getUnreadCount() > 0 && (
            <View style={styles.filterCount}>
              <Text style={styles.filterCountText}>{getUnreadCount()}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* Messages List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredMessages.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="chatbubble-ellipses-outline" size={64} color="#CBD5E1" />
            <Text style={styles.emptyStateTitle}>
              {activeFilter === 'Unread' ? 'No unread messages' : 'No messages found'}
            </Text>
            <Text style={styles.emptyStateText}>
              {searchQuery ? 'Try adjusting your search terms' : 
               activeFilter === 'Unread' ? 'All messages have been read' : 'Your messages will appear here'}
            </Text>
          </View>
        ) : (
          filteredMessages.map((message) => (
            <MessageCard key={message.id} message={message} />
          ))
        )}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 2,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  markReadButton: {
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  markReadText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#475569',
  },
  newMessageButton: {
    padding: 6,
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 44,
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1E293B',
    fontWeight: '500',
  },
  clearButton: {
    padding: 2,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    gap: 12,
  },
  filterTab: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#F1F5F9',
    gap: 6,
  },
  activeFilterTab: {
    backgroundColor: '#EFF6FF',
    borderColor: '#1E40AF',
  },
  filterTabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  activeFilterTabText: {
    color: '#1E40AF',
  },
  filterCount: {
    backgroundColor: '#1E40AF',
    borderRadius: 8,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  filterCountText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  messageCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  messageAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
    shadowColor: '#1E40AF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  messageContent: {
    flex: 1,
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  messageTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  messageTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748B',
    flex: 1,
  },
  unreadTitle: {
    fontWeight: '700',
    color: '#0F172A',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#1E40AF',
    marginLeft: 6,
  },
  messageSender: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E40AF',
    marginBottom: 4,
  },
  messagePreview: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 2,
  },
  messageTime: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
  },
  emptyStateTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#64748B',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyStateText: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
  },
});

export default MessagesScreen;