import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { moodAPI } from '../api';

const EMOTION_EMOJI = {
  happy: '😊',
  sad: '😢',
  angry: '😠',
  fear: '😨',
  surprise: '😮',
  neutral: '😐',
  disgust: '😕',
};

export default function MoodCameraScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [emotion, setEmotion] = useState(null);
  const [support, setSupport] = useState(null);
  const [scanning, setScanning] = useState(false);
  const cameraRef = useRef(null);

  const captureAndAnalyze = async () => {
    if (!cameraRef.current || scanning) return;
    setScanning(true);
    setEmotion(null);
    setSupport(null);
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.5 });
      const data = await moodAPI(photo.uri);
      setEmotion(data.emotion);
      setSupport(data.support_message);
    } catch {
      alert('Could not analyze — please try again');
    }
    setScanning(false);
  };

  if (!permission) {
    return <View style={styles.center}><Text>Requesting camera permission...</Text></View>;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.permText}>Camera access is needed to detect your mood.</Text>
        <TouchableOpacity style={styles.button} onPress={requestPermission}>
          <Text style={styles.btnText}>Allow Camera</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>How are you feeling?</Text>
      <Text style={styles.subtitle}>
        I'll look at your face and offer some support.
      </Text>

      <CameraView
        style={styles.camera}
        ref={cameraRef}
        facing="front"
      />

      <TouchableOpacity
        style={[styles.button, scanning && styles.buttonDisabled]}
        onPress={captureAndAnalyze}
        disabled={scanning}
      >
        <Text style={styles.btnText}>
          {scanning ? 'Reading your face...' : 'Check my mood 📸'}
        </Text>
      </TouchableOpacity>

      {emotion && (
        <View style={styles.resultCard}>
          <Text style={styles.emoji}>{EMOTION_EMOJI[emotion] || '😐'}</Text>
          <Text style={styles.emotionText}>
            You look {emotion}
          </Text>
          <Text style={styles.supportText}>{support}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 8, color: '#222' },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 16 },
  permText: { fontSize: 15, color: '#444', textAlign: 'center', marginBottom: 20 },
  camera: { height: 300, borderRadius: 16, overflow: 'hidden' },
  button: {
    backgroundColor: '#6C63FF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonDisabled: { opacity: 0.7 },
  btnText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  resultCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginTop: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginBottom: 32,
  },
  emoji: { fontSize: 56, marginBottom: 8 },
  emotionText: { fontSize: 18, fontWeight: '600', marginBottom: 12, color: '#333' },
  supportText: {
    fontSize: 14,
    lineHeight: 22,
    color: '#444',
    textAlign: 'center',
  },
});
