import styled from 'styled-components'

export const MapContainer = styled.div`
  width: 100%;
  height: 400px;
  background: transparent;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  justify-content: center;
  align-items: center;

  svg {
    width: 100%;
    height: 100%;
    max-width: 800px;
  }
`

export const TooltipContent = styled.div`
  text-align: center;
  font-size: 12px;
  color: #333333;
`
