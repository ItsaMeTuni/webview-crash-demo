import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { WebView } from 'react-native-webview';

const JS = `

window.addEventListener('pagereveal', function(event) {
  console.log('pagereveal', event);
  console.log('skipping view transition');
  event.viewTransition?.skip();
});

`;

export default function App() {
  return (
    <View style={styles.container}>
      <WebView
        source={{ uri: 'https://consolatio.com.br' }}
        style={styles.webview}
        injectedJavaScriptBeforeContentLoaded={JS}
      />
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  webview: {
    flex: 1,
  },
});
