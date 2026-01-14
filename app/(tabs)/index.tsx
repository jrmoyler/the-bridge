import React, { useState, useMemo, useCallback } from 'react';
import { View, FlatList, RefreshControl, StyleSheet, Text } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { SearchBar } from '@/components/SearchBar';
import { FilterTabs } from '@/components/FilterTabs';
import { CategoryFilter } from '@/components/CategoryFilter';
import { ToolCard } from '@/components/ToolCard';
import { HolographicCard } from '@/components/HolographicCard';
import { ToolDetailModal } from '@/components/ToolDetailModal';
import { OnboardingTour } from '@/components/OnboardingTour';
import { tools, getToolCountByCategory } from '@/data/tools';
import { Tool, FilterType, ToolCategory } from '@/types/tool';
import { useColors } from '@/hooks/use-colors';
import Fuse from 'fuse.js';

/**
 * The Bridge - Home Screen
 * 
 * A high-end discovery app for AI-literacy featuring:
 * - The Concierge (fuzzy search bar)
 * - The Library (1050+ AI tools)
 * - Category filtering (12 categories)
 * - Premium Vault (holographic shimmer cards)
 * - Onboarding Tour (first-time users)
 */
export default function HomeScreen() {
  const colors = useColors();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [activeCategory, setActiveCategory] = useState<ToolCategory | 'all'>('all');
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // Get tool counts by category
  const toolCounts = useMemo(() => getToolCountByCategory(), []);

  // Configure Fuse.js for fuzzy search
  const fuse = useMemo(
    () =>
      new Fuse(tools, {
        keys: ['name', 'description', 'category'],
        threshold: 0.4,
        includeScore: true,
      }),
    []
  );

  // Filter and search tools
  const filteredTools = useMemo(() => {
    let result = tools;

    // Apply premium/core filter
    if (activeFilter === 'core') {
      result = result.filter((t) => !t.isPremium);
    } else if (activeFilter === 'premium') {
      result = result.filter((t) => t.isPremium);
    }

    // Apply category filter
    if (activeCategory !== 'all') {
      result = result.filter((t) => t.category === activeCategory);
    }

    // Apply search
    if (searchQuery.trim()) {
      const searchResults = fuse.search(searchQuery);
      const searchedIds = new Set(searchResults.map((r) => r.item.id));
      result = result.filter((t) => searchedIds.has(t.id));
    }

    return result;
  }, [searchQuery, activeFilter, activeCategory, fuse]);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    // Simulate refresh
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const handleToolPress = useCallback((tool: Tool) => {
    setSelectedTool(tool);
  }, []);

  const handleModalClose = useCallback(() => {
    setSelectedTool(null);
  }, []);

  const renderToolCard = useCallback(
    ({ item, index }: { item: Tool; index: number }) => {
      if (item.isPremium) {
        return (
          <HolographicCard
            tool={item}
            onPress={handleToolPress}
            delay={index * 50}
          />
        );
      }
      return (
        <ToolCard
          tool={item}
          onPress={handleToolPress}
          delay={index * 50}
        />
      );
    },
    [handleToolPress]
  );

  const keyExtractor = useCallback((item: Tool) => item.id, []);

  const renderListHeader = useCallback(() => (
    <View>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <SearchBar onSearch={setSearchQuery} />
      </View>

      {/* Filter Tabs */}
      <View style={styles.filterContainer}>
        <FilterTabs
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
        />
      </View>

      {/* Category Filter */}
      <View style={styles.categoryContainer}>
        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          toolCounts={toolCounts}
        />
      </View>

      {/* Results Count */}
      <View style={styles.resultsContainer}>
        <Text
          style={[
            styles.resultsText,
            {
              color: colors.muted,
            },
          ]}
        >
          {filteredTools.length} {filteredTools.length === 1 ? 'tool' : 'tools'} found
        </Text>
      </View>
    </View>
  ), [activeFilter, activeCategory, toolCounts, filteredTools.length, colors.muted]);

  return (
    <ScreenContainer className="bg-background">
      {/* Onboarding Tour */}
      <OnboardingTour onComplete={() => {}} />

      {/* Main Content */}
      <View style={styles.container}>
        {/* Tool Grid */}
        <FlatList
          data={filteredTools}
          renderItem={renderToolCard}
          keyExtractor={keyExtractor}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={renderListHeader}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={handleRefresh}
              tintColor={colors.primary}
            />
          }
        />
      </View>

      {/* Tool Detail Modal */}
      <ToolDetailModal
        tool={selectedTool}
        visible={!!selectedTool}
        onClose={handleModalClose}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  searchContainer: {
    paddingTop: 16,
    paddingBottom: 16,
  },
  filterContainer: {
    paddingBottom: 12,
  },
  categoryContainer: {
    paddingBottom: 12,
  },
  resultsContainer: {
    paddingBottom: 12,
    paddingHorizontal: 4,
  },
  resultsText: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.2,
  },
  listContent: {
    paddingBottom: 24,
  },
  row: {
    gap: 12,
  },
});
