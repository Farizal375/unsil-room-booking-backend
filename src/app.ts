import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import routes from './routes';
import { AppConstants } from './config/constants';
import { corsOptions } from './config/cors';
import { errorHandler } from './middlewares/error.middleware';

export const app = express();

app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));

app.use(AppConstants.apiPrefix, routes);

app.use(errorHandler);

export default app;
