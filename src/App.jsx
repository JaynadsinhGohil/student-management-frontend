import './App.css'
import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

// New: moved BASE_URL and API fetch helper outside App so useEffect runs cleanly without ESLint errors
const BASE_URL = 'https://student-management-backend-dp9w.onrender.com'

async function fetchStudentsApi() {
  const response = await axios.get(`${BASE_URL}/students`)
  return response.data
}

function App() {
  const [students, setStudents] = useState([]);
  const [id, setId] = useState('')
  const [name, setName] = useState('')
  const [course, setCourse] = useState('')
  const [isEdit, setIsEdit] = useState(false)
  const [editId, setEditId] = useState('')
  // New: loading state for Render backend cold start
  const [loading, setLoading] = useState(true)

  // Old:
  // const BASE_URL = 'https://student-management-backend-dp9w.onrender.com'

  // New: helper to clear form inputs and exit edit mode after submit/update
  function resetForm() {
    setId('')
    setName('')
    setCourse('')
    setIsEdit(false)
    setEditId('')
  }

  // Old:
  // async function fetchAllStudents() {
  //   const response = await axios.get(`${BASE_URL}/students`)
  //   const result = response.data
  //   setStudents(result)
  // }

  // New: added try/catch/finally for error handling and loading state
  async function fetchAllStudents() {
    try {
      const result = await fetchStudentsApi()
      setStudents(result)
    } catch (error) {
      window.alert(error.response?.data?.detail || 'Failed to fetch students')
    } finally {
      setLoading(false)
    }
  }



  //useEffect(function,arrray)
  // Old:
  // useEffect(() => {
  //   fetchAllStudents()
  // }, [])

  // New: fetch students on first load using fetchStudentsApi()
  useEffect(() => {
    fetchStudentsApi()
      .then((result) => {
        setStudents(result)
      })
      .catch((error) => {
        window.alert(error.response?.data?.detail || 'Failed to fetch students')
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  function saveID(event) {
    setId(event.target.value)
  }

  function saveName(event) {
    setName(event.target.value)
  }

  function saveCourse(event) {
    setCourse(event.target.value)
  }

  // Old:
  // async function submitForm() {
  //   if (isEdit) {
  //     const response = await axios.put(`${BASE_URL}/students/${editId}`, { id: id, name: name, course: course })
  //     await fetchAllStudents()
  //     window.alert(response.data.detail)
  //   }
  //   else {
  //     const response = await axios.post(`${BASE_URL}/students`, { id: id, name: name, course: course })
  //     await fetchAllStudents()
  //     window.alert(response.data.detail)
  //   }
  // }

  // New: added validation, try/catch error alert, and resetForm() after submit/update
  async function submitForm() {
    if (!id || !name.trim() || !course.trim()) {
      window.alert('Please fill all fields')
      return
    }

    try {
      const studentData = { id: id, name: name.trim(), course: course.trim() }
      const response = isEdit
        ? await axios.put(`${BASE_URL}/students/${editId}`, studentData)
        : await axios.post(`${BASE_URL}/students`, studentData)

      await fetchAllStudents()
      resetForm()
      window.alert(response.data.detail)
    } catch (error) {
      window.alert(error.response?.data?.detail || 'Something went wrong')
    }
  }

  function editData(s) {
    setEditId(s.id)
    setId(s.id)
    setName(s.name)
    setCourse(s.course)
    setIsEdit(true)
  }

  // Old:
  // async function deleteData(id) {
  //
  //   const response = await axios.delete(`${BASE_URL}/students/${id}`)
  //   await fetchAllStudents()
  //   window.alert(response.data.detail)
  // }

  // New: added try/catch error alert
  async function deleteData(id) {
    try {
      const response = await axios.delete(`${BASE_URL}/students/${id}`)
      await fetchAllStudents()
      window.alert(response.data.detail)
    } catch (error) {
      window.alert(error.response?.data?.detail || 'Something went wrong')
    }
  }


  return (
    <div className='container'>
      <h1>Student Management System</h1>
      <form className="student-form">
        <input type="number" placeholder="Enter Student ID" onChange={saveID} value={id} />
        <input type="text" placeholder="Enter Student Name" onChange={saveName} value={name} />
        <input type="text" placeholder="Enter Student Course" onChange={saveCourse} value={course} />
        <button type="button" onClick={submitForm}>{isEdit == true ? 'Update' : 'Submit'}</button>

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

          {/* Old:
          {
            students.map((s) => {
              return (
                <tr>
                  <td>{s.id}</td>
                  <td>{s.name}</td>
                  <td>{s.course}</td>
                  <td><button type="button" className='edit-btn' onClick={() => { editData(s) }}>Edit</button></td>
                  <td><button type="button" className='delete-btn' onClick={() => { deleteData(s.id) }}>Delete</button></td>
                </tr>
              )

            })
          }
          */}

          {/* New: added loading message, empty message, and key={s.id} on each row */}
          {
            loading ? (
              <tr>
                <td colSpan="5">Loading students...</td>
              </tr>
            ) : students.length === 0 ? (
              <tr>
                <td colSpan="5">No students found</td>
              </tr>
            ) : (
              students.map((s) => {
                return (
                  <tr key={s.id}>
                    <td>{s.id}</td>
                    <td>{s.name}</td>
                    <td>{s.course}</td>
                    <td><button type="button" className='edit-btn' onClick={() => { editData(s) }}>Edit</button></td>
                    <td><button type="button" className='delete-btn' onClick={() => { deleteData(s.id) }}>Delete</button></td>
                  </tr>
                )

              })
            )
          }
        </tbody>
      </table>
    </div>

  )

}

export default App
