
import express from 'express'
import fs from 'fs'
import morgan from 'morgan'

const app = express()

const port =  6004
const students = JSON.parse(fs.readFileSync('./students.json', 'utf-8'))
app.use(express.json())
app.use(morgan('dev'))



const getAllStudents= (req,res) => {
   try{
    res.status(200).json({
        'status': 'success',
        'data' : {
            'students' : students
        }

    })
   } catch(err){
    
        console.log("request unsuccessful")
        res.status(404).json({
            'status' : 'failed'
            
        })
    }
}

const addStudent = (req,res) => {
    const id = students[students.length - 1].ID + 1
    const NewStudent = Object.assign({ID :id}, req.body)
    students.push(NewStudent)
    fs.writeFile( './students.json', JSON.stringify(students), (err) => {

    

    console.log("new student added")
    res.status(201).json({
        'status' : 'created',
        data : { 
            student : NewStudent

        }

    })
})
}
 

const removeStudent = (req,res) => {
       const nID = req.params.id * 1
       const findID = students.find(student => student.ID === nID)
       if(!findID){
       
       return res.status(404).json({
        status: 'fail',
        message: 'No student with this Id is found'
       }

       )

       }
       
       const removedStudent = students.indexOf(findID)
       students.splice(removedStudent, 1)
       fs.writeFile( './students.json', JSON.stringify(students), (err) => {
       res.status(204).json({
        'status' : 'success',
        'data' : {student : null
        }
       
    })
    }
    )
}

const update = (req,res) => {
  const newID = req.params.id * 1
  const findID = students.find(student => student.ID === newID)
   if(!findID){
       
       return res.status(404).json({
        status: 'fail',
        message: 'No student with this Id is found'
       }

       )

       }


 const upd =  Object.assign(findID, req.body)
   fs.writeFile( './students.json', JSON.stringify(students), (err) => {
       res.status(200).json({
        'status' : 'success',
        'data' : {student : upd
        }
       
    })
    }
    )

}





app.get('/', getAllStudents) 
app.post('/', addStudent) 
app.delete('/:id', removeStudent)
app.patch('/:id', update)


app.listen(port, () => {
    console.log(`server has started at port number ${port}`)
})