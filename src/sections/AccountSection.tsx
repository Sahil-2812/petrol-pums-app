import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {SurfaceCard} from '../components/SurfaceCard';
import {theme} from '../theme';

const settings = [
  'Operator permissions',
  'Shift reconciliation',
  'Support and incident reporting',
];

export function AccountSection({onSignOut}: {onSignOut: () => void}) {
  return (
    <View>
      <SurfaceCard>
        <Text style={styles.title}>Station Profile</Text>
        <Text style={styles.subtitle}>PSO Blue Area - Station ID ISB-PSO-014</Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>ACTIVE OPERATOR</Text>
          <Text style={styles.infoValue}>OP-2048</Text>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>SHIFT STATUS</Text>
          <Text style={styles.infoValue}>Open and synced</Text>
        </View>

        {settings.map(item => (
          <View key={item} style={styles.settingRow}>
            <Text style={styles.settingText}>{item}</Text>
            <Text style={styles.settingArrow}>&gt;</Text>
          </View>
        ))}
      </SurfaceCard>

      <Pressable style={styles.signOutButton} onPress={onSignOut}>
        <Text style={styles.signOutText}>Close Shift and Sign Out</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  title: {
    color: theme.colors.textPrimary,
    fontSize: 24,
    fontWeight: '900',
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 13,
    marginTop: 8,
    marginBottom: 14,
  },
  infoCard: {
    borderRadius: 16,
    backgroundColor: '#F1F1EC',
    padding: 14,
    marginBottom: 10,
  },
  infoLabel: {
    color: '#8A9188',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  infoValue: {
    color: theme.colors.textPrimary,
    fontSize: 18,
    fontWeight: '900',
    marginTop: 8,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  settingText: {
    color: '#2A3629',
    fontSize: 14,
    fontWeight: '800',
  },
  settingArrow: {
    color: '#8A9188',
    fontSize: 18,
    fontWeight: '800',
  },
  signOutButton: {
    minHeight: 54,
    borderRadius: 16,
    backgroundColor: '#FBECE7',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 18,
  },
  signOutText: {
    color: theme.colors.red,
    fontSize: 15,
    fontWeight: '900',
  },
});
