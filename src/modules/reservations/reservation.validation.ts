import { z } from "zod"; 

export  const createReservationSchema = z.object({
    tableId: z.string().uuid(),
    bookingDate: z.string().datetime(),
    startTime: z.string().datetime(),
    endTime: z.string().datetime(), 
    guestCount: z.number().int().min(1).max(20),
    specialRequest: z.string().max(500).optional()
});




































