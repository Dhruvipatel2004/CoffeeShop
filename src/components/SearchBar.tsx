import React from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors } from '../constant/Colors';
import { Search, SlidersHorizontal } from 'lucide-react-native';

interface SearchBarProps {
    placeholder?: string;
    value?: string;
    onChangeText?: (text: string) => void;
    onFilterPress?: () => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
    placeholder = 'Search coffee',
    value,
    onChangeText,
    onFilterPress,
}) => {
    return (
        <View style={styles.container}>
            <View style={styles.searchContainer}>
                <Search size={20} color={Colors.white} style={styles.searchIcon} />
                <TextInput
                    placeholder={placeholder}
                    placeholderTextColor={Colors.grey}
                    style={styles.input}
                    value={value}
                    onChangeText={onChangeText}
                />
            </View>
            <TouchableOpacity style={styles.filterButton} activeOpacity={0.7} onPress={onFilterPress}>
                <SlidersHorizontal size={20} color={Colors.white} />
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 15,
        marginVertical: 12,
    },
    searchContainer: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.dark,
        borderRadius: 16,
        paddingHorizontal: 12,
        height: 52,
    },
    searchIcon: {
        marginRight: 8,
    },
    input: {
        flex: 1,
        color: Colors.white,
        fontSize: 14,
        fontFamily: 'Sora',
    },
    filterButton: {
        backgroundColor: Colors.primary,
        width: 52,
        height: 52,
        borderRadius: 16,
        marginLeft: 12,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default SearchBar;
