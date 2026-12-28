import express from 'express';
import pingRouter from './ping.router';
import { validateRequestBody } from '../../validators';
import { pingSchema } from '../../validators/ping.validator';
import bookingRouter from './booking.router';

const v1Router = express.Router();

v1Router.use('/ping' , validateRequestBody(pingSchema) , pingRouter);
v1Router.use('/bookings', bookingRouter);

export default v1Router;


