import React from 'react'
import type { MetaFunction } from 'react-router'

export const meta: MetaFunction = () => {
  return [{ title: 'Midia' }]
}

const IndexPage = () => {
  return <>Home</>
}

export default IndexPage
