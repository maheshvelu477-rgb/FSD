const posts=[
    {id:1, name:"Uma"},
    {id:2, name:"jega"}
];

const getPosts =()=>posts;
export const getPostLength =()=> posts.length; // If we used export const we should export this in {getPostLength}
export default getPosts;  // If we used the default , we can export the funtion with different name also and no need to use { }. 