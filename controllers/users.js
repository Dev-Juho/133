const bcrypt = require('bcrypt')
const router = require('express').Router()

const { User, Blog } = require('../models')

router.get('/', async (req, res) => {
  const users = await User.findAll({
    include: { model: Blog },
    attributes: { exclude: ['passwordHash'] },
  })
  res.json(users)
})

router.get('/:id', async (req, res) => {
  const where = req.query.read ? { readingState: req.query.read } : {}
  const user = await User.findByPk(req.params.id, {
    attributes: { exclude: ['passwordHash'] },
    include: [
      { model: Blog, attributes: { exclude: ['userId'] } },
      {
        model: Blog,
        as: 'readings',
        attributes: { exclude: ['userId'] },
        through: {
          as: 'reading_list_full',
          attributes: ['readingState'],
          where,
        },
      },
    ],
  })
  if (user) res.json(user)
  else res.status(404).end()
})

router.post('/', async (req, res) => {
  const { password, ...rest } = req.body
  const userData = { ...rest }
  if (password) {
    userData.passwordHash = await bcrypt.hash(password, 10)
  }
  const user = await User.create(userData)
  const { passwordHash: _, ...userJson } = user.toJSON()
  res.json(userJson)
})

router.put('/:username', async (req, res) => {
  const user = await User.findOne({ where: { username: req.params.username } })
  if (!user) return res.status(404).json({ error: 'User not found' })
  user.username = req.body.username
  await user.save()
  const { passwordHash: _, ...userJson } = user.toJSON()
  res.json(userJson)
})

router.use(require('../util/middleware').errorHandler)

module.exports = router
