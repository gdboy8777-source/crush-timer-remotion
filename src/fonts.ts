import {loadFont as loadMontserrat} from '@remotion/google-fonts/Montserrat';
import {loadFont as loadBengali} from '@remotion/google-fonts/NotoSansBengali';
import {loadFont as loadHand} from '@remotion/google-fonts/Caveat';

export const montserrat = loadMontserrat('normal', {weights: ['600', '700', '800', '900'], subsets: ['latin']}).fontFamily;
export const bengali = loadBengali('normal', {weights: ['600', '700'], subsets: ['bengali', 'latin']}).fontFamily;
export const hand = loadHand('normal', {weights: ['500', '700'], subsets: ['latin']}).fontFamily;
