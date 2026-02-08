import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../api/axios';
import Spinner from '../../components/Spinner/Spinner';
import type { ApiMealsList, Meal } from '../../types';

const getToday = () => {
  const d = new Date();
  const yyyy = String(d.getFullYear());
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const Meals: React.FC = () => {
  const [meals, setMeals] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const [selectedDate, setSelectedDate] = useState(getToday());

  const fetchMeals = useCallback(async () => {
    try {
      setLoading(true);

      const res = await api.get<ApiMealsList | null>('/meals.json');
      const data = res.data;

      if (!data) {
        setMeals([]);
        return;
      }

      const newMeals: Meal[] = Object.keys(data).map((id) => ({
        ...data[id],
        id,
      }));

      newMeals.sort((a, b) => b.date.localeCompare(a.date));
      setMeals(newMeals);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchMeals();
  }, [fetchMeals]);

  const onDelete = async (id: string) => {
    try {
      setDeletingId(id);
      await api.delete('/meals/' + id + '.json');
      await fetchMeals();
    } finally {
      setDeletingId(null);
    }
  };

  const filteredMeals = useMemo(() => meals.filter((m) => m.date === selectedDate), [meals, selectedDate]);

  const totalCalories = useMemo(
    () => filteredMeals.reduce((sum, m) => sum + m.calories, 0),
    [filteredMeals]
  );

  return (
    <div className="row">
      <div className="col">
        <div className="d-flex align-items-center justify-content-between mb-3">
          <h4 className="mb-0">Calorie tracker</h4>
          <Link to="/meals/new" className="btn btn-success">
            Add new meal
          </Link>
        </div>

        <div className="card p-3 mb-3">
          <div className="d-flex flex-wrap gap-3 align-items-center justify-content-between">
            <div className="fw-bold">Total calories: {totalCalories} kcal</div>

            <div className="d-flex align-items-center gap-2">
              <label className="form-label mb-0">Date</label>
              <input
                type="date"
                className="form-control"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                style={{ maxWidth: 200 }}
              />
            </div>
          </div>
        </div>

        {loading ? (
          <Spinner />
        ) : filteredMeals.length === 0 ? (
          <div className="alert alert-secondary">No meals for this date.</div>
        ) : (
          <div className="list-group">
            {filteredMeals.map((meal) => (
              <div key={meal.id} className="list-group-item">
                <div className="d-flex justify-content-between align-items-start gap-3">
                  <div>
                    <div className="small text-muted">{meal.time}</div>
                    <div className="fw-semibold">{meal.description}</div>
                    <div className="small text-muted">Date: {meal.date}</div>
                  </div>

                  <div className="d-flex align-items-center gap-3">
                    <div className="fw-bold">{meal.calories} kcal</div>

                    <Link to={`/meals/${meal.id}/edit`} className="btn btn-outline-primary btn-sm" title="Edit">
                      ✏️
                    </Link>

                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      title="Delete"
                      onClick={() => void onDelete(meal.id)}
                      disabled={deletingId === meal.id}
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Meals;
