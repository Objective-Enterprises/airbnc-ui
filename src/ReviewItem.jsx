export default function ReviewItem ({ review }) {
  const createdAt = new Date(review.created_at)
  const stars = '★'.repeat(review.rating)
  return(
    <>
      <tr>
        <td className='review-guest'>{review.guest}</td>
        <td className='review-date'>{createdAt.toLocaleDateString()}</td>
        <td>{stars}</td>
      </tr>
      <tr>
        <td colSpan="3" className='review-comment'>{review.comment}</td>
      </tr>
    </>
  )
}