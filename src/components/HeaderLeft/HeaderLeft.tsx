import React, {useCallback, useRef} from 'react';
import {TouchableOpacity, useWindowDimensions, type HostInstance} from 'react-native';
import {observer} from 'mobx-react';
import {sidebarState, SIDEBAR_WIDE_BREAKPOINT} from '../SidebarContent/sidebarState';
import {DrawerNavigationProp} from '@react-navigation/drawer';
import {useFocusEffect, useNavigation} from '@react-navigation/native';

import {styles} from './styles';
import {claimPlusReturnFocus, releasePlusReturnFocus} from './plusReturnFocus';
import {MenuIcon} from '../../assets/icons';
import {useTheme} from '../../hooks';

export const HeaderLeft: React.FC = observer(() => {
  const theme = useTheme();
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const {width} = useWindowDimensions();
  const isWide = width >= SIDEBAR_WIDE_BREAKPOINT;
  const buttonRef = useRef<HostInstance>(null);

  useFocusEffect(
    useCallback(() => {
      const node = buttonRef.current;
      claimPlusReturnFocus(node);
      return () => releasePlusReturnFocus(node);
    }, []),
  );

  // Permanent sidebar already visible on wide screens: no reopen button.
  if (isWide && sidebarState.open) {
    return null;
  }
  return (
    <TouchableOpacity
      ref={buttonRef}
      style={[styles.menuIcon]}
      testID="menu-button"
      accessibilityLabel="Show sidebar"
      onPress={() => { sidebarState.setOpen(true); if (!isWide) { navigation.openDrawer(); } }}>
      <MenuIcon stroke={theme.colors.primary} />
    </TouchableOpacity>
  );
});
