import React, { useState, useMemo, useCallback } from 'react';
import { View, FlatList, RefreshControl, StyleSheet } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { SearchBar } from '@/components/SearchBar';
import { FilterTabs } from '@/components/FilterTabs';
import { ToolCard } from '@/components/ToolCard';
import { HolographicCard } from '@/components/HolographicCard';
import { ToolDetailModal } from '@/components/ToolDetailModal';
import { OnboardingTour } from '@/components/OnboardingTour';
import { tools } from '@/data/tools';
import { Tool, FilterType } from '@/types/tool';
import { useColors } from '@/hooks/use-colors';
import Fuse from 'fuse.js';

/**
 * The Bridge - Home Screen
 * 
 * A high-end discovery app for AI-literacy featuring:
 * - The Concierge (fuzzy search bar)
 * - The Library (950+ AI tools)
 * - Premium Vault (holographic shimmer cards)
 * - Onboarding Tour (first-time users)
 */
export default function HomeScreen() {
  const colors = useColors();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [selectedTool, setSelectedTool] = useState<Tool | null>(null);
  const [refreshing, setRefreshing] = useState(false);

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

    // Apply filter
    if (activeFilter === 'core') {
      result = tools.filter((t) => !t.isPremium);
    } else if (activeFilter === 'premium') {
      result = tools.filter((t) => t.isPremium);
    }

    // Apply search
    if (searchQuery.trim()) {
      const searchResults = fuse.search(searchQuery);
      const searchedIds = new Set(searchResults.map((r) => r.item.id));
      result = result.filter((t) => searchedIds.has(t.id));
    }

    return result;
  }, [searchQuery, activeFilter, fuse]);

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

  return (
    <ScreenContainer className="bg-background">
      {/* Onboarding Tour */}
      <OnboardingTour onComplete={() => {}} />

      {/* Main Content */}
      <View style={styles.container}>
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

        {/* Tool Grid */}
        <FlatList
          data={filteredTools}
          renderItem={renderToolCard}
          keyExtractor={keyExtractor}
          numColumns={2}
          columnWrapperStyle={styles.row}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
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
    paddingBottom: 16,
  },
  listContent: {
    paddingBottom: 24,
  },
  row: {
    gap: 12,
  },
});
