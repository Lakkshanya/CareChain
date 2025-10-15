// src/screens/FindCandidatesScreen.tsx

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
  Modal,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const FindCandidatesScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSpecializationModal, setShowSpecializationModal] = useState(false);
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [showExperienceModal, setShowExperienceModal] = useState(false);
  
  const [filters, setFilters] = useState({
    specialization: '',
    location: '',
    minRating: 0,
    minExperience: 0,
  });

  const specializations = ['Cardiology', 'Emergency Medicine', 'Pediatrics', 'General Surgery', 'Neurology', 'Oncology', 'Orthopedics', 'Dermatology'];
  const locations = ['New York, NY', 'Los Angeles, CA', 'Chicago, IL', 'Houston, TX', 'Miami, FL', 'Seattle, WA'];
  const ratings = [4.5, 4.0, 3.5, 3.0];
  const experiences = [10, 5, 3, 1];

  const [candidates, setCandidates] = useState([
    {
      id: '1',
      name: 'Dr. Anya Sharma',
      specialization: 'Cardiology',
      rating: 4.8,
      experience: 8,
      location: 'New York, NY',
      verified: true,
      invited: false,
    },
    {
      id: '2',
      name: 'Dr. Ben Walker',
      specialization: 'Emergency Medicine',
      rating: 4.9,
      experience: 12,
      location: 'Los Angeles, CA',
      verified: true,
      invited: false,
    },
    {
      id: '3',
      name: 'Dr. Chloe Davis',
      specialization: 'Pediatrics',
      rating: 4.7,
      experience: 6,
      location: 'Chicago, IL',
      verified: true,
      invited: false,
    },
    {
      id: '4',
      name: 'Dr. Daniel Evans',
      specialization: 'General Surgery',
      rating: 4.6,
      experience: 15,
      location: 'Houston, TX',
      verified: true,
      invited: false,
    },
    {
      id: '5',
      name: 'Dr. Emma Wilson',
      specialization: 'Neurology',
      rating: 4.3,
      experience: 4,
      location: 'Miami, FL',
      verified: true,
      invited: false,
    },
    {
      id: '6',
      name: 'Dr. Frank Miller',
      specialization: 'Oncology',
      rating: 4.9,
      experience: 11,
      location: 'Seattle, WA',
      verified: true,
      invited: false,
    },
  ]);

  const filteredCandidates = candidates.filter(candidate => {
    const matchesSearch = 
      candidate.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.specialization.toLowerCase().includes(searchQuery.toLowerCase()) ||
      candidate.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesSpecialization = !filters.specialization || candidate.specialization === filters.specialization;
    const matchesLocation = !filters.location || candidate.location === filters.location;
    const matchesRating = candidate.rating >= filters.minRating;
    const matchesExperience = candidate.experience >= filters.minExperience;

    return matchesSearch && matchesSpecialization && matchesLocation && matchesRating && matchesExperience;
  });

  const handleInvite = (candidateId: string, candidateName: string) => {
    setCandidates(prev => prev.map(candidate =>
      candidate.id === candidateId
        ? { ...candidate, invited: true }
        : candidate
    ));
    Alert.alert('Invitation Sent', `Job invitation sent to ${candidateName}`);
  };

  const handleFilterSelect = (filterType: string, value: any) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));

    // Close the modal
    switch (filterType) {
      case 'specialization':
        setShowSpecializationModal(false);
        break;
      case 'location':
        setShowLocationModal(false);
        break;
      case 'minRating':
        setShowRatingModal(false);
        break;
      case 'minExperience':
        setShowExperienceModal(false);
        break;
    }
  };

  const clearFilter = (filterType: string) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: filterType === 'minRating' || filterType === 'minExperience' ? 0 : ''
    }));
  };

  const clearAllFilters = () => {
    setFilters({
      specialization: '',
      location: '',
      minRating: 0,
      minExperience: 0,
    });
  };

  const getFilterButtonText = (type: string) => {
    switch (type) {
      case 'specialization':
        return filters.specialization || 'Specialization';
      case 'location':
        return filters.location || 'Location';
      case 'rating':
        return filters.minRating > 0 ? `${filters.minRating}+ Stars` : 'Rating';
      case 'experience':
        return filters.minExperience > 0 ? `${filters.minExperience}+ Years` : 'Experience';
      default:
        return '';
    }
  };

  const CandidateCard = ({ candidate }: any) => {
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
      <Animated.View style={[styles.candidateCard, { transform: [{ scale: scaleAnim }] }]}>
        <View style={styles.cardContent}>
          <View style={styles.candidateInfo}>
            <View style={styles.candidateHeader}>
              <Text style={styles.candidateName}>{candidate.name}</Text>
              {candidate.verified && (
                <View style={styles.verifiedBadge}>
                  <Ionicons name="checkmark-circle" size={14} color="#10B981" />
                  <Text style={styles.verifiedText}>Verified</Text>
                </View>
              )}
            </View>
            
            <View style={styles.detailsRow}>
              <Text style={styles.specializationText}>{candidate.specialization}</Text>
              <View style={styles.ratingContainer}>
                <Ionicons name="star" size={14} color="#F59E0B" />
                <Text style={styles.ratingText}>{candidate.rating}</Text>
              </View>
              <Text style={styles.experienceText}>· {candidate.experience}yrs</Text>
            </View>
            
            <View style={styles.locationRow}>
              <Ionicons name="location-outline" size={14} color="#64748B" />
              <Text style={styles.locationText}>{candidate.location}</Text>
            </View>

            <View style={styles.actionsRow}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPressIn={handlePressIn}
                onPressOut={handlePressOut}
                onPress={() => handleInvite(candidate.id, candidate.name)}
                style={styles.inviteButtonWrapper}
              >
                <LinearGradient
                  colors={candidate.invited ? ['#10B981', '#059669'] : ['#1E40AF', '#1E3A8A', '#1E293B']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.inviteButton}
                >
                  <Ionicons 
                    name={candidate.invited ? "checkmark" : "add"} 
                    size={18} 
                    color="#FFFFFF" 
                  />
                  <Text style={styles.inviteButtonText}>
                    {candidate.invited ? 'Invited' : 'Invite to Apply'}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity style={styles.viewProfileButton}>
                <Text style={styles.viewProfileText}>View Profile</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.candidateImageContainer}>
            <LinearGradient
              colors={['#1E40AF', '#1E3A8A']}
              style={styles.candidateImage}
            >
              <Ionicons name="person" size={32} color="#FFFFFF" />
            </LinearGradient>
          </View>
        </View>
      </Animated.View>
    );
  };

  const FilterModal = ({ visible, onClose, title, options, filterType, currentValue }: any) => (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{title}</Text>
            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#64748B" />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.modalOptions}>
            <TouchableOpacity
              style={[styles.optionButton, !currentValue && styles.optionButtonSelected]}
              onPress={() => handleFilterSelect(filterType, filterType.includes('min') ? 0 : '')}
            >
              <Text style={[styles.optionText, !currentValue && styles.optionTextSelected]}>
                All {title}
              </Text>
              {!currentValue && <Ionicons name="checkmark" size={16} color="#1E40AF" />}
            </TouchableOpacity>

            {options.map((option: any, index: number) => (
              <TouchableOpacity
                key={index}
                style={[
                  styles.optionButton,
                  currentValue === option && styles.optionButtonSelected
                ]}
                onPress={() => handleFilterSelect(filterType, option)}
              >
                <Text style={[
                  styles.optionText,
                  currentValue === option && styles.optionTextSelected
                ]}>
                  {filterType === 'minRating' ? `${option}+ Stars` : 
                   filterType === 'minExperience' ? `${option}+ Years` : option}
                </Text>
                {currentValue === option && <Ionicons name="checkmark" size={16} color="#1E40AF" />}
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );

  const hasActiveFilters = filters.specialization || filters.location || filters.minRating > 0 || filters.minExperience > 0;

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Find Candidates</Text>
        <View style={{ width: 24 }} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Ionicons name="search" size={18} color="#94A3B8" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name, specialization or location..."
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

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <TouchableOpacity 
          style={[styles.filterButton, filters.specialization && styles.filterButtonActive]}
          onPress={() => setShowSpecializationModal(true)}
        >
          <Text style={[styles.filterButtonText, filters.specialization && styles.filterButtonTextActive]}>
            {getFilterButtonText('specialization')}
          </Text>
          <Ionicons name="chevron-down" size={14} color={filters.specialization ? "#1E40AF" : "#64748B"} />
          {filters.specialization && (
            <TouchableOpacity 
              style={styles.clearFilterButton}
              onPress={() => clearFilter('specialization')}
            >
              <Ionicons name="close" size={12} color="#1E40AF" />
            </TouchableOpacity>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.filterButton, filters.location && styles.filterButtonActive]}
          onPress={() => setShowLocationModal(true)}
        >
          <Text style={[styles.filterButtonText, filters.location && styles.filterButtonTextActive]}>
            {getFilterButtonText('location')}
          </Text>
          <Ionicons name="chevron-down" size={14} color={filters.location ? "#1E40AF" : "#64748B"} />
          {filters.location && (
            <TouchableOpacity 
              style={styles.clearFilterButton}
              onPress={() => clearFilter('location')}
            >
              <Ionicons name="close" size={12} color="#1E40AF" />
            </TouchableOpacity>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.filterButton, filters.minRating > 0 && styles.filterButtonActive]}
          onPress={() => setShowRatingModal(true)}
        >
          <Text style={[styles.filterButtonText, filters.minRating > 0 && styles.filterButtonTextActive]}>
            {getFilterButtonText('rating')}
          </Text>
          <Ionicons name="chevron-down" size={14} color={filters.minRating > 0 ? "#1E40AF" : "#64748B"} />
          {filters.minRating > 0 && (
            <TouchableOpacity 
              style={styles.clearFilterButton}
              onPress={() => clearFilter('minRating')}
            >
              <Ionicons name="close" size={12} color="#1E40AF" />
            </TouchableOpacity>
          )}
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.filterButton, filters.minExperience > 0 && styles.filterButtonActive]}
          onPress={() => setShowExperienceModal(true)}
        >
          <Text style={[styles.filterButtonText, filters.minExperience > 0 && styles.filterButtonTextActive]}>
            {getFilterButtonText('experience')}
          </Text>
          <Ionicons name="chevron-down" size={14} color={filters.minExperience > 0 ? "#1E40AF" : "#64748B"} />
          {filters.minExperience > 0 && (
            <TouchableOpacity 
              style={styles.clearFilterButton}
              onPress={() => clearFilter('minExperience')}
            >
              <Ionicons name="close" size={12} color="#1E40AF" />
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      </View>

      {/* Clear All Filters */}
      {hasActiveFilters && (
        <View style={styles.clearAllContainer}>
          <TouchableOpacity style={styles.clearAllButton} onPress={clearAllFilters}>
            <Ionicons name="close-circle" size={14} color="#64748B" />
            <Text style={styles.clearAllText}>Clear all filters</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Results Count */}
      <View style={styles.resultsContainer}>
        <Text style={styles.resultsText}>
          {filteredCandidates.length} candidate{filteredCandidates.length !== 1 ? 's' : ''} found
          {hasActiveFilters && ' (filtered)'}
        </Text>
      </View>

      {/* Candidates List */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {filteredCandidates.length === 0 ? (
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={64} color="#CBD5E1" />
            <Text style={styles.emptyStateTitle}>No candidates found</Text>
            <Text style={styles.emptyStateText}>
              {searchQuery || hasActiveFilters ? 'Try adjusting your search or filters' : 'No candidates available'}
            </Text>
            {(searchQuery || hasActiveFilters) && (
              <TouchableOpacity style={styles.resetFiltersButton} onPress={() => { setSearchQuery(''); clearAllFilters(); }}>
                <Text style={styles.resetFiltersText}>Reset Search & Filters</Text>
              </TouchableOpacity>
            )}
          </View>
        ) : (
          filteredCandidates.map((candidate) => (
            <CandidateCard key={candidate.id} candidate={candidate} />
          ))
        )}
      </ScrollView>

      {/* Filter Modals */}
      <FilterModal
        visible={showSpecializationModal}
        onClose={() => setShowSpecializationModal(false)}
        title="Specialization"
        options={specializations}
        filterType="specialization"
        currentValue={filters.specialization}
      />

      <FilterModal
        visible={showLocationModal}
        onClose={() => setShowLocationModal(false)}
        title="Location"
        options={locations}
        filterType="location"
        currentValue={filters.location}
      />

      <FilterModal
        visible={showRatingModal}
        onClose={() => setShowRatingModal(false)}
        title="Minimum Rating"
        options={ratings}
        filterType="minRating"
        currentValue={filters.minRating}
      />

      <FilterModal
        visible={showExperienceModal}
        onClose={() => setShowExperienceModal(false)}
        title="Minimum Experience"
        options={experiences}
        filterType="minExperience"
        currentValue={filters.minExperience}
      />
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
    paddingBottom: 12,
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
  filtersContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    gap: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
    flexWrap: 'wrap',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#F1F5F9',
    gap: 4,
  },
  filterButtonActive: {
    backgroundColor: '#EFF6FF',
    borderColor: '#1E40AF',
  },
  filterButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#475569',
  },
  filterButtonTextActive: {
    color: '#1E40AF',
  },
  clearFilterButton: {
    marginLeft: 2,
    padding: 2,
  },
  clearAllContainer: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  clearAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  clearAllText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  resultsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  resultsText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 100,
  },
  candidateCard: {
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
  cardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  candidateInfo: {
    flex: 1,
    paddingRight: 16,
  },
  candidateHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  candidateName: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
    flex: 1,
    marginRight: 12,
  },
  verifiedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  verifiedText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#065F46',
  },
  detailsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    flexWrap: 'wrap',
  },
  specializationText: {
    fontSize: 15,
    color: '#1E40AF',
    fontWeight: '600',
    marginRight: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#64748B',
    marginLeft: 2,
  },
  experienceText: {
    fontSize: 14,
    color: '#64748B',
    fontWeight: '500',
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationText: {
    fontSize: 14,
    color: '#64748B',
    marginLeft: 4,
    fontWeight: '500',
  },
  actionsRow: {
    flexDirection: 'row',
    gap: 12,
  },
  inviteButtonWrapper: {
    flex: 2,
  },
  inviteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    gap: 6,
    shadowColor: '#1E40AF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  inviteButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  viewProfileButton: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#F1F5F9',
  },
  viewProfileText: {
    color: '#475569',
    fontSize: 14,
    fontWeight: '600',
  },
  candidateImageContainer: {
    justifyContent: 'center',
  },
  candidateImage: {
    width: 80,
    height: 80,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1E40AF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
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
    marginBottom: 16,
  },
  resetFiltersButton: {
    backgroundColor: '#1E40AF',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  resetFiltersText: {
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
    borderRadius: 16,
    padding: 20,
    width: '100%',
    maxWidth: 400,
    maxHeight: '80%',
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
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#0F172A',
  },
  modalOptions: {
    maxHeight: 300,
  },
  optionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 4,
  },
  optionButtonSelected: {
    backgroundColor: '#EFF6FF',
  },
  optionText: {
    fontSize: 15,
    color: '#475569',
    fontWeight: '500',
  },
  optionTextSelected: {
    color: '#1E40AF',
    fontWeight: '600',
  },
});

export default FindCandidatesScreen;