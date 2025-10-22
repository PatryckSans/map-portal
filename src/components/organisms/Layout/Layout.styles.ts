import styled from 'styled-components'
import { theme } from '@themes/index'

export const LayoutContainer = styled.div`
  .ant-layout {
    background: ${theme.colors.background};
  }

  .ant-layout-content {
    background: ${theme.colors.background};
    color: ${theme.colors.text};
  }
`
