const Create = ({saveTitleToState,saveContentToState,savePost,cancelCreate}) => {
  return (
    <div className="container d-flex flex-column align-items-center justify-content-center ">
      <h1 className="create-post-title p-5">Create New Post</h1>
      <form>
        <input type="text" className="title-create-post" placeholder="Title" onChange={saveTitleToState}/>
        <br />
        <br />
        <textarea placeholder="Content" className="content-create-post" onChange={saveContentToState}></textarea>
        <br />
        <br />
        <div className="create-post-button-group">
          <button className="btn" onClick={cancelCreate}>Cancel</button>
          <button className="btn" onClick={savePost}>Create Post</button>
        </div>
      </form>
    </div>
  );
};
export default Create;
