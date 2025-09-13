import { useState, useCallback } from 'react';
import type { Task, CreateTaskRequest, UpdateTaskRequest } from '../types';

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);

  const createTask = useCallback((request: CreateTaskRequest) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: request.title,
      description: request.description,
      priority: request.priority,
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setTasks(prev => [...prev, newTask]);
    return newTask;
  }, []);

  const updateTask = useCallback((id: string, updates: UpdateTaskRequest) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === id 
          ? { ...task, ...updates, updatedAt: new Date() }
          : task
      )
    );
  }, []);

  const deleteTask = useCallback((id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  }, []);

  const toggleTask = useCallback((id: string) => {
    setTasks(prev => 
      prev.map(task => 
        task.id === id 
          ? { ...task, completed: !task.completed, updatedAt: new Date() }
          : task
      )
    );
  }, []);

  return {
    tasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTask,
  };
};