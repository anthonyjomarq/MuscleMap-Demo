import React from 'react'
import { View, Text, Modal, Pressable, StyleSheet } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { X } from 'lucide-react-native'
import { colors, spacing, fontSize, radius } from '@/constants/theme'
import { calculatePlates } from '../utils/plateCalculator'

const PLATE_COLORS: Record<number, string> = {
  45: '#ef4444',
  35: '#f59e0b',
  25: '#22c55e',
  20: '#ef4444',
  15: '#f59e0b',
  10: '#3b82f6',
  5: '#a855f7',
  2.5: '#6b7280',
  1.25: '#6b7280',
}

const PLATE_WIDTHS: Record<number, number> = {
  45: 100, 35: 90, 25: 80, 20: 100, 15: 90, 10: 70, 5: 60, 2.5: 50, 1.25: 45,
}

interface PlateCalculatorProps {
  visible: boolean
  weight: number
  unit: 'lbs' | 'kg'
  onClose: () => void
}

export function PlateCalculator({ visible, weight, unit, onClose }: PlateCalculatorProps) {
  const insets = useSafeAreaInsets()
  const result = calculatePlates(weight, unit)

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={onClose}
    >
      <View style={[styles.container, { paddingTop: insets.top + spacing.md }]}>
        <View style={styles.header}>
          <Text style={styles.title}>Plate Calculator</Text>
          <Pressable onPress={onClose} style={styles.closeButton}>
            <X size={20} color={colors.text.primary} />
          </Pressable>
        </View>

        <View style={styles.content}>
          <Text style={styles.targetWeight}>
            Target: {weight} {unit}
          </Text>

          {result.remainder > 0 && (
            <Text style={styles.warningText}>
              Closest achievable: {result.achievableWeight} {unit} (off by {result.remainder} {unit})
            </Text>
          )}

          <View style={styles.barSection}>
            <Text style={styles.barLabel}>Bar: {result.barWeight} {unit}</Text>
          </View>

          {result.platesPerSide.length > 0 ? (
            <>
              <Text style={styles.sectionLabel}>Each side:</Text>
              <View style={styles.platesContainer}>
                {result.platesPerSide.map((plate, index) => (
                  <View key={index} style={styles.plateRow}>
                    <View
                      style={[
                        styles.plateVisual,
                        {
                          backgroundColor: PLATE_COLORS[plate.weight] || colors.text.muted,
                          width: PLATE_WIDTHS[plate.weight] || 60,
                        },
                      ]}
                    >
                      <Text style={styles.plateVisualText}>{plate.weight}</Text>
                    </View>
                    <Text style={styles.plateText}>
                      {plate.weight} {unit} x {plate.count}
                    </Text>
                  </View>
                ))}
              </View>
            </>
          ) : (
            <Text style={styles.noPlatesText}>Just the bar!</Text>
          )}
        </View>
      </View>
    </Modal>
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
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  title: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.bg.tertiary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: spacing.md,
    gap: spacing.md,
  },
  targetWeight: {
    color: colors.text.primary,
    fontSize: fontSize.xl,
    fontWeight: '700',
    textAlign: 'center',
  },
  warningText: {
    color: colors.warning,
    fontSize: fontSize.sm,
    textAlign: 'center',
  },
  barSection: {
    backgroundColor: colors.bg.secondary,
    padding: spacing.md,
    borderRadius: radius.md,
    alignItems: 'center',
  },
  barLabel: {
    color: colors.text.secondary,
    fontSize: fontSize.md,
    fontWeight: '500',
  },
  sectionLabel: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  platesContainer: {
    gap: spacing.sm,
  },
  plateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  plateVisual: {
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plateVisualText: {
    color: '#ffffff',
    fontSize: fontSize.sm,
    fontWeight: '700',
  },
  plateText: {
    color: colors.text.secondary,
    fontSize: fontSize.md,
    fontWeight: '500',
  },
  noPlatesText: {
    color: colors.text.muted,
    fontSize: fontSize.md,
    textAlign: 'center',
    marginTop: spacing.lg,
  },
})
