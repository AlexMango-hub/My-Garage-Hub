import React, { useMemo, useState } from 'react';
import {
  FlatList,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { LISTING_SOURCE_LABELS } from '../../src/constants/listingSources';
import {
  buildMarketplaceSearchUrl,
  fetchMarketplaceListings,
} from '../../src/services/listings';
import type { CarListing, ListingSource } from '../../src/types/listing';

const SOURCE_ORDER: ListingSource[] = ['classic', 'carsandbids', 'ebay', 'facebook'];

export default function ListingsTab() {
  const [query, setQuery] = useState('');
  const [sourceFilter, setSourceFilter] = useState<ListingSource | 'all'>('all');
  const [listings, setListings] = useState<CarListing[]>([]);

  const filtered = useMemo(() => {
    return sourceFilter === 'all'
      ? listings
      : listings.filter((item) => item.source === sourceFilter);
  }, [listings, sourceFilter]);

  const runSearch = async () => {
    const next = await fetchMarketplaceListings(query);
    setListings(next);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Live Listings</Text>
      <Text style={styles.subtitle}>
        Search once, then jump to listings on Classic, Cars & Bids, eBay, and Facebook Marketplace.
      </Text>

      <TextInput
        style={styles.input}
        value={query}
        onChangeText={setQuery}
        placeholder="Search make/model/year"
      />

      <Pressable onPress={runSearch} style={styles.searchButton}>
        <Text style={styles.searchButtonText}>Find Listings</Text>
      </Pressable>

      <View style={styles.filters}>
        <FilterChip
          label="All"
          active={sourceFilter === 'all'}
          onPress={() => setSourceFilter('all')}
        />
        {SOURCE_ORDER.map((source) => (
          <FilterChip
            key={source}
            label={LISTING_SOURCE_LABELS[source]}
            active={sourceFilter === source}
            onPress={() => setSourceFilter(source)}
          />
        ))}
      </View>

      <View style={styles.linksRow}>
        {SOURCE_ORDER.map((source) => {
          const url = buildMarketplaceSearchUrl(source, query || 'sports car');
          return (
            <Pressable key={source} onPress={() => Linking.openURL(url)} style={styles.linkButton}>
              <Text style={styles.linkText}>{LISTING_SOURCE_LABELS[source]}</Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.empty}>Search to load current listings.</Text>}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => Linking.openURL(item.url)}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardMeta}>
              {item.year ? `${item.year} • ` : ''}
              {item.mileage ? `${item.mileage} • ` : ''}
              {item.price ?? 'Price not listed'}
            </Text>
            {item.location ? <Text style={styles.cardMeta}>{item.location}</Text> : null}
            <Text style={styles.sourceTag}>{LISTING_SOURCE_LABELS[item.source]}</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

function FilterChip({
  label,
  active,
  onPress,
}: {
  label: string;
  active: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={[styles.chip, active && styles.chipActive]}>
      <Text style={[styles.chipText, active && styles.chipTextActive]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#0b0d12' },
  title: { color: '#fff', fontSize: 24, fontWeight: '700', marginBottom: 4 },
  subtitle: { color: '#9da5b4', marginBottom: 12 },
  input: {
    backgroundColor: '#141925',
    color: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
  },
  searchButton: {
    backgroundColor: '#3b82f6',
    paddingVertical: 11,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },
  searchButtonText: { color: '#fff', fontWeight: '700' },
  filters: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  chip: {
    borderWidth: 1,
    borderColor: '#2a3345',
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  chipActive: { backgroundColor: '#1d4ed8', borderColor: '#1d4ed8' },
  chipText: { color: '#c5d0e0', fontSize: 12 },
  chipTextActive: { color: '#fff' },
  linksRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 12 },
  linkButton: {
    borderWidth: 1,
    borderColor: '#2a3345',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  linkText: { color: '#d5deec', fontSize: 12 },
  listContent: { paddingBottom: 24 },
  empty: { color: '#9da5b4', marginTop: 8 },
  card: {
    backgroundColor: '#121722',
    borderWidth: 1,
    borderColor: '#202839',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
  cardTitle: { color: '#fff', fontWeight: '700', marginBottom: 4 },
  cardMeta: { color: '#a7b3c6', fontSize: 12 },
  sourceTag: { color: '#7fb3ff', fontSize: 12, marginTop: 6 },
});
