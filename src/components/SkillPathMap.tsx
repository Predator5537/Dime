import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import Svg, { Path, Circle, G, Defs, LinearGradient, Stop, Rect } from 'react-native-svg';
import { COLORS, SIZES } from '../constants/theme';
import { Lock, Calculator, CreditCard, Landmark, TrendingUp } from 'lucide-react-native';

const { width } = Dimensions.get('window');

interface NodeProps {
    id: string;
    title: string;
    icon: React.ReactNode;
    status: 'locked' | 'active' | 'completed';
    onPress: () => void;
    position: { x: number; y: number };
}

const SkillNode: React.FC<NodeProps> = ({ title, icon, status, onPress, position }) => {
    const isActive = status === 'active';
    const isLocked = status === 'locked';

    return (
        <View style={[styles.nodeContainer, { left: position.x, top: position.y }]}>
            <TouchableOpacity
                style={[
                    styles.nodeCircle,
                    isActive && styles.activeNode,
                    isLocked && styles.lockedNode
                ]}
                onPress={onPress}
                disabled={isLocked}
                activeOpacity={0.7}
            >
                <View style={styles.iconContainer}>
                    {isLocked ? <Lock size={24} color={COLORS.locked} /> : icon}
                </View>

                {/* Glow for active node */}
                {isActive && <View style={styles.nodeGlow} />}
            </TouchableOpacity>
            <Text style={styles.nodeTitle}>{title}</Text>
        </View>
    );
};

export const SkillPathMap: React.FC = () => {
    const nodes: NodeProps[] = [
        {
            id: '1', title: 'Money Basics', status: 'completed',
            icon: <Landmark color="#B45309" size={24} />,
            position: { x: width * 0.2, y: 50 },
            onPress: () => { }
        },
        {
            id: '2', title: 'Budgeting', status: 'active',
            icon: <Calculator color="#DB2777" size={24} />,
            position: { x: width * 0.6, y: 180 },
            onPress: () => { }
        },
        {
            id: '3', title: 'Credit Cards', status: 'locked',
            icon: <CreditCard color="#2563EB" size={24} />,
            position: { x: width * 0.25, y: 320 },
            onPress: () => { }
        },
        {
            id: '4', title: 'Investing', status: 'locked',
            icon: <TrendingUp color="#059669" size={24} />,
            position: { x: width * 0.55, y: 450 },
            onPress: () => { }
        },
    ];

    // SVG path string for the winding trail
    const pathD = `M ${width * 0.3} 100 Q ${width * 0.8} 140 ${width * 0.7} 230 T ${width * 0.35} 370 T ${width * 0.65} 500`;

    return (
        <View style={styles.container}>
            <Svg style={StyleSheet.absoluteFill}>
                <Defs>
                    <LinearGradient id="pathGradient" x1="0" y1="0" x2="0" y2="1">
                        <Stop offset="0" stopColor={COLORS.goldLight} />
                        <Stop offset="1" stopColor={COLORS.gold} />
                    </LinearGradient>
                </Defs>

                {/* Background Sky to Grass Gradient logic (visual approximation) */}
                <Rect x="0" y="0" width="100%" height="40%" fill={COLORS.bgSky} />
                <Rect x="0" y="40%" width="100%" height="60%" fill={COLORS.bgGrass} />

                {/* The Winding Trail */}
                <Path
                    d={pathD}
                    stroke={COLORS.gold}
                    strokeWidth="16"
                    strokeLinecap="round"
                    fill="none"
                    opacity={0.6}
                />
            </Svg>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {nodes.map(node => (
                    <SkillNode key={node.id} {...node} />
                ))}
            </ScrollView>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.bgGrass,
    },
    scrollContent: {
        height: 800, // Enough height for nodes
    },
    nodeContainer: {
        position: 'absolute',
        alignItems: 'center',
        width: 100,
    },
    nodeCircle: {
        width: 70,
        height: 70,
        borderRadius: 35,
        backgroundColor: '#FFFFFF',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 4,
        borderColor: COLORS.gold,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 5,
    },
    activeNode: {
        borderColor: COLORS.primary,
        transform: [{ scale: 1.1 }],
    },
    lockedNode: {
        borderColor: COLORS.locked,
        backgroundColor: '#F1F5F9',
    },
    iconContainer: {
        zIndex: 2,
    },
    nodeGlow: {
        ...StyleSheet.absoluteFillObject,
        borderRadius: 35,
        backgroundColor: COLORS.primary,
        opacity: 0.2,
    },
    nodeTitle: {
        marginTop: 8,
        fontSize: 14,
        fontWeight: 'bold',
        color: COLORS.text,
        textAlign: 'center',
    },
});
