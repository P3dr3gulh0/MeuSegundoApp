import Card from '@/components/card';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen(){
  return(

    <View style={styles.container}>
      <Text></Text>
      <Card titulo="Titulo" descricao="Descrição"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#0F1014',
  }
})