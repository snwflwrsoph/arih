import express, {Express} from 'express';
import apiRouter from './src/Routes';
import connectionDB from './src/Connection/connection';

const morgan = require('morgan');

const app: Express = express();
const port = 3777;

app.use(morgan('dev'));
app.use(express.json());
app.use(apiRouter);

connectionDB();

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});


