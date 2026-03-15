const router = require('express').Router()
const { Session } = require('../models')
const middleware = require('../util/middleware')

router.delete('/', middleware.findUserSession, async (req, res) => {
  if (!req.user) return res.status(401).json({ error: 'No user found' })
  await Session.destroy({ where: { userId: req.user.id } })
  res.status(200).json({ message: 'Successfully logged out!' })
})

router.use(middleware.errorHandler)

module.exports = router
