import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useTaskStore } from '@/lib/task-store'
import { act } from '@testing-library/react' // Use act from RTL
import { ColumnId } from '@/lib/types'

describe('Task Store', () => {
  // Reset store before each test
  beforeEach(() => {
    act(() => {
      useTaskStore.setState({
        tasks: [],
        columns: [
          { id: 'TODO', title: 'To Do' },
          { id: 'DOING', title: 'In Progress' },
          { id: 'DONE', title: 'Done' },
        ],
        activityLog: []
      })
    })
    window.localStorage.clear()
  })

  it('should add a task', () => {
    const taskData = {
      title: 'New Task',
      description: 'Test Description',
      priority: 'MEDIUM' as const,
      columnId: 'TODO' as const
    }

    act(() => {
        useTaskStore.getState().addTask(taskData)
    })

    const tasks = useTaskStore.getState().tasks
    expect(tasks).toHaveLength(1)
    expect(tasks[0].title).toBe('New Task')
    expect(tasks[0].columnId).toBe('TODO')
  })

  it('should remove a task', () => {
    // First add a task
    const taskData = {
        title: 'Task to Delete',
        description: 'Desc',
        priority: 'LOW' as const,
        columnId: 'TODO' as const
      }
  
    let taskId: string = '';
    act(() => {
        useTaskStore.getState().addTask(taskData)
        taskId = useTaskStore.getState().tasks[0].id
    })
    
    expect(useTaskStore.getState().tasks).toHaveLength(1)

    act(() => {
        useTaskStore.getState().deleteTask(taskId)
    })

    expect(useTaskStore.getState().tasks).toHaveLength(0)
  })

  it('should update a task', () => {
    act(() => {
        useTaskStore.getState().addTask({
            title: 'Initial Title',
            description: 'Desc',
            priority: 'LOW',
            columnId: 'TODO'
        })
    })

    const taskId = useTaskStore.getState().tasks[0].id

    act(() => {
        useTaskStore.getState().updateTask(taskId, { title: 'Updated Title' })
    })

    expect(useTaskStore.getState().tasks[0].title).toBe('Updated Title')
  })

  it('should move a task', () => {
     act(() => {
        useTaskStore.getState().addTask({
            title: 'Moving Task',
            description: 'Desc',
            priority: 'LOW',
            columnId: 'TODO'
        })
    })

    const taskId = useTaskStore.getState().tasks[0].id

    act(() => {
        useTaskStore.getState().moveTask(taskId, 'DOING')
    })

    expect(useTaskStore.getState().tasks[0].columnId).toBe('DOING')
  })
})
