import axios from 'axios'

// All access to the API goes through here
export function verbaDownloadURL(params) {
  return (
    import.meta.env.VUE_APP_API_URL +
    'search.csv?' +
    new URLSearchParams(params)
  )
}

export function verbaAPI(methodName, params, callback) {
  axios
    .get(import.meta.env.VUE_APP_API_URL + methodName, { params })
    .then(callback)
}
