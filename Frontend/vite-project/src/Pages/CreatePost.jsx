import React from 'react';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

const CreatePost = () => {

  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        const formData = new FormData(e.target);
        const uploadData = await axios.post("http://localhost:3000/create-post", formData);
        console.log(uploadData.data);
        navigate("/feed"); // Navigate back to the feed page after successful post creation
    } catch (error) {
        console.error("Error uploading image:", error);
    }
  };
  return (
    <section className="create-post">
        <h1>Create Post</h1>
        <form onSubmit={handleSubmit}>
            <input type="file" name="Image" accept='image/*'/>
            <input type="text" name="Caption" placeholder="Enter Caption" required/>
            <button type="submit">Create Post</button>
        </form>
    </section>
  );
};

export default CreatePost;
