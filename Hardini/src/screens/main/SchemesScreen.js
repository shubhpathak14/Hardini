import React, {useState, useEffect} from 'react';
import {View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Dimensions, Alert} from 'react-native';
import {useTheme} from '../../contexts/ThemeContext';
import {useLanguage} from '../../contexts/LanguageContext';
import {useAuth} from '../../contexts/AuthContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Card, Title, Paragraph, Chip, Button, Searchbar, FAB, Portal, Modal, TextInput} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';

const SchemesScreen = ({navigation}) => {
  const {theme} = useTheme();
  const {t} = useLanguage();
  const {user} = useAuth();
  
  const [refreshing, setRefreshing] = useState(false);
  const [schemes, setSchemes] = useState([]);
  const [filteredSchemes, setFilteredSchemes] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedState, setSelectedState] = useState('all');
  const [applicationModal, setApplicationModal] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [applicationData, setApplicationData] = useState({
    name: '',
    phone: '',
    aadhaar: '',
    bankAccount: '',
    ifscCode: '',
    landDetails: ''
  });

  useEffect(() => {
    loadSchemesData();
  }, []);

  useEffect(() => {
    filterSchemes();
  }, [searchQuery, selectedCategory, selectedState, schemes]);

  const loadSchemesData = async () => {
    // Simulate API call
    setTimeout(() => {
      const schemesData = [
        {
          id: 1,
          title: 'PM-KISAN Samman Nidhi',
          category: 'Direct Benefit Transfer',
          state: 'All India',
          description: 'Direct income support of ₹6,000 per year to eligible farmer families.',
          eligibility: 'Small and marginal farmers with cultivable land up to 2 hectares',
          benefits: '₹6,000 per year in three equal installments',
          deadline: '2024-12-31',
          status: 'active',
          icon: '💰',
          priority: 'high'
        },
        {
          id: 2,
          title: 'PM Fasal Bima Yojana',
          category: 'Crop Insurance',
          state: 'All India',
          description: 'Comprehensive crop insurance scheme to protect farmers against natural calamities.',
          eligibility: 'All farmers growing notified crops',
          benefits: 'Up to 90% premium subsidy, quick claim settlement',
          deadline: '2024-06-30',
          status: 'active',
          icon: '🛡️',
          priority: 'high'
        },
        {
          id: 3,
          title: 'Kisan Credit Card',
          category: 'Credit Support',
          state: 'All India',
          description: 'Easy credit access for farmers to meet agricultural and allied needs.',
          eligibility: 'All farmers including tenant farmers and sharecroppers',
          benefits: 'Interest subvention, flexible repayment options',
          deadline: 'Ongoing',
          status: 'active',
          icon: '💳',
          priority: 'medium'
        },
        {
          id: 4,
          title: 'Soil Health Card Scheme',
          category: 'Soil Management',
          state: 'All India',
          description: 'Free soil testing and recommendations for farmers every 3 years.',
          eligibility: 'All farmers',
          benefits: 'Free soil testing, personalized recommendations',
          deadline: 'Ongoing',
          status: 'active',
          icon: '🌱',
          priority: 'medium'
        },
        {
          id: 5,
          title: 'PMKSY - Per Drop More Crop',
          category: 'Irrigation',
          state: 'All India',
          description: 'Micro-irrigation systems to improve water use efficiency.',
          eligibility: 'Individual farmers, groups, and cooperatives',
          benefits: 'Up to 55% subsidy on micro-irrigation systems',
          deadline: '2024-03-31',
          status: 'active',
          icon: '💧',
          priority: 'medium'
        },
        {
          id: 6,
          title: 'National Agriculture Market (eNAM)',
          category: 'Market Access',
          state: 'All India',
          description: 'Online trading platform for agricultural commodities.',
          eligibility: 'All farmers and traders',
          benefits: 'Better price discovery, reduced middlemen',
          deadline: 'Ongoing',
          status: 'active',
          icon: '🛒',
          priority: 'low'
        }
      ];
      
      setSchemes(schemesData);
      setFilteredSchemes(schemesData);
    }, 1000);
  };

  const filterSchemes = () => {
    let filtered = schemes;

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(scheme =>
        scheme.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scheme.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        scheme.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(scheme => scheme.category === selectedCategory);
    }

    // Filter by state
    if (selectedState !== 'all') {
      filtered = filtered.filter(scheme => scheme.state === selectedState || scheme.state === 'All India');
    }

    setFilteredSchemes(filtered);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadSchemesData();
    setRefreshing(false);
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return theme.colors.error;
      case 'medium': return theme.colors.warning;
      case 'low': return theme.colors.primary;
      default: return theme.colors.outline;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return theme.colors.primary;
      case 'upcoming': return theme.colors.warning;
      case 'closed': return theme.colors.error;
      default: return theme.colors.outline;
    }
  };

  const handleApplyScheme = (scheme) => {
    setSelectedScheme(scheme);
    setApplicationModal(true);
  };

  const handleSubmitApplication = () => {
    if (applicationData.name && applicationData.phone && applicationData.aadhaar) {
      Alert.alert(
        'Application Submitted',
        `Your application for ${selectedScheme.title} has been submitted successfully! You will receive updates via SMS.`,
        [
          {
            text: 'OK',
            onPress: () => {
              setApplicationModal(false);
              setApplicationData({
                name: '',
                phone: '',
                aadhaar: '',
                bankAccount: '',
                ifscCode: '',
                landDetails: ''
              });
            }
          }
        ]
      );
    } else {
      Alert.alert('Error', 'Please fill in all required fields.');
    }
  };

  const categories = ['all', 'Direct Benefit Transfer', 'Crop Insurance', 'Credit Support', 'Soil Management', 'Irrigation', 'Market Access'];
  const states = ['all', 'Maharashtra', 'Uttar Pradesh', 'Madhya Pradesh', 'Rajasthan', 'Karnataka', 'Gujarat'];

  const renderSchemeCard = (scheme) => (
    <Card key={scheme.id} style={[styles.schemeCard, {backgroundColor: theme.colors.surface}]}>
      <Card.Content>
        <View style={styles.schemeHeader}>
          <Text style={styles.schemeIcon}>{scheme.icon}</Text>
          <View style={styles.schemeInfo}>
            <Text style={[styles.schemeTitle, {color: theme.colors.onSurface}]}>
              {scheme.title}
            </Text>
            <View style={styles.schemeChips}>
              <Chip 
                mode="outlined" 
                style={[styles.categoryChip, {borderColor: theme.colors.primary}]}
                textStyle={{color: theme.colors.primary}}
              >
                {scheme.category}
              </Chip>
              <Chip 
                mode="outlined" 
                style={[styles.priorityChip, {borderColor: getPriorityColor(scheme.priority)}]}
                textStyle={{color: getPriorityColor(scheme.priority)}}
              >
                {scheme.priority.toUpperCase()}
              </Chip>
            </View>
          </View>
        </View>

        <Text style={[styles.schemeDescription, {color: theme.colors.onSurfaceVariant}]}>
          {scheme.description}
        </Text>

        <View style={styles.schemeDetails}>
          <View style={styles.detailRow}>
            <Icon name="account-check" size={16} color={theme.colors.primary} />
            <Text style={[styles.detailText, {color: theme.colors.onSurfaceVariant}]}>
              <Text style={{fontWeight: '600'}}>Eligibility:</Text> {scheme.eligibility}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Icon name="gift" size={16} color={theme.colors.primary} />
            <Text style={[styles.detailText, {color: theme.colors.onSurfaceVariant}]}>
              <Text style={{fontWeight: '600'}}>Benefits:</Text> {scheme.benefits}
            </Text>
          </View>
          
          <View style={styles.detailRow}>
            <Icon name="calendar-clock" size={16} color={theme.colors.primary} />
            <Text style={[styles.detailText, {color: theme.colors.onSurfaceVariant}]}>
              <Text style={{fontWeight: '600'}}>Deadline:</Text> {scheme.deadline}
            </Text>
          </View>
        </View>

        <View style={styles.schemeActions}>
          <Button
            mode="contained"
            onPress={() => handleApplyScheme(scheme)}
            style={[styles.applyButton, {backgroundColor: theme.colors.primary}]}
          >
            Apply Now
          </Button>
          <Button
            mode="outlined"
            onPress={() => navigation.navigate('SchemeDetails', {scheme})}
            style={styles.detailsButton}
            textColor={theme.colors.primary}
          >
            View Details
          </Button>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      <ScrollView 
        style={styles.scrollView}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      >
        {/* Header */}
        <LinearGradient 
          colors={[theme.colors.secondary, theme.colors.secondaryVariant]} 
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <View>
              <Title style={[styles.headerTitle, {color: theme.colors.onSecondary}]}>
                🏛️ Government Schemes
              </Title>
              <Paragraph style={[styles.headerSubtitle, {color: theme.colors.onSecondary}]}>
                Discover and apply for government schemes & subsidies
              </Paragraph>
            </View>
            <Icon name="government" size={60} color="white" />
          </View>
        </LinearGradient>

        {/* Search and Filters */}
        <Card style={[styles.searchCard, {backgroundColor: theme.colors.surface}]}>
          <Card.Content>
            <Searchbar
              placeholder="Search schemes..."
              onChangeText={setSearchQuery}
              value={searchQuery}
              style={styles.searchBar}
              iconColor={theme.colors.primary}
              inputStyle={{color: theme.colors.onSurface}}
            />
            
            <View style={styles.filtersContainer}>
              <Text style={[styles.filterLabel, {color: theme.colors.onSurface}]}>
                Category:
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {categories.map((category) => (
                  <TouchableOpacity
                    key={category}
                    style={[
                      styles.filterChip,
                      selectedCategory === category && {backgroundColor: theme.colors.primary}
                    ]}
                    onPress={() => setSelectedCategory(category)}
                  >
                    <Text style={[
                      styles.filterChipText,
                      selectedCategory === category && {color: theme.colors.onPrimary}
                    ]}>
                      {category === 'all' ? 'All Categories' : category}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>

            <View style={styles.filtersContainer}>
              <Text style={[styles.filterLabel, {color: theme.colors.onSurface}]}>
                State:
              </Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {states.map((state) => (
                  <TouchableOpacity
                    key={state}
                    style={[
                      styles.filterChip,
                      selectedState === state && {backgroundColor: theme.colors.primary}
                    ]}
                    onPress={() => setSelectedState(state)}
                  >
                    <Text style={[
                      styles.filterChipText,
                      selectedState === state && {color: theme.colors.onPrimary}
                    ]}>
                      {state === 'all' ? 'All States' : state}
                    </Text>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </Card.Content>
        </Card>

        {/* Schemes List */}
        <View style={styles.schemesContainer}>
          <View style={styles.schemesHeader}>
            <Title style={[styles.schemesTitle, {color: theme.colors.onSurface}]}>
              Available Schemes ({filteredSchemes.length})
            </Title>
            <Text style={[styles.schemesSubtitle, {color: theme.colors.onSurfaceVariant}]}>
              Tap on a scheme to apply or view details
            </Text>
          </View>

          {filteredSchemes.length > 0 ? (
            filteredSchemes.map(renderSchemeCard)
          ) : (
            <Card style={[styles.noSchemesCard, {backgroundColor: theme.colors.surface}]}>
              <Card.Content style={styles.noSchemesContent}>
                <Icon name="file-document-outline" size={64} color={theme.colors.outline} />
                <Title style={[styles.noSchemesTitle, {color: theme.colors.onSurfaceVariant}]}>
                  No Schemes Found
                </Title>
                <Paragraph style={[styles.noSchemesText, {color: theme.colors.onSurfaceVariant}]}>
                  Try adjusting your search criteria or filters
                </Paragraph>
              </Card.Content>
            </Card>
          )}
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>

      {/* Application Modal */}
      <Portal>
        <Modal
          visible={applicationModal}
          onDismiss={() => setApplicationModal(false)}
          contentContainerStyle={[styles.modal, {backgroundColor: theme.colors.surface}]}
        >
          <Title style={[styles.modalTitle, {color: theme.colors.onSurface}]}>
            Apply for {selectedScheme?.title}
          </Title>
          <Paragraph style={[styles.modalSubtitle, {color: theme.colors.onSurfaceVariant}]}>
            Fill in your details to submit the application
          </Paragraph>

          <TextInput
            mode="outlined"
            label="Full Name *"
            value={applicationData.name}
            onChangeText={(text) => setApplicationData({...applicationData, name: text})}
            style={styles.modalInput}
            outlineColor={theme.colors.outline}
            activeOutlineColor={theme.colors.primary}
            textColor={theme.colors.onSurface}
          />

          <TextInput
            mode="outlined"
            label="Phone Number *"
            value={applicationData.phone}
            onChangeText={(text) => setApplicationData({...applicationData, phone: text})}
            keyboardType="phone-pad"
            style={styles.modalInput}
            outlineColor={theme.colors.outline}
            activeOutlineColor={theme.colors.primary}
            textColor={theme.colors.onSurface}
          />

          <TextInput
            mode="outlined"
            label="Aadhaar Number *"
            value={applicationData.aadhaar}
            onChangeText={(text) => setApplicationData({...applicationData, aadhaar: text})}
            keyboardType="numeric"
            maxLength={12}
            style={styles.modalInput}
            outlineColor={theme.colors.outline}
            activeOutlineColor={theme.colors.primary}
            textColor={theme.colors.onSurface}
          />

          <TextInput
            mode="outlined"
            label="Bank Account Number"
            value={applicationData.bankAccount}
            onChangeText={(text) => setApplicationData({...applicationData, bankAccount: text})}
            keyboardType="numeric"
            style={styles.modalInput}
            outlineColor={theme.colors.outline}
            activeOutlineColor={theme.colors.primary}
            textColor={theme.colors.onSurface}
          />

          <TextInput
            mode="outlined"
            label="IFSC Code"
            value={applicationData.ifscCode}
            onChangeText={(text) => setApplicationData({...applicationData, ifscCode: text})}
            style={styles.modalInput}
            outlineColor={theme.colors.outline}
            activeOutlineColor={theme.colors.primary}
            textColor={theme.colors.onSurface}
          />

          <TextInput
            mode="outlined"
            label="Land Details"
            value={applicationData.landDetails}
            onChangeText={(text) => setApplicationData({...applicationData, landDetails: text})}
            multiline
            numberOfLines={3}
            style={styles.modalInput}
            outlineColor={theme.colors.outline}
            activeOutlineColor={theme.colors.primary}
            textColor={theme.colors.onSurface}
          />

          <View style={styles.modalButtons}>
            <Button
              mode="outlined"
              onPress={() => setApplicationModal(false)}
              style={styles.modalButton}
            >
              Cancel
            </Button>
            <Button
              mode="contained"
              onPress={handleSubmitApplication}
              style={[styles.modalButton, {backgroundColor: theme.colors.primary}]}
            >
              Submit Application
            </Button>
          </View>
        </Modal>
      </Portal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    opacity: 0.9,
  },
  searchCard: {
    margin: 20,
    marginTop: -20,
    elevation: 4,
    borderRadius: 16,
  },
  searchBar: {
    elevation: 2,
    borderRadius: 8,
    marginBottom: 16,
  },
  filtersContainer: {
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
  },
  filterChip: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F0F0F0',
    marginRight: 12,
  },
  filterChipText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
  },
  schemesContainer: {
    paddingHorizontal: 20,
    marginBottom: 24,
  },
  schemesHeader: {
    marginBottom: 20,
  },
  schemesTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  schemesSubtitle: {
    fontSize: 14,
    opacity: 0.8,
  },
  schemeCard: {
    marginBottom: 16,
    elevation: 2,
    borderRadius: 12,
  },
  schemeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  schemeIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  schemeInfo: {
    flex: 1,
  },
  schemeTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  schemeChips: {
    flexDirection: 'row',
    gap: 8,
  },
  categoryChip: {
    height: 24,
  },
  priorityChip: {
    height: 24,
  },
  schemeDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  schemeDetails: {
    marginBottom: 16,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  detailText: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    lineHeight: 18,
  },
  schemeActions: {
    flexDirection: 'row',
    gap: 12,
  },
  applyButton: {
    flex: 1,
    borderRadius: 8,
  },
  detailsButton: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 2,
  },
  noSchemesCard: {
    marginTop: 20,
  },
  noSchemesContent: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  noSchemesTitle: {
    fontSize: 18,
    marginTop: 16,
    marginBottom: 8,
  },
  noSchemesText: {
    textAlign: 'center',
    opacity: 0.8,
  },
  bottomSpacing: {
    height: 100,
  },
  modal: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 16,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  modalSubtitle: {
    marginBottom: 20,
  },
  modalInput: {
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  modalButton: {
    flex: 1,
    marginHorizontal: 8,
  },
});

export default SchemesScreen;
