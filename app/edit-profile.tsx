import { useState, useEffect } from 'react'
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  TextInput,
  Alert,
  Image,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import * as ImagePicker from 'expo-image-picker'
import {
  ChevronLeft,
  Camera,
  User,
  Check,
} from 'lucide-react-native'
import { useAppSelector, useAppDispatch } from '@/store'
import { updateProfile, setAvatar, FitnessGoal } from '@/store/profileSlice'
import { setHeightUnit } from '@/store/settingsSlice'
import { haptics } from '@/lib/haptics'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

// Height stored as cm (number). Display converts to user's preferred unit.
function cmToFtIn(cm: number): { feet: number; inches: number } {
  const totalInches = cm / 2.54
  return { feet: Math.floor(totalInches / 12), inches: Math.round(totalInches % 12) }
}

function ftInToCm(feet: number, inches: number): number {
  return Math.round((feet * 12 + inches) * 2.54)
}

type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced'

const FITNESS_GOALS: { value: FitnessGoal; label: string }[] = [
  { value: 'lose_fat', label: 'Lose Fat' },
  { value: 'build_muscle', label: 'Build Muscle' },
  { value: 'maintain', label: 'Maintain' },
  { value: 'strength', label: 'Strength' },
  { value: 'endurance', label: 'Endurance' },
  { value: 'flexibility', label: 'Flexibility' },
]

const EXPERIENCE_LEVELS: { value: ExperienceLevel; label: string; description: string }[] = [
  { value: 'beginner', label: 'Beginner', description: 'Less than 1 year of training' },
  { value: 'intermediate', label: 'Intermediate', description: '1-3 years of training' },
  { value: 'advanced', label: 'Advanced', description: '3+ years of training' },
]

