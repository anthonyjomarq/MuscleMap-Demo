import { useState } from 'react'
import { View, Text, ScrollView, StyleSheet, TextInput, Pressable, Alert } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import { ChevronLeft, Plus, Trash2, X, ChevronRight } from 'lucide-react-native'
import { useAppSelector, useAppDispatch } from '@/store'
import { selectMeasurementsArray } from '@/store/selectors'
import { addMeasurement, deleteMeasurement, MeasurementEntry } from '@/store/measurementsSlice'
import { generateId } from '@/lib/uuid'
import { parseLocalDate } from '@/lib/dates'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

type MeasurementField = {
  key: string
  label: string
  unit: string
}

const BODY_STATS: MeasurementField[] = [
  { key: 'weight', label: 'Weight', unit: 'lbs' },
  { key: 'bodyFat', label: 'Body Fat', unit: '%' },
  { key: 'height', label: 'Height', unit: 'in' },
]

const UPPER_BODY: MeasurementField[] = [
  { key: 'neck', label: 'Neck', unit: 'in' },
  { key: 'shoulders', label: 'Shoulders', unit: 'in' },
  { key: 'chest', label: 'Chest', unit: 'in' },
  { key: 'leftBicep', label: 'Left Bicep', unit: 'in' },
  { key: 'rightBicep', label: 'Right Bicep', unit: 'in' },
  { key: 'leftForearm', label: 'Left Forearm', unit: 'in' },
  { key: 'rightForearm', label: 'Right Forearm', unit: 'in' },
  { key: 'waist', label: 'Waist', unit: 'in' },
]

const LOWER_BODY: MeasurementField[] = [
  { key: 'hips', label: 'Hips', unit: 'in' },
  { key: 'leftThigh', label: 'Left Thigh', unit: 'in' },
  { key: 'rightThigh', label: 'Right Thigh', unit: 'in' },
  { key: 'leftCalf', label: 'Left Calf', unit: 'in' },
  { key: 'rightCalf', label: 'Right Calf', unit: 'in' },
]

