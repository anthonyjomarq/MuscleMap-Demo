import React, { useState } from 'react'
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native'
import { FileText } from 'lucide-react-native'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

const MAX_NOTE_LENGTH = 500

interface WorkoutNoteProps {
  value: string
  onChangeText: (text: string) => void
}

export function WorkoutNote({ value, onChangeText }: WorkoutNoteProps): React.ReactElement {
  const [expanded, setExpanded] = useState(value.length > 0)

  if (!expanded) {
    return (
      <Pressable
        style={styles.addNoteButton}
        onPress={() => setExpanded(true)}
        accessibilityLabel="Add workout note"
        accessibilityRole="button"
      >
        <FileText size={18} color={colors.text.muted} />
        <Text style={styles.addNoteText}>Add Note</Text>
      </Pressable>
    )
  }

  return (
    <View style={styles.noteContainer}>
      <View style={styles.noteHeader}>
        <FileText size={16} color={colors.text.secondary} />
        <Text style={styles.noteLabel}>Workout Note</Text>
      </View>
      <TextInput
        style={styles.noteInput}
        value={value}
        onChangeText={(text) => onChangeText(text.slice(0, MAX_NOTE_LENGTH))}
        placeholder="How did it go? Any notes for next time..."
        placeholderTextColor={colors.text.muted}
        multiline
        maxLength={MAX_NOTE_LENGTH}
        textAlignVertical="top"
      />
      <Text style={styles.charCount}>
        {value.length}/{MAX_NOTE_LENGTH}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create({
  addNoteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    borderStyle: 'dashed',
  },
  addNoteText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  noteContainer: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  noteHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  noteLabel: {
    color: colors.text.secondary,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  noteInput: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    minHeight: 80,
    padding: spacing.sm,
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  charCount: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    textAlign: 'right',
  },
})
