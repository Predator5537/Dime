import React from 'react';
import { View, ViewStyle } from 'react-native';
import Svg, { Path, Circle, G, Ellipse, Rect } from 'react-native-svg';

export type MascotPose = 'pointing' | 'setup' | 'success' | 'hero';

interface MascotProps {
    pose?: MascotPose;
    size?: number;
    style?: ViewStyle;
}

/**
 * Mascot component for "Dime" - A White Owl explorer.
 * This is a simplified SVG implementation of the mascot to ensure 
 * consistent visual language without external image assets.
 */
export const Mascot: React.FC<MascotProps> = ({ pose = 'pointing', size = 150, style }) => {
    return (
        <View style={[{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }, style]}>
            <Svg width={size} height={size} viewBox="0 0 100 100">
                {/* Simplified Mascot Silhouette for now - implementation of specific poses would go here */}
                <G id="owl-body">
                    {/* Main Body */}
                    <Ellipse cx="50" cy="65" rx="30" ry="32" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />

                    {/* Head */}
                    <Circle cx="50" cy="40" r="28" fill="#FFFFFF" stroke="#1E293B" strokeWidth="2" />

                    {/* Eyes */}
                    <Circle cx="40" cy="38" r="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1" />
                    <Circle cx="60" cy="38" r="8" fill="#FFFFFF" stroke="#1E293B" strokeWidth="1" />
                    <Circle cx="40" cy="38" r="4" fill="#1E293B" />
                    <Circle cx="60" cy="38" r="4" fill="#1E293B" />

                    {/* Beak */}
                    <Path d="M48 45 L52 45 L50 49 Z" fill="#FACC15" stroke="#1E293B" strokeWidth="1" />

                    {/* Scarf (Adventure Theme) */}
                    <Path d="M30 55 Q50 65 70 55 L70 65 Q50 75 30 65 Z" fill="#78350F" stroke="#1E293B" strokeWidth="1" />

                    {/* Specific Pose Overlays */}
                    {pose === 'pointing' && (
                        <Path d="M75 60 L90 50 L85 45" fill="none" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
                    )}

                    {pose === 'success' && (
                        <G>
                            <Path d="M20 50 Q10 40 20 30" fill="none" stroke="#1E293B" strokeWidth="2" />
                            <Path d="M80 50 Q90 40 80 30" fill="none" stroke="#1E293B" strokeWidth="2" />
                        </G>
                    )}
                </G>
            </Svg>
        </View>
    );
};
