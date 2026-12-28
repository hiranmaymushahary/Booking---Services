import { Request, Response } from 'express';
import { confirmBookingService, createBookingService } from '../services/booking.services';

export const createBookingHandler = async (req: Request, res: Response) => {

    const booking = await createBookingService(req.body);

    res.status(201).json({
        bookingId: booking.bookingId,
        idempotencyKey: booking.idempotencyKey,
    });
}



export const confirmBookingHandler = async (req: Request, res: Response) => {
    const idempotencyKey = req.params.idempotencyKey;

    if (!idempotencyKey || Array.isArray(idempotencyKey)) {
        return res.status(400).json({
            message: 'Invalid idempotency key',
        });
    }

    const booking = await confirmBookingService(idempotencyKey);

    res.status(200).json({
        bookingId: booking.id,
        status: booking.status,
    });
};
