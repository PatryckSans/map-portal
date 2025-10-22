export interface BaseComponent {
  className?: string
  children?: React.ReactNode
}

export interface MapData {
  id: string
  name: string
  type: 'heatmap' | 'marker' | 'polygon'
  data: any[]
}

export interface ChartData {
  id: string
  name: string
  type: 'line' | 'bar' | 'pie'
  data: any[]
}
