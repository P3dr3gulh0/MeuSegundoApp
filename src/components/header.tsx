import { StyleSheet, Text, View } from 'react-native';

type HeaderProps = {
    titulo: string;
}

export default function Header({
    titulo,
}: HeaderProps){

    return(
        <View style={styles.container}>
            <Text style={styles.titulo}>{titulo}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container:{
        marginTop: 10,
        height: 50,
        backgroundColor: '#A1A1AA',
        justifyContent: 'center',
        alignItems: 'center',
    },
    titulo:{
        fontSize: 20,
        fontWeight: 'bold',
        color: '#ad0a12',
    }
});