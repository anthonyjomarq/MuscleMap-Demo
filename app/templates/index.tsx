import { useState } from 'react'
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { ChevronLeft, ChevronRight, Dumbbell, Clock, Calendar } from 'lucide-react-native'
import { PROGRAMS, Program } from '@/data/programs'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

type FilterLevel = 'All' | 'Beginner' | 'Intermediate' | 'Advanced'

export default function Templates() {
  const [selectedLevel, setSelectedLevel] = useState<FilterLevel>('All')

  const filteredPrograms =
    selectedLevel === 'All'
      ? PROGRAMS
      : PROGRAMS.filter((p) => p.level === selectedLevel)

  const levels: FilterLevel[] = ['All', 'Beginner', 'Intermediate', 'Advanced']

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.text.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Explore Programs</Text>
        <View style={styles.backButton} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Level Filters */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {levels.map((level) => (
            <Pressable
              key={level}
              style={[styles.filterChip, selectedLevel === level && styles.filterChipActive]}
              onPress={() => setSelectedLevel(level)}
            >
              <Text
                style={[
                  styles.filterChipText,
                  selectedLevel === level && styles.filterChipTextActive,
                ]}
              >
                {level}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        {/* Programs List */}
        <View style={styles.programsList}>
          {filteredPrograms.map((program) => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

interface ProgramCardProps {
  program: Program
}

function ProgramCard({ program }: ProgramCardProps) {
  const getLevelColor = (level: string) => {
    switch (level) {
      case 'Beginner':
        return colors.success
      case 'Intermediate':
        return colors.warning
      case 'Advanced':
        return colors.danger
      default:
        return colors.text.muted
    }
  }


  return (
    <Pressable
      style={({ pressed }) => [styles.programCard, pressed && styles.programCardPressed]}
      onPress={() => router.push(`/program/${program.id}`)}
    >
      <View style={styles.programHeader}>
        <View style={styles.programIcon}>
          <Dumbbell size={24} color={colors.accent} />
        </View>
        <View style={styles.programInfo}>
          <Text style={styles.programName}>{program.name}</Text>
          <View style={styles.programMeta}>
            <View style={[styles.levelBadge, { backgroundColor: getLevelColor(program.level) + '20' }]}>
              <Text style={[styles.levelText, { color: getLevelColor(program.level) }]}>
                {program.level}
              </Text>
            </View>
          </View>
        </View>
        <ChevronRight size={20} color={colors.text.muted} />
      </View>

      <Text style={styles.programDescription} numberOfLines={2}>
        {program.description}
      </Text>

      <View style={styles.programStats}>
        <View style={styles.programStat}>
          <Calendar size={14} color={colors.text.muted} />
          <Text style={styles.programStatText}>{program.frequency}</Text>
        </View>
        <View style={styles.programStat}>
          <Clock size={14} color={colors.accent} />
          <Text style={[styles.programStatText, styles.programStatHighlight]}>
            ~{program.timePerSession} min
          </Text>
        </View>
        <View style={styles.programStat}>
          <Dumbbell size={14} color={colors.text.muted} />
          <Text style={styles.programStatText}>{program.weeks} wks</Text>
        </View>
      </View>

      <View style={styles.daysPreview}>
        {program.days.map((day, index) => (
          <View key={index} style={styles.dayBadge}>
            <Text style={styles.dayBadgeText}>{day.name}</Text>
          </View>
        ))}
      </View>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  backButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingBottom: 100,
  },
  filters: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  filterChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 20,
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    marginRight: spacing.sm,
  },
  filterChipActive: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  filterChipText: {
    color: colors.text.secondary,
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: colors.bg.primary,
  },
  programsList: {
    padding: spacing.md,
    gap: spacing.md,
  },
  programCard: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  programCardPressed: {
    backgroundColor: colors.bg.tertiary,
  },
  programHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  programIcon: {
    width: 48,
    height: 48,
    borderRadius: 12,
    backgroundColor: colors.accent + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  programInfo: {
    flex: 1,
  },
  programName: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  programMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: 4,
  },
  levelBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: 4,
  },
  levelText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  programDescription: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    lineHeight: 20,
  },
  programStats: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingTop: spacing.xs,
  },
  programStat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  programStatText: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
  },
  programStatHighlight: {
    color: colors.accent,
    fontWeight: '600',
  },
  daysPreview: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    paddingTop: spacing.xs,
  },
  dayBadge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: colors.bg.tertiary,
  },
  dayBadgeText: {
    color: colors.text.secondary,
    fontSize: fontSize.xs,
    fontWeight: '500',
  },
})
