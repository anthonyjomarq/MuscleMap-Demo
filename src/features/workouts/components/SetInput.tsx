import { useState, useRef } from 'react'
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

type Props = {
  onAdd: (weight: number, reps: number) => void
  lastWeight?: number
  weightUnit: 'lbs' | 'kg'
}

export function SetInput({ onAdd, lastWeight = 0, weightUnit }: Props) {
  const [weight, setWeight] = useState(lastWeight)
  const [reps, setReps] = useState(0)
  const weightRef = useRef<TextInput>(null)
  const repsRef = useRef<TextInput>(null)

  const adjustWeight = (delta: number) => {
    setWeight((w) => Math.max(0, w + delta))
  }

  const adjustReps = (delta: number) => {
    setReps((r) => Math.max(0, r + delta))
  }

  const handleWeightChange = (text: string) => {
    const num = parseFloat(text) || 0
    setWeight(num)
  }

  const handleRepsChange = (text: string) => {
    const num = parseInt(text, 10) || 0
    setReps(num)
  }

  const handleAdd = () => {
    if (weight > 0 && reps > 0) {
      onAdd(weight, reps)
      setReps(0)
    }
  }

  const canAdd = weight > 0 && reps > 0

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Weight ({weightUnit})</Text>
          <View style={styles.inputRow}>
            <Pressable
              style={styles.adjustButton}
              onPress={() => adjustWeight(-5)}
            >
              <Text style={styles.adjustButtonText}>−</Text>
            </Pressable>
            <TextInput
              ref={weightRef}
              style={styles.input}
              value={weight > 0 ? String(weight) : ''}
              onChangeText={handleWeightChange}
              keyboardType="numeric"
              selectTextOnFocus
              placeholder="0"
              placeholderTextColor={colors.text.muted}
            />
            <Pressable
              style={styles.adjustButton}
              onPress={() => adjustWeight(5)}
            >
              <Text style={styles.adjustButtonText}>+</Text>
            </Pressable>
          </View>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Reps</Text>
          <View style={styles.inputRow}>
            <Pressable
              style={styles.adjustButton}
              onPress={() => adjustReps(-1)}
            >
              <Text style={styles.adjustButtonText}>−</Text>
            </Pressable>
            <TextInput
              ref={repsRef}
              style={styles.input}
              value={reps > 0 ? String(reps) : ''}
              onChangeText={handleRepsChange}
              keyboardType="numeric"
              selectTextOnFocus
              placeholder="0"
              placeholderTextColor={colors.text.muted}
            />
            <Pressable
              style={styles.adjustButton}
              onPress={() => adjustReps(1)}
            >
              <Text style={styles.adjustButtonText}>+</Text>
            </Pressable>
          </View>
        </View>
      </View>

      <Pressable
        style={[styles.addButton, !canAdd && styles.addButtonDisabled]}
        onPress={handleAdd}
        disabled={!canAdd}
      >
        <Text style={[styles.addButtonText, !canAdd && styles.addButtonTextDisabled]}>
          Add Set
        </Text>
      </Pressable>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  inputGroup: {
    flex: 1,
    gap: spacing.xs,
  },
  label: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  adjustButton: {
    width: 44,
    height: 44,
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  adjustButtonText: {
    color: colors.text.primary,
    fontSize: fontSize.xl,
    fontWeight: '500',
  },
  input: {
    flex: 1,
    height: 44,
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
    textAlign: 'center',
  },
  addButton: {
    height: 48,
    backgroundColor: colors.accent,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addButtonDisabled: {
    backgroundColor: colors.bg.tertiary,
  },
  addButtonText: {
    color: colors.bg.primary,
    fontSize: fontSize.md,
    fontWeight: '700',
  },
  addButtonTextDisabled: {
    color: colors.text.muted,
  },
})
