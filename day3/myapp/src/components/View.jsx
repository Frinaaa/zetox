import { Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material'
import axios, { Axios } from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const View = () => {
    var [emp, setemp] = useState([])
    var navigate = useNavigate()
    axios.get("http://localhost:3004/view")
        .then((res) => {
            setemp(res.data)
        })

    const Delete = (id) => {
        console.log(id)
        axios.delete("http://localhost:3004/remove/" + id)
            .then((res) => {
                alert(res.data)

            }
            )
    }
    const Update = (value) => {
        navigate('/Add', {
            state: { value }
        })
    }



    return (
        <div>

            <h2>View details</h2>
            <TableContainer component={Paper}>
                <Table border="2">
                    <TableHead>
                        <TableRow>
                            <TableCell>Name</TableCell>
                            <TableCell>Age</TableCell>
                            <TableCell>Dept</TableCell>
                            <TableCell>Salary</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {
                            emp.map((value) => {
                                return (

                                    <TableRow>

                                        <TableCell>{value.Name} </TableCell>
                                        <TableCell>{value.Age}</TableCell>
                                        <TableCell>{value.Dept}</TableCell>
                                        <TableCell>{value.Sal}</TableCell>
                                        <Button sx={{ background: '#B55E4C' }} variant='contained' onClick={() => { Delete(value._id) }}>Delete</Button> &nbsp;&nbsp;
                                        <Button sx={{ background: '#B55E4C' }} variant='contained' onClick={() => { Update(value) }}>Update</Button>
                                    </TableRow>)
                            }
                            )
                        }
                    </TableBody>

                </Table>
            </TableContainer>

        </div>
    )
}

export default View