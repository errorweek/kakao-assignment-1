import { getTodos } from '../actions';
import TodoClientView from './TodoClientView';
import { Suspense } from 'react';

interface PageProps {
  searchParams: Promise<{ filter?: string; search?: string }>;
}

export default async function TodoPage({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const filter = resolvedParams.filter || 'all';
  const search = resolvedParams.search || '';

  const initialTodos = await getTodos(filter, search);

  return (
    <Suspense fallback={<p className="text-center mt-10 text-gray-500">로딩 중...</p>}>
      <TodoClientView 
        initialTodos={initialTodos} 
        initialFilter={filter} 
        initialSearch={search} 
      />
    </Suspense>
  );
}