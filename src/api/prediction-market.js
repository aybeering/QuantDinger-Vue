import request from '@/utils/request'

const BASE_URL = '/api/prediction-market'

export function getPredictionMarketKlines (params = {}) {
  return request({
    url: `${BASE_URL}/klines`,
    method: 'get',
    params
  })
}

export function getPredictionMarketSignals () {
  return request({
    url: `${BASE_URL}/signals`,
    method: 'get'
  })
}

export function getPredictionMarketClobEvents (params = {}) {
  return request({
    url: `${BASE_URL}/clob-events`,
    method: 'get',
    params
  })
}
