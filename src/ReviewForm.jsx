import { useState } from 'react'

export default function ReviewForm() {
  const [comment, setComment] = useState('')
  const [rating, setRating] = useState(5)
  const stars = '☆'.repeat(rating)
  return (
    <form>
      <div>
        <div>
          <label>Comment</label>
        </div>
        <textarea
          value={comment}
          onChange={e => setComment(e.target.value)}
          className='review-form-comment'
        />
      </div>
      <div>
        <label>Rating</label>
      </div>
      {stars}
    </form>
  )
}