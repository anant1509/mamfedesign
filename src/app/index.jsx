import { SafeAreaView } from 'react-native-safe-area-context';
import Loginnavigation from '../navigation/Loginnavigation'
import { StatusBar } from 'react-native';

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#410007' }}>
      <StatusBar backgroundColor="#410007" />
      <Loginnavigation />
    </SafeAreaView>
  );
}


