import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api/axios';
import MealForm from '../../components/MealForm/MealForm';
import type { ApiMeal } from '../../types';

const NewMeal: React.FC = () => {
  const navigate = useNavigate();
  const [creating, setCreating] = useState(false);

  const createMeal = async (meal: ApiMeal) => {
    try {
      setCreating(true);
      await api.post('/meals.json', meal);
      navigate('/');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="row">
      <div className="col">
        <MealForm onSubmit={createMeal} isLoading={creating} />
      </div>
    </div>
  );
};

export default NewMeal;
