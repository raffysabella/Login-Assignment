import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';

function MyButton(props){
    return(
        <Pressable style={[styles.button, {backgroundColor: props.color}]} onPress={props.onPress}>
            <Text style={styles.buttonText}>{props.title}</Text>
        </Pressable>
    )
}

export default MyButton;

const styles = StyleSheet.create({
    button: {
        padding: 10,
        borderRadius: 5,
        marginTop: 20,
        width: 200,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 800,
        textAlign: 'center',
    },
});