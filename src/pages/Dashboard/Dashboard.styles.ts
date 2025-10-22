import styled from 'styled-components'
import { theme } from '@themes/index'

export const DashboardContainer = styled.div`
  h1 {
    color: ${theme.colors.text};
    font-family: ${theme.fonts.family};
    margin-bottom: 24px;
  }

  .ant-card {
    background: #1f1f1f;
    border: 1px solid #303030;
  }

  .ant-card-head-title {
    color: ${theme.colors.text};
  }

  .ant-card-body {
    color: ${theme.colors.text};
  }
`
