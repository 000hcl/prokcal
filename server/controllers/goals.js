const goalsRouter = require('express').Router()
const Goal = require('../models/goal')
const middleware = require('../utils/middleware')

goalsRouter.get('/', async (request, response) => {
  const goals = await Goal.find({}).populate('user', { username: 1 })
  response.json(goals)
})

goalsRouter.post('/', middleware.userExtractor, async (request, response) => {
  const user = request.user
  if (!user) {
    return response.status(401).json({ error: 'Not logged in'})
  }
  try {
    const goal = new Goal({
      ...request.body, user: user._id
    })

    const savedGoal = await goal.save()
    response.status(201).json(savedGoal)
  } catch (error) {
    response.status(400).json({'error': error})
  }

})

module.exports = goalsRouter