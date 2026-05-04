import React from 'react';
import {
  BottomTabNavigationOptions,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import {RouteProp} from '@react-navigation/native';
import {FileText, House, ScanLine, User} from 'lucide-react-native';
import {StyleSheet, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {StationShell} from '../components/StationShell';
import {AccountSection} from '../sections/AccountSection';
import {DashboardSection} from '../sections/DashboardSection';
import {LedgerSection} from '../sections/LedgerSection';
import {ScannerSection} from '../sections/ScannerSection';
import {theme} from '../theme';

type StationTabParamList = {
  Dashboard: undefined;
  Scanner: undefined;
  Ledger: undefined;
  Account: undefined;
};

const Tab = createBottomTabNavigator<StationTabParamList>();

function TabIcon({
  focused,
  routeName,
}: {
  focused: boolean;
  routeName: keyof StationTabParamList;
}) {
  const color = focused ? theme.colors.greenDark : '#70806F';

  const icon = (() => {
    switch (routeName) {
      case 'Dashboard':
        return <House color={color} size={18} strokeWidth={2.4} />;
      case 'Scanner':
        return <ScanLine color={color} size={18} strokeWidth={2.4} />;
      case 'Ledger':
        return <FileText color={color} size={18} strokeWidth={2.4} />;
      case 'Account':
        return <User color={color} size={18} strokeWidth={2.4} />;
      default:
        return null;
    }
  })();

  return (
    <View style={[styles.iconWrap, focused ? styles.iconWrapActive : null]}>
      {icon}
    </View>
  );
}

function createScreenOptions(bottomInset: number) {
  return function getScreenOptions({
    route,
  }: {
    route: RouteProp<StationTabParamList, keyof StationTabParamList>;
  }): BottomTabNavigationOptions {
    return {
      headerShown: false,
      sceneStyle: styles.scene,
      tabBarHideOnKeyboard: true,
      tabBarStyle: [
        styles.tabBar,
        {
          height: 74 + Math.max(bottomInset, 10),
          paddingBottom: Math.max(bottomInset, 10),
        },
      ],
      tabBarItemStyle: styles.tabBarItem,
      tabBarActiveTintColor: theme.colors.greenDark,
      tabBarInactiveTintColor: '#758175',
      tabBarLabelStyle: styles.tabBarLabel,
      tabBarIconStyle: styles.tabBarIcon,
      tabBarIcon: ({focused}) => (
        <TabIcon
          focused={focused}
          routeName={route.name as keyof StationTabParamList}
        />
      ),
    };
  };
}

function DashboardTabScreen() {
  return (
    <StationShell
      accent="Station Operations"
      title="Control Dashboard"
      subtitle="Monitor pumps, queue verifications, and track active shift metrics.">
      <DashboardSection />
    </StationShell>
  );
}

function ScannerTabScreen() {
  return (
    <StationShell
      accent="Verification Console"
      title="Scan Citizen QR"
      subtitle="Verify the live token before fuel is dispensed at the pump.">
      <ScannerSection />
    </StationShell>
  );
}

function LedgerTabScreen() {
  return (
    <StationShell
      accent="Shift Records"
      title="Transaction Ledger"
      subtitle="Review approved, dispensed, and rejected station transactions.">
      <LedgerSection />
    </StationShell>
  );
}

function AccountTabScreen({onSignOut}: {onSignOut: () => void}) {
  return (
    <StationShell
      accent="Station Settings"
      title="Station Account"
      subtitle="Manage the operator session, shift details, and support access.">
      <AccountSection onSignOut={onSignOut} />
    </StationShell>
  );
}

export function StationPortalScreen({onSignOut}: {onSignOut: () => void}) {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      initialRouteName="Dashboard"
      screenOptions={createScreenOptions(insets.bottom)}>
      <Tab.Screen name="Dashboard" component={DashboardTabScreen} />
      <Tab.Screen name="Scanner" component={ScannerTabScreen} />
      <Tab.Screen name="Ledger" component={LedgerTabScreen} />
      <Tab.Screen name="Account">
        {() => <AccountTabScreen onSignOut={onSignOut} />}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  scene: {
    backgroundColor: theme.colors.background,
  },
  tabBar: {
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: '#E5DED1',
    backgroundColor: 'rgba(252,251,248,0.98)',
  },
  tabBarItem: {
    paddingTop: 6,
    borderRadius: 18,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  tabBarIcon: {
    marginTop: 2,
  },
  iconWrap: {
    width: 38,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#EEF0EA',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapActive: {
    backgroundColor: '#CBE7C8',
  },
});
