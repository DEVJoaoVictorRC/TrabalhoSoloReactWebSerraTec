const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

// --- DADOS (Simulação de Banco de Dados em Memória) ---

let games = [
  {
    id: 1,
    title: 'Elden Ring',
    description: 'Levante-se, Maculado, e seja guiado pela graça para brandir o poder do Anel Elden e se tornar um Lorde Elden nas Terras Intermédias. Uma aventura fantástica criada por Hidetaka Miyazaki e George R. R. Martin.',
    imageUrl: 'https://cdn.akamai.steamstatic.com/steam/apps/1245620/header.jpg?t=1716923945',
    featured: true,
  },
  {
    id: 2,
    title: 'Cyberpunk 2077',
    description: 'Uma história de ação e aventura de mundo aberto ambientada em Night City, uma megalópole obcecada por poder, glamour e modificação corporal.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/en/9/9f/Cyberpunk_2077_box_art.jpg',
  },
  {
    id: 3,
    title: 'The Witcher 3: Wild Hunt',
    description: 'Você é Geralt de Rívia, um mercenário matador de monstros. À sua disposição, você tem todas as ferramentas do seu ofício.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/en/0/0c/Witcher_3_cover_art.jpg',
  },
  {
    id: 4,
    title: 'Red Dead Redemption 2',
    description: 'A história de Arthur Morgan e da gangue Van der Linde, enquanto eles roubam, lutam e abrem caminho pelo vasto e acidentado coração da América para sobreviver.',
    imageUrl: 'https://upload.wikimedia.org/wikipedia/en/4/44/Red_Dead_Redemption_II.jpg',
  }
];

let users = [{ id: 1, name: 'Usuário de Teste', email: 'teste@exemplo.com', password: '123' }];
let nextUserId = 2; // Contador para o próximo ID de usuário

// --- MIDDLEWARES ---
// Habilita o CORS para que o frontend (rodando em outra porta) possa acessar esta API
app.use(cors()); 
// Habilita o parsing de JSON no corpo das requisições
app.use(express.json()); 

// --- ROTAS DA API ---

// Rota para buscar todos os jogos
app.get('/api/games', (req, res) => {
  console.log('GET /api/games -> Enviando lista de jogos');
  res.json(games);
});

// Rota para buscar todos os usuários
app.get('/api/users', (req, res) => {
  console.log('GET /api/users -> Enviando lista de usuários');
  // Nunca envie senhas para o cliente em uma aplicação real!
  const usersWithoutPasswords = users.map(({ password, ...user }) => user);
  res.json(usersWithoutPasswords);
});

// Rota para cadastrar um novo usuário
app.post('/api/users', (req, res) => {
  // Log aprimorado para depuração
  console.log('POST /api/users -> Corpo da requisição recebido:', req.body);
  
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Todos os campos (nome, email, senha) são obrigatórios.' });
  }

  if (users.some(u => u.email === email)) {
    console.error('Erro: E-mail já em uso ->', email);
    return res.status(409).json({ message: 'Este e-mail já está em uso.' });
  }

  const newUser = {
    id: nextUserId++,
    name,
    email,
    password, // Em uma aplicação real, você deve criptografar (hash) a senha aqui
  };

  users.push(newUser);
  console.log('Usuário cadastrado com sucesso:', newUser);
  res.status(201).json({ message: 'Cadastro realizado com sucesso!' });
});

// Rota para ATUALIZAR (editar) um usuário
app.put('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const { name, email } = req.body;
  console.log(`PUT /api/users/${userId} -> Tentando editar usuário com dados:`, req.body);

  if (!name || !email) {
    return res.status(400).json({ message: 'Os campos nome e email são obrigatórios.' });
  }

  // Verifica se o novo e-mail já está em uso por OUTRO usuário
  const emailExists = users.some(u => u.email === email && u.id !== userId);
  if (emailExists) {
    console.error(`Erro: E-mail "${email}" já está em uso por outro usuário.`);
    return res.status(409).json({ message: 'Este e-mail já está em uso por outro usuário.' });
  }

  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    console.error(`Erro: Usuário com ID ${userId} não encontrado para edição.`);
    return res.status(404).json({ message: 'Usuário não encontrado.' });
  }

  // Atualiza os dados do usuário. Mantém a senha e o ID originais.
  users[userIndex] = { ...users[userIndex], name, email };

  console.log(`Usuário com ID ${userId} atualizado com sucesso:`, users[userIndex]);
  // Retorna o usuário atualizado (sem a senha) para o frontend
  const { password, ...updatedUser } = users[userIndex];
  res.status(200).json({ message: 'Usuário atualizado com sucesso.', user: updatedUser });
});


// Rota para deletar um usuário
app.delete('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  console.log(`DELETE /api/users/${userId} -> Tentando deletar usuário`);

  const userIndex = users.findIndex(u => u.id === userId);

  if (userIndex === -1) {
    console.error(`Erro: Usuário com ID ${userId} não encontrado.`);
    return res.status(404).json({ message: 'Usuário não encontrado.' });
  }

  users.splice(userIndex, 1);
  console.log(`Usuário com ID ${userId} deletado com sucesso.`);
  res.status(200).json({ message: 'Usuário deletado com sucesso.' });
});


// --- INICIALIZAÇÃO DO SERVIDOR ---
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend rodando na porta ${PORT}`);
  console.log('✅ Endpoints disponíveis:');
  console.log(`   - GET http://localhost:${PORT}/api/games`);
  console.log(`   - GET http://localhost:${PORT}/api/users`);
  console.log(`   - POST http://localhost:${PORT}/api/users`);
  console.log(`   - PUT http://localhost:${PORT}/api/users/:id`);
  console.log(`   - DELETE http://localhost:${PORT}/api/users/:id`);
});