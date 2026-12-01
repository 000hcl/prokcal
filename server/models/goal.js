const mongoose = require('mongoose')

const goalSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Goal must have a name']
  },
  protein: {
    min: {
      type: Number,
      cast: '{VALUE} is not a number',
      min: [0, 'Protein minimum value cannot be negative.']
    },
    max: {
      type: Number,
      cast: '{VALUE} is not a number',
      min: [0, 'Protein maximum value cannot be negative.']
    },
    minEnabled: {
      type: Boolean,
      required: [true, 'Minimum must be enabled or disabled.'],
      cast: '{VALUE} must be true or false.'
    },
    maxEnabled: {
      type: Boolean,
      required: [true, 'Maximum must be enabled or disabled.'],
      cast: '{VALUE} must be true or false.'
    }
  },
  carbohydrates: {
    min: {
      type: Number,
      cast: '{VALUE} is not a number',
      min: [0, 'Carbohydrates minimum value cannot be negative.']
    },
    max: {
      type: Number,
      cast: '{VALUE} is not a number',
      min: [0, 'Carbohydrates maximum value cannot be negative.']
    },
    minEnabled: {
      type: Boolean,
      required: [true, 'Minimum must be enabled or disabled.'],
      cast: '{VALUE} must be true or false.'
    },
    maxEnabled: {
      type: Boolean,
      required: [true, 'Maximum must be enabled or disabled.'],
      cast: '{VALUE} must be true or false.'
    }
  },
  calories: {
    min: {
      type: Number,
      cast: '{VALUE} is not a number',
      min: [0, 'Calories minimum value cannot be negative.']
    },
    max: {
      type: Number,
      cast: '{VALUE} is not a number',
      min: [0, 'Calories maximum value cannot be negative.']
    },
    minEnabled: {
      type: Boolean,
      required: [true, 'Minimum must be enabled or disabled.'],
      cast: '{VALUE} must be true or false.'
    },
    maxEnabled: {
      type: Boolean,
      required: [true, 'Maximum must be enabled or disabled.'],
      cast: '{VALUE} must be true or false.'
    }
  },
  fiber: {
    min: {
      type: Number,
      cast: '{VALUE} is not a number',
      min: [0, 'Fiber minimum value cannot be negative.']
    },
    max: {
      type: Number,
      cast: '{VALUE} is not a number',
      min: [0, 'Fiber maximum value cannot be negative.']
    },
    minEnabled: {
      type: Boolean,
      required: [true, 'Minimum must be enabled or disabled.'],
      cast: '{VALUE} must be true or false.'
    },
    maxEnabled: {
      type: Boolean,
      required: [true, 'Maximum must be enabled or disabled.'],
      cast: '{VALUE} must be true or false.'
    }
  },
  fat: {
    min: {
      type: Number,
      cast: '{VALUE} is not a number',
      min: [0, 'Fat minimum value cannot be negative.']
    },
    max: {
      type: Number,
      cast: '{VALUE} is not a number',
      min: [0, 'Fat maximum value cannot be negative.']
    },
    minEnabled: {
      type: Boolean,
      required: [true, 'Minimum must be enabled or disabled.'],
      cast: '{VALUE} must be true or false.'
    },
    maxEnabled: {
      type: Boolean,
      required: [true, 'Maximum must be enabled or disabled.'],
      cast: '{VALUE} must be true or false.'
    }
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  date: {
    type: Date,
    required: [true, 'Goal must have a date.'],
    cast:'{VALUE} is not a valid date.'
  }

})

goalSchema.set('toJSON', {
  transform: (document, returnedObject) => {
    returnedObject.id = returnedObject._id.toString()
    delete returnedObject._id
    delete returnedObject.__v
  }
})

module.exports = mongoose.model('Goal', goalSchema)