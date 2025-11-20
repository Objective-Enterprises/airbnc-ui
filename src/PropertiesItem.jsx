import { Link } from 'react-router'
import heart from './heart.svg'

export default function PropertiesItem({ property }) {
  const path = `/properties/${property.property_id}`
  return (
    <tr key={property.id}>
      <td className='properties-name'>
        <Link to={path}>
          {property.name} ({property.property_type})
        </Link>
      </td>
      <td className='properties-price'>
        £{property.price_per_night}
      </td>
      <td><img src={heart} className='properties-heart' /></td>
    </tr>
  )
}