const prisma = require('../../../../prisma/prisma-client');
const profileMapper = require('./profile.utils');
const HttpException = require('../../models/http-exception.model');

const getProfile = async (usernamePayload, id) => {
  const profile = await prisma.user.findUnique({
    where: {
      username: usernamePayload,
    },
    include: {
      followedBy: true,
    },
  });

  if (!profile) {
    throw new HttpException(404, {});
  }

  return profileMapper(profile, id);
};

const followUser = async (usernamePayload, id) => {
  const profile = await prisma.user.update({
    where: {
      username: usernamePayload,
    },
    data: {
      followedBy: {
        connect: {
          id,
        },
      },
    },
    include: {
      followedBy: true,
    },
  });

  return profileMapper(profile, id);
};

const unfollowUser = async (usernamePayload, id) => {
  const profile = await prisma.user.update({
    where: {
      username: usernamePayload,
    },
    data: {
      followedBy: {
        disconnect: {
          id,
        },
      },
    },
    include: {
      followedBy: true,
    },
  });

  return profileMapper(profile, id);
};

module.exports = {
  getProfile,
  followUser,
  unfollowUser,
};
