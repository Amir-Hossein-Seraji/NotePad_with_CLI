import { useState } from 'react';
import React from 'react';
import { View, Text, StyleSheet ,FlatList , TouchableOpacity ,Button} from 'react-native';

const NoteScreen = () => {
    const [notes , setNotes] = useState([
        {id:'1' , Text: 'Note one'},
        {id:'2' , Text: 'Note two'},
        {id:'3' , Text: 'Note three'},
    ])
    return (
    <View style={styles.container}>
      <FlatList
      data={notes}
      keyExtractor={(item)=> item.id}
      renderItem={({item})=> (
        <View style={styles.notesItem}>
            <Text style={styles.noteText}>{item.Text}</Text>
        </View>
      )}
      
      />

      <TouchableOpacity style={styles.addButton}>
        <Text style={styles.addButtonText}>+ Add Notes</Text>
        
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',},
  title: { fontSize: 24, fontWeight: 'bold', color: 'black' },
  notesItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#f5f5f5',
    padding: 15,
    borderRadius: 5,
    marginVertical: 5,
  },
  noteText: {
    fontSize: 18,
  },
  addButton: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: '#007bff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
}}); 

export default NoteScreen;