import {StyleSheet} from 'react-native';
import {Theme} from '../../utils/types';

export const createStyles = ({theme}: {theme: Theme}) =>
  StyleSheet.create({
    container: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      paddingHorizontal: 32,
      gap: theme.spacing.default,
    },
    title: {
      color: theme.colors.onSurface,
      textAlign: 'center',
      marginBottom: 8,
      ...theme.fonts.titleMedium,
    },
    description: {
      color: theme.colors.onSurfaceVariant,
      textAlign: 'center',
      ...theme.fonts.bodyMedium,
    },
    button: {
      minWidth: 200,
    },
    cardsWrap: {flexDirection: 'row', flexWrap: 'wrap', gap: 10, paddingHorizontal: 16, justifyContent: 'center'},
    card: {width: '47%', borderRadius: 22, backgroundColor: 'rgba(233,228,245,0.9)', padding: 16, minHeight: 72, justifyContent: 'flex-end'},
    cardText: {fontSize: 16, fontWeight: '600', color: '#111111'},
    logo: {
      width: 112,
      height: 112,
      borderRadius: 30,
    },
  });
