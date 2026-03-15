import {
  View,
  Text,
  Pressable,
  Alert,
  Linking,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Constants from "expo-constants";
import { useAppSelector, useAppDispatch } from "@/store";
import { setWeightUnit } from "@/store/settingsSlice";
import { clearAll as clearWorkouts } from "@/store/workoutSlice";
import { clearProfile } from "@/store/profileSlice";
import { clearPRs } from "@/store/prSlice";
import { clearMeasurements } from "@/store/measurementsSlice";
import { clearAchievements } from "@/store/achievementSlice";
import { clearAll as clearStorage } from "@/services/storage";
import { colors, spacing, fontSize, radius } from "@/constants/theme";

type WeightUnit = "lbs" | "kg";

export default function Settings() {
  const dispatch = useAppDispatch();
  const weightUnit = useAppSelector((state) => state.settings.weightUnit);

  const handleUnitChange = (unit: WeightUnit) => {
    dispatch(setWeightUnit(unit));
  };

  const handleClearData = () => {
    Alert.alert(
      "Clear All Data",
      "This will delete all your workout history and settings. This cannot be undone.",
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
      ]
    );
  };

  const handleGitHub = () => {
    Linking.openURL("https://github.com/anthonyjomarq/MuscleMap-App");
  };

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Text style={styles.header}>Settings</Text>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        <View style={styles.card}>
          <View style={styles.row}>
            <Text style={styles.rowLabel}>Weight Unit</Text>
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

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Data</Text>
        <View style={styles.card}>
          <Pressable
            style={({ pressed }) => [
              styles.dangerRow,
              pressed && styles.dangerRowPressed,
            ]}
            onPress={handleClearData}
          >
            <Text style={styles.dangerText}>Clear All Data</Text>
          </Pressable>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <View style={styles.card}>
          <View style={styles.aboutRow}>
            <Text style={styles.aboutTitle}>MuscleMap</Text>
            <Text style={styles.aboutVersion}>v{Constants.expoConfig?.version ?? '1.0.0'}</Text>
          </View>
          <Text style={styles.aboutDescription}>
            Track your workouts and visualize muscle balance with a heat map.
          </Text>
          <Pressable
            style={({ pressed }) => [
              styles.linkRow,
              pressed && styles.linkRowPressed,
            ]}
            onPress={handleGitHub}
          >
            <Text style={styles.linkText}>View on GitHub</Text>
            <Text style={styles.linkArrow}>→</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bg.primary,
    padding: spacing.md,
  },
  header: {
    color: colors.text.primary,
    fontSize: fontSize.xxl,
    fontWeight: "700",
    marginBottom: spacing.lg,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    color: colors.text.muted,
    fontSize: fontSize.xs,
    fontWeight: "600",
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginBottom: spacing.sm,
    marginLeft: spacing.xs,
  },
  card: {
    backgroundColor: colors.bg.secondary,
    borderRadius: radius.md,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.md,
  },
  rowLabel: {
    color: colors.text.primary,
    fontSize: fontSize.md,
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
  dangerRow: {
    padding: spacing.md,
  },
  dangerRowPressed: {
    backgroundColor: colors.bg.tertiary,
  },
  dangerText: {
    color: colors.danger,
    fontSize: fontSize.md,
    fontWeight: "500",
  },
  aboutRow: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: spacing.sm,
    padding: spacing.md,
    paddingBottom: spacing.xs,
  },
  aboutTitle: {
    color: colors.text.primary,
    fontSize: fontSize.md,
    fontWeight: "600",
  },
  aboutVersion: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
  },
  aboutDescription: {
    color: colors.text.muted,
    fontSize: fontSize.sm,
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.md,
    lineHeight: 20,
  },
  linkRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.bg.tertiary,
  },
  linkRowPressed: {
    backgroundColor: colors.bg.tertiary,
  },
  linkText: {
    color: colors.accent,
    fontSize: fontSize.md,
  },
  linkArrow: {
    color: colors.accent,
    fontSize: fontSize.md,
  },
});
