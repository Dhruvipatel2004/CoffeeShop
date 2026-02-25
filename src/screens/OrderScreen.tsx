/* eslint-disable react-native/no-inline-styles */
import React, { useState } from 'react';
import {
    View,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    Image,
} from 'react-native';
import { Colors } from '../constant/Colors';
import AppText from '../components/AppText';
import AppButton from '../components/AppButton';
import { ChevronLeft, Edit2, FileText, Minus, Plus, Wallet } from 'lucide-react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const OrderScreen = ({ route, navigation }: any) => {
    const { coffee } = route.params;
    const [deliveryType, setDeliveryType] = useState('Deliver');
    const [quantity, setQuantity] = useState(1);

    const priceNum = parseFloat(coffee.price);
    const deliveryFee = 1.0;
    const total = (priceNum * quantity + deliveryFee).toFixed(2);

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <ChevronLeft size={24} color={Colors.dark} />
                </TouchableOpacity>
                <AppText variant="semiBold" size="lg">
                    Order
                </AppText>
                <View style={{ width: 24 }} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.toggleContainer}>
                    <TouchableOpacity
                        style={[styles.toggleButton, deliveryType === 'Deliver' && styles.activeToggle]}
                        onPress={() => setDeliveryType('Deliver')}
                    >
                        <AppText
                            variant="semiBold"
                            color={deliveryType === 'Deliver' ? Colors.white : Colors.dark}
                        >
                            Deliver
                        </AppText>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.toggleButton, deliveryType === 'Pick Up' && styles.activeToggle]}
                        onPress={() => setDeliveryType('Pick Up')}
                    >
                        <AppText
                            variant="semiBold"
                            color={deliveryType === 'Pick Up' ? Colors.white : Colors.dark}
                        >
                            Pick Up
                        </AppText>
                    </TouchableOpacity>
                </View>

                <View style={styles.section}>
                    <AppText variant="semiBold" size="md">
                        Delivery Address
                    </AppText>
                    <AppText variant="bold" style={styles.addressTitle}>
                        Jl. Kpg Sutoyo
                    </AppText>
                    <AppText color={Colors.grey} size="xs">
                        Kpg. Sutoyo No. 620, Bilzen, Tanjungbalai.
                    </AppText>
                    <View style={styles.addressActions}>
                        <TouchableOpacity style={styles.addressBtn}>
                            <Edit2 size={14} color={Colors.dark} style={{ marginRight: 4 }} />
                            <AppText size="xs">Edit Address</AppText>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.addressBtn}>
                            <FileText size={14} color={Colors.dark} style={{ marginRight: 4 }} />
                            <AppText size="xs">Add Note</AppText>
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.divider} />

                <View style={styles.productCard}>
                    <Image source={coffee.image} style={styles.productImage} />
                    <View style={styles.productInfo}>
                        <AppText variant="bold" size="md">
                            {coffee.name}
                        </AppText>
                        <AppText color={Colors.grey} size="xs">
                            {coffee.type}
                        </AppText>
                    </View>
                    <View style={styles.quantityContainer}>
                        <TouchableOpacity
                            onPress={() => setQuantity(Math.max(1, quantity - 1))}
                            style={styles.quantityBtn}
                        >
                            <Minus size={16} color={Colors.dark} />
                        </TouchableOpacity>
                        <AppText variant="semiBold" style={{ marginHorizontal: 12 }}>
                            {quantity}
                        </AppText>
                        <TouchableOpacity onPress={() => setQuantity(quantity + 1)} style={styles.quantityBtn}>
                            <Plus size={16} color={Colors.dark} />
                        </TouchableOpacity>
                    </View>
                </View>

                <View style={styles.discountContainer}>
                    <View style={styles.discountRow}>
                        <AppText variant="semiBold">1 Discount is Applies</AppText>
                        <ChevronLeft size={20} color={Colors.dark} style={{ transform: [{ rotate: '180deg' }] }} />
                    </View>
                </View>

                <View style={styles.section}>
                    <AppText variant="bold" size="md">
                        Payment Summary
                    </AppText>
                    <View style={styles.summaryRow}>
                        <AppText color={Colors.dark}>Price</AppText>
                        <AppText variant="bold">$ {(priceNum * quantity).toFixed(2)}</AppText>
                    </View>
                    <View style={styles.summaryRow}>
                        <AppText color={Colors.dark}>Delivery Fee</AppText>
                        <View style={{ flexDirection: 'row' }}>
                            <AppText
                                color={Colors.grey}
                                style={{ textDecorationLine: 'line-through', marginRight: 8 }}
                            >
                                $ 2.0
                            </AppText>
                            <AppText variant="bold">$ {deliveryFee.toFixed(1)}</AppText>
                        </View>
                    </View>
                </View>
            </ScrollView>

            <View style={styles.footer}>
                <View style={styles.paymentMethod}>
                    <Wallet size={24} color={Colors.primary} />
                    <View style={{ marginLeft: 12 }}>
                        <AppText variant="bold" size="sm">
                            Cash/Wallet
                        </AppText>
                        <AppText color={Colors.primary} variant="bold" size="xs">
                            $ {total}
                        </AppText>
                    </View>
                    <ChevronLeft size={20} color={Colors.dark} style={{ marginLeft: 'auto', transform: [{ rotate: '270deg' }] }} />
                </View>
                <AppButton title="Order" onPress={() => navigation.navigate('Tracking')} />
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
        paddingBottom: 40,
    },
    toggleContainer: {
        flexDirection: 'row',
        backgroundColor: '#F2F2F2',
        borderRadius: 14,
        padding: 4,
        marginVertical: 16,
    },
    toggleButton: {
        flex: 1,
        paddingVertical: 10,
        alignItems: 'center',
        borderRadius: 10,
    },
    activeToggle: {
        backgroundColor: Colors.primary,
    },
    section: {
        marginTop: 16,
    },
    addressTitle: {
        marginTop: 12,
    },
    addressActions: {
        flexDirection: 'row',
        marginTop: 16,
    },
    addressBtn: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#EAEAEA',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginRight: 8,
    },
    divider: {
        height: 1,
        backgroundColor: '#F4F4F4',
        marginVertical: 24,
    },
    productCard: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    productImage: {
        width: 54,
        height: 54,
        borderRadius: 12,
    },
    productInfo: {
        flex: 1,
        marginLeft: 12,
    },
    quantityContainer: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    quantityBtn: {
        width: 28,
        height: 28,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        alignItems: 'center',
        justifyContent: 'center',
    },
    discountContainer: {
        marginTop: 32,
        borderWidth: 1,
        borderColor: '#EAEAEA',
        borderRadius: 16,
        padding: 16,
    },
    discountRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    summaryRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
    },
    footer: {
        backgroundColor: Colors.white,
        paddingHorizontal: 24,
        paddingTop: 16,
        paddingBottom: 32,
        borderTopLeftRadius: 24,
        borderTopRightRadius: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
        elevation: 10,
    },
    paymentMethod: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
});

export default OrderScreen;
