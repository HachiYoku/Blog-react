const Edit = ({updatePost,cancelUpdate,title,content,saveContentToState,saveTitleToState}) => {
  return (
    <div className="container  d-flex flex-column align-items-center justify-content-center ">
      <h1 className="edit-post-title p-5">Edit Post</h1>
      <form>
            
      <input defaultValue={title} type="text" className="title-edit-post" placeholder="Title"
      onChange={saveTitleToState}/>
      <br />
      <br />
      <textarea defaultValue={content} placeholder="contents" className="content-edit-post"
      onChange={saveContentToState}></textarea>
      <br />
      <br />
        <div className="edit-post-button-group">
          <button className="btn" onClick={cancelUpdate}>Cancel</button>
        <button className="btn" onClick={updatePost}>Update Post</button>
      </div>
        </form>
    </div>
  );
};
export default Edit;