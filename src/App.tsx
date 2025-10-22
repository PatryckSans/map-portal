import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ConfigProvider } from 'antd'
import { ThemeProvider } from 'styled-components'
import { Layout } from '@components/organisms/Layout'
import { Dashboard } from '@pages/Dashboard'
import { Maps } from '@pages/Maps'
import { Charts } from '@pages/Charts'
import { GlobalStyles } from '@styles/global'
import { theme } from '@themes/index'
import { antdTheme } from '@themes/antd'
import '@i18n/index'

function App() {
  return (
    <ConfigProvider theme={antdTheme}>
      <ThemeProvider theme={theme}>
        <GlobalStyles />
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/maps" element={<Maps />} />
              <Route path="/charts" element={<Charts />} />
            </Routes>
          </Layout>
        </Router>
      </ThemeProvider>
    </ConfigProvider>
  )
}

export default App
