import React from 'react'
import { Layout, Menu } from 'antd'
import { useNavigate, useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { BarChartOutlined, GlobalOutlined, DashboardOutlined } from '@ant-design/icons'
import { SidebarContainer } from './Sidebar.styles'

const { Sider } = Layout

export const Sidebar: React.FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const { t } = useTranslation()

  const menuItems = [
    {
      key: '/',
      icon: <DashboardOutlined />,
      label: t('navigation.dashboard'),
    },
    {
      key: '/maps',
      icon: <GlobalOutlined />,
      label: t('navigation.maps'),
    },
    {
      key: '/charts',
      icon: <BarChartOutlined />,
      label: t('navigation.charts'),
    },
  ]

  return (
    <SidebarContainer>
      <Sider width={250} theme="dark">
        <div className="logo">
          <h2>Map Portal</h2>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>
    </SidebarContainer>
  )
}
