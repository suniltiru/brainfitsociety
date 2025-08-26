import React, { useState } from 'react';
import { View, ScrollView, StyleSheet, FlatList } from 'react-native';
import { Card, Text as PaperText, Button, Chip, Searchbar, Divider } from 'react-native-paper';
import { useThemeMode } from '../../app/ThemeContext';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';

interface FavoriteItem {
  id: string;
  type: 'video' | 'book' | 'quote' | 'article';
  title: string;
  description: string;
  category: string;
  dateAdded: string;
  url?: string;
}

const FavoritesScreen = () => {
  const { theme } = useThemeMode();
  const navigation = useNavigation<any>();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Mock favorites data
  const favorites: FavoriteItem[] = [
    {
      id: '1',
      type: 'video',
      title: 'Mindfulness for Beginners',
      description: 'A guided introduction to mindfulness meditation',
      category: 'Mind',
      dateAdded: '2025-08-15',
      url: 'https://youtube.com/watch?v=example1'
    },
    {
      id: '2',
      type: 'book',
      title: 'The Power of Now',
      description: 'Eckhart Tolle\'s guide to spiritual enlightenment',
      category: 'Books',
      dateAdded: '2025-08-14',
    },
    {
      id: '3',
      type: 'quote',
      title: 'Maya Angelou Quote',
      description: '"Try to be a rainbow in someone\'s cloud."',
      category: 'Quotes',
      dateAdded: '2025-08-13',
    },
    {
      id: '4',
      type: 'video',
      title: 'Breathing Techniques for Anxiety',
      description: 'Simple breathing exercises to reduce anxiety',
      category: 'Mind',
      dateAdded: '2025-08-12',
      url: 'https://youtube.com/watch?v=example2'
    },
  ];

  const categories = ['all', 'Mind', 'Books', 'Quotes', 'Videos'];

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollContent: {
      padding: 16,
      paddingBottom: 100,
    },
    headerCard: {
      marginBottom: 16,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 2,
      overflow: 'hidden',
    },
    headerGradient: {
      padding: 20,
      alignItems: 'center',
    },
    headerTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      color: '#FFFFFF',
      fontFamily: theme.fonts.heading,
      marginBottom: 8,
    },
    headerSubtitle: {
      fontSize: 14,
      color: '#FFFFFF',
      fontFamily: theme.fonts.regular,
      opacity: 0.9,
      textAlign: 'center',
    },
    searchContainer: {
      marginBottom: 16,
    },
    searchBar: {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 2,
    },
    categoriesContainer: {
      marginBottom: 16,
    },
    categoryTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.colors.text,
      fontFamily: theme.fonts.heading,
      marginBottom: 12,
    },
    categoryChip: {
      margin: 4,
      backgroundColor: theme.colors.surface,
    },
    selectedCategoryChip: {
      backgroundColor: theme.colors.primary,
    },
    chipContainer: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    favoriteCard: {
      marginBottom: 12,
      backgroundColor: theme.colors.surface,
      borderRadius: theme.roundness * 2,
      elevation: 2,
      padding: 16,
    },
    favoriteHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 8,
    },
    favoriteTitle: {
      fontSize: 16,
      fontWeight: 'bold',
      color: theme.colors.primary,
      fontFamily: theme.fonts.heading,
      flex: 1,
      marginRight: 8,
    },
    favoriteType: {
      fontSize: 12,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      backgroundColor: theme.colors.accent + '20',
      paddingHorizontal: 8,
      paddingVertical: 4,
      borderRadius: theme.roundness,
      textTransform: 'uppercase',
    },
    favoriteDescription: {
      fontSize: 14,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      marginBottom: 8,
      lineHeight: 20,
    },
    favoriteFooter: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    favoriteDate: {
      fontSize: 12,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      opacity: 0.7,
    },
    favoriteCategory: {
      fontSize: 12,
      color: theme.colors.primary,
      fontFamily: theme.fonts.regular,
      fontWeight: 'bold',
    },
    actionButtons: {
      flexDirection: 'row',
      gap: 8,
      marginTop: 8,
    },
    actionButton: {
      flex: 1,
      borderRadius: theme.roundness,
    },
    emptyState: {
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 40,
    },
    emptyText: {
      fontSize: 16,
      color: theme.colors.text,
      fontFamily: theme.fonts.regular,
      textAlign: 'center',
      marginBottom: 16,
      opacity: 0.7,
    },
    emptyButton: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.roundness * 2,
    },
  });

  const filteredFavorites = favorites.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'video': return 'play-circle';
      case 'book': return 'book-open';
      case 'quote': return 'format-quote-close';
      case 'article': return 'file-document';
      default: return 'heart';
    }
  };

  const renderFavoriteItem = ({ item }: { item: FavoriteItem }) => (
    <Card style={styles.favoriteCard}>
      <View style={styles.favoriteHeader}>
        <PaperText style={styles.favoriteTitle}>{item.title}</PaperText>
        <PaperText style={styles.favoriteType}>{item.type}</PaperText>
      </View>
      
      <PaperText style={styles.favoriteDescription}>{item.description}</PaperText>
      
      <View style={styles.favoriteFooter}>
        <PaperText style={styles.favoriteDate}>Added: {item.dateAdded}</PaperText>
        <PaperText style={styles.favoriteCategory}>{item.category}</PaperText>
      </View>
      
      <View style={styles.actionButtons}>
        <Button
          mode="outlined"
          style={styles.actionButton}
          onPress={() => {
            // TODO: Open/view content
            console.log('View:', item.title);
          }}
          icon={getTypeIcon(item.type)}
        >
          View
        </Button>
        <Button
          mode="outlined"
          style={styles.actionButton}
          onPress={() => {
            // TODO: Remove from favorites
            console.log('Remove:', item.title);
          }}
          icon="heart-remove"
        >
          Remove
        </Button>
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <Card style={styles.headerCard}>
          <LinearGradient
            colors={[theme.colors.primary, theme.colors.accent]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.headerGradient}
          >
            <PaperText style={styles.headerTitle}>Your Favorites</PaperText>
            <PaperText style={styles.headerSubtitle}>
              Saved inspiration and helpful resources
            </PaperText>
          </LinearGradient>
        </Card>

        {/* Search */}
        <View style={styles.searchContainer}>
          <Searchbar
            placeholder="Search favorites..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={styles.searchBar}
            iconColor={theme.colors.primary}
          />
        </View>

        {/* Categories */}
        <View style={styles.categoriesContainer}>
          <PaperText style={styles.categoryTitle}>Categories</PaperText>
          <View style={styles.chipContainer}>
            {categories.map((category) => (
              <Chip
                key={category}
                selected={selectedCategory === category}
                onPress={() => setSelectedCategory(category)}
                style={[
                  styles.categoryChip,
                  selectedCategory === category && styles.selectedCategoryChip
                ]}
                textStyle={{
                  color: selectedCategory === category ? '#FFFFFF' : theme.colors.text
                }}
              >
                {category === 'all' ? 'All' : category}
              </Chip>
            ))}
          </View>
        </View>

        <Divider style={{ marginBottom: 16 }} />

        {/* Favorites List */}
        {filteredFavorites.length > 0 ? (
          <FlatList
            data={filteredFavorites}
            renderItem={renderFavoriteItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <View style={styles.emptyState}>
            <PaperText style={styles.emptyText}>
              {searchQuery || selectedCategory !== 'all' 
                ? 'No favorites match your search'
                : 'No favorites saved yet'
              }
            </PaperText>
            <Button
              mode="contained"
              style={styles.emptyButton}
              onPress={() => {
                // TODO: Navigate to library or inspiration section
                console.log('Browse content');
              }}
              icon="magnify"
            >
              Browse Content
            </Button>
          </View>
        )}

      </ScrollView>
    </View>
  );
};

export default FavoritesScreen;
