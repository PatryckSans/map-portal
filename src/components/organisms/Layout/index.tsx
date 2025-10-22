import React from 'react'
import { Layout as AntLayout } from 'antd'
import { Sidebar } from '@components/molecules/Sidebar'
import { LayoutContainer } from './Layout.styles'
import { LayoutProps } from './Layout.types'

const { Content } = AntLayout

export const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <LayoutContainer>
      <AntLayout style={{ minHeight: '100vh' }}>
        <Sidebar />
        <AntLayout>
          <Content style={{ padding: '24px' }}>
            {children}
          </Content>
        </AntLayout>
      </AntLayout>
    </LayoutContainer>
  )
}
