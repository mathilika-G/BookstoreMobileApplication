import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Text, ImageBackground } from 'react-native';

export default function AddBookScreen({ navigation, books, setBooks }) {
  const [name, setName] = useState('');
  const [isbn, setIsbn] = useState('');

  const addBook = () => {
    if (name && isbn) {
      setBooks([...books, { name, isbn }]);
      setName('');
      setIsbn('');
      alert('Book Added!');
    } else {
      alert('Please fill all fields');
    }
  };

  return (
    <ImageBackground
      source={require('../assets/background.jpg')} 
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>Add a Book</Text>
        <TextInput
          placeholder="Book Name"
          value={name}
          onChangeText={setName}
          style={styles.input}
          placeholderTextColor="#777"
        />
        <TextInput
          placeholder="ISBN Number"
          value={isbn}
          onChangeText={setIsbn}
          style={styles.input}
          placeholderTextColor="#666"
        />
        <Button title="Add Book" onPress={addBook} />
        <View style={{ marginTop: 20 }}>
          <Button title="Show Books" onPress={() => navigation.navigate('ShowBooks')} />
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    justifyContent: 'center',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'rgba(0,0,0,0.4)', 
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: 'rgba(255,255,255,0.9)',
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