export default function EditProfile() {
  const dispatch = useAppDispatch()
  const profile = useAppSelector((state) => state.profile.profile)
  const weightUnit = useAppSelector((state) => state.settings.weightUnit)
  const heightUnit = useAppSelector((state) => state.settings.heightUnit)

  const [name, setName] = useState(profile.name)
  const [avatarUri, setAvatarUri] = useState(profile.avatarUri)
  const [height, setHeight] = useState(profile.height?.toString() || '')
  const [startingWeight, setStartingWeight] = useState(profile.startingWeight?.toString() || '')
  const [targetWeight, setTargetWeight] = useState(profile.targetWeight?.toString() || '')
  const [feet, setFeet] = useState<string>('')
  const [inches, setInches] = useState<string>('')
  const [fitnessGoals, setFitnessGoals] = useState<FitnessGoal[]>(profile.fitnessGoals || [])
  const [experienceLevel, setExperienceLevel] = useState<ExperienceLevel | null>(profile.experienceLevel)

  useEffect(() => {
    if (heightUnit === 'imperial' && height) {
      const cm = parseFloat(height)
      if (!isNaN(cm) && cm > 0) {
        const { feet: f, inches: i } = cmToFtIn(cm)
        setFeet(String(f))
        setInches(String(i))
      }
    }
  }, [heightUnit]) // intentionally excludes `height`

  const toggleGoal = (goal: FitnessGoal) => {
    setFitnessGoals((prev) => {
      if (prev.includes(goal)) {
        if (prev.length === 1) return prev
        return prev.filter((g) => g !== goal)
      }
      return [...prev, goal]
    })
    haptics.light()
  }

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant permission to access your photos')
      return
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    })

    if (!result.canceled && result.assets[0]) {
      setAvatarUri(result.assets[0].uri)
    }
  }

  const handleSave = () => {
    const heightCm = heightUnit === 'imperial'
      ? ftInToCm(parseInt(feet || '0'), parseInt(inches || '0'))
      : height ? parseFloat(height) : null
    dispatch(updateProfile({
      name: name.trim() || 'Athlete',
      height: heightCm,
      startingWeight: startingWeight ? parseFloat(startingWeight) : null,
      targetWeight: targetWeight ? parseFloat(targetWeight) : null,
      fitnessGoals,
      experienceLevel,
    }))

    if (avatarUri !== profile.avatarUri) {
      dispatch(setAvatar(avatarUri))
    }

    haptics.success()
    router.back()
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.text.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Edit Profile</Text>
        <Pressable onPress={handleSave} style={styles.saveButton}>
          <Check size={24} color={colors.accent} />
        </Pressable>
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Avatar */}
        <View style={styles.avatarSection}>
          <Pressable style={styles.avatarContainer} onPress={pickImage}>
            {avatarUri ? (
              <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <User size={40} color={colors.text.muted} />
              </View>
            )}
            <View style={styles.cameraButton}>
              <Camera size={16} color={colors.bg.primary} />
            </View>
          </Pressable>
          <Text style={styles.avatarHint}>Tap to change photo</Text>
        </View>

        {/* Name */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
            placeholderTextColor={colors.text.muted}
            autoCapitalize="words"
          />
        </View>

        {/* Body Stats */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Body Stats</Text>

          {/* Height — full width so the toggle has room */}
          <View style={styles.inputFull}>
            <Text style={styles.inputLabel}>Height</Text>
            <View style={styles.unitToggleRow}>
              <Pressable
                style={[styles.unitToggleBtn, heightUnit === 'cm' && styles.unitToggleBtnActive]}
                onPress={() => dispatch(setHeightUnit('cm'))}
              >
                <Text style={[styles.unitToggleText, heightUnit === 'cm' && styles.unitToggleTextActive]}>cm</Text>
              </Pressable>
              <Pressable
                style={[styles.unitToggleBtn, heightUnit === 'imperial' && styles.unitToggleBtnActive]}
                onPress={() => dispatch(setHeightUnit('imperial'))}
              >
                <Text style={[styles.unitToggleText, heightUnit === 'imperial' && styles.unitToggleTextActive]}>ft / in</Text>
              </Pressable>
            </View>
            {heightUnit === 'cm' ? (
              <View>
                <TextInput
                  style={styles.input}
                  value={height}
                  onChangeText={setHeight}
                  placeholder="Height in cm"
                  keyboardType="numeric"
                  placeholderTextColor={colors.text.muted}
                />
                {height ? (
                  <Text style={styles.convertedHint}>
                    = {cmToFtIn(parseFloat(height)).feet}′ {cmToFtIn(parseFloat(height)).inches}″
                  </Text>
                ) : null}
              </View>
            ) : (
              <View>
                <View style={styles.ftInRow}>
                  <TextInput
                    style={[styles.input, styles.ftInput]}
                    value={feet}
                    onChangeText={setFeet}
                    placeholder="ft"
                    keyboardType="numeric"
                    placeholderTextColor={colors.text.muted}
                  />
                  <TextInput
                    style={[styles.input, styles.ftInput]}
                    value={inches}
                    onChangeText={setInches}
                    placeholder="in"
                    keyboardType="numeric"
                    placeholderTextColor={colors.text.muted}
                  />
                </View>
                {feet ? (
                  <Text style={styles.convertedHint}>
                    = {ftInToCm(parseInt(feet || '0'), parseInt(inches || '0'))} cm
                  </Text>
                ) : null}
              </View>
            )}
          </View>

          {/* Weight — two columns */}
          <View style={styles.inputRow}>
            <View style={styles.inputHalf}>
              <Text style={styles.inputLabel}>Starting Weight ({weightUnit})</Text>
              <TextInput
                style={styles.input}
                value={startingWeight}
                onChangeText={setStartingWeight}
                placeholder="70"
                placeholderTextColor={colors.text.muted}
                keyboardType="decimal-pad"
              />
            </View>
            <View style={styles.inputHalf}>
              <Text style={styles.inputLabel}>Target Weight ({weightUnit})</Text>
              <TextInput
                style={styles.input}
                value={targetWeight}
                onChangeText={setTargetWeight}
                placeholder="75"
                placeholderTextColor={colors.text.muted}
                keyboardType="decimal-pad"
              />
            </View>
          </View>
        </View>

        {/* Fitness Goals */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Fitness Goals (select all that apply)</Text>
          <View style={styles.goalsChipContainer}>
            {FITNESS_GOALS.map((goal) => {
              const isSelected = fitnessGoals.includes(goal.value)
              return (
                <Pressable
                  key={goal.value}
                  style={[
                    styles.goalChip,
                    isSelected && styles.goalChipActive,
                  ]}
                  onPress={() => toggleGoal(goal.value)}
                >
                  <Text style={[
                    styles.goalChipText,
                    isSelected && styles.goalChipTextActive,
                  ]}>
                    {goal.label}
                  </Text>
                  {isSelected && (
                    <Check size={14} color={colors.accent} />
                  )}
                </Pressable>
              )
            })}
          </View>
        </View>

        {/* Experience Level */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Experience Level</Text>
          <View style={styles.levelRow}>
            {EXPERIENCE_LEVELS.map((level) => (
              <Pressable
                key={level.value}
                style={[
                  styles.levelCard,
                  experienceLevel === level.value && styles.levelCardActive,
                ]}
                onPress={() => {
                  setExperienceLevel(level.value)
                  haptics.light()
                }}
              >
                <Text style={[
                  styles.levelLabel,
                  experienceLevel === level.value && styles.levelLabelActive,
                ]}>
                  {level.label}
                </Text>
                <Text style={styles.levelDescription}>{level.description}</Text>
              </Pressable>
            ))}
          </View>
        </View>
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
  saveButton: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    paddingBottom: 100,
    gap: spacing.lg,
  },
  avatarSection: {
    alignItems: 'center',
    gap: spacing.sm,
  },
  avatarContainer: {
    position: 'relative',
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  avatarPlaceholder: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: colors.bg.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.bg.primary,
  },
  avatarHint: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
  section: {
    gap: spacing.sm,
  },
  sectionTitle: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  input: {
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.md,
    color: colors.text.primary,
    fontSize: fontSize.md,
  },
  inputRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  inputHalf: {
    flex: 1,
    gap: spacing.xs,
  },
  inputFull: {
    gap: spacing.xs,
  },
  inputLabel: {
    color: colors.text.secondary,
    fontSize: fontSize.sm,
  },
  goalsChipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  goalChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.lg,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
  },
  goalChipActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accent + '15',
  },
  goalChipText: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
    fontWeight: '500',
  },
  goalChipTextActive: {
    color: colors.accent,
  },
  levelRow: {
    gap: spacing.sm,
  },
  levelCard: {
    backgroundColor: colors.bg.secondary,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
  },
  levelCardActive: {
    borderColor: colors.accent,
    backgroundColor: colors.accent + '10',
  },
  levelLabel: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: '500',
  },
  levelLabelActive: {
    color: colors.accent,
  },
  levelDescription: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: 2,
  },
  unitToggleRow: {
    flexDirection: 'row',
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.md,
    padding: 2,
    marginBottom: spacing.sm,
  },
  unitToggleBtn: {
    flex: 1,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    borderRadius: radius.sm,
  },
  unitToggleBtnActive: {
    backgroundColor: colors.accent,
  },
  unitToggleText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: '600',
  },
  unitToggleTextActive: {
    color: colors.bg.primary,
  },
  ftInRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  ftInput: {
    flex: 1,
  },
  convertedHint: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: 4,
    paddingLeft: 4,
  },
})
