const mongoose = require('mongoose');
const postschema = new mongoose.Schema(
    {
    title: { //titulo
      type: String,
      required: true,
      trim: true
    },
    content: { //contenido
      type: String,
      required: true
    },
    authorId: { //idautor
      type: String,
      required: true
    }
  },
  {
    timestamps: true //para create y update
  }
);
module.exports = mongoose.model('Post', postschema);