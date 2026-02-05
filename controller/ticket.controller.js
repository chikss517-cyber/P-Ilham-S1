import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const getAllTickets = async (req, res) => {
  try {
    const result = await prisma.ticket.findMany({
      include: {
        event: {
          select: {
            eventName: true,
            eventDate: true,
            venue: true,
            price: true,
          },
        },
        user: {
          select: {
            firstname: true,
            lastname: true,
          },
        },
        seat: {
          select: {
            rowNum: true,
            seatNum: true,
          },
        },
      },
    });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const getTicketById = async (req, res) => {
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

export const addTicket = async (req, res) => {
    let { userId, eventId, seatId } = req.body;

    const getEventId = await prisma.event.findUnique({
        where: {
            eventId: Number(eventId)
        }
    });
    const getUserId = await prisma.user.findUnique({
        where: {
            userId: Number(userId)  
        }
    });
    const getSeatId = await prisma.seat.findUnique({
        where: {
            id: Number(seatId)
        }
    });
    if(getEventId && getUserId && getSeatId){
        try {
            const result = await prisma.ticket.create({
                data: {
                    event: {
                        connect: {
                            eventId: Number(eventId)
                        }
                    }, 
                    user: {
                        connect: {
                            userId: Number(userId)
                        }
                    },
                    seat: {
                        connect: {
                            id: Number(seatId)
                        }
                    }
                }
            });
            res.status(201).json(result);
            if(result){
                const status = false;
                const updateSeat = await prisma.seat.update({
                    where: {
                        seatID: Number(seatId)
                    },
                    data: {
                        status: status
                    }
                });
            }
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: error.message });
        }
    } else {
        res.status(404).json({ message: "Seat sudah terjual" });
    }
}