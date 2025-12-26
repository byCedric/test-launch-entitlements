import * as AppleAuthentication from 'expo-apple-authentication';
import { useState } from 'react';
import { Text, View, StyleSheet } from 'react-native';

export default function App() {
  const [user, setUser] = useState<AppleAuthentication.AppleAuthenticationCredential | null>(null);
  const [message, setMessage] = useState<string>('');

  function onSignIn() {
    setMessage('Signing in...');
    setUser(null);
    
    AppleAuthentication.signInAsync({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
      ],
    }).then(setUser, (error) => {
      if (error.code === 'ERR_REQUEST_CANCELED') {
        setMessage('Canceled signing in with Apple');
      } else {
        setMessage(`${error.message} (${error.code})`);
      }
    });
  }

  return (
    <View style={styles.container}>
      <AppleAuthentication.AppleAuthenticationButton
        buttonType={AppleAuthentication.AppleAuthenticationButtonType.SIGN_IN}
        buttonStyle={AppleAuthentication.AppleAuthenticationButtonStyle.BLACK}
        cornerRadius={5}
        style={styles.button}
        onPress={onSignIn}
      />

      {(message && !user) && (<View><Text style={styles.message}>{message}</Text></View>)}
      
      {user !== null && (<View>
        <Text style={styles.message}>Hi {user.fullName.givenName}</Text>
        <Text style={styles.message}>We can reach you on: {user.email}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    width: 200,
    height: 44,
  },
  message: {
    fontSize: 16,
    fontWeight: '500',
  }
});
