import React from 'react';
import {render, screen, fireEvent} from '@testing-library/react';
import App from './App';
test('increment, decrement and reset',()=>{const {container}=render(<App/>);const counter=container.querySelector('.calcul');fireEvent.click(screen.getByRole('button',{name:'+'}));expect(counter.textContent).toContain('1');fireEvent.click(screen.getByRole('button',{name:'-'}));expect(counter.textContent).toContain('0');fireEvent.click(screen.getByRole('button',{name:'+'}));fireEvent.click(screen.getByRole('button',{name:'reset'}));expect(counter.textContent).toContain('0');});
