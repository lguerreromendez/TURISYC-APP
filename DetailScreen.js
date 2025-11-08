import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, Image, ScrollView, Dimensions, Linking } from 'react-native';
import { WebView } from 'react-native-webview';
import Tts from 'react-native-tts';

export default function DetailScreen({ route }) {
  const { point } = route.params;
  const screenHeight = Dimensions.get('window').height;

  const [isSpeaking, setIsSpeaking] = useState(false);


  useEffect(() => {
  console.log('Punto recibido:', point);
}, []);

  // --- Configurar TTS ---
  useEffect(() => {
    // Español (España)
    Tts.setDefaultLanguage('es-ES-Standard-A'); 
    Tts.setDefaultRate(0.5);   // Velocidad
    Tts.setDefaultPitch(1.1);  // Tono
    // Limpiar listeners al desmontar
    return () => {
      Tts.stop();
      Tts.removeAllListeners('tts-finish');
      Tts.removeAllListeners('tts-cancel');
    };
  }, []);

  // --- Función para reproducir/detener el audio ---
  const speakInfo = () => {
    if (isSpeaking) {
      Tts.stop();
      setIsSpeaking(false);
    } else {
      Tts.speak(point.info);
      setIsSpeaking(true);

      Tts.addEventListener('tts-finish', () => setIsSpeaking(false));
      Tts.addEventListener('tts-cancel', () => setIsSpeaking(false));
    }
  };

  // --- Abrir Google Maps ---
  const openGoogleMaps = () => {
    if (point.mapLink) {
      Linking.openURL(point.mapLink);
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Nombre del punto */}
      <Text style={styles.name}>{point.name}</Text>

      {/* Información escrita */}
      <Text style={styles.info}>{point.info}</Text>

      {/* Imagen */}
      <Image source={{ uri: point.image }} style={styles.image} />

      <View style={styles.buttonContainer}>
        <Button title={isSpeaking ? "Detener Audio" : "Reproducir Audio"} onPress={speakInfo} />
      </View>
      
      {/* Botones */}
      <View style={styles.buttonContainer}>
        <Button title="Abrir en Google Maps" onPress={openGoogleMaps} />
      </View>

      

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  name: { fontSize: 22, fontWeight: 'bold', margin: 10 },
  info: { fontSize: 16, marginHorizontal: 10, marginBottom: 10 },
  image: { width: '100%', height: 200, resizeMode: 'cover', marginBottom: 10 },
  buttonContainer: { paddingHorizontal: 10, marginBottom: 10 },
  mapPreview: { width: '100%', height: 300, marginBottom: 20 },
  

});
Tts.voices().then(voices => console.log(voices));