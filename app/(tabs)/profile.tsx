import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Alert,
  Image,
  Switch,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import Constants from "expo-constants";
import {
  User,
  Ruler,
  Trophy,
  ChevronRight,
  Flame,
  Edit3,
  Calendar,
  Timer,
  Volume2,
  Smartphone,
  Sun,
  Clock,
  TrendingUp,
} from "lucide-react-native";
import { useAppSelector, useAppDispatch } from "@/store";
import { selectSessionsArray } from "@/store/selectors";
import { useStats } from "@/features/progress/hooks/useStats";
import {
  setWeightUnit,
  setDefaultRestTime,
  setSoundEnabled,
  setVibrationEnabled,
  setKeepAwake,
  setAutoRestTimer,
  setShowPreviousValues,
} from "@/store/settingsSlice";
import { clearAll as clearWorkouts } from "@/store/workoutSlice";
import { clearProfile } from "@/store/profileSlice";
import { clearPRs } from "@/store/prSlice";
import { clearMeasurements } from "@/store/measurementsSlice";
import { clearAchievements } from "@/store/achievementSlice";
import { clearAll as clearStorage } from "@/services/storage";
import { RankBadge } from "@/features/progress/components/RankBadge";
import { WorkoutCalendar } from "@/features/workouts/components/WorkoutCalendar";
import { colors, spacing, fontSize, radius } from "@/constants/theme";

type WeightUnit = "lbs" | "kg";

