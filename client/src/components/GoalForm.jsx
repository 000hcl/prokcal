import { useState, useContext } from 'react'
import goalService from '../services/goals'
import ErrorContext from '../contexts/ErrorContext'
import { useForm, useWatch } from 'react-hook-form'

const today = new Date().toISOString().substring(0,10)

const GoalForm = () => {
  const {
    register,
    setValue,
    handleSubmit,
    control,
    clearErrors,
    formState: { errors },
  } = useForm({
    //consider? shouldUnregister: false
    mode: 'all',
    defaultValues: {
      calories: {
        maxEnabled: false,
        max: '',
        minEnabled: false,
        min: ''
      },
      carbohydrates: {
        maxEnabled: false,
        max: '',
        minEnabled: false,
        min: ''
      },
      protein: {
        maxEnabled: false,
        max: '',
        minEnabled: false,
        min: ''
      },
      fat: {
        maxEnabled: false,
        max: '',
        minEnabled: false,
        min: ''
      },
      fiber: {
        maxEnabled: false,
        max: '',
        minEnabled: false,
        min: ''
      }
    }
  })
  const [name, setName] = useState('')

  const [date, setDate] = useState(today)


  //const [calories, setCalories] = useState({min: '', max: '', minEnabled: false, maxEnabled: false})
  //const [carbohydrates, setCarbohydrates] = useState({min: '', max: '', minEnabled: false, maxEnabled: false})
  //const [protein, setProtein] = useState({min: '', max: '', minEnabled: false, maxEnabled: false})
  //const [fat, setFat] = useState({min: '', max: '', minEnabled: false, maxEnabled: false})
  //const [fiber, setFiber] = useState({min: '', max: '', minEnabled: false, maxEnabled: false})

  const { notifyError } = useContext(ErrorContext)
 
  const calories = useWatch({
    control,
    name: 'calories'
  })

  const carbohydrates = useWatch({
    control,
    name: 'carbohydrates'
  })

  const protein = useWatch({
    control,
    name: 'protein'
  })

  const fat = useWatch({
    control,
    name: 'fat'
  })

  const fiber = useWatch({
    control,
    name: 'fiber'
  })


  const onSubmit = async (event) => {
    event.preventDefault()
    const goal = { name, protein, carbohydrates, calories, fiber, fat, date }


    setName('')
    //setCalories({min: '', max: '', minEnabled: false, maxEnabled: false})
    //setCarbohydrates({min: '', max: '', minEnabled: false, maxEnabled: false})
    //setProtein({min: '', max: '', minEnabled: false, maxEnabled: false})
    //setFat({min: '', max: '', minEnabled: false, maxEnabled: false})
    //setFiber({min: '', max: '', minEnabled: false, maxEnabled: false})
    try {
      const savedGoal = await goalService.create(goal)
      console.log(savedGoal)
    } catch (error) {
      notifyError('Something went wrong')
      console.log(error)
    }

  }

  return (
    <div>
      <h3>Create a new goal</h3>
      <form onSubmit={handleSubmit}>
        <div>
          <label>
            name
            <input type='text' value={name} onChange={({ target }) => setName(target.value)}/>
          </label>
        </div>
        <b>Calories</b>
        <div>
          <div>{errors.calories?.min?.message}</div>
          <label>
            Minimum
            {calories.minEnabled &&
            <input
              type="number"
              {...register('calories.min', {
                valueAsNumber: true,
                min: calories.minEnabled ?
                { value: 0, message: 'Must be a positive number' } :
                undefined,
                required: calories.minEnabled ? 'Minimum is required' : false,
              })}
            /> }
            <button type='button' onClick={() => {setValue('calories.minEnabled', !calories.minEnabled); clearErrors('calories.min');}}>{calories.minEnabled ? 'Do not track' : 'Track'}</button>

          </label>
        </div>
        <div>
          <div>{errors.calories?.max?.message}</div>
          <label>
            Maximum
            {calories.maxEnabled &&
            <input
              type="number"
              {...register('calories.max', {
                valueAsNumber: true,
                min: calories.maxEnabled ?
                { value: 0, message: 'Must be a positive number' } :
                undefined,
                required: calories.maxEnabled ? 'Maximum is required' : false,
              })}
            /> }
            <button type='button' onClick={() => {setValue('calories.maxEnabled', !calories.maxEnabled); clearErrors('calories.max');}}>{calories.maxEnabled ? 'Do not track' : 'Track'}</button>

          </label>
        </div>
        <b>Carbohydrates</b>
        <div>
          <div>{errors.carbohydrates?.min?.message}</div>
          <label>
            Minimum
            {carbohydrates.minEnabled &&
            <input
              type="number"
              {...register('carbohydrates.min', {
                valueAsNumber: true,
                min: carbohydrates.minEnabled ?
                { value: 0, message: 'Must be a positive number' } :
                undefined,
                required: carbohydrates.minEnabled ? 'Minimum is required' : false,
              })}
            /> }
            <button type='button' onClick={() => {setValue('carbohydrates.minEnabled', !carbohydrates.minEnabled); clearErrors('carbohydrates.min');}}>{carbohydrates.minEnabled ? 'Do not track' : 'Track'}</button>

          </label>
        </div>
        <div>
          <div>{errors.carbohydrates?.max?.message}</div>
          <label>
            Maximum
            {carbohydrates.maxEnabled &&
            <input
              type="number"
              {...register('carbohydrates.max', {
                valueAsNumber: true,
                min: carbohydrates.maxEnabled ?
                { value: 0, message: 'Must be a positive number' } :
                undefined,
                required: carbohydrates.maxEnabled ? 'Maximum is required' : false,
              })}
            /> }
            <button type='button' onClick={() => {setValue('carbohydrates.maxEnabled', !carbohydrates.maxEnabled); clearErrors('carbohydrates.max');}}>{carbohydrates.maxEnabled ? 'Do not track' : 'Track'}</button>

          </label>
        </div>
        <b>Protein</b>
        <div>
          <div>{errors.protein?.min?.message}</div>
          <label>
            Minimum
            {protein.minEnabled &&
            <input
              type="number"
              {...register('protein.min', {
                valueAsNumber: true,
                min: protein.minEnabled ?
                { value: 0, message: 'Must be a positive number' } :
                undefined,
                required: protein.minEnabled ? 'Minimum is required' : false,
              })}
            /> }
            <button type='button' onClick={() => {setValue('protein.minEnabled', !protein.minEnabled); clearErrors('protein.min');}}>{protein.minEnabled ? 'Do not track' : 'Track'}</button>

          </label>
        </div>
        <div>
          <div>{errors.protein?.max?.message}</div>
          <label>
            Maximum
            {protein.maxEnabled &&
            <input
              type="number"
              {...register('protein.max', {
                valueAsNumber: true,
                min: protein.maxEnabled ?
                { value: 0, message: 'Must be a positive number' } :
                undefined,
                required: protein.maxEnabled ? 'Maximum is required' : false,
              })}
            /> }
            <button type='button' onClick={() => {setValue('protein.maxEnabled', !protein.maxEnabled); clearErrors('protein.max');}}>{protein.maxEnabled ? 'Do not track' : 'Track'}</button>

          </label>
        </div>
        <b>Fat</b>
        <div>
          <div>{errors.fat?.min?.message}</div>
          <label>
            Minimum
            {fat.minEnabled &&
            <input
              type="number"
              {...register('fat.min', {
                valueAsNumber: true,
                min: fat.minEnabled ?
                { value: 0, message: 'Must be a positive number' } :
                undefined,
                required: fat.minEnabled ? 'Minimum is required' : false,
              })}
            /> }
            <button type='button' onClick={() => {setValue('fat.minEnabled', !fat.minEnabled); clearErrors('fat.min');}}>{fat.minEnabled ? 'Do not track' : 'Track'}</button>

          </label>
        </div>
        <div>
          <div>{errors.fat?.max?.message}</div>
          <label>
            Maximum
            {fat.maxEnabled &&
            <input
              type="number"
              {...register('fat.max', {
                valueAsNumber: true,
                min: fat.maxEnabled ?
                { value: 0, message: 'Must be a positive number' } :
                undefined,
                required: fat.maxEnabled ? 'Maximum is required' : false,
              })}
            /> }
            <button type='button' onClick={() => {setValue('fat.maxEnabled', !fat.maxEnabled); clearErrors('fat.max');}}>{fat.maxEnabled ? 'Do not track' : 'Track'}</button>

          </label>
        </div>
        <b>Fiber</b>
        <div>
          <div>{errors.fiber?.min?.message}</div>
          <label>
            Minimum
            {fiber.minEnabled &&
            <input
              type="number"
              {...register('fiber.min', {
                valueAsNumber: true,
                min: fiber.minEnabled ?
                { value: 0, message: 'Must be a positive number' } :
                undefined,
                required: fiber.minEnabled ? 'Minimum is required' : false,
              })}
            /> }
            <button type='button' onClick={() => {setValue('fiber.minEnabled', !fiber.minEnabled); clearErrors('fiber.min');}}>{fiber.minEnabled ? 'Do not track' : 'Track'}</button>

          </label>
        </div>
        <div>
          <div>{errors.fiber?.max?.message}</div>
          <label>
            Maximum
            
            {fiber.maxEnabled &&
            <input
              type="number"
              {...register('fiber.max', {
                valueAsNumber: true,
                min: fiber.maxEnabled ?
                { value: 0, message: 'Must be a positive number' } :
                undefined,
                required: fiber.maxEnabled ? 'Maximum is required' : false,
              })}
            /> }
            <button type='button' onClick={() => {setValue('fiber.maxEnabled', !fiber.maxEnabled); clearErrors('fiber.max');}}>{fiber.maxEnabled ? 'Do not track' : 'Track'}</button>

          </label>
        </div>
        <div>
          <label>
            Start date:
            <input type='date' value={date} onChange={({ target }) => setDate(target.value)}/>
          </label>
        </div>
        <button type='submit'>Create Goal</button>
      </form>
    </div>
  )
}

export default GoalForm