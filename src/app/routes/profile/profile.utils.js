const profileMapper = (user, id) => ({
  username: user.username,
  bio: user.bio,
  image: user.image,
  following: id
    ? user?.followedBy.some((followingUser) => followingUser.id === id)
    : false,
});

module.exports = profileMapper;
