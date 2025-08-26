import { FiEdit ,FiTrash2 } from 'react-icons/fi';


const Post = ({ id, title, content, editPost, deletePost }) => {
  return (
    
    // <tr>
    //     <td>{id}</td>
    //     <td>{title}</td>
    //     <td>{content}</td>
    //     <td>
    //       <button onClick={()=>{editPost(id)}} classNameName="btn btn-primary">Edit</button>
    //     <button classNameName="btn btn-danger" onClick={() => { deletePost(id) }}>Delete</button>
    //     </td>
    //   </tr>

    <div className="card mb-3 ">
      <div className="card-body">
        <h5 className="card-title">{title}</h5>
        <p className="card-text">
          <small className="text-body-secondary">Last updated 3 mins ago</small>
        </p>
        <p className="card-text card-content justified-text">{content}</p>
        <div className="action-button-group">
          <div className="edit-button-tooltip">
            <button onClick={() => editPost(id)} className="btn">
              <FiEdit size={18} />
            </button>
            <span className="edit-tooltip-label">Edit</span>
          </div>

          <div className="delete-button-tooltip">
            <button onClick={() => deletePost(id)} className="btn">
              <FiTrash2 size={18} />
            </button>
            <span className="delete-tooltip-label">Delete</span>
          </div>
        </div>


      </div>
    </div>
    
  );
};
export default Post;