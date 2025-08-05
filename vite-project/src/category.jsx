import { use, useState } from "react";

// arrow funtion is used to create module
const Category=()=>{
const [cname,setcname]=useState();
const [pic,setpic]=useState();
const savecat=async()=>{
  var fdata=new FormData();
  fdata.append("catname",cname);
  fdata.append("cpic",pic);
    const r=await fetch("http://localhost:7000/category",{
      method: "POST",
      body:fdata

    });
    const rdata=await r.json();
    alert(rdata.msg);
}
    return(
        <>
        <div className="container-fluid bg-primary">
        <div className="row">
            <div className="col-2">
               <h1>My Shop</h1>
                <ul>
                  <li>Category </li>
                  <li>Sub-Category </li>
                    <li>product </li>
                    <li>View Orders </li>
                </ul>
            </div>
          <div className="col-10">
            <div className="text-end" p-2>Logout</div>
            <div className="text-end" p-2><button className="btn btn-dark" data-bs-toggle="modal" data-bs-target="#mycat">New Category</button></div>
            <table className="table table-border">
               <thead>
                <tr>
               <th>Category name</th>
               <th>Pic</th>
               <th>Action</th>
               </tr>
            </thead>
            <tbody>
              <tr>
                <td>Fruits</td>
                <td>Pic</td>
                <td>Edit Delete</td>
              </tr>
            </tbody>
            </table>
          </div>
        </div>
        </div>
      
      {/* to add comment */}
      {/* modal start */}
      <div className="modal" id="mycat">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h4>New Category</h4>
              <button className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
            <div className="form-group">
              <label>Category Name</label>
              <input type="text" className="form-control" onChange={(e)=>{setname(e.target.value)}}></input>
            </div>
            <div className="form-group">
              <label>Pic</label>
              <input type="file" className="form-control" onChange={(e)=>{setpic(e.target.files[0])}}/>
            </div>
            
          </div>
          <div className="modal-footer">
              <button className="btn btn-dark" onClick={savecat}>Save</button>
            </div>
        </div>
      </div>
      </div>
    {/* modal end */}

        </>
    );
}
export default Category