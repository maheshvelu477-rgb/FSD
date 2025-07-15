import React, { useReducer } from 'react';
// Predefined Action Objects
const fetchStartAction = {
  type: 'FETCH_START',
  post: null,
  loading: true,
  error: null,
};
// Initial State
const initialState = {
  post: null,
  loading: false,
  error: null,
};
function reducer(state, action) {
  switch (action.type) {
    case 'FETCH_START':
      return {
        post: null,
        loading: true,
        error: null,
      };
      case 'FETCH_SUCCESS':
    return {
      post: action.post,
  loading: false,
  error: null,
    };
    case 'FETCH_ERROR':
    return {
      post: null,
  loading: false,
  error: action.error,
    };
default:
  return state;
  }
}
// Component
function DataFetcher() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const fetchData = () => {
    // Start Fetching
    dispatch(fetchStartAction);
    fetch('https://randomuser.me/api/')
    // Fetching random user data
    .then((response) => {
      if (!response.ok) {
        throw new Error('Failed to fetch data');
      }
      return response.json();
    })
    .then((data) => {
      // Success
      dispatch({
        type: 'FETCH_SUCCESS',
        post: data.results[0],
        // Get the first random user from the response
        loading: false,
        error: null,
      });
    })
    .catch((error) => {
      // Error
      dispatch({
        type: 'FETCH_ERROR',
        post: null,
        loading: false,
        error: error.message,
      });
    });
  };
  return (
    <div>
      <button onClick={fetchData}>
        {state.loading ? 'Loading...': 'Fetch Random User'}
      </button>
      {state.error ? "Error": ""}
      {state.post ? (
        <div>
          <h3>{state.post.name.title}. {state.post.name.first} {state.post.name.last}</h3>
<p>Email: {state.post.email}</p>
<p>Phone: {state.post.phone}</p>
<p>Location: {state.post.location.country}</p>
<img src={state.post.picture.large} alt="Random User" />
</div>
      ): "" }
    </div>
  );
}
export default DataFetcher;