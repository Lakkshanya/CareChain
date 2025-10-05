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
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const MessagesScreen: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'All' | 'Unread'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const messages = [
    {
      id: '1',
      title: 'Urgent: ER Physician Needed',
      sender: 'Dr. Amelia Carter',
      preview: 'Thank you for considering my application...',
      time: '2m ago',
      unread: true,
      color: ['#F59E0B', '#D97706'],
    },
    {
      id: '2',
      title: 'Application for Pediatrician',
      sender: 'Dr. Ethan Bennett',
      preview: 'I am writing to express my interest...',
      time: '1h ago',
      unread: true,
      color: ['#8B5CF6', '#7C3AED'],
    },
    {
      id: '3',
      title: 'New Message: Cardiology Position',
      sender: 'Dr. Olivia Hayes',
      preview: 'I would like to schedule an interview...',
      time: '3h ago',
      unread: false,
      color: ['#06B6D4', '#0891B2'],
    },
    {
      id: '4',
      title: 'Document Received',
      sender: 'Dr. Noah Thompson',
      preview: 'All required documents have been submitted...',
      time: '1d ago',
      unread: false,
      color: ['#10B981', '#059669'],
    },
    {
      id: '5',
      title: 'Image Shared',
      sender: 'Dr. Sophia Clark',
      preview: 'Please find the attached credentials...',
      time: '2d ago',
      unread: false,
      color: ['#EC4899', '#DB2777'],
    },
  ];

  const filteredMessages = activeFilter === 'Unread' 
    ? messages.filter(msg => msg.unread)
    : messages;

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
      >
        <Animated.View style={[styles.messageCard, { transform: [{ scale: scaleAnim }] }]}>
          <LinearGradient
            colors={message.color}
            style={styles.messageAvatar}
          >
            <Ionicons name="person" size={28} color="#FFF" />
          </LinearGradient>

          <View style={styles.messageContent}>
            <View style={styles.messageHeader}>
              <Text 
                style={[styles.messageTitle, message.unread && styles.unreadTitle]}
                numberOfLines={1}
              >
                {message.title}
              </Text>
              {message.unread && <View style={styles.unreadDot} />}
            </View>

            <Text style={styles.messageSender}>{message.sender}</Text>
            
            <Text style={styles.messagePreview} numberOfLines={1}>
              {message.preview}
            </Text>

            <Text style={styles.messageTime}>{message.time}</Text>
          </View>

          <Ionicons name="chevron-forward" size={20} color="#CBD5E1" />
        </Animated.View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity style={styles.newMessageButton}>
          <Ionicons name="add" size={28} color="#0EA5E9" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={20} color="#94A3B8" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search messages"
            placeholderTextColor="#94A3B8"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <TouchableOpacity
          style={[styles.filterTab, activeFilter === 'All' && styles.activeFilterTab]}
          onPress={() => setActiveFilter('All')}
        >
          <Text style={[styles.filterTabText, activeFilter === 'All' && styles.activeFilterTabText]}>
            All
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.filterTab, activeFilter === 'Unread' && styles.activeFilterTab]}
          onPress={() => setActiveFilter('Unread')}
        >
          <Text style={[styles.filterTabText, activeFilter === 'Unread' && styles.activeFilterTabText]}>
            Unread
          </Text>
        </TouchableOpacity>
      </View>

      {/* Messages List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredMessages.map((message) => (
          <MessageCard key={message.id} message={message} />
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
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
    borderBottomColor: '#E2E8F0',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  newMessageButton: {
    padding: 4,
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F5F9',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#1E293B',
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    gap: 12,
  },
  filterTab: {
    paddingHorizontal: 24,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F8FAFC',
  },
  activeFilterTab: {
    backgroundColor: '#DBEAFE',
  },
  filterTabText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#94A3B8',
  },
  activeFilterTabText: {
    color: '#0284C7',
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
    elevation: 2,
  },
  messageAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  messageContent: {
    flex: 1,
  },
  messageHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  messageTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1E293B',
    flex: 1,
    marginRight: 8,
  },
  unreadTitle: {
    fontWeight: '700',
    color: '#0F172A',
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#0EA5E9',
  },
  messageSender: {
    fontSize: 14,
    fontWeight: '500',
    color: '#64748B',
    marginBottom: 4,
  },
  messagePreview: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 6,
  },
  messageTime: {
    fontSize: 12,
    color: '#CBD5E1',
  },
});

export default MessagesScreen;