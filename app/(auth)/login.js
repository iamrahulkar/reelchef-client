import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  ScrollView,
  Alert,
  Platform,
  KeyboardAvoidingView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = () => {
    if (!email.trim() || !password) {
      Alert.alert(
        "Missing information",
        "Please enter your email and password.",
      );
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={23} color="#282A24" />
          </Pressable>

          <View style={styles.brandContainer}>
            <View style={styles.logoContainer}>
              <Ionicons name="restaurant-outline" size={26} color="#537A56" />
            </View>

            <Text style={styles.brandName}>ReelChef</Text>
          </View>

          <View style={styles.headingContainer}>
            <Text style={styles.heading}>Welcome back!</Text>

            <Text style={styles.description}>
              Log in to continue discovering and creating delicious recipes.
            </Text>
          </View>

          <View style={styles.formContainer}>
            <Text style={styles.label}>Email address</Text>

            <View style={styles.inputContainer}>
              <Ionicons name="mail-outline" size={20} color="#999999" />

              <TextInput
                style={styles.input}
                placeholder="Enter your email"
                placeholderTextColor="#999999"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <Text style={styles.label}>Password</Text>

            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color="#999999" />

              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor="#999999"
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />

              <Pressable onPress={() => setShowPassword(!showPassword)}>
                <Ionicons
                  name={showPassword ? "eye-off-outline" : "eye-outline"}
                  size={21}
                  color="#999999"
                />
              </Pressable>
            </View>

            <Pressable
              style={styles.forgotPassword}
              onPress={() => router.push("/(auth)/forgot-password")}
            >
              <Text style={styles.forgotPasswordText}>Forgot Password?</Text>
            </Pressable>
          </View>

          <Pressable style={styles.primaryButton} onPress={handleLogin}>
            <Text style={styles.primaryButtonText}>Log In</Text>

            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </Pressable>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>

            <Pressable onPress={() => router.replace("/(auth)/register")}>
              <Text style={styles.footerLink}>Sign up</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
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
    paddingTop: 12,
    paddingBottom: 25,
  },

  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#E7EDE2",
    alignItems: "center",
    justifyContent: "center",
  },

  brandContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 25,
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
  },

  headingContainer: {
    marginTop: 45,
    marginBottom: 35,
  },

  heading: {
    fontSize: 30,
    fontWeight: "800",
    color: "#282A24",
  },

  description: {
    fontSize: 14,
    color: "#77766E",
    lineHeight: 22,
    marginTop: 10,
  },

  formContainer: {
    marginBottom: 30,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#282A24",
    marginBottom: 9,
    marginTop: 18,
  },

  inputContainer: {
    height: 56,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E2D9",
    backgroundColor: "#FFFFFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 15,
  },

  input: {
    flex: 1,
    fontSize: 14,
    color: "#282A24",
    marginLeft: 12,
    paddingVertical: 10,
  },

  forgotPassword: {
    alignSelf: "flex-end",
    marginTop: 16,
  },

  forgotPasswordText: {
    color: "#537A56",
    fontSize: 13,
    fontWeight: "600",
  },

  primaryButton: {
    height: 56,
    borderRadius: 16,
    backgroundColor: "#537A56",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },

  primaryButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },

  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 30,
  },

  footerText: {
    fontSize: 14,
    color: "#77766E",
  },

  footerLink: {
    fontSize: 14,
    color: "#537A56",
    fontWeight: "700",
  },
});
