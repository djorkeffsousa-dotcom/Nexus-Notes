import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  SafeAreaProvider,
  SafeAreaView,
} from "react-native-safe-area-context";

export default function App() {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar style="dark" />

        <View style={styles.content}>


          <View style={styles.iconContainer}>
            <Ionicons
              name="document-text-outline"
              size={48}
              color="#FFFFFF"
            />
          </View>

          <Text style={styles.title}>
            Nexus Notes
          </Text>

          <Text style={styles.subtitle}>
            Organize suas ideias
          </Text>

          <View style={styles.statusContainer}>
            <View style={styles.statusIndicator} />

            <Text style={styles.statusText}>
              Ambiente configurado
            </Text>
          </View>

        </View>

        <View style={styles.footer}>
          <Text style={styles.version}>
            Versão 0.1.0
          </Text>
        </View>

      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },

  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  title: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#111827",
    marginTop: 24,
  },

  iconContainer: {
    width: 88,
    height: 88,
    backgroundColor: "#4F46E5",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
  },



  statusText: {
    fontSize: 14,
    fontWeight: "500",
    color: "#475569",
  },

  subtitle: {
    fontSize: 16,
    color: "#64748B",
    marginTop: 8,
  },


  version: {
    fontSize: 12,
    color: "#94A3B8",
  },

  footer: {
    alignItems: "center",
    paddingVertical: 16,
  },

  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 24,
    gap: 8,
  },

  statusIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#16A34A",
  },



});