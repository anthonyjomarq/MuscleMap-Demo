import { View, Text, StyleSheet } from 'react-native'
import { Sword, Swords, Shield, Trophy, Zap, Crown, Star, Flame } from 'lucide-react-native'
import { Rank } from '@/types'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

type Props = {
  rank: Rank
  size?: 'sm' | 'md' | 'lg'
  showLabel?: boolean
}

// Gladiator-themed Warrior Ascension ranks with Lucide icons
const RANK_INFO: Record<Rank, { label: string }> = {
  novice: { label: 'Novice' },
  warrior: { label: 'Warrior' },
  gladiator: { label: 'Gladiator' },
  champion: { label: 'Champion' },
  titan: { label: 'Titan' },
  conqueror: { label: 'Conqueror' },
  legend: { label: 'Legend' },
  immortal: { label: 'Immortal' },
}

const SIZES = {
  sm: { icon: 14, text: fontSize.xs, padding: spacing.xs, gap: 4 },
  md: { icon: 18, text: fontSize.sm, padding: spacing.sm, gap: 6 },
  lg: { icon: 24, text: fontSize.md, padding: spacing.md, gap: 8 },
}

function RankIcon({ rank, size, color }: { rank: Rank; size: number; color: string }) {
  const props = { size, color, strokeWidth: 2.5 }

  switch (rank) {
    case 'novice':
      return <Sword {...props} />
    case 'warrior':
      return <Swords {...props} />
    case 'gladiator':
      return <Shield {...props} />
    case 'champion':
      return <Trophy {...props} />
    case 'titan':
      return <Zap {...props} />
    case 'conqueror':
      return <Crown {...props} />
    case 'legend':
      return <Star {...props} />
    case 'immortal':
      return <Flame {...props} />
  }
}

export function RankBadge({ rank, size = 'md', showLabel = true }: Props) {
  const info = RANK_INFO[rank]
  const rankColor = colors.rank[rank]
  const sizeConfig = SIZES[size]

  return (
    <View
      style={[
        styles.container,
        {
          borderColor: rankColor,
          paddingVertical: sizeConfig.padding,
          paddingHorizontal: sizeConfig.padding * 1.5,
          gap: sizeConfig.gap,
        },
      ]}
    >
      <RankIcon rank={rank} size={sizeConfig.icon} color={rankColor} />
      {showLabel && (
        <Text style={[styles.label, { color: rankColor, fontSize: sizeConfig.text }]}>
          {info.label}
        </Text>
      )}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderRadius: radius.lg,
  },
  label: {
    fontWeight: '600',
  },
})
