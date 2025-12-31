import React from 'react'
import { useRouteError } from 'react-router-dom'

export default function Error() {
const error = useRouteError()
console.log(error);
      return (
    <h1>The thing you want to search isn't found here {error.status}</h1>
  )
}
