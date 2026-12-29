import { View, Text, StyleSheet, ScrollView, Pressable } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function WelcomeScreen() {
  const router = useRouter();

  const handleGetStarted = () => {
    router.push("/(auth)/register");
  };

  const handleLogin = () => {
    router.push("/(auth)/login");
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.brandContainer}>
          <View style={styles.logoContainer}>
            <Ionicons name="restaurant-outline" size={27} color="#537A56" />
          </View>

          <Text style={styles.brandName}>ReelChef</Text>
        </View>

        <View style={styles.imageContainer}>
          <Image
            source={{
              uri: "https://images.unsplash.com/photo-1547592180-85f173990554?w=1000",
            }}
            style={styles.heroImage}
            contentFit="cover"
          />

          <View style={styles.imageBadge}>
            <Ionicons name="sparkles" size={14} color="#FFFFFF" />
            <Text style={styles.imageBadgeText}>Powered by AI</Text>
          </View>
        </View>

        <View style={styles.contentContainer}>
          <Text style={styles.heading}>
            Your favourite Reels,
            {"\n"}
            now recipes.
          </Text>

          <Text style={styles.description}>
            Found something delicious on Instagram or YouTube? Turn cooking
            videos into easy, step-by-step recipes with your personal AI cooking
            assistant.
          </Text>
        </View>

        <View style={styles.buttonContainer}>
          <Pressable
            onPress={handleGetStarted}
            style={({ pressed }) => [
              styles.primaryButton,
              pressed && styles.pressedButton,
            ]}
          >
            <Text style={styles.primaryButtonText}>Get Started</Text>

            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </Pressable>

          <Pressable onPress={handleLogin} style={styles.loginButton}>
            <Text style={styles.loginText}>
              Already have an account?{" "}
              <Text style={styles.loginHighlight}>Log in</Text>
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F0",
  },

  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingTop: 15,
    paddingBottom: 25,
  },

  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 25,
  },

  logoContainer: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#E7EDE2",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },

  brandName: {
    fontSize: 25,
    fontWeight: "700",
    color: "#282A24",
    letterSpacing: -0.7,
  },

  imageContainer: {
    width: "100%",
    height: 310,
    borderRadius: 28,
    overflow: "hidden",
    position: "relative",
  },

  heroImage: {
    width: "100%",
    height: "100%",
  },

  imageBadge: {
    position: "absolute",
    bottom: 16,
    left: 16,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(40, 42, 36, 0.8)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },

  imageBadgeText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 6,
  },

  contentContainer: {
    alignItems: "center",
    marginTop: 28,
  },

  heading: {
    fontSize: 32,
    fontWeight: "800",
    color: "#282A24",
    textAlign: "center",
    lineHeight: 40,
    letterSpacing: -0.8,
  },

  description: {
    fontSize: 15,
    color: "#77766E",
    textAlign: "center",
    lineHeight: 24,
    marginTop: 14,
    paddingHorizontal: 4,
  },

  buttonContainer: {
    marginTop: 30,
  },

  primaryButton: {
    height: 56,
    backgroundColor: "#537A56",
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  pressedButton: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },

  loginButton: {
    alignItems: "center",
    paddingVertical: 18,
  },

  loginText: {
    fontSize: 14,
    color: "#77766E",
  },

  loginHighlight: {
    color: "#537A56",
    fontWeight: "700",
  },
});
