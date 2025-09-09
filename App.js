import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AddBookScreen from './screens/AddBookScreen';
import ShowBooksScreen from './screens/ShowBooksScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [books, setBooks] = useState([]);

  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="AddBook">
          {(props) => <AddBookScreen {...props} books={books}
setBooks={setBooks} />}
        </Stack.Screen>
        <Stack.Screen name="ShowBooks">
          {(props) => <ShowBooksScreen {...props} books={books} />}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
}
