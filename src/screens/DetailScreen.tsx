/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    Image,
    ScrollView,
    TouchableOpacity,
} from 'react-native';
import { Colors } from '../constant/Colors';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import { Bike, ChevronLeft, Coffee, Heart, Package, Star } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const DetailScreen = ({ route, navigation }: any) => {
    const { coffee } = route.params;
    const [selectedSize, setSelectedSize] = useState('M');
    const [isFavorite, setIsFavorite] = useState(false);

    const sizes = ['S', 'M', 'L'];

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft size={24} color={Colors.dark} />
                </TouchableOpacity>
                <AppText variant="semiBold" size="lg">
                    Detail
                </AppText>
                <TouchableOpacity onPress={() => setIsFavorite(!isFavorite)}>
                    <Heart size={24} color={isFavorite ? Colors.error : Colors.dark} fill={isFavorite ? Colors.error : 'transparent'} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Image source={coffee.image} style={styles.image} />

                <View style={styles.infoContainer}>
                    {/* Main Row: Title/Type on left, Icons on right */}
                    <View style={styles.mainInfoRow}>
                        <View style={{ flex: 1 }}>
                            <AppText variant="bold" size="xxl">
                                {coffee.name}
                            </AppText>
                            <AppText color={Colors.grey} size="sm" style={styles.type}>
                                {coffee.type}
                            </AppText>
                            
                            <View style={styles.ratingInfo}>
                                <Star size={20} color={Colors.rating} fill={Colors.rating} />
                                <AppText variant="bold" size="lg" style={styles.ratingText}>
                                    {coffee.rating}
                                </AppText>
                                <AppText color={Colors.grey} size="sm">
                                    (230)
                                </AppText>
                            </View>
                        </View>

                        {/* Feature Icons positioned on the right side */}
                        <View style={styles.features}>
                            <View style={styles.featureIcon}>
                                <Bike size={20} color="#C67C4E" />
                            </View>
                            <View style={styles.featureIcon}>
                                <Coffee size={20} color="#C67C4E" />
                            </View>
                            <View style={styles.featureIcon}>
                                <Package size={20} color="#C67C4E" />
                            </View>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <AppText variant="semiBold" size="xl">
                        Description
                    </AppText>
                    <AppText color={Colors.grey} size="lg" variant='light' style={styles.description}>
                        {coffee.description}
                        <AppText color={Colors.primary} variant="semiBold"> Read More</AppText>
                    </AppText>

                    <AppText variant="semiBold" size="md" style={styles.sizeTitle}>
                        Size
                    </AppText>
                    <View style={styles.sizeContainer}>
                        {sizes.map((size) => (
                            <TouchableOpacity
                                key={size}
                                style={[
                                    styles.sizeButton,
                                    selectedSize === size && styles.selectedSizeButton,
                                ]}
                                onPress={() => setSelectedSize(size)}
                            >
                                <AppText
                                    color={selectedSize === size ? Colors.primary : Colors.dark}
                                    variant={selectedSize === size ? 'semiBold' : 'regular'}
                                >
                                    {size}
                                </AppText>
                            </TouchableOpacity>
                        ))}
                    </View>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <View>
                    <AppText color={Colors.grey} size="sm">
                        Price
                    </AppText>
                    <AppText variant="bold" size="lg" color={Colors.primary}>
                        $ {coffee.price}
                    </AppText>
                </View>
                <View style={{ width: '60%' }}>
                    <AppButton
                        title="Buy Now"
                        onPress={() => navigation.navigate('Order', { coffee })}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.white,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    scrollContent: {
        paddingHorizontal: 24,
        paddingBottom: 32,
    },
    image: {
        width: '100%',
        height: 226,
        borderRadius: 16,
        marginTop: 8,
    },
    infoContainer: {
        marginTop: 20,
    },
    mainInfoRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
    },
    type: {
        marginTop: 4,
        marginBottom: 8,
    },
    ratingInfo: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    ratingText: {
        marginLeft: 4,
        marginRight: 4,
    },
    features: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    featureIcon: {
        width: 44,
        height: 44,
        borderRadius: 12,
        backgroundColor: '#F9F9F9', 
        alignItems: 'center',
        justifyContent: 'center',
        marginLeft: 12,
    },
    divider: {
        height: 1,
        backgroundColor: '#EAEAEA',
        marginVertical: 20,
    },
    description: {
        marginTop: 12,
        lineHeight: 24,
    },
    sizeTitle: {
        marginTop: 20,
    },
    sizeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 12,
    },
    sizeButton: {
        flex: 1,
        height: 44,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 4,
    },
    selectedSizeButton: {
        borderColor: Colors.primary,
        backgroundColor: '#FFF5EE',
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingVertical: 20,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        backgroundColor: Colors.white,
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
    },
});

export default DetailScreen;