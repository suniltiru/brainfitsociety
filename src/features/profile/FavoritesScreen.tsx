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

import { useAppTheme } from '../../theme/useAppTheme';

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
  const { colors, spacing, typography, borderRadius, shadows } = useAppTheme();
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
      case 'video': return colors.semantic.error;
      case 'book': return colors.accent.main;
      case 'quote': return colors.secondary.main;
      case 'article': return colors.primary.main;
      case 'meditation': return colors.semantic.success;
      default: return colors.neutral[500];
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

  const styles = getStyles(colors, spacing, typography, borderRadius, shadows);

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient
        colors={[colors.primary.main, colors.primary.light]}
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
                placeholderTextColor={colors.neutral[400]}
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
                    textColor={colors.primary.main}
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

const getStyles = (colors: any, spacing: any, typography: any, borderRadius: any, shadows: any) => StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.lg,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.neutral.white + '20',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  backButtonText: {
    fontSize: 20,
    color: colors.neutral.white,
    fontWeight: '600',
  },
  headerContent: {
    flex: 1,
  },
  headerTitle: {
    ...typography.h2,
    color: colors.neutral.white,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    ...typography.body2,
    color: colors.neutral.white,
    opacity: 0.9,
  },
  contentContainer: {
    flex: 1,
    backgroundColor: colors.neutral[50],
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingTop: spacing.md,          // Reduced from spacing.lg
  },
  searchContainer: {
    paddingHorizontal: spacing.md,   // Reduced from spacing.lg  
    marginBottom: spacing.md,        // Reduced from spacing.lg
  },
  searchWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.md,   // Use design system value
    paddingHorizontal: spacing.md,
    ...shadows.sm,                   // Use design system shadow
  },
  searchIcon: {
    fontSize: 16,
    marginRight: spacing.sm,
  },
  searchInput: {
    ...typography.bodyLarge,
    flex: 1,
    paddingVertical: spacing.sm,     // Reduced from spacing.md
    color: colors.neutral[900],
  },
  clearSearch: {
    padding: spacing.xs,             // Reduced padding
  },
  clearSearchText: {
    fontSize: 18,
    color: colors.neutral[400],
  },
  categoriesContainer: {
    maxHeight: 50,                   // Reduced height
    marginBottom: spacing.md,        // Reduced from spacing.lg
  },
  categoriesContent: {
    paddingHorizontal: spacing.md,   // Reduced from spacing.lg
    gap: spacing.xs,                 // Reduced gap
  },
  categoryChip: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.full,
    paddingHorizontal: spacing.sm,   // Reduced padding
    paddingVertical: spacing.xs,     // Reduced padding
    borderWidth: 1,
    borderColor: colors.neutral[300],
  },
  categoryChipSelected: {
    backgroundColor: colors.primary.main,
    borderColor: colors.primary.main,
  },
  categoryChipText: {
    ...typography.bodySmall,         // Smaller text
    color: colors.neutral[700],
    fontWeight: '500',
  },
  categoryChipTextSelected: {
    color: colors.neutral.white,
    fontWeight: '600',
  },
  favoritesContainer: {
    flex: 1,
    paddingHorizontal: spacing.md,   // Reduced from spacing.lg
  },
  listHeader: {
    marginBottom: spacing.sm,        // Reduced from spacing.md
  },
  resultsCount: {
    ...typography.bodySmall,
    color: colors.neutral[600],
    fontWeight: '500',
  },
  listContent: {
    paddingBottom: spacing.lg,       // Reduced from spacing.xl
  },
  favoriteCard: {
    backgroundColor: colors.neutral.white,
    borderRadius: borderRadius.md,
    padding: spacing.md,              // Reduced from spacing.lg (24px to 16px)
    marginBottom: spacing.sm,         // Reduced from spacing.md (16px to 12px)
    marginHorizontal: spacing.xs,     // Added horizontal margin to reduce content padding
    shadowColor: colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 2,                     // Reduced shadow for cleaner look
    },
    shadowOpacity: 0.08,             // Reduced opacity for subtlety
    shadowRadius: 4,                 // Reduced blur
    elevation: 3,                    // Reduced elevation
  },
  favoriteHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,         // Reduced from spacing.md
  },
  typeIcon: {
    width: 36,                       // Slightly smaller icon
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.sm,         // Reduced from spacing.md
  },
  typeIconText: {
    fontSize: 16,                    // Slightly smaller emoji
  },
  favoriteInfo: {
    flex: 1,
  },
  favoriteTitle: {
    ...typography.headlineSmall,     // More appropriate heading size
    color: colors.neutral[900],
    marginBottom: spacing.xs,        // Reduced spacing
    lineHeight: 22,                  // Better line height
  },
  favoriteCategory: {
    ...typography.bodySmall,         // Smaller category text
    color: colors.primary.main,
    fontWeight: '600',
  },
  removeButton: {
    width: 28,                       // Slightly larger touch target
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.neutral[100],  // Softer background
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeButtonText: {
    fontSize: 16,
    color: colors.neutral[600],
    fontWeight: 'bold',
  },
  favoriteDescription: {
    ...typography.bodyMedium,
    color: colors.neutral[600],
    lineHeight: 20,
    marginBottom: spacing.sm,        // Reduced spacing
  },
  favoriteFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',          // Better alignment
    marginTop: spacing.xs,           // Added small top margin
  },
  favoriteMetadata: {
    flex: 1,
  },
  metadataText: {
    ...typography.caption,
    color: colors.neutral[500],
    marginBottom: 2,
  },
  dateAdded: {
    ...typography.caption,
    color: colors.neutral[400],
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: spacing.xl * 2,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    ...typography.h3,
    color: colors.neutral[600],
    marginBottom: spacing.sm,
  },
  emptyDescription: {
    ...typography.body2,
    color: colors.neutral[500],
    textAlign: 'center',
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  clearFiltersButton: {
    borderColor: colors.primary.main,
    borderRadius: 12,
  },
  snackbar: {
    backgroundColor: colors.neutral[800],
  },
});

export default FavoritesScreen;
