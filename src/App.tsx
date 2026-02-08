import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Meals from './containers/Meals/Meals';
import NewMeal from './containers/NewMeal/NewMeal';
import EditMeal from './containers/EditMeal/EditMeal';

const App: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Meals />} />
        <Route path="/meals/new" element={<NewMeal />} />
        <Route path="/meals/:id/edit" element={<EditMeal />} />
        <Route path="*" element={<div>Not found</div>} />
      </Routes>
    </Layout>
  );
};

export default App;
