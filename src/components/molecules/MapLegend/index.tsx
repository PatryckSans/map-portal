import React from 'react'
import { LegendContainer, LegendItem, ColorBox, LegendTitle } from './MapLegend.styles'

const legendData = [
  { color: '#f0f0f0', label: 'No data' },
  { color: '#fee5d9', label: '0-2%' },
  { color: '#fcbba1', label: '2-5%' },
  { color: '#fc9272', label: '5-8%' },
  { color: '#fb6a4a', label: '8-12%' },
  { color: '#de2d26', label: '12%+' }
]

export const MapLegend: React.FC = () => {
  return (
    <LegendContainer>
      <LegendTitle>Child Labour Rate</LegendTitle>
      {legendData.map((item, index) => (
        <LegendItem key={index}>
          <ColorBox color={item.color} />
          <span>{item.label}</span>
        </LegendItem>
      ))}
    </LegendContainer>
  )
}
