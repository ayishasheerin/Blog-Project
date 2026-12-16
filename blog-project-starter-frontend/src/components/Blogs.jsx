import React, { useEffect } from 'react'
import { useState } from 'react';
import axios from "axios"
import Footer from './common/Footer';
import { auth } from '../config/firebase'; // Import the auth object from your Firebase config
function Blogs() {

    const [blogs, setBlogs] = useState([]);
    const [admin, setAdmin] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
        auth.onAuthStateChanged((user) => {
        if (user) {
         
          if(user.uid === "aQLnw6XlP0gEYnpuGW10Uj0RHsH2")
          {
            setAdmin(true)
          }
          else{
            setAdmin(false)
          }
          // You can also update your state or perform any other actions based on the user's authentication status
        } else {
        
          console.log("User is signed out");
          // You can redirect the user to the login page or perform any other actions as needed
        }
      });
        axios.get("https://blog-project-starter-backend-seven.vercel.app/api/blogs").then((res) => {
            console.log(res.data)
            setBlogs(res.data)
        }).catch(() => {
            console.log("Error fetching data")
        })

    }, [])



    const [newTitle, setNewTitle] = useState('');
    const [newContent, setNewContent] = useState('');


    const handleLike = async (blog_id) => {
        try {
            const response = await axios.patch(`https://blog-project-starter-backend-seven.vercel.app/api/blogs/like/${blog_id}`);
            // After successfully updating the likes count in the backend, fetch the updated list of blogs
            if (response.status === 200) {
                axios.get("https://blog-project-starter-backend-seven.vercel.app/api/blogs").then((res) => {
                    console.log(res.data)
                    setBlogs(res.data)
                }).catch(() => {
                    console.log("Error fetching data")
                })
            }
        } catch (error) {
            console.error('Error liking the blog post:', error);
        }
    };

   const handleNewBlogSubmit = async (event) => {
    event.preventDefault()

    const today = new Date()
    const date = today.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    })

    const likes = 0

    try {
        const response = await axios.post("https://blog-project-starter-backend-seven.vercel.app/api/blogs", {
            newTitle,
            date,
            newContent,
            likes
        })

        console.log("Blog added:", response.data)

        const updatedBlogs = await axios.get("https://blog-project-starter-backend-seven.vercel.app/api/blogs")
        setBlogs(updatedBlogs.data)

        setNewTitle('')
        setNewContent('')

    } catch (error) {
        console.log("Error adding blog:", error)
    }
}

    return (
        <div className="blog-section py-14">
            <h2 className="text-center text-5xl font-bold mb-14">Latest  <span className='text-orange-400'>Blogs</span> 📚</h2>

            {/* Blog creation form */}
            {admin?
            <div className="blog-creation-form mb-8" style={{ width: "80%", margin: "auto" }}>
                <form onSubmit={handleNewBlogSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        placeholder="Blog Title"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className="p-2 border rounded"
                        required
                    />
                    <textarea
                        placeholder="Blog Content"
                        value={newContent}
                        onChange={(e) => setNewContent(e.target.value)}
                        className="p-2 border rounded"
                        rows="4"
                        required
                    />
                    <button type="submit" className="bg-orange-400 text-white p-2 rounded hover:bg-orange-600">
                        Add Blog
                    </button>
                </form>
            </div>:""}

            <div className="blogs-container grid grid-cols-1 md:grid-cols-2 gap-6 container mx-auto px-4">
                {blogs.map((blog) => (
                    <div key={blog._id} className="blog-post mb-8 p-6 bg-white shadow-lg rounded-lg">
                        <h3 className="blog-title font-semibold text-2xl text-gray-800 mb-3">{blog.newTitle}</h3>
                        <p className="blog-date text-gray-400 text-sm mb-4">{blog.date}</p>
                        <p className="blog-content text-gray-600 mb-4">{blog.newContent}</p>
                        <span className="text-blue-500 cursor-pointer" onClick={() => handleLike(blog._id)}>Like</span>
                        <span className="ml-2">{blog.likes} Likes</span>
                    </div>
                ))}
            </div>

            <Footer/>
        </div>
    );
}

export default Blogs