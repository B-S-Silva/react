import React, { useState } from 'react';
import './App.css';
import Form from './components/Form';
import Input from './components/Input';
import Select from './components/Select';
import RadioButton from './components/RadioButton';
import TextArea from './components/TextArea';
import Button from './components/Button';

function App() {
  const [formData, setFormData] = useState({
    nome: '',
    diretor: '',
    ano: '',
    estilo: '',
    nota: '',
    review: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Dados do filme:', formData);
    alert('Filme cadastrado com sucesso!');
    // Aqui você poderia enviar os dados para uma API
  };

  const estilosFilme = [
    { value: 'acao', label: 'Ação' },
    { value: 'aventura', label: 'Aventura' },
    { value: 'comedia', label: 'Comédia' },
    { value: 'drama', label: 'Drama' },
    { value: 'ficcao', label: 'Ficção Científica' },
    { value: 'terror', label: 'Terror' },
    { value: 'romance', label: 'Romance' }
  ];

  const notasFilme = [
    { value: '1', label: '1 - Péssimo' },
    { value: '2', label: '2 - Ruim' },
    { value: '3', label: '3 - Regular' },
    { value: '4', label: '4 - Bom' },
    { value: '5', label: '5 - Excelente' }
  ];

  return (
    <div className="App">
      <header className="App-header">
        <h1>Cadastro de Filmes</h1>
      </header>
      <main>
        <Form onSubmit={handleSubmit}>
          <div className="form-row">
            <Input 
              label="Nome do Filme" 
              name="nome" 
              value={formData.nome} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="form-row">
            <Input 
              label="Diretor" 
              name="diretor" 
              value={formData.diretor} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="form-row">
            <Input 
              label="Ano de Lançamento" 
              type="number" 
              name="ano" 
              value={formData.ano} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="form-row">
            <Select 
              label="Estilo" 
              name="estilo" 
              options={estilosFilme} 
              value={formData.estilo} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="form-row">
            <RadioButton 
              label="Nota" 
              name="nota" 
              options={notasFilme} 
              value={formData.nota} 
              onChange={handleChange} 
              required 
            />
          </div>
          
          <div className="form-row">
            <TextArea 
              label="Review" 
              name="review" 
              value={formData.review} 
              onChange={handleChange} 
              rows={5} 
            />
          </div>
          
          <div className="form-row submit-row">
            <Button type="submit">Cadastrar Filme</Button>
          </div>
        </Form>
      </main>
    </div>
  );
}

export default App;