export default function Measurements() {
  const dispatch = useAppDispatch()
  const measurements = useAppSelector(selectMeasurementsArray)
  const [showForm, setShowForm] = useState(false)
  const [viewingEntry, setViewingEntry] = useState<MeasurementEntry | null>(null)
  const [formData, setFormData] = useState<Record<string, string>>({})

  const handleSave = () => {
    const hasValues = Object.values(formData).some((v) => v && v.trim() !== '')
    if (!hasValues) {
      Alert.alert('No Data', 'Please enter at least one measurement')
      return
    }

    const numericData: Record<string, number> = {}
    Object.entries(formData).forEach(([key, value]) => {
      if (value && value.trim() !== '') {
        const num = parseFloat(value)
        if (!isNaN(num)) {
          numericData[key] = num
        }
      }
    })

    const now = new Date().toISOString()
    const today = new Date()
    const dateStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
    dispatch(addMeasurement({
      id: generateId(),
      date: dateStr,
      createdAt: now,
      updatedAt: now,
      ...numericData,
    }))

    setFormData({})
    setShowForm(false)
  }

  const handleDelete = (id: string) => {
    Alert.alert(
      'Delete Measurement',
      'Are you sure you want to delete this entry?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            dispatch(deleteMeasurement(id))
            setViewingEntry(null)
          }
        },
      ]
    )
  }

  const formatDate = (dateStr: string) => {
    return parseLocalDate(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    })
  }

  const renderFieldGroup = (title: string, fields: MeasurementField[]) => (
    <View style={styles.fieldGroup}>
      <Text style={styles.groupTitle}>{title}</Text>
      {fields.map((field) => (
        <View key={field.key} style={styles.inputRow}>
          <Text style={styles.inputLabel}>{field.label}</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              value={formData[field.key] || ''}
              onChangeText={(text) => setFormData({ ...formData, [field.key]: text })}
              placeholder="—"
              placeholderTextColor={colors.text.muted}
              keyboardType="decimal-pad"
            />
            <Text style={styles.inputUnit}>{field.unit}</Text>
          </View>
        </View>
      ))}
    </View>
  )

  const renderViewGroup = (title: string, fields: MeasurementField[], entry: MeasurementEntry) => {
    const hasAnyValue = fields.some((f) => entry[f.key as keyof MeasurementEntry] !== undefined)
    if (!hasAnyValue) return null

    return (
      <View style={styles.fieldGroup}>
        <Text style={styles.groupTitle}>{title}</Text>
        {fields.map((field) => {
          const value = entry[field.key as keyof MeasurementEntry]
          if (value === undefined) return null
          return (
            <View key={field.key} style={styles.viewRow}>
              <Text style={styles.viewLabel}>{field.label}</Text>
              <Text style={styles.viewValue}>
                {value} <Text style={styles.viewUnit}>{field.unit}</Text>
              </Text>
            </View>
          )
        })}
      </View>
    )
  }

  // View single measurement entry
  if (viewingEntry) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <Pressable onPress={() => setViewingEntry(null)} style={styles.backButton}>
            <ChevronLeft size={24} color={colors.text.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>{formatDate(viewingEntry.date)}</Text>
          <Pressable onPress={() => handleDelete(viewingEntry.id)} style={styles.deleteButton}>
            <Trash2 size={20} color={colors.danger} />
          </Pressable>
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.formContent}>
          {renderViewGroup('Body Stats', BODY_STATS, viewingEntry)}
          {renderViewGroup('Upper Body', UPPER_BODY, viewingEntry)}
          {renderViewGroup('Lower Body', LOWER_BODY, viewingEntry)}
        </ScrollView>
      </SafeAreaView>
    )
  }

  // Add new measurement form
  if (showForm) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <View style={styles.header}>
          <Pressable onPress={() => setShowForm(false)} style={styles.backButton}>
            <X size={24} color={colors.text.primary} />
          </Pressable>
          <Text style={styles.headerTitle}>New Measurement</Text>
          <Pressable onPress={handleSave} style={styles.saveButton}>
            <Text style={styles.saveText}>Save</Text>
          </Pressable>
        </View>

        <ScrollView style={styles.scroll} contentContainerStyle={styles.formContent}>
          {renderFieldGroup('Body Stats', BODY_STATS)}
          {renderFieldGroup('Upper Body', UPPER_BODY)}
          {renderFieldGroup('Lower Body', LOWER_BODY)}
        </ScrollView>
      </SafeAreaView>
    )
  }

  // Main list view
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.text.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Measurements</Text>
        <Pressable onPress={() => setShowForm(true)} style={styles.addButton}>
          <Plus size={24} color={colors.accent} />
        </Pressable>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {measurements.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No measurements yet</Text>
            <Text style={styles.emptyText}>Track your body measurements to see progress over time</Text>
            <Pressable style={styles.addFirstButton} onPress={() => setShowForm(true)}>
              <Text style={styles.addFirstText}>Add First Measurement</Text>
            </Pressable>
          </View>
        ) : (
          measurements.map((entry) => (
            <Pressable
              key={entry.id}
              style={styles.entryCard}
              onPress={() => setViewingEntry(entry)}
            >
              <View style={styles.entryHeader}>
                <Text style={styles.entryDate}>{formatDate(entry.date)}</Text>
                <ChevronRight size={20} color={colors.text.muted} />
              </View>
              <View style={styles.entryStats}>
                {entry.weight && (
                  <View style={styles.entryStat}>
                    <Text style={styles.entryValue}>{entry.weight}</Text>
                    <Text style={styles.entryLabel}>lbs</Text>
                  </View>
                )}
                {entry.bodyFat && (
                  <View style={styles.entryStat}>
                    <Text style={styles.entryValue}>{entry.bodyFat}</Text>
                    <Text style={styles.entryLabel}>% BF</Text>
                  </View>
                )}
                {entry.chest && (
                  <View style={styles.entryStat}>
                    <Text style={styles.entryValue}>{entry.chest}</Text>
                    <Text style={styles.entryLabel}>chest</Text>
                  </View>
                )}
                {entry.waist && (
                  <View style={styles.entryStat}>
                    <Text style={styles.entryValue}>{entry.waist}</Text>
                    <Text style={styles.entryLabel}>waist</Text>
                  </View>
                )}
              </View>
              <Text style={styles.tapHint}>Tap to view all measurements</Text>
            </Pressable>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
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
    padding: spacing.md,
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
  addButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  deleteButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButton: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  saveText: {
    color: colors.accent,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    gap: spacing.md,
  },
  formContent: {
    padding: spacing.md,
    gap: spacing.lg,
    paddingBottom: 100,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    marginTop: spacing.xl,
  },
  emptyTitle: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  emptyText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  addFirstButton: {
    backgroundColor: colors.accent,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.md,
  },
  addFirstText: {
    color: colors.bg.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  fieldGroup: {
    gap: spacing.sm,
  },
  groupTitle: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: spacing.xs,
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.bg.secondary,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  inputLabel: {
    color: colors.text.primary,
    fontSize: fontSize.md,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  input: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
    textAlign: 'right',
    minWidth: 60,
  },
  inputUnit: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    width: 24,
  },
  viewRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.bg.secondary,
    padding: spacing.md,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  viewLabel: {
    color: colors.text.muted,
    fontSize: fontSize.md,
  },
  viewValue: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '600',
  },
  viewUnit: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: '400',
  },
  entryCard: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    gap: spacing.sm,
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  entryDate: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '600',
  },
  entryStats: {
    flexDirection: 'row',
    gap: spacing.lg,
  },
  entryStat: {
    alignItems: 'center',
  },
  entryValue: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: '700',
  },
  entryLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
  },
  tapHint: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: spacing.xs,
  },
})
