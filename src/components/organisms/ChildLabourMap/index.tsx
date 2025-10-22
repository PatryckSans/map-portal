import React, { useState, useEffect } from 'react'
import { ComposableMap, Geographies, Geography } from 'react-simple-maps'
import { Tooltip } from 'antd'
import { MapContainer, TooltipContent } from './ChildLabourMap.styles'

const geoUrl = "https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson"

// Mapeamento de nomes de países para códigos ISO
const countryNameToISO: { [key: string]: string } = {
  'Afghanistan': 'AFG',
  'Albania': 'ALB',
  'Algeria': 'DZA',
  'Andorra': 'AND',
  'Angola': 'AGO',
  'Anguilla': 'AIA',
  'Antigua and Barbuda': 'ATG',
  'Argentina': 'ARG',
  'Armenia': 'ARM',
  'Australia': 'AUS',
  'Austria': 'AUT',
  'Azerbaijan': 'AZE',
  'Bahamas': 'BHS',
  'Bahrain': 'BHR',
  'Bangladesh': 'BGD',
  'Barbados': 'BRB',
  'Belarus': 'BLR',
  'Belgium': 'BEL',
  'Belize': 'BLZ',
  'Benin': 'BEN',
  'Bhutan': 'BTN',
  'Bolivia': 'BOL',
  'Bosnia and Herzegovina': 'BIH',
  'Botswana': 'BWA',
  'Brazil': 'BRA',
  'British Virgin Islands': 'VGB',
  'Brunei': 'BRN',
  'Bulgaria': 'BGR',
  'Burkina Faso': 'BFA',
  'Burundi': 'BDI',
  'Cape Verde': 'CPV',
  'Cambodia': 'KHM',
  'Cameroon': 'CMR',
  'Canada': 'CAN',
  'Central African Republic': 'CAF',
  'Chad': 'TCD',
  'Chile': 'CHL',
  'China': 'CHN',
  'Colombia': 'COL',
  'Comoros': 'COM',
  'Congo': 'COG',
  'Cook Islands': 'COK',
  'Costa Rica': 'CRI',
  'Ivory Coast': 'CIV',
  'Croatia': 'HRV',
  'Cuba': 'CUB',
  'Cyprus': 'CYP',
  'Czech Republic': 'CZE',
  'North Korea': 'PRK',
  'Democratic Republic of the Congo': 'COD',
  'Denmark': 'DNK',
  'Djibouti': 'DJI',
  'Dominica': 'DMA',
  'Dominican Republic': 'DOM',
  'Ecuador': 'ECU',
  'Egypt': 'EGY',
  'El Salvador': 'SLV',
  'Equatorial Guinea': 'GNQ',
  'Eritrea': 'ERI',
  'Estonia': 'EST',
  'Eswatini': 'SWZ',
  'Ethiopia': 'ETH',
  'Fiji': 'FJI',
  'Finland': 'FIN',
  'France': 'FRA',
  'Gabon': 'GAB',
  'Gambia': 'GMB',
  'Georgia': 'GEO',
  'Germany': 'DEU',
  'Ghana': 'GHA',
  'Greece': 'GRC',
  'Grenada': 'GRD',
  'Guatemala': 'GTM',
  'Guinea': 'GIN',
  'Guinea-Bissau': 'GNB',
  'Guyana': 'GUY',
  'Haiti': 'HTI',
  'Vatican': 'VAT',
  'Honduras': 'HND',
  'Hungary': 'HUN',
  'Iceland': 'ISL',
  'India': 'IND',
  'Indonesia': 'IDN',
  'Iran': 'IRN',
  'Iraq': 'IRQ',
  'Ireland': 'IRL',
  'Israel': 'ISR',
  'Italy': 'ITA',
  'Jamaica': 'JAM',
  'Japan': 'JPN',
  'Jordan': 'JOR',
  'Kazakhstan': 'KAZ',
  'Kenya': 'KEN',
  'Kiribati': 'KIR',
  'Kuwait': 'KWT',
  'Kyrgyzstan': 'KGZ',
  'Laos': 'LAO',
  'Latvia': 'LVA',
  'Lebanon': 'LBN',
  'Lesotho': 'LSO',
  'Liberia': 'LBR',
  'Libya': 'LBY',
  'Liechtenstein': 'LIE',
  'Lithuania': 'LTU',
  'Luxembourg': 'LUX',
  'Madagascar': 'MDG',
  'Malawi': 'MWI',
  'Malaysia': 'MYS',
  'Maldives': 'MDV',
  'Mali': 'MLI',
  'Malta': 'MLT',
  'Marshall Islands': 'MHL',
  'Mauritania': 'MRT',
  'Mauritius': 'MUS',
  'Mexico': 'MEX',
  'Micronesia': 'FSM',
  'Monaco': 'MCO',
  'Mongolia': 'MNG',
  'Montenegro': 'MNE',
  'Montserrat': 'MSR',
  'Morocco': 'MAR',
  'Mozambique': 'MOZ',
  'Myanmar': 'MMR',
  'Namibia': 'NAM',
  'Nauru': 'NRU',
  'Nepal': 'NPL',
  'Netherlands': 'NLD',
  'New Zealand': 'NZL',
  'Nicaragua': 'NIC',
  'Niger': 'NER',
  'Nigeria': 'NGA',
  'Niue': 'NIU',
  'North Macedonia': 'MKD',
  'Norway': 'NOR',
  'Oman': 'OMN',
  'Pakistan': 'PAK',
  'Palau': 'PLW',
  'Panama': 'PAN',
  'Papua New Guinea': 'PNG',
  'Paraguay': 'PRY',
  'Peru': 'PER',
  'Philippines': 'PHL',
  'Poland': 'POL',
  'Portugal': 'PRT',
  'Qatar': 'QAT',
  'Moldova': 'MDA',
  'Romania': 'ROU',
  'Russia': 'RUS',
  'Rwanda': 'RWA',
  'Saint Kitts and Nevis': 'KNA',
  'Saint Lucia': 'LCA',
  'Saint Vincent and the Grenadines': 'VCT',
  'Samoa': 'WSM',
  'San Marino': 'SMR',
  'Sao Tome and Principe': 'STP',
  'Saudi Arabia': 'SAU',
  'Senegal': 'SEN',
  'Serbia': 'SRB',
  'Seychelles': 'SYC',
  'Sierra Leone': 'SLE',
  'Singapore': 'SGP',
  'Slovakia': 'SVK',
  'Slovenia': 'SVN',
  'Solomon Islands': 'SLB',
  'Somalia': 'SOM',
  'South Africa': 'ZAF',
  'South Sudan': 'SSD',
  'Spain': 'ESP',
  'Sri Lanka': 'LKA',
  'Palestine': 'PSE',
  'Sudan': 'SDN',
  'Suriname': 'SUR',
  'Sweden': 'SWE',
  'Switzerland': 'CHE',
  'Syria': 'SYR',
  'Tajikistan': 'TJK',
  'Thailand': 'THA',
  'East Timor': 'TLS',
  'Togo': 'TGO',
  'Tokelau': 'TKL',
  'Tonga': 'TON',
  'Trinidad and Tobago': 'TTO',
  'Tunisia': 'TUN',
  'Turkey': 'TUR',
  'Turkmenistan': 'TKM',
  'Turks and Caicos Islands': 'TCA',
  'Tuvalu': 'TUV',
  'Uganda': 'UGA',
  'Ukraine': 'UKR',
  'United Arab Emirates': 'ARE',
  'United Kingdom': 'GBR',
  'Tanzania': 'TZA',
  'United States of America': 'USA',
  'Uruguay': 'URY',
  'Uzbekistan': 'UZB',
  'Vanuatu': 'VUT',
  'Venezuela': 'VEN',
  'Vietnam': 'VNM',
  'Yemen': 'YEM',
  'Zambia': 'ZMB',
  'Zimbabwe': 'ZWE'
}

