const Post = require('../models/Post');

//CRUD

// POST /createPost
const createPost = async (req, res) => {
  try {
    const { title, content, authorId } = req.body;
    const newPost = new Post({
      title,
      content,
      authorId
    });
    const savedPost = await newPost.save();
    res.status(201).json({
      mensaje: 'Post creado exitosamente',
      postId: savedPost._id
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al crear el post',
      error: error.message
    });
  }
};

//GET  /listPosts
const listPost = async (req, res) => {
  try {
    const posts = await Post.find();
    res.status(200).json({
      posts
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al obtener los posts',
      error: error.message
    });
  }
};

// PUT /editPost
const editPost = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, content, authorId } = req.body;
    await Post.findByIdAndUpdate(id, {
      title,
      content,
      authorId
    });
    res.status(200).json({
      mensaje: 'Post actualizado exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al actualizar el post',
      error: error.message
    });
  }
};

// DELETE /deletePost
const deletePost = async (req, res) => {
  try {
    const { id } = req.params;
    await Post.findByIdAndDelete(id);
    res.status(200).json({
      mensaje: 'Post eliminado exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      mensaje: 'Error al eliminar el post',
      error: error.message
    });
  }
};

module.exports = {
  createPost,
  listPost,
  editPost,
  deletePost
};