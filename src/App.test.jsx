import React from 'react';
import { render, screen, fireEvent, act } from '@testing-library/react';
import App from './App';

// Testes didáticos e fundamentais para o App de To-Do List

describe('App - To-Do List', () => {
  beforeEach(() => {
    render(<App />);
  });

  test('deve exibir o título da aplicação', () => {
    // Verifica se o título está na tela
    expect(screen.getByText('📝 To-Do List')).toBeInTheDocument();
  });

  test('deve adicionar uma nova tarefa', () => {
    // Digita uma tarefa e clica no botão
    const input = screen.getByTestId('todo-input');
    fireEvent.change(input, { target: { value: 'Estudar React' } });
    fireEvent.click(screen.getByTestId('add-button'));
    // Verifica se a tarefa aparece na lista
    expect(screen.getByText('Estudar React')).toBeInTheDocument();
  });

  test('não deve adicionar tarefa vazia', () => {
    // Tenta adicionar tarefa sem digitar nada
    const input = screen.getByTestId('todo-input');
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.click(screen.getByTestId('add-button'));
    // Verifica se a lista continua vazia
    expect(screen.getByTestId('empty-message')).toBeInTheDocument();
  });

  test('deve marcar tarefa como concluída', () => {
    // Adiciona uma tarefa
    const input = screen.getByTestId('todo-input');
    fireEvent.change(input, { target: { value: 'Fazer exercício' } });
    fireEvent.click(screen.getByTestId('add-button'));
    // Clica no botão de concluir
    const btnConcluir = screen.getByTestId(/complete-button-/);
    fireEvent.click(btnConcluir);
    // Verifica se a tarefa está riscada (classe completed)
    const item = screen.getByTestId(/todo-item-/);
    expect(item.className).toMatch(/completed/);
  });

  test('deve remover uma tarefa', () => {
    // Adiciona uma tarefa
    const input = screen.getByTestId('todo-input');
    fireEvent.change(input, { target: { value: 'Apagar tarefa' } });
    fireEvent.click(screen.getByTestId('add-button'));
    // Remove a tarefa
    const btnRemover = screen.getByTestId(/delete-button-/);
    fireEvent.click(btnRemover);
    // Verifica se a mensagem de lista vazia aparece
    expect(screen.getByTestId('empty-message')).toBeInTheDocument();
  });

  test('deve renderizar lista vazia corretamente', () => {
    // Ao iniciar, deve mostrar mensagem de lista vazia
    expect(screen.getByTestId('empty-message')).toBeInTheDocument();
  });

  test('deve renderizar múltiplas tarefas', () => {
    // Adiciona duas tarefas
    const input = screen.getByTestId('todo-input');
    fireEvent.change(input, { target: { value: 'Tarefa 1' } });
    fireEvent.click(screen.getByTestId('add-button'));
    fireEvent.change(input, { target: { value: 'Tarefa 2' } });
    fireEvent.click(screen.getByTestId('add-button'));
    // Verifica se ambas aparecem
    expect(screen.getByText('Tarefa 1')).toBeInTheDocument();
    expect(screen.getByText('Tarefa 2')).toBeInTheDocument();
  });

  test('deve limpar o input após adicionar tarefa', () => {
    // Adiciona uma tarefa
    const input = screen.getByTestId('todo-input');
    fireEvent.change(input, { target: { value: 'Tarefa para limpar' } });
    fireEvent.click(screen.getByTestId('add-button'));
    
    // Verifica se o input foi limpo
    expect(input.value).toBe('');
  });

  test('deve impedir adicionar tarefa completamente vazia', () => {
    // Tenta adicionar tarefa sem digitar nada
    fireEvent.click(screen.getByTestId('add-button'));
    
    // Verifica se a lista continua vazia
    expect(screen.getByTestId('empty-message')).toBeInTheDocument();
  });

  test('deve alternar tarefa entre concluída e não concluída', () => {
    // Adiciona uma tarefa
    const input = screen.getByTestId('todo-input');
    fireEvent.change(input, { target: { value: 'Tarefa alternável' } });
    fireEvent.click(screen.getByTestId('add-button'));
    
    // Marca como concluída
    const btnConcluir = screen.getByTestId(/complete-button-/);
    fireEvent.click(btnConcluir);
    
    // Verifica se está concluída
    const item = screen.getByTestId(/todo-item-/);
    expect(item.className).toMatch(/completed/);
    
    // Marca como não concluída novamente
    fireEvent.click(btnConcluir);
    
    // Verifica se não está mais concluída
    expect(item.className).not.toMatch(/completed/);
  });

  test('deve desabilitar botão quando input está vazio', () => {
    // Verifica se o botão está desabilitado quando não há texto
    const button = screen.getByTestId('add-button');
    expect(button.disabled).toBe(true);
  });

  test('deve habilitar botão quando há texto no input', () => {
    // Digita no input
    const input = screen.getByTestId('todo-input');
    fireEvent.change(input, { target: { value: 'Texto válido' } });
    
    // Verifica se o botão está habilitado
    const button = screen.getByTestId('add-button');
    expect(button.disabled).toBe(false);
  });

  test('deve desabilitar botão quando input tem apenas espaços', () => {
    // Digita apenas espaços
    const input = screen.getByTestId('todo-input');
    fireEvent.change(input, { target: { value: '   ' } });
    
    // Verifica se o botão está desabilitado
    const button = screen.getByTestId('add-button');
    expect(button.disabled).toBe(true);
  });
}); 