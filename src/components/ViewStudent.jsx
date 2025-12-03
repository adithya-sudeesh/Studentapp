import {
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ViewStudent = () => {
  var [student, setStudent] = useState([]);
  var navigate = useNavigate()
  useEffect(() => {
    axios
      .get("http://localhost:3000/")
      .then((res) => {
        console.log(res);
        setStudent(res.data);
      })
      .catch((err) => {
        console.log(err);
      });
  }, []);
  const delStu = (id) => {
    console.log(id);
    axios
      .delete(`http://localhost:3000/${id}`)
      .then((res) => {
        alert(res.data);
        window.location.reload();
      })
      .catch((err) => {
        console.log(err);
      });
  };
  const updateStu =(val)=>{
    console.log(val)
    navigate('/a',{state:{val}})
  }
  return (
    <div style={{ textAlign: "center", marginTop: "100px", padding: "5%" }}>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Name</TableCell>
              <TableCell>Roll No</TableCell>
              <TableCell>Age</TableCell>
              <TableCell>Department</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {student.map((val, i) => {
              return (
                <TableRow key={i}>
                  <TableCell>{val.sname}</TableCell>
                  <TableCell>{val.rollno}</TableCell>
                  <TableCell>{val.age}</TableCell>
                  <TableCell>{val.dep}</TableCell>
                  <TableCell>
                    <Button
                      variant="contained"
                      color="error"
                      onClick={() => {
                        delStu(val._id);
                      }}
                    >
                      Delete
                    </Button>
                    <Button variant="contained" color="success"
                    onClick={()=>{updateStu(val)}}
                    >
                        Update
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default ViewStudent;
