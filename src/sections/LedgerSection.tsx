import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {SurfaceCard} from '../components/SurfaceCard';
import {theme} from '../theme';

const ledger = [
  {id: '1', station: 'Pump 04 - LEA-1234', liters: '8.50L', status: 'Dispensed'},
  {id: '2', station: 'Pump 02 - BGL-7721', liters: '6.00L', status: 'Dispensed'},
  {id: '3', station: 'Pump 03 - Token rejected', liters: '--', status: 'Rejected'},
  {id: '4', station: 'Pump 01 - NCP-4021', liters: '12.0L', status: 'Dispensed'},
];

export function LedgerSection() {
  return (
    <View>
      <SurfaceCard>
        <Text style={styles.header}>Shift Ledger</Text>
        <Text style={styles.subheader}>
          View recent fuel approvals, dispatches, and rejected station-side
          requests.
        </Text>

        {ledger.map(item => (
          <View key={item.id} style={styles.row}>
            <View style={styles.rowIcon}>
              <Text style={styles.rowIconText}>LG</Text>
            </View>
            <View style={styles.rowBody}>
              <Text style={styles.rowTitle}>{item.station}</Text>
              <Text style={styles.rowMeta}>{item.status}</Text>
            </View>
            <Text
              style={[
                styles.rowLiters,
                item.status === 'Rejected' ? styles.rowLitersRejected : null,
              ]}>
              {item.liters}
            </Text>
          </View>
        ))}
      </SurfaceCard>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    color: theme.colors.textPrimary,
    fontSize: 18,
    fontWeight: '900',
  },
  subheader: {
    color: theme.colors.textSecondary,
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
    marginBottom: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  rowIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: '#EFF1EB',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rowIconText: {
    color: '#697468',
    fontSize: 11,
    fontWeight: '900',
  },
  rowBody: {
    flex: 1,
  },
  rowTitle: {
    color: '#2A3629',
    fontSize: 14,
    fontWeight: '800',
  },
  rowMeta: {
    color: '#848D82',
    fontSize: 11,
    marginTop: 4,
  },
  rowLiters: {
    color: theme.colors.greenDark,
    fontSize: 13,
    fontWeight: '900',
  },
  rowLitersRejected: {
    color: theme.colors.red,
  },
});
