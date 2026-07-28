// Alerts Screen - not live traffic feed yet
// Shows traffic warnings and incidents on the user's commute route


import { StyleSheet, View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// set up alert blueprint
type TrafficAlert = {
  id: string;
  severity: 'high' | 'medium' | 'low'; // only these three values allowed
  title: string;
  location: string;
  delay: string;
  time: string;
};

//mock alerts for now - will come from live traffic feeds later
const MOCK_ALERTS: TrafficAlert[] = [
  {
    id: '1',
    severity: 'high',
    title: '🚨 Accident Reported',
    location: 'I-93 South near Exit 18',
    delay: '+25 min delay',
    time: '7:12 AM',
  },
  {
    id: '2',
    severity: 'medium',
    title: '🚧 Road Construction',
    location: 'Storrow Drive Westbound',
    delay: '+10 min delay',
    time: '6:45 AM',
  },
  {
    id: '3',
    severity: 'low',
    title: '🌧️ Rain Advisory',
    location: 'All routes',
    delay: '+8 min delay',
    time: '6:30 AM',
  },
];

// Maps a severity level to a set of colors
function getSeverityColors(severity: TrafficAlert['severity']) {
  if (severity === 'high')   return { border: '#ef4444', bg: '#450a0a', text: '#fca5a5' };
  if (severity === 'medium') return { border: '#f59e0b', bg: '#451a03', text: '#fcd34d' };
  return                            { border: '#38bdf8', bg: '#0c1a2e', text: '#7dd3fc' };
}

export default function AlertsScreen() {
  return (
    <SafeAreaView style={styles.container}>

      {/* ── Screen Header ── */}
      <View style={styles.header}>
        <Text style={styles.title}>Alerts 🔔</Text>
        <Text style={styles.subtitle}>Live conditions on your routes</Text>
      </View>

      {/* ScrollView allows the list to scroll if there are many alerts */}
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Map over each alert and render a card for it */}
        {/* .map() loops over the array and returns a new array of JSX elements */}
        {MOCK_ALERTS.map((alert) => {
          const colors = getSeverityColors(alert.severity);

          return (
            <View
              key={alert.id}  // React needs a unique key for each list item
              style={[
                styles.alertCard,
                { backgroundColor: colors.bg, borderLeftColor: colors.border }
              ]}
            >
              <View style={styles.alertTop}>
                <Text style={[styles.alertTitle, { color: colors.text }]}>
                  {alert.title}
                </Text>
                <Text style={styles.alertTime}>{alert.time}</Text>
              </View>

              <Text style={styles.alertLocation}>{alert.location}</Text>

              <View style={[styles.delayBadge, { borderColor: colors.border }]}>
                <Text style={[styles.delayText, { color: colors.text }]}>
                  {alert.delay}
                </Text>
              </View>
            </View>
          );
        })}

        {/* Padding at the bottom so the last card isn't hidden behind the tab bar */}
        <View style={{ height: 100 }} />
      </ScrollView>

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
  alertCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    borderLeftWidth: 4,
  },
  alertTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  alertTitle: {
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
  },
  alertTime: {
    fontSize: 12,
    color: '#64748b',
    marginLeft: 8,
  },
  alertLocation: {
    fontSize: 13,
    color: '#94a3b8',
    marginBottom: 12,
  },
  delayBadge: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
    alignSelf: 'flex-start',
  },
  delayText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
