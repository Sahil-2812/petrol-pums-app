import React, {PropsWithChildren} from 'react';
import {ScrollView, StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';
import {theme} from '../theme';

type StationShellProps = PropsWithChildren<{
  accent: string;
  title: string;
  subtitle: string;
}>;

export function StationShell({
  children,
  accent,
  subtitle,
  title,
}: StationShellProps) {
  return (
    <SafeAreaView edges={['top', 'left', 'right']} style={styles.safeArea}>
      <View style={styles.background}>
        <View style={styles.orbTop} />
        <View style={styles.orbBottom} />
      </View>

      <View style={styles.content}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <Text style={styles.accent}>{accent}</Text>
          <Text style={styles.title}>{title}</Text>
          <Text style={styles.subtitle}>{subtitle}</Text>
          {children}
        </ScrollView>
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
    backgroundColor: theme.colors.backgroundOrbTop,
    opacity: 0.75,
  },
  orbBottom: {
    position: 'absolute',
    bottom: 80,
    left: -100,
    width: 240,
    height: 240,
    borderRadius: 120,
    backgroundColor: theme.colors.backgroundOrbBottom,
    opacity: 0.6,
  },
  content: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 24,
  },
  accent: {
    color: '#B4A58E',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1.4,
    textTransform: 'uppercase',
  },
  title: {
    color: theme.colors.textPrimary,
    fontSize: 28,
    fontWeight: '900',
    marginTop: 6,
  },
  subtitle: {
    color: theme.colors.textSecondary,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 18,
  },
});
