import {LayoutAnimation, Platform, UIManager} from 'react-native';
import {makeAutoObservable} from 'mobx';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}
// iOS-style spring for sidebar/top-bar window swap (no new native dep).
export const springLayout = () =>
  LayoutAnimation.configureNext({
    duration: 420,
    create: {type: 'spring', springDamping: 0.82, property: 'opacity'},
    update: {type: 'spring', springDamping: 0.82},
    delete: {type: 'spring', springDamping: 0.82, property: 'opacity'},
  });

// Shared sidebar visibility. On wide screens (tablet) the drawer is
// permanent and takes layout space; collapsing sets open=false and the
// drawer width goes to 0. On phones the drawer stays a front overlay and
// open/close is handled by navigation (openDrawer/closeDrawer).
class SidebarState {
  open = true;
  constructor() {
    makeAutoObservable(this);
  }
  setOpen(value: boolean) {
    springLayout();
    this.open = value;
  }
}

export const sidebarState = new SidebarState();
export const SIDEBAR_WIDE_BREAKPOINT = 768;