export default function Profile() {
  const dispatch = useAppDispatch();
  const weightUnit = useAppSelector((state) => state.settings.weightUnit);
  const defaultRestTime = useAppSelector(
    (state) => state.settings.defaultRestTime,
  );
  const soundEnabled = useAppSelector((state) => state.settings.soundEnabled);
  const vibrationEnabled = useAppSelector(
    (state) => state.settings.vibrationEnabled,
  );
  const keepAwake = useAppSelector((state) => state.settings.keepAwake);
  const autoRestTimer = useAppSelector((state) => state.settings.autoRestTimer);
  const showPreviousValues = useAppSelector(
    (state) => state.settings.showPreviousValues,
  );
  const sessions = useAppSelector(selectSessionsArray);
  const profile = useAppSelector((state) => state.profile.profile);
  const { currentRank, totalSessions, totalSets, consecutiveWeeks, bestConsecutiveWeeks } =
    useStats();

  const REST_TIME_OPTIONS = [30, 60, 90, 120, 180];

  const displayName = profile.name || "Athlete";

  const memberSince = (() => {
    if (sessions.length === 0) return "Just joined"
    const earliest = sessions.reduce((min, s) => (s.date < min.date ? s : min))
    return new Date(earliest.date).toLocaleDateString("en-US", {
      month: "long",
      year: "numeric",
    })
  })()

  const handleUnitChange = (unit: WeightUnit) => {
    dispatch(setWeightUnit(unit));
  };

  const handleClearData = () => {
    Alert.alert(
      "Clear All Data",
      "This will delete all your workout history, profile, and settings. This cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Clear",
          style: "destructive",
          onPress: async () => {
            await clearStorage();
            dispatch(clearWorkouts());
            dispatch(clearProfile());
            dispatch(clearPRs());
            dispatch(clearMeasurements());
            dispatch(clearAchievements());
          },
        },
      ],
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.header}>Profile</Text>

        {/* User Card */}
        <Pressable
          style={styles.userCard}
          onPress={() => router.push("/edit-profile")}
        >
          <View style={styles.avatarContainer}>
            {profile.avatarUri ? (
              <Image
                source={{ uri: profile.avatarUri }}
                style={styles.avatar}
              />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <User size={32} color={colors.text.muted} />
              </View>
            )}
            <RankBadge rank={currentRank} size="sm" />
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName}>{displayName}</Text>
            <Text style={styles.memberSince}>Member since {memberSince}</Text>
          </View>
          <Edit3 size={20} color={colors.text.muted} />
        </Pressable>

        {/* Stats Overview */}
        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalSessions}</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{totalSets}</Text>
            <Text style={styles.statLabel}>Total Sets</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <View style={styles.streakValue}>
              <Flame size={16} color={colors.warning} />
              <Text style={styles.statValue}>{consecutiveWeeks}</Text>
            </View>
            <Text style={styles.statLabel}>Week Streak</Text>
          </View>
        </View>

        {/* Workout Calendar - Prominent placement */}
        <View style={styles.calendarSection}>
          <View style={styles.calendarHeader}>
            <View style={styles.calendarTitleRow}>
              <Calendar size={20} color={colors.success} />
              <Text style={styles.calendarTitle}>Workout Activity</Text>
            </View>
            <View style={styles.streakBadge}>
              <Flame size={14} color={colors.warning} />
              <Text style={styles.bestStreakText}>Best: {bestConsecutiveWeeks}w</Text>
            </View>
          </View>
        </View>
        <WorkoutCalendar weeksToShow={16} showLegend />

        {/* Quick Actions */}
        <View style={styles.section}>
          <Pressable
            style={({ pressed }) => [
              styles.menuItem,
              pressed && styles.menuItemPressed,
            ]}
            onPress={() => router.push("/measurements")}
          >
            <View
              style={[
                styles.menuIcon,
                { backgroundColor: colors.accent + "20" },
              ]}
            >
              <Ruler size={20} color={colors.accent} />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Measurements</Text>
              <Text style={styles.menuSubtitle}>
                Track body measurements over time
              </Text>
            </View>
            <ChevronRight size={20} color={colors.text.muted} />
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.menuItem,
              pressed && styles.menuItemPressed,
            ]}
            onPress={() => router.push("/achievements")}
          >
            <View
              style={[
                styles.menuIcon,
                { backgroundColor: colors.warning + "20" },
              ]}
            >
              <Trophy size={20} color={colors.warning} />
            </View>
            <View style={styles.menuContent}>
              <Text style={styles.menuTitle}>Achievements</Text>
              <Text style={styles.menuSubtitle}>View your earned badges</Text>
            </View>
            <ChevronRight size={20} color={colors.text.muted} />
          </Pressable>
        </View>

        {/* Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitleSmall}>Settings</Text>

          <View style={styles.settingsCard}>
            <View style={styles.settingsRow}>
              <Text style={styles.settingsLabel}>Weight Unit</Text>
              <View style={styles.toggleGroup}>
                <Pressable
                  style={[
                    styles.toggleButton,
                    weightUnit === "lbs" && styles.toggleActive,
                  ]}
                  onPress={() => handleUnitChange("lbs")}
                >
                  <Text
                    style={[
                      styles.toggleText,
                      weightUnit === "lbs" && styles.toggleTextActive,
                    ]}
                  >
                    lbs
                  </Text>
                </Pressable>
                <Pressable
                  style={[
                    styles.toggleButton,
                    weightUnit === "kg" && styles.toggleActive,
                  ]}
                  onPress={() => handleUnitChange("kg")}
                >
                  <Text
                    style={[
                      styles.toggleText,
                      weightUnit === "kg" && styles.toggleTextActive,
                    ]}
                  >
                    kg
                  </Text>
                </Pressable>
              </View>
            </View>
          </View>
        </View>

        {/* Workout Settings */}
        <View style={styles.section}>
          <Text style={styles.sectionTitleSmall}>Workout Settings</Text>

          <View style={styles.settingsCard}>
            {/* Default Rest Time */}
            <View style={styles.settingsRow}>
              <View style={styles.settingsLabelRow}>
                <Timer size={16} color={colors.text.muted} />
                <Text style={styles.settingsLabel}>Rest Timer</Text>
              </View>
              <View style={styles.restTimeGroup}>
                {REST_TIME_OPTIONS.map((time) => (
                  <Pressable
                    key={time}
                    style={[
                      styles.restTimeButton,
                      defaultRestTime === time && styles.restTimeActive,
                    ]}
                    onPress={() => dispatch(setDefaultRestTime(time))}
                  >
                    <Text
                      style={[
                        styles.restTimeText,
                        defaultRestTime === time && styles.restTimeTextActive,
                      ]}
                    >
                      {time >= 60 ? `${time / 60}m` : `${time}s`}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>

            <View style={styles.settingsDivider} />

            {/* Auto Rest Timer */}
            <View style={styles.settingsRow}>
              <View style={styles.settingsLabelRow}>
                <Clock size={16} color={colors.text.muted} />
                <View>
                  <Text style={styles.settingsLabel}>Auto Start Timer</Text>
                  <Text style={styles.settingsDescription}>
                    Start timer after logging set
                  </Text>
                </View>
              </View>
              <Switch
                value={autoRestTimer}
                onValueChange={(value) => {
                  dispatch(setAutoRestTimer(value));
                }}
                trackColor={{ false: colors.bg.tertiary, true: colors.accent }}
                thumbColor={colors.text.primary}
              />
            </View>

            <View style={styles.settingsDivider} />

            {/* Sound */}
            <View style={styles.settingsRow}>
              <View style={styles.settingsLabelRow}>
                <Volume2 size={16} color={colors.text.muted} />
                <Text style={styles.settingsLabel}>Sound</Text>
              </View>
              <Switch
                value={soundEnabled}
                onValueChange={(value) => {
                  dispatch(setSoundEnabled(value));
                }}
                trackColor={{ false: colors.bg.tertiary, true: colors.accent }}
                thumbColor={colors.text.primary}
              />
            </View>

            <View style={styles.settingsDivider} />

            {/* Vibration */}
            <View style={styles.settingsRow}>
              <View style={styles.settingsLabelRow}>
                <Smartphone size={16} color={colors.text.muted} />
                <Text style={styles.settingsLabel}>Vibration</Text>
              </View>
              <Switch
                value={vibrationEnabled}
                onValueChange={(value) => {
                  dispatch(setVibrationEnabled(value));
                }}
                trackColor={{ false: colors.bg.tertiary, true: colors.accent }}
                thumbColor={colors.text.primary}
              />
            </View>

            <View style={styles.settingsDivider} />

            {/* Keep Awake */}
            <View style={styles.settingsRow}>
              <View style={styles.settingsLabelRow}>
                <Sun size={16} color={colors.text.muted} />
                <View>
                  <Text style={styles.settingsLabel}>Keep Screen On</Text>
                  <Text style={styles.settingsDescription}>
                    During workouts
                  </Text>
                </View>
              </View>
              <Switch
                value={keepAwake}
                onValueChange={(value) => {
                  dispatch(setKeepAwake(value));
                }}
                trackColor={{ false: colors.bg.tertiary, true: colors.accent }}
                thumbColor={colors.text.primary}
              />
            </View>

            <View style={styles.settingsDivider} />

            {/* Show Previous Values */}
            <View style={styles.settingsRow}>
              <View style={styles.settingsLabelRow}>
                <TrendingUp size={16} color={colors.text.muted} />
                <View>
                  <Text style={styles.settingsLabel}>Show Previous Values</Text>
                  <Text style={styles.settingsDescription}>
                    Display last workout data
                  </Text>
                </View>
              </View>
              <Switch
                value={showPreviousValues}
                onValueChange={(value) => {
                  dispatch(setShowPreviousValues(value));
                }}
                trackColor={{ false: colors.bg.tertiary, true: colors.accent }}
                thumbColor={colors.text.primary}
              />
            </View>
          </View>
        </View>

        {/* Data */}
        <View style={styles.section}>
          <Text style={styles.sectionTitleSmall}>Data</Text>
          <Pressable
            style={({ pressed }) => [
              styles.dangerButton,
              pressed && styles.dangerButtonPressed,
            ]}
            onPress={handleClearData}
          >
            <Text style={styles.dangerText}>Clear All Data</Text>
          </Pressable>
        </View>

        {/* About */}
        <View style={styles.aboutSection}>
          <Text style={styles.appName}>MuscleMap</Text>
          <Text style={styles.appVersion}>Version {Constants.expoConfig?.version ?? '1.2.5'}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
  },
  scroll: {
    flex: 1,
  },
  content: {
    padding: spacing.md,
    paddingBottom: 120,
    gap: spacing.lg,
  },
  header: {
    color: colors.text.primary,
    fontSize: fontSize.xxl,
    fontWeight: "700",
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatarContainer: {
    position: "relative",
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  avatarPlaceholder: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.bg.tertiary,
    alignItems: "center",
    justifyContent: "center",
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: "600",
  },
  memberSince: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: "row",
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  statItem: {
    flex: 1,
    alignItems: "center",
  },
  statDivider: {
    width: 1,
    backgroundColor: colors.border,
  },
  statValue: {
    color: colors.text.primary,
    fontSize: fontSize.xl,
    fontWeight: "700",
  },
  statLabel: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: 4,
  },
  streakValue: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  section: {
    gap: spacing.sm,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  sectionTitle: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: "600",
  },
  sectionTitleSmall: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  calendarSection: {
    gap: spacing.sm,
  },
  calendarHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  calendarTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
  },
  calendarTitle: {
    color: colors.text.primary,
    fontSize: fontSize.lg,
    fontWeight: "600",
  },
  streakBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    backgroundColor: colors.warning + "20",
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  bestStreakText: {
    color: colors.warning,
    fontSize: fontSize.xs,
    fontWeight: "600",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    gap: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  menuItemPressed: {
    backgroundColor: colors.bg.tertiary,
  },
  menuIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: "600",
  },
  menuSubtitle: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: 2,
  },
  settingsCard: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: "hidden",
  },
  settingsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.md,
  },
  settingsLabel: {
    color: colors.text.primary,
    fontSize: fontSize.md,
  },
  settingsLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: spacing.sm,
    flex: 1,
  },
  settingsDescription: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    marginTop: 2,
  },
  settingsDivider: {
    height: 1,
    backgroundColor: colors.border,
    marginHorizontal: spacing.md,
  },
  restTimeGroup: {
    flexDirection: "row",
    gap: 4,
  },
  restTimeButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
    borderRadius: radius.sm,
    backgroundColor: colors.bg.tertiary,
    minWidth: 36,
    alignItems: "center",
  },
  restTimeActive: {
    backgroundColor: colors.accent,
  },
  restTimeText: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: "600",
  },
  restTimeTextActive: {
    color: colors.bg.primary,
  },
  toggleGroup: {
    flexDirection: "row",
    backgroundColor: colors.bg.tertiary,
    borderRadius: radius.sm,
    padding: 2,
  },
  toggleButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.md,
    borderRadius: radius.sm,
    minWidth: 48,
    alignItems: "center",
  },
  toggleActive: {
    backgroundColor: colors.accent,
  },
  toggleText: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    fontWeight: "600",
  },
  toggleTextActive: {
    color: colors.bg.primary,
  },
  dangerButton: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    padding: spacing.md,
    alignItems: "center",
    borderWidth: 1,
    borderColor: colors.border,
  },
  dangerButtonPressed: {
    backgroundColor: colors.bg.tertiary,
  },
  dangerText: {
    color: colors.danger,
    fontSize: fontSize.md,
    fontWeight: "500",
  },
  aboutSection: {
    alignItems: "center",
    paddingTop: spacing.lg,
  },
  appName: {
    color: colors.text.muted,
    fontSize: fontSize.md,
    fontWeight: "600",
  },
  appVersion: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    marginTop: 2,
  },
});
