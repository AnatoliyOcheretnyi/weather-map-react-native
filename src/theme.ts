export const theme = {
  colors: {
    primary: '#1976D2',
    white: '#FFFFFF',
    textPrimary: '#333333',
    background: '#FFFFFF',
    error: 'tomato',
    shadow: '#000000',
    forecastCardBg: '#f4f7fb',
    inputBorder: '#CCCCCC',
    tabInactive: '#777',
    divider: '#EEEEEE',
  },
  font: {
    weightBold: '700' as const,
    weightSemi: '600' as const,
    sizeSm: 12,
    sizeMd: 14,
    sizeLg: 16,
    sizeXl: 18,
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 20,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    full: 999,
  },
  shadow: {
    elevation: 6,
    opacity: 0.15,
    radius: 6,
    offsetY: 3,
  },
  statusBar: {
    style: 'dark-content' as const,
  },
  layout: {
    tooltipWidth: 220,
    markerSize: 28,
    borderWidthThin: 2,
    screenPadding: 16,
    tooltipOffsetY: {
      ios: 130,
      android: 140,
    },
    tooltipAnimTranslateY: {
      from: 10,
      to: 0,
    },
  },
  icons: {
    focusedIncrement: 2,
  },
  tabBar: {
    height: 60,
    paddingBottom: 6,
    paddingTop: 4,
    labelSize: 12,
    labelWeight: '500' as const,
  },
};
