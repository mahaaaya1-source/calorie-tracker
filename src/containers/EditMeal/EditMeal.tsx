import React, { useCallback, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../../api/axios';
import MealForm from '../../components/MealForm/MealForm';
import Spinner from '../../components/Spinner/Spinner';
import type { ApiMeal } from '../../types';

const EditMeal: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const [loading, setLoading] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [meal, setMeal] = useState<ApiMeal | null>(null);

  const fetchMeal = useCallback(async () => {
    if (!id) return;

    try {
      setLoading(true);
      const res = await api.get<ApiMeal | null>('/meals/' + id + '.json');
      setMeal(res.data);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    void fetchMeal();
  }, [fetchMeal]);

  const updateMeal = async (updated: ApiMeal) => {
    if (!id) return;

    try {
      setUpdating(true);
      await api.put('/meals/' + id + '.json', updated);
      await fetchMeal();
    } finally {
      setUpdating(false);
    }
  };

  if (loading) return <Spinner />;
  if (!meal) return <div className="alert alert-warning">Meal not found.</div>;

  return (
    <div className="row">
      <div className="col">
        <MealForm onSubmit={updateMeal} existingMeal={meal} isEdit isLoading={updating} />
      </div>
    </div>
  );
};

export default EditMeal;
