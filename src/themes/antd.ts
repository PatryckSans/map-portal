import { ThemeConfig } from 'antd'
import { theme } from './index'

export const antdTheme: ThemeConfig = {
  token: {
    colorPrimary: theme.colors.primary,
    colorBgBase: theme.colors.background,
    colorTextBase: theme.colors.text,
    fontFamily: theme.fonts.family,
    fontSize: 16,
  },
}
