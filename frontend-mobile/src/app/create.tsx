// Trip screen
// Lets user input destination and arrival time and get recommended departure time

import { useState } from 'react';
import { StyleSheet, View, Text, TextInput, Pressable, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function CreateTripScreen() {
  // useState holds values that can change — when they change, the screen re-renders
  const [destination, setDestination] = useState('');     // what the user types for destination
  const [arrivalTime, setArrivalTime] = useState('');     // what the user types for arrival time
  const [result, setResult] = useState<string | null>(null); // the recommended leave time from the API
  const [loading, setLoading] = useState(false);          // true while the API call is in flight

  // This function runs when the user taps "Get My Leave Time"
  async function handleSubmit() {
    // Basic validation: don't allow empty fields
    if (!destination || !arrivalTime) {
      Alert.alert('Missing Info', 'Please enter both a destination and arrival time.');
      return;
    }

    setLoading(true);   // show "Loading..." text
    setResult(null);    // clear the previous result

    try {
      // Make a POST request to our FastAPI backend
      const response = await fetch('http://127.0.0.1:8000/trip', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // tell the server we are sending JSON
        },
        body: JSON.stringify({
          destination: destination,
          arrival_time: arrivalTime,
        }),
      });

      // Parse the JSON response from the backend
      const data = await response.json();

      // Extract the leave_time from the response and store it
      setResult(data.leave_time);
    } catch (error) {
      // If the API is unreachable (e.g. backend isn't running), show a user-friendly error
      Alert.alert('Error', 'Could not reach the GoAhead server. Is the backend running?');
    } finally {
      setLoading(false); // always stop loading whether success or failure
    }
  }

  return (
    <SafeAreaView style={styles.container}>

      {/* ── Screen Header ── */}
      <View style={styles.header}>
        <Text style={styles.title}>Plan a Trip ✏️</Text>
        <Text style={styles.subtitle}>Tell GoAhead where you're going</Text>
      </View>

      {/* ── Form Card ── */}
      <View style={styles.card}>

        {/* Destination input */}
        <Text style={styles.label}>Where are you going?</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Boston, MA"
          placeholderTextColor="#475569"
          value={destination}
          onChangeText={setDestination} // updates the destination state as the user types
        />

        {/* Arrival time input */}
        <Text style={styles.label}>When do you need to arrive?</Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. 8:30 AM"
          placeholderTextColor="#475569"
          value={arrivalTime}
          onChangeText={setArrivalTime} // updates the arrivalTime state as the user types
        />

        {/* Submit Button */}
        <Pressable
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          onPress={handleSubmit}
        >
          <Text style={styles.buttonText}>
            {/* Show different text based on loading state */}
            {loading ? 'Calculating...' : 'Get My Leave Time →'}
          </Text>
        </Pressable>

      </View>

      {/* ── Result Card (only shown when we have a result from the API) ── */}
      {result && (
        <View style={styles.resultCard}>
          <Text style={styles.resultLabel}>⏱ Recommended Departure</Text>
          <Text style={styles.resultTime}>{result}</Text>
          <Text style={styles.resultNote}>
            Based on 50 min travel time with current conditions
          </Text>
        </View>
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    padding: 20,
  },
  header: {
    marginBottom: 24,
    marginTop: 8,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 14,
    color: '#94a3b8',
    marginTop: 4,
  },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 20,
    padding: 24,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#94a3b8',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#0f172a',
    borderRadius: 12,
    padding: 14,
    color: '#ffffff',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#334155',
  },
  button: {
    backgroundColor: '#38bdf8',
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 24,
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: '#0f172a',
    fontSize: 16,
    fontWeight: 'bold',
  },
  resultCard: {
    backgroundColor: '#052e16',  // dark green background
    borderRadius: 20,
    padding: 24,
    marginTop: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#16a34a',
  },
  resultLabel: {
    fontSize: 12,
    color: '#4ade80',
    fontWeight: '700',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  resultTime: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#4ade80',
    marginBottom: 8,
  },
  resultNote: {
    fontSize: 12,
    color: '#86efac',
    textAlign: 'center',
  },
});