interface CountryData {
  [key: string]: number | null
}

export const ChildLabourMap: React.FC = () => {
  const [data, setData] = useState<CountryData>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch('/assets/map1/child_labour_iso_map.json')
      .then(response => response.json())
      .then((jsonData: CountryData) => {
        setData(jsonData)
        setLoading(false)
      })
      .catch(error => {
        console.error('Erro ao carregar dados:', error)
        setError(error.message)
        setLoading(false)
      })
  }, [])

  const getFillColor = (value: number | null) => {
    if (!value) return '#e8e8e8'
    if (value < 2) return '#fee5d9'
    if (value < 5) return '#fcbba1'
    if (value < 8) return '#fc9272'
    if (value < 12) return '#fb6a4a'
    return '#de2d26'
  }

  return (
    <MapContainer>
      {loading && <div>Carregando dados...</div>}
      {error && <div>Erro: {error}</div>}
      {!loading && (
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{
            scale: 100,
            center: [0, 20]
          }}
          width={800}
          height={400}
          style={{ backgroundColor: '#a8dadc' }}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }: any) =>
              geographies.map((geo: any) => {
                const props = geo.properties || {}
                const countryName = props.name
                const iso = countryNameToISO[countryName]
                const value = data[iso]

                return (
                  <Tooltip
                    key={geo.rsmKey}
                    title={
                      <TooltipContent>
                        <strong>{countryName}</strong>
                        <br />
                        Child Labour: {value !== undefined && value !== null ? `${value}%` : 'No data'}
                        <br />
                        <small>ISO: {iso || 'N/A'}</small>
                      </TooltipContent>
                    }
                  >
                    <Geography
                      geography={geo}
                      fill={getFillColor(value)}
                      stroke="#ffffff"
                      strokeWidth={0.3}
                      style={{
                        default: { outline: 'none' },
                        hover: { 
                          outline: 'none',
                          fill: '#ff6b35',
                          cursor: 'pointer'
                        },
                        pressed: { outline: 'none' }
                      }}
                    />
                  </Tooltip>
                )
              })
            }
          </Geographies>
        </ComposableMap>
      )}
    </MapContainer>
  )
}
