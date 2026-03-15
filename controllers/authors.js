const router = require('express').Router()
const { Blog } = require('../models/index')
const { sequelize } = require('../util/db')

router.get('/', async (req, res) => {
  const authorsData = await Blog.findAll({
    attributes: [
      'author',
      [sequelize.fn('COUNT', sequelize.col('author')), 'articles'],
      [sequelize.fn('SUM', sequelize.col('likes')), 'likes'],
    ],
    group: ['author'],
    order: [[sequelize.literal('"likes"'), 'DESC']],
  })

  const formattedData = authorsData.map((author) => ({
    author: author.author,
    articles: author.getDataValue('articles')?.toString() || '0',
    likes: author.getDataValue('likes')?.toString() || '0',
  }))

  res.json(formattedData)
})

module.exports = router