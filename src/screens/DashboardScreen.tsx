// src/screens/DashboardScreen.tsx

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  Animated,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { CompositeNavigationProp } from '@react-navigation/native';
import { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { StackNavigationProp } from '@react-navigation/stack';
import { MainTabParamList, RootStackParamList, Doctor } from '../types/types';

type DashboardScreenNavigationProp = CompositeNavigationProp<
  BottomTabNavigationProp<MainTabParamList, 'Dashboard'>,
  StackNavigationProp<RootStackParamList>
>;

interface Props {
  navigation: DashboardScreenNavigationProp;
}

const DashboardScreen: React.FC<Props> = ({ navigation }) => {
  const [activeJobs, setActiveJobs] = useState(12);
  const [hiredDoctors, setHiredDoctors] = useState(5);
  const [showPostJobModal, setShowPostJobModal] = useState(false);
  const [jobTitle, setJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [newApplications, setNewApplications] = useState(3);

  const scaleAnim = new Animated.Value(1);

  const animateButton = (callback: () => void) => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => callback());
  };

  const recommendedDoctors: Doctor[] = [
    { 
      id: '1', 
      name: 'Dr. Sarah Chen', 
      specialization: 'Cardiology', 
      rating: 4.9, 
      experience: 8, 
      location: 'New York', 
      verified: true 
    },
    { 
      id: '2', 
      name: 'Dr. Michael Rodriguez', 
      specialization: 'Emergency Medicine', 
      rating: 4.7, 
      experience: 6, 
      location: 'Los Angeles', 
      verified: true 
    },
    { 
      id: '3', 
      name: 'Dr. Emily Watson', 
      specialization: 'Pediatrics', 
      rating: 4.8, 
      experience: 7, 
      location: 'Chicago', 
      verified: true 
    },
  ];

  const handlePostJob = () => {
    if (!jobTitle.trim() || !jobDescription.trim()) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setActiveJobs(prev => prev + 1);
    setShowPostJobModal(false);
    setJobTitle('');
    setJobDescription('');
    
    Alert.alert('Success', 'Job posted successfully!');
  };

  const handleViewApplications = () => {
    setNewApplications(0);
    navigation.navigate('Candidates');
  };

  const handleHireDoctor = (doctorId: string, doctorName: string) => {
    setHiredDoctors(prev => prev + 1);
    Alert.alert('Success', `Interview scheduled with ${doctorName}`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.menuButton}>
          <Ionicons name="menu" size={28} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <TouchableOpacity style={styles.profileButton}>
          <Ionicons name="person-circle-outline" size={32} color="#1E293B" />
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.actionButtonWrapper}
              onPress={() => animateButton(() => setShowPostJobModal(true))}
            >
              <LinearGradient
                colors={['#1E40AF', '#1E3A8A', '#1E293B']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.actionButton}
              >
                <Ionicons name="add-circle-outline" size={24} color="#FFFFFF" />
                <Text style={styles.actionButtonText}>Post Job</Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButtonWrapper}
              onPress={() => animateButton(() => navigation.navigate('Search'))}
            >
              <LinearGradient
                colors={['#1E40AF', '#1E3A8A', '#1E293B']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.actionButton}
              >
                <Ionicons name="search-outline" size={24} color="#FFFFFF" />
                <Text style={styles.actionButtonText}>Find Candidates</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity
              style={styles.actionButtonWrapper}
              onPress={() => animateButton(() => navigation.navigate('Candidates'))}
            >
              <LinearGradient
                colors={['#1E40AF', '#1E3A8A', '#1E293B']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.actionButton}
              >
                <Ionicons name="people-outline" size={24} color="#FFFFFF" />
                <Text style={styles.actionButtonText}>Applicants</Text>
                {newApplications > 0 && (
                  <View style={styles.badge}>
                    <Text style={styles.badgeText}>{newApplications}</Text>
                  </View>
                )}
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.actionButtonWrapper}
              onPress={() => animateButton(() => navigation.navigate('Messages'))}
            >
              <LinearGradient
                colors={['#1E40AF', '#1E3A8A', '#1E293B']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.actionButton}
              >
                <Ionicons name="chatbubbles-outline" size={24} color="#FFFFFF" />
                <Text style={styles.actionButtonText}>Messages</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Cards */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Ionicons name="briefcase-outline" size={24} color="#1E40AF" />
              <Text style={styles.statTitle}>Active Jobs</Text>
            </View>
            <Text style={styles.statNumber}>{activeJobs}</Text>
            <Text style={styles.statSubtitle}>Open positions</Text>
          </View>

          <View style={styles.statCard}>
            <View style={styles.statHeader}>
              <Ionicons name="checkmark-done-circle-outline" size={24} color="#10B981" />
              <Text style={styles.statTitle}>Hired Doctors</Text>
            </View>
            <Text style={styles.statNumber}>{hiredDoctors}</Text>
            <Text style={styles.statSubtitle}>Successful hires</Text>
          </View>
        </View>

        {/* Notification Card */}
        {newApplications > 0 && (
          <TouchableOpacity 
            style={styles.notificationCard}
            onPress={handleViewApplications}
          >
            <LinearGradient
              colors={['#1E40AF', '#1E3A8A']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.notificationGradient}
            >
              <View style={styles.notificationContent}>
                <View style={styles.notificationIcon}>
                  <Ionicons name="notifications" size={32} color="#FFFFFF" />
                </View>
                <View style={styles.notificationText}>
                  <Text style={styles.notificationTitle}>
                    {newApplications} New Application{newApplications > 1 ? 's' : ''} Received
                  </Text>
                  <Text style={styles.notificationDescription}>
                    Review and respond to new applications for your open positions.
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={24} color="#FFFFFF" />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* Recommended Doctors */}
        <View style={styles.recommendedSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recommended Doctors</Text>
            <TouchableOpacity onPress={() => navigation.navigate('Search')}>
              <Text style={styles.seeAllText}>See All</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.doctorsScroll}
          >
            {recommendedDoctors.map((doctor) => (
              <View key={doctor.id} style={styles.doctorCard}>
                <View style={styles.doctorHeader}>
                  <View style={styles.doctorAvatar}>
                    <Ionicons name="person" size={32} color="#1E40AF" />
                  </View>
                  {doctor.verified && (
                    <View style={styles.verifiedBadge}>
                      <Ionicons name="checkmark-circle" size={16} color="#10B981" />
                    </View>
                  )}
                </View>
                
                <Text style={styles.doctorName}>{doctor.name}</Text>
                <Text style={styles.doctorSpecialization}>{doctor.specialization}</Text>
                
                <View style={styles.doctorDetails}>
                  <View style={styles.doctorDetail}>
                    <Ionicons name="star" size={14} color="#F59E0B" />
                    <Text style={styles.doctorDetailText}>{doctor.rating}</Text>
                  </View>
                  <View style={styles.doctorDetail}>
                    <Ionicons name="time-outline" size={14} color="#64748B" />
                    <Text style={styles.doctorDetailText}>{doctor.experience}y</Text>
                  </View>
                </View>
                
                <Text style={styles.doctorLocation}>{doctor.location}</Text>
                
                <TouchableOpacity 
                  style={styles.hireButton}
                  onPress={() => handleHireDoctor(doctor.id, doctor.name)}
                >
                  <LinearGradient
                    colors={['#1E40AF', '#1E3A8A']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.hireButtonGradient}
                  >
                    <Text style={styles.hireButtonText}>Schedule Interview</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      {/* Post Job Modal */}
      <Modal
        visible={showPostJobModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowPostJobModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Post New Job</Text>
              <TouchableOpacity onPress={() => setShowPostJobModal(false)}>
                <Ionicons name="close" size={24} color="#64748B" />
              </TouchableOpacity>
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Job Title</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Senior Cardiologist"
                placeholderTextColor="#94A3B8"
                value={jobTitle}
                onChangeText={setJobTitle}
              />
            </View>

            <View style={styles.inputContainer}>
              <Text style={styles.label}>Job Description</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Describe the role, requirements, and benefits..."
                placeholderTextColor="#94A3B8"
                value={jobDescription}
                onChangeText={setJobDescription}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
            </View>

            <TouchableOpacity 
              style={styles.postButton}
              onPress={handlePostJob}
            >
              <LinearGradient
                colors={['#1E40AF', '#1E3A8A', '#1E293B']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.postButtonGradient}
              >
                <Text style={styles.postButtonText}>Post Job</Text>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  menuButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#0F172A',
  },
  profileButton: {
    padding: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  actionButtons: {
    marginBottom: 24,
  },
  actionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 16,
  },
  actionButtonWrapper: {
    flex: 1,
    position: 'relative',
  },
  actionButton: {
    paddingVertical: 20,
    paddingHorizontal: 16,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1E40AF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
    flexDirection: 'row',
    gap: 8,
  },
  actionButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  badge: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
    gap: 16,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  statHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    gap: 8,
  },
  statTitle: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '600',
  },
  statNumber: {
    fontSize: 32,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  statSubtitle: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
  notificationCard: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  notificationGradient: {
    padding: 20,
  },
  notificationContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  notificationIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  notificationText: {
    flex: 1,
  },
  notificationTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  notificationDescription: {
    fontSize: 14,
    color: '#E2E8F0',
    lineHeight: 20,
  },
  recommendedSection: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  seeAllText: {
    fontSize: 14,
    color: '#1E40AF',
    fontWeight: '600',
  },
  doctorsScroll: {
    paddingRight: 20,
  },
  doctorCard: {
    width: 280,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    marginRight: 16,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  doctorHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  doctorAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F8FAFC',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#F1F5F9',
  },
  verifiedBadge: {
    marginTop: -4,
    marginRight: -4,
  },
  doctorName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 4,
  },
  doctorSpecialization: {
    fontSize: 16,
    color: '#1E40AF',
    fontWeight: '600',
    marginBottom: 12,
  },
  doctorDetails: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 8,
  },
  doctorDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  doctorDetailText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  doctorLocation: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 16,
  },
  hireButton: {
    borderRadius: 12,
    overflow: 'hidden',
  },
  hireButtonGradient: {
    paddingVertical: 12,
    alignItems: 'center',
  },
  hireButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 24,
    elevation: 12,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    padding: 16,
    fontSize: 15,
    color: '#1E293B',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  postButton: {
    borderRadius: 12,
    overflow: 'hidden',
    marginTop: 8,
  },
  postButtonGradient: {
    padding: 18,
    alignItems: 'center',
  },
  postButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});

export default DashboardScreen;