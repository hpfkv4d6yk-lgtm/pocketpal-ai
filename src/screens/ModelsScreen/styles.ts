import {StyleSheet} from 'react-native';
import {Theme} from '../../utils/types';

export const createStyles = (theme: Theme) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
    },
    container: {
      flex: 1,
      padding: 2,
      backgroundColor: '#f2f2f7',
    },
    listContainer: {
      paddingBottom: 150,
    },
    header: {
      paddingVertical: 12,
      paddingHorizontal: 16,
      flexDirection: 'row',
      justifyContent: 'flex-end',
      alignItems: 'center',
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.outlineVariant,
    },
    filterContainer: {
      flexDirection: 'row',
      padding: 4,
      gap: 1,
      justifyContent: 'flex-end',
    },
    featuredLabel: {fontSize: 15, fontWeight: '600', color: '#6f6a7a', paddingHorizontal: 20, paddingTop: 16, paddingBottom: 8},
    featuredCard: {marginHorizontal: 16, backgroundColor: 'rgba(255,255,255,0.72)', borderWidth:1, borderColor:'rgba(255,255,255,0.85)', borderTopColor:'#ffffff', shadowColor:'#7c4dff', shadowOpacity:0.12, shadowRadius:18, shadowOffset:{width:0,height:8}, elevation:4, borderRadius: 26, paddingHorizontal: 20, paddingVertical: 8},
    seriesCard: {borderBottomWidth: 1, borderBottomColor: '#f0edf5', paddingVertical: 16},
    seriesHeader: {flexDirection: 'row', alignItems: 'flex-start'},
    seriesText: {flex: 1},
    seriesName: {fontSize: 19, fontWeight: '700', color: '#111111'},
    seriesTitleRow:{flexDirection:'row',alignItems:'center',gap:10},
    seriesAvatar:{width:38,height:38,borderRadius:19,alignItems:'center',justifyContent:'center',borderWidth:1,borderColor:'rgba(255,255,255,0.8)'},
    seriesAvatarGlyph:{fontSize:17,fontWeight:'700'},
    seriesBlurb: {fontSize: 15, color: '#6f6a7a', marginTop: 6, lineHeight: 21},
    seriesCount: {fontSize: 13, fontWeight: '600', color: '#111111', marginTop: 6},
    tagRow: {flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 10},
    tagPill: {borderRadius: 999, paddingHorizontal: 10, paddingVertical: 4},
    tagText: {fontSize: 13, fontWeight: '600'},
    seriesChevron: {fontSize: 22, color: '#b6b0c2', paddingLeft: 12},
    filterIcon: {
      borderRadius: 8,
      marginHorizontal: 2,
    },
  });
