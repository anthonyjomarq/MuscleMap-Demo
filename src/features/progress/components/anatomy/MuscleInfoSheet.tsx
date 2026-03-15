import { Modal, View, Text, StyleSheet, Pressable } from 'react-native'
import { X } from 'lucide-react-native'
import { MuscleRecoveryInfo } from '../../utils/muscleVolume'
import { getMuscleDisplayName, getStateDisplayName } from '../../utils/muscleDisplayNames'
import { getRecoveryColor } from '../../hooks/useMuscleRecoveryMap'
import { parseLocalDate } from '@/lib/dates'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

type Props = {
  visible: boolean
  muscleInfo: MuscleRecoveryInfo | null
  onClose: () => void
}

function getDaysSinceText(dateStr: string | null): string {
  if (!dateStr) return 'Never'
  const now = new Date()
  now.setHours(12, 0, 0, 0)
  const trained = parseLocalDate(dateStr)
  trained.setHours(12, 0, 0, 0)
  const diffMs = now.getTime() - trained.getTime()
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24))
  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return '1 day ago'
  return `${diffDays} days ago`
}

export function MuscleInfoSheet({ visible, muscleInfo, onClose }: Props) {
  if (!muscleInfo) return null

  const stateColor = getRecoveryColor(muscleInfo.state)
  const displayName = getMuscleDisplayName(muscleInfo.muscle)
  const stateLabel = getStateDisplayName(muscleInfo.state)
  const lastTrained = getDaysSinceText(muscleInfo.lastTrainedDate)

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <View style={styles.handle} />

          <View style={styles.header}>
            <View style={styles.titleRow}>
              <Text style={styles.title}>{displayName}</Text>
              <View style={[styles.stateBadge, { backgroundColor: stateColor + '30' }]}>
                <View style={[styles.stateDot, { backgroundColor: stateColor }]} />
                <Text style={[styles.stateText, { color: stateColor }]}>{stateLabel}</Text>
              </View>
            </View>
            <Pressable onPress={onClose} hitSlop={8}>
              <X size={24} color={colors.text.muted} />
            </Pressable>
          </View>

          <View style={styles.content}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>This week</Text>
              <Text style={styles.infoValue}>
                {muscleInfo.effectiveSets.toFixed(1)} effective sets
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Target</Text>
              <Text style={styles.infoValue}>
                {muscleInfo.target.min}-{muscleInfo.target.max} sets/week
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Last trained</Text>
              <Text style={styles.infoValue}>{lastTrained}</Text>
            </View>

            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View
                  style={[
                    styles.progressFill,
                    {
                      width: `${Math.min(100, (muscleInfo.effectiveSets / muscleInfo.target.max) * 100)}%`,
                      backgroundColor: stateColor,
                    },
                  ]}
                />
                <View
                  style={[
                    styles.progressMarker,
                    { left: `${(muscleInfo.target.min / muscleInfo.target.max) * 100}%` },
                  ]}
                />
              </View>
              <View style={styles.progressLabels}>
                <Text style={styles.progressLabel}>0</Text>
                <Text style={styles.progressLabel}>{muscleInfo.target.min}</Text>
                <Text style={styles.progressLabel}>{muscleInfo.target.max}</Text>
              </View>
            </View>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  sheet: {
    backgroundColor: colors.bg.primary,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    paddingBottom: spacing.xl,
  },
  handle: {
    width: 40,
    height: 4,
    backgroundColor: colors.text.muted,
    borderRadius: 2,
    alignSelf: 'center',
    marginTop: spacing.sm,
    marginBottom: spacing.sm,
    opacity: 0.4,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  title: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  stateBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: radius.sm,
  },
  stateDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  stateText: {
    fontSize: fontSize.xs,
    fontWeight: '600',
  },
  content: {
    padding: spacing.lg,
    gap: spacing.md,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  infoLabel: {
    color: colors.text.muted,
    fontSize: fontSize.md,
  },
  infoValue: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  progressContainer: {
    marginTop: spacing.sm,
  },
  progressBar: {
    height: 8,
    backgroundColor: colors.bg.secondary,
    borderRadius: 4,
    overflow: 'hidden',
    position: 'relative',
  },
  progressFill: {
    height: '100%',
    borderRadius: 4,
  },
  progressMarker: {
    position: 'absolute',
    top: -2,
    width: 2,
    height: 12,
    backgroundColor: colors.text.muted,
  },
  progressLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  progressLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
  },
})
