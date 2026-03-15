import { Pressable, View, Text, StyleSheet } from 'react-native'
import { ChevronRight } from 'lucide-react-native'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

export type PickerCardProps = {
  icon: React.ReactNode
  title: string
  subtitle: string
  onPress: () => void
  accessibilityLabel?: string
}

export function PickerCard({ icon, title, subtitle, onPress, accessibilityLabel }: PickerCardProps) {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={onPress}
      accessibilityLabel={accessibilityLabel ?? `${title}, ${subtitle}`}
      accessibilityRole="button"
    >
      <View style={styles.iconWrap}>{icon}</View>
      <View style={styles.text}>
        <Text style={styles.title} numberOfLines={1}>{title}</Text>
        <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text>
      </View>
      <ChevronRight size={18} color={colors.text.muted} />
    </Pressable>
  )
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardPressed: {
    backgroundColor: colors.bg.tertiary,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    backgroundColor: colors.bg.tertiary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    flex: 1,
    gap: 2,
  },
  title: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  subtitle: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
})
