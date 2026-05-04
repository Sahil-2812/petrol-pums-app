import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {SurfaceCard} from '../components/SurfaceCard';
import {theme} from '../theme';

const transactions = [
  {citizen: 'CNIC Verified - LEA-1234', liters: '8.5L', pump: 'Pump 04'},
  {citizen: 'CNIC Verified - BGL-7721', liters: '6.0L', pump: 'Pump 02'},
  {citizen: 'Manual Review - Token mismatch', liters: '--', pump: 'Pump 03'},
];

export function DashboardSection() {
  return (
    <View>
      <SurfaceCard>
        <Text style={styles.lead}>Active Shift</Text>
        <Text style={styles.stationName}>PSO Blue Area Station</Text>
        <Text style={styles.stationMeta}>Islamabad - Shift A - Operator OP-2048</Text>

        <View style={styles.metricsRow}>
          <View style={styles.metricCard}>
            <Text style={styles.metricLabel}>PENDING SCANS</Text>
            <Text style={styles.metricValue}>04</Text>
          </View>
          <View style={styles.metricCard}>
            <Text style={styles.metricLabel}>DISPENSED TODAY</Text>
            <Text style={styles.metricValue}>184L</Text>
          </View>
        </View>

        <View style={styles.integrityRow}>
          <View style={styles.integrityDot} />
          <Text style={styles.integrityText}>Integrity monitor healthy</Text>
        </View>
      </SurfaceCard>

      <View style={styles.inlineGrid}>
        <View style={styles.inlineCard}>
          <Text style={styles.inlineLabel}>PUMPS LIVE</Text>
          <Text style={styles.inlineValue}>06 / 08</Text>
        </View>
        <View style={styles.inlineCard}>
          <Text style={styles.inlineLabel}>REJECTED TOKENS</Text>
          <Text style={styles.inlineValue}>02</Text>
        </View>
      </View>

      <SurfaceCard>
        <Text style={styles.sectionTitle}>Recent Verification Queue</Text>
        {transactions.map(item => (
          <View key={`${item.citizen}-${item.pump}`} style={styles.queueItem}>
            <View style={styles.queueIcon}>
              <Text style={styles.queueIconText}>TX</Text>
            </View>
            <View style={styles.queueBody}>
              <Text style={styles.queueCitizen}>{item.citizen}</Text>
              <Text style={styles.queueMeta}>{item.pump}</Text>
            </View>
            <Text style={styles.queueLiters}>{item.liters}</Text>
          </View>
        ))}
      </SurfaceCard>
    </View>
  );
}

const styles = StyleSheet.create({
  lead: {
    color: '#6B7468',
    fontSize: 13,
    fontWeight: '800',
  },
  stationName: {
    color: theme.colors.textPrimary,
    fontSize: 28,
    fontWeight: '900',
    marginTop: 8,
  },
  stationMeta: {
    color: theme.colors.textSecondary,
    fontSize: 13,
    marginTop: 6,
  },
  metricsRow: {
    flexDirection: 'row',
    marginTop: 18,
  },
  metricCard: {
    flex: 1,
    borderRadius: 16,
    backgroundColor: '#F1F1EC',
    padding: 14,
  },
  metricLabel: {
    color: '#8A9188',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  metricValue: {
    color: theme.colors.textPrimary,
    fontSize: 28,
    fontWeight: '900',
    marginTop: 8,
  },
  integrityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },
  integrityDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.greenDark,
    marginRight: 8,
  },
  integrityText: {
    color: theme.colors.greenDark,
    fontSize: 12,
    fontWeight: '800',
  },
  inlineGrid: {
    flexDirection: 'row',
    marginTop: 16,
    marginBottom: 16,
  },
  inlineCard: {
    flex: 1,
    borderRadius: 18,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    padding: 16,
  },
  inlineLabel: {
    color: '#8A9188',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  inlineValue: {
    color: theme.colors.textPrimary,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 8,
  },
  sectionTitle: {
    color: theme.colors.textPrimary,
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 10,
  },
  queueItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  queueIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EEF0EA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  queueIconText: {
    color: '#6A7568',
    fontSize: 11,
    fontWeight: '900',
  },
  queueBody: {
    flex: 1,
  },
  queueCitizen: {
    color: '#2A3629',
    fontSize: 13,
    fontWeight: '800',
  },
  queueMeta: {
    color: '#8A9188',
    fontSize: 11,
    marginTop: 4,
  },
  queueLiters: {
    color: theme.colors.greenDark,
    fontSize: 13,
    fontWeight: '900',
  },
});
