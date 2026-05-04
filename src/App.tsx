import React, {useEffect, useState} from 'react';
import {StatusBar} from 'react-native';
import {AppProviders} from './providers/AppProviders';
import {AuthScreen} from './screens/AuthScreen';
import {SplashScreen} from './screens/SplashScreen';
import {StationPortalScreen} from './screens/StationPortalScreen';
import {theme} from './theme';

function App() {
  const [showSplash, setShowSplash] = useState(process.env.NODE_ENV !== 'test');
  const [isSignedIn, setIsSignedIn] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV === 'test') {
      return;
    }

    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AppProviders>
      <StatusBar barStyle="dark-content" backgroundColor={theme.colors.background} />
      {showSplash ? (
        <SplashScreen />
      ) : isSignedIn ? (
        <StationPortalScreen onSignOut={() => setIsSignedIn(false)} />
      ) : (
        <AuthScreen onSignIn={() => setIsSignedIn(true)} />
      )}
    </AppProviders>
  );
}

export default App;
