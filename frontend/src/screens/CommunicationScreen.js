import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { communicateAPI } from '../api';

const RECIPIENT_TYPES = [
  { label: 'General', value: 'general' },
  { label: 'Professor', value: 'professor' },
  { label: 'Friend', value: 'friend' },
  { label: 'Employer', value: 'employer' },
];

export default function CommunicationScreen() {
  const [input, setInput] = useState('');
  const [recipientType, setRecipientType] = useState('general');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await communicateAPI(input, recipientType);
      setResult(data);
    } catch {
      alert('Connection error — is the backend running?');
    }
    setLoading(false);
  };

  return (
    <ScrollView style={styles.container} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>Communication Helper</Text>
      <Text style={styles.subtitle}>
        Type what you want to say. I'll help you say it clearly.
      </Text>

      <Text style={styles.label}>Who are you writing to?</Text>
      <View style={styles.chipRow}>
        {RECIPIENT_TYPES.map((r) => (
          <TouchableOpacity
            key={r.value}
            style={[styles.chip, recipientType === r.value && styles.chipActive]}
            onPress={() => setRecipientType(r.value)}
          >
            <Text style={[styles.chipText, recipientType === r.value && styles.chipTextActive]}>
              {r.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={styles.input}
        multiline
        placeholder="Type your message here..."
        placeholderTextColor="#aaa"
        value={input}
        onChangeText={setInput}
      />

      <TouchableOpacity
        style={[styles.button, loading && styles.buttonDisabled]}
        onPress={handleSubmit}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.btnText}>Help me say this ✨</Text>
        )}
      </TouchableOpacity>

      {result && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>Here are 2 ways to say it:</Text>
          <Text style={styles.resultText}>{result.response}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
  title: { fontSize: 24, fontWeight: '600', marginBottom: 8, color: '#222' },
  subtitle: { fontSize: 14, color: '#666', marginBottom: 20 },
  label: { fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 8 },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: 16 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#ccc',
    backgroundColor: '#fff',
  },
  chipActive: { borderColor: '#6C63FF', backgroundColor: '#6C63FF' },
  chipText: { fontSize: 13, color: '#555' },
  chipTextActive: { color: '#fff', fontWeight: '600' },
  input: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    minHeight: 120,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    textAlignVertical: 'top',
    color: '#222',
  },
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
    padding: 16,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginBottom: 32,
  },
  resultTitle: { fontWeight: '600', marginBottom: 8, color: '#333' },
  resultText: { fontSize: 14, lineHeight: 22, color: '#333' },
});
