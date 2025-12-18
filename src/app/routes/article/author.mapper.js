const authorMapper = (author, id) => ({
  username: author.username,
  bio: author.bio,
  image: author.image,
  following: id
    ? author?.followedBy.some((followingUser) => followingUser.id === id)
    : false,
});

module.exports = authorMapper;
