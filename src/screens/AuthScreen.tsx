import React, {useState} from 'react';
import {StyleSheet, Text, TextInput, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {PrimaryButton} from '../components/PrimaryButton';
import {SurfaceCard} from '../components/SurfaceCard';
import {theme} from '../theme';

export function AuthScreen({onSignIn}: {onSignIn: () => void}) {
  const [stationId, setStationId] = useState('');
  const [operatorId, setOperatorId] = useState('');
  const [password, setPassword] = useState('');

  const canSignIn =
    stationId.trim().length > 2 &&
    operatorId.trim().length > 2 &&
    password.trim().length > 3;

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.background}>
        <View style={styles.orbTop} />
        <View style={styles.orbBottom} />
      </View>

      <View style={styles.content}>
        <Text style={styles.overline}>STATION AUTHENTICATION</Text>
        <Text style={styles.title}>Operator Sign-In</Text>
        <Text style={styles.subtitle}>
          Authenticate your station and operator credentials before processing
          any sovereign fuel redemptions.
        </Text>

        <SurfaceCard>
          <Text style={styles.label}>Station ID</Text>
          <TextInput
            onChangeText={setStationId}
            placeholder="e.g. ISB-PSO-014"
            placeholderTextColor="#B3B8AF"
            style={styles.input}
            value={stationId}
          />

          <Text style={styles.label}>Operator ID</Text>
          <TextInput
            onChangeText={setOperatorId}
            placeholder="e.g. OP-2048"
            placeholderTextColor="#B3B8AF"
            style={styles.input}
            value={operatorId}
          />

          <Text style={styles.label}>Passcode</Text>
          <TextInput
            secureTextEntry
            onChangeText={setPassword}
            placeholder="Enter secure passcode"
            placeholderTextColor="#B3B8AF"
            style={styles.input}
            value={password}
          />

          <PrimaryButton
            disabled={!canSignIn}
            label="Open Station Console"
            onPress={onSignIn}
          />
        </SurfaceCard>

        <View style={styles.noticeCard}>
          <Text style={styles.noticeTitle}>Shift Policy</Text>
          <Text style={styles.noticeText}>
            Each shift should sign in with traceable operator credentials so all
            scans, approvals, and fuel dispatches are audit-ready.
          </Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: theme.colors.background,
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: theme.colors.background,
  },
  orbTop: {
    position: 'absolute',
    top: -50,
    right: -60,
    width: 210,
    height: 210,
    borderRadius: 105,
    backgroundColor: '#DFE7D7',
    opacity: 0.75,
  },
  orbBottom: {
    position: 'absolute',
    bottom: -50,
    left: -80,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: '#E9DCCB',
    opacity: 0.6,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  overline: {
    color: '#B4A58E',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.8,
    textTransform: 'uppercase',
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: 34,
    fontWeight: '900',
    marginTop: 8,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 10,
    marginBottom: 22,
  },
  label: {
    color: '#5E675D',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0.8,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  input: {
    backgroundColor: theme.colors.inputBackground,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: theme.colors.inputBorder,
    color: theme.colors.textPrimary,
    fontSize: 16,
    paddingHorizontal: 16,
    paddingVertical: 16,
    marginBottom: 16,
  },
  noticeCard: {
    marginTop: 18,
    padding: 16,
    borderRadius: 18,
    backgroundColor: 'rgba(252,251,248,0.82)',
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
  },
  noticeTitle: {
    color: '#2A3629',
    fontSize: 14,
    fontWeight: '900',
  },
  noticeText: {
    color: '#6A7367',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
});
