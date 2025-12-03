import { Button, TextField, Typography } from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const AddForm = ({props}) => {
  var [students, setStudents] = useState({
    sname:"",age:"",rollno:"",dep:""
  });
  var location = useLocation()
  console.log("loc",location.state)
  var navigate = useNavigate();
 useEffect(() => {
    if (location.state !== null) {
      setStudents({
        ...students,
        sname: location.state.val.sname,
        age: location.state.val.age,
        rollno: location.state.val.rollno,
        dep: location.state.val.dep,
       
      });
    } else {
      console.log("state", location.state);
    }
  }, []);
  const inputHandler = (e) => {
    setStudents({ ...students, [e.target.name]: e.target.value });
    console.log(students);
  };
  const submitHandler = () => {
    // axios.post("url").then((res)=>{}).catch((err)=>{})
   if(location.state !== null){

  
      axios
   .put(`http://localhost:3000/${location.state.val._id}`,students)
   .then((res)=>{
    alert(res.data)
    navigate('/')
   })
   .catch((err)=>{
    console.log(err)
   })
  }else{
     axios
      .post("http://localhost:3000/",students)
      .then((res) => {
        console.log(res);
        alert(res.data)
        navigate('/')
      })
      .catch((err) => {
        console.log(err);
      });
  }
}
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <Typography variant="h3">Student Form</Typography>
      <br />
      <TextField
        variant="outlined"
        label="Name"
        name="sname"
        value={students.sname}
        onChange={inputHandler}
      />
      <br />
      <br />
      <TextField
        variant="outlined"
        label="Roll No"
        name="rollno"
         value={students.rollno}
        onChange={inputHandler}
      />
      <br />
      <br />
      <TextField
        variant="outlined"
        label="Age"
        name="age"
         value={students.age}
        onChange={inputHandler}
      />
      <br />
      <br />
      <TextField
        variant="outlined"
        label="Department"
        name="dep"
         value={students.dep}
        onChange={inputHandler}
      />
      <br />
      <br />
      <Button variant="contained" onClick={submitHandler}>
        Submit
      </Button>
    </div>
  );
};

export default AddForm;

