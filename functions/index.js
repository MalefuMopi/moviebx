const functions = require('firebase-functions');
const express = require('express');
const admin = require('firebase-admin');
const app = express();
app.use(express.json());
admin.initializeApp();
const db = admin.firestore();

const fs = require('fs');
const path = require('path');
const LOCAL_MOVIES_FILE = path.join(__dirname, 'data', 'movies.json');
let LOCAL_MOVIES = [];
try { LOCAL_MOVIES = JSON.parse(fs.readFileSync(LOCAL_MOVIES_FILE)); } catch(e){ LOCAL_MOVIES = []; }

app.get('/mock-movies', (req,res)=>{ res.json({ results: LOCAL_MOVIES }); });

exports.api = functions.https.onRequest(app);
