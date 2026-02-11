// GET all posts
const getAllPosts = (req, res) => {
  const posts = [
    { id: 1, title: 'Post 1' },
    { id: 2, title: 'Post 2' }
  ];

  res.status(200).json({
    success: true,
    data: posts
  });
};


// GET post by id
const getPostById = (req, res) => {
  const post = {
    id: req.params.id,
    title: `Post ${req.params.id}`
  };

  res.status(200).json({
    success: true,
    data: post
  });
};

module.exports = {
  getAllPosts,
  getPostById
};
