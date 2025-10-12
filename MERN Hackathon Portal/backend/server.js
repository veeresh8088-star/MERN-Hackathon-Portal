require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const MONGO_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mern_hackathon';

mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

// Models
const HackathonSchema = new mongoose.Schema({
  title: String,
  description: String,
  startDate: Date,
  endDate: Date,
  createdAt: { type: Date, default: Date.now },
  participants: [{ name: String, email: String, teamName: String }]
});
const SubmissionSchema = new mongoose.Schema({
  hackathonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Hackathon' },
  teamName: String,
  projectName: String,
  repoLink: String,
  description: String,
  submittedAt: { type: Date, default: Date.now }
});

const Hackathon = mongoose.model('Hackathon', HackathonSchema);
const Submission = mongoose.model('Submission', SubmissionSchema);

// Routes
app.get('/api/hackathons', async (req, res) => {
  const list = await Hackathon.find().sort({ createdAt: -1 });
  res.json(list);
});

app.post('/api/hackathons', async (req, res) => {
  const { title, description, startDate, endDate } = req.body;
  const h = new Hackathon({ title, description, startDate, endDate });
  await h.save();
  res.status(201).json(h);
});

app.post('/api/hackathons/:id/register', async (req, res) => {
  const { id } = req.params;
  const { name, email, teamName } = req.body;
  const h = await Hackathon.findById(id);
  if(!h) return res.status(404).json({ error: 'Hackathon not found' });
  h.participants.push({ name, email, teamName });
  await h.save();
  res.json(h);
});

app.post('/api/submissions', async (req, res) => {
  const { hackathonId, teamName, projectName, repoLink, description } = req.body;
  const s = new Submission({ hackathonId, teamName, projectName, repoLink, description });
  await s.save();
  res.status(201).json(s);
});

app.get('/api/submissions/:hackathonId', async (req, res) => {
  const subs = await Submission.find({ hackathonId: req.params.hackathonId });
  res.json(subs);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
