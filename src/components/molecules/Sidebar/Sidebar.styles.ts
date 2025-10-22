import styled from 'styled-components'
import { theme } from '@themes/index'

export const SidebarContainer = styled.div`
  .ant-layout-sider {
    background: ${theme.colors.background} !important;
  }

  .logo {
    height: 64px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-bottom: 1px solid #303030;
    margin-bottom: 16px;

    h2 {
      color: ${theme.colors.text};
      font-family: ${theme.fonts.family};
      font-size: ${theme.fonts.sizes.lg};
      margin: 0;
    }
  }

  .ant-menu-dark {
    background: transparent !important;
    border-right: none;
  }

  .ant-menu-item {
    font-family: ${theme.fonts.family};
  }
`
