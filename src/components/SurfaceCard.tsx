import React, {PropsWithChildren} from 'react';
import {StyleSheet, View} from 'react-native';
import {theme} from '../theme';

export function SurfaceCard({children}: PropsWithChildren) {
  return <View style={styles.card}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: theme.colors.cardBorder,
    shadowColor: '#223A25',
    shadowOpacity: 0.08,
    shadowRadius: 24,
    shadowOffset: {width: 0, height: 10},
    elevation: 4,
  },
});
