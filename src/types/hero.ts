export interface Hero {
    logo?: {
        asset: {
            url: string;
        };
    };
    gif?: {
        asset: {
            url: string;
        };
    };
    style?: {
        font?: 'saladDays' | 'sora' | 'wonkeyFontOhEvenWonkier' | 'wonkeyFontWowThatsWonky';
        backgroundColor?: {hex: string};
        textColor?: {hex: string};
        primaryColor?: {hex: string};
        secondaryColor?: {hex: string};

    };

}