'use client';

import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Checkbox } from './ui/checkbox';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from './ui/badge';
import { Trash2 } from 'lucide-react';


interface Todo {
    id: string;
    text: string;
    completed: boolean;
}


export default function TodoList() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [input, setInput] = useState('');

    const addTodo = () => {}

    const toggleTodo = (id: string) => {}

    const deleteTodo = (id: string) => {}


    return (
        <>
            <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
                <div className="max-w-2xl mx-auto">
                    <Card>
                    <CardHeader>
                        <CardTitle>My To-Do List</CardTitle>
                        <CardDescription>
                        {todos.length > 0 ? (
                            <>
                            <Badge variant="secondary" className="mr-2">
                                5 completed
                            </Badge>
                            </>
                        ) : (
                            'Start by adding your first task'
                        )}
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Input Section */}
                        <div className="flex gap-2">
                        <Input
                            placeholder="Add a new task..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={()=>{}}
                            className="flex-1"
                        />
                        <Button onClick={addTodo}>Add</Button>
                        </div>

                        {/* Todo List */}
                        {todos.length === 0 ? (
                        <div className="text-center py-8 text-slate-500">
                            <p>No tasks yet. Add one to get started!</p>
                        </div>
                        ) : (
                        <div className="space-y-2">
                            {todos.map(todo => (
                            <div
                                key={todo.id}
                                className="flex items-center gap-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
                            >
                                <Checkbox
                                checked={todo.completed}
                                onCheckedChange={() => toggleTodo(todo.id)}
                                />
                                <span
                                className={`flex-1 ${
                                    todo.completed
                                    ? 'line-through text-slate-400'
                                    : 'text-slate-900'
                                }`}
                                >
                                {todo.text}
                                </span>
                                <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteTodo(todo.id)}
                                className="text-slate-500 hover:text-red-600"
                                >
                                <Trash2 className="w-4 h-4" />
                                </Button>
                            </div>
                            ))}
                        </div>
                        )}
                    </CardContent>
                    </Card>
                </div>
            </div>
        
        </>
    )
}

