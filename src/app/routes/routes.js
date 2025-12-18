const { Router } = require('express');
const tagsController = require('./tag/tag.controller');
const articlesController = require('./article/article.controller');
const authController = require('./auth/auth.controller');
const profileController = require('./profile/profile.controller');

const api = Router()
  .use(tagsController)
  .use(articlesController)
  .use(profileController)
  .use(authController);

module.exports = Router().use('/api', api);
