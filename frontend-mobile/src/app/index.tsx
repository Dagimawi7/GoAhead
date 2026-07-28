// Home screen 

import { StyleSheet, View, Text } from 'react-native';  // component to style 
import { SafeAreaView } from 'react-native-safe-area-context'; // compent to push content below status bar and notch

export default function HomeScreen() {
  return (
    // SafeAreaView pushes content below the phone's status bar/notch
    <SafeAreaView style={styles.container}>

      {/* ── App Header ── */}
      <View style={styles.header}>
        <Text style={styles.appName}>GoAhead ⚡️</Text>
        <Text style={styles.subtitle}>Your AI Commute Assistant</Text>
      </View>

      {/* ── Next Trip Card ── */}
      {/* shows the commute for today */}
      <View style={styles.card}>

        <Text style={styles.cardLabel}>NEXT TRIP</Text>

        {/* where is the user going? */}
        <Text style={styles.destination}>📍 Cambridge → Boston</Text>

        {/* Divider line */}
        <View style={styles.divider} />

        {/* The two key data points: arrive by when, and leave at when */}
        <View style={styles.timeRow}>
          <View style={styles.timeBlock}>
            <Text style={styles.timeLabel}>Arrive by</Text>
            <Text style={styles.timeValue}>8:30 AM</Text>
          </View>

          <View style={styles.timeBlock}>
            <Text style={styles.timeLabel}>Leave at</Text>
            {/* This is the core value GoAhead provides! */}
            <Text style={[styles.timeValue, styles.leaveTime]}>7:40 AM</Text>
          </View>
        </View>

        {/* ── Stats Row: travel time, traffic, confidence ── */}
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>50 min</Text>
            <Text style={styles.statLabel}>Travel Time</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>🟡</Text>
            <Text style={styles.statLabel}>Moderate Traffic</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>91%</Text>
            <Text style={styles.statLabel}>Confidence</Text>
          </View>
        </View>

      </View>

      {/* ── Alert Banner ── */}
      {/* This will eventually come from real-time traffic feeds */}
      <View style={styles.alertBanner}>
        <Text style={styles.alertText}>
          ⚠️ Accident reported on I-93 S. Alternative route available.
        </Text>
      </View>

    </SafeAreaView>
  );
}

// StyleSheet.create organizes all CSS-like styling for React Native
const styles = StyleSheet.create({
  container: {
    flex: 1,                    // takes up full screen height
    backgroundColor: '#0f172a', // dark navy background
    padding: 20,
  },
  header: {
    marginBottom: 24,
    marginTop: 8,
  },
  appName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  subtitle: {
    fontSize: 14,
    color: '#94a3b8',           // muted gray
    marginTop: 4,
  },
  card: {
    backgroundColor: '#1e293b', // dark card background
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#38bdf8',           // electric blue for the label
    letterSpacing: 1.5,
    marginBottom: 12,
  },
  destination: {
    fontSize: 20,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#334155',
    marginBottom: 16,
  },
  timeRow: {
    flexDirection: 'row',       // side by side
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  timeBlock: {
    alignItems: 'center',
  },
  timeLabel: {
    fontSize: 13,
    color: '#94a3b8',
    marginBottom: 6,
  },
  timeValue: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  leaveTime: {
    color: '#4ade80',           // green to highlight the key action: when to LEAVE
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#334155',
    paddingTop: 16,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ffffff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 11,
    color: '#64748b',
  },
  alertBanner: {
    backgroundColor: '#451a03', // dark amber warning color
    borderRadius: 12,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#f59e0b', // amber left border for visual emphasis
  },
  alertText: {
    fontSize: 13,
    color: '#fcd34d',
    lineHeight: 20,
  },
});
