import express from 'express';
import supabase from './supabaseClient.js';
import bcrypt from "bcrypt"
const app = express();
const port = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.post('/register', async (req,res) => {
  const {username, email} = req.body;
  let unsafePassword = req.body.password;
  let saltRounds = 10;
  let password = await bcrypt.hash(unsafePassword, saltRounds)

  const data = {
  username, email, password
  }
  const {data: user, error} = await supabase.from('users').insert(data).select()
  if(error)
  {
    console.log(error)
    res.json({
      error: error
    })
  }

  res.json({email: user[0].email, username: user[0].username})
    
})

app.post('/login', async(req, res) => {
  const {email, password} = req.body
  const data = {email, password}
  const { data: users, error } = await supabase
    .from('users')
    .select('id, email, password')
    .eq('email', data.email)
    .limit(1)
    if(error)
    {
        return res.status(500).json({ error: 'Database error' });
    }
    if (!users || users.length === 0) 
    {
    return res.status(401).json({ error: 'Invalid credentials' });
    }
  const user = users[0];

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }
  res.json({ id: user.id, email: user.email });

})
  


app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});