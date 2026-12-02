import { StyleSheet, Text, View } from 'react-native';

type CardProps = {
    titulo: string;
    descricao: string;
    // img: ImageSourcePropType;
}

export default function Card({
    titulo,
    descricao,
    // img,
}: CardProps){
    return(
        <View style={styles.container}>
            {/* <Text>{img}</Text> */}
            <Text style={styles.titulo}>{titulo}</Text>
            <Text style={styles.descricao}>{descricao}</Text>

        </View>
        
    );
}
const styles = StyleSheet.create({
    container:{
        alignItems: 'center',
        justifyContent: 'center',
        width: 200,
        height: 200,
        padding: 5,
        margin: 10,
        
        borderWidth: 3,
        borderColor: '#1A1D24',
        borderRadius: 10,
        backgroundColor: '#A1A1AA',
    },
    titulo:{
        color: '#1A1D24',
    },
    descricao:{
        color:'#1A1D24',
    }
});

