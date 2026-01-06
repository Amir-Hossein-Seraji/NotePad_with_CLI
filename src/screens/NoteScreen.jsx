import { useState } from 'react';
import React from 'react';
import { View, Text, StyleSheet , TouchableOpacity } from 'react-native';
import NoteList from '../components/NoteList';
import AddNotemodal from '../components/AddNoteModal';
import { add } from 'react-native/types_generated/Libraries/Animated/AnimatedExports';
const NoteScreen = () => {
    const [notes , setNotes] = useState([
        {id:'1' , Text: 'Note one'},
        {id:'2' , Text: 'Note two'},
        {id:'3' , Text: 'Note three'},
    ])
    const [modalVisible , setModalVisible] = useState(false);
    const [newNote , setNewNote] = useState('');
//Add new note
const addNote = () => {
  if (newNote.trim() === '') return;
  
  setNotes((prevNotes) => [
    ...prevNotes,
    { id: Date.now().toString(), Text: newNote},
  ]);

  setNewNote('');
  setModalVisible(false);
}


    return (
    <View style={styles.container}>
      <NoteList notes={notes}/>

      <TouchableOpacity style={styles.addButton} onPress={() =>
        setModalVisible(true)
      }>
        <Text style={styles.addButtonText}>+ Add Notes</Text>
        
      </TouchableOpacity>
      {/*modal*/}
       <AddNotemodal
       modalVisible={modalVisible}
       setModalVisible={setModalVisible}
       newNote={newNote}
       setNewNote={setNewNote}
       addNote={addNote}
       />
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',},
  title: { fontSize: 24, fontWeight: 'bold', color: 'black' },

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
  },
  
}); 

export default NoteScreen;