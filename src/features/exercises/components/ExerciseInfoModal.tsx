import { Modal, View, Text, StyleSheet, Pressable, ScrollView } from 'react-native'
import { X } from 'lucide-react-native'
import { getExerciseContent } from '@/data/exerciseContent'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

type Props = {
  visible: boolean
  exerciseId: string
  exerciseName: string
  onClose: () => void
}

export function ExerciseInfoModal({ visible, exerciseId, exerciseName, onClose }: Props) {
  // TODO (Task 3.6): Populate EXERCISE_CONTENT in src/data/exerciseContent.ts for all
  // exercises. Currently only ~30 exercises have descriptions/instructions/tips.
  // Missing exercises fall through to the "No information available" empty state.
  const content = getExerciseContent(exerciseId)

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.modal}>
          <View style={styles.header}>
            <Text style={styles.title} numberOfLines={2}>{exerciseName}</Text>
            <Pressable onPress={onClose} hitSlop={8}>
              <X size={24} color={colors.text.muted} />
            </Pressable>
          </View>

          <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
            {content ? (
              <>
                <Text style={styles.description}>{content.description}</Text>

                <Text style={styles.sectionTitle}>Instructions</Text>
                {content.instructions.map((step, i) => (
                  <View key={i} style={styles.stepRow}>
                    <Text style={styles.stepNumber}>{i + 1}.</Text>
                    <Text style={styles.stepText}>{step}</Text>
                  </View>
                ))}

                <Text style={styles.sectionTitle}>Tips</Text>
                {content.tips.map((tip, i) => (
                  <View key={i} style={styles.tipRow}>
                    <Text style={styles.tipBullet}>-</Text>
                    <Text style={styles.tipText}>{tip}</Text>
                  </View>
                ))}
              </>
            ) : (
              <View style={styles.empty}>
                <Text style={styles.emptyText}>No information available for this exercise.</Text>
              </View>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  )
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'flex-end',
  },
  modal: {
    backgroundColor: colors.bg.primary,
    borderTopLeftRadius: radius.lg,
    borderTopRightRadius: radius.lg,
    maxHeight: '80%',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  title: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  content: {
    padding: spacing.lg,
  },
  description: {
    color: colors.text.secondary,
    fontSize: fontSize.md,
    lineHeight: 22,
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '700',
    marginBottom: spacing.sm,
    marginTop: spacing.sm,
  },
  stepRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
    paddingRight: spacing.lg,
  },
  stepNumber: {
    color: colors.accent,
    fontSize: fontSize.sm,
    fontWeight: '700',
    width: 24,
  },
  stepText: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.sm,
    lineHeight: 20,
  },
  tipRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm,
    paddingRight: spacing.lg,
  },
  tipBullet: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    width: 16,
  },
  tipText: {
    flex: 1,
    color: colors.text.primary,
    fontSize: fontSize.sm,
    lineHeight: 20,
  },
  empty: {
    paddingVertical: spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    color: colors.text.muted,
    fontSize: fontSize.md,
  },
})
