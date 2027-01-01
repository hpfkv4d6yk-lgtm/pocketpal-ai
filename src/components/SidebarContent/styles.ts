import {StyleSheet} from 'react-native';

import {MD3Theme} from 'react-native-paper';

export const createStyles = (theme: MD3Theme) =>
  StyleSheet.create({
    sidebarContainer: {
      flex: 1,
      backgroundColor: 'transparent',
    },
    gradientFill:{position:'absolute',top:0,left:0,right:0,bottom:0},
    divider: {
      marginHorizontal: 16,
      backgroundColor: theme.colors.onSurfaceVariant,
      height: 1,
      opacity: 0.1,
    },
    contentWrapper: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
    },
    sessionDrawerItem: {
      height: 40,
    },
    menuDrawerItem: {
      height: 44,
    },
    versionText: {
      color: theme.colors.onSurfaceVariant,
      opacity: 0.7,
      fontSize: 12,
      fontWeight: '500',
    },
    drawerSection: {
      marginTop: 10,
    },
    dateLabel: {
      paddingLeft: 16,
      paddingVertical: 10,
    },
    scrollViewContent: {
      flexGrow: 1,
      minHeight: '100%',
    },
    mainContent: {
      flex: 1,
    },
    menu: {
      width: 170,
    },
    sessionItem: {
      position: 'relative',
    },
    sessionTouchable: {
      flex: 1,
    },
    // Selection mode styles
    selectionModeHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: 16,
      paddingVertical: 12,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.outline,
      backgroundColor: theme.colors.surface,
    },
    selectedCountText: {
      fontSize: 16,
      fontWeight: '600',
      color: theme.colors.onSurface,
      flex: 1,
      textAlign: 'center',
    },
    sessionItemContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      position: 'relative',
    },
    sessionCheckbox: {
      marginLeft: 8,
      marginRight: 4,
    },
    menuDivider: {
      marginVertical: 4,
    },
    // Header action buttons (export, delete icons)
    headerActions: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 16,
    },
    headerActionButton: {
      padding: 4,
    },
    headerActionButtonDisabled: {
      opacity: 0.4,
    },
    // Select all row
    selectAllRow: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingVertical: 12,
      paddingHorizontal: 16,
      backgroundColor: theme.colors.surface,
    },
    selectAllCheckbox: {
      marginRight: 12,
    },
    selectAllText: {
      fontSize: 16,
      color: theme.colors.onSurface,
    },
    selectAllDivider: {
      backgroundColor: theme.colors.outline,
      opacity: 0.3,
    },
  
    locallyHeader:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',paddingHorizontal:16,paddingVertical:12},
    locallyTitle:{fontSize:26,fontWeight:'700',color:'#111111'},
    gearCircle:{width:48,height:48,borderRadius:24,backgroundColor:'rgba(255,255,255,0.55)',borderWidth:1,borderColor:'rgba(255,255,255,0.75)',borderTopColor:'rgba(255,255,255,0.95)',shadowColor:'#000000',shadowOpacity:0.14,shadowRadius:14,shadowOffset:{width:0,height:6},elevation:4,alignItems:'center',justifyContent:'center'},
    searchInput:{marginHorizontal:16,marginBottom:8,height:48,borderRadius:24,backgroundColor:'rgba(255,255,255,0.55)',borderWidth:1,borderColor:'rgba(255,255,255,0.75)',borderTopColor:'rgba(255,255,255,0.95)',shadowColor:'#000000',shadowOpacity:0.14,shadowRadius:14,shadowOffset:{width:0,height:6},elevation:4,paddingHorizontal:16,fontSize:16,color:'#111111'},
    recentLabel:{fontSize:15,fontWeight:'600',color:'#555555',paddingHorizontal:16,paddingVertical:8},
    bottomBar:{flexDirection:'row',justifyContent:'flex-end',paddingHorizontal:16,paddingTop:8,backgroundColor:'transparent'},
    composeCircle:{width:56,height:56,borderRadius:28,backgroundColor:'#111111',alignItems:'center',justifyContent:'center'},
  });
