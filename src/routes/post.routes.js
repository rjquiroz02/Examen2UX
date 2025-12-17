const express = require('express');
const router = express.Router();
const {
  createPost,
  listPost,
  editPost,
  deletePost
} = require('../controllers/post.controller');

router.post('/createPost', createPost); //post
router.get('/listPost', listPost); //get
router.put('/editPost/:id', editPost); //put
router.delete('/deletePost/:id', deletePost); //delete
module.exports = router