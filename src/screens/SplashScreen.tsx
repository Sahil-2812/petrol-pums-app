import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {SafeAreaView} from 'react-native-safe-area-context';

export function SplashScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.background}>
        <View style={styles.orbTop} />
        <View style={styles.orbBottom} />
      </View>

      <View style={styles.content}>
        <View style={styles.emblem}>
          <View style={styles.emblemInner}>
            <Text style={styles.emblemText}>PS</Text>
          </View>
        </View>

        <Text style={styles.overline}>STATION OPERATIONS PORTAL</Text>
        <Text style={styles.title}>Petrol Pumps</Text>
        <Text style={styles.subtitle}>
          Sovereign Fuel verification and redemption console
        </Text>

        <View style={styles.loadingTrack}>
          <View style={styles.loadingFill} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F4F0E7',
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F4F0E7',
  },
  orbTop: {
    position: 'absolute',
    top: -60,
    right: -40,
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: '#DEE7D6',
  },
  orbBottom: {
    position: 'absolute',
    bottom: -30,
    left: -60,
    width: 230,
    height: 230,
    borderRadius: 115,
    backgroundColor: '#E6DACA',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  emblem: {
    width: 108,
    height: 108,
    borderRadius: 32,
    backgroundColor: '#165723',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 28,
  },
  emblemInner: {
    width: 78,
    height: 78,
    borderRadius: 24,
    backgroundColor: '#DDEFD8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emblemText: {
    color: '#165723',
    fontSize: 24,
    fontWeight: '900',
  },
  overline: {
    color: '#9A9A92',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 2,
  },
  title: {
    color: '#203524',
    fontSize: 34,
    fontWeight: '900',
    marginTop: 12,
  },
  subtitle: {
    color: '#657064',
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 10,
    maxWidth: 280,
  },
  loadingTrack: {
    width: 180,
    height: 8,
    borderRadius: 999,
    backgroundColor: '#DDE1D6',
    marginTop: 28,
    overflow: 'hidden',
  },
  loadingFill: {
    width: '70%',
    height: '100%',
    backgroundColor: '#165723',
  },
});
