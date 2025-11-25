import React, {useState, useEffect} from 'react';
import { useNavigation } from '@react-navigation/native';
import { loginAPI } from "../services/api";
import { View, StyleSheet, Button, Alert, Text } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import MyButton from '../utils/MyButton';

export default function Home({ route }) {
    const navigation = useNavigation();
    const routeEmail = route?.params?.email ?? null;
    const [email, setEmail] = useState(routeEmail ?? '');

    useEffect(() => {
        let mounted = true;
        const loadEmail = async () => {
            try {
                // first try the simple 'email' key
                const storedEmail = await AsyncStorage.getItem('email');
                console.log('AsyncStorage email:', storedEmail, 'routeEmail:', routeEmail);
                if (!mounted) return;
                if (storedEmail) {
                    setEmail(storedEmail);
                    return;
                }

                // fallback to older 'UserData' object if present
                const userDataJson = await AsyncStorage.getItem('UserData');
                if (userDataJson) {
                    const user = JSON.parse(userDataJson);
                    if (user?.Email) {
                        setEmail(user.Email);
                        return;
                    }
                }

                // last fallback to route param or Unknown user
                if (routeEmail) setEmail(routeEmail);
                else setEmail('Unknown user');
            } catch (e) {
                console.log('loadEmail error', e);
                if (mounted) setEmail(routeEmail ?? 'Unknown user');
            }
        };
        loadEmail();
        return () => { mounted = false; };
    }, [routeEmail]);


    async function handleLogout() {
        try {
            const res = await loginAPI.logout();
            if (res.data?.success) {
                // clear any stored client state if you use it
                // localStorage.removeItem("user"); // not typical in RN
                //removing data from AsyncStorage
                try {
                    await AsyncStorage.clear();
                    navigation.navigate('Login');
                    } catch (error) {
                        console.log(error);
                    }
            } else {
                Alert.alert(res.data?.error || "Logout failed");
            }
        } catch (err) {
            Alert.alert("Logout request failed");
        }

        
    }

    return (
        <View style={styles.container}>
            <Text style={styles.emailText}>Signed in as: {email}</Text>
            <MyButton color="rgba(11, 229, 120, 0.93)" title="Log out" onPress={handleLogout} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emailText: {
        marginBottom: 16,
        fontSize: 16,
        color: '#333',
    }
})