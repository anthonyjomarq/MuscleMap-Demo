import React from 'react'
import { View, Text, Pressable, StyleSheet } from 'react-native'
import { Link2, Undo2 } from 'lucide-react-native'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { SupersetGroupProps } from './types'

export function SelectionHeader({
  selectedCount,
  onCancel,
  onCreateSuperset,
}: SupersetGroupProps): React.ReactElement {
  const canCreateSuperset = selectedCount >= 2

  return (
    <View style={styles.selectionHeader}>
      <Text style={styles.selectionHeaderText}>{selectedCount} selected</Text>
      <View style={styles.selectionActions}>
        <Pressable style={styles.selectionCancelButton} onPress={onCancel}>
          <Text style={styles.selectionCancelText}>Cancel</Text>
        </Pressable>
        <Pressable
          style={[
            styles.selectionLinkButton,
            !canCreateSuperset && styles.selectionLinkButtonDisabled,
          ]}
          onPress={onCreateSuperset}
        >
          <Link2 size={16} color={canCreateSuperset ? colors.bg.primary : colors.text.muted} />
          <Text
            style={[
              styles.selectionLinkText,
              !canCreateSuperset && styles.selectionLinkTextDisabled,
            ]}
          >
            Link as Superset
          </Text>
        </Pressable>
      </View>
    </View>
  )
}

interface UndoBannerProps {
  visible: boolean
  onUndo: () => void
}

export function UndoBanner({ visible, onUndo }: UndoBannerProps): React.ReactElement | null {
  if (!visible) return null

  return (
    <View style={styles.undoBanner}>
      <Text style={styles.undoBannerText}>Exercise order changed</Text>
      <Pressable style={styles.undoButton} onPress={onUndo}>
        <Undo2 size={16} color={colors.bg.primary} />
        <Text style={styles.undoButtonText}>Undo</Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  selectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: colors.accent + '15',
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.sm,
    borderWidth: 1,
    borderColor: colors.accent + '40',
  },
  selectionHeaderText: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  selectionActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  selectionCancelButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  selectionCancelText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  selectionLinkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.accent,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
  },
  selectionLinkButtonDisabled: {
    backgroundColor: colors.bg.tertiary,
  },
  selectionLinkText: {
    color: colors.bg.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  selectionLinkTextDisabled: {
    color: colors.text.muted,
  },
  undoBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.bg.secondary,
    marginHorizontal: spacing.md,
    marginTop: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.accent + '40',
  },
  undoBannerText: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  undoButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.accent,
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
  },
  undoButtonText: {
    color: colors.bg.primary,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
})
