// TODO (Phase 5): Implement progress photo capture, tagging (front/back/side),
// and side-by-side comparison view. Storage layer is ready in profileSlice.
// See CLAUDE.md Task 5.1 for full spec. Requires expo-image-picker and
// a premium gate (canAccessFeature('progressPhotoTimeline')).
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { router } from 'expo-router'
import {
  ChevronLeft,
  Camera,
  Construction,
  Image as ImageIcon,
  Tag,
} from 'lucide-react-native'
import { colors, spacing, fontSize, radius } from '@/constants/theme'

export default function ProgressPhotos() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <Pressable onPress={() => router.back()} style={styles.backButton}>
          <ChevronLeft size={24} color={colors.text.primary} />
        </Pressable>
        <Text style={styles.headerTitle}>Progress Photos</Text>
        <View style={styles.backButton} />
      </View>

      <View style={styles.betaContainer}>
        <View style={styles.betaIconContainer}>
          <Construction size={48} color={colors.warning} />
        </View>
        <View style={styles.betaBadge}>
          <Text style={styles.betaBadgeText}>COMING SOON</Text>
        </View>
        <Text style={styles.betaTitle}>Progress Photos</Text>
        <Text style={styles.betaDescription}>
          Track your fitness journey with progress photos. Take front, side, and back photos to visualize your transformation over time.
        </Text>
        <View style={styles.betaFeatures}>
          <View style={styles.betaFeatureRow}>
            <Camera size={18} color={colors.accent} />
            <Text style={styles.betaFeatureText}>Take or import photos</Text>
          </View>
          <View style={styles.betaFeatureRow}>
            <Tag size={18} color={colors.accent} />
            <Text style={styles.betaFeatureText}>Tag photos (front, back, side)</Text>
          </View>
          <View style={styles.betaFeatureRow}>
            <ImageIcon size={18} color={colors.accent} />
            <Text style={styles.betaFeatureText}>Compare progress over time</Text>
          </View>
        </View>
        <Text style={styles.betaNote}>
          This feature is currently in development and will be available in a future update.
        </Text>
      </View>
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
  betaContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    gap: spacing.md,
  },
  betaIconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: colors.warning + '15',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  betaBadge: {
    backgroundColor: colors.warning + '20',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.warning + '40',
  },
  betaBadgeText: {
    color: colors.warning,
    fontSize: fontSize.xs,
    fontWeight: '700',
    letterSpacing: 1,
  },
  betaTitle: {
    color: colors.text.primary,
    fontSize: fontSize.xl,
    fontWeight: '700',
    marginTop: spacing.sm,
  },
  betaDescription: {
    color: colors.text.muted,
    fontSize: fontSize.md,
    textAlign: 'center',
    lineHeight: 22,
    maxWidth: 300,
  },
  betaFeatures: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.sm,
    marginTop: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    width: '100%',
    maxWidth: 300,
  },
  betaFeatureRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  betaFeatureText: {
    color: colors.text.secondary,
    fontSize: fontSize.sm,
  },
  betaNote: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    textAlign: 'center',
    marginTop: spacing.md,
    fontStyle: 'italic',
  },
})
