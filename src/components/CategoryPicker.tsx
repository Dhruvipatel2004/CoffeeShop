import React from 'react';
import { ScrollView, TouchableOpacity, StyleSheet, View } from 'react-native';
import { Colors } from '../constant/Colors';
import AppText from './AppText';

interface CategoryPickerProps {
    categories: string[];
    activeCategory: string;
    onCategoryChange: (category: string) => void;
}

const CategoryPicker: React.FC<CategoryPickerProps> = ({
    categories,
    activeCategory,
    onCategoryChange,
}) => {
    return (
        <View style={styles.container}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
                {categories.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                        <TouchableOpacity
                            key={category}
                            style={[styles.categoryItem, isActive && styles.activeItem]}
                            onPress={() => onCategoryChange(category)}
                        >
                            <AppText
                                variant={isActive ? 'semiBold' : 'regular'}
                                color={isActive ? Colors.white : Colors.dark}
                                size="sm"
                            >
                                {category}
                            </AppText>
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        marginVertical: 16,
    },
    scrollContent: {
        paddingHorizontal: 24,
    },
    categoryItem: {
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 12,
        marginRight: 8,
        backgroundColor: Colors.white,
    },
    activeItem: {
        backgroundColor: Colors.primary,
    },
});

export default CategoryPicker;
