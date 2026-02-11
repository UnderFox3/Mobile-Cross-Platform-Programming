import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, ScrollView, View, Image } from 'react-native';

export default function App() {
  return (
    <ScrollView style={styles.scrollView}>
      <View style={styles.container}>
        <Image style={[styles.image, {resizeMode: 'contain'}]} source={require('./assets/Impressive.png')} />
        <Text>Macedonian Empire (332 BC - 323 BC)</Text>
        <StatusBar style="auto" />
      </View>
      <View style={styles.container}>
        <Image style={[styles.image, {resizeMode: 'contain'}]} source={require('./assets/Bronze or Silver.png')} />
        <Text>Persian Empire (570 BC - 325 BC)</Text>
      </View>
      <View style={styles.container}>
        <Image style={[styles.image, {resizeMode: 'contain'}]} source={require('./assets/First Start.png')} />
        <Text>Rashidun Caliphate (634 AD - 680 AD)</Text>
      </View>
      <View style={styles.container}>
        <Image style={[styles.image, {resizeMode: 'contain'}]} source={require('./assets/Second Start.png')} />
        <Text>Ummayad Caliphate (680 AD - 751 AD)</Text>
      </View>
      <View style={styles.container}>
        <Image style={[styles.image, {resizeMode: 'contain'}]} source={require('./assets/Third Stage.png')} />
        <Text>Abbasid Caliphate (751 AD - 950 AD)</Text>
      </View>
      <View style={styles.container}>
        <Image style={[styles.image, {resizeMode: 'contain'}]} source={require('./assets/Role Model.png')} />
        <Text>Eastern Roman Empire (395 AD - 1453 AD)</Text>
      </View>
    </ScrollView>
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12
  },

  scrollView: {
    padding: 12,
    gap: 4
  },
  
  image: {
    borderWidth: 4,
    borderColor: '#000',
    height: 200,
    width: 300
  }
});
