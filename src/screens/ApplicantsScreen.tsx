// src/screens/ApplicantsScreen.tsx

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

const ApplicantsScreen: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'Applied' | 'Under Review' | 'Invited' | 'Hired'>('Applied');
  const [searchQuery, setSearchQuery] = useState('');
  const [applicants, setApplicants] = useState([
    { 
      id: '1', 
      name: 'Dr. Sophia Bennett', 
      rating: 4.8, 
      experience: 5, 
      role: 'ICU Nurse',
      status: 'Applied',
      invited: false,
      interviewed: false
    },
    { 
      id: '2', 
      name: 'Dr. Liam Carter', 
      rating: 4.5, 
      experience: 3, 
      role: 'ICU Nurse',
      status: 'Applied',
      invited: false,
      interviewed: false
    },
    { 
      id: '3', 
      name: 'Dr. Ava Thompson', 
      rating: 4.9, 
      experience: 6, 
      role: 'ICU Nurse',
      status: 'Applied',
      invited: false,
      interviewed: false
    },
  ]);

  const filteredApplicants = applicants.filter(applicant => 
    applicant.status === activeTab && 
    applicant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleInvite = (applicantId: string, applicantName: string) => {
    setApplicants(prev => prev.map(applicant => 
      applicant.id === applicantId 
        ? { ...applicant, invited: true, status: 'Invited' as any }
        : applicant
    ));
    Alert.alert('Invitation Sent', `Interview invitation sent to ${applicantName}`);
  };

  const handleScheduleInterview = (applicantId: string, applicantName: string) => {
    setApplicants(prev => prev.map(applicant => 
      applicant.id === applicantId 
        ? { ...applicant, interviewed: true }
        : applicant
    ));
    Alert.alert('Interview Scheduled', `Interview scheduled with ${applicantName}`);
  };

  const handleViewProfile = (applicantName: string) => {
    Alert.alert('Profile', `Viewing profile of ${applicantName}`);
  };

  const ApplicantCard = ({ applicant }: any) => {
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
      <Animated.View style={[styles.applicantCard, { transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.applicantHeader}>
          <View style={styles.avatarContainer}>
            <LinearGradient
              colors={['#1E40AF', '#1E3A8A']}
              style={styles.avatar}
            >
              <Ionicons name="person" size={32} color="#FFF" />
            </LinearGradient>
          </View>

          <View style={styles.applicantInfo}>
            <Text style={styles.applicantName}>{applicant.name}</Text>
            <View style={styles.applicantDetails}>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={14} color="#F59E0B" />
                <Text style={styles.ratingText}>{applicant.rating}</Text>
              </View>
              <Text style={styles.experienceText}>· {applicant.experience} years</Text>
            </View>
            <Text style={styles.roleText}>{applicant.role}</Text>
            
            {/* Status Badge */}
            <View style={[
              styles.statusBadge,
              applicant.status === 'Hired' && styles.hiredBadge,
              applicant.status === 'Invited' && styles.invitedBadge,
              applicant.status === 'Under Review' && styles.reviewBadge
            ]}>
              <Text style={styles.statusBadgeText}>
                {applicant.status}
              </Text>
            </View>
          </View>

          <TouchableOpacity 
            style={styles.viewProfileButton}
            onPress={() => handleViewProfile(applicant.name)}
          >
            <Text style={styles.viewProfileText}>View Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.applicantActions}>
          {applicant.status === 'Applied' && (
            <>
              <TouchableOpacity
                activeOpacity={0.8}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                onPress={() => handleInvite(applicant.id, applicant.name)}
                style={styles.actionButtonWrapper}
              >
                <LinearGradient
                  colors={['#1E40AF', '#1E3A8A', '#1E293B']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.inviteButton}
                >
                  <Text style={styles.inviteButtonText}>Invite</Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity 
                style={styles.scheduleButton}
                onPress={() => handleScheduleInterview(applicant.id, applicant.name)}
              >
                <Text style={styles.scheduleButtonText}>Schedule Interview</Text>
              </TouchableOpacity>
            </>
          )}

          {applicant.status === 'Invited' && (
            <TouchableOpacity 
              style={styles.scheduleButtonFull}
              onPress={() => handleScheduleInterview(applicant.id, applicant.name)}
            >
              <Text style={styles.scheduleButtonText}>Schedule Interview</Text>
            </TouchableOpacity>
          )}

          {applicant.status === 'Hired' && (
            <View style={styles.hiredContainer}>
              <Ionicons name="checkmark-circle" size={20} color="#10B981" />
              <Text style={styles.hiredText}>Successfully Hired</Text>
            </View>
          )}
        </View>
      </Animated.View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Applicants</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Search Bar - Reduced Height */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color="#94A3B8" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search applicants..."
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

      {/* Tabs - More Compact */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.tabsContainer}
        contentContainerStyle={styles.tabsContent}
      >
        {['Applied', 'Under Review', 'Invited', 'Hired'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.tab, activeTab === tab && styles.activeTab]}
            onPress={() => setActiveTab(tab as any)}
          >
            <Text style={[styles.tabText, activeTab === tab && styles.activeTabText]}>
              {tab}
            </Text>
            {applicants.filter(app => app.status === tab).length > 0 && (
              <View style={styles.tabBadge}>
                <Text style={styles.tabBadgeText}>
                  {applicants.filter(app => app.status === tab).length}
                </Text>
              </View>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Applicants List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredApplicants.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="people-outline" size={64} color="#CBD5E1" />
            <Text style={styles.emptyStateTitle}>No applicants found</Text>
            <Text style={styles.emptyStateText}>
              {searchQuery ? 'Try adjusting your search terms' : `No applicants in ${activeTab}`}
            </Text>
          </View>
        ) : (
          filteredApplicants.map((applicant) => (
            <ApplicantCard key={applicant.id} applicant={applicant} />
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
    paddingBottom: 12, // Reduced from 16
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  searchContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12, // Reduced from 20
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 12, // Reduced from 16
    paddingHorizontal: 14, // Reduced from 16
    height: 44, // Reduced from 52
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  searchIcon: {
    marginRight: 10, // Reduced from 12
  },
  searchInput: {
    flex: 1,
    fontSize: 15, // Reduced from 16
    color: '#1E293B',
    fontWeight: '500',
  },
  clearButton: {
    padding: 2, // Reduced from 4
  },
  filterButton: {
    padding: 4,
  },
  tabsContainer: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    maxHeight: 52, // Added max height
  },
  tabsContent: {
    paddingHorizontal: 20,
    paddingVertical: 8, // Reduced from 12
  },
  tab: {
    paddingHorizontal: 14, // Reduced from 16
    paddingVertical: 6, // Reduced from 8
    marginRight: 6, // Reduced from 8
    borderRadius: 6, // Reduced from 8
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4, // Reduced from 6
    minHeight: 32, // Added min height
  },
  activeTab: {
    backgroundColor: '#EFF6FF',
  },
  tabText: {
    fontSize: 13, // Reduced from 14
    fontWeight: '600',
    color: '#94A3B8',
  },
  activeTabText: {
    color: '#1E40AF',
    fontWeight: '700',
  },
  tabBadge: {
    backgroundColor: '#1E40AF',
    borderRadius: 6, // Reduced from 8
    minWidth: 16, // Reduced from 18
    height: 16, // Reduced from 18
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 3, // Reduced from 4
  },
  tabBadgeText: {
    color: '#FFFFFF',
    fontSize: 9, // Reduced from 10
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  applicantCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  applicantHeader: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  avatarContainer: {
    marginRight: 16,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1E40AF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  applicantInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  applicantName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 6,
  },
  applicantDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
    marginLeft: 4,
  },
  experienceText: {
    fontSize: 14,
    color: '#64748B',
    marginLeft: 4,
    fontWeight: '500',
  },
  roleText: {
    fontSize: 15,
    color: '#1E40AF',
    fontWeight: '600',
    marginBottom: 8,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 10, // Reduced from 12
    paddingVertical: 4, // Reduced from 6
    borderRadius: 6, // Reduced from 8
  },
  hiredBadge: {
    backgroundColor: '#D1FAE5',
  },
  invitedBadge: {
    backgroundColor: '#EFF6FF',
  },
  reviewBadge: {
    backgroundColor: '#FEF3C7',
  },
  statusBadgeText: {
    fontSize: 11, // Reduced from 12
    fontWeight: '700',
    color: '#475569',
  },
  viewProfileButton: {
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 14, // Reduced from 16
    paddingVertical: 6, // Reduced from 8
    borderRadius: 10, // Reduced from 12
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  viewProfileText: {
    fontSize: 12, // Reduced from 13
    fontWeight: '600',
    color: '#475569',
  },
  applicantActions: {
    flexDirection: 'row',
    gap: 12,
  },
  actionButtonWrapper: {
    flex: 1,
  },
  inviteButton: {
    paddingVertical: 12, // Reduced from 14
    borderRadius: 10, // Reduced from 12
    alignItems: 'center',
    shadowColor: '#1E40AF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  inviteButtonText: {
    color: '#FFFFFF',
    fontSize: 14, // Reduced from 15
    fontWeight: '700',
  },
  scheduleButton: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingVertical: 12, // Reduced from 14
    borderRadius: 10, // Reduced from 12
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  scheduleButtonFull: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingVertical: 12, // Reduced from 14
    borderRadius: 10, // Reduced from 12
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  scheduleButtonText: {
    color: '#475569',
    fontSize: 14, // Reduced from 15
    fontWeight: '600',
  },
  hiredContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12, // Reduced from 14
    backgroundColor: '#F0FDF4',
    borderRadius: 10, // Reduced from 12
    borderWidth: 1,
    borderColor: '#D1FAE5',
  },
  hiredText: {
    color: '#065F46',
    fontSize: 14, // Reduced from 15
    fontWeight: '600',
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

export default ApplicantsScreen;