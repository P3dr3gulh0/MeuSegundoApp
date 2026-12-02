import Card from '@/components/card';
import Header from '@/components/header';
import { StyleSheet, Text, View } from 'react-native';

export default function HomeScreen(){
  return(

    <View style={styles.container}>
      <Text></Text>
      <Header titulo="Ultima Fila"/>
      <Card titulo="Titulo" descricao="Descrição"/>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: '#ad0a12',
    color: '#F4F4F5',
  }
})