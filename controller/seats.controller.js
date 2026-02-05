import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();;

export const getALLSeats = async (req, res) => {
    try {
        const seats = await prisma.seat.findMany();
        res.status(200).json(Result)
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const getSeatById = async (req, res) => {
    try {
        const result = await prisma.seat.findUnique({
            where: {
                id: parseInt(req.params.id)
            }
        });
        if (!result) return res.status(404).json({ message: "Seat not found" });
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }

};

export const addSeat = async (req, res) => {
  try {

    const getEvent = await prisma.event.findUnique({
      where: { eventID: Number(req.params.id) }
    });

    if (!getEvent) {
      return res.status(404).json({ message: "Event not found" });
    }

    const { seatNumber, isAvailable } = req.body;

    const result = await prisma.seat.create({
      data: {
        seatNumber,
        isAvailable,
        event: {
          connect: { eventID: getEvent.eventID }
        }
      }
    });

    res.status(201).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


export const editSeat = async (req, res) => {
    const {idEvent, rowNumber, seatNumber, status} = req.body
    try {
        const result = await prisma.seat.update({
            where: {
                id: parseInt(req.params.id)
            },
            data: {
                idEvent,
                rowNumber,
                seatNumber,
                status
            }
        });
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const deleteSeat = async (req, res) => {
    try {
        const result = await prisma.seat.delete({
            where: {
                id: parseInt(req.params.id)
            }
        });
        res.status(200).json(result);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }   
};