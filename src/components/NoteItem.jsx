import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Standard React Native component structure
const NoteItem = ({ note }) => {
  return (
    <View style={styles.notesItem}>
      {/* We use note?.Text to prevent crashing if a note is empty */}
      <Text style={styles.noteText}>{note.Text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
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
    color: '#000',
  },
});

export default NoteItem;