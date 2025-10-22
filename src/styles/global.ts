import { createGlobalStyle } from 'styled-components'
import { theme } from '@themes/index'

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: ${theme.fonts.family};
    background-color: ${theme.colors.background};
    color: ${theme.colors.text};
    font-size: ${theme.fonts.sizes.md};
  }

  #root {
    min-height: 100vh;
  }
`
