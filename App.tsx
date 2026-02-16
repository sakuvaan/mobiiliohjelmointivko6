import React, { useState } from "react";
import { StyleSheet, Text, View, Pressable } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [barcode, setBarcode] = useState<string>("");
  const [scanned, setScanned] = useState(false);

  if (!permission) {
    return <View style={styles.container} />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Text style={styles.text}>Lupa kameran käyttöön vaaditaan</Text>
        <Pressable style={styles.button} onPress={requestPermission}>
          <Text style={styles.buttonText}>Salli Kameran Käyttö</Text>
        </Pressable>
      </View>
    );
  }

  function handleBarcodeScanned(result: { data: string }) {
    setBarcode(result.data);
    setScanned(true);
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarcodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["ean13", "ean8"],
        }}
      />

      <View style={styles.overlay}>
        <Text style={styles.text}>
          {barcode ? `Barcode: ${barcode}` : "Luetaan viivakoodia"}
        </Text>

        {scanned && (
          <Pressable
            style={styles.button}
            onPress={() => {
              setBarcode("");
              setScanned(false);
            }}
          >
            <Text style={styles.buttonText}>Lue uudestaan</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
  },
  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  camera: { 
    flex: 1 
  },
  overlay: {
    position: "absolute",
    bottom: 60,
    width: "100%",
    alignItems: "center",
    gap: 12,
  },
  text: {
    color: "white",
    fontSize: 18,
    backgroundColor: "rgba(0,0,0,0.4)",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  button: {
    backgroundColor: "#ff00ff",
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 6,
  },
  buttonText: { 
    color: "white",
    fontWeight: "600" 
  },
});
