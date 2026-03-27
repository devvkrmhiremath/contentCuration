import React, { useState, useCallback, useMemo, useEffect } from 'react';
import {
  Tabs, TabList, Tab, TabPanels, TabPanel,
  Select, Box, Flex, Text, Button, Checkbox,
  Badge, HStack, VStack, FormControl, FormLabel,
  SimpleGrid, Icon, Tag, TagLabel, TagCloseButton,
  Wrap,
} from '@chakra-ui/react';
import { TrainingItem } from '../types';

interface TrainingResultsProps {
  items: TrainingItem[];
  selectedItems: TrainingItem[];
  onToggleItem: (item: TrainingItem) => void;
  /** Language detected from the search query, returned by the search API */
  queryLanguage?: string;
}

const ITEMS_PER_PAGE = 10;
const FILTERABLE_KEYS: { key: keyof TrainingItem; label: string }[] = [
  { key: 'format',    label: 'Format'   },
  { key: 'level',     label: 'Level'    },
  { key: 'language',  label: 'Language' },
  { key: 'provider',  label: 'Provider' },
  { key: 'subtitles', label: 'Subtitles'},
];

const LEVEL_COLOR: Record<string, string> = {
  Beginner: 'green',
  Intermediate: 'orange',
  Advanced: 'red',
};

const FORMAT_ICON: Record<string, string> = {
  Video: '🎬',
  'E-Learning': '💻',
  'Instructor-Led': '🎓',
  Document: '📄',
  Workshop: '🛠',
};

