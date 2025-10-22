import React from 'react'
import { Card, Row, Col } from 'antd'
import { useTranslation } from 'react-i18next'
import { MapsContainer } from './Maps.styles'
import { ChildLabourMap } from '../../components/organisms/ChildLabourMap'
import { MapLegend } from '../../components/molecules/MapLegend'

export const Maps: React.FC = () => {
  const { t } = useTranslation()

  return (
    <MapsContainer>
      <h1>{t('navigation.maps')}</h1>
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={18}>
          <Card title="Global Child Labour Statistics">
            <ChildLabourMap />
          </Card>
        </Col>
        <Col xs={24} lg={6}>
          <MapLegend />
        </Col>
      </Row>
    </MapsContainer>
  )
}
