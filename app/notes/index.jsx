import { useState } from "react";
import { Text, View, StyleSheet, FlatList } from "react-native";

const NoteScreen = () => {

    const [notes, setNotes] = useState([
        { id: '1', text: 'Note 1' },
        { id: '2', text: 'Note 2' },
        { id: '2', text: 'Note 3' },
    ]);

    return (
        <View style={Styles.container}>
            <Text>Notes</Text>
            <FlatList
                data={notes}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => (
                    <view style={Styles.noteItem}>
                        <Text style={Styles.noteText}>{item.text}</Text>
                    </view>
                )}
            />
        </View>
    )
}

const Styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff'
    },
    noteItem: {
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
});

export default NoteScreen;