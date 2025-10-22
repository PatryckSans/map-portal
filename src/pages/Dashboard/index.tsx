import React from 'react'
import { Card, Row, Col, Statistic, Alert } from 'antd'
import { GlobalOutlined, BarChartOutlined, UserOutlined, ExclamationCircleOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
import { DashboardContainer } from './Dashboard.styles'

export const Dashboard: React.FC = () => {
  const { t } = useTranslation()

  return (
    <DashboardContainer>
      <h1>Portal de Dados sobre Trabalho Infantil</h1>
      
      <Alert
        message="Dados Globais de Trabalho Infantil"
        description="Este portal apresenta informações atualizadas sobre trabalho infantil no mundo, baseadas em dados da OIT (Organização Internacional do Trabalho)."
        type="info"
        showIcon
        style={{ marginBottom: 24, backgroundColor: 'transparent', border: '1px solid #d9d9d9' }}
      />

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Crianças em Trabalho Infantil"
              value={160}
              suffix="milhões"
              valueStyle={{ color: '#cf1322' }}
              prefix={<UserOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Trabalho Perigoso"
              value={79}
              suffix="milhões"
              valueStyle={{ color: '#fa541c' }}
              prefix={<ExclamationCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Países com Dados"
              value={120}
              suffix="países"
              valueStyle={{ color: '#1890ff' }}
              prefix={<GlobalOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Setor Agricultura"
              value={61}
              suffix="%"
              valueStyle={{ color: '#52c41a' }}
              prefix={<BarChartOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} md={12}>
          <Card 
            title="Mapa Mundial" 
            extra={<GlobalOutlined />}
            hoverable
            style={{ cursor: 'pointer' }}
            onClick={() => window.location.href = '/maps'}
          >
            <p>Visualize a distribuição do trabalho infantil por país através de um mapa interativo com dados atualizados.</p>
            <ul>
              <li>Dados por país em percentual</li>
              <li>Cores indicativas por intensidade</li>
              <li>Tooltips informativos</li>
            </ul>
          </Card>
        </Col>
        <Col xs={24} md={12}>
          <Card 
            title="Gráficos e Análises" 
            extra={<BarChartOutlined />}
            hoverable
            style={{ cursor: 'pointer' }}
            onClick={() => window.location.href = '/charts'}
          >
            <p>Explore dados detalhados através de gráficos interativos e análises temporais.</p>
            <ul>
              <li>Evolução temporal (2000-2024)</li>
              <li>Distribuição por setores</li>
              <li>Análise por regiões</li>
              <li>Impactos educacionais</li>
            </ul>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginTop: 24 }}>
        <Col span={24}>
          <Card title="Principais Descobertas">
            <Row gutter={16}>
              <Col xs={24} md={8}>
                <h4>🌍 Distribuição Global</h4>
                <p>A África Subsaariana concentra 70% do trabalho infantil na agricultura, enquanto a Ásia tem maior diversificação setorial.</p>
              </Col>
              <Col xs={24} md={8}>
                <h4>📊 Tendências Temporais</h4>
                <p>Houve redução de 245 milhões (2000) para 160 milhões (2020) de crianças em trabalho infantil.</p>
              </Col>
              <Col xs={24} md={8}>
                <h4>🎓 Impacto Educacional</h4>
                <p>47% das crianças em trabalho perigoso não frequentam a escola, comparado a 8% das demais crianças.</p>
              </Col>
            </Row>
          </Card>
        </Col>
      </Row>
    </DashboardContainer>
  )
}
