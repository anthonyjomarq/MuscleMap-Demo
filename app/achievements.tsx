import { View, Text, StyleSheet, FlatList, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { useState } from 'react'
import { router } from 'expo-router'
import { ChevronLeft } from 'lucide-react-native'
import { useAppSelector } from '@/store'
import { useStats } from '@/features/progress/hooks/useStats'
import { ACHIEVEMENTS } from '@/data/achievements'
import { AchievementBadge } from '@/features/progress/components/achievements/AchievementBadge'
import { getProgress } from '@/features/progress/utils/achievementChecker'
import { colors, spacing, fontSize } from '@/constants/theme'
import { AchievementCategory } from '@/types/achievement'

const CATEGORIES: { key: AchievementCategory; label: string }[] = [
  { key: 'milestone', label: 'Milestones' },
  { key: 'volume', label: 'Volume' },
  { key: 'streak', label: 'Streaks' },
  { key: 'balance', label: 'Balance' },
]

export default function AchievementsScreen() {
  const [selectedCategory, setSelectedCategory] = useState<AchievementCategory | 'all'>('all')
  const unlockedAchievements = useAppSelector((state) => state.achievements.unlocked)
  const stats = useStats()

  const filteredAchievements = ACHIEVEMENTS.filter(
    (a) => selectedCategory === 'all' || a.category === selectedCategory
  )

  const unlockedIds = new Set(unlockedAchievements.map((a) => a.achievementId))

  const sortedAchievements = [...filteredAchievements].sort((a, b) => {
    const aUnlocked = unlockedIds.has(a.id)
    const bUnlocked = unlockedIds.has(b.id)

    if (aUnlocked && !bUnlocked) return -1
    if (!aUnlocked && bUnlocked) return 1

    return 0
  })

  const unlockedCount = ACHIEVEMENTS.filter((a) => unlockedIds.has(a.id)).length

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()} style={styles.backButton}>
            <ChevronLeft size={24} color={colors.text.primary} />
          </Pressable>
          <Text style={styles.title}>Achievements</Text>
          <View style={styles.backButton} />
        </View>
        <Text style={styles.subtitle}>
          {unlockedCount} / {ACHIEVEMENTS.length} unlocked
        </Text>
      </View>

      <View style={styles.filters}>
        <Pressable
          style={[styles.filterButton, selectedCategory === 'all' && styles.filterButtonActive]}
          onPress={() => setSelectedCategory('all')}
        >
          <Text
            style={[
              styles.filterText,
              selectedCategory === 'all' && styles.filterTextActive,
            ]}
          >
            All
          </Text>
        </Pressable>
        {CATEGORIES.map((cat) => (
          <Pressable
            key={cat.key}
            style={[
              styles.filterButton,
              selectedCategory === cat.key && styles.filterButtonActive,
            ]}
            onPress={() => setSelectedCategory(cat.key)}
          >
            <Text
              style={[
                styles.filterText,
                selectedCategory === cat.key && styles.filterTextActive,
              ]}
            >
              {cat.label}
            </Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={sortedAchievements}
        renderItem={({ item }) => {
          const isUnlocked = unlockedIds.has(item.id)
          const progress = isUnlocked ? 100 : getProgress(item, stats)

          return (
            <View style={styles.achievementWrapper}>
              <AchievementBadge
                achievement={item}
                unlocked={isUnlocked}
                progress={progress}
              />
            </View>
          )
        }}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  header: {
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: spacing.xs,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  subtitle: {
    color: colors.text.muted,
    fontSize: fontSize.md,
  },
  filters: {
    flexDirection: 'row',
    gap: spacing.xs,
    padding: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  filterButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 16,
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterButtonActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  filterText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  filterTextActive: {
    color: colors.text.primary,
  },
  list: {
    padding: spacing.md,
  },
  achievementWrapper: {
    marginBottom: spacing.md,
  },
})
