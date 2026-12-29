import { useEffect } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import Animated, { FadeIn, FadeInUp, ZoomIn } from "react-native-reanimated";

export default function Index() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/(auth)/welcome");
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.container}>
      <Animated.View entering={ZoomIn.duration(800)} style={styles.content}>
        <Text style={styles.logo}>🍳</Text>

        <Animated.Text entering={FadeIn.duration(800)} style={styles.title}>
          ReelChef
        </Animated.Text>

        <Animated.Text
          entering={FadeInUp.delay(300).duration(800)}
          style={styles.subtitle}
        >
          Your favourite recipes, all in one place.
        </Animated.Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F5F0",
    justifyContent: "center",
    alignItems: "center",
  },

  content: {
    alignItems: "center",
  },

  logo: {
    fontSize: 65,
    marginBottom: 15,
  },

  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#537A56",
  },

  subtitle: {
    fontSize: 14,
    color: "#777777",
    marginTop: 10,
  },
});
