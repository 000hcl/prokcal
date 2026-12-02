const mongoose = require('mongoose')

const presetSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  foods: [
    {
      food: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Food'
      },
      defaultAmount: {
        type: Number,
        default: 0,
        min: [0, 'Default amount cannot be negative.'],
        cast: '{VALUE} is not a number'
      }
    }
  ],
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  private: {
    type: Boolean,
    required: [true, 'Privacy setting is required'],
    default: true,
    cast: 'Private can only be true or false.'
  }

})

presetSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

module.exports = mongoose.model('Preset', presetSchema)