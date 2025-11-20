import { useEffect, useState } from 'react'
import axios from 'axios'
import heart from './heart.svg'
import { Link } from 'react-router'
import PropertiesItem from './PropertiesItem'

export default function PropertiesPage() {
  const [properties, setProperties] = useState([])
  const [sort, setSort] = useState('')

  useEffect(() => {
    async function initialise () {
      const url = 'https://pt-be-airbnc-51jq.onrender.com/api/properties'
      const response = await axios.get(url)
      setProperties(response.data.properties)
    }
    initialise()
  }, [])

  const rows = properties.map(property => {
    return (
      <PropertiesItem
        key={property.property_id}
        property={property}
      />
    )
  })

  return (
    <>
      <h2>Properties</h2>
      <div className='properties-header'>
        <div className='properties-sort'>
          <h3>Sort</h3>
          <select value={sort} onChange={e => setSort(e.target.value)}>
            <option value='lowest'>Price: Low to High</option>
            <option value='highest'>Price: High to Low</option>
          </select>
        </div>
        <div>
          <h3>Filter</h3>
          <div className='properties-filters'>
            <div>
              <label className='properties-label'>Type</label>
              <select>
                <option value=''>All</option>
                <option value='apartment'>Apartment</option>
                <option value='studio'>Studio</option>
                <option value='house'>House</option>
              </select>
            </div>
            <div>
              <div className='properties-filter'>
                <label className='properties-label'>Min Price</label>
                <input />
              </div> 
              <div className='properties-filter'>
                <label className='properties-label'>Max Price</label>
                <input />
              </div>
            </div>
          </div>
        </div>
      </div>
      <table>
        <tbody>
          {rows}
        </tbody>
      </table>
    </>
  )
}