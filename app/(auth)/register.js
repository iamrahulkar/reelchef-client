import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  Alert,
  ScrollView,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

export default function RegisterScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      Alert.alert("Missing information", "Please fill in all fields.");
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      Alert.alert("Invalid email", "Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      Alert.alert(
        "Weak password",
        "Password must contain at least 8 characters.",
      );
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Password mismatch", "Your passwords do not match.");
      return;
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView style={{ flex: 1 }}>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
        >
          <Pressable style={styles.backButton} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={23} color="#282A24" />
          </Pressable>

          {/* BRAND */}
          <View style={styles.brandContainer}>
            <View style={styles.logoContainer}>
              <Ionicons name="restaurant-outline" size={26} color="#537A56" />
            </View>

            <Text style={styles.brandName}>ReelChef</Text>
          </View>

          {/* HEADING */}
          <View style={styles.headingContainer}>
            <Text style={styles.heading}>Create your account</Text>

            <Text style={styles.description}>
              Join ReelChef and turn your favourite cooking videos into recipes.
            </Text>
          </View>

          {/* FORM */}
          <View style={styles.formContainer}>
            {/* NAME */}
            <Text style={styles.label}>Full name</Text>

            <View style={styles.inputContainer}>
              <Ionicons name="person-outline" size={20} color="#999999" />

              <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                placeholderTextColor="#999999"
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
              />
            </View>

            {/* EMAIL */}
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

            {/* PASSWORD */}
            <Text style={styles.label}>Password</Text>

            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color="#999999" />

              <TextInput
                style={styles.input}
                placeholder="Create a password"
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

            {/* CONFIRM PASSWORD */}
            <Text style={styles.label}>Confirm password</Text>

            <View style={styles.inputContainer}>
              <Ionicons name="lock-closed-outline" size={20} color="#999999" />

              <TextInput
                style={styles.input}
                placeholder="Confirm your password"
                placeholderTextColor="#999999"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showConfirmPassword}
                autoCapitalize="none"
              />

              <Pressable
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <Ionicons
                  name={showConfirmPassword ? "eye-off-outline" : "eye-outline"}
                  size={21}
                  color="#999999"
                />
              </Pressable>
            </View>
          </View>

          {/* REGISTER BUTTON */}
          <Pressable style={styles.primaryButton} onPress={handleRegister}>
            <Text style={styles.primaryButtonText}>Create Account</Text>

            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </Pressable>

          {/* LOGIN LINK */}
          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>

            <Pressable onPress={() => router.replace("/(auth)/login")}>
              <Text style={styles.footerLink}>Log in</Text>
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
    marginTop: 15,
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
    marginTop: 35,
    marginBottom: 25,
  },

  heading: {
    fontSize: 29,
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
    marginBottom: 25,
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#282A24",
    marginBottom: 9,
    marginTop: 16,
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
    marginTop: 25,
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
