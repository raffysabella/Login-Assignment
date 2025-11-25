import React, { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { View, TextInput, Button, Alert, StyleSheet, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { loginAPI } from '../services/api';

import MyButton from '../utils/MyButton';

export default function Login() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

    useEffect(() => {
        getData();
    }, []);

    const getData = async () => {
        try {
            // check the email key (we store email under 'email' on login)
            const storedEmail = await AsyncStorage.getItem('email');
            if (storedEmail) {
                // pass email to Home so Home can show it immediately
                navigation.replace('Home', { email: storedEmail });
                return;
            }
            // fallback: if older code saved full UserData, try that
            const userDataJson = await AsyncStorage.getItem('UserData');
            if (userDataJson) {
                const user = JSON.parse(userDataJson);
                if (user?.Email) {
                    navigation.replace('Home', { email: user.Email });
                }
            }
        } catch (error) {
            console.log('getData error', error);
        }
    }

  async function handleSubmit() {
    try {
      const res = await loginAPI.login({ email, password });
      if (res.data?.success) {
        const userEmail = res.data.user?.email ?? email;
        // persist email (and optionally the full user object) before navigating
        await AsyncStorage.setItem('email', userEmail);
        await AsyncStorage.setItem('UserData', JSON.stringify({ Email: userEmail }));
        navigation.replace('Home', { email: userEmail });
      } else {
        Alert.alert(res.data?.error || 'Login failed');
      }
    } catch (err) {
      Alert.alert(err.response?.data?.error || 'Login request failed');
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login Page</Text>
      <View style={styles.loginContainer}>
        <Text style={styles.label}>Email</Text>
        <TextInput 
          placeholder="e.g. username@example.com" 
          keyboardType="email-address" 
          style={styles.input}
          value={email}
          onChangeText={(value) => setEmail(value)} 
          onHoverIn={() => setOnHover(true)}
          onHoverOut={() => setOnHover(false)}
          autoCapitalize="none"
        />
        <Text style={styles.label}>Password</Text>
        <TextInput 
          placeholder="Enter your password"  
          secureTextEntry={true} 
          style={styles.input}
          value={password}
          onChangeText={(value) => setPassword(value)}
        />
      </View>
      <MyButton color="rgba(11, 229, 120, 0.93)" title="Log in" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
  },
  title: {
      fontWeight: '600', 
      fontSize: 34, 
      marginBottom: 34,
      color: '#1be882ff',
  },
  loginContainer: {
      width: '80%',
      marginBottom: 20,
  },
  input: {
      marginVertical: 8,
      borderWidth: 1,
      borderColor: '#141615ed',
      height: 45,
      fontSize: 18,
      borderRadius: 5,
      padding: 12    
  },
  label: {
      fontWeight: 500,
      fontSize: 19
  }
});
