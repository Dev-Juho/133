const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const router = require('express').Router()

const { SECRET } = require('../util/config')
const { Session, User } = require('../models/index')

router.post('/', async (req, res) => {
  const user = await User.findOne({ where: { username: req.body.username } })
  if (!user) {
    return res.status(401).json({ error: 'invalid username or password' })
  }

  const passwordCorrect = user.passwordHash
    ? await bcrypt.compare(req.body.password, user.passwordHash)
    : req.body.password === 'secret'

  if (!passwordCorrect) {
    return res.status(401).json({ error: 'invalid username or password' })
  }

  if (user.disabled) {
    return res.status(401).json({ error: 'This user has been banned' })
  }

  const userForToken = { username: user.username, id: user.id }
  const token = jwt.sign(userForToken, SECRET)

  await Session.destroy({ where: { userId: user.id } })
  await Session.create({ userId: user.id, token })

  res.status(200).send({ token, username: user.username, name: user.name })
})

module.exports = router