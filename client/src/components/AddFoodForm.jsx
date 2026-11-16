import { useContext } from 'react'
import ErrorContext from '../contexts/ErrorContext'
import { useForm, useWatch } from 'react-hook-form'

const AddFoodForm = ({ handleNewFood, isPreset=false, defaultUnit, setDefaultUnit }) => {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    mode: 'all',
    defaultValues: {
      unit: 'g',
      isPrivate: true,
      defaultUnit: defaultUnit
    }
  })

  const { notifyError } = useContext(ErrorContext)

  const onSubmit = async (data) => {
    const newFood = {
      name: data.name,
      calories: data.calories,
      carbohydrates: data.carbs,
      protein: data.protein,
      fat: data.fat,
      fiber: data.fiber,
      private: data.isPrivate,
      unit: data.unit
    }

    try {
      await handleNewFood(newFood)
      if (isPreset) {
        setDefaultUnit(data.defaultUnit)
      }
      reset()
    } catch (error) {
      notifyError('Something went wrong')
      console.log(error)
    }
  }
  const unit = useWatch({
    control,
    name: 'unit',
  })

  return (
    <div>
      <h3>Add a new food</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>
            name
            <div>{errors.name?.message}</div>
            <input
              {...register('name', {
                required: 'Name is required',
              })}
            />
          </label>
        </div>
        <div>
        <label>
          kcal per 100 {unit}
          <div>{errors.calories?.message}</div>
          <input type='number'
            {...register('calories', {
              required: 'Calories is required',
              valueAsNumber: true,
              min: { value: 0, message: 'Must be a positive number' },
            })}
          />
        </label>
        </div>
        <div>
        <label>
          carbohydrates per 100 {unit}
          <div>{errors.carbs?.message}</div>
          <input type='number'
            {...register('carbs', {
              required: 'Carbohydrates is required',
              valueAsNumber: true,
              min: { value: 0, message: 'Must be a positive number' },
            })}
          />
        </label>
        </div>
        <div>
        <label>
          protein per 100 {unit}
          <div>{errors.protein?.message}</div>
          <input type='number'
            {...register('protein', {
              required: 'Protein is required',
              valueAsNumber: true,
              min: { value: 0, message: 'Must be a positive number' },
            })}
          />
        </label>
        </div>
        <div>
        <label>
          fat per 100 {unit}
          <div>{errors.fat?.message}</div>
          <input type='number'
            {...register('fat', {
              required: 'Fat is required',
              valueAsNumber: true,
              min: { value: 0, message: 'Must be a positive number' },
            })}
          />
        </label>
        </div>
        <div>
        <label>
          fiber per 100 {unit}
          <div>{errors.fiber?.message}</div>
          <input type='number'
            {...register('fiber', {
              required: 'Fiber is required',
              valueAsNumber: true,
              min: { value: 0, message: 'Must be a positive number' },
            })}
          />
        </label>
        </div>
        <div>
          <label>
            private
            <input
            {...register('isPrivate')} type='checkbox'
            />
          </label>
        </div>
        <div>
          Using unit:
        </div>
        <div>
          <label>
            per 100 g
            <input {...register('unit')} type='radio' value='g' />
          </label>
        </div>
        <div>
          <label>
            per 100 ml
            <input {...register('unit')} type='radio' value='ml' />
          </label>
        </div>
        {isPreset &&
        <div>
          <label>
            default {unit}
            <div>{errors.defaultUnit?.message}</div>
            <input type='number' {...register('defaultUnit', {
              valueAsNumber: true,
              min: { value: 0, message: 'Must be a positive number' },
            })}/>
          </label>
        </div>}
        <button type='submit'>Submit</button>
      </form>
    </div>
  )

}

export default AddFoodForm