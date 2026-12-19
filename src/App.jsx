import './App.css'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

function App(){
  const [students, setStudents] = useState([]);
  const[id, setId] = useState('')
  const[name, setName] = useState('')
  const[course, setCourse] = useState('')
  const[isEdit, setIsEdit] = useState(false)
  const[editId, setEditId] = useState('')
  
  const BASE_URL = 'https://student-management-backend-dp9w.onrender.com'


async function fetchAllStudents(){
   const response = await axios.get(`${BASE_URL}/students`)
   const result = response.data
   setStudents(result) 
  }



  //useEffect(function,arrray)
  useEffect(()=>{
    fetchAllStudents()
  },[])

  function saveID(event){ 
    setId(event.target.value)   
  }

  function saveName(event){  
    setName(event.target.value)
  }

  function saveCourse(event){
    setCourse(event.target.value)
  }

 async function submitForm(){
  if(isEdit){
    const response = await axios.put(`${BASE_URL}/students/${editId}`,{id:id,name:name,course:course})
    await fetchAllStudents()
    window.alert(response.data.detail)
 } 
 else
  {
    const response = await axios.post(`${BASE_URL}/students`,{id:id,name:name,course:course})
    await fetchAllStudents()
    window.alert(response.data.detail)
    }
  }

  function editData(s){
    setEditId(s.id)
    setId(s.id)
    setName(s.name)
    setCourse(s.course)
    setIsEdit(true)
  }
 
  async function deleteData(id){

    const response = await axios.delete(`${BASE_URL}/students/${id}`)
    await fetchAllStudents()
    window.alert(response.data.detail)
  }


  return(
    <div className = 'container'>
       <h1>Student Management System</h1>
       <form className="student-form">
        <input type="number" placeholder="Enter Student ID" onChange={saveID} value={id} />
        <input type="text" placeholder="Enter Student Name" onChange={saveName} value={name} />
        <input type="text" placeholder="Enter Student Course" onChange={saveCourse} value={course} />
        <button type="button" onClick={submitForm}>{isEdit == true ? 'Update':'Submit'}</button> 
        
       </form>
       <table className="student-table">
         <thead>
           <tr>
             <th>ID</th>
             <th>Name</th>
             <th>Course</th>
             <th>Edit</th>
             <th>Delete</th>
           </tr>
         </thead>
         <tbody>  
          {/* in html if we want to write js code then it should be in curly braces. so here we are writing js code in curly braces. we are mapping the students array and for each student we are returning a table row with the student details. we are also adding edit and delete buttons for each student. */}
          
          {
          students.map((s)=>{
            return(
              <tr>
                <td>{s.id}</td>
                <td>{s.name}</td>
                <td>{s.course}</td>
                <td><button type="button" className ='edit-btn' onClick={()=>{editData(s)}}>Edit</button></td>
                <td><button type="button" className='delete-btn' onClick={()=>{deleteData(s.id)}}>Delete</button></td>
              </tr>
            )

          })
          }
         </tbody>
       </table>
    </div>

)

}

export default App