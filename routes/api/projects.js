//This is the projects API router module 
//import express and create a router object

const express = require("express");
const router = express.Router();
const Project = require("../../models/project"); //from models 

//Define routes 
//GET /api/projects/ - Retrieve all projects back to the DB
//show and unfiltered list of projects

//Not hardcoded 
router.get("/", (req, res, next) => {
  // let projects = await Project.find();
  // for now, just enter success
    // res.json('success');
    // Show an unfiltered list of Projects
    Project.find((err, projects) => {
      if (err) {
          console.log(err);
      }
      else {
          res.status(200).json(projects);
      }
  })
});

//POST /api/projects/ > add the provided object in the request body to the DB
router.post('/', (req, res, next) => {
  //For POST Testing 
  // console.log(req.body);
  // res.status(200).json(req.body);

  //validate required fields 
  if (!req.body.name) {
    res.status(400).json({ 'ValidationError': 'Name is a required field' });
}
else if (!req.body.course) {
    res.status(400).json({ 'ValidationError': 'Course is a required field' });
}
else {
    //valid project
    Project.create({
        name: req.body.name,
        dueDate: req.body.dueDate,
        course: req.body.course
    }, (err, newProject) => {
        // implement error handling logic
        if (err) {
            console.log(err);
            res.status(500).json({ 'ErrorMessage': 'Server threw an exception' });
        }
        else {
            res.status(200).json(newProject);
        }
    });
}
});

//PUT /api/projects/:id > update the project with the given id using the object in the request body
router.put('/:_id', (req, res, next) => {
  // Validate required fields
  if (!req.body.name) {
      res.status(400).json({ ValidationError: 'Name is a required field' });
      // res.json({ 'ValidationError': 'Name is a required field' }).status(400);
  }
  else if (!req.body.course) {
      res.status(400).json({ ValidationError: 'Course is a required field' });
      // res.json({ 'ValidationError': 'Course is a required field' }).status(400);
  }
  else {
      Project.findOneAndUpdate(
          { _id: req.params._id }, // filter query
          { //updated info
              name: req.body.name,
              dueDate: req.body.dueDate,
              course: req.body.course,
              status: req.body.status
          }, // update document
          (err, updatedProject) => { // callback function
              if (err) {
                  console.log(err);
                  res.status(500).json({ 'ErrorMessage': 'Server threw an exception' });
              }
              else {
                  res.status(200).json(updatedProject);
              }
          } // update callback 
      );
  }
});

// DELETE /api/projects/:_id
// DELETE /projects/:_id
router.delete('/:_id', (req, res, next) => {
  Project.remove({ _id: req.params._id }, 
    (err) => {
      if (err) {
          console.log(err);
          res.status(500).json({ 'ErrorMessage': 'Server threw an exception' });
      }
      else {
          res.status(200).json({ 'success': 'true' });
      }
  });
});

//Export the router object 
module.exports = router;


//FOR HARD CODED - on browser search localhost:3000/api/projects
//  router.get("/", (req, res, next) => {
//    let projects = [
//     {id: 1, name: "Project 1", description: "Description 1"},
//     {id: 2, name: "Project 2", description: "Description 2"}
//   ];
//    res.status(200).json(projects);
//  });
