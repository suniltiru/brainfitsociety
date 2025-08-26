// Enhanced Favorites Screen - Design-Compliant
import React, { useState } from 'react';
import { 
  View, 
  ScrollView, 
  StyleSheet, 
  FlatList, 
  Text,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
} from 'react-native';
import { Button, Snackbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

import { Colors, Typography, Spacing } from '../../theme/EnhancedDesignSystem';

interface FavoriteItem {
  id: string;
  type: 'video' | 'book' | 'quote' | 'article' | 'meditation';
  title: string;
  description: string;
  category: string;
  dateAdded: string;
  url?: string;
  author?: string;
  duration?: string;
}

const FavoritesScreen = () => {
  const navigation = useNavigation();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Mock favorites data
  const favorites: FavoriteItem[] = [
    {
      id: '1',
      type: 'video',
      title: 'Mindfulness for Beginners',
      description: 'A comprehensive guide to starting your mindfulness journey',
      category: 'Mindfulness',
      dateAdded: '2025-08-15',
      duration: '12 min',
      url: 'https://youtube.com/watch?v=example1'
    },
    {
      id: '2',
      type: 'book',
      title: 'The Power of Now',
      description: 'Eckhart Tolle\'s transformative guide to spiritual awakening',
      category: 'Books',
      dateAdded: '2025-08-14',
      author: 'Eckhart Tolle',
    },
    {
      id: '3',
      type: 'quote',
      title: 'Maya Angelou Quote',
      description: '"Try to be a rainbow in someone\'s cloud."',
      category: 'Inspiration',
      dateAdded: '2025-08-13',
      author: 'Maya Angelou',
    },
    {
      id: '4',
      type: 'meditation',
      title: 'Morning Energy Meditation',
      description: 'Start your day with positive energy and intention',
      category: 'Meditations',
      dateAdded: '2025-08-12',
      duration: '8 min',
    },
    {
      id: '5',
      type: 'article',
      title: 'Science of Happiness',
      description: 'Research-backed strategies for increasing well-being',
      category: 'Science',
      dateAdded: '2025-08-11',
      author: 'Dr. Sarah Johnson',
    },
    {
      id: '6',
      type: 'video',
      title: 'Breathing Techniques for Anxiety',
      description: 'Simple yet effective breathing exercises to calm anxiety',
      category: 'Wellness',
      dateAdded: '2025-08-10',
      duration: '15 min',
    },
  ];

  const categories = ['all', 'Mindfulness', 'Books', 'Inspiration', 'Meditations', 'Science', 'Wellness'];

  const filteredFavorites = favorites.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return '🎥';
      case 'book': return '📚';
      case 'quote': return '💭';
      case 'article': return '📄';
      case 'meditation': return '🧘‍♀️';
      default: return '📌';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'video': return Colors.semantic.error;
      case 'book': return Colors.tertiary.main;
      case 'quote': return Colors.secondary.main;
      case 'article': return Colors.primary.main;
      case 'meditation': return Colors.semantic.success;
      default: return Colors.neutral[500];
    }
  };

  const handleRemoveFavorite = (itemId: string) => {
    setSnackbarMessage('Removed from favorites');
    setShowSnackbar(true);
    // In real app, update state/API
  };

  const handleOpenItem = (item: FavoriteItem) => {
    setSnackbarMessage(`Opening: ${item.title}`);
    setShowSnackbar(true);
    // In real app, navigate to content or open URL
  };

  const renderCategoryChip = (category: string) => (
    <TouchableOpacity
      key={category}
      style={[
        styles.categoryChip,
        selectedCategory === category && styles.categoryChipSelected
      ]}
      onPress={() => setSelectedCategory(category)}
    >
      <Text style={[
        styles.categoryChipText,
        selectedCategory === category && styles.categoryChipTextSelected
      ]}>
        {category === 'all' ? 'All' : category}
      </Text>
    </TouchableOpacity>
  );

  const renderFavoriteItem = ({ item }: { item: FavoriteItem }) => (
    <TouchableOpacity
      style={styles.favoriteCard}
      onPress={() => handleOpenItem(item)}
      activeOpacity={0.7}
    >
      <View style={styles.favoriteHeader}>
        <View style={[styles.typeIcon, { backgroundColor: getTypeColor(item.type) + '20' }]}>
          <Text style={styles.typeIconText}>{getTypeIcon(item.type)}</Text>
        </View>
        <View style={styles.favoriteInfo}>
          <Text style={styles.favoriteTitle} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.favoriteCategory}>{item.category}</Text>
        </View>
        <TouchableOpacity
          style={styles.removeButton}
          onPress={() => handleRemoveFavorite(item.id)}
        >
          <Text style={styles.removeButtonText}>×</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.favoriteDescription} numberOfLines={3}>
        {item.description}
      </Text>

      <View style={styles.favoriteFooter}>
        <View style={styles.favoriteMetadata}>
          {item.author && (
            <Text style={styles.metadataText}>By {item.author}</Text>
          )}
          {item.duration && (
            <Text style={styles.metadataText}>{item.duration}</Text>
          )}
        </View>
        <Text style={styles.dateAdded}>
          {new Date(item.dateAdded).toLocaleDateString()}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[Colors.primary.main, Colors.primary.light]}
        style={styles.backgroundGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton} 
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>My Favorites</Text>
            <Text style={styles.headerSubtitle}>
              Your saved wellness content
            </Text>
          </View>
        </View>

        <View style={styles.contentContainer}>
          {/* Search Bar */}
          <View style={styles.searchContainer}>
            <View style={styles.searchWrapper}>
              <Text style={styles.searchIcon}>🔍</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Search favorites..."
                placeholderTextColor={Colors.neutral[400]}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity
                  style={styles.clearSearch}
                  onPress={() => setSearchQuery('')}
                >
                  <Text style={styles.clearSearchText}>×</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>

          {/* Category Filters */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesContainer}
            contentContainerStyle={styles.categoriesContent}
          >
            {categories.map(renderCategoryChip)}
          </ScrollView>

          {/* Favorites List */}
          <View style={styles.favoritesContainer}>
            {filteredFavorites.length > 0 ? (
              <>
                <View style={styles.listHeader}>
                  <Text style={styles.resultsCount}>
                    {filteredFavorites.length} item{filteredFavorites.length !== 1 ? 's' : ''}
                  </Text>
                </View>
                <FlatList
                  data={filteredFavorites}
                  renderItem={renderFavoriteItem}
                  keyExtractor={item => item.id}
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={styles.listContent}
                />
              </>
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyIcon}>💝</Text>
                <Text style={styles.emptyTitle}>No favorites found</Text>
                <Text style={styles.emptyDescription}>
                  {searchQuery || selectedCategory !== 'all' 
                    ? 'Try adjusting your search or filters'
                    : 'Start saving content you love to see it here'
                  }
                </Text>
                {(searchQuery || selectedCategory !== 'all') && (
                  <Button
                    mode="outlined"
                    onPress={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    style={styles.clearFiltersButton}
                    textColor={Colors.primary.main}
                  >
                    Clear filters
                  </Button>
                )}
              </View>
            )}
          </View>
        </View>

        {/* Snackbar */}
        <Snackbar
          visible={showSnackbar}
          onDismiss={() => setShowSnackbar(false)}
          duration={3000}
          style={styles.snackbar}
        >
          {snackbarMessage}
        </Snackbar>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.neutral.white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  backButtonText: {
    fontSize: 20,
    color: Colors.neutral.white,
    fontWeight: '600',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    ...Typography.h2,
    color: Colors.neutral.white,
    marginBottom: Spacing.xs,
  },
  headerSubtitle: {
    ...Typography.body2,
    color: Colors.neutral.white,
    opacity: 0.9,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: Colors.neutral[50],
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: Spacing.lg,
  },
  searchContainer: {
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.lg,
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.neutral.white,
    borderRadius: 12,
    paddingHorizontal: Spacing.md,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  searchIcon: {
    fontSize: 16,
    marginRight: Spacing.sm,
  },
  searchInput: {
    ...Typography.body1,
    flex: 1,
    paddingVertical: Spacing.md,
    color: Colors.neutral[900],
  },
  clearSearch: {
    padding: Spacing.sm,
  },
  clearSearchText: {
    fontSize: 18,
    color: Colors.neutral[400],
  },
  categoriesContainer: {
    maxHeight: 60,
    marginBottom: Spacing.lg,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.lg,
    gap: Spacing.sm,
  },
  categoryChip: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 20,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.neutral[300],
  },
  categoryChipSelected: {
    backgroundColor: Colors.primary.main,
    borderColor: Colors.primary.main,
  },
  categoryChipText: {
    ...Typography.body2,
    color: Colors.neutral[700],
    fontWeight: '500',
  },
  categoryChipTextSelected: {
    color: Colors.neutral.white,
    fontWeight: '600',
  },
  favoritesContainer: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
  },
  listHeader: {
    marginBottom: Spacing.md,
  },
  resultsCount: {
    ...Typography.caption,
    color: Colors.neutral[600],
  },
  listContent: {
    paddingBottom: Spacing.xl,
  },
  favoriteCard: {
    backgroundColor: Colors.neutral.white,
    borderRadius: 16,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    shadowColor: Colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 6,
  },
  favoriteHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Spacing.md,
  },
  typeIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  typeIconText: {
    fontSize: 18,
  },
  favoriteInfo: {
    flex: 1,
  },
  favoriteTitle: {
    ...Typography.h4,
    color: Colors.neutral[900],
    marginBottom: Spacing.xs,
  },
  favoriteCategory: {
    ...Typography.caption,
    color: Colors.primary.main,
    fontWeight: '600',
  },
  removeButton: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.neutral[200],
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    fontSize: 16,
    color: Colors.neutral[600],
    fontWeight: 'bold',
  },
  favoriteDescription: {
    ...Typography.body2,
    color: Colors.neutral[600],
    lineHeight: 20,
    marginBottom: Spacing.md,
  },
  favoriteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  favoriteMetadata: {
    flex: 1,
  },
  metadataText: {
    ...Typography.caption,
    color: Colors.neutral[500],
    marginBottom: 2,
  },
  dateAdded: {
    ...Typography.caption,
    color: Colors.neutral[400],
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.xl * 2,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: Spacing.lg,
  },
  emptyTitle: {
    ...Typography.h3,
    color: Colors.neutral[600],
    marginBottom: Spacing.sm,
  },
  emptyDescription: {
    ...Typography.body2,
    color: Colors.neutral[500],
    textAlign: 'center',
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.xl,
  },
  clearFiltersButton: {
    borderColor: Colors.primary.main,
    borderRadius: 12,
  },
  snackbar: {
    backgroundColor: Colors.neutral[800],
  },
});

export default FavoritesScreen;
