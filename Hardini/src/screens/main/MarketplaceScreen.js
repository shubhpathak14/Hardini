import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Image,
  RefreshControl,
  Dimensions,
} from 'react-native';
import {useTheme} from '../../contexts/ThemeContext';
import {useLanguage} from '../../contexts/LanguageContext';
import {useAuth} from '../../contexts/AuthContext';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import {Card, Button, Searchbar, Chip, FAB} from 'react-native-paper';
import LinearGradient from 'react-native-linear-gradient';

const {width} = Dimensions.get('window');

const MarketplaceScreen = ({navigation}) => {
  const {theme} = useTheme();
  const {t} = useLanguage();
  const {user} = useAuth();
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [products, setProducts] = useState([]);
  const [marketPrices, setMarketPrices] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);

  useEffect(() => {
    loadMarketplaceData();
  }, []);

  const loadMarketplaceData = async () => {
    // Simulate loading marketplace data
    const mockProducts = [
      {
        id: 1,
        name: 'Hybrid Wheat Seeds',
        category: 'seeds',
        price: 1200,
        unit: 'kg',
        seller: 'Krishna Seeds Co.',
        location: 'Punjab',
        rating: 4.5,
        reviews: 128,
        image: 'https://example.com/wheat-seeds.jpg',
        description: 'High-yield hybrid wheat seeds for better productivity',
        inStock: true,
        discount: 15,
        originalPrice: 1400,
      },
      {
        id: 2,
        name: 'NPK Fertilizer',
        category: 'fertilizers',
        price: 850,
        unit: '50kg bag',
        seller: 'UPL Limited',
        location: 'Maharashtra',
        rating: 4.3,
        reviews: 89,
        image: 'https://example.com/npk-fertilizer.jpg',
        description: 'Balanced NPK fertilizer for all crops',
        inStock: true,
        discount: 0,
        originalPrice: 850,
      },
      {
        id: 3,
        name: 'Tractor Attachment Set',
        category: 'equipment',
        price: 25000,
        unit: 'set',
        seller: 'Mahindra Equipment',
        location: 'Gujarat',
        rating: 4.7,
        reviews: 56,
        image: 'https://example.com/tractor-attachment.jpg',
        description: 'Complete set of tractor attachments for farming',
        inStock: false,
        discount: 20,
        originalPrice: 31250,
      },
      {
        id: 4,
        name: 'Organic Pesticide',
        category: 'pesticides',
        price: 450,
        unit: '1L bottle',
        seller: 'Organic Solutions',
        location: 'Karnataka',
        rating: 4.6,
        reviews: 234,
        image: 'https://example.com/organic-pesticide.jpg',
        description: 'Natural pesticide safe for organic farming',
        inStock: true,
        discount: 10,
        originalPrice: 500,
      },
    ];

    const mockMarketPrices = [
      {
        id: 1,
        crop: 'Wheat',
        currentPrice: 2200,
        previousPrice: 2050,
        change: '+150',
        changePercent: '+7.3%',
        trend: 'up',
        location: 'Punjab Mandi',
        unit: 'quintal',
      },
      {
        id: 2,
        crop: 'Rice',
        currentPrice: 1800,
        previousPrice: 1850,
        change: '-50',
        changePercent: '-2.7%',
        trend: 'down',
        location: 'Haryana Mandi',
        unit: 'quintal',
      },
      {
        id: 3,
        crop: 'Cotton',
        currentPrice: 6500,
        previousPrice: 6200,
        change: '+300',
        changePercent: '+4.8%',
        trend: 'up',
        location: 'Gujarat Mandi',
        unit: 'quintal',
      },
    ];

    const mockTrendingProducts = [
      {
        id: 1,
        name: 'Drip Irrigation Kit',
        category: 'irrigation',
        price: 15000,
        unit: 'kit',
        trending: 'hot',
        image: 'https://example.com/drip-kit.jpg',
      },
      {
        id: 2,
        name: 'Bio Fertilizer Pack',
        category: 'fertilizers',
        price: 1200,
        unit: 'pack',
        trending: 'trending',
        image: 'https://example.com/bio-fertilizer.jpg',
      },
    ];

    setProducts(mockProducts);
    setMarketPrices(mockMarketPrices);
    setTrendingProducts(mockTrendingProducts);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadMarketplaceData();
    setRefreshing(false);
  };

  const categories = [
    {id: 'all', name: 'All', icon: 'apps'},
    {id: 'seeds', name: 'Seeds', icon: 'sprout'},
    {id: 'fertilizers', name: 'Fertilizers', icon: 'leaf'},
    {id: 'pesticides', name: 'Pesticides', icon: 'bug'},
    {id: 'equipment', name: 'Equipment', icon: 'wrench'},
    {id: 'irrigation', name: 'Irrigation', icon: 'water'},
    {id: 'crops', name: 'Crops', icon: 'grain'},
  ];

  const getCategoryIcon = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.icon : 'package';
  };

  const getTrendIcon = (trend) => {
    return trend === 'up' ? '📈' : '📉';
  };

  const getTrendColor = (trend) => {
    return trend === 'up' ? theme.colors.success : theme.colors.error;
  };

  const renderProduct = ({item}) => (
    <Card style={[styles.productCard, {backgroundColor: theme.colors.surface}]}>
      <Card.Content>
        <View style={styles.productHeader}>
          <Image source={{uri: item.image}} style={styles.productImage} />
          <View style={styles.productInfo}>
            <Text style={[styles.productName, {color: theme.colors.onSurface}]}>
              {item.name}
            </Text>
            <Text style={[styles.productSeller, {color: theme.colors.onSurfaceVariant}]}>
              {item.seller}
            </Text>
            <View style={styles.ratingContainer}>
              <Icon name="star" size={16} color={theme.colors.warning} />
              <Text style={[styles.rating, {color: theme.colors.onSurfaceVariant}]}>
                {item.rating} ({item.reviews})
              </Text>
            </View>
          </View>
          <View style={styles.productPrice}>
            {item.discount > 0 && (
              <Text style={[styles.originalPrice, {color: theme.colors.onSurfaceVariant}]}>
                ₹{item.originalPrice}
              </Text>
            )}
            <Text style={[styles.currentPrice, {color: theme.colors.price}]}>
              ₹{item.price}
            </Text>
            <Text style={[styles.priceUnit, {color: theme.colors.onSurfaceVariant}]}>
              /{item.unit}
            </Text>
            {item.discount > 0 && (
              <View style={[styles.discountBadge, {backgroundColor: theme.colors.discount}]}>
                <Text style={[styles.discountText, {color: theme.colors.onPrimary}]}>
                  {item.discount}% OFF
                </Text>
              </View>
            )}
          </View>
        </View>

        <Text style={[styles.productDescription, {color: theme.colors.onSurfaceVariant}]}>
          {item.description}
        </Text>

        <View style={styles.productFooter}>
          <View style={styles.locationContainer}>
            <Icon name="map-marker" size={16} color={theme.colors.primary} />
            <Text style={[styles.locationText, {color: theme.colors.onSurfaceVariant}]}>
              {item.location}
            </Text>
          </View>
          <View style={styles.stockStatus}>
            <Icon
              name={item.inStock ? 'check-circle' : 'close-circle'}
              size={16}
              color={item.inStock ? theme.colors.success : theme.colors.error}
            />
            <Text
              style={[
                styles.stockText,
                {color: item.inStock ? theme.colors.success : theme.colors.error},
              ]}>
              {item.inStock ? 'In Stock' : 'Out of Stock'}
            </Text>
          </View>
        </View>
      </Card.Content>

      <Card.Actions style={styles.productActions}>
        <Button
          mode="outlined"
          onPress={() => navigation.navigate('ProductDetail', {product: item})}
          style={styles.actionButton}>
          View Details
        </Button>
        <Button
          mode="contained"
          onPress={() => navigation.navigate('Chat', {seller: item.seller})}
          style={[styles.actionButton, {backgroundColor: theme.colors.primary}]}
          disabled={!item.inStock}>
          Chat with Seller
        </Button>
      </Card.Actions>
    </Card>
  );

  const renderMarketPrice = ({item}) => (
    <Card style={[styles.priceCard, {backgroundColor: theme.colors.surface}]}>
      <Card.Content>
        <View style={styles.priceHeader}>
          <View style={styles.priceInfo}>
            <Text style={[styles.cropName, {color: theme.colors.onSurface}]}>
              {item.crop}
            </Text>
            <Text style={[styles.locationName, {color: theme.colors.onSurfaceVariant}]}>
              {item.location}
            </Text>
          </View>
          <View style={styles.priceChange}>
            <Text style={styles.trendIcon}>{getTrendIcon(item.trend)}</Text>
            <Text
              style={[
                styles.changeAmount,
                {color: getTrendColor(item.trend)},
              ]}>
              {item.change}
            </Text>
            <Text
              style={[
                styles.changePercent,
                {color: getTrendColor(item.trend)},
              ]}>
              {item.changePercent}
            </Text>
          </View>
        </View>
        <View style={styles.priceDetails}>
          <Text style={[styles.currentPrice, {color: theme.colors.price}]}>
            ₹{item.currentPrice.toLocaleString()}
          </Text>
          <Text style={[styles.priceUnit, {color: theme.colors.onSurfaceVariant}]}>
            /{item.unit}
          </Text>
        </View>
      </Card.Content>
    </Card>
  );

  const renderTrendingProduct = ({item}) => (
    <TouchableOpacity
      style={[styles.trendingCard, {backgroundColor: theme.colors.surface}]}
      onPress={() => navigation.navigate('ProductDetail', {product: item})}>
      <Image source={{uri: item.image}} style={styles.trendingImage} />
      <View style={styles.trendingOverlay}>
        <View style={[styles.trendingBadge, {backgroundColor: theme.colors.trending}]}>
          <Text style={[styles.trendingText, {color: theme.colors.onPrimary}]}>
            {item.trending === 'hot' ? '🔥 HOT' : '📈 TRENDING'}
          </Text>
        </View>
      </View>
      <View style={styles.trendingInfo}>
        <Text style={[styles.trendingName, {color: theme.colors.onSurface}]}>
          {item.name}
        </Text>
        <Text style={[styles.trendingPrice, {color: theme.colors.price}]}>
          ₹{item.price.toLocaleString()}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, {backgroundColor: theme.colors.background}]}>
      {/* Header */}
      <LinearGradient
        colors={[theme.colors.secondary, theme.colors.secondaryVariant]}
        style={styles.header}>
        <Text style={styles.headerTitle}>🛒 {t('marketplace')}</Text>
        <Text style={styles.headerSubtitle}>Buy & Sell Agricultural Products</Text>
      </LinearGradient>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search products, sellers, or categories..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchBar}
          iconColor={theme.colors.primary}
        />
      </View>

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
              size={24}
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

      {/* Market Prices */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
          📊 Live Market Prices
        </Text>
        <FlatList
          data={marketPrices}
          renderItem={renderMarketPrice}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.pricesList}
        />
      </View>

      {/* Trending Products */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
          🔥 Trending Products
        </Text>
        <FlatList
          data={trendingProducts}
          renderItem={renderTrendingProduct}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.trendingList}
        />
      </View>

      {/* Products List */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={[styles.sectionTitle, {color: theme.colors.onSurface}]}>
            📦 Available Products
          </Text>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => navigation.navigate('Filters')}>
            <Icon name="filter-variant" size={20} color={theme.colors.primary} />
            <Text style={[styles.filterText, {color: theme.colors.primary}]}>
              Filters
            </Text>
          </TouchableOpacity>
        </View>
        <FlatList
          data={products.filter(product =>
            selectedCategory === 'all' ? true : product.category === selectedCategory
          )}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id.toString()}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={styles.productsList}
        />
      </View>

      {/* Action FABs */}
      <View style={styles.fabContainer}>
        <FAB
          icon="plus"
          style={[styles.fab, {backgroundColor: theme.colors.primary}]}
          onPress={() => navigation.navigate('SellProduct')}
        />
        <FAB
          icon="cart"
          style={[styles.fab, styles.cartFab, {backgroundColor: theme.colors.secondary}]}
          onPress={() => navigation.navigate('Cart')}
        />
      </View>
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
  searchContainer: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  searchBar: {
    borderRadius: 12,
    elevation: 2,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  categoryButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 25,
    marginRight: 12,
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 8,
  },
  section: {
    marginBottom: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.05)',
  },
  filterText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 4,
  },
  pricesList: {
    paddingHorizontal: 16,
  },
  priceCard: {
    width: 200,
    marginRight: 12,
    borderRadius: 12,
    elevation: 2,
  },
  priceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  priceInfo: {
    flex: 1,
  },
  cropName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  locationName: {
    fontSize: 12,
    opacity: 0.8,
  },
  priceChange: {
    alignItems: 'flex-end',
  },
  trendIcon: {
    fontSize: 16,
    marginBottom: 2,
  },
  changeAmount: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  changePercent: {
    fontSize: 12,
    fontWeight: '500',
  },
  priceDetails: {
    flexDirection: 'row',
    alignItems: 'baseline',
  },
  currentPrice: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  priceUnit: {
    fontSize: 14,
    marginLeft: 4,
  },
  trendingList: {
    paddingHorizontal: 16,
  },
  trendingCard: {
    width: 150,
    height: 120,
    marginRight: 12,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 2,
  },
  trendingImage: {
    width: '100%',
    height: '100%',
  },
  trendingOverlay: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  trendingBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  trendingText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  trendingInfo: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 8,
  },
  trendingName: {
    fontSize: 12,
    fontWeight: '600',
    color: 'white',
    marginBottom: 2,
  },
  trendingPrice: {
    fontSize: 14,
    fontWeight: 'bold',
    color: 'white',
  },
  productsList: {
    paddingHorizontal: 16,
    paddingBottom: 100,
  },
  productCard: {
    marginBottom: 16,
    borderRadius: 16,
    elevation: 4,
  },
  productHeader: {
    flexDirection: 'row',
    marginBottom: 12,
  },
  productImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  productInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  productSeller: {
    fontSize: 14,
    opacity: 0.8,
    marginBottom: 4,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  rating: {
    fontSize: 12,
    marginLeft: 4,
  },
  productPrice: {
    alignItems: 'flex-end',
  },
  originalPrice: {
    fontSize: 12,
    textDecorationLine: 'line-through',
    marginBottom: 2,
  },
  currentPrice: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  discountBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  discountText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  productDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  productFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  locationContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 12,
    marginLeft: 4,
  },
  stockStatus: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  stockText: {
    fontSize: 12,
    marginLeft: 4,
  },
  productActions: {
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  actionButton: {
    flex: 1,
    marginHorizontal: 4,
  },
  fabContainer: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
  fab: {
    marginBottom: 16,
  },
  cartFab: {
    marginBottom: 0,
  },
});

export default MarketplaceScreen;