export const TrainingResults: React.FC<TrainingResultsProps> = ({
  items,
  selectedItems,
  onToggleItem,
  queryLanguage = 'English',
}) => {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const itemsByCategory = useMemo(() => {
    const groups: Record<string, TrainingItem[]> = { 'All': items };
    items.forEach(item => {
      if (!groups[item.category]) groups[item.category] = [];
      groups[item.category].push(item);
    });
    return groups;
  }, [items]);

  const categories = useMemo(() => Object.keys(itemsByCategory).sort(), [itemsByCategory]);
  const selectedCategory = categories[selectedCategoryIndex];

  const availableFilters = useMemo(() => {
    const out: Record<string, string[]> = {};
    FILTERABLE_KEYS.forEach(({ key }) => {
      const values = new Set(items.map(i => i[key] as string).filter(Boolean));
      if (values.size > 1) out[key] = Array.from(values).sort();
    });
    return out;
  }, [items]);

  const filteredItems = useMemo(() => {
    const baseItems = itemsByCategory[selectedCategory] || [];
    return baseItems.filter((item) => {
      for (const [key, value] of Object.entries(filters)) {
        if (value && value !== 'All' && item[key as keyof TrainingItem] !== value) return false;
      }
      return true;
    });
  }, [itemsByCategory, selectedCategory, filters]);

  useEffect(() => {
    const defaults: Record<string, string> = {};
    if (availableFilters.language?.includes(queryLanguage)) {
      defaults.language = queryLanguage;
    }
    // Removed strict subtitles auto-filter to ensure all results are visible by default
    setFilters(defaults);
    setSelectedCategoryIndex(0);
    setVisibleCount(ITEMS_PER_PAGE);
  }, [items, queryLanguage]);

  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [selectedCategoryIndex, filters]);

  const activeFilterCount = Object.values(filters).filter(v => v && v !== 'All').length;
  const visibleItems = filteredItems.slice(0, visibleCount);
  const hasMore = visibleCount < filteredItems.length;

  return (
    <Box className="training-results" mt={2} pb={6}>
      {/* Header-less Filter Toggle to save space */}
      <Flex justifyContent="flex-end" mb={3}>
        <Button 
          size="xs" 
          variant="ghost" 
          onClick={() => setFiltersOpen(!filtersOpen)}
          color="gray.400"
          _hover={{ color: 'brand.500', bg: 'transparent' }}
          fontSize="9px"
          fontWeight="800"
          textTransform="uppercase"
          letterSpacing="0.05em"
        >
          {filtersOpen ? 'Hide' : 'Show'} Filters {activeFilterCount > 0 && `(${activeFilterCount})`}
        </Button>
      </Flex>

      {filtersOpen && (
        <Box 
          mb={5} p={4} borderRadius="xl" 
          bg="var(--cs-glass-bg)" backdropFilter="var(--cs-glass-blur)"
          border="var(--cs-glass-border)" boxShadow="var(--cs-shadow)"
        >
          <SimpleGrid columns={{ base: 1, md: 5 }} spacing={3}>
            {FILTERABLE_KEYS.map(({ key, label }) => {
              if (!availableFilters[key]) return null;
              return (
                <FormControl key={key}>
                  <FormLabel fontSize="8px" fontWeight="900" color="gray.500" mb={1} textTransform="uppercase">
                    {label}
                  </FormLabel>
                  <Select 
                    size="xs" h="28px" borderRadius="md" fontSize="10px" fontWeight="600"
                    value={filters[key] || 'All'} 
                    onChange={(e) => setFilters(prev => ({ ...prev, [key]: e.target.value }))}
                  >
                    <option value="All">Any</option>
                    {availableFilters[key].map(opt => (
                      <option key={opt} value={opt}>{opt}</option>
                    ))}
                  </Select>
                </FormControl>
              );
            })}
          </SimpleGrid>
        </Box>
      )}

      <Tabs 
        variant="soft-rounded" colorScheme="brand" 
        index={selectedCategoryIndex} onChange={setSelectedCategoryIndex} isLazy
      >
        <TabList mb={4} p={1} borderRadius="full" bg="gray.100" w="fit-content">
          {categories.map((cat, idx) => (
            <Tab 
              key={cat} fontSize="10px" fontWeight="800" px={3} py={1} borderRadius="full"
              _selected={{ bg: 'white', color: 'brand.600', boxShadow: 'var(--cs-shadow-sm)' }}
            >
              <HStack spacing={1}>
                <Text>{cat}</Text>
                <Badge 
                  fontSize="8px" borderRadius="full" px={1}
                  color={idx === selectedCategoryIndex ? 'brand.600' : 'gray.400'}
                  bg={idx === selectedCategoryIndex ? 'brand.50' : 'transparent'}
                >
                  {itemsByCategory[cat].length}
                </Badge>
              </HStack>
            </Tab>
          ))}
        </TabList>

        <TabPanels>
          {categories.map((cat) => (
            <TabPanel key={cat} p={0}>
              <VStack spacing={2.5} align="stretch">
                {visibleItems.map((item) => (
                  <TrainingCard
                    key={item.id}
                    item={item}
                    checked={selectedItems.some(si => si.id === item.id)}
                    onToggle={onToggleItem}
                  />
                ))}
                
                {hasMore && (
                  <Button
                    size="xs" variant="outline" mt={2} borderRadius="lg" fontSize="10px" fontWeight="800"
                    onClick={() => setVisibleCount(prev => prev + ITEMS_PER_PAGE)}
                    color="gray.500" borderColor="gray.200"
                    _hover={{ bg: 'brand.50', color: 'brand.600' }}
                  >
                    Load More (+{filteredItems.length - visibleCount})
                  </Button>
                )}

                {filteredItems.length === 0 && (
                  <Box py={10} textAlign="center" bg="gray.50" borderRadius="lg">
                    <Text color="gray.400" fontSize="xs">No results found.</Text>
                  </Box>
                )}
              </VStack>
            </TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </Box>
  );
};

interface TrainingCardProps {
  item: TrainingItem;
  checked: boolean;
  onToggle: (item: TrainingItem) => void;
}

const TrainingCard: React.FC<TrainingCardProps> = ({ item, checked, onToggle }) => {
  return (
    <Flex
      p={3} borderRadius="lg" bg={checked ? 'white' : 'var(--cs-glass-bg)'}
      backdropFilter="var(--cs-glass-blur)" border="1px solid"
      borderColor={checked ? 'brand.300' : 'var(--cs-glass-border)'}
      boxShadow={checked ? 'var(--cs-shadow-lg)' : 'var(--cs-shadow-sm)'}
      cursor="pointer" onClick={() => onToggle(item)}
      transition="all 0.2s" gap={3} position="relative" overflow="hidden"
      _hover={{ transform: 'translateY(-1px)', bg: 'white', borderColor: 'brand.200' }}
    >
      <Box position="absolute" left={0} top={0} bottom={0} width="3px" bg={checked ? 'brand.500' : 'transparent'} />

      <Box 
        width="36px" height="36px" borderRadius="md" bg={checked ? 'brand.50' : 'gray.50'} 
        color={checked ? 'brand.600' : 'gray.400'} display="flex" alignItems="center" justifyContent="center" fontSize="18px" flexShrink={0}
      >
        {FORMAT_ICON[item.format] || '📄'}
      </Box>

      <Box flex="1">
        <Flex justifyContent="space-between" mb={0.5} alignItems="center">
          <Text fontWeight="800" fontSize="sm" color="gray.800" letterSpacing="-0.01em">
            {item.title}
          </Text>
          <Badge colorScheme={LEVEL_COLOR[item.level]} fontSize="8px" px={1.5} py={0} borderRadius="full" fontWeight="900">
            {item.level}
          </Badge>
        </Flex>

        <Text fontSize="12px" color="gray.500" mb={2} noOfLines={1} fontWeight="500">
          {item.description}
        </Text>

        <Flex justifyContent="space-between" alignItems="center">
          <HStack spacing={3}>
            <HStack spacing={1} color="gray.400" fontSize="10px" fontWeight="700">
              <Text>⏱ {item.duration}</Text>
              {item.language && <Text>🌐 {item.language}</Text>}
            </HStack>
            <Text fontSize="9px" fontWeight="800" color="gray.300" textTransform="uppercase">{item.provider}</Text>
          </HStack>

          <HStack spacing={2}>
            <Badge fontSize="8px" px={1.5} bg={checked ? 'brand.100' : 'gray.100'} color={checked ? 'brand.700' : 'gray.500'} fontWeight="900">
              {item.format}
            </Badge>
            <Checkbox colorScheme="brand" isChecked={checked} size="sm" pointerEvents="none" />
          </HStack>
        </Flex>
      </Box>
    </Flex>
  );
};


