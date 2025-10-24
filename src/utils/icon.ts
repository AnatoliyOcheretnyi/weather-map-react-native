import { theme } from '../theme';

export function getThemedIconSize(size: number, focused: boolean): number {
  return focused ? size + theme.icons.focusedIncrement : size;
}
