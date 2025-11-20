import { useEffect, useState } from "react";
import { useParams } from "react-router";
import axios from "axios";
import heart from './heart.svg'
import ReviewItem from "./ReviewItem";
import ReviewForm from "./ReviewForm";

export default function DetailsPage () {
  const [property, setProperty] = useState()
  console.log('property', property)
  const [reviews, setReviews] = useState([])
  console.log('reviews', reviews)
  const params = useParams();

  useEffect(() => {
    async function initialise () {
      const propertyUrl = `https://pt-be-airbnc-51jq.onrender.com/api/properties/${params.id}`
      const propertyResponse = await axios.get(propertyUrl)
      setProperty(propertyResponse.data.property)
      const reviewsUrl = `https://pt-be-airbnc-51jq.onrender.com/api/properties/${params.id}/reviews`
      const reviewsResponse = await axios.get(reviewsUrl)
      setReviews(reviewsResponse.data.reviews)
    }
    initialise()
  }, [params.id])

  if (!property) {
    return <div>Loading...</div>
  }

  const rows = reviews.map(review => {
    return <ReviewItem key={review.id} review={review} />
  })

  return (
    <>
      <div className="details-header">
        <h2>{property.name}</h2>
        <img src={heart} className='details-heart' />
      </div>
      <div className="details-stats">
        <div>Type: {property.property_type}</div>
        <div>Price: £{property.price_per_night}</div>
      </div>
      <h3>Reviews</h3>
      <table>
        <tbody>
          {rows}
        </tbody>
      </table>
      <ReviewForm />
    </>
  )
}