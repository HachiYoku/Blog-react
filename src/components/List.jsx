import React, { use } from 'react'
import { useState, useEffect } from 'react'
import { useTheme } from '../context/themeContext.jsx'
import Create from './Create.jsx'
import Post from './Post.jsx'
import Edit from './Edit.jsx'
import { BiPlus } from 'react-icons/bi'

const List = () => {
  
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [posts, setPosts] = useState([{ id: 1, title: "Making Better Mobile Apps: Learning from User Feedback", content: "User feedback is essential for improving mobile apps. It helps developers understand what users like and dislike, allowing them to make necessary changes. By listening to users, developers can create better experiences and keep users engaged.User feedback can come from various sources, such as app reviews, surveys, or direct user interactions. It’s important to gather this feedback regularly to stay updated on user needs and preferences..." }, { id: 2, title: "t2", content: "c2" }]);

  const [isCreated, setIsCreated] = useState(false);
  const [isEdited, setIsEdited] = useState(false);

  const [editId, setEditId] = useState("");

  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    
    console.log(posts);
  }, [posts]);
  // useEffect(() => {
    
  //   console.log(editId);
  // }, [editId]);


  // useEffect(() => {
    
  //   console.log(title);
  // }, [title]);
  
  // useEffect(() => {
    
  //   console.log(content);
  // }, [content]);

  const toggleCreate = () => {
    setIsCreated(!isCreated);
  }
  const toggleEdit = () => {
    setIsEdited(!isEdited);
  }

  const saveTitleToState = (e) => {
    setTitle(e.target.value);
  }

  const saveContentToState = (e) => {
    setContent(e.target.value);
  }

  const editPost = (id) => {
    setEditId(id);
    toggleEdit();
  }

  const deletePost = (id) => {
    
    // console.log("post deleted!");
    const newPosts = posts.filter((post) => post.id !== id);
    setPosts(newPosts);
  }

  const updatePost = (e) => {
    e.preventDefault();
   
    const updatedPost = posts.map((post) => {
      if (post.id === editId) {
        return {
          ...post,
          title: title || post.title,
          content: content || post.content
        }
      }
      return post;
    })
    setPosts(updatedPost);

    toggleEdit();
    setTitle("");
    setContent("");
  }

  const cancelUpdate = (e) => {
    e.preventDefault();
    setIsEdited(false);
    setTitle("");
    setContent("");
  }

  const savePost = (e) => {
    e.preventDefault();

    if (title.trim().length === 0 || content.trim().length === 0) {
      alert("Title and content cannot be empty");
      return;
    }

    // const id = posts.length + 1;
    const id = posts.length ? Math.max(...posts.map(post => post.id)) + 1 : 1;
    setPosts([...posts, { id, title, content }]);
    setTitle("");
    setContent("");
    toggleCreate();
  }
  const cancelCreate = (e) => {
    e.preventDefault();
    setIsCreated(false);
    setTitle("");
    setContent("");
  }


  if (isCreated) {
    return (
      <Create saveTitleToState={saveTitleToState} saveContentToState={saveContentToState} savePost={savePost} cancelCreate={cancelCreate} />
    );
  } else if (isEdited) {
    const post = posts.find((post) => post.id === editId); 
    return <Edit title={post.title} content={post.content} saveTitleToState={saveTitleToState} saveContentToState={saveContentToState}
      updatePost={updatePost}
      cancelUpdate={cancelUpdate} />;
  } else {
    return (
      <div className='container '>

        <h1 className='text-center list-post-title p-3'>List of Posts</h1>
        <div className='d-flex flex-column align-items-center justify-content-center '>
          {posts.map((post) => {
            return <Post key={post.id}
                  id={post.id} title={post.title} content={post.content} editPost={editPost}
                  deletePost={deletePost} />
          })}
        </div>
        <div className="tooltip-wrapper">
          <button
            className="btn-create-post-float"
            onClick={toggleCreate}
          >
            <BiPlus size={30} />
          </button>
          <span className="tooltip-text">Create New Post</span>
        </div>

      </div>
    )
  }

  // return (
  //   <div className='container mt-5'>
  //     {isCreated ? <Create saveTitleToState={saveTitleToState} saveContentToState={saveContentToState} savePost={savePost} /> :
  //       <>
  //         <h1 className='text-center mb-3'>List of Posts</h1>
  //         <table className='table table-striped'>
  //           <thead>
  //             <tr>
  //               <th>id</th>
  //               <th>title</th>
  //               <th>content</th>
  //               <th>action</th>
  //             </tr>
  //           </thead>
  //           <tbody>
  //             {posts.map((post) => {
  //               return <Post key={post.id}
  //                 id={post.id} title={post.title} content={post.content} />
  //             }
        
  //             )}
  //           </tbody>
  //         </table>
        
  //         <button className='btn btn-primary' onClick={toggleCreate}>Create New Post</button>
  //       </>
  //     }
  //   </div>
  // )
};

export default List;


