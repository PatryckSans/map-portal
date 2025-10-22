import React, { useState, useEffect } from 'react'
import { Row, Col, Card, Spin } from 'antd'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar, ResponsiveContainer } from 'recharts'
import { ChartsContainer } from './Charts.styles'

interface ChartData {
  [key: string]: any
}

export const Charts: React.FC = () => {
  const [evolutionData, setEvolutionData] = useState<ChartData | null>(null)
  const [sectorsData, setSectorsData] = useState<ChartData | null>(null)
  const [regionsData, setRegionsData] = useState<ChartData | null>(null)
  const [consequencesData, setConsequencesData] = useState<ChartData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      fetch('/assets/grafico_1_evolucao_trabalho_infantil.json').then(res => res.json()),
      fetch('/assets/grafico_2_setores_por_idade_sexo.json').then(res => res.json()),
      fetch('/assets/grafico_3_setores_por_regiao.json').then(res => res.json()),
      fetch('/assets/grafico_4_consequencias_trabalho_infantil.json').then(res => res.json())
    ]).then(([evolution, sectors, regions, consequences]) => {
      setEvolutionData(evolution)
      setSectorsData(sectors)
      setRegionsData(regions)
      setConsequencesData(consequences)
      setLoading(false)
    }).catch(error => {
      console.error('Erro ao carregar dados:', error)
      setLoading(false)
    })
  }, [])

  if (loading) {
    return (
      <ChartsContainer>
        <Spin size="large" />
      </ChartsContainer>
    )
  }

  // Transformar dados dos setores por idade
  const sectorsChartData = sectorsData ? Object.entries(sectorsData.data).map(([ageGroup, data]: [string, any]) => ({
    ageGroup: ageGroup.replace(/_/g, ' '),
    agriculture: data.total.agriculture,
    industry: data.total.industry,
    services: data.total.services
  })) : []

  // Transformar dados das regiões
  const regionsChartData = regionsData ? Object.entries(regionsData.data).map(([region, data]: [string, any]) => ({
    region: region.replace(/_/g, ' '),
    agriculture: data.agriculture,
    industry: data.industry,
    services: data.services
  })) : []

  // Transformar dados das consequências
  const consequencesChartData = consequencesData ? Object.entries(consequencesData.data).map(([category, data]: [string, any]) => ({
    category: category.replace(/_/g, ' '),
    hazardous_work: data.hazardous_work_not_attending || 0,
    child_labour: data.child_labour_not_attending || 0,
    not_in_child_labour: data.not_in_child_labour_not_attending || 0
  })) : []

  return (
    <ChartsContainer>
      <Row gutter={[16, 16]}>
        <Col span={24}>
          <Card title={evolutionData?.title}>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={evolutionData?.data}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="child_labour_million" stroke="#8884d8" name="Milhões" />
                <Line type="monotone" dataKey="child_labour_percent" stroke="#82ca9d" name="Porcentagem %" />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col span={12}>
          <Card title={sectorsData?.title}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={sectorsChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="ageGroup" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="agriculture" stackId="a" fill="#8884d8" name="Agricultura" />
                <Bar dataKey="industry" stackId="a" fill="#82ca9d" name="Indústria" />
                <Bar dataKey="services" stackId="a" fill="#ffc658" name="Serviços" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col span={12}>
          <Card title={regionsData?.title}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={regionsChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="region" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="agriculture" stackId="a" fill="#8884d8" name="Agricultura" />
                <Bar dataKey="industry" stackId="a" fill="#82ca9d" name="Indústria" />
                <Bar dataKey="services" stackId="a" fill="#ffc658" name="Serviços" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        <Col span={24}>
          <Card title={consequencesData?.title}>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={consequencesChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="hazardous_work" fill="#ff4d4f" name="Trabalho Perigoso %" />
                <Bar dataKey="child_labour" fill="#faad14" name="Trabalho Infantil %" />
                <Bar dataKey="not_in_child_labour" fill="#52c41a" name="Sem Trabalho Infantil %" />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>
      </Row>
    </ChartsContainer>
  )
}
