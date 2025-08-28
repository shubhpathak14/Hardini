import React, {useState, useEffect, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  FlatList,
  Image,
  ScrollView,
  RefreshControl,
  Alert,
} from 'react-native';
import {useTheme} from '../../contexts/ThemeContext';
import {useLanguage} from '../../contexts/LanguageContext';
import {useAuth} from '../../contexts/AuthContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Card, Button, FAB, Portal, Modal, TextInput} from 'react-native-paper';
import Video from 'react-native-video';
import LinearGradient from 'react-native-linear-gradient';

const {width, height} = Dimensions.get('window');

const ReelsScreen = ({navigation}) => {
  const {theme} = useTheme();
  const {t} = useLanguage();
  const {user} = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [reels, setReels] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [uploadModalVisible, setUploadModalVisible] = useState(false);
  const [newReel, setNewReel] = useState({
    title: '',
    description: '',
    category: 'farming-tips',
    tags: '',
  });
  const [currentPlayingIndex, setCurrentPlayingIndex] = useState(null);
  const videoRefs = useRef({});

  useEffect(() => {
    loadReels();
  }, []);

  const loadReels = async () => {
    // Simulate loading reels data
    const mockReels = [
      {
        id: 1,
        userId: '1',
        userName: 'Rajesh Kumar',
        userAvatar: null,
        userLocation: 'Punjab',
        title: 'Wheat Harvesting Tips',
        description: 'Sharing my experience with wheat harvesting this season. These techniques helped me increase yield by 20%!',
        category: 'farming-tips',
        tags: ['wheat', 'harvesting', 'tips'],
        videoUrl: 'https://example.com/video1.mp4',
        thumbnailUrl: 'https://example.com/thumb1.jpg',
        likes: 156,
        comments: 23,
        shares: 12,
        views: 1247,
        duration: '00:45',
        createdAt: '2 hours ago',
        isLiked: false,
        isFollowing: true,
      },
      {
        id: 2,
        userId: '2',
        userName: 'Priya Sharma',
        userAvatar: null,
        userLocation: 'Maharashtra',
        title: 'Organic Farming Success',
        description: 'How I transformed my farm to organic and increased profits while helping the environment.',
        category: 'success-stories',
        tags: ['organic', 'success', 'environment'],
        videoUrl: 'https://example.com/video2.mp4',
        thumbnailUrl: 'https://example.com/thumb2.jpg',
        likes: 89,
        comments: 15,
        shares: 8,
        views: 892,
        duration: '01:12',
        createdAt: '5 hours ago',
        isLiked: true,
        isFollowing: false,
      },
      {
        id: 3,
        userId: '3',
        userName: 'Amit Patel',
        userAvatar: null,
        userLocation: 'Gujarat',
        title: 'Drip Irrigation Setup',
        description: 'Complete guide to setting up drip irrigation system for better water management.',
        category: 'how-to',
        tags: ['irrigation', 'water-management', 'drip'],
        videoUrl: 'https://example.com/video3.mp4',
        thumbnailUrl: 'https://example.com/thumb3.jpg',
        likes: 234,
        comments: 31,
        shares: 19,
        views: 2156,
        duration: '02:30',
        createdAt: '1 day ago',
        isLiked: false,
        isFollowing: true,
      },
    ];
    setReels(mockReels);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadReels();
    setRefreshing(false);
  };

  const categories = [
    {id: 'all', name: 'All', icon: 'video'},
    {id: 'farming-tips', name: 'Farming Tips', icon: 'leaf'},
    {id: 'success-stories', name: 'Success Stories', icon: 'trophy'},
    {id: 'how-to', name: 'How To', icon: 'help-circle'},
    {id: 'crop-updates', name: 'Crop Updates', icon: 'sprout'},
    {id: 'market-insights', name: 'Market Insights', icon: 'trending-up'},
  ];

  const handleLike = (reelId) => {
    setReels(prevReels =>
      prevReels.map(reel =>
        reel.id === reelId
          ? {
              ...reel,
              isLiked: !reel.isLiked,
              likes: reel.isLiked ? reel.likes - 1 : reel.likes + 1,
            }
          : reel
      )
    );
  };

  const handleFollow = (reelId) => {
    setReels(prevReels =>
      prevReels.map(reel =>
        reel.id === reelId
          ? {...reel, isFollowing: !reel.isFollowing}
          : reel
      )
    );
  };

  const handleShare = (reel) => {
    Alert.alert('Share Reel', `Share "${reel.title}" with others`);
  };

  const handleComment = (reel) => {
    Alert.alert('Comments', `View comments for "${reel.title}"`);
  };

  const handleUploadReel = () => {
    setUploadModalVisible(true);
  };

  const handleSubmitReel = () => {
    if (!newReel.title.trim() || !newReel.description.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const reel = {
      id: Date.now(),
      userId: user?.id || '1',
      userName: user?.name || 'Farmer User',
      userAvatar: user?.profileImage,
      userLocation: user?.village || 'Your Location',
      ...newReel,
      tags: newReel.tags.split(',').map(tag => tag.trim()),
      likes: 0,
      comments: 0,
      shares: 0,
      views: 0,
      duration: '00:00',
      createdAt: 'Just now',
      isLiked: false,
      isFollowing: false,
      videoUrl: 'https://example.com/placeholder.mp4',
      thumbnailUrl: 'https://example.com/placeholder.jpg',
    };

    setReels(prevReels => [reel, ...prevReels]);
    setNewReel({title: '', description: '', category: 'farming-tips', tags: ''});
    setUploadModalVisible(false);
    Alert.alert('Success', 'Your reel has been uploaded!');
  };

  const renderReel = ({item, index}) => (
    <Card style={[styles.reelCard, {backgroundColor: theme.colors.surface}]}>
      {/* Reel Header */}
      <View style={styles.reelHeader}>
        <View style={styles.userInfo}>
          <View style={[styles.avatar, {backgroundColor: theme.colors.primary}]}>
            <Icon name="account" size={24} color={theme.colors.onPrimary} />
          </View>
          <View style={styles.userDetails}>
            <Text style={[styles.userName, {color: theme.colors.onSurface}]}>
              {item.userName}
            </Text>
            <Text style={[styles.userLocation, {color: theme.colors.onSurfaceVariant}]}>
              {item.userLocation}
            </Text>
          </View>
        </View>
        <TouchableOpacity
          style={[
            styles.followButton,
            {
              backgroundColor: item.isFollowing
                ? theme.colors.surfaceVariant
                : theme.colors.primary,
            },
          ]}
          onPress={() => handleFollow(item.id)}>
          <Text
            style={[
              styles.followText,
              {
                color: item.isFollowing
                  ? theme.colors.onSurfaceVariant
                  : theme.colors.onPrimary,
              },
            ]}>
            {item.isFollowing ? 'Following' : 'Follow'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Reel Content */}
      <View style={styles.reelContent}>
        <Text style={[styles.reelTitle, {color: theme.colors.onSurface}]}>
          {item.title}
        </Text>
        <Text style={[styles.reelDescription, {color: theme.colors.onSurfaceVariant}]}>
          {item.description}
        </Text>
        
        {/* Video/Thumbnail */}
        <View style={styles.videoContainer}>
          <Image
            source={{uri: item.thumbnailUrl}}
            style={styles.videoThumbnail}
            resizeMode="cover"
          />
          <View style={styles.videoOverlay}>
            <Icon name="play-circle" size={48} color="white" />
            <Text style={styles.videoDuration}>{item.duration}</Text>
          </View>
        </View>

        {/* Tags */}
        <View style={styles.tagsContainer}>
          {item.tags.map((tag, tagIndex) => (
            <View
              key={tagIndex}
              style={[styles.tag, {backgroundColor: theme.colors.surfaceVariant}]}>
              <Text style={[styles.tagText, {color: theme.colors.onSurfaceVariant}]}>
                #{tag}
              </Text>
            </View>
          ))}
        </View>
      </View>

      {/* Reel Actions */}
      <View style={styles.reelActions}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleLike(item.id)}>
          <Icon
            name={item.isLiked ? 'heart' : 'heart-outline'}
            size={24}
            color={item.isLiked ? theme.colors.error : theme.colors.onSurfaceVariant}
          />
          <Text style={[styles.actionText, {color: theme.colors.onSurfaceVariant}]}>
            {item.likes}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleComment(item)}>
          <Icon name="comment-outline" size={24} color={theme.colors.onSurfaceVariant} />
          <Text style={[styles.actionText, {color: theme.colors.onSurfaceVariant}]}>
            {item.comments}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => handleShare(item)}>
          <Icon name="share-outline" size={24} color={theme.colors.onSurfaceVariant} />
          <Text style={[styles.actionText, {color: theme.colors.onSurfaceVariant}]}>
            {item.shares}
          </Text>
        </TouchableOpacity>

        <View style={styles.actionButton}>
          <Icon name="eye" size={24} color={theme.colors.onSurfaceVariant} />
          <Text style={[styles.actionText, {color: theme.colors.onSurfaceVariant}]}>
            {item.views}
          </Text>
        </View>
      </View>

      {/* Reel Footer */}
      <View style={styles.reelFooter}>
        <Text style={[styles.reelTime, {color: theme.colors.onSurfaceVariant}]}>
          {item.createdAt}
        </Text>
        <View style={[styles.categoryBadge, {backgroundColor: theme.colors.primary}]}>
          <Text style={[styles.categoryText, {color: theme.colors.onPrimary}]}>
            {categories.find(cat => cat.id === item.category)?.name}
          </Text>
        </View>
      </View>
    </Card>
  );

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      {/* Header */}
      <LinearGradient
        colors={[theme.colors.reelsPrimary, theme.colors.reelsSecondary]}
        style={styles.header}>
        <Text style={styles.headerTitle}>📱 {t('reels')}</Text>
        <Text style={styles.headerSubtitle}>Share Your Farming Journey</Text>
      </LinearGradient>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}>
        {categories.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[
              styles.categoryButton,
              {
                backgroundColor:
                  selectedCategory === category.id
                    ? theme.colors.primary
                    : theme.colors.surfaceVariant,
              },
            ]}
            onPress={() => setSelectedCategory(category.id)}>
            <Icon
              name={category.icon}
              size={20}
              color={
                selectedCategory === category.id
                  ? theme.colors.onPrimary
                  : theme.colors.onSurfaceVariant
              }
            />
            <Text
              style={[
                styles.categoryButtonText,
                {
                  color:
                    selectedCategory === category.id
                      ? theme.colors.onPrimary
                      : theme.colors.onSurfaceVariant,
                },
              ]}>
              {category.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Reels List */}
      <FlatList
        data={reels.filter(reel =>
          selectedCategory === 'all' ? true : reel.category === selectedCategory
        )}
        renderItem={renderReel}
        keyExtractor={(item) => item.id.toString()}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.reelsList}
      />

      {/* Upload FAB */}
      <FAB
        icon="plus"
        style={[styles.fab, {backgroundColor: theme.colors.primary}]}
        onPress={handleUploadReel}
      />

      {/* Upload Modal */}
      <Portal>
        <Modal
          visible={uploadModalVisible}
          onDismiss={() => setUploadModalVisible(false)}
          contentContainerStyle={[
            styles.modal,
            {backgroundColor: theme.colors.surface},
          ]}>
          <Text style={[styles.modalTitle, {color: theme.colors.onSurface}]}>
            {t('uploadReel')}
          </Text>
          
          <TextInput
            label="Title"
            value={newReel.title}
            onChangeText={(text) => setNewReel({...newReel, title: text})}
            style={styles.input}
            mode="outlined"
          />
          
          <TextInput
            label="Description"
            value={newReel.description}
            onChangeText={(text) => setNewReel({...newReel, description: text})}
            style={styles.input}
            mode="outlined"
            multiline
            numberOfLines={3}
          />
          
          <TextInput
            label="Tags (comma separated)"
            value={newReel.tags}
            onChangeText={(text) => setNewReel({...newReel, tags: text})}
            style={styles.input}
            mode="outlined"
            placeholder="wheat, harvesting, tips"
          />
          
          <View style={styles.modalButtons}>
            <Button
              mode="outlined"
              onPress={() => setUploadModalVisible(false)}
              style={styles.modalButton}>
              Cancel
            </Button>
            <Button
              mode="contained"
              onPress={handleSubmitReel}
              style={[styles.modalButton, {backgroundColor: theme.colors.primary}]}>
              Upload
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
  header: {
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  headerSubtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  reelsList: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  reelCard: {
    marginBottom: 16,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  reelHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    paddingBottom: 12,
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  userDetails: {
    flex: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  userLocation: {
    fontSize: 14,
    opacity: 0.8,
  },
  followButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  followText: {
    fontSize: 14,
    fontWeight: '600',
  },
  reelContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  reelTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  reelDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  videoContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  videoThumbnail: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  videoOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 12,
  },
  videoDuration: {
    color: 'white',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 8,
  },
  tag: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    marginRight: 8,
    marginBottom: 8,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '500',
  },
  reelActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(0, 0, 0, 0.1)',
  },
  actionButton: {
    alignItems: 'center',
  },
  actionText: {
    fontSize: 12,
    marginTop: 4,
  },
  reelFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  reelTime: {
    fontSize: 12,
    opacity: 0.7,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
    color: 'white',
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
  modal: {
    backgroundColor: 'white',
    padding: 20,
    margin: 20,
    borderRadius: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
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

export default ReelsScreen;
