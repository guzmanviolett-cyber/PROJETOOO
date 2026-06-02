const express = require('express'); 
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');

const app = express();
const PORT = 3001;


app.use(cors());
app.use(express.json());

// Conectar ao Banco de Dados SQLite 
const db = new sqlite3.Database('./tarefas.db', (err) => {
    if (err) console.error('Erro ao conectar ao SQLite:', err.message);
    else console.log('Conectado ao banco de dados SQLite.');
});

// Criar a tabela de tarefas se ela não existir
db.run(`CREATE TABLE IF NOT EXISTS tarefas (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    titulo TEXT NOT NULL,
    concluida INTEGER DEFAULT 0
)`);

// --- ROTAS DO CRUD ---

// 1. READ (Ler todas as tarefas)
app.get('/api/tarefas', (req, res) => {
    db.all("SELECT * FROM tarefas", [], (err, rows) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(rows);
    });
});

// 2. CREATE (Criar uma nova tarefa)
app.post('/api/tarefas', (req, res) => {
    const { titulo } = req.body;
    db.run("INSERT INTO tarefas (titulo) VALUES (?)", [titulo], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ id: this.lastID, titulo, concluida: 0 });
    });
});

// 3. UPDATE (Atualizar o status de concluída/não concluída)
app.put('/api/tarefas/:id', (req, res) => {
    const { concluida } = req.body;
    const { id } = req.params;
    db.run("UPDATE tarefas SET concluida = ? WHERE id = ?", [concluida, id], function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Tarefa atualizada com sucesso!" });
    });
});

// 4. DELETE (Deletar uma tarefa)
app.delete('/api/tarefas/:id', (req, res) => {
    const { id } = req.params;
    db.run("DELETE FROM tarefas WHERE id = ?", id, function(err) {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Tarefa deletada com sucesso!" });
    });
});

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});