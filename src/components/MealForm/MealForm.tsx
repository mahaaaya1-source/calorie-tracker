import React, { useEffect, useState } from 'react';
import type { ApiMeal, MealTime } from '../../types';
import ButtonSpinner from '../Spinner/ButtonSpinner';

interface Props {
  onSubmit: (meal: ApiMeal) => Promise<void>;
  existingMeal?: ApiMeal;
  isEdit?: boolean;
  isLoading?: boolean;
}

const mealTimes: MealTime[] = ['Breakfast', 'Snack', 'Lunch', 'Dinner'];

const getToday = () => {
  const d = new Date();
  const yyyy = String(d.getFullYear());
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const initialState: ApiMeal = {
  time: 'Breakfast',
  description: '',
  calories: 0,
  date: getToday(),
};

const MealForm: React.FC<Props> = ({
  onSubmit,
  existingMeal = initialState,
  isEdit = false,
  isLoading = false,
}) => {
  const [meal, setMeal] = useState<ApiMeal>(existingMeal);

  useEffect(() => {
    setMeal(existingMeal);
  }, [existingMeal]);

  const onFieldChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    setMeal((prev) => ({
      ...prev,
      [name]: name === 'calories' ? Number(value) : value,
    }));
  };

  const onFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmed = meal.description.trim();
    if (!trimmed) return;

    await onSubmit({
      ...meal,
      description: trimmed,
      calories: Number.isFinite(meal.calories) ? meal.calories : 0,
    });
  };

  return (
    <form onSubmit={onFormSubmit} className="card p-3">
      <h5 className="mb-3">{isEdit ? 'Edit meal' : 'Add new meal'}</h5>

      <div className="mb-3">
        <label className="form-label">Meal time</label>
        <select name="time" className="form-select" value={meal.time} onChange={onFieldChange}>
          {mealTimes.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label className="form-label">Date</label>
        <input type="date" name="date" className="form-control" value={meal.date} onChange={onFieldChange} />
      </div>

      <div className="mb-3">
        <label className="form-label">Meal description</label>
        <input
          name="description"
          className="form-control"
          value={meal.description}
          onChange={onFieldChange}
          placeholder="e.g. Eggs, toast"
        />
      </div>

      <div className="mb-3">
        <label className="form-label">Calories (kcal)</label>
        <input
          type="number"
          name="calories"
          className="form-control"
          value={meal.calories}
          onChange={onFieldChange}
          min={0}
        />
      </div>

      <button type="submit" className="btn btn-primary" disabled={isLoading}>
        {isLoading && <ButtonSpinner />}
        {isEdit ? 'Save' : 'Create'}
      </button>
    </form>
  );
};

export default MealForm;
