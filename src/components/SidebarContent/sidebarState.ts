import {makeAutoObservable} from 'mobx';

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
    this.open = value;
  }
}

export const sidebarState = new SidebarState();
export const SIDEBAR_WIDE_BREAKPOINT = 768;
