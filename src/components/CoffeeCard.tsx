import React from 'react';
import { View, Image, StyleSheet, TouchableOpacity, ImageSourcePropType } from 'react-native';
import { Colors } from '../constant/Colors';
import AppText from './AppText';
import { Star, Plus } from 'lucide-react-native';

interface CoffeeCardProps {
    image: ImageSourcePropType;
    title: string;
    subTitle: string;
    price: string;
    rating: number;
    onPress?: () => void;
    onAddPress?: () => void;
}

const CoffeeCard: React.FC<CoffeeCardProps> = ({
    image,
    title,
    subTitle,
    price,
    rating,
    onPress,
    onAddPress,
}) => {
    return (
        <TouchableOpacity style={styles.container} activeOpacity={0.8} onPress={onPress}>
            <View>
                <Image source={image} style={styles.image} resizeMode="cover" />
                <View style={styles.ratingBadge}>
                    <Star size={10} color={Colors.rating} fill={Colors.rating} />
                    <AppText color={Colors.white} size="xs" variant="semiBold" style={styles.ratingText}>
                        {rating}
                    </AppText>
                </View>
            </View>

            <View style={styles.content}>
                <AppText variant="semiBold" size="md" numberOfLines={1}>
                    {title}
                </AppText>
                <AppText color={Colors.grey} size="xs" style={styles.subTitle}>
                    {subTitle}
                </AppText>

                <View style={styles.footer}>
                    <AppText variant="semiBold" size="lg">
                        $ {price}
                    </AppText>
                    <TouchableOpacity style={styles.addButton} activeOpacity={0.7} onPress={onAddPress}>
                        <Plus size={16} color={Colors.white} />
                    </TouchableOpacity>
                </View>
            </View>
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: Colors.white,
        borderRadius: 16,
        padding: 8,
        width: '48%',
        marginBottom: 16,
    },
    image: {
        width: '100%',
        height: 132,
        borderRadius: 16,
    },
    ratingBadge: {
        position: 'absolute',
        top: 0,
        right: 0,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderTopRightRadius: 16,
        borderBottomLeftRadius: 16,
    },
    ratingText: {
        marginLeft: 4,
    },
    content: {
        marginTop: 12,
        paddingHorizontal: 4,
    },
    subTitle: {
        marginTop: 4,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 12,
    },
    addButton: {
        backgroundColor: Colors.primary,
        width: 32,
        height: 32,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
    },
});

export default CoffeeCard;
